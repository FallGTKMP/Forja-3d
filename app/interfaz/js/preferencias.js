// =====================================================================
// preferencias.js — ventana Editar › Preferencias (hardware, Blender, idioma)
// =====================================================================
// Los catálogos GPUS y CPUS y las funciones buscarGpu / buscarCpu están en hardware.js

function abrirPrefs(categoria = "sistema") {
  $("#prefs").hidden = false;
  $$(".cats button").forEach(b => b.classList.toggle("on", b.dataset.cat === categoria));
  $$(".contenido section").forEach(s => s.hidden = s.dataset.cat !== categoria);
}
$$(".cats button").forEach(b => b.onclick = () => abrirPrefs(b.dataset.cat));

// ---------- listas desplegables ----------
function llenarGpus(marca, elegido) {
  const sel = $("#gpuModelo");
  sel.innerHTML = "";
  for (const [serie, modelos] of GPUS[marca] || []) {       // agrupadas por serie (RTX 30, RTX 40...)
    const grupo = document.createElement("optgroup");
    grupo.label = serie;
    for (const [m, v] of modelos) grupo.insertAdjacentHTML("beforeend", `<option value="${m}" data-v="${v}">${m} · ${v} GB</option>`);
    sel.appendChild(grupo);
  }
  sel.insertAdjacentHTML("beforeend", '<option value="otra" data-v="">Otra (escribe la VRAM)</option>');
  if (elegido) sel.value = elegido;
  $("#filaGpu").hidden = $("#filaVram").hidden = marca === "ninguna";
}
function llenarCpus(marca, elegido) {
  $("#cpuSerie").innerHTML = CPUS[marca].map(([k, n]) => `<option value="${k}">${n}</option>`).join("");
  if (elegido) $("#cpuSerie").value = elegido;
}
function serieGpu(modelo) {           // "GTX 1060" -> "gtx10" (las GTX 10 necesitan otro paquete)
  for (const series of Object.values(GPUS))
    for (const [, modelos, clave] of series)
      if (modelos.some(x => x[0] === modelo)) return clave || "";
  return "";
}

// ---------- formulario <-> objeto perfil ----------
function leerForm() {
  const marca = $("#gpuMarca").value, modelo = $("#gpuModelo").value;
  return {
    gpu_marca: marca, gpu_modelo: marca === "ninguna" ? "" : modelo, gpu_serie: serieGpu(modelo),
    vram: marca === "ninguna" ? 0 : +$("#vram").value || 0,
    cpu_marca: $("#cpuMarca").value, cpu_serie: $("#cpuSerie").value, nucleos: +$("#nucleos").value || 0,
    ram: +$("#ram").value, cpu_nombre: $("#cpuNombre").dataset.n || "", blender: $("#rutaBlender").value.trim(),
  };
}
function ponerForm(p) {
  $("#gpuMarca").value = p.gpu_marca || "nvidia";
  llenarGpus($("#gpuMarca").value, p.gpu_modelo);
  $("#vram").value = p.vram ?? 12;
  $("#cpuMarca").value = p.cpu_marca || "intel";
  llenarCpus($("#cpuMarca").value, p.cpu_serie);
  $("#nucleos").value = p.nucleos || 8;
  const ram = String(p.ram || 32);
  if (![...$("#ram").options].some(o => o.value === ram)) $("#ram").insertAdjacentHTML("beforeend", `<option>${ram}</option>`);
  $("#ram").value = ram;
  $("#rutaBlender").value = p.blender || "";
  $("#cpuNombre").dataset.n = p.cpu_nombre || "";
  $("#cpuNombre").textContent = p.cpu_nombre ? "Detectado: " + p.cpu_nombre : "";
  vistaPrevia();
}

$("#gpuMarca").onchange = () => { llenarGpus($("#gpuMarca").value); $("#gpuModelo").onchange(); };
$("#gpuModelo").onchange = () => {            // al elegir modelo se pone su VRAM
  const v = $("#gpuModelo").selectedOptions[0]?.dataset.v;
  if (v) $("#vram").value = v;
  vistaPrevia();
};
$("#cpuMarca").onchange = () => { llenarCpus($("#cpuMarca").value); vistaPrevia(); };
["#vram", "#nucleos", "#ram", "#cpuSerie"].forEach(s => $(s).addEventListener("change", vistaPrevia));

