import { BalanceGauge } from "@/components/dashboard/BalanceGauge";
import { ActionGrid } from "@/components/dashboard/ActionGrid";
import { IntegrationsPanel } from "@/components/dashboard/IntegrationsPanel";
import { demoStore } from "@/lib/demo-store";
import Link from "next/link";

export default function DashboardPage() {
  const user = demoStore.getUser();

  return (
    <>
      <BalanceGauge
        balanceKzt={user.balanceKzt}
        monthlyGrowthPct={user.monthlyGrowthPct}
        amlProgress={user.amlProgress}
        portfolioSyncPct={user.portfolioSyncPct}
      />
      <ActionGrid />
      <div className="mt-4 text-center">
        <Link href="/cases" className="text-xs text-gs-gold underline">
          Активные эскроу-кейсы →
        </Link>
      </div>
      <IntegrationsPanel />
      <footer className="mt-6 space-y-1 pb-4 text-center text-[9px] text-gs-muted">
        <p>
          <Link href="/legal/terms" className="underline">
            Оферта
          </Link>
          {" · "}
          <Link href="/legal/privacy" className="underline">
            Конфиденциальность
          </Link>
          {" · "}
          <Link href="/legal/fees" className="underline">
            Тариф
          </Link>
        </p>
        <p>Демо-режим. Не является банковской лицензией.</p>
      </footer>
    </>
  );
}
