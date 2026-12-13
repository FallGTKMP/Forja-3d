"""
GENERAR UN MODELO
=================
Recorrido completo de un trabajo:

  1. generar()          guarda las imágenes, arma el grafo (motor/flujos.py) y lo manda a ComfyUI
  2. (ComfyUI trabaja)  motor/websocket.py va anotando la etapa y el progreso
  3. terminar_trabajo() cuando ComfyUI avisa "terminé", busca el GLB
  4. posproceso()       copia a salidas/, iguala colores y, si se pidió, abre Blender

El trabajo actual vive en estado["trabajo"] y tiene estos campos:
  id, prompt_id        identificadores (nuestro y de ComfyUI)
  estado               generando | listo | error | cancelado
  etapa, paso          texto de la etapa y [paso, total] dentro de ella
  hechos, total        nodos terminados / nodos del grafo (para la barra)
  opciones, carpeta    lo que pidió el usuario y dónde se guarda
"""
import json
import os
import shutil
import threading
import time
import uuid
from datetime import datetime

from nucleo import rutas
from nucleo.estado import estado, cerrojo, hay_trabajo_activo
from motor import catalogo, flujos
from motor.comfy import motor_post, motor_get
from motor.descargas import modelos_faltantes, descargar_varios
from postproceso import color
from postproceso.blender import blender_exe, ejecutar_blender


def limpiar_nombre(texto):
    """Solo letras, números, espacio, _ y - (para que sea un nombre de carpeta seguro)."""
    return "".join(c for c in texto if c.isalnum() or c in " _-").strip()[:40] or "modelo"


# ---------- 1. empezar ----------
def generar(op, imagenes):
    """op: opciones de la interfaz. imagenes: {vista: bytes del PNG}."""
    if estado["motor"] != "listo":
        return {"error": "El motor aún no está listo."}
    if hay_trabajo_activo():
        return {"error": "Ya hay un modelo generándose."}

    faltan = modelos_faltantes(catalogo.modelos_para(op))
    if faltan:
        descargar_varios(faltan)
        return {"error": "Faltan modelos; empecé a descargarlos. Vuelve a pulsar Generar cuando terminen.", "descargando": faltan}
    if "front" not in imagenes:
        return {"error": "Falta la imagen frontal."}
    if op.get("modo") == "varias" and len(imagenes) < 2 and op.get("completar", "no") == "no":
        return {"error": "En modo varias vistas sube al menos 2 imágenes (frente + otra)."}

    # id = fecha_hora_azar  ->  carpeta = id_nombre   (ej. 20261213_083547_52c6_arbol)
    jid = datetime.now().strftime("%Y%m%d_%H%M%S") + "_" + uuid.uuid4().hex[:4]
    carpeta = "%s_%s" % (jid, limpiar_nombre(op.get("nombre", "")).replace(" ", "_"))
    destino = os.path.join(rutas.SALIDAS, carpeta)
    entrada_motor = os.path.join(rutas.COMFY, "input")
    os.makedirs(destino, exist_ok=True)
    os.makedirs(entrada_motor, exist_ok=True)

    # cada imagen se guarda 2 veces: para el motor (ComfyUI/input) y como recuerdo (salidas/.../entrada_front.png)
    archivos = {}
    for vista, datos in imagenes.items():
        nombre = "forja3d_%s_%s.png" % (jid, vista)
        with open(os.path.join(entrada_motor, nombre), "wb") as f:
            f.write(datos)
        with open(os.path.join(destino, "entrada_%s.png" % vista), "wb") as f:
            f.write(datos)
        archivos[vista] = nombre

    grafo = flujos.construir(op, archivos, "forja3d/" + jid)
    r = motor_post("/prompt", {"prompt": grafo, "client_id": rutas.CLIENTE})
    if "_error" in r or "prompt_id" not in r:
        shutil.rmtree(destino, ignore_errors=True)
        return {"error": "El motor rechazó el flujo:\n" + json.dumps(r.get("_error", r), ensure_ascii=False)[:1500]}

    estado["trabajo"] = {"id": jid, "prompt_id": r["prompt_id"], "estado": "generando", "etapa": "En cola",
                         "inicio": time.time(), "hechos": 0, "total": len(grafo), "paso": None,
                         "opciones": op, "carpeta": carpeta}
    return {"ok": True, "id": jid}


