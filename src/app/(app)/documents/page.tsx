"use client";

import { useState } from "react";
import { REGULATORS } from "@/lib/constants";

export default function DocumentsPage() {
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  async function submitInquiry(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/compliance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
        message,
        regulatorInfo: "client_request",
      }),
    });
    setSent(true);
  }

  return (
    <div className="py-4 space-y-4">
      <h1 className="text-lg font-semibold text-gs-gold">Документы и комплаенс</h1>
      <div className="gs-card p-4 text-xs text-gs-muted space-y-2">
        <p>
          <strong className="text-gs-gold">Важно:</strong> мы не выдаём документы от
          имени SEC, MAS, AFSA или иных регуляторов. Доступны только внутренние
          справки комплаенс (платные по тарифу) и загрузка ваших KYC-документов.
        </p>
        <ul className="list-disc pl-4 space-y-1">
          <li>Удостоверение личности / паспорт</li>
          <li>Подтверждение адреса</li>
          <li>Декларация источника средств (SOF)</li>
          <li>Внутренняя справка комплаенс — 5 000 ₸ (до заказа показывается в тарифе)</li>
        </ul>
      </div>
      <section>
        <p className="text-xs text-gs-muted mb-2">Справочник регуляторов</p>
        <ul className="space-y-2">
          {REGULATORS.map((r) => (
            <li key={r.id} className="gs-card p-3 text-[11px]">
              <strong className="text-gs-gold">{r.name}</strong> — {r.country}
              <p className="text-gs-muted">{r.note}</p>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gs-gold underline"
              >
                Официальный сайт
              </a>
            </li>
          ))}
        </ul>
      </section>
      <form onSubmit={submitInquiry} className="gs-card p-4 space-y-3">
        <p className="text-xs font-semibold text-gs-gold">
          Запрос в комплаенс-отдел (не гос. орган)
        </p>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Тема"
          required
          className="w-full rounded border border-gs-gold/30 bg-gs-bg px-3 py-2 text-sm"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Опишите запрос"
          required
          rows={4}
          className="w-full rounded border border-gs-gold/30 bg-gs-bg px-3 py-2 text-sm"
        />
        <button type="submit" className="gs-btn-gold w-full rounded-lg py-2 text-sm">
          Отправить
        </button>
        {sent && (
          <p className="text-xs text-gs-success">
            Запрос принят. Ответ в течение SLA поддержки.
          </p>
        )}
      </form>
    </div>
  );
}
