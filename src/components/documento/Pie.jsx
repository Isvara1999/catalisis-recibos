import { MARCA } from "../../config/marca";
import { MODOS } from "../../data/modos";

export default function Pie({ modo, vars }) {
  const m = MODOS[modo];
  return (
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
  );
}
