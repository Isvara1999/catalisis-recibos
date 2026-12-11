const MESES_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * Formatea un monto en pesos argentinos.
 * es: 1234.5 -> "$ 1.234,50"   en: 1234.5 -> "ARS 1,234.50"
 */
export function fmt$(v, lang = "es") {
  if (v === null || v === undefined || v === "") return "—";
  const [ent, frac] = Number(v).toFixed(2).split(".");
  if (lang === "en") return `ARS ${ent.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}.${frac}`;
  return `$ ${ent.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${frac}`;
}

/** Convierte una fecha ISO (AAAA-MM-DD). es: DD/MM/AAAA, en: "07 Dec 2026". */
export function fmtDate(iso, lang = "es") {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  if (lang === "en") return `${d} ${MESES_EN[Number(m) - 1]} ${y}`;
  return `${d}/${m}/${y}`;
}

/** Suma los precios de una lista de ítems, ignorando valores vacíos o inválidos. */
export function sumarPrecios(items) {
  return items.reduce((acc, it) => acc + (Number(it.precio) || 0), 0);
}

/**
 * Estado de pago a partir del total y del monto pagado (puede venir vacío).
 * - sin monto: el recibo se considera pagado por completo y el cobro queda pendiente.
 * - monto menor al total: pago parcial, con saldo pendiente.
 * - monto igual o mayor al total: pagado.
 */
export function calcularPago(total, montoPagado, modo) {
  const pagado = Number(montoPagado);
  const hayMonto = montoPagado !== "" && montoPagado !== null && montoPagado !== undefined && pagado > 0;

  if (!hayMonto) {
    return modo === "recibo"
      ? { estado: "pagado", pagado: total, saldo: 0 }
      : { estado: "pendiente", pagado: 0, saldo: total };
  }
  if (pagado >= total) return { estado: "pagado", pagado: total, saldo: 0 };
  return { estado: "parcial", pagado, saldo: total - pagado };
}

/** Nombre de archivo sugerido al guardar el PDF. */
export function nombreDocumento({ modo, id, cliente, fecha }) {
  modo = String(modo).trim().replace(/\s+/g, "_");
  const clienteLimpio = (cliente ?? "").trim().replace(/\s+/g, "_") || "Cliente";
  const fechaCompacta = (fecha ?? "").replace(/-/g, "");
  const idLimpio = (id ?? "").trim();
  return `Catalisis_${modo}${idLimpio ? "_" + idLimpio : ""}_${clienteLimpio}_${fechaCompacta}`;
}
