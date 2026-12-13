// =====================================================================
// util.js — atajos y funciones pequeñas que usan todos los demás archivos
// =====================================================================
// Todos los .js se cargan como scripts normales (no módulos), en el orden de index.html.
// Lo que se declara arriba del todo (function / const) queda visible para los siguientes.

const $ = s => document.querySelector(s);              // $("#generar") = el primer elemento que coincide
const $$ = s => [...document.querySelectorAll(s)];     // $$(".item")   = todos, como lista

// Mensaje en el cuadro de avisos (verde si ok = true, rojo si no). Texto vacío lo oculta.
function aviso(texto, ok) {
  const a = $("#aviso");
  a.hidden = !texto;
  a.textContent = texto;
  a.classList.toggle("ok", !!ok);
}

const mmss = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");    // 271 -> "4:31"
const MB = n => (n / 1e6).toFixed(0);

// "20261213_083547_52c6_arbol" -> "13/12/2026 08:35"
const fecha = c => c.slice(0, 8).replace(/(\d{4})(\d\d)(\d\d)/, "$3/$2/$1") + " " + c.slice(9, 13).replace(/(\d\d)(\d\d)/, "$1:$2");
// "20261213_083547_52c6_arbol" -> "arbol"   (los 21 primeros caracteres son fecha_hora_azar_)
const nombreDe = c => c.slice(21) || c;

// Atajos para hablar con el servidor
const api = {
  get: ruta => fetch(ruta).then(r => r.json()),
  post: (ruta, datos) => fetch(ruta, {method: "POST", body: datos instanceof FormData ? datos : JSON.stringify(datos || {})}).then(r => r.json()),
};
