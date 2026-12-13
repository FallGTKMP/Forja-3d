"""
FORJA 3D LITE - PUNTO DE ENTRADA
===========================
Esto es lo que ejecuta ABRIR.bat:

    python inicio.py                    abre la app
    python inicio.py --sin-navegador    abre la app sin abrir el navegador
    python inicio.py --descargar todo   solo descarga modelos (lo usa INSTALAR.bat)

Al abrir la app pasan 4 cosas, cada una en su hilo:
  1. hilo "motor"     arranca ComfyUI (motor/comfy.py)
  2. hilo "vigilante" revisa cada 3 s el trabajo actual (trabajos/generar.py)
  3. servidor web     atiende al navegador en http://127.0.0.1:8191 (servidor_web/)
  4. se abre el navegador

Licencia: GNU GPL v3. Solo usa la biblioteca estándar de Python.
"""
import os
import sys
import threading
import webbrowser
from http.server import ThreadingHTTPServer

# El Python portable de ComfyUI NO agrega la carpeta del script a la búsqueda de módulos.
# Sin esta línea fallaría "import nucleo", "import motor", etc.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from nucleo import rutas                                     # noqa: E402  (va después de sys.path)
from motor.comfy import iniciar_motor                        # noqa: E402
from motor.descargas import descargar_consola                # noqa: E402
from trabajos.generar import vigilar_trabajo                 # noqa: E402
from servidor_web.manejador import Manejador                 # noqa: E402


def main():
    if "--descargar" in sys.argv:
        i = sys.argv.index("--descargar")
        return descargar_consola(sys.argv[i + 1] if len(sys.argv) > i + 1 else "todo")

    os.makedirs(rutas.SALIDAS, exist_ok=True)
    threading.Thread(target=iniciar_motor, daemon=True).start()       # 1
    threading.Thread(target=vigilar_trabajo, daemon=True).start()     # 2

    servidor = ThreadingHTTPServer(("127.0.0.1", rutas.PUERTO_APP), Manejador)   # 3
    url = "http://127.0.0.1:%d" % rutas.PUERTO_APP
    print("Forja 3D Lite abierta en", url)
    print("No cierres esta ventana mientras uses la app.")
    if "--sin-navegador" not in sys.argv:
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()    # 4
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
