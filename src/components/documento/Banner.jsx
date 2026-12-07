import { MODOS } from "../../data/modos";
import { fmt$, fmtDate } from "../../lib/format";

export default function Banner({ modo, vars, hayOpciones, hayIncluidos, total }) {
  const m = MODOS[modo];
  const montoTexto =
    modo === "presupuesto" && hayOpciones ? "A confirmar" : hayIncluidos ? fmt$(total) : "—";

  return (
    <div className="px-10 py-5 flex items-center justify-between gap-4" style={{ backgroundColor: "#4B13EF" }}>
      <div>
        <p className="text-violet-200 text-[10px] font-bold uppercase tracking-widest mb-1">{m.bannerLabel}</p>
        <p className="text-white text-[30px] font-black tracking-tight leading-none tabular-nums">{montoTexto}</p>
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
  );
}
