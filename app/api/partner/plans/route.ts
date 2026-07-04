import { NextResponse } from "next/server";
import { partnerPlans } from "@/lib/partner-plans";

export async function GET() {
  return NextResponse.json(partnerPlans);
}
