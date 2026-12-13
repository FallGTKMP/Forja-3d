// =====================================================================
// sondeo.js — cada 1-2 segundos pregunta al servidor "¿cómo va todo?"
// =====================================================================
// GET /api/estado devuelve: motor, trabajo actual, descargas, perfil, recomendación, Blender...
// Con eso se actualiza: la píldora del motor, la barra de estado, las calidades permitidas,
// las descargas, la barra de progreso y el aviso de "Listo".

let temporizador;

async function sondear(unaVez) {
  clearTimeout(temporizador);
  let e;
  try {
    e = await api.get("/api/estado");
  } catch {
    $("#motor").textContent = "App cerrada";
    $("#motor").className = "pildora mal";
    temporizador = setTimeout(sondear, 3000);
    return;
  }
  pintarMotor(e);
  pintarBlender(e);
  pintarCalidades(e);
  primeraVez(e);
  pintarDescargas(e);
  const generando = pintarTrabajo(e);
  // mientras genera pregunta más seguido
  temporizador = setTimeout(sondear, unaVez === true ? 1000 : generando ? 800 : 2000);
}

function pintarMotor(e) {
  const texto = {apagado: "Motor apagado", iniciando: "Motor iniciando…", listo: "Motor listo", error: "Motor con error"}[e.motor];
  const p = e.perfil || {};
  $("#motor").className = "pildora " + (e.motor === "listo" && !e.motor_msg ? "ok" : e.motor === "error" || e.motor_msg ? "mal" : "");
  $("#motor").textContent = texto + (e.motor_msg ? " – " + e.motor_msg : "");
  // barra de estado (abajo)
  $("#eMotor").textContent = texto;
  $("#eHw").textContent = p.gpu_marca
    ? `${p.gpu_marca === "ninguna" ? "Sin GPU" : (p.gpu_modelo === "otra" ? "GPU" : p.gpu_modelo) + " " + p.vram + " GB"} · RAM ${p.ram} GB · ${p.nucleos} núcleos`
    : "Hardware sin configurar (Editar › Preferencias)";
  $("#eArgs").textContent = e.args && e.args.length ? "Opciones: " + e.args.join(" ") : "";
  // Preferencias › Motor
  $("#infoMotor").innerHTML = `<div class="filaProp"><span>Estado</span><b>${texto}</b></div>` +
    `<div class="filaProp"><span>Paquete</span><b>${e.paquete}</b></div>` +
    `<div class="filaProp"><span>Opciones</span><div>${(e.args || []).map(a => `<span class="etiqueta">${a}</span>`).join("") || "ninguna"}</div></div>` +
    (e.rec.avisos.length ? `<ul class="recLista">${e.rec.avisos.map(x => `<li>${x}</li>`).join("")}</ul>` : "");
}

function pintarBlender(e) {
  st.hayBlender = !!e.blender;
  $("#notaBlender").textContent = e.blender ? "Blender: " + e.blender
    : "Blender no encontrado: indica su ruta en Editar › Preferencias para crear .blend y versiones reducidas.";
  ["#blend", "#reducir"].forEach(s => $(s).disabled = !e.blender);
}

// Desactiva las calidades que tu tarjeta no aguanta
function pintarCalidades(e) {
  st.rec = e.rec;
  $$("#calidad button").forEach(b => {
    b.disabled = !e.rec.calidades.includes(b.dataset.v);
    b.title = b.dataset.v === e.rec.calidad_rec ? "Recomendada para tu PC" : b.disabled ? "Tu tarjeta no tiene memoria suficiente" : "";
  });
  if (!e.rec.calidades.includes(st.calidad)) st.calidad = e.rec.calidad_rec;
  $$("#calidad button").forEach(b => b.classList.toggle("on", b.dataset.v === st.calidad));
  notaCalidad();
}

