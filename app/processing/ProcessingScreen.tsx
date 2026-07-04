"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BarcaLogo } from "@/components/BarcaLogo";

/**
 * This screen covers the asynchronous provisioning window where Telgea's
 * Workflow Execution engine coordinates with the carrier's SM-DP+ server to
 * generate the eSIM profile. The fixed 3s delay stands in for that real
 * async wait, which in production would resolve via webhook or polling.
 */
export function ProcessingScreen() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const subscriberId = searchParams.get("subscriberId");

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push(`/activate?subscriberId=${subscriberId ?? ""}`);
    }, 3000);

    return () => clearTimeout(timer);
  }, [router, subscriberId]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-barca-navy via-[#003a75] to-barca-navy-dark px-6 text-center text-white">
      <BarcaLogo variant="light" className="text-lg" />

      <h1 className="mt-10 text-2xl font-bold sm:text-3xl">
        Setting up your Barça Mobile line...
      </h1>
      <p className="mt-3 text-white/70">This usually takes just a few seconds.</p>

      <div className="mt-10 h-1.5 w-64 overflow-hidden rounded-full bg-white/20">
        <div className="h-full w-1/3 animate-[progress-indeterminate_1.4s_ease-in-out_infinite] rounded-full bg-barca-red" />
      </div>
    </main>
  );
}