# ---------- 3. el motor terminó ----------
def terminar_trabajo(t):
    """Puede llamarse dos veces (WebSocket y vigilante): el cerrojo asegura que solo actúe una."""
    with cerrojo:
        if t.get("estado") in ("listo", "error") or t.get("terminando"):
            return
        t["terminando"] = True
    carpeta = os.path.join(rutas.COMFY, "output", "forja3d")
    glbs = sorted(f for f in os.listdir(carpeta) if f.startswith(t["id"]) and f.endswith(".glb")) \
        if os.path.isdir(carpeta) else []
    if not glbs:
        t["estado"] = "error"
        t["error"] = "El motor terminó pero no encontré el GLB."
        return
    # el posproceso puede tardar minutos (Blender): se hace en otro hilo para no bloquear el WebSocket
    threading.Thread(target=posproceso, args=(t, carpeta, glbs[-1]), daemon=True).start()


# ---------- 4. después del motor ----------
def posproceso(t, carpeta_motor, glb):
    destino = os.path.join(rutas.SALIDAS, t["carpeta"])
    os.makedirs(destino, exist_ok=True)
    final = os.path.join(destino, "modelo.glb")
    shutil.copy2(os.path.join(carpeta_motor, glb), final)
    op = t["opciones"]

    # vistas dibujadas por Qwen (si se pidieron): ComfyUI/output/forja3d/<id>_vista_back_00001_.png
    for f in sorted(os.listdir(carpeta_motor)):
        if f.startswith(t["id"] + "_vista_") and f.endswith(".png"):
            vista = f[len(t["id"] + "_vista_"):].split("_")[0]
            shutil.copy2(os.path.join(carpeta_motor, f), os.path.join(destino, "vista_ia_%s.png" % vista))

    # a) color y material (postproceso/color.py)
    fuerza = float(op.get("fuerza_color", 0.7)) if op.get("igualar_color", True) else 0.0
    if fuerza > 0 or op.get("mate", True):
        t["etapa"] = "Igualando colores"
        shutil.copy2(final, os.path.join(destino, "modelo_sin_ajuste.glb"))   # se guarda el original para comparar
        mascaras = sorted(f for f in os.listdir(carpeta_motor) if f.startswith(t["id"] + "_mascara") and f.endswith(".png"))
        try:
            t["ajustes"] = color.ajustar_glb(final, os.path.join(destino, "entrada_front.png"),
                                             os.path.join(carpeta_motor, mascaras[-1]) if mascaras else None,
                                             fuerza, op.get("mate", True))
        except Exception as e:
            t["ajustes"] = ["error: %s" % e]
            shutil.copy2(os.path.join(destino, "modelo_sin_ajuste.glb"), final)

    # b) Blender: .blend y/o versión reducida (postproceso/blender.py)
    if (op.get("blend") or op.get("reducir")) and blender_exe():
        ejecutar_blender(t, t["carpeta"], op)

    t["estado"] = "listo"
    t["etapa"] = "Terminado"
    t["fin"] = time.time()
    t["resultado"] = t["carpeta"]
    with open(os.path.join(destino, "ajustes.json"), "w", encoding="utf-8") as f:
        json.dump({"opciones": op, "segundos": round(t["fin"] - t["inicio"])}, f, ensure_ascii=False, indent=1)


# ---------- respaldo ----------
def vigilar_trabajo():
    """
    Cada 3 s pregunta al motor por el trabajo. Sirve de respaldo si el WebSocket
    se perdió el aviso de "terminé" o de "error".
    """
    while True:
        time.sleep(3)
        t = estado["trabajo"]
        if not t or t.get("estado") != "generando" or t.get("tipo") == "blender" or t.get("terminando"):
            continue
        try:
            h = motor_get("/history/" + t["prompt_id"], 5)
            if t["prompt_id"] not in h:
                continue
            st = h[t["prompt_id"]].get("status", {})
            if st.get("status_str") == "error":
                msgs = [m for m in st.get("messages", []) if m[0] == "execution_error"]
                d = msgs[0][1] if msgs else {}
                t["estado"] = "error"
                t["error"] = "%s: %s" % (d.get("node_type", ""), d.get("exception_message", "error del motor"))
            elif st.get("completed"):
                terminar_trabajo(t)
        except Exception:
            pass
