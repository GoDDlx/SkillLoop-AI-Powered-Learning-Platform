import type { Metadata } from "next";
import { PhasePlaceholder } from "@/components/layout/PhasePlaceholder";

export const metadata: Metadata = {
  title: "Create your account",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <PhasePlaceholder
      phase="Phase 2"
      title="Student & instructor registration"
      description="The landing page is live, but accounts are created in Phase 2 together with Auth.js, bcrypt password hashing and role-based access control. Until then this route exists so the call-to-action buttons never dead-end."
      upcoming={[
        "Register as a student or apply as an instructor",
        "Secure password hashing with bcrypt",
        "Email + password login through Auth.js",
        "Role-based redirects to the correct dashboard",
        "Protected routes with server-side session checks",
      ]}
      secondaryHref="/login"
      secondaryLabel="See the login page"
    />
  );
}
