import { MARCA } from "../../config/marca";
import { MODOS } from "../../data/modos";
import { fmtDate } from "../../lib/format";

export default function Encabezado({ modo, vars }) {
  const m = MODOS[modo];
  return (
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
  );
}
