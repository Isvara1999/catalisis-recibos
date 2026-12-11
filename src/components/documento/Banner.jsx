import { MODOS } from "../../data/modos";
import { tx, useLang } from "../../i18n/lang";
import { fmt$, fmtDate } from "../../lib/format";

const LABEL = "text-violet-200 text-[10px] font-bold uppercase tracking-widest mb-1";

export default function Banner({ modo, vars, hayOpciones, hayIncluidos, total, pago }) {
  const { lang, t } = useLang();
  const tm = t.modes[modo];
  const parcial = modo !== "presupuesto" && pago.estado === "parcial";

  // Etiqueta y monto principal.
  let etiqueta = tm.bannerLabel;
  let monto = modo === "presupuesto" && hayOpciones ? t.doc.toConfirm : hayIncluidos ? fmt$(total, lang) : "—";
  if (parcial && hayIncluidos) {
    if (modo === "cobro") {
      etiqueta = t.partial.balanceLabel;
      monto = fmt$(pago.saldo, lang);
    } else {
      etiqueta = t.partial.paidLabel;
      monto = fmt$(pago.pagado, lang);
    }
  }

  return (
    <div className="px-5 sm:px-10 py-5 flex items-center justify-between gap-4" style={{ backgroundColor: "#4B13EF" }}>
      <div>
        <p className={LABEL}>{etiqueta}</p>
        <p className="text-white text-[24px] sm:text-[30px] font-black tracking-tight leading-none tabular-nums">{monto}</p>
      </div>
      <div className="text-right">
        {modo === "recibo" && parcial && hayIncluidos && (
          <>
            <p className={LABEL}>{t.partial.balanceLabel}</p>
            <p className="text-sm font-bold" style={{ color: "#FCD34D" }}>{fmt$(pago.saldo, lang)}</p>
          </>
        )}
        {modo === "recibo" && !(parcial && hayIncluidos) && (
          <>
            <p className={LABEL}>{t.doc.method}</p>
            <p className="text-white text-sm font-semibold">{tx(vars.metodo_pago, lang) || "—"}</p>
          </>
        )}
        {modo !== "recibo" && vars.fecha_vencimiento && (
          <>
            <p className={LABEL}>{modo === "presupuesto" ? t.doc.validUntil : t.doc.dueOn}</p>
            <p className="text-sm font-bold" style={{ color: modo === "presupuesto" ? "#7DD3FC" : "#FCD34D" }}>
              {fmtDate(vars.fecha_vencimiento, lang)}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
