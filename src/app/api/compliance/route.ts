import { NextRequest, NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function POST(req: NextRequest) {
  const { topic, message, regulatorInfo } = await req.json();
  const user = demoStore.getUser();
  const inquiry = demoStore.addInquiry({
    id: `inq-${Date.now()}`,
    userId: user.id,
    topic: topic ?? "general",
    regulatorInfo: regulatorInfo ?? "",
    message: message ?? "",
    status: "open",
    createdAt: new Date().toISOString(),
  });
  demoStore.addAudit({
    actor: user.id,
    action: "compliance.inquiry_created",
    entityType: "inquiry",
    entityId: inquiry.id,
    meta: { topic },
  });
  return NextResponse.json({ inquiry });
}
