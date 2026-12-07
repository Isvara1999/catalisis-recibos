// Datos de ejemplo con los que arranca la app.

const DIA_MS = 24 * 60 * 60 * 1000;
export const DIAS_VALIDEZ = 15;

/** Valores iniciales del formulario. Recibe la fecha de hoy para poder testearla. */
export function crearVarsIniciales(hoy = new Date()) {
  return {
    id_documento: "CAT-005",
    razon_social_cliente: "Cliente Ejemplo",
    email_cliente: "cliente@ejemplo.com",
    fecha_documento: hoy.toISOString().split("T")[0],
    fecha_vencimiento: new Date(hoy.getTime() + DIAS_VALIDEZ * DIA_MS).toISOString().split("T")[0],
    metodo_pago: "Transferencia bancaria",
    nota: "FORMA DE PAGO\n• 50% de anticipo al inicio ($ 165.000) y 50% contra entrega ($ 165.000).\n• Transferencia bancaria.\n\nCONDICIONES\n• Precios por unidad: si se realizan menos piezas, se descuenta su valor del total.\n• El traslado a la grabación se abona aparte según precio de Uber al momento del servicio.\n• Correcciones adicionales a las incluidas se cotizan aparte.",
  };
}

export const ITEMS_EDICION_DEFAULT = [
  {
    "id": 10,
    "concepto": "Modificación Landing Formación 2026",
    "precio": 25000,
    "ejemplo": "https://ejemplo.com/muestra",
    "detalle": "ALCANCE\n• Actualización de textos, fechas, precios y opciones de pago.\n• Cambio o incorporación de imágenes provistas por el cliente.\n• Revisión de botones y enlaces (WhatsApp, inscripción, pago).\n• Control de visualización en celular y computadora.\n• Hasta 2 rondas de correcciones."
  },
  {
    "id": 11,
    "concepto": "Armado Landing Formación 2027",
    "precio": 40000,
    "detalle": "ALCANCE\n• Nueva página tomando como base el modelo de la landing anterior (misma estructura y estética).\n• Carga del contenido 2027: temario, fechas, docentes, precios y métodos de pago.\n• Configuración de botones de contacto, inscripción y pago.\n• Adaptación responsive (celular, tablet y computadora).\n• Hasta 3 rondas de correcciones.\n• Contenido (textos e imágenes) provisto por el cliente."
  },
  {
    "id": 12,
    "concepto": "Grabación de reels – 2 horas",
    "precio": 35000,
    "detalle": "RODAJE\n• Jornada de hasta 2 horas de filmación y fotos.\n• Operación de cámara, encuadre, sonido e iluminación con el equipo provisto por el cliente.\n• Dirección de tomas y registro de B-roll para los reels.\n• Material en bruto organizado y respaldado para la edición."
  },
  {
    "id": 13,
    "concepto": "Edición de 5 reels básicos",
    "precio": 150000,
    "detalle": "$ 30.000 por reel · duración hasta 1:30 min\n• Selección de tomas y corte dinámico.\n• Formato vertical 9:16 listo para Instagram, TikTok y Shorts.\n• Música de fondo y nivelación de audio.\n• Subtítulos.\n• 1 corrección por reel."
  },
  {
    "id": 14,
    "concepto": "Pack 10 recortes de video",
    "precio": 80000,
    "detalle": "$ 8.000 por recorte · duración hasta 60 seg\n• Edición básica en CapCut a partir de material existente.\n• El cliente indica los minutos a recortar.\n• Corte, encuadre vertical 9:16 y subtítulos.\n• 1 corrección por recorte."
  }
];
