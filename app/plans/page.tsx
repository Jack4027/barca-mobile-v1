"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { PartnerPlan } from "@/types/partner";

export default function PlansPage() {
  const [plans, setPlans] = useState<PartnerPlan[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/partner/plans")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load plans.");
        }
        return response.json();
      })
      .then((data: PartnerPlan[]) => {
        if (!cancelled) {
          setPlans(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("We could not load the plans right now. Please try again shortly.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="min-h-screen bg-neutral-50">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-barca-red">
            Membership plans
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-barca-navy sm:text-4xl">
            Choose your Barça Mobile plan
          </h1>
          <p className="mt-4 text-neutral-600">
            Every plan keeps you connected to the club, wherever you go.
          </p>
        </div>

        {error && <p className="mt-10 text-center text-barca-red">{error}</p>}

        {!plans && !error && (
          <p className="mt-16 text-center text-neutral-500">Loading plans…</p>
        )}

        {plans && (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {plans.map((plan) => {
              const isPremium = plan.id === "barca-premium";

              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-3xl border bg-white p-8 shadow-sm transition ${
                    plan.recommended
                      ? "border-barca-red shadow-lg ring-2 ring-barca-red/30 md:-translate-y-2"
                      : "border-neutral-200"
                  }`}
                >
                  {plan.recommended && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-barca-red px-4 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
                      Most Popular
                    </span>
                  )}

                  <h2 className="text-xl font-bold text-barca-navy">{plan.name}</h2>
                  <p className="mt-2 text-sm text-neutral-600">{plan.description}</p>

                  <p className="mt-6 text-4xl font-extrabold text-neutral-900">
                    €{plan.priceEUR}
                    <span className="text-base font-medium text-neutral-500">/mo</span>
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-neutral-700">
                    <li className="flex justify-between">
                      <span>Data</span>
                      <span className="font-semibold">{plan.dataGB} GB</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Calls</span>
                      <span className="font-semibold">{plan.calls}</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Texts</span>
                      <span className="font-semibold">{plan.texts}</span>
                    </li>
                    <li className="flex justify-between">
                      <span>Roaming</span>
                      <span className="font-semibold">
                        {plan.roaming ? "Included" : "Not included"}
                      </span>
                    </li>
                  </ul>

                  {isPremium ? (
                    <div className="mt-6 rounded-2xl bg-gradient-to-br from-barca-red to-barca-navy p-4 text-white shadow-md">
                      <p className="text-xs font-bold uppercase tracking-wide text-white/80">
                        Match Day Perk
                      </p>
                      <p className="mt-1 text-base font-semibold leading-snug">
                        {plan.matchDayPerk}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-6 rounded-xl bg-neutral-100 p-3 text-sm text-neutral-700">
                      <span className="font-semibold text-barca-navy">Match day perk: </span>
                      {plan.matchDayPerk}
                    </p>
                  )}

                  <Link
                    href={`/checkout?planId=${plan.id}`}
                    className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:brightness-110 ${
                      plan.recommended
                        ? "bg-barca-red text-white"
                        : "bg-barca-navy text-white"
                    }`}
                  >
                    Choose Plan
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
