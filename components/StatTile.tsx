interface StatTileProps {
  label: string;
  value: string;
  accent?: "default" | "positive";
}

export function StatTile({ label, value, accent = "default" }: StatTileProps) {
  const valueColor = accent === "positive" ? "text-green-600" : "text-barca-navy";

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">{label}</p>
      <p className={`mt-2 text-2xl font-extrabold ${valueColor}`}>{value}</p>
    </div>
  );
}
