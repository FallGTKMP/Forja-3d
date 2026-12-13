"""
BLENDER DESDE LA APP
====================
Blender se puede usar sin ventana ("modo fondo"):

    blender.exe -b --factory-startup --python blender_proc.py -- trabajo.json

  -b                 sin interfaz
  --factory-startup  ignora tus addons y preferencias (resultado siempre igual)
  --python X         ejecuta el script X
  -- trabajo.json    lo que va después de "--" Blender se lo pasa al script

El script escribe líneas "@@{json}" en la salida; aquí se leen para mostrar la etapa.
"""
import glob
import json
import os
import re
import shutil
import subprocess
import threading
import time
import uuid

from nucleo import rutas
from nucleo.estado import estado
from nucleo.util import SIN_VENTANA
from hardware.perfil import leer_perfil

SCRIPT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "blender_proc.py")
procesos_blender = {}            # id de trabajo -> proceso (para poder cancelarlo)


def buscar_blender():
    """Lista de blender.exe instalados, el más nuevo primero."""
    encontrados = []
    if os.name == "nt":
        bases = [os.environ.get("ProgramFiles", r"C:\Program Files"),
                 os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)"),
                 os.environ.get("LOCALAPPDATA", "")]
        for base in bases:
            if base:
                encontrados += glob.glob(os.path.join(base, "Blender Foundation", "*", "blender.exe"))
                encontrados += glob.glob(os.path.join(base, "Steam", "steamapps", "common", "Blender", "blender.exe"))
        for unidad in "CDEFG":                                   # bibliotecas de Steam en otros discos
            encontrados += glob.glob(unidad + r":\SteamLibrary\steamapps\common\Blender\blender.exe")
    en_path = shutil.which("blender")
    if en_path:
        encontrados.append(en_path)

    def version(ruta):                                           # "Blender 4.2" -> (4, 2)
        m = re.search(r"(\d+)\.(\d+)", ruta)
        return (int(m.group(1)), int(m.group(2))) if m else (0, 0)
    return sorted(set(encontrados), key=version, reverse=True)


def blender_exe():
    """La ruta de Preferencias si existe; si no, el Blender más nuevo que encuentre."""
    r = leer_perfil().get("blender")
    if r and os.path.isfile(r):
        return r
    hallados = buscar_blender()
    return hallados[0] if hallados else None


def ejecutar_blender(t, carpeta, op):
    """Corre blender_proc.py sobre salidas/<carpeta>/modelo.glb. Devuelve True si terminó bien."""
    from motor.comfy import motor_post
    try:   # libera la VRAM del motor para que Cycles pueda hornear en la GPU
        motor_post("/free", {"unload_models": True, "free_memory": True}, 10)
    except Exception:
        pass

    destino = os.path.join(rutas.SALIDAS, carpeta)
    trabajo = {"glb": os.path.join(destino, "modelo.glb"), "salida": destino,
               "nombre": (carpeta[21:] or "modelo").replace(" ", "_"),     # quita "fecha_hora_azar_"
               "blend": bool(op.get("blend", True)), "reducir": bool(op.get("reducir")),
               "caras": int(op.get("caras_red", 5000)), "topo": op.get("topo", "quad"),
               "tex": int(op.get("tex_red", 2048))}
    os.makedirs(rutas.DATOS, exist_ok=True)
    ruta_json = os.path.join(rutas.DATOS, "blender_trabajo.json")
    with open(ruta_json, "w", encoding="utf-8") as f:
        json.dump(trabajo, f, ensure_ascii=False)

    t["etapa"] = "Blender: iniciando"
    log = open(os.path.join(rutas.DATOS, "blender.log"), "w", encoding="utf-8", errors="replace")
    try:
        proc = subprocess.Popen([blender_exe(), "-b", "--factory-startup", "--python", SCRIPT, "--", ruta_json],
                                stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8",
                                errors="replace", creationflags=SIN_VENTANA)
    except Exception as e:
        t["blender_error"] = "No se pudo abrir Blender: %s" % e
        return False

    procesos_blender[t["id"]] = proc
    fin = None
    for linea in proc.stdout:                    # se lee línea por línea mientras Blender trabaja
        log.write(linea)
        if linea.startswith("@@"):
            try:
                d = json.loads(linea[2:])
                t["etapa"] = "Blender: " + d.get("etapa", "")
                fin = d.get("fin", fin)          # la última línea trae el resumen {"reducido": ..., "quads": ...}
            except Exception:
                pass
    proc.wait()
    log.close()
    procesos_blender.pop(t["id"], None)
    if fin is None:
        t["blender_error"] = "Blender falló. Revisa datos\\blender.log"
        return False
    t["blender"] = fin
    return True


def trabajo_blender(carpeta, op):
    """Trabajo solo de Blender sobre un modelo ya existente (botón "Crear .blend / reducido")."""
    t = {"id": "b" + uuid.uuid4().hex[:8], "tipo": "blender", "estado": "generando", "etapa": "Blender: en cola",
         "inicio": time.time(), "hechos": 0, "total": 1, "paso": None, "opciones": op, "carpeta": carpeta}
    estado["trabajo"] = t

    def correr():
        ok = ejecutar_blender(t, carpeta, op)
        t["fin"] = time.time()
        if t.get("estado") == "cancelado":
            return
        t["estado"] = "listo" if ok else "error"
        t["error"] = t.get("blender_error", "")
        t["etapa"] = "Terminado"
        t["resultado"] = carpeta
    threading.Thread(target=correr, daemon=True).start()


def cancelar_blender(id_trabajo):
    p = procesos_blender.get(id_trabajo)
    if p and p.poll() is None:
        p.kill()
