export function BalanceGauge({
  balanceKzt,
  monthlyGrowthPct,
  amlProgress,
  portfolioSyncPct,
}: {
  balanceKzt: number;
  monthlyGrowthPct: number;
  amlProgress: number;
  portfolioSyncPct: number;
}) {
  const formatted = new Intl.NumberFormat("ru-KZ").format(balanceKzt);

  return (
    <section className="my-6 flex flex-col items-center">
      <div className="relative">
        <div className="gs-glow-ring h-52 w-52">
          <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gs-bg px-4 text-center shadow-[inset_0_0_40px_rgba(212,175,55,0.08)]">
            <p className="text-[10px] uppercase tracking-wide text-gs-muted">
              Total Assets Balance
            </p>
            <p className="mt-1 text-2xl font-bold text-gs-gold">{formatted} ₸</p>
            <p className="mt-1 text-xs text-gs-success">
              +{monthlyGrowthPct}% this month
            </p>
          </div>
        </div>
        <p className="absolute -right-2 top-8 max-w-[90px] text-right text-[9px] text-gs-gold">
          AML VERIFICATION PROGRESS: {amlProgress}%
        </p>
      </div>
      <p className="mt-4 text-center text-[11px] text-gs-muted">
        PORTFOLIO SYNC: {portfolioSyncPct}% (KZT, USD, CRYPTO, EQUITIES)
      </p>
    </section>
  );
}
