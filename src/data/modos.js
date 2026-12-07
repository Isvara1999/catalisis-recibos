export const MODOS = {
  presupuesto: {
    label: "Presupuesto", titulo: "Presupuesto", chip: "Aprobado",
    chipBg: "bg-sky-500/12 border-sky-400/30 text-sky-400", dot: "bg-sky-400",
    bannerLabel: "Total propuesto", color: "#0EA5E9",
    desc: "Enviá una propuesta antes de que el cliente apruebe.",
    mostrarBanco: false, mostrarQR: false, mostrarVencimiento: true,
  },
  cobro: {
    label: "Cobro", titulo: "Solicitud de Pago", chip: "Pendiente de pago",
    chipBg: "bg-amber-500/12 border-amber-400/30 text-amber-400", dot: "bg-amber-400",
    bannerLabel: "Total a pagar", color: "#F59E0B",
    desc: "Enviá cuando querés cobrar.",
    mostrarBanco: true, mostrarQR: false, mostrarVencimiento: true,
  },
  recibo: {
    label: "Recibo", titulo: "Recibo de Pago", chip: "Pagado",
    chipBg: "bg-emerald-500/12 border-emerald-400/30 text-emerald-400", dot: "bg-emerald-400",
    bannerLabel: "Total pagado", color: "#10B981",
    desc: "Confirmá que recibiste el pago.",
    mostrarBanco: false, mostrarQR: true, mostrarVencimiento: false,
  },
};
