import { tx, useLang } from "../../i18n/lang";
import { fmt$, sumarPrecios } from "../../lib/format";
import { SecLabel } from "../ui";

export default function GrupoServicios({ grupo, items, modo, primero }) {
  const { lang, t } = useLang();
  const subtotal = sumarPrecios(items);
  const mostrarTotal = grupo.tipo === "incluido" && items.length > 1;

  const label = tx(grupo.label, lang);
  const titulo =
    grupo.tipo === "opcion"
      ? modo === "presupuesto" ? t.doc.options(label) : label
      : modo === "recibo" ? t.doc.paid(label) : label;
  const descripcion = tx(grupo.descripcion, lang);
  const nota = tx(grupo.nota, lang);

  return (
    <div>
      {!primero && <div className="h-px bg-slate-100 mb-7" />}

      <SecLabel>{titulo}</SecLabel>

      {descripcion && <p className="text-[12px] text-slate-500 mb-3 leading-relaxed">{descripcion}</p>}

      <div className="items-table rounded-xl border border-slate-100 overflow-hidden">
        <div className="grid grid-cols-[1fr_auto] gap-4 px-4 py-2.5 bg-slate-50 border-b border-slate-100">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {grupo.tipo === "opcion" ? t.doc.package : t.doc.item}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{t.doc.price}</span>
        </div>
        {items.map((it, i) => {
          const concepto = tx(it.concepto, lang);
          const detalle = tx(it.detalle, lang);
          return (
            <div key={it.id ?? i} className={`avoid-break grid grid-cols-[1fr_auto] gap-4 px-4 py-3.5 bg-white items-start ${i < items.length - 1 ? "border-b border-slate-100" : ""}`}>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-slate-800">{concepto || <span className="text-slate-300 italic">{t.doc.noName}</span>}</p>
                {detalle && <p className="text-[12px] text-slate-400 mt-0.5 whitespace-pre-line">{detalle}</p>}
                {it.ejemplo && (
                  <a href={it.ejemplo} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-[#4B13EF] font-semibold mt-1 hover:underline underline-offset-2">
                    {t.doc.viewExample}
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
              <p className="text-[13px] font-bold text-slate-900 tabular-nums whitespace-nowrap">
                {tx(it.precioTexto, lang) ?? fmt$(it.precio, lang)}
              </p>
            </div>
          );
        })}
        {mostrarTotal && (
          <div className="avoid-break grid grid-cols-[1fr_auto] gap-4 px-4 py-3.5 bg-[#4B13EF]/5 border-t border-[#4B13EF]/10 items-center">
            <span className="text-[13px] font-bold text-slate-800">{t.doc.total}</span>
            <span className="text-[18px] sm:text-[20px] font-black text-[#4B13EF] tabular-nums">{fmt$(subtotal, lang)}</span>
          </div>
        )}
      </div>

      {nota && <p className="text-[11px] text-slate-400 mt-2 px-1 leading-relaxed">* {nota}</p>}
    </div>
  );
}
