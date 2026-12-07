import React, { useState } from "react";

// ─── Marca ────────────────────────────────────────────────────────────────────
// Los datos reales se leen de variables de entorno (.env.local, no versionado).
// Si no existen, se usan datos de ejemplo. Ver .env.example.
const env = import.meta.env;
const MARCA = {
  logo_url: "/logotipo-cropped.svg",
  favicon_url: "/favicon.svg",
  emisor: {
    razon_social: env.VITE_EMISOR_RAZON_SOCIAL || "Tu Marca",
    email: env.VITE_EMISOR_EMAIL || "contacto@ejemplo.com",
    telefono: env.VITE_EMISOR_TELEFONO || "000 000-0000",
    whatsapp: env.VITE_EMISOR_WHATSAPP || "5490000000000",
    cuit: env.VITE_EMISOR_CUIT || "20000000000",
    titular: env.VITE_EMISOR_TITULAR || "Nombre Apellido",
    cbu: env.VITE_EMISOR_CBU || "0000000000000000000000",
    alias_pago: env.VITE_EMISOR_ALIAS || "tu.alias",
    caja_ahorro: env.VITE_EMISOR_CAJA_AHORRO || "0000000000",
    banco: env.VITE_EMISOR_BANCO || "Tu Banco",
  },
  web: env.VITE_WEB || "https://ejemplo.com/",
};

