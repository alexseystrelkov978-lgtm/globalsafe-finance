"use client";

import { useState } from "react";

export default function AdminKycPage() {
  const [aml, setAml] = useState(92);

  return (
    <div className="max-w-lg">
      <h1 className="text-xl font-semibold text-amber-400 mb-4">KYC / AML</h1>
      <p className="text-sm text-slate-400 mb-4">
        В production — привязка к Firestore users/{`{id}`}. Здесь демо: только
        отображение шагов и прогресса.
      </p>
      <label className="block text-sm">
        AML progress (%)
        <input
          type="range"
          min={0}
          max={100}
          value={aml}
          onChange={(e) => setAml(Number(e.target.value))}
          className="w-full mt-2"
        />
        <span className="text-amber-300">{aml}%</span>
      </label>
      <p className="mt-4 text-xs text-slate-500">
        Нельзя блокировать вывод скрытым «налогом». Только статусы compliance_review /
        rejected с текстовой причиной.
      </p>
    </div>
  );
}
