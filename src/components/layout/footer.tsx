import Link from "next/link";

import { Container } from "@/components/layout/container";
import { LocalTime } from "@/components/layout/local-time";
import { nav, site } from "@/content/site";

const links = [
  { label: "GitHub", href: site.social.github },
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "X", href: site.social.x },
  { label: "Blog", href: site.social.blog },
  { label: "Resume", href: site.resumeUrl },
];

/** Styled as a tmux status line. */
export function Footer() {
  return (
    <footer className="border-t-2">
      <Container className="grid gap-6 py-8 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xl font-extrabold">{site.name}</p>
          <p className="text-muted-foreground">
            {site.role}, {site.location}
          </p>
        </div>
        <ul className="flex flex-wrap items-start gap-x-1">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="me noopener noreferrer"
                className="flex min-h-11 items-center px-3 font-medium underline-offset-8 hover:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
      <div className="border-t-2 bg-primary text-primary-foreground">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 font-mono text-sm">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap">
              {[{ href: "/", label: "Home" }, ...nav].map(({ href, label }, i) => (
                <li key={href}>
                  <Link href={href} className="flex min-h-11 items-center pr-4 hover:underline">
                    {i}:{label.toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="py-2">
            <LocalTime /> · © {new Date().getFullYear()} {site.name}
          </p>
        </Container>
      </div>
    </footer>
  );
}
