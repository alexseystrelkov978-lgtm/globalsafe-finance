import { NextRequest, NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

/** Admin / ops: обновление статуса заявки (только легитимные статусы). */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const adminKey = req.headers.get("x-admin-key");
  if (adminKey !== process.env.ADMIN_API_KEY && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { status, statusMessage } = body as {
    status?: string;
    statusMessage?: string;
  };

  const allowed = [
    "compliance_review",
    "approved",
    "processing",
    "completed",
    "rejected",
  ];
  if (status && !allowed.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const updated = demoStore.updateWithdrawal(id, {
    status: status as never,
    statusMessage: statusMessage ?? "",
  });

  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  demoStore.addAudit({
    actor: "admin",
    action: "withdrawal.status_updated",
    entityType: "withdrawal",
    entityId: id,
    meta: { status, statusMessage },
  });

  return NextResponse.json({ withdrawal: updated });
}
