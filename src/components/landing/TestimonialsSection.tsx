import { Quote, Star } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Testimonial } from "@/types";

const testimonials: Testimonial[] = [
  {
    quote:
      "I had watched Python tutorials for a year and still couldn't build anything. The eight-week roadmap gave me one small project per week — by week six I had a dashboard in my internship interview.",
    name: "Priya Thapa",
    program: "BCA · 6th semester",
    result: "Data analyst intern",
  },
  {
    quote:
      "The AI mentor is the part I didn't expect to use daily. It reads the same lesson I just read and explains the confusing half in three lines, using my own dataset.",
    name: "Aayush Sharma",
    program: "BSc CSIT · 4th semester",
    result: "3 courses completed",
  },
  {
    quote:
      "As an instructor I can finally see who is stuck before the assignment deadline. Submission review plus per-lesson analytics cut my grading time in half.",
    name: "Sneha Karki",
    program: "Instructor · Web Development",
    result: "142 students tracked",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section bg-lavender-50">
      <Container>
        <SectionHeading
          eyebrow="Learner stories"
          title="Loved by students who were tired of tutorial hell"
          description="Sample stories from the SkillLoop design pilot — real testimonials will replace these once the platform opens to your college."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              className="group flex h-full min-w-0 flex-col justify-between rounded-3xl border border-ink-200/70 bg-white p-6 shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-warning-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote className="size-6 text-brand-200 transition-colors group-hover:text-brand-300" aria-hidden="true" />
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-ink-600">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-4">
                <Avatar name={testimonial.name} index={index} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink-900">{testimonial.name}</p>
                  <p className="truncate text-[11px] text-ink-400">{testimonial.program}</p>
                </div>
                <span className="ml-auto shrink-0 rounded-full bg-success-50 px-2.5 py-1 text-[10px] font-semibold text-success-700">
                  {testimonial.result}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
