"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  FolderGit2,
  GraduationCap,
  RefreshCw,
  Sparkles,
  Target,
  Wand2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { RoadmapWeek } from "@/types";

/** The exact example from the project brief: Basic Python → Data Analyst. */
const LEARNER_INPUTS = [
  { icon: Code2, label: "Current skill", value: "Basic Python" },
  { icon: Target, label: "Career goal", value: "Data Analyst" },
  { icon: GraduationCap, label: "Current level", value: "Beginner" },
  { icon: Clock, label: "Daily study time", value: "1 hour / day" },
  { icon: Brain, label: "Preferences", value: "Videos + hands-on practice" },
] as const;

const ROADMAP: RoadmapWeek[] = [
  {
    id: "w1",
    week: 1,
    title: "Python foundations that matter",
    focus: "Syntax, data types, loops, functions, comprehensions",
    goal: "Write 10 small scripts without copy-pasting",
    hours: 7,
    skills: ["Python", "Functions", "Debugging"],
    modules: ["Python refresher for analysts", "Functions, loops & comprehensions", "Reading errors like a developer"],
    project: "CLI expense tracker that saves to CSV",
    course: "Python for Data Analysis · Module 1",
    completed: true,
  },
  {
    id: "w2",
    week: 2,
    title: "NumPy & Pandas essentials",
    focus: "Series, DataFrames, indexing, reading files",
    goal: "Load any CSV and answer five questions about it",
    hours: 7,
    skills: ["Pandas", "NumPy", "DataFrames"],
    modules: ["Why Pandas beats spreadsheets", "Selecting, filtering and sorting", "Loading CSV, Excel and JSON"],
    project: "Answer 5 business questions from a public dataset",
    course: "Python for Data Analysis · Module 2",
    completed: true,
  },
  {
    id: "w3",
    week: 3,
    title: "Cleaning messy real-world data",
    focus: "Missing values, duplicates, dtypes, outliers",
    goal: "Turn a dirty dataset into an analysis-ready table",
    hours: 7,
    skills: ["Data cleaning", "EDA", "Null handling"],
    modules: ["Detecting missing values", "Type conversion & dates", "Handling duplicates and outliers"],
    project: "Clean the 5,000-row messy sales dataset",
    course: "Data Cleaning Bootcamp",
    completed: false,
  },
  {
    id: "w4",
    week: 4,
    title: "Exploratory data analysis",
    focus: "groupby, aggregation, pivot tables, correlations",
    goal: "Produce a written EDA report with 3 insights",
    hours: 7,
    skills: ["GroupBy", "Pivot tables", "Statistics"],
    modules: ["Descriptive statistics", "Grouping & aggregation", "Pivot tables and crosstabs"],
    project: "EDA report on student performance data",
    course: "Exploratory Data Analysis in Pandas",
    completed: false,
  },
  {
    id: "w5",
    week: 5,
    title: "Visualisation that persuades",
    focus: "Matplotlib, Seaborn, chart selection",
    goal: "Build 6 charts that each tell one story",
    hours: 7,
    skills: ["Matplotlib", "Seaborn", "Storytelling"],
    modules: ["Choosing the right chart", "Styling and accessibility", "Dashboards with Plotly basics"],
    project: "Interactive sales dashboard (screenshots + notebook)",
    course: "Data Visualisation Basics",
    completed: false,
  },
  {
    id: "w6",
    week: 6,
    title: "SQL for analysts",
    focus: "SELECT, JOINs, GROUP BY, CTEs, window functions",
    goal: "Write a 3-table join query from scratch",
    hours: 7,
    skills: ["SQL", "Joins", "PostgreSQL"],
    modules: ["Relational thinking", "Joins and aggregation", "CTEs and window functions"],
    project: "Query a PostgreSQL sales database for monthly KPIs",
    course: "SQL & Database Design",
    completed: false,
  },
  {
    id: "w7",
    week: 7,
    title: "Statistics & business storytelling",
    focus: "Distributions, correlation vs causation, insight writing",
    goal: "Present findings to a non-technical audience",
    hours: 7,
    skills: ["Statistics", "Insight writing", "Presentation"],
    modules: ["Sampling and bias", "Correlation is not causation", "Writing the insight summary"],
    project: "One-page executive summary of your EDA",
    course: "Statistics for Data Analysts",
    completed: false,
  },
  {
    id: "w8",
    week: 8,
    title: "Capstone & portfolio launch",
    focus: "End-to-end analysis, documentation, publishing",
    goal: "Publish a portfolio case study with a live repo",
    hours: 7,
    skills: ["Portfolio", "Git", "Documentation"],
    modules: ["Scoping a capstone", "Documenting your analysis", "Publishing to your SkillLoop portfolio"],
    project: "Capstone: full data story from raw CSV to dashboard",
    course: "Data Analyst Capstone",
    completed: false,
  },
];

