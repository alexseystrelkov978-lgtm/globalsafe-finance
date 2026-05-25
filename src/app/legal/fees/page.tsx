import Link from "next/link";
import { FEE_SCHEDULE } from "@/lib/fees";

export default function FeesLegalPage() {
  return (
    <article className="mx-auto max-w-md px-4 py-8 text-sm text-gs-text">
      <Link href="/" className="text-gs-gold text-xs underline">
        ← Назад
      </Link>
      <h1 className="mt-4 text-xl text-gs-gold">Публичный тариф</h1>
      <p className="mt-2 text-gs-muted text-xs">
        Версия {FEE_SCHEDULE.version} · {FEE_SCHEDULE.lastUpdated}
      </p>
      <ul className="mt-6 space-y-4">
        {FEE_SCHEDULE.items.map((item) => (
          <li key={item.id} className="gs-card p-4">
            <h2 className="font-medium text-gs-gold">{item.name}</h2>
            <p className="mt-1 text-gs-muted">{item.description}</p>
            <p className="mt-2 text-xs">
              Ставка: {(item.rate * 100).toFixed(2)}% · фикс: {item.fixedKzt} ₸
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}
