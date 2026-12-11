// Textos de la interfaz y del documento, en español e inglés.
// Los textos con variables son funciones.

export const T = {
  es: {
    modes: {
      presupuesto: {
        label: "Presupuesto", titulo: "Presupuesto", chip: "Aprobado",
        bannerLabel: "Total propuesto",
        desc: "Enviá una propuesta antes de que el cliente apruebe.",
      },
      cobro: {
        label: "Cobro", titulo: "Solicitud de Pago", chip: "Pendiente de pago",
        bannerLabel: "Total a pagar",
        desc: "Enviá cuando querés cobrar.",
      },
      recibo: {
        label: "Recibo", titulo: "Recibo de Pago", chip: "Pagado",
        bannerLabel: "Total pagado",
        desc: "Confirmá que recibiste el pago.",
      },
    },
    partial: { chip: "Pago parcial", balanceLabel: "Saldo a pagar", paidLabel: "Pagado hasta ahora" },
    topbar: { hideEditor: "Ocultar editor", editor: "Editor", pdf: "PDF", language: "Idioma", pdfTip: 'En el diálogo elegí "Guardar como PDF" y activá "Gráficos de fondo".' },
    editor: {
      title: (mode) => `Datos del ${mode.toLowerCase()}`,
      docNumber: "N° doc.", date: "Fecha", client: "Cliente", fullName: "Nombre completo",
      clientEmail: "Email del cliente", validUntil: "Válido hasta", dueOn: "Vence el",
      paymentMethod: "Método de pago", notes: "Notas (opcional)", notesPlaceholder: "Aclaraciones, condiciones...",
      amountPaid: "Monto pagado (opcional)", amountPaidHint: "Vacío = pago completo en el recibo. Si es menor al total, se muestra el saldo pendiente.",
      items: "Conceptos a facturar", addItem: "+ Agregar concepto",
      itemPlaceholder: "Concepto (ej: Servicio de Grabación)", detailPlaceholder: "Detalle (ej: 8 horas de rodaje...)",
      removeItem: "Quitar concepto", services: "Servicios a incluir", adds: "suma", options: "opciones",
      addsHelp: "Suma", addsHelpText: "= entra en el total.", optionsHelp: "Opciones", optionsHelpText: "= el cliente elige una.",
    },
    doc: {
      from: "De", to: "Para", client: "Cliente", noName: "Sin nombre",
      tagline: "Consultoría y Ejecución Digital",
      pickService: "Seleccioná al menos un servicio en el editor.",
      notes: "Notas", options: (label) => `Opciones — ${label}`, paid: (label) => `${label} — pagado`,
      package: "Paquete", item: "Concepto", price: "Precio", total: "Total", viewExample: "Ver ejemplo",
      toConfirm: "A confirmar", method: "Método", validUntil: "Válido hasta", dueOn: "Vence el",
      nonBinding: "Presupuesto no vinculante. Para confirmar o consultar escribinos por",
      validUntilSentence: "Válido hasta el",
      paymentDetails: "Datos para el pago", platform: "Plataforma", holder: "Titular", savings: "Caja de ahorro en $", taxId: "CUIL",
      verify: "Verificar",
      summary: "Resumen de pago", summaryTotal: "Total", summaryPaid: "Pagado", summaryBalance: "Saldo pendiente",
    },
  },
  en: {
    modes: {
      presupuesto: {
        label: "Quote", titulo: "Quote", chip: "Approved",
        bannerLabel: "Proposed total",
        desc: "Send a proposal before the client approves.",
      },
      cobro: {
        label: "Payment request", titulo: "Payment Request", chip: "Payment pending",
        bannerLabel: "Total due",
        desc: "Send it when you want to get paid.",
      },
      recibo: {
        label: "Receipt", titulo: "Payment Receipt", chip: "Paid",
        bannerLabel: "Total paid",
        desc: "Confirm that you received the payment.",
      },
    },
    partial: { chip: "Partial payment", balanceLabel: "Balance due", paidLabel: "Paid so far" },
    topbar: { hideEditor: "Hide editor", editor: "Editor", pdf: "PDF", language: "Language", pdfTip: 'In the print dialog choose "Save as PDF" and enable "Background graphics".' },
    editor: {
      title: (mode) => `${mode} details`,
      docNumber: "Doc. no.", date: "Date", client: "Client", fullName: "Full name",
      clientEmail: "Client email", validUntil: "Valid until", dueOn: "Due date",
      paymentMethod: "Payment method", notes: "Notes (optional)", notesPlaceholder: "Clarifications, terms...",
      amountPaid: "Amount paid (optional)", amountPaidHint: "Empty = full payment on the receipt. If lower than the total, the balance due is shown.",
      items: "Line items", addItem: "+ Add item",
      itemPlaceholder: "Item (e.g. Recording service)", detailPlaceholder: "Details (e.g. 8 hours of filming...)",
      removeItem: "Remove item", services: "Services to include", adds: "adds up", options: "options",
      addsHelp: "Adds up", addsHelpText: "= counts toward the total.", optionsHelp: "Options", optionsHelpText: "= the client picks one.",
    },
    doc: {
      from: "From", to: "To", client: "Client", noName: "No name",
      tagline: "Digital consulting and delivery",
      pickService: "Select at least one service in the editor.",
      notes: "Notes", options: (label) => `Options — ${label}`, paid: (label) => `${label} — paid`,
      package: "Package", item: "Item", price: "Price", total: "Total", viewExample: "View example",
      toConfirm: "To be confirmed", method: "Method", validUntil: "Valid until", dueOn: "Due date",
      nonBinding: "This quote is non-binding. To confirm or ask questions, message us on",
      validUntilSentence: "Valid until",
      paymentDetails: "Payment details", platform: "Bank / platform", holder: "Account holder", savings: "Savings account (ARS)", taxId: "Tax ID (CUIL)",
      verify: "Verify",
      summary: "Payment summary", summaryTotal: "Total", summaryPaid: "Paid", summaryBalance: "Balance due",
    },
  },
};
