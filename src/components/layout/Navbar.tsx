"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * Navbar
 * - Sticky, starts transparent over the hero and turns into a frosted
 *   white bar once the user scrolls (classic SaaS pattern).
 * - Accessible mobile drawer: ESC to close, body scroll locked while open,
 *   aria-expanded / aria-controls wired to the toggle.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-smooth",
        isScrolled
          ? "border-b border-ink-200/70 bg-white/85 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-600 transition-colors duration-200 hover:bg-brand-50 hover:text-brand-700"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href="/login" variant="ghost" size="sm">
            Log in
          </ButtonLink>
          <ButtonLink href="/register" size="sm" iconRight={<ArrowRight className="size-4" />}>
            Get started free
          </ButtonLink>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close main menu" : "Open main menu"}
          className="inline-flex size-11 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-700 shadow-soft transition-colors hover:border-brand-300 hover:text-brand-700 lg:hidden"
        >
          {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden",
          isMenuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
          className={cn(
            "fixed inset-0 top-[4.5rem] bg-ink-950/30 backdrop-blur-sm transition-opacity duration-300",
            isMenuOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className={cn(
            "absolute inset-x-3 top-[calc(4.5rem+0.5rem)] origin-top rounded-3xl border border-ink-200 bg-white p-5 shadow-lift transition-all duration-300 ease-smooth",
            isMenuOpen ? "translate-y-0 scale-100 opacity-100" : "-translate-y-3 scale-[0.98] opacity-0",
          )}
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    {item.label}
                    <ArrowRight className="size-4 text-ink-300" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-ink-100 pt-4">
            <ButtonLink href="/register" onClick={() => setIsMenuOpen(false)} iconLeft={<Sparkles className="size-4" />}>
              Get started free
            </ButtonLink>
            <ButtonLink href="/login" variant="outline" onClick={() => setIsMenuOpen(false)}>
              Log in
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
