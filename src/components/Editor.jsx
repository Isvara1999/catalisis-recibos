import { CATALOGO } from "../data/catalogo";
import { MODOS } from "../data/modos";
import { tx, useLang } from "../i18n/lang";
import { PRECIO_MIN_EDICION } from "../lib/items";
import { EField, INPUT_CLS } from "./ui";

function ItemEditor({ item, puedeBorrar, onChange, onRemove }) {
  const { lang, t } = useLang();
  return (
    <div className="bg-slate-50 rounded-xl p-3 space-y-2 border border-slate-100">
      <input className={INPUT_CLS + " !bg-white font-semibold"} placeholder={t.editor.itemPlaceholder} value={tx(item.concepto, lang)}
        onChange={(e) => onChange(item.id, "concepto", e.target.value)} />
      <textarea className={INPUT_CLS + " !bg-white h-20 resize-y"} placeholder={t.editor.detailPlaceholder} value={tx(item.detalle, lang)}
        onChange={(e) => onChange(item.id, "detalle", e.target.value)} />
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-slate-400">$</span>
          <input className={INPUT_CLS + " !bg-white pl-6"} type="number" min={PRECIO_MIN_EDICION} inputMode="numeric" value={item.precio}
            onChange={(e) => onChange(item.id, "precio", Number(e.target.value))} />
        </div>
        {puedeBorrar && (
          <button onClick={() => onRemove(item.id)} aria-label={t.editor.removeItem}
            className="shrink-0 w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center text-slate-300 hover:text-red-400 transition rounded-lg hover:bg-red-50">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

function SelectorServicios({ gruposActivos, onToggleGrupo }) {
  const { lang, t } = useLang();
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">{t.editor.services}</p>
      <div className="space-y-2">
        {CATALOGO.map((g) => {
          const activo = gruposActivos.includes(g.id);
          return (
            <button key={g.id} onClick={() => onToggleGrupo(g.id)} aria-pressed={activo}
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
                <span className="text-[13px] font-semibold">{tx(g.label, lang)}</span>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                g.tipo === "incluido" ? "bg-emerald-100 text-emerald-600" : "bg-sky-100 text-sky-600"
              }`}>
                {g.tipo === "incluido" ? t.editor.adds : t.editor.options}
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
        <span className="font-semibold text-emerald-600">{t.editor.addsHelp}</span> {t.editor.addsHelpText}{" "}
        <span className="font-semibold text-sky-600">{t.editor.optionsHelp}</span> {t.editor.optionsHelpText}
      </p>
    </div>
  );
}

export default function Editor({
  modo, vars, onVar,
  gruposActivos, onToggleGrupo,
  items, onItemChange, onItemRemove, onItemAdd,
}) {
  const { lang, t } = useLang();
  const m = MODOS[modo];
  const v = (k) => tx(vars[k], lang);
  return (
    <aside className="no-print w-full lg:w-72 lg:shrink-0 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: m.color }} />
        <h2 className="font-semibold text-slate-800 text-sm">{t.editor.title(t.modes[modo].label)}</h2>
      </div>
      <div className="p-5 space-y-5 lg:max-h-[calc(100vh-64px)] lg:overflow-y-auto">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <EField label={t.editor.docNumber}>
              <input className={INPUT_CLS} value={v("id_documento")} onChange={(e) => onVar("id_documento", e.target.value)} />
            </EField>
            <EField label={t.editor.date}>
              <input className={INPUT_CLS} type="date" value={v("fecha_documento")} onChange={(e) => onVar("fecha_documento", e.target.value)} />
            </EField>
          </div>
          <EField label={t.editor.client}>
            <input className={INPUT_CLS} placeholder={t.editor.fullName} value={v("razon_social_cliente")} onChange={(e) => onVar("razon_social_cliente", e.target.value)} />
          </EField>
          <EField label={t.editor.clientEmail}>
            <input className={INPUT_CLS} type="email" placeholder="client@mail.com" value={v("email_cliente")} onChange={(e) => onVar("email_cliente", e.target.value)} />
          </EField>
          {m.mostrarVencimiento && (
            <EField label={modo === "presupuesto" ? t.editor.validUntil : t.editor.dueOn}>
              <input className={INPUT_CLS} type="date" value={v("fecha_vencimiento")} onChange={(e) => onVar("fecha_vencimiento", e.target.value)} />
            </EField>
          )}
          {modo !== "presupuesto" && (
            <EField label={t.editor.paymentMethod}>
              <input className={INPUT_CLS} value={v("metodo_pago")} onChange={(e) => onVar("metodo_pago", e.target.value)} />
            </EField>
          )}
          {m.permitePagoParcial && (
            <EField label={t.editor.amountPaid}>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] text-slate-400">$</span>
                <input className={INPUT_CLS + " pl-6"} type="number" min={0} inputMode="numeric" value={vars.monto_pagado}
                  onChange={(e) => onVar("monto_pagado", e.target.value)} />
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{t.editor.amountPaidHint}</p>
            </EField>
          )}
          <EField label={t.editor.notes}>
            <textarea className={`${INPUT_CLS} h-16 resize-none`} placeholder={t.editor.notesPlaceholder} value={v("nota")} onChange={(e) => onVar("nota", e.target.value)} />
          </EField>
        </div>

        {gruposActivos.includes("conceptos") && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{t.editor.items}</p>
              <button onClick={onItemAdd} className="text-[11px] text-[#4B13EF] font-semibold hover:underline">
                {t.editor.addItem}
              </button>
            </div>
            <div className="space-y-2">
              {items.map((it) => (
                <ItemEditor key={it.id} item={it} puedeBorrar={items.length > 1} onChange={onItemChange} onRemove={onItemRemove} />
              ))}
            </div>
          </div>
        )}

        <SelectorServicios gruposActivos={gruposActivos} onToggleGrupo={onToggleGrupo} />
      </div>
    </aside>
  );
}
