import { NextResponse } from "next/server";
import { partnerPlans } from "@/lib/partner-plans";
import { subscriberStore } from "@/lib/subscriber-store";

interface RouteParams {
  params: Promise<{ subscriberId: string }>;
}

function seededFraction(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return (hash % 1000) / 1000;
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { subscriberId } = await params;

  const record = subscriberStore.get(subscriberId);
  if (!record) {
    return NextResponse.json(
      { error: `No subscriber found for subscriberId "${subscriberId}".` },
      { status: 404 },
    );
  }

  // planId was already validated against the catalogue at creation time.
  const plan = partnerPlans.find((candidate) => candidate.id === record.planId)!;

  const dataAllowanceGB = plan.dataGB;
  const dataUsedGB = Math.round(dataAllowanceGB * seededFraction(`${subscriberId}-usage`) * 100) / 100;
  const daysUntilRenewal = 1 + Math.floor(seededFraction(`${subscriberId}-renewal`) * 30);
  const callMinutesUsed = Math.floor(seededFraction(`${subscriberId}-minutes`) * 500);

  return NextResponse.json({
    subscriberId,
    planId: plan.id,
    planName: plan.name,
    status: "active",
    dataUsedGB,
    dataAllowanceGB,
    daysUntilRenewal,
    callMinutesUsed,
  });
}
