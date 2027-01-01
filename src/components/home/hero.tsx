import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-12 pt-12 sm:pb-16 sm:pt-20">
      <Container>
        <h1 id="hero-title" className="max-w-[18ch] text-[2.625rem] font-extrabold sm:text-6xl lg:text-7xl">
          I build{" "}
          <span className="whitespace-nowrap box-decoration-clone bg-primary px-2 text-primary-foreground">AI agents</span>{" "}
          and the web apps around them.
        </h1>
        <p className="mt-6 max-w-[56ch] text-lg text-muted-foreground sm:text-xl">
          I am {site.name}, a freelance developer in {site.location}. I build agents, web apps, APIs and
          AWS backends in TypeScript and Python.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild>
            <Link href="/contact">Start a project</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/work">See my work</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
