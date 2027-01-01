import Link from "next/link";

import { Container } from "@/components/layout/container";
import { NavLinks } from "@/components/layout/nav-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 bg-background">
      <Container className="flex flex-wrap items-center justify-between gap-x-2 py-2 sm:gap-x-4">
        <Link href="/" className="flex min-h-11 items-center font-mono text-xs font-bold sm:text-sm">
          <span aria-hidden="true">
            {site.handle}@portfolio<span className="text-muted-foreground">:~$</span>
            <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-primary motion-safe:animate-pulse" />
          </span>
          <span className="sr-only">{site.name}, home</span>
        </Link>
        <NavLinks className="order-last -mx-2 w-full sm:order-none sm:mx-0 sm:w-auto" />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="px-2 sm:px-3">
            <Link href="/contact">Start a project</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}
