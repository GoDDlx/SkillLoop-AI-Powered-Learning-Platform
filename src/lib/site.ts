/**
 * Site-wide configuration: brand, navigation and footer links.
 * Keeping this in one place means the navbar, footer and any future
 * dashboard shell all read from a single source of truth.
 */

export const siteConfig = {
  name: "SkillLoop",
  tagline: "Learn. Build. Loop back better.",
  description:
    "SkillLoop is an AI-powered learning platform that turns your career goal into a week-by-week roadmap of courses, projects and AI mentorship.",
  url: "http://localhost:3000",
  locale: "en_US",
  nav: [
    { label: "Features", href: "#features" },
    { label: "AI Roadmap", href: "#roadmap" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Who it's for", href: "#roles" },
    { label: "FAQ", href: "#faq" },
  ],
  footer: [
    {
      title: "Platform",
      links: [
        { label: "Features", href: "#features" },
        { label: "AI Roadmap", href: "#roadmap" },
        { label: "Courses", href: "#features" },
        { label: "Study groups", href: "#features" },
        { label: "Portfolio", href: "#features" },
      ],
    },
    {
      title: "For learners",
      links: [
        { label: "Student dashboard", href: "#roles" },
        { label: "Achievements", href: "#features" },
        { label: "AI assistant", href: "#ai-copilot" },
        { label: "How it works", href: "#how-it-works" },
      ],
    },
    {
      title: "For educators",
      links: [
        { label: "Instructor tools", href: "#roles" },
        { label: "Admin analytics", href: "#roles" },
        { label: "Create a course", href: "/register" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", href: "#faq" },
        { label: "Privacy", href: "#faq" },
        { label: "Terms", href: "#faq" },
        { label: "Contact", href: "#faq" },
      ],
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
