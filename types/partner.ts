export interface PartnerPlan {
  id: string;
  name: string;
  description: string;
  priceEUR: number;
  dataGB: number;
  calls: string;
  texts: string;
  roaming: boolean;
  matchDayPerk: string;
  recommended: boolean;
}

export type SubscriberStatus = "provisioning" | "active" | "suspended" | "churned";

export interface Subscriber {
  subscriberId: string;
  firstName: string;
  lastName: string;
  email: string;
  planId: string;
  status: SubscriberStatus;
  timestamp: string;
}

export interface UsageRecord {
  subscriberId: string;
  planId: string;
  planName: string;
  status: SubscriberStatus;
  dataUsedGB: number;
  dataAllowanceGB: number;
  daysUntilRenewal: number;
  callMinutesUsed: number;
}

export type WebhookEventType =
  | "provisioning.complete"
  | "usage.threshold"
  | "billing.processed"
  | "number.ported"
  | "plan.changed"
  | "esim.installed"
  | "subscriber.churned";

export interface WebhookSubscription {
  webhookId: string;
  url: string;
  events: WebhookEventType[];
  createdAt: string;
  signingSecret: string;
}

export interface WebhookEvent {
  eventId: string;
  type: WebhookEventType;
  subscriberId: string;
  occurredAt: string;
  payload: Record<string, unknown>;
}
