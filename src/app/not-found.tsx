import { Compass, Home } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center bg-lavender-100 px-4 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" />
      <div className="relative w-full max-w-md">
        <div className="flex justify-center">
          <BrandLogo />
        </div>
        <p className="mt-10 font-display text-7xl font-bold tracking-tight text-brand-200">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-ink-900">This loop doesn&apos;t exist yet</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-500">
          The page you were looking for may have moved, or it belongs to a phase that hasn&apos;t been built yet.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-2 sm:flex-row">
          <ButtonLink href="/" iconLeft={<Home className="size-4" />}>
            Back to home
          </ButtonLink>
          <ButtonLink href="/#roadmap" variant="outline" iconLeft={<Compass className="size-4" />}>
            Explore the roadmap
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
