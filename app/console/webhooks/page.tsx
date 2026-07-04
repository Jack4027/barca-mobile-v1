import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { WEBHOOK_EVENT_TYPES } from "@/lib/webhook-events";

type DeliveryStatus = "delivered" | "failed" | "retried";

interface WebhookDelivery {
  eventType: string;
  subscriberId: string;
  timestamp: string;
  status: DeliveryStatus;
  httpCode: number;
  failureReason?: string;
}

const WEBHOOK_DELIVERIES: WebhookDelivery[] = [
  {
    eventType: "provisioning.complete",
    subscriberId: "8f3e1c2a-4b6d-4e21-9a3f-1c2d3e4f5a6b",
    timestamp: "2026-07-04 09:12 UTC",
    status: "delivered",
    httpCode: 200,
  },
  {
    eventType: "usage.threshold",
    subscriberId: "3b7d9e01-2c4a-4f88-b1e5-6a7b8c9d0e1f",
    timestamp: "2026-07-04 07:45 UTC",
    status: "delivered",
    httpCode: 200,
  },
  {
    eventType: "billing.processed",
    subscriberId: "a1c4f890-5d3e-4b7a-9c2f-8e1d2c3b4a59",
    timestamp: "2026-07-03 22:03 UTC",
    status: "failed",
    httpCode: 500,
    failureReason: "Endpoint returned an internal server error",
  },
  {
    eventType: "number.ported",
    subscriberId: "6e2b8d77-1f4c-4a9e-8b3d-2c1a0f9e8d7c",
    timestamp: "2026-07-03 18:30 UTC",
    status: "delivered",
    httpCode: 200,
  },
  {
    eventType: "plan.changed",
    subscriberId: "d94a2f11-7b8c-4d5e-a1f2-3b4c5d6e7f80",
    timestamp: "2026-07-03 14:12 UTC",
    status: "retried",
    httpCode: 408,
    failureReason: "Request timed out, retry scheduled",
  },
  {
    eventType: "esim.installed",
    subscriberId: "5c8e0b44-3a2d-4f19-9e8c-7d6b5a4f3e2d",
    timestamp: "2026-07-03 11:05 UTC",
    status: "delivered",
    httpCode: 200,
  },
  {
    eventType: "subscriber.churned",
    subscriberId: "27f6a9c3-8d1e-4b2a-9f3c-4e5d6c7b8a91",
    timestamp: "2026-07-02 20:47 UTC",
    status: "failed",
    httpCode: 500,
    failureReason: "Endpoint returned an internal server error",
  },
  {
    eventType: "usage.threshold",
    subscriberId: "b3d1e802-6f5a-4c3b-8d2e-1f0a9b8c7d6e",
    timestamp: "2026-07-02 16:22 UTC",
    status: "retried",
    httpCode: 408,
    failureReason: "Request timed out, retry scheduled",
  },
];

const STATUS_STYLES: Record<DeliveryStatus, string> = {
  delivered: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-barca-red",
  retried: "bg-amber-100 text-amber-700",
};

export default function WebhookErrorLogPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <SiteHeader />

      <div className="mx-auto max-w-6xl px-6 py-12">
        <Link
          href="/console"
          className="text-sm font-semibold text-barca-navy underline underline-offset-4"
        >
          ← Back to Console
        </Link>

        <h1 className="mt-4 text-2xl font-extrabold text-barca-navy sm:text-3xl">
          Webhook Error Log
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Delivery attempts for webhooks registered against Barcelona&apos;s endpoint.
        </p>

        <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap gap-4">
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Event type
              </span>
              <select className="rounded-xl border border-neutral-300 px-4 py-2 text-sm text-neutral-700 focus:border-barca-navy focus:outline-none">
                <option>All events</option>
                {WEBHOOK_EVENT_TYPES.map((eventType) => (
                  <option key={eventType}>{eventType}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Date range
              </span>
              <select className="rounded-xl border border-neutral-300 px-4 py-2 text-sm text-neutral-700 focus:border-barca-navy focus:outline-none">
                <option>Last 24 hours</option>
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Custom range</option>
              </select>
            </label>
          </div>
        </section>

        <section className="mt-8 overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="border-b border-neutral-200 text-xs uppercase tracking-wide text-neutral-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Event type</th>
                <th className="px-6 py-4 font-semibold">Subscriber ID</th>
                <th className="px-6 py-4 font-semibold">Timestamp</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">HTTP code</th>
                <th className="px-6 py-4 font-semibold">Failure reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {WEBHOOK_DELIVERIES.map((delivery, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 font-mono text-xs text-neutral-800">{delivery.eventType}</td>
                  <td className="px-6 py-4 font-mono text-xs text-neutral-600">{delivery.subscriberId}</td>
                  <td className="px-6 py-4 text-neutral-600">{delivery.timestamp}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${STATUS_STYLES[delivery.status]}`}
                    >
                      {delivery.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-neutral-900">{delivery.httpCode}</td>
                  <td className="px-6 py-4 text-neutral-600">{delivery.failureReason ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <p className="mt-3 text-xs text-neutral-500">
          The HTTP response code column makes clear which side owns the failure: 500 means
          Barcelona&apos;s endpoint received the request but failed processing it, 408 means their
          server timed out.
        </p>

        <section className="mt-12 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            API Credentials
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                API key
              </p>
              <p className="mt-1 rounded-xl bg-neutral-100 p-3 font-mono text-sm text-neutral-800">
                telgea_live_••••••••••••2847
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Tenant ID
              </p>
              <p className="mt-1 rounded-xl bg-neutral-100 p-3 font-mono text-sm text-neutral-800">
                tenant_fcbarcelona_001
              </p>
            </div>
          </div>

          <button
            type="button"
            className="mt-6 rounded-full bg-barca-navy px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Rotate Key
          </button>

          <p className="mt-6 text-sm text-neutral-600">
            These credentials authenticate all server-to-server calls to the Telgea Partner API.
          </p>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <span className="font-semibold">Warning: </span>
            Never expose these credentials in client side code or public repositories. All calls
            must be made server to server.
          </div>
        </section>

        <p className="mt-12 text-xs text-neutral-500">
          Subscriber analytics are aggregated and anonymised. Individual fan PII is accessible
          only through authenticated support workflows in compliance with GDPR.
        </p>
      </div>
    </main>
  );
}
