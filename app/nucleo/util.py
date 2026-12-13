"""Funciones pequeñas de uso general."""
import json
import subprocess

# En Windows, evita que se abra una ventana negra cada vez que lanzamos un programa
SIN_VENTANA = getattr(subprocess, "CREATE_NO_WINDOW", 0)


def leer_json(ruta, por_defecto=None):
    """Lee un archivo JSON; si no existe o está roto devuelve `por_defecto`."""
    try:
        with open(ruta, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return por_defecto


def guardar_json(ruta, datos):
    with open(ruta, "w", encoding="utf-8") as f:
        json.dump(datos, f, ensure_ascii=False, indent=1)
