// =====================================================================
// estado.js — lo que la interfaz "recuerda" mientras está abierta
// =====================================================================
const NOMBRES_VISTA = {front: "Frente", left: "Izquierda", back: "Atrás", right: "Derecha"};
const TEXTO_CALIDAD = {
  rapida: "Forma 1024 · textura 2K",
  equilibrada: "Forma 1280 · textura 2K",
  maxima: "Forma 1536 · textura 4K",
};

const st = {
  modo: "una",            // "una" | "varias"
  motor: "pixal3d",       // "pixal3d" | "trellis2"
  calidad: "equilibrada",
  topo: "quad",           // topología de la versión reducida: "quad" | "tri"
  completar: "no",        // vistas que faltan: "no" | "espejo" | "ia"
  imgs: {},               // vista -> {blob, url}   (las imágenes que subiste)
  alfa: {},               // vista -> true si el PNG trae transparencia
  actual: null,           // carpeta del modelo que se ve en el visor
  lista: [],              // modelos de la galería (lo que devuelve /api/salidas)
  rec: null,              // recomendación del servidor según tu hardware
  hayBlender: false,
  perfilVisto: false,     // para abrir Preferencias solo la primera vez
  ultimo: null, ultimoEstado: null,   // para avisar una sola vez cuando termina un trabajo
};
