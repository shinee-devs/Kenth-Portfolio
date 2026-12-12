import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

/** Cached so the footer stays static while still showing the current year. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

interface FooterProps {
  name: string;
  initials: string;
}

const explore = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Certificates", href: "/#certifications" },
  { label: "Badges", href: "/#badges" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Contact", href: "/#contact" },
];

const heading = "font-mono text-xs uppercase tracking-[0.18em] text-accent";

export function Footer({ name, initials }: FooterProps) {
  return (
    <footer className="relative border-t border-line bg-background/70 pb-8 pt-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-12">
          <div>
            <Link
              href="/#home"
              aria-label={`${name}, back to the top of the home page`}
              className="inline-grid size-11 place-items-center rounded-lg bg-primary/15 font-display font-bold text-accent transition hover:bg-primary hover:text-white"
            >
              {initials}
            </Link>
            <p className="mt-5 max-w-xs font-serif text-2xl italic leading-snug text-ink">
              Thanks for stopping by.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sm text-muted transition hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © <CopyrightYear /> {name}. All rights reserved.
          </p>
          <a
            href="#main"
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-line bg-white/5 px-4 text-sm font-medium text-ink transition hover:border-accent hover:bg-white/10 sm:self-auto"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
