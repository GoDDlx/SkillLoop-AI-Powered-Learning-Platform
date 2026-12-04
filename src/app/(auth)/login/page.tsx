import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Log in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <PhasePlaceholder
      phase="Phase 2"
      title="Log in to SkillLoop"
      description="Authentication is delivered in Phase 2. The layout, session strategy and protected-route middleware are already planned, so this page will be replaced by a real credentials form rather than being rebuilt from scratch."
      upcoming={[
        "Sign in with email and password",
        "Signed, HTTP-only session cookies",
        "Forgot-password flow",
        "Redirect to /dashboard, /instructor or /admin by role",
      ]}
      secondaryHref="/register"
      secondaryLabel="See the register page"
    />
  );
}
