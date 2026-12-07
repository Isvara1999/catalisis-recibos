export const INPUT_CLS =
  "w-full px-3 py-2 text-[13px] border border-slate-200 rounded-lg text-slate-800 outline-none transition focus:border-[#4B13EF] focus:ring-2 focus:ring-[#4B13EF]/10";

export function SecLabel({ children }) {
  return <p className="text-[10px] font-bold uppercase tracking-widest text-[#4B13EF] mb-3">{children}</p>;
}

export function BankRow({ label, value, mono }) {
  return (
    <div className="flex justify-between items-baseline gap-3 py-2 border-b border-slate-100 last:border-0">
      <span className="text-[13px] text-slate-500">{label}</span>
      <span className={`text-[13px] font-semibold text-slate-800 ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}

export function EField({ label, children }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">{label}</label>
      {children}
    </div>
  );
}
