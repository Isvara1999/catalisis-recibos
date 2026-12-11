// Datos de ejemplo con los que arranca la app. Los textos son { es, en }.

const DIA_MS = 24 * 60 * 60 * 1000;
export const DIAS_VALIDEZ = 15;

/** Valores iniciales del formulario. Recibe la fecha de hoy para poder testearla. */
export function crearVarsIniciales(hoy = new Date()) {
  return {
    id_documento: "CAT-005",
    razon_social_cliente: { es: "Cliente Ejemplo", en: "Sample Client" },
    email_cliente: "cliente@ejemplo.com",
    fecha_documento: hoy.toISOString().split("T")[0],
    fecha_vencimiento: new Date(hoy.getTime() + DIAS_VALIDEZ * DIA_MS).toISOString().split("T")[0],
    metodo_pago: { es: "Transferencia bancaria", en: "Bank transfer" },
    monto_pagado: "",
    nota: {
      es: "FORMA DE PAGO\n• 50% de anticipo al inicio ($ 165.000) y 50% contra entrega ($ 165.000).\n• Transferencia bancaria.\n\nCONDICIONES\n• Precios por unidad: si se realizan menos piezas, se descuenta su valor del total.\n• El traslado a la grabación se abona aparte según precio de Uber al momento del servicio.\n• Correcciones adicionales a las incluidas se cotizan aparte.",
      en: "PAYMENT TERMS\n• 50% upfront at the start (ARS 165,000) and 50% on delivery (ARS 165,000).\n• Bank transfer.\n\nCONDITIONS\n• Per-unit pricing: if fewer pieces are produced, their value is deducted from the total.\n• Travel to the recording is charged separately at the Uber fare at the time of service.\n• Revisions beyond those included are quoted separately.",
    },
  };
}

export const ITEMS_EDICION_DEFAULT = [
  {
    id: 10,
    concepto: { es: "Modificación Landing Formación 2026", en: "2026 Training Landing Page Update" },
    precio: 25000,
    ejemplo: "https://ejemplo.com/muestra",
    detalle: {
      es: "ALCANCE\n• Actualización de textos, fechas, precios y opciones de pago.\n• Cambio o incorporación de imágenes provistas por el cliente.\n• Revisión de botones y enlaces (WhatsApp, inscripción, pago).\n• Control de visualización en celular y computadora.\n• Hasta 2 rondas de correcciones.",
      en: "SCOPE\n• Update of texts, dates, prices and payment options.\n• Replacement or addition of images provided by the client.\n• Review of buttons and links (WhatsApp, sign-up, payment).\n• Display check on mobile and desktop.\n• Up to 2 rounds of revisions.",
    },
  },
  {
    id: 11,
    concepto: { es: "Armado Landing Formación 2027", en: "2027 Training Landing Page Build" },
    precio: 40000,
    detalle: {
      es: "ALCANCE\n• Nueva página tomando como base el modelo de la landing anterior (misma estructura y estética).\n• Carga del contenido 2027: temario, fechas, docentes, precios y métodos de pago.\n• Configuración de botones de contacto, inscripción y pago.\n• Adaptación responsive (celular, tablet y computadora).\n• Hasta 3 rondas de correcciones.\n• Contenido (textos e imágenes) provisto por el cliente.",
      en: "SCOPE\n• New page based on the previous landing page (same structure and look).\n• Loading of the 2027 content: syllabus, dates, teachers, prices and payment methods.\n• Setup of contact, sign-up and payment buttons.\n• Responsive adaptation (mobile, tablet and desktop).\n• Up to 3 rounds of revisions.\n• Content (texts and images) provided by the client.",
    },
  },
  {
    id: 12,
    concepto: { es: "Grabación de reels – 2 horas", en: "Reel recording – 2 hours" },
    precio: 35000,
    detalle: {
      es: "RODAJE\n• Jornada de hasta 2 horas de filmación y fotos.\n• Operación de cámara, encuadre, sonido e iluminación con el equipo provisto por el cliente.\n• Dirección de tomas y registro de B-roll para los reels.\n• Material en bruto organizado y respaldado para la edición.",
      en: "SHOOT\n• Session of up to 2 hours of filming and photos.\n• Camera operation, framing, sound and lighting with equipment provided by the client.\n• Shot direction and B-roll capture for the reels.\n• Raw footage organized and backed up for editing.",
    },
  },
  {
    id: 13,
    concepto: { es: "Edición de 5 reels básicos", en: "Editing of 5 basic reels" },
    precio: 150000,
    detalle: {
      es: "$ 30.000 por reel · duración hasta 1:30 min\n• Selección de tomas y corte dinámico.\n• Formato vertical 9:16 listo para Instagram, TikTok y Shorts.\n• Música de fondo y nivelación de audio.\n• Subtítulos.\n• 1 corrección por reel.",
      en: "ARS 30,000 per reel · up to 1:30 min\n• Shot selection and dynamic cutting.\n• Vertical 9:16 format ready for Instagram, TikTok and Shorts.\n• Background music and audio leveling.\n• Subtitles.\n• 1 revision per reel.",
    },
  },
  {
    id: 14,
    concepto: { es: "Pack 10 recortes de video", en: "Pack of 10 video clips" },
    precio: 80000,
    detalle: {
      es: "$ 8.000 por recorte · duración hasta 60 seg\n• Edición básica en CapCut a partir de material existente.\n• El cliente indica los minutos a recortar.\n• Corte, encuadre vertical 9:16 y subtítulos.\n• 1 corrección por recorte.",
      en: "ARS 8,000 per clip · up to 60 sec\n• Basic CapCut editing from existing footage.\n• The client indicates the minutes to cut.\n• Cutting, vertical 9:16 framing and subtitles.\n• 1 revision per clip.",
    },
  },
];