export function RoadmapSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [completedIds, setCompletedIds] = useState<string[]>(
    ROADMAP.filter((week) => week.completed).map((week) => week.id),
  );
  const [showNote, setShowNote] = useState(false);

  const activeWeek = ROADMAP[activeIndex] ?? ROADMAP[0]!;
  const completedCount = completedIds.length;
  const progress = (completedCount / ROADMAP.length) * 100;
  const totalHours = useMemo(() => ROADMAP.reduce((sum, week) => sum + week.hours, 0), []);

  const toggleComplete = (id: string) => {
    setCompletedIds((current) =>
      current.includes(id) ? current.filter((weekId) => weekId !== id) : [...current, id],
    );
  };

  return (
    <section id="roadmap" className="section relative overflow-hidden bg-lavender-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 size-96 rounded-full bg-brand-300/25 blur-3xl"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="The SkillLoop innovation"
          title={
            <>
              An AI roadmap that adapts to <span className="text-gradient">your hours, not ours</span>
            </>
          }
          description="Most platforms give everyone the same syllabus. SkillLoop asks five questions, then generates a week-by-week plan with goals, modules, projects and milestones — and regenerates it whenever life changes."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[340px_1fr] lg:items-start">
          {/* ---------------- Learner inputs ---------------- */}
          <div className="min-w-0 rounded-3xl border border-ink-200/70 bg-white p-6 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-widest text-ink-400">Your inputs</h3>
              <Badge tone="brand" withDot>
                Demo
              </Badge>
            </div>

            <ul className="mt-5 space-y-4">
              {LEARNER_INPUTS.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-3">
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100"
                    aria-hidden="true"
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400">{label}</p>
                    <p className="truncate text-sm font-semibold text-ink-900">{value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setShowNote(true)}
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-gradient text-sm font-semibold text-white shadow-brand-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              <Wand2 className="size-4" aria-hidden="true" />
              Generate roadmap
            </button>

            {showNote ? (
              <p
                role="status"
                className="mt-3 rounded-xl bg-brand-50 px-3 py-2 text-[11px] leading-relaxed text-brand-800"
              >
                This is a static preview. Live generation calls the AI service and saves a{" "}
                <code className="font-semibold">LearningRoadmap</code> record in Phase 5.
              </p>
            ) : (
              <p className="mt-3 text-center text-[11px] text-ink-400">Takes about 20 seconds · editable any time</p>
            )}

            <div className="mt-6 rounded-2xl border border-ink-100 bg-lavender-50 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-700">
                <span>Roadmap progress</span>
                <span className="text-brand-700">
                  {completedCount}/{ROADMAP.length} weeks
                </span>
              </div>
              <ProgressBar value={progress} className="mt-2.5" />
              <div className="mt-3 flex items-center justify-between text-[11px] text-ink-400">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="size-3.5" aria-hidden="true" /> {ROADMAP.length} weeks
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5" aria-hidden="true" /> {totalHours} hours
                </span>
                <span className="inline-flex items-center gap-1">
                  <FolderGit2 className="size-3.5" aria-hidden="true" /> 8 projects
                </span>
              </div>
            </div>
          </div>

          {/* ---------------- Week detail ---------------- */}
          <div className="min-w-0 rounded-3xl border border-ink-200/70 bg-white p-5 shadow-card sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-xl bg-brand-gradient text-white shadow-brand-glow">
                  <Sparkles className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">Data Analyst · 8-week plan</p>
                  <p className="text-[11px] text-ink-400">Generated from your inputs · 1 h/day</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowNote(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-[11px] font-semibold text-ink-600 transition-colors hover:border-brand-300 hover:text-brand-700"
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
                Regenerate
              </button>
            </div>

            {/* Week tabs */}
            <div
              role="tablist"
              aria-label="Roadmap weeks"
              className="scrollbar-slim mt-6 flex gap-2 overflow-x-auto pb-2"
            >
              {ROADMAP.map((week, index) => {
                const isActive = index === activeIndex;
                const isDone = completedIds.includes(week.id);
                return (
                  <button
                    key={week.id}
                    role="tab"
                    type="button"
                    id={`roadmap-tab-${week.id}`}
                    aria-selected={isActive}
                    aria-controls={`roadmap-panel-${week.id}`}
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "group flex min-w-[74px] flex-col items-center gap-1 rounded-2xl border px-3 py-2.5 text-center transition-all duration-200",
                      isActive
                        ? "border-brand-600 bg-brand-600 text-white shadow-brand-glow"
                        : "border-ink-200 bg-white text-ink-500 hover:border-brand-300 hover:text-brand-700",
                    )}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">Wk {week.week}</span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold">
                      {isDone ? <Check className="size-3" aria-hidden="true" /> : null}
                      {week.hours}h
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active week panel */}
            <div
              role="tabpanel"
              id={`roadmap-panel-${activeWeek.id}`}
              aria-labelledby={`roadmap-tab-${activeWeek.id}`}
              className="mt-5 animate-fade-in rounded-2xl border border-ink-100 bg-lavender-50/70 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-brand-600">
                    Week {activeWeek.week} of {ROADMAP.length}
                  </p>
                  <h4 className="mt-1 text-xl font-semibold text-ink-900">{activeWeek.title}</h4>
                  <p className="mt-1 text-sm text-ink-500">{activeWeek.focus}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleComplete(activeWeek.id)}
                  aria-pressed={completedIds.includes(activeWeek.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200",
                    completedIds.includes(activeWeek.id)
                      ? "bg-success-50 text-success-700 ring-1 ring-inset ring-success-500/30"
                      : "bg-white text-ink-600 ring-1 ring-inset ring-ink-200 hover:ring-brand-300",
                  )}
                >
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  {completedIds.includes(activeWeek.id) ? "Completed" : "Mark complete"}
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {/* Weekly goal + modules */}
                <div className="rounded-xl border border-ink-100 bg-white p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-ink-400">
                    <Target className="size-3.5 text-brand-500" aria-hidden="true" /> Weekly goal
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink-700">{activeWeek.goal}</p>

                  <p className="mt-4 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-ink-400">
                    <BookOpen className="size-3.5 text-brand-500" aria-hidden="true" /> Modules
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {activeWeek.modules.map((module) => (
                      <li key={module} className="flex items-start gap-2 text-xs text-ink-600">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-brand-500" aria-hidden="true" />
                        {module}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project + course + skills */}
                <div className="rounded-xl border border-ink-100 bg-white p-4">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-ink-400">
                    <FolderGit2 className="size-3.5 text-brand-500" aria-hidden="true" /> Practical assignment
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink-700">{activeWeek.project}</p>

                  <p className="mt-4 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-ink-400">
                    <GraduationCap className="size-3.5 text-brand-500" aria-hidden="true" /> Recommended course
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-brand-700">{activeWeek.course}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeWeek.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-brand-50 px-2 py-0.5 text-[10.5px] font-semibold text-brand-700 ring-1 ring-inset ring-brand-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] text-ink-400">
                Interactive preview — move through weeks and mark progress to see how the loop feels.
              </p>
              <ButtonLink href="/register" size="sm" iconRight={<ArrowRight className="size-4" />}>
                Build my roadmap
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
