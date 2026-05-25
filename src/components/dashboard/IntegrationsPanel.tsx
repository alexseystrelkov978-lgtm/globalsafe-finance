import { REGULATORS, PAYMENT_CHANNELS } from "@/lib/constants";

export function IntegrationsPanel() {
  return (
    <div className="mt-6 space-y-4">
      <div className="gs-card p-4">
        <p className="text-xs font-semibold text-gs-gold">WALLET & CARD INTEGRATION</p>
        <p className="mt-1 text-[10px] text-gs-muted">4 ACTIVE CHANNELS (PSP partners)</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {PAYMENT_CHANNELS.map((ch) => (
            <span
              key={ch.id}
              className="rounded border border-gs-gold/30 px-2 py-1 text-[10px] text-gs-text"
            >
              {ch.label}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[9px] text-gs-muted">
          Подключение через лицензированного платёжного провайдера. Комиссии — в{" "}
          <a href="/legal/fees" className="text-gs-gold underline">
            тарифе
          </a>
          .
        </p>
      </div>
      <div className="gs-card p-4">
        <p className="text-xs italic text-gs-muted">*Справочник регуляторов (информация):</p>
        <ul className="mt-2 space-y-2">
          {REGULATORS.slice(0, 3).map((r) => (
            <li key={r.id} className="flex items-center justify-between text-[11px]">
              <span>
                <strong className="text-gs-gold">{r.name}</strong> ({r.country})
              </span>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] text-gs-gold underline"
              >
                Сайт →
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[9px] text-gs-muted">
          Мы не выдаём документы от имени регуляторов. Запрос в комплаенс — в разделе
          Документы.
        </p>
      </div>
    </div>
  );
}
