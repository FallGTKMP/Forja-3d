// =====================================================================
// visor.js — el visor 3D (model-viewer de Google) y el panel Información
// =====================================================================
const visor = $("#visor");

// controles de la barra del visor
$("#tono").onchange = () => visor.setAttribute("tone-mapping", $("#tono").value);
$("#expo").oninput = () => visor.exposure = $("#expo").value;
$("#btnRotar").onclick = () => { visor.toggleAttribute("auto-rotate"); $("#btnRotar").classList.toggle("on"); };
$("#btnLuz").onclick = () => {          // luz de estudio <-> luz plana (fondo claro)
  const plano = $(".lienzo").classList.toggle("plano");
  $("#btnLuz").classList.toggle("on", plano);
  visor.setAttribute("environment-image", plano ? "legacy" : "neutral");
  visor.shadowIntensity = plano ? 0.3 : 0.8;
};
$("#ver").onchange = () => cargarVisor();
$("#btnCarpeta").onclick = () => st.actual && api.post("/api/abrir", {carpeta: st.actual});

// Carga en el visor el archivo elegido en "Ver" (Final / Sin ajuste / Reducido)
function cargarVisor() {
  const base = `/salidas/${encodeURIComponent(st.actual)}/`, archivo = $("#ver").value || "modelo.glb";
  visor.src = base + archivo + "?t=" + Date.now();          // ?t= evita que el navegador use una copia vieja
  const a = $("#btnBajar");
  a.href = base + archivo;
  a.download = st.actual + "_" + archivo;
}

// Muestra un modelo de la galería: visor + panel Información
function mostrar(carpeta) {
  const m = st.lista.find(x => x.carpeta === carpeta);
  if (!m) return;
  st.actual = carpeta;

  const versiones = [["modelo.glb", "Final"]];
  if (m.sin_ajuste) versiones.push(["modelo_sin_ajuste.glb", "Sin ajuste de color"]);
  if (m.archivos.includes("modelo_reducido.glb")) versiones.push(["modelo_reducido.glb", "Reducido"]);
  $("#ver").innerHTML = versiones.map(([v, n]) => `<option value="${v}">${n}</option>`).join("");
  $("#verLbl").hidden = versiones.length < 2;
  cargarVisor();

  $("#vacio").hidden = true;
  $("#acciones").hidden = false;
  $("#hudNombre").textContent = "(1) " + nombreDe(carpeta);
  $$(".item").forEach(i => i.classList.toggle("on", i.dataset.c === carpeta));
  $("#info").innerHTML = htmlInformacion(m);

  const boton = $("#aplicarBlender");
  if (boton) boton.onclick = async () => {
    const r = await api.post("/api/blender", {carpeta, ...opExportar()});
    if (r.error) aviso(r.error); else { aviso(""); sondear(true); }
  };
}

function htmlInformacion(m) {
  const o = m.opciones || {}, b = m.blender;
  const fila = (k, v) => v === undefined || v === "" ? "" : `<tr><td>${k}</td><td>${v}</td></tr>`;
  let h = "<table>" +
    fila("Nombre", nombreDe(m.carpeta)) + fila("Fecha", fecha(m.carpeta)) +
    fila("Modo", o.modo === "varias" ? "Varias vistas" : !o.modo ? "" :
         o.completar === "ia" ? "1 imagen + vistas IA" : o.completar === "espejo" ? "1 imagen + espejo" : "1 imagen") +
    fila("Motor", o.modo === "varias" || (o.completar && o.completar !== "no") ? "Pixal3D multivista"
         : o.motor === "trellis2" ? "TRELLIS.2" : o.motor ? "Pixal3D" : "") +
    fila("Vistas", m.vistas.map(v => NOMBRES_VISTA[v] || v).join(", ")) +
    fila("Vistas IA", (m.vistas_ia || []).map(v =>
      `<a href="/salidas/${encodeURIComponent(m.carpeta)}/vista_ia_${v}.png" target="_blank" title="${NOMBRES_VISTA[v] || v}">` +
      `<img class="miniVista" src="/salidas/${encodeURIComponent(m.carpeta)}/vista_ia_${v}.png"></a>`).join("")) +
    fila("Calidad", o.calidad) +
    fila("Caras", o.caras ? (+o.caras).toLocaleString("es") : "") +
    fila("Semilla", o.semilla) +
    fila("Color", o.igualar_color === undefined ? "" : o.igualar_color ? `igualado ${Math.round((o.fuerza_color || 0) * 100)}%` : "original") +
    fila("Tiempo", m.segundos ? mmss(m.segundos) : "") +
    fila("Archivo", m.mb + " MB");
  if (b && b.reducido) {
    h += fila("Reducido", `${(+b.reducido).toLocaleString("es")} caras`) +
         fila("Topología", b.quads ? `${b.quads} quads · ${b.tris} tris` : "triángulos") +
         fila("Método", {quadriflow: "QuadriFlow", tris_a_quads: "Unir triángulos", triangulos: "Diezmado"}[b.metodo] || b.metodo);
  }
  h += "</table>";

  // botones de descarga de cada archivo que exista
  const archivos = [["modelo.glb", "GLB"], ["modelo.blend", ".blend"], ["modelo_reducido.glb", "Reducido GLB"], ["modelo_reducido.fbx", "Reducido FBX"]];
  h += `<div class="descargas">` + archivos
    .filter(([f]) => f === "modelo.glb" || m.archivos.includes(f))
    .map(([f, n]) => `<a class="btn mini" href="/salidas/${encodeURIComponent(m.carpeta)}/${f}" download="${m.carpeta}_${f}">${n}</a>`)
    .join("") + `</div>`;
  if (st.hayBlender) h += `<button class="btn" id="aplicarBlender" style="width:100%;margin-top:6px">Crear .blend / reducido con «Exportar»</button>`;
  return h;
}
