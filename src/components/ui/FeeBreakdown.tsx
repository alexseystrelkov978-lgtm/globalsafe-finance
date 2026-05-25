export function FeeBreakdown({
  amountKzt,
  platformFeeKzt,
  fixedFeeKzt,
  netAmountKzt,
  breakdown,
}: {
  amountKzt: number;
  platformFeeKzt: number;
  fixedFeeKzt: number;
  netAmountKzt: number;
  breakdown: string;
}) {
  const fmt = (n: number) => new Intl.NumberFormat("ru-KZ").format(n);
  return (
    <div className="gs-card space-y-2 p-4 text-sm">
      <p className="text-xs font-semibold text-gs-gold">Расчёт комиссии (до подтверждения)</p>
      <div className="flex justify-between text-gs-muted">
        <span>Сумма вывода</span>
        <span>{fmt(amountKzt)} ₸</span>
      </div>
      <div className="flex justify-between text-gs-muted">
        <span>Комиссия платформы</span>
        <span>−{fmt(platformFeeKzt)} ₸</span>
      </div>
      <div className="flex justify-between text-gs-muted">
        <span>Фикс. сбор</span>
        <span>−{fmt(fixedFeeKzt)} ₸</span>
      </div>
      <div className="border-t border-gs-gold/20 pt-2 flex justify-between font-semibold text-gs-text">
        <span>К получению</span>
        <span className="text-gs-gold">{fmt(netAmountKzt)} ₸</span>
      </div>
      <p className="text-[10px] text-gs-muted">{breakdown}</p>
    </div>
  );
}
