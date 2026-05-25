"use client";

import { useEffect, useState } from "react";

type Msg = { id: string; role: string; text: string; createdAt: string };

export default function SupportPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");

  function load() {
    fetch("/api/support")
      .then((r) => r.json())
      .then((d) => setMessages(d.messages ?? []));
  }

  useEffect(() => {
    load();
  }, []);

  async function send() {
    await fetch("/api/support", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    setText("");
    load();
  }

  return (
    <div className="py-4 flex flex-col h-[calc(100dvh-8rem)]">
      <h1 className="text-lg font-semibold text-gs-gold mb-2">Поддержка</h1>
      <p className="text-[10px] text-gs-muted mb-3">
        Операторы отвечают от имени поддержки / комплаенс. Без давления на оплату.
      </p>
      <div className="flex-1 overflow-y-auto space-y-2 mb-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[85%] rounded-lg px-3 py-2 text-xs ${
              m.role === "user"
                ? "ml-auto bg-gs-gold/20 text-gs-text"
                : "bg-gs-panel text-gs-muted"
            }`}
          >
            <span className="text-[9px] uppercase text-gs-gold">{m.role}</span>
            <p>{m.text}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 rounded border border-gs-gold/30 bg-gs-panel px-3 py-2 text-sm"
          placeholder="Сообщение…"
        />
        <button
          type="button"
          onClick={send}
          className="gs-btn-gold rounded-lg px-4 text-sm"
        >
          →
        </button>
      </div>
    </div>
  );
}
