"use client";

import { useState } from "react";
import {
  BarChart3,
  Check,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface RoleContent {
  id: "student" | "instructor" | "admin";
  label: string;
  icon: LucideIcon;
  headline: string;
  description: string;
  capabilities: string[];
  stats: { label: string; value: string }[];
}

const ROLES: RoleContent[] = [
  {
    id: "student",
    label: "Student",
    icon: GraduationCap,
    headline: "Follow a roadmap you actually understand",
    description:
      "Everything a learner needs in one dashboard: today's next step, your courses, your streak, and an AI mentor that knows where you're stuck.",
    capabilities: [
      "Enroll in courses and follow lessons at your own pace",
      "Track progress per lesson, per course and per roadmap week",
      "Generate a personalised 8-week learning roadmap",
      "Take quizzes and submit assignments for review",
      "Join study groups and chat with classmates in real time",
      "Earn badges and publish a public portfolio",
    ],
    stats: [
      { label: "Dashboard widgets", value: "9" },
      { label: "Badges to earn", value: "24" },
      { label: "Avg. weekly goal", value: "5 h" },
    ],
  },
  {
    id: "instructor",
    label: "Instructor",
    icon: Users,
    headline: "Teach once, support every learner",
    description:
      "Author structured courses, publish lessons, and see exactly which students are falling behind — before the exam does.",
    capabilities: [
      "Create courses with modules, lessons and resources",
      "Upload videos, PDFs and images through secure storage",
      "Build quizzes and assignments with rubrics",
      "Review submissions and leave structured feedback",
      "Monitor cohort progress with per-lesson analytics",
      "Manage enrolled students and answer questions",
    ],
    stats: [
      { label: "Course builder steps", value: "4" },
      { label: "Submission inbox", value: "1" },
      { label: "Cohort insights", value: "Live" },
    ],
  },
  {
    id: "admin",
    label: "Administrator",
    icon: ShieldCheck,
    headline: "Keep the platform healthy and trusted",
    description:
      "Full oversight of users, categories and content quality, plus the analytics you need to report on platform growth.",
    capabilities: [
      "Manage users and approve instructor applications",
      "Curate categories and moderate published courses",
      "Review reports and complaints with an audit trail",
      "Monitor platform activity and growth analytics",
      "Configure system settings and feature flags",
      "Export reports for college or stakeholder review",
    ],
    stats: [
      { label: "Roles enforced", value: "RBAC" },
      { label: "Audit logging", value: "Yes" },
      { label: "Analytics views", value: "6" },
    ],
  },
];

const highlights = [
  { icon: LayoutDashboard, label: "Role-based dashboards" },
  { icon: MessageSquare, label: "Real-time collaboration" },
  { icon: ClipboardCheck, label: "Assignments & feedback" },
  { icon: BarChart3, label: "Learning analytics" },
];

export function RolesSection() {
  const [activeId, setActiveId] = useState<RoleContent["id"]>("student");
  const active = ROLES.find((role) => role.id === activeId) ?? ROLES[0]!;

  return (
    <section id="roles" className="section relative overflow-hidden bg-lavender-50">
      <Container>
        <SectionHeading
          eyebrow="Built for three roles"
          title={
            <>
              Students learn. Instructors guide.{" "}
              <span className="text-gradient">Admins keep it trusted.</span>
            </>
          }
          description="One codebase, three tailored experiences. Role-based access control means each person only ever sees the tools and data they are allowed to."
        />

        {/* Role switcher */}
        <div
          role="tablist"
          aria-label="Choose a role"
          className="mx-auto mt-10 flex w-full max-w-xl flex-col gap-2 rounded-2xl border border-ink-200/70 bg-white p-2 shadow-soft sm:flex-row"
        >
          {ROLES.map((role) => {
            const Icon = role.icon;
            const isActive = role.id === activeId;
            return (
              <button
                key={role.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`role-panel-${role.id}`}
                id={`role-tab-${role.id}`}
                onClick={() => setActiveId(role.id)}
                className={cn(
                  "flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200",
                  isActive
                    ? "bg-brand-gradient text-white shadow-brand-glow"
                    : "text-ink-500 hover:bg-brand-50 hover:text-brand-700",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {role.label}
              </button>
            );
          })}
        </div>

        {/* Active role panel */}
        <div
          role="tabpanel"
          id={`role-panel-${active.id}`}
          aria-labelledby={`role-tab-${active.id}`}
          key={active.id}
          className="mt-8 grid animate-fade-in gap-6 rounded-3xl border border-ink-200/70 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10"
        >
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold text-ink-900">{active.headline}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-500 sm:text-base">{active.description}</p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {active.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-2 rounded-xl bg-lavender-50 px-3 py-2.5 text-xs leading-relaxed text-ink-600"
                >
                  <Check className="mt-0.5 size-3.5 shrink-0 text-brand-600" strokeWidth={3} aria-hidden="true" />
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-brand-950 via-brand-800 to-brand-700 p-6 text-white">
            <div>
              <Sparkles className="size-6 text-brand-200" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-semibold leading-snug">
                {active.id === "student"
                  ? "“Today: finish Week 3 cleaning exercise, then 10-minute quiz.”"
                  : active.id === "instructor"
                    ? "“12 submissions waiting · 3 students below 40% progress.”"
                    : "“4 instructor applications pending · 2 reports to review.”"}
              </p>
              <p className="mt-2 text-xs text-brand-200">What the dashboard surfaces first</p>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-5">
              {active.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-bold">{stat.value}</p>
                  <p className="mt-0.5 text-[10.5px] leading-tight text-brand-200">{stat.label}</p>
                </div>
              ))}
            </div>

            <ButtonLink href="/register" variant="white" size="sm" className="self-start">
              Create a {active.label.toLowerCase()} account
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {highlights.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-ink-200/70 bg-white px-3.5 py-2 text-xs font-semibold text-ink-600"
            >
              <Icon className="size-3.5 text-brand-600" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