// ─── Catálogo de grupos de servicios ─────────────────────────────────────────
// tipo "opcion" → se muestran como alternativas, no suman al total
// tipo "incluido" → suman al total
const CATALOGO = [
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

// ─── Config por modo ──────────────────────────────────────────────────────────
const MODOS = {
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

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmt$(v) {
  if (v === null || v === undefined || v === "") return "—";
  const [ent, frac] = Number(v).toFixed(2).split(".");
  return `$ ${ent.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${frac}`;
}
function fmtDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

// ─── Sub-componentes ──────────────────────────────────────────────────────────
function SecLabel({ children }) {
  return <p className="text-[10px] font-bold uppercase tracking-widest text-[#4B13EF] mb-3">{children}</p>;
}
function BankRow({ label, value, mono }) {
  return (
    <div className="flex justify-between items-baseline gap-3 py-2 border-b border-slate-100 last:border-0">
      <span className="text-[13px] text-slate-500">{label}</span>
      <span className={`text-[13px] font-semibold text-slate-800 ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}
function EField({ label, children }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
const DEFAULTS_VARS = {
  id_documento: "CAT-005",
  razon_social_cliente: "Cliente Ejemplo",
  email_cliente: "cliente@ejemplo.com",
  fecha_documento: new Date().toISOString().split("T")[0],
  fecha_vencimiento: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 15 días de validez por defecto
  metodo_pago: "Transferencia bancaria",
  nota: "FORMA DE PAGO\n• 50% de anticipo al inicio ($ 165.000) y 50% contra entrega ($ 165.000).\n• Transferencia bancaria.\n\nCONDICIONES\n• Precios por unidad: si se realizan menos piezas, se descuenta su valor del total.\n• El traslado a la grabación se abona aparte según precio de Uber al momento del servicio.\n• Correcciones adicionales a las incluidas se cotizan aparte.",
};

const PRECIO_MIN_EDICION = 0;
let _eid = 20;
const newEid = () => ++_eid;
const ITEMS_EDICION_DEFAULT = [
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

export default function App() {
  const [modo, setModo] = useState("presupuesto");
  const [vars, setVars] = useState(DEFAULTS_VARS);
  const [gruposActivos, setGruposActivos] = useState(["conceptos"]);
  const [itemsEdicion, setItemsEdicion] = useState(ITEMS_EDICION_DEFAULT);
  const [showForm, setShowForm] = useState(true);
  const [msg, setMsg] = useState(null);
  const [printing, setPrinting] = useState(false);

  const m = MODOS[modo];
  const set = (k, v) => setVars((s) => ({ ...s, [k]: v }));

  const toggleGrupo = (id) =>
    setGruposActivos((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );

  const setItemEdicion = (id, field, value) =>
    setItemsEdicion((prev) => prev.map((it) => it.id === id ? { ...it, [field]: value } : it));
  const removeItemEdicion = (id) =>
    setItemsEdicion((prev) => prev.filter((it) => it.id !== id));
  const addItemEdicion = () =>
    setItemsEdicion((prev) => [...prev, { id: newEid(), concepto: "", detalle: "", precio: PRECIO_MIN_EDICION }]);

  // Grupos visibles
  const gruposVisibles = CATALOGO.filter((g) => gruposActivos.includes(g.id));
  const gruposIncluidos = gruposVisibles.filter((g) => g.tipo === "incluido");
  const hayOpciones = gruposVisibles.some((g) => g.tipo === "opcion");
  const total = gruposActivos.includes("conceptos")
    ? itemsEdicion.reduce((acc, it) => acc + (Number(it.precio) || 0), 0)
    : 0;

  // ── PDF ──
  const handlePDF = () => {
    setPrinting(true);
    setMsg('En el diálogo elegí "Guardar como PDF" y activá "Gráficos de fondo".');
    const cliente = vars.razon_social_cliente.trim().replace(/\s+/g, "_") || "Cliente";
    const fecha = vars.fecha_documento.replace(/-/g, "");
    const id = vars.id_documento.trim();
    const nombre = `Catalisis_${m.label}${id ? "_" + id : ""}_${cliente}_${fecha}`;
    const prev = document.title;
    document.title = nombre;
    setTimeout(() => {
      window.print();
      document.title = prev;
      setPrinting(false);
      setTimeout(() => setMsg(null), 5000);
    }, 150);
  };

  const inputCls = "w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg text-slate-800 outline-none transition focus:border-[#4B13EF] focus:ring-2 focus:ring-[#4B13EF]/10";

  return (
    <div className="min-h-screen bg-slate-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { font-family: 'Inter', sans-serif; }
        @media print {
          @page { size: A4; margin: 16mm 0 18mm 0; }
          @page :first { margin-top: 0; }
          .avoid-break { break-inside: avoid; page-break-inside: avoid; }
          .doc-shell { zoom: 0.9; }
          .min-h-screen { background: white !important; min-height: 0 !important; }
          .doc-body > * + * { margin-top: 1.25rem !important; }
          .items-table { border: none !important; border-radius: 0 !important; overflow: visible !important; border-top: 1px solid #f1f5f9 !important; border-bottom: 1px solid #f1f5f9 !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .no-print { display: none !important; }
          body, html { background: white !important; margin: 0 !important; padding: 0 !important; }
          .print-wrap { padding: 0 !important; display: block !important; }
          .doc-shell { max-width: 100% !important; width: 100% !important; box-shadow: none !important; border-radius: 0 !important; border: none !important; margin: 0 !important; }
          .doc-body { padding-top: 1.25rem !important; padding-bottom: 1.25rem !important; }
        }
      `}</style>

      {/* ── Top bar ── */}
      <header className="no-print sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 py-2.5 flex items-center gap-3">
          <div className="flex items-center gap-2 mr-1">
            <div className="w-7 h-7 rounded-lg bg-[#4B13EF] flex items-center justify-center shrink-0">
              <img src={MARCA.favicon_url} className="h-4 w-4" alt="" />
            </div>
            <span className="font-bold text-slate-800 text-sm hidden sm:block">Catálisis</span>
          </div>
          <div className="flex items-center gap-0.5 bg-slate-100 p-1 rounded-xl">
            {Object.entries(MODOS).map(([key, cfg]) => (
              <button key={key} onClick={() => setModo(key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${modo === key ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-700"}`}>
                {cfg.label}
              </button>
            ))}
          </div>
          <p className="hidden md:block text-xs text-slate-400 italic">{m.desc}</p>
          <div className="ml-auto flex items-center gap-2">
            {msg && <span className="hidden sm:block text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full font-medium">{msg}</span>}
            <button onClick={() => setShowForm(!showForm)} className="px-3 py-1.5 text-xs text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition font-medium">
              {showForm ? "Ocultar editor" : "Editor"}
            </button>
            <button onClick={handlePDF} disabled={printing}
              className="px-4 py-1.5 text-xs bg-[#4B13EF] text-white font-bold rounded-lg hover:bg-[#3A0DC0] transition disabled:opacity-60 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              PDF
            </button>
          </div>
        </div>
      </header>

      {/* ── Layout ── */}
      <div className="print-wrap max-w-7xl mx-auto px-5 py-7 flex gap-6 items-start">

        {/* ─ Editor ─ */}
        {showForm && (
          <aside className="no-print w-72 shrink-0 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: m.color }} />
              <h2 className="font-semibold text-slate-800 text-sm">Datos del {m.label.toLowerCase()}</h2>
            </div>
            <div className="p-5 space-y-5 max-h-[calc(100vh-64px)] overflow-y-auto">

              {/* Datos generales */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <EField label="N° doc.">
                    <input className={inputCls} value={vars.id_documento} onChange={e => set("id_documento", e.target.value)} />
                  </EField>
                  <EField label="Fecha">
                    <input className={inputCls} type="date" value={vars.fecha_documento} onChange={e => set("fecha_documento", e.target.value)} />
                  </EField>
                </div>
                <EField label="Cliente">
                  <input className={inputCls} placeholder="Nombre completo" value={vars.razon_social_cliente} onChange={e => set("razon_social_cliente", e.target.value)} />
                </EField>
                <EField label="Email del cliente">
                  <input className={inputCls} type="email" placeholder="cliente@mail.com" value={vars.email_cliente} onChange={e => set("email_cliente", e.target.value)} />
                </EField>
                {m.mostrarVencimiento && (
                  <EField label={modo === "presupuesto" ? "Válido hasta" : "Vence el"}>
                    <input className={inputCls} type="date" value={vars.fecha_vencimiento} onChange={e => set("fecha_vencimiento", e.target.value)} />
                  </EField>
                )}
                {modo !== "presupuesto" && (
                  <EField label="Método de pago">
                    <input className={inputCls} value={vars.metodo_pago} onChange={e => set("metodo_pago", e.target.value)} />
                  </EField>
                )}
                <EField label="Notas (opcional)">
                  <textarea className={`${inputCls} h-16 resize-none`} placeholder="Aclaraciones, condiciones..." value={vars.nota} onChange={e => set("nota", e.target.value)} />
                </EField>
              </div>

              {/* Editor de ítems de presupuesto */}
              {gruposActivos.includes("conceptos") && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Conceptos a facturar</p>
                    <button onClick={addItemEdicion} className="text-[11px] text-[#4B13EF] font-semibold hover:underline">
                      + Agregar concepto
                    </button>
                  </div>
                  <div className="space-y-2">
                    {itemsEdicion.map((it) => (
                      <div key={it.id} className="bg-slate-50 rounded-xl p-3 space-y-2 border border-slate-100">
                        <input className={inputCls + " !bg-white font-semibold"} placeholder="Concepto (ej: Servicio de Grabación)" value={it.concepto}
                          onChange={e => setItemEdicion(it.id, "concepto", e.target.value)} />
                        <textarea className={inputCls + " !bg-white h-20 resize-y"} placeholder="Detalle (ej: 8 horas de rodaje...)" value={it.detalle}
                          onChange={e => setItemEdicion(it.id, "detalle", e.target.value)} />
                        <div className="flex items-center gap-2">
                          <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-slate-400">$</span>
                            <input className={inputCls + " !bg-white pl-6"} type="number" min={PRECIO_MIN_EDICION} value={it.precio}
                              onChange={e => setItemEdicion(it.id, "precio", Number(e.target.value))} />
                          </div>
                          {itemsEdicion.length > 1 && (
                            <button onClick={() => removeItemEdicion(it.id)}
                              className="shrink-0 w-7 h-7 flex items-center justify-center text-slate-300 hover:text-red-400 transition rounded-lg hover:bg-red-50">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Selector de servicios */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">Servicios a incluir</p>
                <div className="space-y-2">
                  {CATALOGO.map((g) => {
                    const activo = gruposActivos.includes(g.id);
                    return (
                      <button key={g.id} onClick={() => toggleGrupo(g.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-all ${
                          activo
                            ? "bg-[#4B13EF]/5 border-[#4B13EF]/20 text-[#4B13EF]"
                            : "bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300"
                        }`}>
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                            activo ? "bg-[#4B13EF] border-[#4B13EF]" : "border-slate-300 bg-white"
                          }`}>
                            {activo && (
                              <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <span className="text-[13px] font-semibold">{g.label}</span>
                        </div>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          g.tipo === "incluido"
                            ? "bg-emerald-100 text-emerald-600"
                            : "bg-sky-100 text-sky-600"
                        }`}>
                          {g.tipo === "incluido" ? "suma" : "opciones"}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                  <span className="font-semibold text-emerald-600">Suma</span> = entra en el total. <span className="font-semibold text-sky-600">Opciones</span> = el cliente elige una.
                </p>
              </div>
            </div>
          </aside>
        )}

        {/* ─ Documento ─ */}
        <main className="flex-1 min-w-0 flex justify-center">
          <div className="doc-shell w-full max-w-[680px] bg-white rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden">

            {/* Header */}
            <div className="bg-[#0F1117] px-10 pt-9 pb-7 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-20 pointer-events-none"
                style={{ background: "radial-gradient(circle, #4B13EF, transparent 70%)" }} />
              <div className="absolute -bottom-12 -left-10 w-48 h-48 rounded-full opacity-10 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${m.color}, transparent 70%)` }} />
              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <img src={MARCA.logo_url} className="h-7 mb-6 brightness-0 invert" alt="Catálisis" />
                  <h1 className="text-xl font-extrabold text-white tracking-tight">{m.titulo}</h1>
                  <p className="text-slate-400 text-[13px] mt-1">Consultoría y Ejecución Digital</p>
                </div>
                <div className="text-right shrink-0 flex flex-col items-end gap-2">
                  <div className={`inline-flex items-center gap-1.5 border text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${m.chipBg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${m.dot}`} />
                    {m.chip}
                  </div>
                  <p className="text-slate-500 text-[11px]"># {vars.id_documento || "—"}</p>
                  <p className="text-slate-400 text-[11px]">{fmtDate(vars.fecha_documento)}</p>
                </div>
              </div>
            </div>

            {/* Banner */}
            <div className="px-10 py-5 flex items-center justify-between gap-4" style={{ backgroundColor: "#4B13EF" }}>
              <div>
                <p className="text-violet-200 text-[10px] font-bold uppercase tracking-widest mb-1">{m.bannerLabel}</p>
                <p className="text-white text-[30px] font-black tracking-tight leading-none tabular-nums">
                  {modo === "presupuesto" && hayOpciones
                    ? "A confirmar"
                    : gruposIncluidos.length > 0
                      ? fmt$(total)
                      : "—"}
                </p>
              </div>
              <div className="text-right">
                {modo === "recibo" && (
                  <>
                    <p className="text-violet-200 text-[10px] font-bold uppercase tracking-widest mb-1">Método</p>
                    <p className="text-white text-sm font-semibold">{vars.metodo_pago || "—"}</p>
                  </>
                )}
                {modo !== "recibo" && vars.fecha_vencimiento && (
                  <>
                    <p className="text-violet-200 text-[10px] font-bold uppercase tracking-widest mb-1">
                      {modo === "presupuesto" ? "Válido hasta" : "Vence el"}
                    </p>
                    <p className="text-sm font-bold" style={{ color: modo === "presupuesto" ? "#7DD3FC" : "#FCD34D" }}>
                      {fmtDate(vars.fecha_vencimiento)}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Cuerpo */}
            <div className="doc-body px-10 py-8 space-y-7">

              {/* Partes */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <SecLabel>De</SecLabel>
                  <p className="font-bold text-slate-900 text-[14px]">{MARCA.emisor.razon_social}</p>
                  <p className="text-[13px] text-slate-500 mt-1">{MARCA.emisor.email}</p>
                  <p className="text-[13px] text-slate-500">{MARCA.emisor.telefono}</p>
                </div>
                <div>
                  <SecLabel>{modo === "presupuesto" ? "Para" : "Cliente"}</SecLabel>
                  {vars.razon_social_cliente
                    ? <p className="font-bold text-slate-900 text-[14px]">{vars.razon_social_cliente}</p>
                    : <p className="text-slate-300 italic text-[14px]">Sin nombre</p>}
                  {vars.email_cliente && <p className="text-[13px] text-slate-500 mt-1">{vars.email_cliente}</p>}
                </div>
              </div>

              {/* Sin grupos seleccionados */}
              {gruposVisibles.length === 0 && (
                <div className="rounded-xl border-2 border-dashed border-slate-200 px-6 py-8 text-center">
                  <p className="text-slate-400 text-sm">Seleccioná al menos un servicio en el editor.</p>
                </div>
              )}

              {/* Grupos de servicios */}
              {gruposVisibles.map((grupo, gi) => {
                // Los grupos "incluido" usan ítems editables; los "opcion" usan el catálogo
                const renderItems = grupo.id === "conceptos" ? itemsEdicion : grupo.items;
                const subtotalGrupo = renderItems.reduce((a, it) => a + (Number(it.precio) || 0), 0);
                const mostrarTotal = grupo.tipo === "incluido" && renderItems.length > 1;

                return (
                <div key={grupo.id}>
                  {gi > 0 && <div className="h-px bg-slate-100 mb-7" />}

                  <SecLabel>
                    {grupo.tipo === "opcion"
                      ? (modo === "presupuesto" ? `Opciones — ${grupo.label}` : grupo.label)
                      : (modo === "recibo" ? `${grupo.label} — pagado` : grupo.label)}
                  </SecLabel>

                  {grupo.descripcion && (
                    <p className="text-[12px] text-slate-500 mb-3 leading-relaxed">{grupo.descripcion}</p>
                  )}

                  <div className="items-table rounded-xl border border-slate-100 overflow-hidden">
                    <div className="grid grid-cols-[1fr_auto] gap-4 px-4 py-2.5 bg-slate-50 border-b border-slate-100">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {grupo.tipo === "opcion" ? "Paquete" : "Concepto"}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Precio</span>
                    </div>
                    {renderItems.map((it, i) => (
                      <div key={it.id ?? i} className={`avoid-break grid grid-cols-[1fr_auto] gap-4 px-4 py-3.5 bg-white items-start ${i < renderItems.length - 1 ? "border-b border-slate-100" : ""}`}>
                        <div>
                          <p className="text-[13px] font-semibold text-slate-800">{it.concepto || <span className="text-slate-300 italic">Sin nombre</span>}</p>
                          {it.detalle && <p className="text-[12px] text-slate-400 mt-0.5 whitespace-pre-line">{it.detalle}</p>}
                          {it.ejemplo && (
                            <a href={it.ejemplo} target="_blank" rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] text-[#4B13EF] font-semibold mt-1 hover:underline underline-offset-2">
                              Ver ejemplo
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </a>
                          )}
                        </div>
                        <p className="text-[13px] font-bold text-slate-900 tabular-nums whitespace-nowrap">
                          {it.precioTexto ?? fmt$(it.precio)}
                        </p>
                      </div>
                    ))}
                    {/* Total solo cuando hay más de 1 ítem */}
                    {mostrarTotal && (
                      <div className="avoid-break grid grid-cols-[1fr_auto] gap-4 px-4 py-3.5 bg-[#4B13EF]/5 border-t border-[#4B13EF]/10 items-center">
                        <span className="text-[13px] font-bold text-slate-800">Total</span>
                        <span className="text-[20px] font-black text-[#4B13EF] tabular-nums">{fmt$(subtotalGrupo)}</span>
                      </div>
                    )}
                  </div>

                  {grupo.nota && (
                    <p className="text-[11px] text-slate-400 mt-2 px-1 leading-relaxed">* {grupo.nota}</p>
                  )}
                </div>
                );
              })}

              {/* Datos de pago */}
              {m.mostrarBanco && (
                <>
                  <div className="h-px bg-slate-100" />
                  <div>
                    <SecLabel>Datos para el pago</SecLabel>
                    <div className="avoid-break rounded-xl border border-slate-100 overflow-hidden bg-white">
                      <BankRow label="Plataforma" value={MARCA.emisor.banco} />
                      <BankRow label="Titular" value={MARCA.emisor.titular} />
                      <BankRow label="CBU" value={MARCA.emisor.cbu} mono />
                      <BankRow label="Alias" value={MARCA.emisor.alias_pago} mono />
                      <BankRow label="Caja de ahorro en $" value={MARCA.emisor.caja_ahorro} mono />
                      <BankRow label="CUIL" value={MARCA.emisor.cuit} mono />
                    </div>
                  </div>
                </>
              )}

              {/* Nota libre */}
              {vars.nota && (
                <>
                  <div className="h-px bg-slate-100" />
                  <div className="avoid-break flex gap-3">
                    <div className="w-0.5 shrink-0 rounded-full bg-violet-200" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Notas</p>
                      <p className="text-[13px] text-slate-500 leading-relaxed whitespace-pre-line">{vars.nota}</p>
                    </div>
                  </div>
                </>
              )}

              {/* Aviso presupuesto */}
              {modo === "presupuesto" && (
                <>
                  <div className="h-px bg-slate-100" />
                  <div className="avoid-break bg-sky-50 border border-sky-200 rounded-xl px-5 py-4 flex gap-3 items-start">
                    <svg className="w-4 h-4 text-sky-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-[13px] text-sky-800 leading-relaxed">
                      Presupuesto no vinculante. Para confirmar o consultar escribinos por{" "}
                      <a href={`https://wa.me/${MARCA.emisor.whatsapp}`} target="_blank" rel="noopener noreferrer"
                        className="font-semibold underline underline-offset-2 hover:text-sky-600">
                        WhatsApp
                      </a>.
                      {vars.fecha_vencimiento && (
                        <> Válido hasta el <span className="font-semibold">{fmtDate(vars.fecha_vencimiento)}</span>.</>
                      )}
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="avoid-break px-10 py-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-4">
              <div>
                <p className="text-[13px] font-semibold text-slate-700">Catálisis</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{MARCA.emisor.email} · {MARCA.emisor.telefono}</p>
              </div>
              {m.mostrarQR ? (
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Verificar</p>
                    <p className="text-[11px] font-mono text-slate-500">{vars.id_documento}</p>
                  </div>
                  <div className="p-1.5 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(MARCA.web)}&bgcolor=FFFFFF&color=0F1117`}
                      className="w-14 h-14 rounded-lg" alt="QR" />
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-slate-400">{MARCA.web}</p>
              )}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
