/**
 * Shared TypeScript contracts for SkillLoop.
 * Phase 1 only needs landing-page + roadmap types, but these are written
 * so later phases (courses, dashboards, AI) can reuse them.
 */

export type Role = "STUDENT" | "INSTRUCTOR" | "ADMIN";

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  hint?: string;
}

export interface RoadmapWeek {
  id: string;
  week: number;
  title: string;
  focus: string;
  goal: string;
  hours: number;
  skills: string[];
  modules: string[];
  project: string;
  course: string;
  completed: boolean;
}

export interface RoadmapPlan {
  learner: string;
  currentSkill: string;
  careerGoal: string;
  level: string;
  dailyTime: string;
  durationWeeks: number;
  weeks: RoadmapWeek[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  program: string;
  result: string;
}
