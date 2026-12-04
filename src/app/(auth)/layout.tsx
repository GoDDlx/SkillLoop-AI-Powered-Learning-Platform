import { BrandLogo } from "@/components/ui/BrandLogo";

/**
 * Auth layout — a focused, distraction-free shell for login / register.
 * Phase 2 will keep this shell and replace the placeholder content with
 * real Credentials forms.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-lavender-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 size-72 rounded-full bg-brand-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 size-80 rounded-full bg-brand-400/20 blur-3xl"
      />

      <header className="relative px-5 py-6 sm:px-8">
        <BrandLogo />
      </header>

      <main id="main" className="relative flex flex-1 items-center justify-center px-4 pb-14">
        {children}
      </main>

      <footer className="relative px-5 pb-8 text-center text-xs text-ink-400">
        © {new Date().getFullYear()} SkillLoop · BCA final-year project
      </footer>
    </div>
  );
}
