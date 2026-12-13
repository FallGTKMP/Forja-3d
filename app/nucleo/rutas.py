"""
RUTAS Y PUERTOS
===============
Aquí se calcula, UNA sola vez al arrancar, dónde está cada cosa.
Así ningún otro archivo tiene que adivinar rutas.

Estructura de carpetas que espera el programa:

    forja3d/                 <- RAIZ
    ├── app/                 <- APP (este código)
    │   └── interfaz/        <- INTERFAZ (HTML, CSS y JS que ve el usuario)
    ├── motor/               <- ComfyUI portable (lo descarga INSTALAR.bat)
    ├── salidas/             <- SALIDAS (un subcarpeta por cada modelo generado)
    └── datos/               <- DATOS (perfil, registros .log)
"""
import os
import sys
import uuid

# --- carpetas del programa ---
APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # .../forja3d/app
RAIZ = os.path.dirname(APP)                                          # .../forja3d
INTERFAZ = os.path.join(APP, "interfaz")
SALIDAS = os.path.join(RAIZ, "salidas")
DATOS = os.path.join(RAIZ, "datos")
PERFIL = os.path.join(DATOS, "perfil.json")       # hardware y ruta de Blender que elige el usuario
CARPETA_MOTOR = os.path.join(RAIZ, "motor")

# --- puertos: la app (lo que abre el navegador) y el motor (ComfyUI, oculto) ---
PUERTO_APP = 8191
PUERTO_MOTOR = 8190
MOTOR_URL = "http://127.0.0.1:%d" % PUERTO_MOTOR

# Nombre con el que esta app se identifica ante ComfyUI (para recibir SOLO sus eventos)
CLIENTE = "forja3d-" + uuid.uuid4().hex[:8]


def buscar_portable():
    """
    Busca dentro de motor/ la carpeta que contiene ComfyUI/main.py.
    El ComfyUI portable trae su propio Python en "python_embeded" (sí, mal escrito a propósito por ellos).
    Devuelve (carpeta_portable, ruta_python) o (None, None) si no está instalado.
    """
    for raiz, dirs, _ in os.walk(CARPETA_MOTOR):
        if "ComfyUI" in dirs and os.path.isfile(os.path.join(raiz, "ComfyUI", "main.py")):
            for py in ("python_embeded", "python_embedded"):
                exe = os.path.join(raiz, py, "python.exe")
                if os.path.isfile(exe):
                    return raiz, exe
            return raiz, sys.executable          # sin Python propio: usa el mismo que esta app
        # no bajar más de 2 niveles (motor/ComfyUI_windows_portable/ComfyUI)
        if raiz.count(os.sep) - CARPETA_MOTOR.count(os.sep) > 2:
            dirs[:] = []
    return None, None


PORTABLE, PYTHON_MOTOR = buscar_portable()
COMFY = os.path.join(PORTABLE, "ComfyUI") if PORTABLE else None      # None = motor no instalado
