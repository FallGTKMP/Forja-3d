"""
LEER UN FORMULARIO "multipart/form-data"
========================================
Cuando el navegador sube archivos, el cuerpo llega dividido por una "frontera":

    --XYZ
    Content-Disposition: form-data; name="front"; filename="front.png"
    Content-Type: image/png

    <bytes del PNG>
    --XYZ
    Content-Disposition: form-data; name="opciones"

    {"modo": "una", ...}
    --XYZ--

Esta función devuelve {"front": b"...", "opciones": b"{...}"}.
"""


def leer_multipart(cuerpo, content_type):
    frontera = content_type.split("boundary=")[-1].strip().strip('"').encode()
    campos = {}
    for parte in cuerpo.split(b"--" + frontera):
        if b"\r\n\r\n" not in parte:
            continue
        cabecera, valor = parte.split(b"\r\n\r\n", 1)       # cabecera y contenido se separan por una línea vacía
        if valor.endswith(b"\r\n"):
            valor = valor[:-2]
        cabecera = cabecera.decode("utf-8", "replace")
        if 'name="' in cabecera:
            nombre = cabecera.split('name="', 1)[1].split('"', 1)[0]
            campos[nombre] = valor
    return campos
