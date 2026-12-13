"""
RUTAS DE LA APP (API)
=====================
El navegador (interfaz/) habla con este archivo. Cada dirección hace una cosa:

  GET  /                    la página (interfaz/index.html) y sus css/js
  GET  /api/estado          motor, trabajo actual, descargas, perfil... (se pide cada 1-2 s)
  GET  /api/salidas         lista de modelos hechos
  GET  /api/detectar        detecta el hardware
  GET  /api/buscar_blender  lista los Blender instalados
  GET  /salidas/<c>/<arch>  descarga/visualiza un archivo de un modelo
  POST /api/generar         imágenes + opciones -> empieza un trabajo
  POST /api/perfil          guarda Preferencias (y reinicia el motor si hace falta)
  POST /api/blender         .blend / versión reducida de un modelo existente
  POST /api/descargar       baja los modelos que falten
  POST /api/cancelar        cancela el trabajo actual
  POST /api/abrir           abre la carpeta en el Explorador
  POST /api/borrar          borra un modelo
"""
import json
import os
import shutil
import subprocess
import time
from http.server import BaseHTTPRequestHandler

from nucleo import rutas
from nucleo.estado import estado, hay_trabajo_activo
from hardware.perfil import leer_perfil, guardar_perfil, recomendar, paquete_instalado
from hardware.detectar import detectar_hardware
from motor import catalogo
from motor.comfy import motor_post, reiniciar_motor
from motor.descargas import modelos_faltantes, descargar_varios
from trabajos.generar import generar
from trabajos.salidas import listar_salidas
from postproceso.blender import blender_exe, buscar_blender, trabajo_blender, cancelar_blender
from servidor_web.multipart import leer_multipart

TIPOS = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
         ".css": "text/css; charset=utf-8", ".glb": "model/gltf-binary", ".png": "image/png",
         ".json": "application/json", ".svg": "image/svg+xml"}


def ruta_segura(base, partes):
    """Une base + partes sin permitir salir de `base` con '..' (evita leer archivos del PC)."""
    if any(p in ("", ".", "..") or "\\" in p for p in partes):
        return None
    ruta = os.path.realpath(os.path.join(base, *partes))
    return ruta if ruta.startswith(os.path.realpath(base) + os.sep) else None


