import {
  BarChart3,
  Bot,
  FolderKanban,
  MessageSquareMore,
  Route,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

const extraFeatures = [
  "Quizzes & AI quiz generator",
  "Assignments & submissions",
  "Instructor feedback",
  "Notification centre",
  "Achievement badges",
  "Learning analytics",
  "Admin moderation",
  "Public portfolio",
];

/** Small helper so every bento card shares the same hover language. */
function FeatureCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={cn(
        "group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-6 shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-brand-200 hover:shadow-card sm:p-7",
        className,
      )}
    >
      {children}
    </article>
  );
}

function IconTile({ children, tone = "brand" }: { children: React.ReactNode; tone?: "brand" | "success" | "warning" }) {
  return (
    <span
      className={cn(
        "grid size-11 place-items-center rounded-2xl shadow-sm ring-1 ring-inset",
        tone === "brand"
          ? "bg-brand-50 text-brand-600 ring-brand-100"
          : tone === "success"
            ? "bg-success-50 text-success-600 ring-success-500/15"
            : "bg-warning-50 text-warning-600 ring-warning-500/15",
      )}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="section relative bg-white">
      <Container>
        <SectionHeading
          eyebrow="Everything in one loop"
          title={
            <>
              One workspace for learning,{" "}
              <span className="text-gradient">building and proving</span> your skills
            </>
          }
          description="SkillLoop replaces the spreadsheet-and-five-tabs workflow with a single, guided loop: learn a concept, practise it in a project, get AI feedback, and watch your progress compound."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* AI assistant — wide card */}
          <FeatureCard className="sm:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div>
                <IconTile>
                  <Bot className="size-5" />
                </IconTile>
                <h3 className="mt-4 text-lg font-semibold text-ink-900">AI learning assistant</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-500">
                  A tutor that knows your roadmap, your weak topics and your deadline. Ask for an explanation, a
                  practice question or a code review — answers stay grounded in your enrolled course material.
                </p>
              </div>
              <Badge tone="brand" className="hidden shrink-0 sm:inline-flex">
                <Sparkles className="size-3" aria-hidden="true" /> Phase 5
              </Badge>
            </div>

            {/* Mini chat mock */}
            <div className="mt-5 space-y-2.5 rounded-2xl border border-ink-100 bg-lavender-50 p-4">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand-600 px-3.5 py-2 text-xs text-white shadow-sm">
                Why is my JOIN returning duplicate rows?
              </div>
              <div className="w-fit max-w-[92%] rounded-2xl rounded-bl-sm border border-ink-100 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-ink-600 shadow-soft">
                Your <code className="rounded bg-ink-100 px-1 py-0.5 text-[11px] text-brand-700">orders</code> table has
                many rows per customer, so the join fans out. Try aggregating first:
                <pre className="mt-2 overflow-x-auto rounded-lg bg-ink-950 p-2.5 text-[10.5px] leading-relaxed text-brand-100">
                  <code>{`SELECT c.name, COUNT(o.id)
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.name;`}</code>
                </pre>
              </div>
            </div>
          </FeatureCard>

          {/* Roadmap */}
          <FeatureCard>
            <IconTile>
              <Route className="size-5" />
            </IconTile>
            <h3 className="mt-4 text-lg font-semibold text-ink-900">Personalised roadmap</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Tell us your goal and how many hours you have. Get an eight-week plan with weekly goals and milestones.
            </p>
            <div className="mt-5 space-y-2">
              {[
                { label: "Week 1 · Python basics", value: 100 },
                { label: "Week 2 · Pandas", value: 66 },
                { label: "Week 3 · Cleaning data", value: 20 },
              ].map((row) => (
                <div key={row.label}>
                  <p className="mb-1 text-[11px] font-medium text-ink-500">{row.label}</p>
                  <ProgressBar value={row.value} />
                </div>
              ))}
            </div>
          </FeatureCard>

          {/* Projects */}
          <FeatureCard>
            <IconTile tone="success">
              <FolderKanban className="size-5" />
            </IconTile>
            <h3 className="mt-4 text-lg font-semibold text-ink-900">Project-based courses</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Every module ends with something you can push to GitHub — not just a certificate.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Sales dashboard", "REST API", "Portfolio site", "Chat app"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-ink-50 px-2.5 py-1 text-[11px] font-medium text-ink-600 ring-1 ring-inset ring-ink-200/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </FeatureCard>

          {/* Study groups */}
          <FeatureCard>
            <IconTile>
              <Users className="size-5" />
            </IconTile>
            <h3 className="mt-4 text-lg font-semibold text-ink-900">Study groups &amp; live chat</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              Join a group for your track and talk it through in real time — Socket.IO powered rooms, threads and
              shared resources.
            </p>
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-ink-100 bg-white px-3 py-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success-500 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-success-500" />
              </span>
              <p className="text-[11px] font-medium text-ink-600">Data Analyst Cohort · 8 online</p>
            </div>
          </FeatureCard>

          {/* Gamification + analytics combined */}
          <FeatureCard>
            <div className="flex items-center gap-2">
              <IconTile tone="warning">
                <Trophy className="size-5" />
              </IconTile>
              <IconTile>
                <BarChart3 className="size-5" />
              </IconTile>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink-900">Streaks, badges &amp; analytics</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-500">
              XP, streaks and badges keep the loop going; weekly analytics show exactly where your time went.
            </p>
            <div className="mt-5 flex items-end gap-1.5" aria-hidden="true">
              {[38, 62, 45, 78, 56, 88, 70].map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height * 0.5}px` }}
                  className="w-full rounded-t-md bg-gradient-to-t from-brand-200 to-brand-500 transition-all duration-300 group-hover:from-brand-300 group-hover:to-brand-600"
                />
              ))}
            </div>
          </FeatureCard>
        </div>

        {/* Extra features strip */}
        <div className="mt-10 rounded-3xl border border-ink-200/70 bg-lavender-50 p-6 sm:p-7">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-700">
            <MessageSquareMore className="size-4" aria-hidden="true" />
            Also in the loop
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {extraFeatures.map((feature) => (
              <li
                key={feature}
                className="rounded-full border border-ink-200/70 bg-white px-3 py-1.5 text-xs font-medium text-ink-600"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
