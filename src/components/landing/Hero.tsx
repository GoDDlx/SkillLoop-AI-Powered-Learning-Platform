import { ArrowRight, BrainCircuit, CircleCheck, PlayCircle, Sparkles } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroPreview } from "@/components/landing/HeroPreview";

const proofPoints = [
  "Free for students",
  "No credit card needed",
  "AI mentor included",
];

const learners = ["Aayush Sharma", "Priya Thapa", "Bikash Rai", "Sneha Karki"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36">
      {/* Background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-brand-soft" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-line-grid opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 -z-10 size-72 rounded-full bg-brand-300/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-32 -z-10 size-80 rounded-full bg-brand-500/20 blur-3xl"
      />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          {/* Copy column */}
          <div className="min-w-0 animate-fade-up">
            <a
              href="#roadmap"
              className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 py-1 pl-1 pr-3 text-xs font-semibold text-brand-700 shadow-soft backdrop-blur transition-colors hover:border-brand-300 hover:bg-white"
            >
              <span className="rounded-full bg-brand-gradient px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                New
              </span>
              AI personalised roadmap
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>

            <h1 className="mt-6 text-[1.85rem] leading-[1.12] tracking-tight text-ink-950 sm:text-display-sm md:text-display-md lg:text-display-lg">
              Turn your career goal into a{" "}
              <span className="relative whitespace-nowrap">
                <span className="text-gradient">weekly learning loop</span>
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-brand-300"
                  viewBox="0 0 300 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9C60 3 120 2 180 5c40 2 80 3 118 1"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
              SkillLoop takes &ldquo;I want to become a data analyst&rdquo; and turns it into an eight-week plan of
              courses, hands-on projects and daily AI coaching — then tracks every hour until you have a portfolio to
              prove it.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/register" size="lg" iconRight={<ArrowRight className="size-4" />}>
                Start learning free
              </ButtonLink>
              <ButtonLink
                href="#roadmap"
                size="lg"
                variant="outline"
                iconLeft={<PlayCircle className="size-5 text-brand-600" />}
              >
                See the AI roadmap
              </ButtonLink>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              {proofPoints.map((point) => (
                <li key={point} className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
                  <CircleCheck className="size-4 text-success-500" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-4 border-t border-ink-200/70 pt-6">
              <div className="flex -space-x-2.5">
                {learners.map((name, index) => (
                  <Avatar key={name} name={name} size="sm" index={index} />
                ))}
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white ring-2 ring-white">
                  +9k
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1 text-warning-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Sparkles key={i} className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-ink-500">
                  <span className="font-semibold text-ink-800">9,400+ students</span> looping towards their goals
                </p>
              </div>
            </div>
          </div>

          {/* Product preview column */}
          <div className="relative min-w-0 animate-fade-up animation-delay-150">
            <HeroPreview />
          </div>
        </div>

        {/* Bottom trust strip */}
        <div className="mt-16 flex flex-col items-center gap-4 rounded-2xl border border-ink-200/60 bg-white/70 px-5 py-4 backdrop-blur sm:mt-20 sm:flex-row sm:justify-between">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-ink-400">
            <BrainCircuit className="size-4 text-brand-500" aria-hidden="true" />
            Designed for campus learners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-ink-400">
            <span>BCA</span>
            <span className="size-1 rounded-full bg-ink-200" aria-hidden="true" />
            <span>BSc CSIT</span>
            <span className="size-1 rounded-full bg-ink-200" aria-hidden="true" />
            <span>BIM</span>
            <span className="size-1 rounded-full bg-ink-200" aria-hidden="true" />
            <span>BIT</span>
            <span className="size-1 rounded-full bg-ink-200" aria-hidden="true" />
            <span>Self-learners</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
