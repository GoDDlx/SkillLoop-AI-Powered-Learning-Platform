import { ArrowRight, Check, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const benefits = ["Free student accounts", "8-week AI roadmap", "Portfolio included"];

export function CTASection() {
  return (
    <section id="get-started" className="relative overflow-hidden bg-white pb-16 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-6 py-14 shadow-lift sm:px-12 sm:py-16">
          {/* Decorative layers */}
          <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-20" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-white/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-brand-300/25 blur-2xl"
          />

          <div className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white ring-1 ring-inset ring-white/25">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Start your loop today
              </span>
              <h2 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">
                Your next eight weeks can have a plan by tonight.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-brand-100 sm:text-base">
                Tell SkillLoop where you are and where you want to be. Get a roadmap, a mentor and a portfolio — without
                paying a rupee.
              </p>

              <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-1.5 text-xs font-medium text-brand-100">
                    <Check className="size-3.5 text-white" strokeWidth={3} aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-full max-w-xs flex-col gap-3 sm:max-w-sm lg:w-auto">
              <ButtonLink href="/register" variant="white" size="lg" iconRight={<ArrowRight className="size-4" />}>
                Create free account
              </ButtonLink>
              <ButtonLink
                href="/login"
                size="lg"
                className="border border-white/30 bg-white/10 text-white shadow-none backdrop-blur hover:-translate-y-0.5 hover:bg-white/20 hover:shadow-none"
              >
                I already have an account
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
