"use client";

import { useEffect, useState } from "react";

type Msg = { id: string; role: string; text: string };

export default function AdminSupportPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [reply, setReply] = useState("");

  function load() {
    fetch("/api/support")
      .then((r) => r.json())
      .then((d) => setMessages(d.messages ?? []));
  }

  useEffect(() => {
    load();
  }, []);

  async function sendAsSupport() {
    // Demo: append via direct store would need API - use support POST with admin extension
    await fetch("/api/admin/support-reply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": process.env.NEXT_PUBLIC_ADMIN_API_KEY ?? "dev",
      },
      body: JSON.stringify({ text: reply, role: "support" }),
    });
    setReply("");
    load();
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-amber-400 mb-4">Чат поддержки</h1>
      <div className="rounded-lg border border-slate-700 bg-slate-900 p-4 max-h-96 overflow-y-auto space-y-2 mb-4">
        {messages.map((m) => (
          <p key={m.id} className="text-sm">
            <span className="text-amber-500 uppercase text-xs">{m.role}</span>:{" "}
            {m.text}
          </p>
        ))}
      </div>
      <textarea
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        className="w-full rounded border border-slate-600 bg-slate-800 p-3 text-sm"
        rows={3}
        placeholder="Ответ поддержки…"
      />
      <button
        type="button"
        onClick={sendAsSupport}
        className="mt-2 rounded bg-amber-700 px-4 py-2 text-sm"
      >
        Отправить как support
      </button>
    </div>
  );
}
