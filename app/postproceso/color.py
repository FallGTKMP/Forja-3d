"""
AJUSTE DE COLOR Y MATERIAL DEL GLB
==================================
Por qué hace falta: la IA genera un "albedo" (color sin luz) y suele cambiar el tono
de tu dibujo (p. ej. verde oliva -> verde azulado). Además a veces pone algo de metal,
que refleja el entorno y tiñe aún más.

Qué hace:
  - igualar color: transferencia de color estilo Reinhard en espacio Lab.
      Lab separa la luz (L) del color (a = verde↔rojo, b = azul↔amarillo).
      Se iguala la media y la dispersión de a y b a las de tu imagen (solo los
      píxeles del objeto, usando la silueta), y L solo a medias para no copiar
      las sombras pintadas.
  - mate: pone metallicFactor = 0 en los materiales.

Cómo está hecho un GLB (para poder cambiar la textura sin librerías 3D):
    cabecera (12 bytes) | trozo JSON (descripción) | trozo BIN (datos)
  El PNG de la textura está dentro del BIN; el JSON dice en qué posición (bufferView).
  Al cambiar el PNG cambia su tamaño, así que se corren las posiciones de lo que va después.
"""
import io, json, struct


def leer_glb(ruta):
    with open(ruta, "rb") as f:
        d = f.read()
    magia, _, _ = struct.unpack_from("<III", d, 0)
    if magia != 0x46546C67:
        raise ValueError("no es GLB")
    pos, js, binario = 12, None, b""
    while pos < len(d):
        largo, tipo = struct.unpack_from("<II", d, pos)
        trozo = d[pos + 8: pos + 8 + largo]
        if tipo == 0x4E4F534A:
            js = json.loads(trozo.decode("utf-8"))
        elif tipo == 0x004E4942:
            binario = trozo
        pos += 8 + largo
    return js, bytearray(binario)


def escribir_glb(ruta, js, binario):
    j = json.dumps(js, separators=(",", ":")).encode("utf-8")
    j += b" " * (-len(j) % 4)
    b = bytes(binario) + b"\0" * (-len(binario) % 4)
    total = 12 + 8 + len(j) + 8 + len(b)
    with open(ruta, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, total))
        f.write(struct.pack("<II", len(j), 0x4E4F534A) + j)
        f.write(struct.pack("<II", len(b), 0x004E4942) + b)


def _textura_base(js):
    for m in js.get("materials", []):
        t = m.get("pbrMetallicRoughness", {}).get("baseColorTexture")
        if t is not None:
            img = js["images"][js["textures"][t["index"]]["source"]]
            if "bufferView" in img:
                return img["bufferView"]
    return None


def _reemplazar_vista(js, binario, iv, nuevo):
    bv = js["bufferViews"][iv]
    ini, viejo = bv.get("byteOffset", 0), bv["byteLength"]
    relleno = (viejo - len(nuevo)) % 4          # mantiene la alineación de 4 bytes
    delta = len(nuevo) + relleno - viejo
    binario[ini:ini + viejo] = nuevo + b"\0" * relleno
    bv["byteLength"] = len(nuevo)
    for i, otra in enumerate(js["bufferViews"]):
        if i != iv and otra.get("byteOffset", 0) >= ini + viejo:
            otra["byteOffset"] = otra.get("byteOffset", 0) + delta
    js["buffers"][0]["byteLength"] = len(binario)
    return binario


# --- color: sRGB <-> Lab ---
def _a_lab(np, rgb):
    c = rgb.astype(np.float32) / 255.0
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], np.float32)
    xyz = c @ M.T / np.array([0.95047, 1.0, 1.08883], np.float32)
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def _de_lab(np, lab):
    fy = (lab[..., 0] + 16) / 116
    fx, fz = fy + lab[..., 1] / 500, fy - lab[..., 2] / 200
    f = np.stack([fx, fy, fz], -1)
    xyz = np.where(f ** 3 > 0.008856, f ** 3, (f - 16 / 116) / 7.787) * np.array([0.95047, 1.0, 1.08883], np.float32)
    Mi = np.array([[3.2406, -1.5372, -0.4986], [-0.9689, 1.8758, 0.0415], [0.0557, -0.2040, 1.0570]], np.float32)
    c = np.clip(xyz @ Mi.T, 0, 1)
    c = np.where(c <= 0.0031308, 12.92 * c, 1.055 * c ** (1 / 2.4) - 0.055)
    return np.clip(c * 255 + 0.5, 0, 255).astype(np.uint8)


def transferir(np, Image, tex_png, ref_ruta, mascara_ruta, fuerza):
    tex = Image.open(io.BytesIO(tex_png))
    modo = tex.mode
    t = np.asarray(tex.convert("RGBA"))
    ref = Image.open(ref_ruta).convert("RGB")
    if mascara_ruta:
        m = np.asarray(Image.open(mascara_ruta).convert("L").resize(ref.size)) > 127
    else:
        m = np.ones(ref.size[::-1], bool)
    r = np.asarray(ref)[m]
    if len(r) < 500:
        return None
    rgb = t[..., :3]
    valido = (t[..., 3] > 0) & (rgb.astype(np.int32).sum(-1) > 6)   # ignora huecos negros del atlas
    if valido.sum() < 500:
        return None
    lab_t = _a_lab(np, rgb)
    lab_r = _a_lab(np, r)
    mt, st = lab_t[valido].mean(0), lab_t[valido].std(0) + 1e-3
    mr, sr = lab_r.mean(0), lab_r.std(0) + 1e-3
    escala = np.clip(sr / st, 0.6, 1.6)
    # la luz: solo la mitad (la imagen trae sombras pintadas que la textura no debe copiar)
    peso = np.array([0.5, 1.0, 1.0], np.float32) * fuerza
    nuevo = (lab_t - mt) * (1 + (escala - 1) * peso) + mt + (mr - mt) * peso
    salida = t.copy()
    salida[..., :3] = np.where(valido[..., None], _de_lab(np, nuevo), rgb)
    im = Image.fromarray(salida, "RGBA")
    if modo != "RGBA":
        im = im.convert("RGB")
    b = io.BytesIO()
    im.save(b, "PNG", compress_level=6)
    return b.getvalue()


def ajustar_glb(ruta, ref_ruta=None, mascara_ruta=None, fuerza=0.0, mate=False):
    """Devuelve lista de cambios hechos (texto)."""
    js, binario = leer_glb(ruta)
    hechos = []
    if mate:
        for m in js.get("materials", []):
            m.setdefault("pbrMetallicRoughness", {})["metallicFactor"] = 0.0
        hechos.append("mate")
    if fuerza > 0 and ref_ruta:
        try:
            import numpy as np
            from PIL import Image
        except ImportError:
            np = None
        iv = _textura_base(js)
        if np is not None and iv is not None:
            bv = js["bufferViews"][iv]
            ini = bv.get("byteOffset", 0)
            png = transferir(np, Image, bytes(binario[ini:ini + bv["byteLength"]]), ref_ruta, mascara_ruta, fuerza)
            if png:
                binario = _reemplazar_vista(js, binario, iv, png)
                hechos.append("color")
    if hechos:
        escribir_glb(ruta, js, binario)
    return hechos
