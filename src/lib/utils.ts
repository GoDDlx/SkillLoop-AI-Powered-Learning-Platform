import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn — merge conditional class names and de-duplicate Tailwind conflicts.
 * Example: cn("px-4 py-2", isActive && "bg-brand-600", className)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number with thousands separators (e.g. 12400 -> "12,400"). */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

/** Turn 0–100 progress into a stable, human readable percentage label. */
export function formatPercent(value: number): string {
  return `${Math.min(100, Math.max(0, Math.round(value)))}%`;
}

/** Initials for an avatar fallback ("Ada Lovelace" -> "AL"). */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
