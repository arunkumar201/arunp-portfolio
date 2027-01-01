import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Pane } from "@/components/ui/pane";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Page not found" };

const LINKS = [
  { href: "/", command: "cd ~", label: "Home" },
  { href: "/work", command: "cd ~/work", label: "Work" },
  { href: "/contact", command: "cd ~/contact", label: "Contact" },
] as const;

export default function NotFound() {
  return (
    <Container className="max-w-3xl py-14 sm:py-24">
      <Pane title={`${site.handle}@portfolio`} bodyClassName="bg-term p-5 text-term-foreground sm:p-8">
        <h1 className="font-mono text-2xl font-bold sm:text-4xl">command not found</h1>
        <p className="mt-4 text-lg">There is no page at this address. Try one of these.</p>
        <ul className="mt-6 font-mono">
          {LINKS.map(({ href, command, label }) => (
            <li key={href}>
              {/* The default focus ring is too dark for this pane in the light theme. */}
              <Link
                href={href}
                className="group flex min-h-11 flex-wrap items-center gap-x-4 focus-visible:outline-term-prompt"
              >
                <span aria-hidden="true" className="text-term-muted">
                  <span className="text-term-prompt">$</span> {command}
                </span>
                <span className="underline underline-offset-4 group-hover:text-term-prompt">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Pane>
    </Container>
  );
}
