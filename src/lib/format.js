/** Formatea un número como pesos argentinos: 1234.5 -> "$ 1.234,50". */
export function fmt$(v) {
  if (v === null || v === undefined || v === "") return "—";
  const [ent, frac] = Number(v).toFixed(2).split(".");
  return `$ ${ent.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${frac}`;
}

/** Convierte una fecha ISO (AAAA-MM-DD) a DD/MM/AAAA. */
export function fmtDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/** Suma los precios de una lista de ítems, ignorando valores vacíos o inválidos. */
export function sumarPrecios(items) {
  return items.reduce((acc, it) => acc + (Number(it.precio) || 0), 0);
}

/** Nombre de archivo sugerido al guardar el PDF. */
export function nombreDocumento({ modo, id, cliente, fecha }) {
  const clienteLimpio = (cliente ?? "").trim().replace(/\s+/g, "_") || "Cliente";
  const fechaCompacta = (fecha ?? "").replace(/-/g, "");
  const idLimpio = (id ?? "").trim();
  return `Catalisis_${modo}${idLimpio ? "_" + idLimpio : ""}_${clienteLimpio}_${fechaCompacta}`;
}
