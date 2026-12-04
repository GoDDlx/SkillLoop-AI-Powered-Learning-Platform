import type { Metadata } from "next";
import { Hero } from "@/components/landing/Hero";
import { StatsSection } from "@/components/landing/StatsSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { RoadmapSection } from "@/components/landing/RoadmapSection";
import { AICopilotSection } from "@/components/landing/AICopilotSection";
import { RolesSection } from "@/components/landing/RolesSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { CTASection } from "@/components/landing/CTASection";

export const metadata: Metadata = {
  title: { absolute: "SkillLoop — Turn your career goal into a weekly learning loop" },
  description:
    "AI-powered learning platform for students: personalised 8-week roadmaps, project-based courses, an AI mentor, study groups and a portfolio that proves your skills.",
  alternates: { canonical: "/" },
};

/**
 * Landing page composition.
 * Each section is an independent component so a section can be reordered,
 * A/B tested or reused without touching the others.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <FeaturesSection />
      <RoadmapSection />
      <AICopilotSection />
      <RolesSection />
      <HowItWorks />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
