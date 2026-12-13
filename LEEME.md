# Forja 3D

Convierte imágenes en modelos 3D con textura (GLB) en tu PC, sin internet y sin cuentas.
Interfaz en 7 idiomas (🌐 arriba a la derecha o Editar › Preferencias › Interfaz). English: README.md.
Usa los modelos abiertos **TRELLIS.2** (Microsoft, MIT) y **Pixal3D** (Tencent ARC) a través de ComfyUI, que funciona como motor oculto.

## Instalar (Windows 10/11)
1. Descomprime en una carpeta **sin espacios**, por ejemplo `C:\Forja3D\`.
2. Ejecuta `INSTALAR.bat`. Te pregunta tu tarjeta (NVIDIA, NVIDIA GTX 10, AMD, Intel o solo procesador), descarga el motor (~2 GB) y, si quieres, los modelos.
3. Abre con `ABRIR.bat`. Se abre el navegador en http://127.0.0.1:8191

La primera vez se abre **Editar › Preferencias › Sistema**: pulsa *Detectar mi hardware* (o elige tarjeta, VRAM, procesador y RAM a mano) y guarda. Según eso la app ajusta la memoria del motor y las calidades permitidas.

Necesitas el driver de tu tarjeta al día. Espacio libre recomendado: 30 GB.

## Modos
- **1 imagen frontal**: elige el motor.
  - *Pixal3D*: más fiel a la imagen; calcula solo la cámara con MoGe.
  - *TRELLIS.2*: el modelo original de Microsoft.
- **Varias vistas**: frente (obligatorio) + izquierda, atrás y/o derecha. Mejor detalle en lo que no se ve de frente.
  Las vistas deben tener la misma escala y estar centradas (giro de 90° entre cada una).
  Marca "Son fotos reales" solo si son fotos de cámara.

## Completar vistas (para que la parte de atrás no salga inventada)
En **Imágenes › Completar**:
- **Espejo**: la vista de atrás es tu imagen frontal volteada. Instantáneo; ideal para árboles, rocas y objetos casi simétricos.
- **IA**: Qwen-Image-Edit 2511 con el LoRA *Multiple-Angles* (plantilla oficial de ComfyUI) dibuja la vista de atrás
  y, si marcas *También los lados*, izquierda y derecha. Luego se usa Pixal3D multivista.
  La primera vez descarga unos 30 GB y pide 32 GB de RAM. Las vistas dibujadas se guardan como `vista_ia_*.png`.
  Si los lados salen cambiados, marca *Invertir lados*.

## Color
La textura que genera la IA es un *albedo*: le quita la luz y las sombras pintadas de tu imagen, y suele salir más saturada o con otro tono.
Con **Igualar colores a la imagen** (activado por defecto) la app ajusta la textura a los colores de tu imagen al terminar.
**Material mate** quita el metal, que refleja el entorno y tiñe el color.
Se guarda también `modelo_sin_ajuste.glb` para comparar (botón *Sin ajuste* en el visor).

## Blender: .blend y versión reducida
Necesitas Blender instalado (4.2 o más nuevo). La app lo busca sola; si no, pon la ruta de `blender.exe` en **Editar › Preferencias › Sistema › Blender**.
En el panel **Exportar**:
- **Archivo .blend**: el modelo con sus texturas empaquetadas, listo para abrir.
- **Versión reducida**: crea un low poly del número de caras que elijas.
  - *Cuadriláteros*: usa QuadriFlow (incluido en Blender). Si la malla no lo permite, une triángulos en cuadriláteros.
  - *Triángulos*: diezmado clásico.
  - El color y el relieve (mapa de normales) se hornean del modelo original con Cycles, en tu GPU si se puede.
  - Salen `modelo_reducido.glb` (el formato GLB siempre guarda triángulos), `modelo_reducido.fbx` (conserva los cuadriláteros) y el .blend con las colecciones *Original* (oculta) y *Reducido*.
- También puedes aplicarlo a un modelo ya generado: elígelo en el Esquema y pulsa *Crear .blend / reducido* en Información.
Registro de Blender: `datos\blender.log`.

## Ajustes
- **Calidad**: Rápida (1024 / textura 2K), Equilibrada (1280 / 2K), Máxima (1536 / 4K).
  Con 12 GB de VRAM empieza por Equilibrada; si sale "out of memory", baja a Rápida.
- **Polígonos**: 50 mil para juegos de PC, 20 mil para móvil.
- **Semilla**: cambia el resultado con la misma imagen.

El GLB sale con UV, color, metálico, rugosidad, normales y oclusión ambiental.
Se guarda en `salidas\<fecha>_<nombre>\modelo.glb` junto con tus imágenes de entrada.

## Archivos
- `app\` – el código, por carpetas (ver GUIA_DEL_CODIGO.md).
- `datos\motor.log` – registro del motor si algo falla.
- `ACTUALIZAR_MOTOR.bat` – actualiza ComfyUI si la app dice que faltan nodos.

## Licencia
Forja 3D: GNU GPL v3. Interfaz inspirada en Blender, sin relación con la Blender Foundation. ComfyUI: GPL v3. TRELLIS.2: MIT. Revisa la licencia de Pixal3D antes de usos comerciales.
