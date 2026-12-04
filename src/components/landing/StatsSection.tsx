import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";

const stats = [
  { value: 9400, suffix: "+", label: "Learners looping daily", hint: "Students, career-switchers & campus cohorts" },
  { value: 240, suffix: "+", label: "Project-based courses", hint: "Every module ends in something you can ship" },
  { value: 86, suffix: "%", label: "Finish their roadmap", hint: "Weekly goals keep momentum alive" },
  { value: 12400, suffix: "", label: "Projects submitted", hint: "Reviewed by instructors and AI feedback" },
];

export function StatsSection() {
  return (
    <section aria-label="SkillLoop in numbers" className="border-y border-ink-200/70 bg-white">
      <Container>
        <dl className="grid grid-cols-2 divide-ink-200/70 sm:divide-x lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 py-8 sm:px-6 sm:py-10">
              <dd className="font-display text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="mt-1.5 text-sm font-semibold text-ink-700">{stat.label}</dt>
              <p className="mt-1 text-xs leading-relaxed text-ink-400">{stat.hint}</p>
            </div>
          ))}
        </dl>
      </Container>
      <p className="pb-4 text-center text-[10.5px] text-ink-300">
        Illustrative figures for the Phase 1 demo — replaced by live PostgreSQL analytics in Phase 7.
      </p>
    </section>
  );
}
