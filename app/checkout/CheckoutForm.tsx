"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { PartnerPlan } from "@/types/partner";

export function CheckoutForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planId = searchParams.get("planId");

  const [plans, setPlans] = useState<PartnerPlan[] | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/partner/plans")
      .then((response) => response.json())
      .then(setPlans)
      .catch(() => setPlans([]));
  }, []);

  const selectedPlan = plans?.find((plan) => plan.id === planId) ?? null;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!planId) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/partner/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          planId,
          idempotencyKey: crypto.randomUUID(),
        }),
      });

      if (!response.ok) {
        router.push("/error");
        return;
      }

      const data = await response.json();
      router.push(`/processing?subscriberId=${data.subscriberId}`);
    } catch {
      router.push("/error");
    }
  }

  if (!planId || (plans && !selectedPlan)) {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-barca-navy">Select a plan first</h1>
        <p className="mt-3 text-neutral-600">
          Choose one of our Barça Mobile plans to continue to checkout.
        </p>
        <Link
          href="/plans"
          className="mt-6 inline-block rounded-full bg-barca-red px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        >
          View Plans
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-extrabold text-barca-navy">Complete your activation</h1>

      <form onSubmit={handleSubmit} className="mt-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-neutral-900">Your details</h2>
              <div className="mt-4 space-y-4">
                <input
                  required
                  placeholder="First name"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-barca-navy focus:outline-none"
                />
                <input
                  required
                  placeholder="Last name"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-barca-navy focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-barca-navy focus:outline-none"
                />
              </div>
            </div>

            {selectedPlan && (
              <div className="rounded-2xl bg-neutral-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  Selected plan
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-bold text-barca-navy">{selectedPlan.name}</span>
                  <span className="font-bold text-neutral-900">€{selectedPlan.priceEUR}/mo</span>
                </div>
                <p className="mt-1 text-sm text-neutral-600">
                  {selectedPlan.dataGB} GB · {selectedPlan.calls} calls · {selectedPlan.texts} texts
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
            <div>
              <h2 className="text-lg font-bold text-neutral-900">Payment details</h2>
              <p className="mt-1 text-xs text-neutral-500">
                This is a demo checkout. No real payment is processed.
              </p>
            </div>
            <div className="space-y-4">
              <input
                placeholder="Card number"
                value={cardNumber}
                onChange={(event) => setCardNumber(event.target.value)}
                className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-barca-navy focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(event) => setExpiry(event.target.value)}
                  className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-barca-navy focus:outline-none"
                />
                <input
                  placeholder="CVC"
                  value={cvc}
                  onChange={(event) => setCvc(event.target.value)}
                  className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm focus:border-barca-navy focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-10 w-full rounded-full bg-barca-red px-6 py-4 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
        >
          {submitting ? "Activating…" : "Activate My Plan"}
        </button>
      </form>
    </div>
  );
}
