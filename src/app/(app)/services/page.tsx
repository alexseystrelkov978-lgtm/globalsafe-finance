import Link from "next/link";
import { FEE_SCHEDULE } from "@/lib/fees";

const services = FEE_SCHEDULE.items.filter((f) =>
  ["legal_consult", "aml_enhanced", "compliance_certificate"].includes(f.id)
);

export default function ServicesPage() {
  return (
    <div className="py-4 space-y-4">
      <h1 className="text-lg font-semibold text-gs-gold">Услуги</h1>
      <p className="text-xs text-gs-muted">
        Цены фиксированы. Счёт выставляется до оказания услуги. Кредит под залог —
        только при наличии лицензии МФО/банка-партнёра (в демо отключено).
      </p>
      <ul className="space-y-3">
        {services.map((s) => (
          <li key={s.id} className="gs-card p-4">
            <p className="text-sm font-medium text-gs-text">{s.name}</p>
            <p className="text-gs-gold text-sm mt-1">
              {s.fixedKzt > 0 ? `${s.fixedKzt.toLocaleString()} ₸` : "по запросу"}
            </p>
            <p className="text-[11px] text-gs-muted mt-1">{s.description}</p>
          </li>
        ))}
      </ul>
      <Link href="/support" className="gs-btn-gold block rounded-xl py-3 text-center text-sm">
        Записаться на консультацию
      </Link>
    </div>
  );
}
