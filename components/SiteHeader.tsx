import Link from "next/link";
import { BarcaLogo } from "@/components/BarcaLogo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-black/5 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <BarcaLogo className="text-xl" />
        <nav className="flex items-center gap-6 text-sm font-medium text-neutral-600">
          <Link href="/" className="transition hover:text-barca-navy">
            Home
          </Link>
          <Link href="/plans" className="transition hover:text-barca-navy">
            Plans
          </Link>
          <Link href="/console" className="transition hover:text-barca-navy">
            Partner Console
          </Link>
        </nav>
      </div>
    </header>
  );
}
