import { WebhookEventType } from "@/types/partner";

export const WEBHOOK_EVENT_TYPES: WebhookEventType[] = [
  "provisioning.complete",
  "usage.threshold",
  "billing.processed",
  "number.ported",
  "plan.changed",
  "esim.installed",
  "subscriber.churned",
];
