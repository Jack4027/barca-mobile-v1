"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { BarcaLogo } from "@/components/BarcaLogo";

const QRCodeSVG = dynamic(() => import("qrcode.react").then((mod) => mod.QRCodeSVG), {
  ssr: false,
});

interface ActivationPayload {
  subscriberId: string;
  status: string;
  activationCode: string;
  iccid: string;
  msisdn: string;
  planName: string;
}

export function ActivateScreen() {
  const searchParams = useSearchParams();
  const subscriberId = searchParams.get("subscriberId");

  const [activation, setActivation] = useState<ActivationPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!subscriberId) {
      setError("Missing subscriber. Please restart activation from checkout.");
      return;
    }

    let cancelled = false;

    fetch(`/api/partner/subscribers/${subscriberId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load activation details.");
        }
        return response.json();
      })
      .then((data: ActivationPayload) => {
        if (!cancelled) {
          setActivation(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("We could not load your activation details right now. Please try again shortly.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [subscriberId]);

  if (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-50 px-6 text-center">
        <p className="text-barca-red">{error}</p>
        <Link
          href="/plans"
          className="mt-6 rounded-full bg-barca-navy px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        >
          Back to Plans
        </Link>
      </main>
    );
  }

  if (!activation) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50">
        <p className="text-neutral-500">Loading your activation…</p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-barca-navy via-[#003a75] to-barca-navy-dark px-6 py-16 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-barca-red/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-xl text-center">
        <BarcaLogo variant="light" className="justify-center text-lg" />

        <div className="mt-8 flex justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-4xl">
            🎉
          </span>
        </div>

        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
          Your Barça Mobile line is active
        </h1>
        <p className="mt-3 text-white/80">
          Welcome to the club. Your eSIM is ready to install.
        </p>

        <div className="mt-10 rounded-3xl bg-white p-8 text-neutral-900 shadow-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Your number
          </p>
          <p className="mt-1 text-2xl font-extrabold text-barca-navy">{activation.msisdn}</p>

          <div className="mt-6 flex justify-center">
            <div className="rounded-2xl border border-neutral-200 p-4">
              <QRCodeSVG value={activation.activationCode} size={180} fgColor="#004d98" />
            </div>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Activation code
          </p>
          <p className="mt-2 break-all rounded-xl bg-neutral-100 p-4 font-mono text-sm text-neutral-800">
            {activation.activationCode}
          </p>

          <p className="mt-6 text-sm text-neutral-600">
            Open your phone Settings → Mobile Data → Add eSIM and scan the code
            above, or tap Install eSIM below.
          </p>

          <button
            type="button"
            className="mt-6 w-full rounded-full bg-barca-red px-6 py-4 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Install eSIM
          </button>

          <button
            type="button"
            className="mt-3 w-full rounded-full border border-barca-navy px-6 py-4 text-sm font-semibold text-barca-navy transition hover:bg-barca-navy hover:text-white"
          >
            Share with Fellow Barça Fans
          </button>
        </div>

        <Link
          href={`/manage?subscriberId=${activation.subscriberId}`}
          className="mt-8 inline-block rounded-full bg-white px-8 py-4 text-sm font-semibold text-barca-navy shadow-lg transition hover:brightness-95"
        >
          Go to My Plan
        </Link>
      </div>
    </main>
  );
}
