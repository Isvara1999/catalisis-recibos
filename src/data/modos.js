// Estilo y reglas de cada modo. Los textos viven en src/i18n/translations.js.
export const MODOS = {
  presupuesto: {
    chipBg: "bg-sky-500/12 border-sky-400/30 text-sky-400", dot: "bg-sky-400",
    color: "#0EA5E9",
    mostrarBanco: false, mostrarQR: false, mostrarVencimiento: true, permitePagoParcial: false,
  },
  cobro: {
    chipBg: "bg-amber-500/12 border-amber-400/30 text-amber-400", dot: "bg-amber-400",
    color: "#F59E0B",
    mostrarBanco: true, mostrarQR: false, mostrarVencimiento: true, permitePagoParcial: true,
  },
  recibo: {
    chipBg: "bg-emerald-500/12 border-emerald-400/30 text-emerald-400", dot: "bg-emerald-400",
    color: "#10B981",
    mostrarBanco: false, mostrarQR: true, mostrarVencimiento: false, permitePagoParcial: true,
  },
};

/** Estilo del chip cuando el pago es parcial (igual en cobro y recibo). */
export const ESTILO_PARCIAL = {
  chipBg: "bg-amber-500/12 border-amber-400/30 text-amber-400",
  dot: "bg-amber-400",
};
