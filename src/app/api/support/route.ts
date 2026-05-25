import { NextRequest, NextResponse } from "next/server";
import { demoStore } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json({ messages: demoStore.getMessages() });
}

export async function POST(req: NextRequest) {
  const { text } = await req.json();
  if (!text?.trim()) {
    return NextResponse.json({ error: "Пустое сообщение" }, { status: 400 });
  }
  const user = demoStore.getUser();
  const msg = demoStore.addMessage({
    id: `msg-${Date.now()}`,
    userId: user.id,
    role: "user",
    text: text.trim(),
    createdAt: new Date().toISOString(),
  });
  return NextResponse.json({ message: msg });
}