class Manejador(BaseHTTPRequestHandler):
    def log_message(self, *a):          # no llenar la ventana negra con cada petición
        pass

    # ---------- respuestas ----------
    def responder(self, datos, codigo=200, tipo="application/json"):
        if not isinstance(datos, (bytes, bytearray)):
            datos = json.dumps(datos, ensure_ascii=False).encode("utf-8")
        self.send_response(codigo)
        self.send_header("Content-Type", tipo)
        self.send_header("Content-Length", str(len(datos)))
        self.send_header("Cache-Control", "no-store")         # siempre la versión más nueva
        self.end_headers()
        self.wfile.write(datos)

    def archivo(self, ruta):
        if not ruta or not os.path.isfile(ruta):
            return self.responder({"error": "no existe"}, 404)
        with open(ruta, "rb") as f:
            self.responder(f.read(), 200, TIPOS.get(os.path.splitext(ruta)[1].lower(), "application/octet-stream"))

    def json_del_cuerpo(self, cuerpo):
        try:
            return json.loads(cuerpo or b"{}")
        except Exception:
            return {}

    # ---------- GET ----------
    def do_GET(self):
        p = self.path.split("?")[0]
        if p == "/api/estado":
            return self.responder(self.estado_completo())
        if p == "/api/salidas":
            return self.responder(listar_salidas())
        if p == "/api/detectar":
            return self.responder(detectar_hardware())
        if p == "/api/buscar_blender":
            return self.responder({"rutas": buscar_blender()})
        if p.startswith("/salidas/"):                          # /salidas/<carpeta>/<archivo>
            partes = p[len("/salidas/"):].split("/")
            return self.archivo(ruta_segura(rutas.SALIDAS, partes) if len(partes) == 2 else None)
        # archivos de la interfaz: /, /css/estilos.css, /js/app.js, /libs/model-viewer.min.js ...
        partes = ["index.html"] if p == "/" else p.lstrip("/").split("/")
        return self.archivo(ruta_segura(rutas.INTERFAZ, partes))

    def estado_completo(self):
        t = dict(estado["trabajo"] or {})
        if t:
            t["segundos"] = round((t.get("fin") or time.time()) - t["inicio"])
        faltan = {m: modelos_faltantes(catalogo.modelos_de(m, True)) if rutas.COMFY else [] for m in catalogo.MOTORES}
        perfil = leer_perfil()
        return {"motor": estado["motor"], "motor_msg": estado["motor_msg"], "trabajo": t,
                "descargas": estado["descargas"], "faltan": faltan, "perfil": perfil,
                "rec": recomendar(perfil), "args": estado.get("motor_args", []),
                "paquete": paquete_instalado(), "blender": blender_exe()}

    # ---------- POST ----------
    def do_POST(self):
        p = self.path.split("?")[0]
        n = int(self.headers.get("Content-Length", 0))
        cuerpo = self.rfile.read(n) if n else b""

        if p == "/api/generar":
            campos = leer_multipart(cuerpo, self.headers.get("Content-Type", ""))
            try:
                op = json.loads(campos.get("opciones", b"{}").decode("utf-8"))
            except Exception:
                return self.responder({"error": "opciones inválidas"}, 400)
            imagenes = {v: campos[v] for v in catalogo.VISTAS if campos.get(v)}
            return self.responder(generar(op, imagenes))

        datos = self.json_del_cuerpo(cuerpo)

        if p == "/api/perfil":
            antes = recomendar(leer_perfil())["args"]
            guardar_perfil(datos)
            rec = recomendar(datos)
            # solo se reinicia el motor si cambian sus opciones de memoria
            reinicia = rec["args"] != antes and estado["motor"] in ("listo", "error") and rutas.COMFY is not None
            if reinicia:
                reiniciar_motor()
            return self.responder({"ok": True, "rec": rec, "reinicia": reinicia})

        if p == "/api/blender":
            c = os.path.basename(datos.get("carpeta", ""))
            if hay_trabajo_activo():
                return self.responder({"error": "Espera a que termine el trabajo actual."})
            if not blender_exe():
                return self.responder({"error": "Blender no encontrado. Indica su ruta en Editar › Preferencias."})
            if not c or not os.path.isfile(os.path.join(rutas.SALIDAS, c, "modelo.glb")):
                return self.responder({"error": "No existe ese modelo."})
            trabajo_blender(c, datos)
            return self.responder({"ok": True})

        if p == "/api/descargar":
            m = datos.get("motor", "pixal3d")
            lista = modelos_faltantes(catalogo.MOTORES["vistas_ia"] if m == "vistas_ia" else catalogo.modelos_de(m, True))
            descargar_varios(lista)
            return self.responder({"ok": True, "modelos": lista})

        if p == "/api/cancelar":
            try:
                motor_post("/interrupt", {})
            except Exception:
                pass
            t = estado["trabajo"]
            if t and t.get("estado") == "generando":
                t["estado"] = "cancelado"
                cancelar_blender(t["id"])
            return self.responder({"ok": True})

        if p == "/api/abrir":
            c = os.path.basename(datos.get("carpeta", ""))
            ruta = os.path.join(rutas.SALIDAS, c) if c else rutas.SALIDAS
            os.makedirs(ruta, exist_ok=True)
            if hasattr(os, "startfile"):
                os.startfile(ruta)                              # Windows: abre el Explorador
            else:
                subprocess.Popen(["xdg-open", ruta])            # Linux
            return self.responder({"ok": True})

        if p == "/api/borrar":
            c = os.path.basename(datos.get("carpeta", ""))
            if c:
                shutil.rmtree(os.path.join(rutas.SALIDAS, c), ignore_errors=True)
            return self.responder({"ok": True})

        return self.responder({"error": "no existe"}, 404)
