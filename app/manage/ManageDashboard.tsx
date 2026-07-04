"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ToggleSwitch } from "@/components/ToggleSwitch";
import { PartnerPlan, UsageRecord } from "@/types/partner";

interface Invoice {
  id: string;
  date: string;
  amountEUR: number;
}

function buildBillingHistory(priceEUR: number): Invoice[] {
  return [
    { id: "INV-100234", date: "4 Jun 2026", amountEUR: priceEUR },
    { id: "INV-100198", date: "4 May 2026", amountEUR: priceEUR },
    { id: "INV-100165", date: "4 Apr 2026", amountEUR: priceEUR },
  ];
}

export function ManageDashboard() {
  const searchParams = useSearchParams();
  const subscriberId = searchParams.get("subscriberId");

  const [usage, setUsage] = useState<UsageRecord | null>(null);
  const [plans, setPlans] = useState<PartnerPlan[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [roaming, setRoaming] = useState(false);
  const [usageWarnings, setUsageWarnings] = useState(true);
  const [matchDayReminders, setMatchDayReminders] = useState(true);
  const [billingConfirmations, setBillingConfirmations] = useState(true);

  useEffect(() => {
    if (!subscriberId) {
      setError("Missing subscriber. Please select a plan to get started.");
      return;
    }

    let cancelled = false;

    Promise.all([
      fetch(`/api/partner/usage/${subscriberId}`).then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load usage.");
        }
        return response.json();
      }),
      fetch("/api/partner/plans").then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load plans.");
        }
        return response.json();
      }),
    ])
      .then(([usageData, plansData]: [UsageRecord, PartnerPlan[]]) => {
        if (!cancelled) {
          setUsage(usageData);
          setPlans(plansData);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("We could not load your plan right now. Please try again shortly.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [subscriberId]);

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-center">
        <p className="text-barca-red">{error}</p>
        <Link
          href="/plans"
          className="mt-6 inline-block rounded-full bg-barca-navy px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        >
          View Plans
        </Link>
      </div>
    );
  }

  if (!usage || !plans) {
    return (
      <p className="mx-auto max-w-5xl px-6 py-16 text-center text-neutral-500">
        Loading your plan…
      </p>
    );
  }

  const plan = plans.find((candidate) => candidate.id === usage.planId);
  const usagePercent = Math.min(100, Math.round((usage.dataUsedGB / usage.dataAllowanceGB) * 100));
  const billingHistory = buildBillingHistory(plan?.priceEUR ?? 0);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-extrabold text-barca-navy">My Plan</h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Current plan
              </p>
              <p className="mt-1 text-xl font-bold text-barca-navy">{usage.planName}</p>
            </div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wide capitalize text-green-700">
              {usage.status}
            </span>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-neutral-700">Data usage</span>
              <span className="font-semibold text-barca-navy">{usagePercent}%</span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-barca-red transition-all"
                style={{ width: `${usagePercent}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-neutral-600">
              {usage.dataUsedGB} GB of {usage.dataAllowanceGB} GB used
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Renews in
              </p>
              <p className="mt-1 text-lg font-bold text-neutral-900">
                {usage.daysUntilRenewal} days
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Call minutes used
              </p>
              <p className="mt-1 text-lg font-bold text-neutral-900">
                {usage.callMinutesUsed} min
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between rounded-2xl bg-neutral-50 p-4">
            <div>
              <p className="font-semibold text-neutral-900">Roaming</p>
              <p className="mt-1 text-sm text-neutral-500">You are currently in Spain</p>
            </div>
            <ToggleSwitch checked={roaming} onChange={setRoaming} label="Roaming" />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-full bg-barca-navy px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Top Up Data
            </button>
            <Link
              href="/plans"
              className="rounded-full border border-barca-navy px-5 py-3 text-sm font-semibold text-barca-navy transition hover:bg-barca-navy hover:text-white"
            >
              Change Plan
            </Link>
            <button
              type="button"
              className="rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-100"
            >
              Pause Plan
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Notification preferences
          </p>
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-neutral-700">Usage warnings</span>
              <ToggleSwitch checked={usageWarnings} onChange={setUsageWarnings} label="Usage warnings" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-neutral-700">Match day reminders</span>
              <ToggleSwitch
                checked={matchDayReminders}
                onChange={setMatchDayReminders}
                label="Match day reminders"
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-neutral-700">Billing confirmations</span>
              <ToggleSwitch
                checked={billingConfirmations}
                onChange={setBillingConfirmations}
                label="Billing confirmations"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Billing history
        </p>
        <ul className="mt-4 divide-y divide-neutral-100">
          {billingHistory.map((invoice) => (
            <li key={invoice.id} className="flex items-center justify-between py-3 text-sm">
              <div>
                <p className="font-semibold text-neutral-900">{invoice.id}</p>
                <p className="text-neutral-500">{invoice.date}</p>
              </div>
              <span className="font-semibold text-neutral-900">€{invoice.amountEUR.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>

      {plan && (
        <div className="mt-8 rounded-3xl bg-gradient-to-br from-barca-red to-barca-navy p-8 text-white shadow-md">
          <p className="text-xs font-bold uppercase tracking-wide text-white/80">Match Day Perks</p>
          <p className="mt-2 text-lg font-semibold leading-snug">{plan.matchDayPerk}</p>
        </div>
      )}
    </div>
  );
}
