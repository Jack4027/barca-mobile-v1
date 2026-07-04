import { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { ManageDashboard } from "@/app/manage/ManageDashboard";

export default function ManagePage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <SiteHeader />
      <Suspense
        fallback={
          <p className="mx-auto max-w-5xl px-6 py-16 text-center text-neutral-500">
            Loading your plan…
          </p>
        }
      >
        <ManageDashboard />
      </Suspense>
    </main>
  );
}
