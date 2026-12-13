# Guía del código de Forja 3D

Esta guía explica cómo está organizado el programa y por dónde empezar a leerlo.
Cada archivo trae arriba un comentario que dice qué hace; aquí está el mapa general.

## La idea en una frase

Un **servidor en Python** (sin librerías externas) que hace de puente entre:
- la **interfaz** (una página web que se abre en tu navegador),
- **ComfyUI** (el "motor" que ejecuta la IA de TRELLIS.2 / Pixal3D),
- y **Blender** (para el .blend y la versión reducida).

```
 Navegador (interfaz/)          Servidor Python (app/)                 Programas externos
 ─────────────────────          ───────────────────────                ──────────────────
  botón Generar  ── POST /api/generar ──▶ trabajos/generar.py ── POST /prompt ──▶ ComfyUI
  barra progreso ◀── GET /api/estado ──── nucleo/estado.py   ◀── WebSocket ────── ComfyUI
  visor 3D       ◀── GET /salidas/... ─── postproceso/color.py
                                          postproceso/blender.py ── blender -b ──▶ Blender
```

## Carpetas

```
forja3d/
├── INSTALAR.bat           baja ComfyUI portable y los modelos
├── ABRIR.bat              ejecuta app\inicio.py con el Python de ComfyUI
├── ACTUALIZAR_MOTOR.bat   actualiza ComfyUI
├── GUIA_DEL_CODIGO.md     esta guía
└── app/
    ├── inicio.py                 ★ EMPIEZA AQUÍ: arranca todo
    │
    ├── nucleo/                   lo compartido
    │   ├── rutas.py              carpetas, puertos, dónde está ComfyUI
    │   ├── estado.py             la "memoria" mientras la app está abierta
    │   └── util.py               leer/guardar JSON
    │
    ├── hardware/                 tu PC
    │   ├── perfil.py             guarda tus Preferencias y decide las opciones de memoria
    │   └── detectar.py           pregunta a Windows qué hardware hay
    │
    ├── motor/                    ComfyUI
    │   ├── comfy.py              arrancarlo y hablarle por HTTP
    │   ├── websocket.py          progreso en vivo (cliente WebSocket hecho a mano)
    │   ├── catalogo.py           qué modelos hay, URLs, nombres de etapas
    │   ├── flujos.py             ★ el grafo de nodos: de imagen a GLB
    │   └── descargas.py          baja los .safetensors (con reanudación)
    │
    ├── trabajos/                 el ciclo de vida de un modelo
    │   ├── generar.py            ★ empezar, terminar y posprocesar
    │   └── salidas.py            la galería
    │
    ├── postproceso/              después del motor
    │   ├── color.py              iguala colores (espacio Lab) y quita el metal
    │   ├── blender.py            busca Blender y lo lanza sin ventana
    │   └── blender_proc.py       ★ script que corre DENTRO de Blender (QuadriFlow, horneado)
    │
    ├── servidor_web/             el "mesero"
    │   ├── manejador.py          cada dirección /api/... y qué función llama
    │   └── multipart.py          lee las imágenes subidas
    │
    └── interfaz/                 lo que ves en el navegador
        ├── index.html            la estructura de la pantalla
        ├── css/estilos.css       el tema estilo Blender
        ├── libs/model-viewer.min.js   visor 3D de Google (no tocar)
        └── js/                   cargados en este orden:
            ├── i18n.js           idiomas (traduce lo que aparece en pantalla)
            ├── hardware.js       catálogo de tarjetas y procesadores
            ├── util.js           $, aviso, api
            ├── estado.js         st: lo que recuerda la interfaz
            ├── controles.js      botones, menús, atajos
            ├── imagenes.js       casillas de imágenes
            ├── generar.js        botón Generar
            ├── visor.js          visor 3D + panel Información
            ├── galeria.js        Esquema
            ├── preferencias.js   ventana de Preferencias
            ├── sondeo.js         ★ pregunta el estado cada 1-2 s y pinta todo
            └── inicio.js         arranque
```

## Recorrido de un "Generar" (léelo con los archivos abiertos)

1. **interfaz/js/generar.js** junta tus imágenes y opciones y hace `POST /api/generar`.
2. **servidor_web/manejador.py** (`do_POST`) lee el formulario con `multipart.py` y llama a `generar()`.
3. **trabajos/generar.py** → `generar()`:
   guarda las imágenes, pide a **motor/flujos.py** el grafo y lo manda a ComfyUI (`POST /prompt`).
4. Mientras ComfyUI trabaja, **motor/websocket.py** recibe "estoy en el nodo k2, paso 5/20"
   y lo anota en `estado["trabajo"]`.
5. **interfaz/js/sondeo.js** pide `GET /api/estado` cada segundo y mueve la barra.
6. Cuando ComfyUI dice "terminé", `terminar_trabajo()` busca el GLB y `posproceso()`:
   - **postproceso/color.py** iguala colores y quita metal,
   - **postproceso/blender.py** abre Blender con **blender_proc.py** si pediste .blend o reducido.
7. El trabajo pasa a `listo`; `sondeo.js` lo nota, recarga la galería y lo muestra en el visor.

## Conceptos que conviene repasar

| Concepto | Dónde se usa | Qué buscar |
|---|---|---|
| Hilos (`threading`) | inicio.py, comfy.py, generar.py | varias tareas a la vez sin congelar la app |
| HTTP y JSON | manejador.py, comfy.py, util.js | `GET`/`POST`, códigos 200/404 |
| WebSocket | motor/websocket.py | handshake "101", tramas |
| Grafo de nodos | motor/flujos.py | `["k1", 0]` = salida 0 del nodo k1 |
| Difusión (KSampler) | motor/flujos.py | ruido → objeto en N pasos, semilla, CFG |
| Formato GLB | postproceso/color.py | cabecera + JSON + BIN, bufferViews |
| Espacio de color Lab | postproceso/color.py | L luz, a verde↔rojo, b azul↔amarillo |
| API de Blender (`bpy`) | postproceso/blender_proc.py | `bpy.ops`, modificadores, horneado Cycles |
| DOM y eventos | interfaz/js/ | `querySelector`, `onclick`, `fetch` |
| MutationObserver | interfaz/js/i18n.js | traducir lo que aparece en pantalla |

## Para experimentar sin romper nada

- Cambia textos o colores en `interfaz/css/estilos.css` y recarga el navegador (F5): no hace falta reiniciar.
- Los cambios en `.py` necesitan cerrar la ventana negra y volver a abrir `ABRIR.bat`.
- Para ver qué grafo se manda a ComfyUI, añade en `trabajos/generar.py`, después de `grafo = ...`:
  `json.dump(grafo, open("ultimo_grafo.json", "w"), indent=1)`
- Los errores quedan en `datos\motor.log` y `datos\blender.log`.
