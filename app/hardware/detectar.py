"""
DETECTAR HARDWARE (solo Windows)
================================
Pregunta a Windows por PowerShell (WMI) qué procesador, RAM y tarjetas hay.
Problema conocido: Windows informa como máximo 4 GB de VRAM (AdapterRAM es de 32 bits),
así que para NVIDIA se consulta además `nvidia-smi`, que da el valor real.

El navegador recibe algo así y él elige el modelo del catálogo (interfaz/js/hardware.js):
    {"cpu_nombre": "Intel(R) Core(TM) i7-10700", "nucleos": 8, "hilos": 16, "ram": 32,
     "gpus": [{"nombre": "NVIDIA GeForce RTX 3060", "vram": 12}]}
"""
import json
import os
import subprocess

from nucleo.util import SIN_VENTANA

POWERSHELL = (
    "$c=Get-CimInstance Win32_Processor|Select-Object -First 1 Name,NumberOfCores,NumberOfLogicalProcessors;"
    "$m=(Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory;"
    "$g=Get-CimInstance Win32_VideoController|Select-Object Name,AdapterRAM;"
    "@{cpu=$c;ram=$m;gpus=@($g)}|ConvertTo-Json -Depth 3 -Compress"
)
GB = 2 ** 30


def detectar_hardware():
    out = {}
    if os.name != "nt":
        return out

    # 1) Procesador, RAM y tarjetas según Windows
    try:
        r = subprocess.run(["powershell", "-NoProfile", "-Command", POWERSHELL],
                           capture_output=True, text=True, timeout=25, creationflags=SIN_VENTANA)
        d = json.loads(r.stdout)
        c = d.get("cpu") or {}
        out["cpu_nombre"] = (c.get("Name") or "").strip()
        out["nucleos"] = c.get("NumberOfCores") or 0
        out["hilos"] = c.get("NumberOfLogicalProcessors") or 0
        out["ram"] = round((d.get("ram") or 0) / GB)
        out["gpus"] = [{"nombre": (x.get("Name") or "").strip(), "vram": round((x.get("AdapterRAM") or 0) / GB, 1)}
                       for x in d.get("gpus") or []]
    except Exception as e:
        out["error"] = str(e)[:200]

    # 2) VRAM real de las NVIDIA
    try:
        r = subprocess.run(["nvidia-smi", "--query-gpu=name,memory.total", "--format=csv,noheader,nounits"],
                           capture_output=True, text=True, timeout=10, creationflags=SIN_VENTANA)
        for linea in r.stdout.strip().splitlines():            # "NVIDIA GeForce RTX 3060, 12288"
            nombre, mb = [x.strip() for x in linea.rsplit(",", 1)]
            gpus = out.setdefault("gpus", [])
            for g in gpus:
                if g["nombre"] == nombre:
                    g["vram"] = round(int(mb) / 1024)
            if not any(g["nombre"] == nombre for g in gpus):
                gpus.append({"nombre": nombre, "vram": round(int(mb) / 1024)})
    except Exception:
        pass            # no hay NVIDIA o no hay nvidia-smi: no pasa nada
    return out
