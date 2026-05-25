import { NextResponse } from "next/server";
import { FEE_SCHEDULE } from "@/lib/fees";

export async function GET() {
  return NextResponse.json(FEE_SCHEDULE);
}
