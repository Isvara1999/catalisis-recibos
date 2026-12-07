// tipo "opcion" → se muestran como alternativas, no suman al total
// tipo "incluido" → suman al total
export const CATALOGO = [
  {
    id: "web",
    label: "Páginas web",
    tipo: "opcion",
    descripcion: "WordPress + Elementor. Incluye diseño, maquetado con tu texto e imágenes y hasta 3 correcciones. No incluye plugins adicionales, dominio ni hosting.",
    nota: "Todos los precios en pesos argentinos.",
    items: [
      { concepto: "Landing Básica", detalle: "Jornadas, talleres o eventos. Sección principal, info y botón de contacto.", precioTexto: null, precio: 45000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: "Landing Media", detalle: "Formaciones o servicios: temario, sobre el profesional y opciones de pago.", precioTexto: null, precio: 70000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: "Landing Compleja", detalle: "Página de venta larga: tabla de precios, métodos de pago y secciones detalladas.", precioTexto: null, precio: 95000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: "Inicio / Home", detalle: "Página principal: presentación, servicios, testimonios, sobre mí y contacto.", precioTexto: null, precio: 95000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: "Web a Medida (Diseño de Evento)", detalle: "Diseño y maquetado 100% a medida, basado en la estética de marca y piezas anteriores, creado de cero para el evento.", precioTexto: null, precio: 95000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: "Réplica o Adaptación", detalle: "Misma estructura de una página existente con tu contenido. Precio según extensión.", precioTexto: "$25.000 a $40.000", precio: null, ejemplo: null },
    ],
  },
  {
    id: "reels",
    label: "Reels cortos",
    tipo: "opcion",
    descripcion: "Producción y edición de reels individuales de alto impacto.",
    nota: "Todos los precios en pesos argentinos.",
    items: [
      { concepto: "Reel de 2 minutos", detalle: "Buen nivel de edición: corrección de color, música, diseño de sonido, subtítulos y transiciones.", precioTexto: null, precio: 45000, ejemplo: "https://ejemplo.com/reel-muestra" },
    ],
  },
  {
    id: "filmacion",
    label: "Filmación y fotos",
    tipo: "opcion",
    descripcion: null,
    nota: "El traslado se abona aparte según precio de Uber al momento del servicio.",
    items: [
      { concepto: "Filmación y fotos – 4 horas", detalle: "Equipo provisto por el cliente", precioTexto: null, precio: 70000 },
      { concepto: "Filmación y fotos – 6 horas", detalle: "Equipo provisto por el cliente", precioTexto: null, precio: 100000 },
      { concepto: "Filmación y fotos – 8 horas", detalle: "Equipo provisto por el cliente", precioTexto: null, precio: 130000 },
    ],
  },
  {
    id: "conceptos",
    label: "Conceptos del Presupuesto",
    tipo: "incluido",
    descripcion: null,
    nota: null,
    items: [],
  },
];
