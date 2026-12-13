// Forja 3D - catálogo de hardware (nombre, VRAM en GB). Licencia: GPL v3
const GPUS = {
  nvidia: [
    ["GTX 10", [["GTX 1050 Ti", 4], ["GTX 1060", 6], ["GTX 1070", 8], ["GTX 1080", 8], ["GTX 1080 Ti", 11]], "gtx10"],
    ["GTX 16", [["GTX 1650", 4], ["GTX 1660", 6], ["GTX 1660 Super", 6], ["GTX 1660 Ti", 6]]],
    ["RTX 20", [["RTX 2060", 6], ["RTX 2060 12GB", 12], ["RTX 2060 Super", 8], ["RTX 2070", 8], ["RTX 2070 Super", 8], ["RTX 2080", 8], ["RTX 2080 Super", 8], ["RTX 2080 Ti", 11]]],
    ["RTX 30", [["RTX 3050", 8], ["RTX 3060", 12], ["RTX 3060 8GB", 8], ["RTX 3060 Ti", 8], ["RTX 3070", 8], ["RTX 3070 Ti", 8], ["RTX 3080", 10], ["RTX 3080 12GB", 12], ["RTX 3080 Ti", 12], ["RTX 3090", 24], ["RTX 3090 Ti", 24]]],
    ["RTX 40", [["RTX 4060", 8], ["RTX 4060 Ti", 8], ["RTX 4060 Ti 16GB", 16], ["RTX 4070", 12], ["RTX 4070 Super", 12], ["RTX 4070 Ti", 12], ["RTX 4070 Ti Super", 16], ["RTX 4080", 16], ["RTX 4080 Super", 16], ["RTX 4090", 24]]],
    ["RTX 50", [["RTX 5060", 8], ["RTX 5060 Ti", 8], ["RTX 5060 Ti 16GB", 16], ["RTX 5070", 12], ["RTX 5070 Ti", 16], ["RTX 5080", 16], ["RTX 5090", 32]]],
    ["Portátil / estación", [["RTX 3050 Laptop", 4], ["RTX 3060 Laptop", 6], ["RTX 4050 Laptop", 6], ["RTX 4060 Laptop", 8], ["RTX 4070 Laptop", 8], ["RTX 4080 Laptop", 12], ["RTX 4090 Laptop", 16], ["RTX A4000", 16], ["RTX A5000", 24], ["RTX A6000", 48]]],
  ],
  amd: [
    ["RX 6000", [["RX 6600", 8], ["RX 6600 XT", 8], ["RX 6650 XT", 8], ["RX 6700 XT", 12], ["RX 6750 XT", 12], ["RX 6800", 16], ["RX 6800 XT", 16], ["RX 6900 XT", 16], ["RX 6950 XT", 16]]],
    ["RX 7000", [["RX 7600", 8], ["RX 7600 XT", 16], ["RX 7700 XT", 12], ["RX 7800 XT", 16], ["RX 7900 GRE", 16], ["RX 7900 XT", 20], ["RX 7900 XTX", 24]]],
    ["RX 9000", [["RX 9060 XT", 16], ["RX 9060 XT 8GB", 8], ["RX 9070", 16], ["RX 9070 XT", 16]]],
  ],
  intel: [
    ["Arc A", [["Arc A380", 6], ["Arc A580", 8], ["Arc A750", 8], ["Arc A770", 16]]],
    ["Arc B", [["Arc B570", 10], ["Arc B580", 12]]],
  ],
};
const CPUS = {
  intel: [["i3", "Core i3"], ["i5", "Core i5"], ["i7", "Core i7"], ["i9", "Core i9"], ["u5", "Core Ultra 5"], ["u7", "Core Ultra 7"], ["u9", "Core Ultra 9"], ["xeon", "Xeon"], ["otro", "Pentium / Celeron / otro"]],
  amd: [["r3", "Ryzen 3"], ["r5", "Ryzen 5"], ["r7", "Ryzen 7"], ["r9", "Ryzen 9"], ["ai", "Ryzen AI"], ["tr", "Threadripper"], ["otro", "Athlon / otro"]],
};

// Busca en el catálogo el modelo cuyo nombre aparece en el texto detectado (el más largo gana)
function buscarGpu(nombre) {
  const n = nombre.toUpperCase().replace(/NVIDIA|GEFORCE|AMD|RADEON|INTEL\(R\)|INTEL|\(TM\)/g, " ").replace(/\s+/g, " ");
  let mejor = null;
  for (const [marca, series] of Object.entries(GPUS))
    for (const [serie, modelos, clave] of series)
      for (const [m, v] of modelos) {
        const base = m.toUpperCase().replace(/ \d+GB$/, "");
        if ((" " + n + " ").includes(" " + base + " ") && (!mejor || base.length > mejor.base.length))
          mejor = {marca, modelo: m, vram: v, serie: clave || "", base};
      }
  return mejor;
}
function buscarCpu(nombre) {
  const n = nombre.toLowerCase();
  if (n.includes("amd") || n.includes("ryzen")) {
    const s = n.includes("threadripper") ? "tr" : n.includes("ryzen ai") ? "ai" : (n.match(/ryzen (\d)/) || [])[1];
    return {marca: "amd", serie: s ? (isNaN(s) ? s : "r" + s) : "otro"};
  }
  const u = n.match(/ultra (\d)/), i = n.match(/i(\d)-/);
  return {marca: "intel", serie: u ? "u" + u[1] : i ? "i" + i[1] : n.includes("xeon") ? "xeon" : "otro"};
}
