import { NextRequest, NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function GET(req: NextRequest) {
  const adminKey = req.headers.get("x-admin-key");
  if (adminKey !== process.env.ADMIN_API_KEY && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ audit: demoStore.getAudit() });
}
