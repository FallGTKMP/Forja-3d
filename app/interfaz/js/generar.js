// =====================================================================
// generar.js — botón "Generar modelo 3D" y "Cancelar"
// =====================================================================
$("#generar").onclick = async () => {
  aviso("");
  if (!st.imgs.front) return aviso("Falta la imagen frontal.");
  if (st.modo === "varias" && Object.keys(st.imgs).length < 2 && st.completar === "no")
    return aviso("Sube al menos 2 vistas (frente + otra).");

  // Estas opciones llegan al servidor y de ahí a motor/flujos.py (construir)
  const op = {
    modo: st.modo, motor: st.motor, calidad: st.calidad,
    caras: +$("#caras").value, semilla: +$("#semilla").value || 0, nombre: $("#nombre").value,
    alpha: {}, fotos_reales: $("#fotosReales").checked, fov: 20,
    completar: st.completar, completar_lados: $("#completarLados").checked, invertir_lados: $("#invertirLados").checked,
    igualar_color: $("#igualar").checked, fuerza_color: $("#fuerza").value / 100, mate: $("#mate").checked,
    ...(st.hayBlender ? opExportar() : {}),
  };

  // Las imágenes viajan como formulario con archivos (multipart), igual que al subir algo a una web
  const fd = new FormData();
  for (const [v, i] of Object.entries(st.imgs)) {
    if (st.modo === "una" && v !== "front") continue;
    fd.append(v, i.blob, v + ".png");
    op.alpha[v] = !!st.alfa[v];
  }
  fd.append("opciones", JSON.stringify(op));

  $("#generar").disabled = true;
  try {
    const r = await api.post("/api/generar", fd);
    if (r.error) { aviso(r.error); $("#generar").disabled = false; }
    // si fue bien no hay que hacer nada más: sondeo.js irá mostrando el progreso
  } catch (e) {
    aviso(T("Sin conexión con la app: {0}", e));
    $("#generar").disabled = false;
  }
};

$("#cancelar").onclick = () => api.post("/api/cancelar");
