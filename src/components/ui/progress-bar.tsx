export function ProgressBar({
  value,
  tone = "accent",
  label,
}: {
  value: number;
  tone?: "accent" | "emerald" | "amber" | "zinc";
  label?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  const barColor = {
    accent: "bg-indigo-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    zinc: "bg-zinc-400",
  }[tone];

  return (
    <div
      className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? "Progress"}
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${barColor}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
