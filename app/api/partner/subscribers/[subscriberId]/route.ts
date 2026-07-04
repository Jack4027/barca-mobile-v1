import { NextResponse } from "next/server";
import { generateActivationCode, generateIccid, generateMsisdn } from "@/lib/mock-telecom";
import { partnerPlans } from "@/lib/partner-plans";
import { subscriberStore } from "@/lib/subscriber-store";

interface RouteParams {
  params: Promise<{ subscriberId: string }>;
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

  return NextResponse.json({
    subscriberId,
    status: "active",
    activationCode: generateActivationCode(subscriberId),
    iccid: generateIccid(subscriberId),
    msisdn: generateMsisdn(subscriberId),
    planName: plan.name,
  });
}
