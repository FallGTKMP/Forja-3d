"""
PERFIL DE HARDWARE
==================
El perfil es un JSON en datos/perfil.json, por ejemplo:

    {"gpu_marca": "nvidia", "gpu_modelo": "RTX 3060", "vram": 12,
     "cpu_marca": "intel", "cpu_serie": "i7", "nucleos": 8, "ram": 32,
     "blender": "C:\\...\\blender.exe"}

`recomendar(perfil)` traduce ese perfil a decisiones concretas:
  - args:        opciones de arranque de ComfyUI (--lowvram, --cache-none, ...)
  - calidades:   qué botones de calidad se pueden usar
  - calidad_rec: la calidad que se marca por defecto
  - avisos:      frases para el usuario
"""
import os

from nucleo import rutas
from nucleo.util import leer_json, guardar_json


def leer_perfil():
    return leer_json(rutas.PERFIL, {})


def guardar_perfil(perfil):
    os.makedirs(rutas.DATOS, exist_ok=True)
    guardar_json(rutas.PERFIL, perfil)


def paquete_instalado():
    """INSTALAR.bat escribe en motor/paquete.txt qué versión de ComfyUI bajó (nvidia, amd, intel...)."""
    try:
        with open(os.path.join(rutas.CARPETA_MOTOR, "paquete.txt"), encoding="utf-8") as f:
            return f.read().strip()
    except Exception:
        return "nvidia"


def recomendar(p):
    marca = p.get("gpu_marca", "nvidia")
    vram = float(p.get("vram", 12) or 0)        # GB de memoria de la tarjeta
    ram = float(p.get("ram", 32) or 0)          # GB de memoria del PC
    args, avisos = [], []

    # 1) Tarjeta gráfica -> modo de memoria del motor y calidades permitidas
    if marca == "ninguna" or vram <= 0:
        args.append("--cpu")
        avisos.append("Sin tarjeta gráfica: todo irá en el procesador y cada modelo puede tardar horas.")
        calidades, rec = ["rapida"], "rapida"
    else:
        if vram < 6:
            args.append("--novram")     # casi nada en la GPU
        elif vram < 10:
            args.append("--lowvram")    # mueve partes del modelo a la RAM
        elif vram >= 24:
            args.append("--highvram")   # deja los modelos cargados en la GPU

        if vram < 10:
            calidades, rec = ["rapida"], "rapida"
            avisos.append("Con menos de 10 GB de VRAM solo se permite la calidad Rápida.")
        elif vram < 16:
            calidades, rec = ["rapida", "equilibrada", "maxima"], "equilibrada"
            avisos.append("Máxima puede quedarse sin memoria de video con %g GB; prueba primero Equilibrada." % vram)
        else:
            calidades, rec = ["rapida", "equilibrada", "maxima"], "maxima"

        if marca == "amd":
            avisos.append("AMD funciona con ROCm en Windows (mejor en RX 7000/9000). Es más nuevo que NVIDIA y puede fallar.")
        if marca == "intel":
            avisos.append("Intel Arc funciona con XPU (experimental). Si falla, el detalle queda en datos\\motor.log.")
        if marca == "nvidia" and p.get("gpu_serie") == "gtx10":
            avisos.append("Las GTX 10 usan el paquete antiguo (CUDA 12.6) y no tienen núcleos para int8: irá lento.")

    # 2) RAM del PC: con poca RAM no se guardan resultados intermedios
    if ram and ram <= 16:
        args.append("--cache-none")
        avisos.append("Con %g GB de RAM el motor no guarda nada en caché: más lento al repetir, pero no se queda sin memoria." % ram)

    # 3) Procesador: solo afecta a remallado, UV y horneado
    nucleos = int(p.get("nucleos", 0) or 0)
    if nucleos and nucleos <= 4:
        avisos.append("Con %d núcleos el remallado, las UV y el horneado tardarán más." % nucleos)

    # 4) Crear vistas con IA (Qwen-Image-Edit, ~30 GB de modelos): pide mucha RAM
    if ram and ram < 32:
        avisos.append("Crear vistas con IA (Qwen) usa modelos de unos 30 GB: con %g GB de RAM puede ir muy lento o fallar." % ram)

    # 5) ¿El ComfyUI instalado corresponde a la tarjeta elegida?
    esperado = {"nvidia": "nvidia", "amd": "amd", "intel": "intel", "ninguna": None}.get(marca)
    if p.get("gpu_serie") == "gtx10":
        esperado = "nvidia_cu126"
    if esperado and esperado != paquete_instalado():
        avisos.append("El motor instalado es para %s. Vuelve a ejecutar INSTALAR.bat y elige tu tarjeta." % paquete_instalado().upper())

    return {"args": args, "calidades": calidades, "calidad_rec": rec, "avisos": avisos}
