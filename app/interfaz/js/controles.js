// =====================================================================
// controles.js — botones del panel de Propiedades, menús y atajos de teclado
// =====================================================================

// Botones "segmentados" (como los de Blender: [Rápida|Equilibrada|Máxima]).
// Marca el botón pulsado y llama a alCambiar con su data-v.
function seg(selector, alCambiar) {
  $(selector).addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    $(selector).querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    alCambiar(b.dataset.v);
  });
}

seg("#modoSel", v => { st.modo = v; pintarVistas(); });
seg("#motorSel", v => st.motor = v);
seg("#calidad", v => { st.calidad = v; notaCalidad(); });
seg("#topo", v => st.topo = v);
seg("#completarSel", v => { st.completar = v; notaCompletar(); sondear(true); });

// Explica qué hará "Completar" (las vistas que faltan: atrás y, si quieres, los lados)
function notaCompletar() {
  $("#opCompletarIA").hidden = st.completar !== "ia";
  $("#opMotor").hidden = st.modo === "varias" || st.completar !== "no";     // al completar se usa Pixal3D multivista
  $("#notaCompletar").textContent = {
    no: "",
    espejo: "La vista de atrás será tu imagen frontal volteada. Ideal para árboles, rocas y objetos casi simétricos.",
    ia: "Qwen-Image-Edit dibuja las vistas que faltan desde tu imagen frontal. La primera vez descarga unos 30 GB y necesita 32 GB de RAM.",
  }[st.completar];
}

function notaCalidad() {
  const recomendada = st.rec && st.rec.calidad_rec === st.calidad;
  $("#notaCalidad").textContent = TEXTO_CALIDAD[st.calidad] + (recomendada ? " · recomendada para tu PC" : "");
}

$("#azar").onclick = () => $("#semilla").value = Math.floor(Math.random() * 1e9);
$("#fuerza").oninput = () => $("#fuerzaV").textContent = $("#fuerza").value + "%";
$("#igualar").onchange = () => $("#fuerza").disabled = !$("#igualar").checked;
$("#reducir").onchange = () => $("#opReducir").hidden = !$("#reducir").checked;
$("#opReducir").hidden = true;

// Opciones del panel "Exportar" (se mandan al generar o al botón "Crear .blend / reducido")
const opExportar = () => ({
  blend: $("#blend").checked, reducir: $("#reducir").checked,
  caras_red: +$("#carasRed").value, topo: st.topo, tex_red: +$("#texRed").value,
});

// Menús: cualquier elemento con data-acc="x" ejecuta ACCIONES.x al hacer clic
const ACCIONES = {
  abrirSalidas: () => api.post("/api/abrir"),
  nuevo: () => { st.imgs = {}; st.alfa = {}; pintarVistas(); },
  prefs: () => abrirPrefs(),
  acerca: () => abrirPrefs("acerca"),
  cerrarPrefs: () => $("#prefs").hidden = true,
};
document.addEventListener("click", e => {
  const a = e.target.closest("[data-acc]");
  if (a) ACCIONES[a.dataset.acc]();
});
document.addEventListener("keydown", e => {
  if (e.ctrlKey && e.key === ",") { e.preventDefault(); abrirPrefs(); }      // Ctrl+, como en Blender
  if (e.key === "Escape") $("#prefs").hidden = true;
});
