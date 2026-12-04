import { Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { GithubMark, LinkedinMark, XMark } from "@/components/ui/SocialMarks";

const socials = [
  { label: "GitHub", href: "https://github.com", Icon: GithubMark },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedinMark },
  { label: "X (Twitter)", href: "https://twitter.com", Icon: XMark },
  { label: "Email", href: "mailto:hello@skillloop.dev", Icon: Mail },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-300">
      {/* Glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl"
      />
      <Container className="relative py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <BrandLogo tone="light" />
            <p className="mt-4 text-sm leading-relaxed text-ink-400">{siteConfig.description}</p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-ink-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-brand-600/20 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {siteConfig.footer.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-white">{group.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.label}`}>
                      <a
                        href={link.href}
                        className="text-sm text-ink-400 transition-colors duration-200 hover:text-brand-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-500">
            © {year} SkillLoop. Built as a BCA final-year project — Next.js, TypeScript, PostgreSQL & Prisma.
          </p>
          <p className="text-xs text-ink-500">
            Phase 1 · Foundation &amp; Landing Page
          </p>
        </div>
      </Container>
    </footer>
  );
}
