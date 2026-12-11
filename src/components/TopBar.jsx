import { MARCA } from "../config/marca";
import { MODOS } from "../data/modos";
import { LANGS, useLang } from "../i18n/lang";

export default function TopBar({ modo, onModo, msg, showForm, onToggleForm, onPDF, printing, onLang }) {
  const { lang, t } = useLang();
  return (
    <header className="no-print sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
        <div className="flex items-center gap-2 mr-1">
          <div className="w-7 h-7 rounded-lg bg-[#4B13EF] flex items-center justify-center shrink-0">
            <img src={MARCA.favicon_url} className="h-4 w-4" alt="" />
          </div>
          <span className="font-bold text-slate-800 text-sm hidden sm:block">Catálisis</span>
        </div>
        <div className="flex items-center gap-0.5 bg-slate-100 p-1 rounded-xl">
          {Object.keys(MODOS).map((key) => (
            <button key={key} onClick={() => onModo(key)}
              className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${modo === key ? "bg-white text-slate-900 shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-700"}`}>
              {t.modes[key].label}
            </button>
          ))}
        </div>
        <p className="hidden xl:block text-xs text-slate-400 italic">{t.modes[modo].desc}</p>
        <div className="ml-auto flex items-center gap-2">
          <div role="group" aria-label={t.topbar.language} className="flex items-center bg-slate-100 p-0.5 rounded-lg">
            {LANGS.map((l) => (
              <button key={l} onClick={() => onLang(l)} aria-pressed={lang === l}
                className={`px-2 py-1 text-[11px] font-bold uppercase rounded-md transition ${lang === l ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
                {l}
              </button>
            ))}
          </div>
          <button onClick={onToggleForm} className="px-3 py-1.5 text-xs text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition font-medium">
            {showForm ? t.topbar.hideEditor : t.topbar.editor}
          </button>
          <button onClick={onPDF} disabled={printing}
            className="px-3 sm:px-4 py-1.5 text-xs bg-[#4B13EF] text-white font-bold rounded-lg hover:bg-[#3A0DC0] transition disabled:opacity-60 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {t.topbar.pdf}
          </button>
        </div>
        {msg && (
          <p className="basis-full text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg font-medium">{msg}</p>
        )}
      </div>
    </header>
  );
}
