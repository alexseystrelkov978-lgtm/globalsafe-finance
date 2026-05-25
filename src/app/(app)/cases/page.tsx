import Link from "next/link";
import { demoStore } from "@/lib/demo-store";

export default function CasesPage() {
  const cases = demoStore.getCases();

  return (
    <div className="py-4 space-y-4">
      <h1 className="text-lg font-semibold text-gs-gold">Кейсы / Эскроу</h1>
      <p className="text-xs text-gs-muted">
        Прогресс отображается по этапам договора. Вывод наружу — отдельная заявка с
        фиксированной комиссией.
      </p>
      <ul className="space-y-3">
        {cases.map((c) => (
          <li key={c.id} className="gs-card p-4">
            <p className="text-sm font-medium text-gs-text">{c.title}</p>
            <p className="mt-1 text-xs text-gs-muted">
              {c.amountKzt.toLocaleString()} ₸ · {c.status}
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-gs-bg">
              <div
                className="h-full bg-gs-gold"
                style={{ width: `${c.progressPct}%` }}
              />
            </div>
            <p className="mt-1 text-[10px] text-gs-gold">{c.progressPct}%</p>
          </li>
        ))}
      </ul>
      <Link href="/payments" className="text-xs text-gs-gold underline">
        Внутренний перевод / вывод →
      </Link>
    </div>
  );
}
