"""
ESTADO COMPARTIDO
=================
El programa usa varios HILOS (threads) a la vez:
  - el servidor web responde al navegador,
  - otro hilo arranca y vigila el motor,
  - otro escucha el progreso por WebSocket,
  - otro descarga modelos, otro corre Blender...

Todos leen y escriben este diccionario `estado`. El navegador lo pide cada
segundo (GET /api/estado) y así dibuja la barra de progreso.

`cerrojo` es un candado: lo usa quien necesita que dos hilos no hagan
lo mismo al mismo tiempo (por ejemplo, terminar un trabajo dos veces).
"""
import threading

estado = {
    "motor": "apagado",   # apagado | iniciando | listo | error
    "motor_msg": "",      # texto de aviso del motor (se muestra arriba a la derecha)
    "motor_args": [],     # opciones de memoria con las que se arrancó ComfyUI
    "faltan_nodos": False,
    "trabajo": None,      # el trabajo actual (ver trabajos/generar.py para sus campos)
    "descargas": {},      # nombre_de_modelo -> {"hecho": bytes, "total": bytes, "estado": texto}
}

cerrojo = threading.Lock()


def hay_trabajo_activo():
    t = estado["trabajo"]
    return bool(t and t.get("estado") == "generando")
