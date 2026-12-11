import { MARCA } from "../config/marca";
import { CATALOGO } from "../data/catalogo";
import { MODOS } from "../data/modos";
import { tx, useLang } from "../i18n/lang";
import { fmt$, fmtDate } from "../lib/format";
import { SecLabel } from "./ui";
import Banner from "./documento/Banner";
import DatosPago from "./documento/DatosPago";
import Encabezado from "./documento/Encabezado";
import GrupoServicios from "./documento/GrupoServicios";
import Pie from "./documento/Pie";

function Partes({ modo, vars }) {
  const { lang, t } = useLang();
  const cliente = tx(vars.razon_social_cliente, lang);
  return (
    <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-5 sm:gap-8">
      <div>
        <SecLabel>{t.doc.from}</SecLabel>
        <p className="font-bold text-slate-900 text-[14px]">{MARCA.emisor.razon_social}</p>
        <p className="text-[13px] text-slate-500 mt-1 break-words">{MARCA.emisor.email}</p>
        <p className="text-[13px] text-slate-500">{MARCA.emisor.telefono}</p>
      </div>
      <div>
        <SecLabel>{modo === "presupuesto" ? t.doc.to : t.doc.client}</SecLabel>
        {cliente
          ? <p className="font-bold text-slate-900 text-[14px]">{cliente}</p>
          : <p className="text-slate-300 italic text-[14px]">{t.doc.noName}</p>}
        {vars.email_cliente && <p className="text-[13px] text-slate-500 mt-1 break-words">{vars.email_cliente}</p>}
      </div>
    </div>
  );
}

function ResumenPago({ total, pago }) {
  const { lang, t } = useLang();
  return (
    <>
      <div className="h-px bg-slate-100" />
      <div className="avoid-break">
        <SecLabel>{t.doc.summary}</SecLabel>
        <div className="rounded-xl border border-slate-100 overflow-hidden bg-white text-[13px]">
          <div className="flex justify-between px-4 py-2.5 border-b border-slate-100">
            <span className="text-slate-500">{t.doc.summaryTotal}</span>
            <span className="font-semibold text-slate-800 tabular-nums">{fmt$(total, lang)}</span>
          </div>
          <div className="flex justify-between px-4 py-2.5 border-b border-slate-100">
            <span className="text-slate-500">{t.doc.summaryPaid}</span>
            <span className="font-semibold text-emerald-600 tabular-nums">{fmt$(pago.pagado, lang)}</span>
          </div>
          <div className="flex justify-between px-4 py-3 bg-amber-50">
            <span className="font-bold text-amber-800">{t.doc.summaryBalance}</span>
            <span className="font-black text-amber-800 tabular-nums">{fmt$(pago.saldo, lang)}</span>
          </div>
        </div>
      </div>
    </>
  );
}

function Notas({ texto }) {
  const { t } = useLang();
  return (
    <>
      <div className="h-px bg-slate-100" />
      <div className="avoid-break flex gap-3">
        <div className="w-0.5 shrink-0 rounded-full bg-violet-200" />
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5">{t.doc.notes}</p>
          <p className="text-[13px] text-slate-500 leading-relaxed whitespace-pre-line">{texto}</p>
        </div>
      </div>
    </>
  );
}

function AvisoPresupuesto({ vencimiento }) {
  const { lang, t } = useLang();
  return (
    <>
      <div className="h-px bg-slate-100" />
      <div className="avoid-break bg-sky-50 border border-sky-200 rounded-xl px-5 py-4 flex gap-3 items-start">
        <svg className="w-4 h-4 text-sky-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-[13px] text-sky-800 leading-relaxed">
          {t.doc.nonBinding}{" "}
          <a href={`https://wa.me/${MARCA.emisor.whatsapp}`} target="_blank" rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2 hover:text-sky-600">
            WhatsApp
          </a>.
          {vencimiento && (
            <> {t.doc.validUntilSentence} <span className="font-semibold">{fmtDate(vencimiento, lang)}</span>.</>
          )}
        </p>
      </div>
    </>
  );
}

/** Documento que se imprime / guarda como PDF. Es puramente visual: recibe todo por props. */
export default function Documento({ modo, vars, gruposActivos, items, total, pago }) {
  const { lang, t } = useLang();
  const m = MODOS[modo];
  const gruposVisibles = CATALOGO.filter((g) => gruposActivos.includes(g.id));
  const hayIncluidos = gruposVisibles.some((g) => g.tipo === "incluido");
  const hayOpciones = gruposVisibles.some((g) => g.tipo === "opcion");
  const nota = tx(vars.nota, lang);
  const mostrarResumen = m.permitePagoParcial && pago.estado === "parcial" && hayIncluidos;

  return (
    <main className="flex-1 min-w-0 flex justify-center">
      <div className="doc-shell w-full max-w-[680px] bg-white rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden">
        <Encabezado modo={modo} vars={vars} pago={pago} />
        <Banner modo={modo} vars={vars} hayOpciones={hayOpciones} hayIncluidos={hayIncluidos} total={total} pago={pago} />

        <div className="doc-body px-5 sm:px-10 py-8 space-y-7">
          <Partes modo={modo} vars={vars} />

          {gruposVisibles.length === 0 && (
            <div className="rounded-xl border-2 border-dashed border-slate-200 px-6 py-8 text-center">
              <p className="text-slate-400 text-sm">{t.doc.pickService}</p>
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

          {mostrarResumen && <ResumenPago total={total} pago={pago} />}
          {m.mostrarBanco && <DatosPago />}
          {nota && <Notas texto={nota} />}
          {modo === "presupuesto" && <AvisoPresupuesto vencimiento={vars.fecha_vencimiento} />}
        </div>

        <Pie modo={modo} vars={vars} />
      </div>
    </main>
  );
}
