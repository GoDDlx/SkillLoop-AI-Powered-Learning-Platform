import { cn, getInitials } from "@/lib/utils";

const palettes = [
  "bg-brand-100 text-brand-700",
  "bg-success-50 text-success-700",
  "bg-warning-50 text-warning-600",
  "bg-ink-100 text-ink-700",
];

/**
 * Avatar — initials fallback avatar (no remote images needed, so it works
 * offline and inside sandboxed previews). Later phases will accept a
 * Cloudinary `src` and fall back to initials.
 */
export function Avatar({
  name,
  size = "md",
  index = 0,
  className,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  index?: number;
  className?: string;
}) {
  const sizeClass = size === "sm" ? "size-8 text-[11px]" : size === "lg" ? "size-12 text-sm" : "size-10 text-xs";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold uppercase ring-2 ring-white",
        sizeClass,
        palettes[index % palettes.length],
        className,
      )}
      aria-hidden="true"
    >
      {getInitials(name)}
    </span>
  );
}
