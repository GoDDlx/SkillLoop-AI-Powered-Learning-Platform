import { ArrowRight, Bot, Check, Quote, SendHorizonal, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const capabilities = [
  "Explains a concept at the level you actually are",
  "Generates practice quizzes from the lesson you just read",
  "Reviews your code and points at the exact line to fix",
  "Summarises feedback so you know the next single step",
];

export function AICopilotSection() {
  return (
    <section id="ai-copilot" className="section bg-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <div className="min-w-0">
            <SectionHeading
              align="left"
              eyebrow="AI learning assistant"
              title={
                <>
                  A tutor that remembers <span className="text-gradient">your whole loop</span>
                </>
              }
              description="Generic chatbots forget your context. SkillLoop's assistant is grounded in your enrolled lessons, your roadmap week and your past attempts — so every answer moves you forward instead of sideways."
            />

            <ul className="mt-8 space-y-3.5">
              {capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700"
                    aria-hidden="true"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-ink-600">{capability}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/register" iconRight={<ArrowRight className="size-4" />}>
                Try the assistant
              </ButtonLink>
              <ButtonLink href="#roadmap" variant="ghost" size="md">
                See how it plans
              </ButtonLink>
            </div>

            <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-ink-400">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success-500" aria-hidden="true" />
              API keys stay server-side, every request is validated with Zod and rate-limited per user. No prompts teach
              the model to leak another student&apos;s work.
            </p>

            <figure className="mt-8 max-w-md rounded-2xl border border-ink-200/70 bg-lavender-50 p-4">
              <Quote className="size-4 text-brand-400" aria-hidden="true" />
              <blockquote className="mt-2 text-xs leading-relaxed text-ink-600">
                &ldquo;It explained joins using my own project tables. That finally clicked.&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-[10.5px] font-semibold text-ink-400">
                — Priya, BCA 6th semester
              </figcaption>
            </figure>
          </div>

          {/* Chat mock */}
          <div className="relative min-w-0">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-brand-gradient opacity-[0.10] blur-2xl"
            />
            <div className="overflow-hidden rounded-3xl border border-ink-200/70 bg-white shadow-lift">
              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-ink-100 bg-lavender-50 px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="relative grid size-9 place-items-center rounded-xl bg-brand-gradient text-white">
                    <Bot className="size-4" aria-hidden="true" />
                    <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-success-500 ring-2 ring-white" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink-900">SkillLoop Mentor</p>
                    <p className="text-[11px] text-ink-400">Knows: Week 3 · Data cleaning</p>
                  </div>
                </div>
                <Badge tone="success" withDot>
                  Online
                </Badge>
              </div>

              {/* Messages */}
              <div className="space-y-4 px-5 py-5">
                <div className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-brand-600 px-4 py-2.5 text-sm text-white shadow-sm">
                    I keep getting an error when I fill missing values in Pandas. Can you help?
                  </p>
                </div>

                <div className="flex min-w-0 gap-2.5">
                  <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 max-w-[88%] space-y-2 rounded-2xl rounded-bl-sm border border-ink-100 bg-white px-4 py-3 text-sm leading-relaxed text-ink-600 shadow-soft">
                    <p>
                      Most likely your column is <code className="rounded bg-ink-100 px-1 text-[12px] text-brand-700">object</code>{" "}
                      dtype, so <code className="rounded bg-ink-100 px-1 text-[12px] text-brand-700">fillna</code> with a
                      number silently fails.
                    </p>
                    <p className="font-medium text-ink-800">Try this order:</p>
                    <pre className="overflow-x-auto rounded-xl bg-ink-950 p-3 text-[11.5px] leading-relaxed text-brand-100">
                      <code>{`df["price"] = pd.to_numeric(df["price"], errors="coerce")
df["price"] = df["price"].fillna(df["price"].median())`}</code>
                    </pre>
                    <p className="text-xs text-ink-500">
                      Want a 5-question quiz on dtype conversion to lock it in?
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pl-9">
                  {["Yes, quiz me", "Explain fillna again", "Show another example"].map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-[11px] font-semibold text-brand-700"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="border-t border-ink-100 bg-white px-4 py-3">
                <div className="flex items-center gap-2 rounded-full border border-ink-200 bg-ink-50 px-4 py-2">
                  <span className="flex-1 text-xs text-ink-400">Ask anything about Week 3…</span>
                  <span className="grid size-7 place-items-center rounded-full bg-brand-600 text-white opacity-60">
                    <SendHorizonal className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-ink-300">
                  <Zap className="size-3" aria-hidden="true" /> Live chat connects in Phase 5 (rate-limited API route)
                </p>
              </div>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}
