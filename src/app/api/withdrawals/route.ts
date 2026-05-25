import { NextRequest, NextResponse } from "next/server";
import { calculateFee, type FeeItem } from "@/lib/fees";
import { demoStore } from "@/lib/demo-store";
import type { WithdrawalRequest } from "@/lib/types";

const METHOD_FEE: Record<string, string> = {
  kaspi: "withdrawal_domestic",
  halyk: "withdrawal_domestic",
  visa: "withdrawal_international",
  swift: "withdrawal_international",
  crypto: "withdrawal_crypto",
};

export async function GET() {
  return NextResponse.json({ withdrawals: demoStore.getWithdrawals() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { amountKzt, method, destination, feeAcknowledged } = body as {
    amountKzt: number;
    method: string;
    destination: string;
    feeAcknowledged: boolean;
  };

  if (!amountKzt || amountKzt < 1000) {
    return NextResponse.json({ error: "Минимальная сумма 1 000 ₸" }, { status: 400 });
  }
  if (!feeAcknowledged) {
    return NextResponse.json(
      {
        error: "Подтвердите ознакомление с комиссией (feeAcknowledged: true)",
      },
      { status: 400 }
    );
  }

  const feeId = (METHOD_FEE[method] ?? "withdrawal_domestic") as FeeItem["id"];
  const fee = calculateFee(feeId, amountKzt);
  const user = demoStore.getUser();
  if (amountKzt > user.balanceKzt) {
    return NextResponse.json({ error: "Недостаточно средств" }, { status: 400 });
  }

  const withdrawal: WithdrawalRequest = {
    id: `wd-${Date.now()}`,
    userId: user.id,
    amountKzt,
    method: method as WithdrawalRequest["method"],
    destination,
    feeId,
    platformFeeKzt: fee.platformFee,
    fixedFeeKzt: fee.fixed,
    totalFeeKzt: fee.total,
    netAmountKzt: amountKzt - fee.total,
    status: "submitted",
    statusMessage:
      "Заявка принята. Статус: проверка комплаенс (стандартный SLA до 2 раб. дней).",
    feeAcknowledged: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  demoStore.addWithdrawal(withdrawal);
  demoStore.addAudit({
    actor: user.id,
    action: "withdrawal.submitted",
    entityType: "withdrawal",
    entityId: withdrawal.id,
    meta: { amountKzt, totalFee: fee.total },
  });

  return NextResponse.json({ withdrawal, fee });
}
