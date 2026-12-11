import { MARCA } from "../../config/marca";
import { useLang } from "../../i18n/lang";
import { BankRow, SecLabel } from "../ui";

export default function DatosPago() {
  const { t } = useLang();
  const e = MARCA.emisor;
  return (
    <>
      <div className="h-px bg-slate-100" />
      <div>
        <SecLabel>{t.doc.paymentDetails}</SecLabel>
        <div className="avoid-break rounded-xl border border-slate-100 overflow-hidden bg-white">
          <BankRow label={t.doc.platform} value={e.banco} />
          <BankRow label={t.doc.holder} value={e.titular} />
          <BankRow label="CBU" value={e.cbu} mono />
          <BankRow label="Alias" value={e.alias_pago} mono />
          <BankRow label={t.doc.savings} value={e.caja_ahorro} mono />
          <BankRow label={t.doc.taxId} value={e.cuit} mono />
        </div>
      </div>
    </>
  );
}
