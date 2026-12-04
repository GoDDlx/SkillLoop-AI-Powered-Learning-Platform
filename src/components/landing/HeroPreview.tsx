import { Bot, CheckCircle2, Flame, Sparkles, Trophy } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ProgressRing } from "@/components/ui/ProgressRing";

/**
 * HeroPreview — a static, high-fidelity mock of the student dashboard.
 * Deliberately built from plain markup (no screenshots) so it stays crisp
 * on every display and updates automatically when the design system changes.
 * Real data replaces it in Phase 3.
 */
const courses = [
  { name: "Python for Data Analysis", meta: "Module 4 · Pandas", progress: 72 },
  { name: "SQL & Database Design", meta: "Module 2 · Joins", progress: 45 },
  { name: "Data Visualisation Basics", meta: "Module 1 · Matplotlib", progress: 20 },
];

export function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand-gradient opacity-[0.14] blur-2xl"
      />

      {/* Main app window */}
      <div className="glass-panel overflow-hidden p-0">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-ink-100 bg-white/70 px-4 py-3">
          <span className="size-2.5 rounded-full bg-danger-500/70" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-warning-500/70" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-success-500/70" aria-hidden="true" />
          <span className="ml-3 truncate rounded-md bg-ink-100 px-2 py-1 text-[10px] font-medium text-ink-400">
            skillloop.app/dashboard
          </span>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {/* Greeting row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name="Aayush Sharma" index={0} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink-900">Good evening, Aayush</p>
                <p className="truncate text-xs text-ink-400">Data Analyst track · Week 3 of 8</p>
              </div>
            </div>
            <Badge tone="warning" className="shrink-0">
              <Flame className="size-3.5" aria-hidden="true" /> 14 day streak
            </Badge>
          </div>

          {/* Track progress */}
          <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-brand-800">
              <span>AI Roadmap progress</span>
              <span>38%</span>
            </div>
            <ProgressBar value={38} className="mt-2.5" />
            <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-brand-700">
              <Sparkles className="size-3.5" aria-hidden="true" />
              On track · 2 milestones done, next review Friday
            </p>
          </div>

          {/* Course list */}
          <div className="space-y-2.5">
            {courses.map((course) => (
              <div
                key={course.name}
                className="rounded-xl border border-ink-100 bg-white p-3 transition-colors duration-200 hover:border-brand-200"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs font-semibold text-ink-800">{course.name}</p>
                  <CheckCircle2
                    className={course.progress > 60 ? "size-4 shrink-0 text-success-500" : "size-4 shrink-0 text-ink-200"}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-0.5 truncate text-[11px] text-ink-400">{course.meta}</p>
                <ProgressBar value={course.progress} className="mt-2" barClassName="h-full" />
              </div>
            ))}
          </div>

          {/* AI mentor note */}
          <div className="flex items-start gap-3 rounded-2xl border border-brand-200/70 bg-white p-3 shadow-soft">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white">
              <Bot className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-brand-600">AI mentor</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-600">
                You&apos;re ready for <span className="font-semibold text-ink-900">groupby &amp; aggregation</span>. Want a
                10-minute quiz on it?
              </p>
            </div>
            <span className="ml-auto shrink-0 self-center rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-bold text-brand-700">
              Start
            </span>
          </div>
        </div>
      </div>

      {/* Floating: weekly ring */}
      <div className="absolute -bottom-10 -left-6 hidden animate-float items-center gap-3 rounded-2xl border border-ink-100 bg-white p-3 shadow-lift sm:flex">
        <ProgressRing value={80} size={52} strokeWidth={7} label="Weekly goal 80%" />
        <div>
          <p className="text-xs font-semibold text-ink-900">Weekly goal</p>
          <p className="text-[11px] text-ink-400">4 of 5 sessions</p>
        </div>
      </div>

      {/* Floating: XP toast */}
      <div className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-2xl border border-ink-100 bg-white px-3.5 py-2.5 shadow-lift sm:flex">
        <span className="grid size-8 place-items-center rounded-lg bg-warning-50 text-warning-600">
          <Trophy className="size-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-semibold text-ink-900">+120 XP earned</p>
          <p className="text-[11px] text-ink-400">Quiz: Data cleaning</p>
        </div>
      </div>
    </div>
  );
}
