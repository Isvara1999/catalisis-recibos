// Catálogo de grupos de servicios (datos de ejemplo).
// tipo "opcion"   -> se muestran como alternativas, no suman al total
// tipo "incluido" -> suman al total
// Los textos son { es, en }; los precios se definen una sola vez.
export const CATALOGO = [
  {
    id: "web",
    label: { es: "Páginas web", en: "Websites" },
    tipo: "opcion",
    descripcion: {
      es: "WordPress + Elementor. Incluye diseño, maquetado con tu texto e imágenes y hasta 3 correcciones. No incluye plugins adicionales, dominio ni hosting.",
      en: "WordPress + Elementor. Includes design, layout with your text and images, and up to 3 rounds of revisions. Extra plugins, domain and hosting are not included.",
    },
    nota: { es: "Todos los precios en pesos argentinos.", en: "All prices in Argentine pesos." },
    items: [
      { concepto: { es: "Landing Básica", en: "Basic Landing Page" }, detalle: { es: "Jornadas, talleres o eventos. Sección principal, info y botón de contacto.", en: "Workshops or events. Hero section, key info and a contact button." }, precioTexto: null, precio: 45000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: { es: "Landing Media", en: "Standard Landing Page" }, detalle: { es: "Formaciones o servicios: temario, sobre el profesional y opciones de pago.", en: "Courses or services: syllabus, about the professional and payment options." }, precioTexto: null, precio: 70000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: { es: "Landing Compleja", en: "Advanced Landing Page" }, detalle: { es: "Página de venta larga: tabla de precios, métodos de pago y secciones detalladas.", en: "Long sales page: pricing table, payment methods and detailed sections." }, precioTexto: null, precio: 95000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: { es: "Inicio / Home", en: "Home Page" }, detalle: { es: "Página principal: presentación, servicios, testimonios, sobre mí y contacto.", en: "Main page: introduction, services, testimonials, about and contact." }, precioTexto: null, precio: 95000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: { es: "Web a Medida (Diseño de Evento)", en: "Custom Website (Event Design)" }, detalle: { es: "Diseño y maquetado 100% a medida, basado en la estética de marca y piezas anteriores, creado de cero para el evento.", en: "100% custom design and layout built from scratch for the event, based on the brand look and previous pieces." }, precioTexto: null, precio: 95000, ejemplo: "https://ejemplo.com/muestra" },
      { concepto: { es: "Réplica o Adaptación", en: "Replica or Adaptation" }, detalle: { es: "Misma estructura de una página existente con tu contenido. Precio según extensión.", en: "Same structure as an existing page with your content. Price depends on length." }, precioTexto: { es: "$25.000 a $40.000", en: "ARS 25,000 to 40,000" }, precio: null, ejemplo: null },
    ],
  },
  {
    id: "reels",
    label: { es: "Reels cortos", en: "Short reels" },
    tipo: "opcion",
    descripcion: { es: "Producción y edición de reels individuales de alto impacto.", en: "Production and editing of individual high-impact reels." },
    nota: { es: "Todos los precios en pesos argentinos.", en: "All prices in Argentine pesos." },
    items: [
      { concepto: { es: "Reel de 2 minutos", en: "2-minute reel" }, detalle: { es: "Buen nivel de edición: corrección de color, música, diseño de sonido, subtítulos y transiciones.", en: "High-quality editing: color correction, music, sound design, subtitles and transitions." }, precioTexto: null, precio: 45000, ejemplo: "https://ejemplo.com/reel-muestra" },
    ],
  },
  {
    id: "filmacion",
    label: { es: "Filmación y fotos", en: "Filming and photos" },
    tipo: "opcion",
    descripcion: null,
    nota: { es: "El traslado se abona aparte según precio de Uber al momento del servicio.", en: "Travel is charged separately at the Uber fare at the time of service." },
    items: [
      { concepto: { es: "Filmación y fotos – 4 horas", en: "Filming and photos – 4 hours" }, detalle: { es: "Equipo provisto por el cliente", en: "Equipment provided by the client" }, precioTexto: null, precio: 70000 },
      { concepto: { es: "Filmación y fotos – 6 horas", en: "Filming and photos – 6 hours" }, detalle: { es: "Equipo provisto por el cliente", en: "Equipment provided by the client" }, precioTexto: null, precio: 100000 },
      { concepto: { es: "Filmación y fotos – 8 horas", en: "Filming and photos – 8 hours" }, detalle: { es: "Equipo provisto por el cliente", en: "Equipment provided by the client" }, precioTexto: null, precio: 130000 },
    ],
  },
  {
    id: "conceptos",
    label: { es: "Conceptos del Presupuesto", en: "Quote line items" },
    tipo: "incluido",
    descripcion: null,
    nota: null,
    items: [],
  },
];
