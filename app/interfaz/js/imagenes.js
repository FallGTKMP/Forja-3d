// =====================================================================
// imagenes.js — las casillas donde se sueltan las imágenes
// =====================================================================

// Dibuja las casillas: 1 en modo "una", 4 en modo "varias"
function pintarVistas() {
  const varias = st.modo === "varias";
  $("#opMotor").hidden = varias;
  $("#opFotos").hidden = !varias;
  $("#notaModo").textContent = varias
    ? "Frente + 1 a 3 vistas más, misma escala y centradas, giradas 90°. Más fiel por detrás."
    : "Una imagen de frente. La IA imagina lo que no se ve.";

  const vistas = varias ? ["front", "left", "back", "right"] : ["front"];
  const cont = $("#vistas");
  cont.className = "vistas" + (varias ? "" : " una");
  cont.innerHTML = "";
  for (const v of vistas) cont.appendChild(casilla(v));
}

function casilla(v) {
  const d = document.createElement("div");
  d.className = "vista";
  const im = st.imgs[v];
  d.innerHTML = `<span class="etq">${NOMBRES_VISTA[v]}${v === "front" ? ' <span class="req">●</span>' : ""}</span>` +
    (im ? `<img src="${im.url}"><button class="quitar" title="Quitar">✕</button>` +
          (st.alfa[v] ? '<span class="alfa">transparencia</span>' : "")
        : `<div class="mas">＋</div><div>Soltar o clic</div>`);

  // un <input type=file> invisible: al hacer clic en la casilla se abre el selector de archivos
  const inp = document.createElement("input");
  inp.type = "file"; inp.accept = "image/png,image/jpeg,image/webp"; inp.hidden = true;
  inp.onchange = () => inp.files[0] && cargarImagen(v, inp.files[0]);
  d.appendChild(inp);

  d.onclick = e => {
    if (e.target.classList.contains("quitar")) { delete st.imgs[v]; delete st.alfa[v]; pintarVistas(); }
    else inp.click();
  };
  // arrastrar y soltar
  d.ondragover = e => { e.preventDefault(); d.classList.add("sobre"); };
  d.ondragleave = () => d.classList.remove("sobre");
  d.ondrop = e => { e.preventDefault(); d.classList.remove("sobre"); e.dataTransfer.files[0] && cargarImagen(v, e.dataTransfer.files[0]); };
  return d;
}

// Convierte cualquier imagen a PNG y mira si tiene transparencia real
// (si más del 2 % de los píxeles es transparente, se usará su canal alfa en vez de quitar el fondo)
function cargarImagen(vista, archivo) {
  const url = URL.createObjectURL(archivo), im = new Image();
  im.onload = () => {
    const lienzo = document.createElement("canvas");
    lienzo.width = im.naturalWidth; lienzo.height = im.naturalHeight;
    const ctx = lienzo.getContext("2d");
    ctx.drawImage(im, 0, 0);
    let transparente = false;
    try {
      const px = ctx.getImageData(0, 0, lienzo.width, lienzo.height).data;   // [r,g,b,a, r,g,b,a, ...]
      let n = 0;
      for (let i = 3; i < px.length; i += 16) if (px[i] < 200) n++;            // revisa 1 de cada 4 píxeles
      transparente = n > px.length / 16 * 0.02;
    } catch (e) {}
    lienzo.toBlob(b => { st.imgs[vista] = {blob: b, url}; st.alfa[vista] = transparente; pintarVistas(); }, "image/png");
  };
  im.src = url;
}
