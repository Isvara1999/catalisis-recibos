import { MARCA } from "../../config/marca";
import { BankRow, SecLabel } from "../ui";

export default function DatosPago() {
  const e = MARCA.emisor;
  return (
    <>
      <div className="h-px bg-slate-100" />
      <div>
        <SecLabel>Datos para el pago</SecLabel>
        <div className="avoid-break rounded-xl border border-slate-100 overflow-hidden bg-white">
          <BankRow label="Plataforma" value={e.banco} />
          <BankRow label="Titular" value={e.titular} />
          <BankRow label="CBU" value={e.cbu} mono />
          <BankRow label="Alias" value={e.alias_pago} mono />
          <BankRow label="Caja de ahorro en $" value={e.caja_ahorro} mono />
          <BankRow label="CUIL" value={e.cuit} mono />
        </div>
      </div>
    </>
  );
}
