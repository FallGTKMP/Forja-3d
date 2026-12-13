"""
SALIDAS (la galería)
====================
Cada modelo tiene su carpeta en salidas/:

    salidas/20261213_083547_52c6_arbol/
        entrada_front.png         imagen(es) que subiste
        vista_ia_back.png         vistas que dibujó Qwen (si usaste "Crear con IA")
        modelo.glb                resultado final (con ajuste de color)
        modelo_sin_ajuste.glb     tal cual salió del motor
        ajustes.json              opciones usadas y tiempo
        modelo.blend              (si pediste .blend)
        modelo_reducido.glb/.fbx  (si pediste versión reducida)
        blender.json              conteo de caras de la versión reducida
"""
import os

from nucleo import rutas
from nucleo.util import leer_json

EXTRAS = ("modelo.blend", "modelo_reducido.glb", "modelo_reducido.fbx")


def listar_salidas():
    if not os.path.isdir(rutas.SALIDAS):
        return []
    lista = []
    for c in sorted(os.listdir(rutas.SALIDAS), reverse=True):      # más nuevo primero (el nombre empieza por la fecha)
        p = os.path.join(rutas.SALIDAS, c)
        glb = os.path.join(p, "modelo.glb")
        if not os.path.isfile(glb):
            continue
        info = leer_json(os.path.join(p, "ajustes.json"), {})
        lista.append({
            "carpeta": c,
            "mb": round(os.path.getsize(glb) / 1e6, 1),
            "vistas": [f[8:-4] for f in os.listdir(p) if f.startswith("entrada_")],   # entrada_front.png -> front
            "vistas_ia": [f[9:-4] for f in os.listdir(p) if f.startswith("vista_ia_")],  # vista_ia_back.png -> back
            "sin_ajuste": os.path.isfile(os.path.join(p, "modelo_sin_ajuste.glb")),
            "segundos": info.get("segundos"),
            "opciones": info.get("opciones", {}),
            "archivos": [f for f in EXTRAS if os.path.isfile(os.path.join(p, f))],
            "blender": leer_json(os.path.join(p, "blender.json")),
        })
    return lista[:200]
