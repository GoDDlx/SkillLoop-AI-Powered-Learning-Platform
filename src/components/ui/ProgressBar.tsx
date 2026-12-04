import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  className,
  barClassName,
  showLabel = false,
}: {
  value: number;
  className?: string;
  barClassName?: string;
  showLabel?: boolean;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-brand-100"
        role="progressbar"
        aria-valuenow={Math.round(clamped)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={cn("h-full rounded-full bg-brand-gradient transition-[width] duration-700 ease-smooth", barClassName)}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel ? (
        <span className="w-9 shrink-0 text-right text-xs font-semibold text-ink-500">{Math.round(clamped)}%</span>
      ) : null}
    </div>
  );
}
