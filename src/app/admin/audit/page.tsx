"use client";

import { useEffect, useState } from "react";

type Entry = {
  id: string;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: string;
};

export default function AdminAuditPage() {
  const [audit, setAudit] = useState<Entry[]>([]);

  useEffect(() => {
    fetch("/api/admin/audit", {
      headers: { "x-admin-key": process.env.NEXT_PUBLIC_ADMIN_API_KEY ?? "dev" },
    })
      .then((r) => r.json())
      .then((d) => setAudit(d.audit ?? []));
  }, []);

  return (
    <div>
      <h1 className="text-xl font-semibold text-amber-400 mb-4">Журнал аудита</h1>
      <ul className="space-y-2 text-sm font-mono">
        {audit.map((e) => (
          <li key={e.id} className="border-b border-slate-800 py-2 text-slate-300">
            {e.createdAt} · {e.actor} · {e.action} · {e.entityType}/{e.entityId}
          </li>
        ))}
        {audit.length === 0 && (
          <li className="text-slate-500">Пока пусто — выполните операцию в клиенте</li>
        )}
      </ul>
    </div>
  );
}