// Recomendación en vivo (versión corta de hardware/perfil.py:recomendar, para verla antes de guardar)
function vistaPrevia() {
  const p = leerForm(), r = [];
  let cal = "equilibrada";
  if (p.gpu_marca === "ninguna" || !p.vram) { cal = "rapida"; r.push("Sin tarjeta gráfica: irá en el procesador, puede tardar horas por modelo."); }
  else if (p.vram < 10) { cal = "rapida"; r.push(`Con ${p.vram} GB de VRAM solo se permite la calidad Rápida.`); }
  else if (p.vram < 16) r.push(`Con ${p.vram} GB: Equilibrada va bien; Máxima puede quedarse sin memoria.`);
  else { cal = "maxima"; r.push(`Con ${p.vram} GB puedes usar Máxima.`); }
  if (p.gpu_marca === "amd") r.push("AMD usa ROCm en Windows (mejor en RX 7000/9000). Más nuevo y menos probado que NVIDIA.");
  if (p.gpu_marca === "intel") r.push("Intel Arc usa XPU: experimental.");
  if (p.gpu_serie === "gtx10") r.push("GTX 10: usa el paquete antiguo de CUDA 12.6 y será lento.");
  if (p.ram <= 16) r.push(`Con ${p.ram} GB de RAM el motor no guardará caché (más lento al repetir, pero estable).`);
  if (p.nucleos && p.nucleos <= 4) r.push(`Con ${p.nucleos} núcleos el remallado, las UV y el horneado tardarán más.`);
  r.push(`El procesador (${p.cpu_marca === "amd" ? "AMD" : "Intel"}) solo influye en el remallado, las UV y el horneado: Intel y AMD van igual con los mismos núcleos.`);
  const nombres = {rapida: "Rápida", equilibrada: "Equilibrada", maxima: "Máxima"};
  $("#recom").innerHTML = `<div class="filaProp"><span>Calidad</span><b>${nombres[cal]}</b></div>` +
    `<ul class="recLista">${r.map(x => `<li>${x}</li>`).join("")}</ul>`;
}

// ---------- detectar hardware ----------
$("#detectar").onclick = async () => {
  $("#detNota").textContent = "Detectando…";
  const d = await api.get("/api/detectar");
  if (!d.gpus && !d.cpu_nombre) {
    $("#detNota").textContent = "No se pudo detectar (" + (d.error || "solo en Windows") + "). Elige a mano.";
    return;
  }
  const p = leerForm();
  // si hay varias tarjetas (p. ej. Intel integrada + NVIDIA), gana la dedicada con más VRAM
  const gpus = (d.gpus || []).map(g => ({...g, c: buscarGpu(g.nombre)}));
  const prioridad = {nvidia: 3, amd: 2, intel: 1};
  gpus.sort((a, b) => ((prioridad[b.c?.marca] || 0) + (b.vram || 0) / 100) - ((prioridad[a.c?.marca] || 0) + (a.vram || 0) / 100));
  const g = gpus.find(x => x.c);
  if (g) {
    p.gpu_marca = g.c.marca; p.gpu_modelo = g.c.modelo;
    p.vram = g.vram >= 1 && g.vram !== 4 ? g.vram : g.c.vram;     // 4 GB suele ser el tope falso de Windows
  } else if (gpus.length && !gpus.some(x => /nvidia|radeon rx|arc/i.test(x.nombre))) {
    p.gpu_marca = "ninguna";
  }
  if (d.cpu_nombre) { const c = buscarCpu(d.cpu_nombre); p.cpu_marca = c.marca; p.cpu_serie = c.serie; p.cpu_nombre = d.cpu_nombre; }
  if (d.nucleos) p.nucleos = d.nucleos;
  if (d.ram) p.ram = d.ram;
  ponerForm(p);
  $("#detNota").textContent = "Detectado: " +
    [g ? g.nombre + " (" + $("#vram").value + " GB)" : (gpus[0]?.nombre || "sin GPU"), d.ram ? d.ram + " GB RAM" : ""]
      .filter(Boolean).join(" · ") + ". Revisa y guarda.";
};

// ---------- Blender ----------
$("#buscarBlender").onclick = async () => {
  const r = await api.get("/api/buscar_blender");
  $("#filaHallados").hidden = false;
  $("#hallados").innerHTML = r.rutas.length ? r.rutas.map(x => `<option>${x}</option>`).join("") : "<option value=''>Blender no encontrado</option>";
  if (r.rutas.length) $("#rutaBlender").value = r.rutas[0];
};
$("#hallados").onchange = () => $("#rutaBlender").value = $("#hallados").value;

// ---------- guardar ----------
$("#guardarPerfil").onclick = async () => {
  const r = await api.post("/api/perfil", leerForm());
  $("#prefs").hidden = true;
  aviso(r.reinicia ? "Preferencias guardadas. El motor se está reiniciando con las nuevas opciones de memoria." : "Preferencias guardadas.", true);
  if (r.rec) st.calidad = r.rec.calidad_rec;
  sondear(true);
};
