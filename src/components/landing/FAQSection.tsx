"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types";

const faqs: FaqItem[] = [
  {
    question: "What exactly does the AI learning roadmap do?",
    answer:
      "You answer five questions — current skills, career goal, level, daily time and learning preferences. SkillLoop sends those to the AI service, which returns a structured plan: weekly goals, modules, recommended courses, practical assignments, a project suggestion and milestones. The plan is stored against your profile so you can update progress week by week and regenerate it whenever your goal changes.",
  },
  {
    question: "Which user roles does the platform support?",
    answer:
      "Three: Student, Instructor and Administrator. Every dashboard, API route and database query is protected by role-based access control, so a student can never load instructor grading tools and an instructor cannot modify platform settings.",
  },
  {
    question: "Is SkillLoop free for students?",
    answer:
      "Yes — the student experience is free. The platform is built as a BCA final-year project, so the goal is a complete, demonstrable product rather than a paid subscription. Instructor and admin accounts are provisioned by the college.",
  },
  {
    question: "How is my data protected?",
    answer:
      "Passwords are hashed with bcrypt (never stored in plain text), sessions are signed and HTTP-only, every API endpoint re-checks the session and role server-side, inputs are validated with Zod, and AI requests are rate-limited per user. Secrets such as the AI API key and database URL live only in server-side environment variables.",
  },
  {
    question: "Do I need to install PostgreSQL to run this locally?",
    answer:
      "Yes for full functionality. Phase 1 ships with the Prisma schema and migration instructions; install PostgreSQL 16 locally, create a skillloop database, paste the connection string into .env, then run a single migration command. Prisma Studio gives you a GUI to inspect the tables without writing SQL.",
  },
  {
    question: "Can instructors publish their own courses?",
    answer:
      "Yes. Instructor accounts go through an approval step managed by the administrator. Once approved, an instructor can build a course with modules, lessons, quizzes and assignments, upload resources, and publish it to the catalogue.",
  },
  {
    question: "What will be built in the next phases?",
    answer:
      "Phase 1 (complete) delivers the foundation, design system and landing page. Phase 2 adds authentication and role-based routing, Phase 3 the dashboards, Phase 4 courses and enrollment, Phase 5 the AI features, Phase 6 real-time chat and study groups, Phase 7 gamification and portfolios, and Phase 8 testing plus deployment.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions your panel will probably ask"
            description="Clear answers about the roadmap feature, roles, security and how the project is built. Still curious? Open an issue on the GitHub repo."
            className="lg:sticky lg:top-28"
          />

          <div className="divide-y divide-ink-200/70 border-y border-ink-200/70">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      id={`faq-button-${index}`}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-brand-700"
                    >
                      <span className="text-sm font-semibold text-ink-900 sm:text-base">{faq.question}</span>
                      <span
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "border-brand-600 bg-brand-600 text-white"
                            : "border-ink-200 text-ink-500",
                        )}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    hidden={!isOpen}
                    className="pb-5 pr-12 text-sm leading-relaxed text-ink-500"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
