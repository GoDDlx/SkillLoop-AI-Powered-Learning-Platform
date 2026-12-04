import Link from "next/link";
import { ArrowLeft, Check, Construction, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

/**
 * PhasePlaceholder
 * ------------------------------------------------------------------
 * Honest placeholder for routes that are intentionally not implemented yet.
 * Phase 1 ships the landing page only, so /login and /register explain what
 * arrives in Phase 2 instead of returning a 404 or faking a form that cannot
 * submit. Delete this component once Phase 2 lands.
 */
export function PhasePlaceholder({
  phase,
  title,
  description,
  upcoming,
  primaryHref = "/",
  primaryLabel = "Back to landing page",
  secondaryHref,
  secondaryLabel,
}: {
  phase: string;
  title: string;
  description: string;
  upcoming: string[];
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="w-full max-w-lg">
      <div className="overflow-hidden rounded-3xl border border-ink-200/70 bg-white shadow-card">
        <div className="relative overflow-hidden bg-brand-gradient px-6 py-7 text-white">
          <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-20" />
          <div className="relative flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-white/15 ring-1 ring-inset ring-white/25">
              <Construction className="size-5" aria-hidden="true" />
            </span>
            <div>
              <Badge className="bg-white/15 text-white ring-white/25">
                <Sparkles className="size-3" aria-hidden="true" />
                Coming in {phase}
              </Badge>
              <h1 className="mt-2 text-xl font-semibold text-white">{title}</h1>
            </div>
          </div>
        </div>

        <div className="px-6 py-6">
          <p className="text-sm leading-relaxed text-ink-500">{description}</p>

          <ul className="mt-5 space-y-2.5">
            {upcoming.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-600">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row">
            <ButtonLink href={primaryHref} variant="primary" className="flex-1" iconLeft={<ArrowLeft className="size-4" />}>
              {primaryLabel}
            </ButtonLink>
            {secondaryHref && secondaryLabel ? (
              <ButtonLink href={secondaryHref} variant="outline" className="flex-1">
                {secondaryLabel}
              </ButtonLink>
            ) : null}
          </div>

          <p className="mt-5 text-center text-[11px] text-ink-400">
            Phase 1 is complete and verified.{" "}
            <Link href="/api/health" className="font-semibold text-brand-600 hover:underline">
              Check the API health endpoint
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
