import { NextRequest, NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function POST(req: NextRequest) {
  const adminKey = req.headers.get("x-admin-key");
  if (adminKey !== process.env.ADMIN_API_KEY && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { text, role } = await req.json();
  const user = demoStore.getUser();
  const msg = demoStore.addMessage({
    id: `msg-${Date.now()}`,
    userId: user.id,
    role: role === "compliance" ? "compliance" : "support",
    text: text?.trim() ?? "",
    createdAt: new Date().toISOString(),
  });
  demoStore.addAudit({
    actor: "admin",
    action: "support.reply",
    entityType: "message",
    entityId: msg.id,
    meta: { role },
  });
  return NextResponse.json({ message: msg });
}
