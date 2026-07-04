import { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { CheckoutForm } from "@/app/checkout/CheckoutForm";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <SiteHeader />
      <Suspense
        fallback={
          <p className="mx-auto max-w-5xl px-6 py-16 text-center text-neutral-500">
            Loading checkout…
          </p>
        }
      >
        <CheckoutForm />
      </Suspense>
    </main>
  );
}
