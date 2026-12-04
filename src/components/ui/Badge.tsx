import { cn } from "@/lib/utils";

export type BadgeTone = "brand" | "success" | "warning" | "neutral";

const tones: Record<BadgeTone, string> = {
  brand: "bg-brand-50 text-brand-700 ring-brand-200",
  success: "bg-success-50 text-success-700 ring-success-500/20",
  warning: "bg-warning-50 text-warning-600 ring-warning-500/20",
  neutral: "bg-ink-100 text-ink-600 ring-ink-200",
};

export function Badge({
  children,
  tone = "brand",
  className,
  withDot = false,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
  withDot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {withDot ? (
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-full",
            tone === "success" ? "bg-success-500" : tone === "warning" ? "bg-warning-500" : "bg-brand-500",
          )}
        />
      ) : null}
      {children}
    </span>
  );
}
