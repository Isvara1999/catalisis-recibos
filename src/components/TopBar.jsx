import { MARCA } from "../config/marca";
import { MODOS } from "../data/modos";

export default function TopBar({ modo, onModo, msg, showForm, onToggleForm, onPDF, printing }) {
  const m = MODOS[modo];
  return (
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
            <button key={key} onClick={() => onModo(key)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${modo === key ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-700"}`}>
              {cfg.label}
            </button>
          ))}
        </div>
        <p className="hidden md:block text-xs text-slate-400 italic">{m.desc}</p>
        <div className="ml-auto flex items-center gap-2">
          {msg && <span className="hidden sm:block text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full font-medium">{msg}</span>}
          <button onClick={onToggleForm} className="px-3 py-1.5 text-xs text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition font-medium">
            {showForm ? "Ocultar editor" : "Editor"}
          </button>
          <button onClick={onPDF} disabled={printing}
            className="px-4 py-1.5 text-xs bg-[#4B13EF] text-white font-bold rounded-lg hover:bg-[#3A0DC0] transition disabled:opacity-60 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            PDF
          </button>
        </div>
      </div>
    </header>
  );
}
