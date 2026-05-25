"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { FeeBreakdown } from "@/components/ui/FeeBreakdown";
import { FEE_SCHEDULE, calculateFee } from "@/lib/fees";

function PaymentsContent() {
  const searchParams = useSearchParams();
  const action = searchParams.get("action") ?? "withdraw";
  const [amount, setAmount] = useState(100000);
  const [method, setMethod] = useState("kaspi");
  const [destination, setDestination] = useState("");
  const [feeAck, setFeeAck] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const feeId =
    method === "crypto"
      ? "withdrawal_crypto"
      : method === "visa" || method === "swift"
        ? "withdrawal_international"
        : "withdrawal_domestic";
  const fee = calculateFee(feeId, amount);

  async function submitWithdrawal() {
    const res = await fetch("/api/withdrawals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amountKzt: amount,
        method,
        destination,
        feeAcknowledged: feeAck,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setResult(data.error ?? "Ошибка");
      return;
    }
    setResult(data.withdrawal.statusMessage);
  }

  return (
    <div className="py-4 space-y-4">
      <h1 className="text-lg font-semibold text-gs-gold">
        {action === "deposit" ? "Пополнение" : "Вывод средств"}
      </h1>
      <p className="text-xs text-gs-muted">
        Все комиссии рассчитываются до подтверждения. Скрытых списаний нет.
      </p>

      {action === "deposit" ? (
        <div className="gs-card p-4 text-sm text-gs-muted">
          Пополнение подключается через лицензированного PSP (Stripe / локальный
          эквайер). Комиссия:{" "}
          {FEE_SCHEDULE.items.find((f) => f.id === "deposit_card")?.description}
        </div>
      ) : (
        <>
          <label className="block text-xs text-gs-muted">
            Сумма (₸)
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-1 w-full rounded border border-gs-gold/30 bg-gs-panel px-3 py-2 text-gs-text"
            />
          </label>
          <label className="block text-xs text-gs-muted">
            Способ
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="mt-1 w-full rounded border border-gs-gold/30 bg-gs-panel px-3 py-2 text-gs-text"
            >
              <option value="kaspi">Kaspi</option>
              <option value="halyk">Halyk</option>
              <option value="visa">Visa International</option>
              <option value="swift">SWIFT</option>
              <option value="crypto">Crypto on-chain</option>
            </select>
          </label>
          <label className="block text-xs text-gs-muted">
            Реквизиты / адрес
            <input
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="+7… / IBAN / wallet"
              className="mt-1 w-full rounded border border-gs-gold/30 bg-gs-panel px-3 py-2 text-gs-text"
            />
          </label>
          <FeeBreakdown
            amountKzt={amount}
            platformFeeKzt={fee.platformFee}
            fixedFeeKzt={fee.fixed}
            netAmountKzt={amount - fee.total}
            breakdown={fee.breakdown}
          />
          <label className="flex items-start gap-2 text-xs text-gs-text">
            <input
              type="checkbox"
              checked={feeAck}
              onChange={(e) => setFeeAck(e.target.checked)}
              className="mt-1"
            />
            Я ознакомлен(а) с тарифом и подтверждаю сумму комиссии до отправки заявки.
          </label>
          <button
            type="button"
            onClick={submitWithdrawal}
            disabled={!feeAck || !destination}
            className="gs-btn-gold w-full rounded-xl py-3 text-sm font-medium disabled:opacity-40"
          >
            Отправить заявку на вывод
          </button>
          {result && <p className="text-xs text-gs-success">{result}</p>}
        </>
      )}
      <WithdrawalsList />
    </div>
  );
}

function WithdrawalsList() {
  const [list, setList] = useState<
    { id: string; amountKzt: number; status: string; statusMessage: string }[]
  >([]);

  useEffect(() => {
    fetch("/api/withdrawals")
      .then((r) => r.json())
      .then((d) => setList(d.withdrawals ?? []));
  }, []);

  if (!list.length) return null;

  return (
    <div className="gs-card p-4">
      <p className="text-xs font-semibold text-gs-gold">История заявок</p>
      <ul className="mt-2 space-y-2">
        {list.map((w) => (
          <li key={w.id} className="text-[11px] border-b border-gs-gold/10 pb-2">
            <span className="text-gs-text">{w.amountKzt.toLocaleString()} ₸</span>
            <span className="ml-2 text-gs-muted">{w.status}</span>
            <p className="text-gs-muted">{w.statusMessage}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PaymentsPage() {
  return (
    <Suspense fallback={<p className="p-4 text-gs-muted">Загрузка…</p>}>
      <PaymentsContent />
    </Suspense>
  );
}
