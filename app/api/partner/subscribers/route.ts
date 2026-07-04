import { NextRequest, NextResponse } from "next/server";
import { partnerPlans } from "@/lib/partner-plans";
import { subscriberStore } from "@/lib/subscriber-store";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface CreateSubscriberBody {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  planId?: unknown;
  idempotencyKey?: unknown;
}

export async function POST(request: NextRequest) {
  let body: CreateSubscriberBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const { firstName, lastName, email, planId, idempotencyKey } = body;

  const missingFields = [
    ["firstName", firstName],
    ["lastName", lastName],
    ["email", email],
    ["planId", planId],
    ["idempotencyKey", idempotencyKey],
  ].filter(([, value]) => typeof value !== "string" || value.trim() === "");

  if (missingFields.length > 0) {
    return NextResponse.json(
      {
        error: `Missing or invalid required field(s): ${missingFields
          .map(([name]) => name)
          .join(", ")}.`,
      },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email as string)) {
    return NextResponse.json(
      { error: `"${email}" is not a valid email address.` },
      { status: 400 },
    );
  }

  const plan = partnerPlans.find((candidate) => candidate.id === planId);
  if (!plan) {
    return NextResponse.json(
      { error: `planId "${planId}" does not match any plan in the catalogue.` },
      { status: 400 },
    );
  }

  const subscriberId = crypto.randomUUID();
  const timestamp = new Date().toISOString();

  subscriberStore.set(subscriberId, {
    subscriberId,
    firstName: firstName as string,
    lastName: lastName as string,
    email: email as string,
    planId: plan.id,
    status: "provisioning",
    timestamp,
  });

  return NextResponse.json(
    {
      subscriberId,
      status: "provisioning",
      timestamp,
    },
    { status: 201 },
  );
}
