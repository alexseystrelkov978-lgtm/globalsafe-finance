"use client";

import { useEffect, useState } from "react";

type W = {
  id: string;
  amountKzt: number;
  status: string;
  statusMessage: string;
  totalFeeKzt: number;
};

export default function AdminWithdrawalsPage() {
  const [list, setList] = useState<W[]>([]);

  function load() {
    fetch("/api/withdrawals")
      .then((r) => r.json())
      .then((d) => setList(d.withdrawals ?? []));
  }

  useEffect(() => {
    load();
  }, []);

  async function setStatus(id: string, status: string, statusMessage: string) {
    await fetch(`/api/withdrawals/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": process.env.NEXT_PUBLIC_ADMIN_API_KEY ?? "dev",
      },
      body: JSON.stringify({ status, statusMessage }),
    });
    load();
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-amber-400 mb-4">Выводы</h1>
      {list.length === 0 ? (
        <p className="text-slate-400 text-sm">Нет заявок</p>
      ) : (
        <ul className="space-y-4">
          {list.map((w) => (
            <li
              key={w.id}
              className="rounded-lg border border-slate-700 bg-slate-900 p-4 text-sm"
            >
              <p>
                <strong>{w.amountKzt.toLocaleString()} ₸</strong> · комиссия{" "}
                {w.totalFeeKzt} ₸
              </p>
              <p className="text-slate-400">
                {w.status}: {w.statusMessage}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded bg-emerald-800 px-3 py-1 text-xs"
                  onClick={() =>
                    setStatus(
                      w.id,
                      "approved",
                      "Комплаенс одобрил. Передача в банк-корреспондент."
                    )
                  }
                >
                  Одобрить
                </button>
                <button
                  type="button"
                  className="rounded bg-blue-800 px-3 py-1 text-xs"
                  onClick={() =>
                    setStatus(w.id, "processing", "Исполнение в банке.")
                  }
                >
                  В обработке
                </button>
                <button
                  type="button"
                  className="rounded bg-slate-700 px-3 py-1 text-xs"
                  onClick={() =>
                    setStatus(w.id, "completed", "Средства отправлены.")
                  }
                >
                  Завершить
                </button>
                <button
                  type="button"
                  className="rounded bg-red-900 px-3 py-1 text-xs"
                  onClick={() =>
                    setStatus(
                      w.id,
                      "rejected",
                      "Отклонено: укажите причину клиенту в чате."
                    )
                  }
                >
                  Отклонить
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
