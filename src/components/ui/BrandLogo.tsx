import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * BrandLogo — the SkillLoop "loop" mark (two interlocking arcs that read
 * as a continuous learning cycle) plus the wordmark.
 */
export function LoopMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn("size-8", className)}>
      <rect width="32" height="32" rx="9" fill="url(#skillloop-mark-bg)" />
      <path
        d="M11.2 20.6a4.1 4.1 0 0 1 .3-5.6l4.6-4.6a4.1 4.1 0 0 1 5.8 5.8l-1.9 1.9"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M20.8 11.4a4.1 4.1 0 0 1-.3 5.6l-4.6 4.6a4.1 4.1 0 0 1-5.8-5.8l1.9-1.9"
        stroke="white"
        strokeOpacity="0.72"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="skillloop-mark-bg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8C68EC" />
          <stop offset="0.55" stopColor="#7655E8" />
          <stop offset="1" stopColor="#4E31B4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BrandLogo({
  href = "/",
  className,
  showWordmark = true,
  tone = "dark",
}: {
  href?: string;
  className?: string;
  showWordmark?: boolean;
  tone?: "dark" | "light";
}) {
  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center gap-2.5 rounded-xl", className)}
      aria-label="SkillLoop home"
    >
      <LoopMark className="transition-transform duration-500 ease-smooth group-hover:rotate-6" />
      {showWordmark ? (
        <span
          className={cn(
            "font-display text-xl font-bold tracking-tight",
            tone === "dark" ? "text-ink-900" : "text-white",
          )}
        >
          Skill<span className={tone === "dark" ? "text-brand-600" : "text-brand-200"}>Loop</span>
        </span>
      ) : null}
    </Link>
  );
}
