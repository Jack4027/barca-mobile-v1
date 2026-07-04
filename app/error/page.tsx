import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function ErrorPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <SiteHeader />

      <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-barca-red/10 text-3xl">
          ⚠️
        </div>

        <h1 className="mt-6 text-2xl font-bold text-barca-navy sm:text-3xl">
          Something went wrong activating your plan.
        </h1>

        <p className="mt-4 text-neutral-600">
          This can happen because of a declined payment or an identity
          verification issue. No charge has been made — let&apos;s try again.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/checkout"
            className="rounded-full bg-barca-red px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Try Again
          </Link>
          <a
            href="mailto:support@barcamobile.com"
            className="rounded-full border border-barca-navy px-6 py-3 text-sm font-semibold text-barca-navy transition hover:bg-barca-navy hover:text-white"
          >
            Contact Support
          </a>
        </div>
      </div>
    </main>
  );
}
