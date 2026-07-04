import Link from "next/link";

interface BarcaLogoProps {
  className?: string;
  variant?: "dark" | "light";
}

export function BarcaLogo({ className = "", variant = "dark" }: BarcaLogoProps) {
  const mobileColor = variant === "light" ? "text-white" : "text-barca-navy";

  return (
    <Link
      href="/"
      className={`inline-flex items-baseline gap-1.5 font-extrabold tracking-tight ${className}`}
    >
      <span className="text-barca-red">Barça</span>
      <span className={mobileColor}>Mobile</span>
    </Link>
  );
}
