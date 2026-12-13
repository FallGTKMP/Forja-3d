// =====================================================================
// galeria.js — el "Esquema" (lista de modelos hechos)
// =====================================================================
async function galeria() {
  st.lista = await api.get("/api/salidas");
  const g = $("#galeria");
  g.innerHTML = "";
  if (!st.lista.length) g.innerHTML = '<div class="item"><b class="nota">vacía</b></div>';
  for (const m of st.lista) g.appendChild(filaGaleria(m));
}

function filaGaleria(m) {
  const d = document.createElement("div");
  d.className = "item" + (m.carpeta === st.actual ? " on" : "");
  d.dataset.c = m.carpeta;
  const vista = m.vistas.includes("front") ? "front" : m.vistas[0];
  d.innerHTML = `<span class="tri">▽</span>` +
    `<img src="/salidas/${encodeURIComponent(m.carpeta)}/entrada_${vista}.png">` +
    `<b title="${m.carpeta}">${nombreDe(m.carpeta)}</b>` +
    `<button class="borrar" title="Borrar">🗑</button>`;
  d.onclick = e => {
    if (!e.target.classList.contains("borrar")) return mostrar(m.carpeta);
    if (confirm(T("¿Borrar {0}?", m.carpeta))) api.post("/api/borrar", {carpeta: m.carpeta}).then(galeria);
  };
  return d;
}
