import { Route, Target, Trophy, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: Target,
    title: "Tell us your goal",
    description:
      "Five quick questions: what you already know, where you want to be, your level, your daily time and how you like to learn.",
    detail: "~60 seconds",
  },
  {
    icon: Route,
    title: "Get your roadmap",
    description:
      "The AI turns those inputs into an eight-week plan — weekly goals, modules, recommended courses and project milestones.",
    detail: "Generated in seconds",
  },
  {
    icon: Wrench,
    title: "Learn, build, get feedback",
    description:
      "Follow lessons, take quizzes, ship a project each week and ask the AI mentor whenever you get stuck.",
    detail: "1 hour a day",
  },
  {
    icon: Trophy,
    title: "Prove and publish",
    description:
      "Every completed week adds XP, badges and portfolio case studies you can share with recruiters or your college panel.",
    detail: "Portfolio ready",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section bg-white">
      <Container>
        <SectionHeading
          eyebrow="How the loop works"
          title="Four steps, repeated until you're job-ready"
          description="SkillLoop is designed around a closed loop: plan, practise, get feedback, publish. Each turn of the loop leaves you with something real."
        />

        <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* Connector line (desktop only) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px bg-[linear-gradient(to_right,transparent,rgba(118,85,232,0.35),rgba(118,85,232,0.35),transparent)] lg:block"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                  <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border border-brand-100 bg-white text-brand-600 shadow-soft">
                    <Icon className="size-6" aria-hidden="true" />
                    <span className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-brand-gradient text-[10px] font-bold text-white shadow-brand-glow">
                      {index + 1}
                    </span>
                  </span>
                  <div className="lg:mt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-ink-900">{step.title}</h3>
                      <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                        {step.detail}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
