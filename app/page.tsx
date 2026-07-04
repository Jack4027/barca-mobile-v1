import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { BarcaLogo } from "@/components/BarcaLogo";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />

      <section className="relative overflow-hidden bg-gradient-to-br from-barca-navy via-[#003a75] to-barca-navy-dark px-6 py-28 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-barca-red/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-white/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <BarcaLogo variant="light" className="justify-center text-lg" />

          <h1 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl">
            <span className="text-barca-red">Barça</span>{" "}
            <span>Mobile</span> — Stay Connected Like a Champion
          </h1>

          <p className="mt-6 text-lg text-white/80">
            Exclusive mobile plans for FC Barcelona members. Powered by the
            world&apos;s best networks.
          </p>

          <Link
            href="/plans"
            className="mt-10 inline-block rounded-full bg-barca-red px-8 py-4 text-base font-semibold text-white shadow-lg shadow-black/20 transition hover:brightness-110"
          >
            See Plans
          </Link>
        </div>
      </section>
    </main>
  );
}