// La primera vez sin perfil: abre Preferencias y detecta el hardware solo
function primeraVez(e) {
  if (st.perfilVisto) return;
  st.perfilVisto = true;
  const p = e.perfil || {};
  if (!p.gpu_marca) { ponerForm({}); abrirPrefs(); $("#detectar").click(); }
  else ponerForm(p);
}

function pintarDescargas(e) {
  const ds = $("#descargas");
  ds.innerHTML = "";
  for (const [n, d] of Object.entries(e.descargas)) {
    if (d.estado === "listo") continue;
    const pr = d.total ? 100 * d.hecho / d.total : 0;
    ds.insertAdjacentHTML("beforeend", `<div class="desc"><b>${n}</b><br>${d.estado} ${d.total ? MB(d.hecho) + " / " + MB(d.total) + " MB" : ""}` +
      `<div class="barra"><div style="width:${pr}%"></div></div></div>`);
  }
  // ¿faltan modelos para lo que está elegido ahora? (un botón por grupo)
  const grupos = [st.modo === "varias" || st.completar !== "no" ? "multivista" : st.motor];
  if (st.completar === "ia") grupos.push("vistas_ia");
  for (const clave of grupos) {
    const faltan = (e.faltan[clave] || []).filter(x => !(e.descargas[x] && e.descargas[x].estado !== "error"));
    if (!faltan.length || e.motor !== "listo") continue;
    const div = document.createElement("div");
    div.className = "desc";
    div.innerHTML = (clave === "vistas_ia" ? `Faltan ${faltan.length} modelo(s) de Qwen para crear vistas.` : `Faltan ${faltan.length} modelo(s) para este modo.`) +
      `<br><button class="btn" style="margin-top:6px">Descargar ahora</button>`;
    div.querySelector("button").onclick = () => api.post("/api/descargar", {motor: clave}).then(() => sondear(true));
    ds.appendChild(div);
  }
}

// Barra de progreso y aviso final. Devuelve true si hay un trabajo en marcha.
function pintarTrabajo(e) {
  const t = e.trabajo || {};
  const generando = t.estado === "generando";
  $("#progreso").hidden = !t.estado;
  $("#cancelar").hidden = !generando;
  $("#generar").disabled = generando || e.motor !== "listo";
  if (!t.estado) return false;

  let porcentaje = Math.min(99, 100 * (t.hechos || 0) / (t.total || 1));
  let etapa = t.etapa || "";
  if (t.paso && t.paso[1] > 1) etapa += ` (${t.paso[0]}/${t.paso[1]})`;
  if (t.estado === "listo") { porcentaje = 100; etapa = "Terminado"; }
  if (t.estado === "error") etapa = "Error";
  if (t.estado === "cancelado") etapa = "Cancelado";
  $("#etapa").textContent = etapa;
  $("#barra").style.width = porcentaje + "%";
  $("#tiempo").textContent = "Tiempo: " + mmss(t.segundos || 0);

  // avisar solo cuando CAMBIA el estado (no en cada sondeo)
  if (t.id !== st.ultimo || t.estado !== st.ultimoEstado) {
    if (t.estado === "listo" && st.ultimoEstado) avisoTerminado(t);
    if (t.estado === "error") aviso(t.error || "Error");
    st.ultimo = t.id;
    st.ultimoEstado = t.estado;
  }
  return generando;
}

function avisoTerminado(t) {
  const aj = t.ajustes || [], b = t.blender;
  aviso("Listo ✔" + (aj.includes("color") ? " · colores igualados a la imagen" : "") +
    (b && b.reducido ? `\nReducido: ${b.reducido} caras (${b.quads ? b.quads + " quads" : "triángulos"})` : "") +
    (aj.some(x => String(x).startsWith("error")) ? "\n(no se pudo ajustar el color: " + aj.join(", ") + ")" : "") +
    (t.blender_error ? "\n⚠ " + t.blender_error : ""), true);
  galeria().then(() => mostrar(t.resultado));
}
