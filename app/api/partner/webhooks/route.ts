import { NextRequest, NextResponse } from "next/server";
import { WebhookEventType } from "@/types/partner";
import { WEBHOOK_EVENT_TYPES } from "@/lib/webhook-events";

const PRIVATE_HOSTNAME_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^10\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^192\.168\./,
  /^169\.254\./,
  /^0\.0\.0\.0$/,
  /^::1$/,
  /^\[::1\]$/,
];

function isPublicHttpsUrl(rawUrl: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }

  if (parsed.protocol !== "https:") {
    return false;
  }

  return !PRIVATE_HOSTNAME_PATTERNS.some((pattern) => pattern.test(parsed.hostname));
}

interface CreateWebhookBody {
  url?: unknown;
  events?: unknown;
}

export async function POST(request: NextRequest) {
  let body: CreateWebhookBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  const { url, events } = body;

  if (typeof url !== "string" || url.trim() === "") {
    return NextResponse.json(
      { error: "url is required and must be a string." },
      { status: 400 },
    );
  }

  if (!isPublicHttpsUrl(url)) {
    return NextResponse.json(
      { error: `url "${url}" must be a public HTTPS URL, not localhost or a private IP range.` },
      { status: 400 },
    );
  }

  if (!Array.isArray(events) || events.length === 0) {
    return NextResponse.json(
      { error: "events is required and must be a non-empty array." },
      { status: 400 },
    );
  }

  const invalidEvents = events.filter(
    (event) => !WEBHOOK_EVENT_TYPES.includes(event as WebhookEventType),
  );
  if (invalidEvents.length > 0) {
    return NextResponse.json(
      {
        error: `Invalid event type(s): ${invalidEvents.join(", ")}. Valid types are: ${WEBHOOK_EVENT_TYPES.join(", ")}.`,
      },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      webhookId: crypto.randomUUID(),
      url,
      events,
      createdAt: new Date().toISOString(),
      signingSecret: crypto.randomUUID(),
    },
    { status: 201 },
  );
}
