/**
 * Публичный тариф — все суммы видны до подтверждения операции.
 * Изменения публикуются в /legal/fees и в Firestore collection `feeSchedule`.
 */
export const FEE_SCHEDULE_VERSION = "2026-05-22";

export const FEE_SCHEDULE = {
  version: FEE_SCHEDULE_VERSION,
  currency: "KZT",
  lastUpdated: "2026-05-22",
  items: [
    {
      id: "escrow_open",
      name: "Открытие эскроу-счёта",
      rate: 0,
      fixedKzt: 0,
      description: "Бесплатно при прохождении KYC.",
    },
    {
      id: "withdrawal_domestic",
      name: "Вывод на карту KZ (Kaspi / Halyk)",
      rate: 0.015,
      fixedKzt: 500,
      description: "1,5% + 500 ₸. Комиссия банка-корреспондента — отдельной строкой.",
    },
    {
      id: "withdrawal_international",
      name: "Международный SWIFT / Visa",
      rate: 0.025,
      fixedKzt: 2500,
      description: "2,5% + 2 500 ₸ + курс конвертации по NBK на момент исполнения.",
    },
    {
      id: "withdrawal_crypto",
      name: "Вывод в крипто (on-chain)",
      rate: 0.01,
      fixedKzt: 0,
      description: "1% платформы + сеть (gas) — указывается до отправки.",
    },
    {
      id: "deposit_card",
      name: "Пополнение картой",
      rate: 0.02,
      fixedKzt: 0,
      description: "2% — эквайринг лицензированного PSP.",
    },
    {
      id: "aml_enhanced",
      name: "Расширенная AML-проверка (по запросу)",
      rate: 0,
      fixedKzt: 15000,
      description: "Фикс 15 000 ₸. Только с согласия клиента в приложении.",
    },
    {
      id: "legal_consult",
      name: "Консультация юриста (30 мин)",
      rate: 0,
      fixedKzt: 25000,
      description: "25 000 ₸. Счёт выставляется до начала сессии.",
    },
    {
      id: "compliance_certificate",
      name: "Справка комплаенс (внутренняя)",
      rate: 0,
      fixedKzt: 5000,
      description:
        "Не является документом регулятора. Официальные запросы — через гос. каналы.",
    },
  ],
} as const;

export type FeeItem = (typeof FEE_SCHEDULE.items)[number];

export function calculateFee(
  feeId: FeeItem["id"],
  amountKzt: number
): { platformFee: number; fixed: number; total: number; breakdown: string } {
  const item = FEE_SCHEDULE.items.find((f) => f.id === feeId);
  if (!item) throw new Error(`Unknown fee: ${feeId}`);
  const platformFee = Math.round(amountKzt * item.rate);
  const fixed = item.fixedKzt;
  const total = platformFee + fixed;
  return {
    platformFee,
    fixed,
    total,
    breakdown: `${item.name}: ${(item.rate * 100).toFixed(2)}% + ${fixed} ₸`,
  };
}
