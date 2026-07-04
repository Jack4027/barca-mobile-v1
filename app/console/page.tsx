import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { StatTile } from "@/components/StatTile";
import { WEBHOOK_EVENT_TYPES } from "@/lib/webhook-events";

const MONTHLY_NEW_SUBSCRIBERS = [
  { month: "Feb", value: 250 },
  { month: "Mar", value: 215 },
  { month: "Apr", value: 185 },
  { month: "May", value: 217 },
  { month: "Jun", value: 240 },
  { month: "Jul", value: 440 },
];

const CHART_MAX_HEIGHT_PX = 160;
const maxMonthlyValue = Math.max(...MONTHLY_NEW_SUBSCRIBERS.map((entry) => entry.value));

const PLAN_DISTRIBUTION = [
  { name: "Barça Essential", percent: 29.7, colorClass: "bg-barca-navy" },
  { name: "Barça Connected", percent: 42.2, colorClass: "bg-barca-red" },
  { name: "Barça Premium", percent: 28.1, colorClass: "bg-barca-navy-dark" },
];

export default function ConsolePage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <SiteHeader />

      <div className="bg-barca-navy-dark px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-extrabold sm:text-3xl">Barça Mobile — Partner Console</h1>
          <p className="mt-2 text-sm text-white/60">Powered by Telgea</p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Subscriber Overview
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <StatTile label="Total Subscribers" value="2,847" />
            <StatTile label="Churn Rate" value="2.0%" />
            <StatTile label="Monthly Revenue Share" value="€34,124" />
            <StatTile label="Month on Month Growth" value="+18.3%" accent="positive" />
            <StatTile label="ARPU" value="€12.18" />
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Monthly New Subscribers
          </h2>

          <div
            className="mt-8 flex items-end gap-6"
            style={{ height: `${CHART_MAX_HEIGHT_PX}px` }}
          >
            {MONTHLY_NEW_SUBSCRIBERS.map((entry) => {
              const heightPx = Math.round((entry.value / maxMonthlyValue) * CHART_MAX_HEIGHT_PX);

              return (
                <div key={entry.month} className="flex flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-xs font-semibold text-barca-navy">+{entry.value}</span>
                  <div
                    className="w-full rounded-t-lg bg-barca-red"
                    style={{ height: `${heightPx}px` }}
                  />
                  <span className="text-xs text-neutral-500">{entry.month}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Plan Distribution
          </h2>

          <div className="mt-6 flex h-4 w-full overflow-hidden rounded-full">
            {PLAN_DISTRIBUTION.map((plan) => (
              <div
                key={plan.name}
                className={plan.colorClass}
                style={{ width: `${plan.percent}%` }}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-6">
            {PLAN_DISTRIBUTION.map((plan) => (
              <div key={plan.name} className="flex items-center gap-2 text-sm">
                <span className={`h-3 w-3 rounded-full ${plan.colorClass}`} />
                <span className="text-neutral-700">{plan.name}</span>
                <span className="font-semibold text-neutral-900">{plan.percent}%</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Webhook Health
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-green-700">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Connected
            </span>
          </div>

          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <StatTile label="Delivery Success Rate" value="99.6%" accent="positive" />
            <StatTile label="Retry Rate" value="0.4%" />
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Registered webhook URL
            </p>
            <p className="mt-2 break-all rounded-xl bg-neutral-100 p-4 font-mono text-sm text-neutral-800">
              https://api.fcbarcelona.com/telgea/webhooks
            </p>
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Subscribed events
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {WEBHOOK_EVENT_TYPES.map((eventType) => (
                <span
                  key={eventType}
                  className="rounded-full bg-neutral-100 px-3 py-1 font-mono text-xs text-neutral-700"
                >
                  {eventType}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/console/webhooks"
            className="mt-8 inline-block text-sm font-semibold text-barca-navy underline underline-offset-4 transition hover:brightness-110"
          >
            View Error Log
          </Link>
        </section>
      </div>
    </main>
  );
}
