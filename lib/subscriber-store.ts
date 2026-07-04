import { SubscriberStatus } from "@/types/partner";

export interface StoredSubscriber {
  subscriberId: string;
  firstName: string;
  lastName: string;
  email: string;
  planId: string;
  status: SubscriberStatus;
  timestamp: string;
}

/**
 * Process-scoped in-memory store, populated at subscriber creation time.
 * This would not survive a Vercel serverless cold start, which is acceptable
 * for a single demo session. In production subscriber records are persisted
 * to Cloud SQL at creation time.
 */
export const subscriberStore = new Map<string, StoredSubscriber>();
