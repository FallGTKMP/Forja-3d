# Forja 3D

**Image → textured 3D model on your own PC.** No cloud, no account, no upload.
Blender-style interface · 7 languages · GLB, `.blend` and low-poly FBX output.

> **Editions** — `main` branch: **Forja 3D** (full, this one). `lite` branch: **Forja 3D Lite** (lighter, for 8–12 GB GPUs).

## What it does
- **1 image or up to 4 views** (front / left / back / right) → 3D model with PBR textures (color, roughness, normal, AO).
- Engines: **Pixal3D** (more faithful to the image) and **TRELLIS.2** (Microsoft), running locally through ComfyUI.
- **Complete missing views** — *Mirror* (back = flipped front) or *AI*: Qwen-Image-Edit 2511 + Multiple-Angles LoRA draws the back and sides before building the 3D. *(full edition only)*
- **Color matching** to your image and **matte material** (removes metallic tint).
- **Blender**: `.blend` with packed textures and a **reduced version** in **quads** (QuadriFlow) or **triangles**, with color and normals baked from the original.
- **Hardware preferences**: detects your GPU, VRAM, CPU and RAM and sets the engine's memory options and allowed quality.
- Interface in Español, English, Português, Français, Deutsch, 日本語, 中文.

## Requirements
- Windows 10/11, NVIDIA RTX recommended (AMD RX 7000/9000 and Intel Arc: experimental).
- 12 GB VRAM for *Balanced* quality, 32 GB RAM. *AI views* need ~30 GB more disk and 32 GB RAM.
- Blender 4.2+ (optional, for `.blend` and reduced versions).
- ~30 GB free disk (engine + models).

## Install
1. Download and unzip into a folder **without spaces**, e.g. `C:\Forja3D\`.
2. Run `INSTALAR.bat`, choose your GPU and which models to download.
3. Open `ABRIR.bat`. On first launch press *Detect my hardware* and save.

The installer and file names are in Spanish; the interface follows your language (🌐 top right).

## For developers
The code is split by folders and commented in Spanish. Start with [`GUIA_DEL_CODIGO.md`](GUIA_DEL_CODIGO.md) (code map and the full "Generate" walkthrough).
Pure Python standard library + plain HTML/CSS/JS, no build step.

## License
**GNU GPL v3** — see [`LICENSE`](LICENSE). Third-party components: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
Interface inspired by Blender; not affiliated with the Blender Foundation.

---

# Forja 3D (Español)

**De imagen a modelo 3D con textura en tu propio PC.** Sin nube, sin cuenta, sin subir nada.
Interfaz estilo Blender · 7 idiomas · salida GLB, `.blend` y FBX low poly.

> **Ediciones** — rama `main`: **Forja 3D** (completa, esta). Rama `lite`: **Forja 3D Lite** (más ligera, para tarjetas de 8–12 GB).

## Qué hace
- **1 imagen o hasta 4 vistas** (frente / izquierda / atrás / derecha) → modelo 3D con texturas PBR (color, rugosidad, normales, oclusión).
- Motores: **Pixal3D** (más fiel a la imagen) y **TRELLIS.2** (Microsoft), en local mediante ComfyUI.
- **Completar vistas** — *Espejo* (atrás = frente volteado) o *IA*: Qwen-Image-Edit 2511 + LoRA Multiple-Angles dibuja atrás y los lados antes de crear el 3D. *(solo edición completa)*
- **Igualar colores** a tu imagen y **material mate** (quita el tinte metálico).
- **Blender**: `.blend` con texturas empaquetadas y **versión reducida** en **cuadriláteros** (QuadriFlow) o **triángulos**, con color y normales horneados del original.
- **Preferencias de hardware**: detecta tarjeta, VRAM, procesador y RAM, y ajusta la memoria del motor y las calidades permitidas.

## Requisitos
- Windows 10/11, NVIDIA RTX recomendada (AMD RX 7000/9000 e Intel Arc: experimental).
- 12 GB de VRAM para calidad *Equilibrada*, 32 GB de RAM. *Vistas IA*: unos 30 GB más de disco y 32 GB de RAM.
- Blender 4.2 o superior (opcional, para `.blend` y versiones reducidas).
- Unos 30 GB libres (motor + modelos).

## Instalar
1. Descarga y descomprime en una carpeta **sin espacios**, por ejemplo `C:\Forja3D\`.
2. Ejecuta `INSTALAR.bat`, elige tu tarjeta y qué modelos bajar.
3. Abre `ABRIR.bat`. La primera vez pulsa *Detectar mi hardware* y guarda.

Guía completa de uso: [`LEEME.md`](LEEME.md). Guía del código: [`GUIA_DEL_CODIGO.md`](GUIA_DEL_CODIGO.md).

## Licencia
**GNU GPL v3**. Componentes de terceros en [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
Interfaz inspirada en Blender; sin relación con la Blender Foundation.
