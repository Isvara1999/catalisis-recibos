import { MARCA } from "../config/marca";
import { CATALOGO } from "../data/catalogo";
import { MODOS } from "../data/modos";
import { fmtDate } from "../lib/format";
import { SecLabel } from "./ui";
import Banner from "./documento/Banner";
import DatosPago from "./documento/DatosPago";
import Encabezado from "./documento/Encabezado";
import GrupoServicios from "./documento/GrupoServicios";
import Pie from "./documento/Pie";

function Partes({ modo, vars }) {
  return (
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
  );
}

function Notas({ texto }) {
  return (
    <>
      <div className="h-px bg-slate-100" />
      <div className="avoid-break flex gap-3">
        <div className="w-0.5 shrink-0 rounded-full bg-violet-200" />
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">Notas</p>
          <p className="text-[13px] text-slate-500 leading-relaxed whitespace-pre-line">{texto}</p>
        </div>
      </div>
    </>
  );
}

function AvisoPresupuesto({ vencimiento }) {
  return (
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
          {vencimiento && (
            <> Válido hasta el <span className="font-semibold">{fmtDate(vencimiento)}</span>.</>
          )}
        </p>
      </div>
    </>
  );
}

/** Documento que se imprime / guarda como PDF. Es puramente visual: recibe todo por props. */
export default function Documento({ modo, vars, gruposActivos, items, total }) {
  const m = MODOS[modo];
  const gruposVisibles = CATALOGO.filter((g) => gruposActivos.includes(g.id));
  const hayIncluidos = gruposVisibles.some((g) => g.tipo === "incluido");
  const hayOpciones = gruposVisibles.some((g) => g.tipo === "opcion");

  return (
    <main className="flex-1 min-w-0 flex justify-center">
      <div className="doc-shell w-full max-w-[680px] bg-white rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden">
        <Encabezado modo={modo} vars={vars} />
        <Banner modo={modo} vars={vars} hayOpciones={hayOpciones} hayIncluidos={hayIncluidos} total={total} />

        <div className="doc-body px-10 py-8 space-y-7">
          <Partes modo={modo} vars={vars} />

          {gruposVisibles.length === 0 && (
            <div className="rounded-xl border-2 border-dashed border-slate-200 px-6 py-8 text-center">
              <p className="text-slate-400 text-sm">Seleccioná al menos un servicio en el editor.</p>
            </div>
          )}

          {gruposVisibles.map((grupo, i) => (
            <GrupoServicios
              key={grupo.id}
              grupo={grupo}
              // El grupo "conceptos" usa los ítems editables; los de tipo "opcion" usan el catálogo.
              items={grupo.id === "conceptos" ? items : grupo.items}
              modo={modo}
              primero={i === 0}
            />
          ))}

          {m.mostrarBanco && <DatosPago />}
          {vars.nota && <Notas texto={vars.nota} />}
          {modo === "presupuesto" && <AvisoPresupuesto vencimiento={vars.fecha_vencimiento} />}
        </div>

        <Pie modo={modo} vars={vars} />
      </div>
    </main>
  );
}
