import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

interface ContactBandProps {
  title: string;
  text: string;
}

/** Full-width cobalt region that closes a page with one action. */
export function ContactBand({ title, text }: ContactBandProps) {
  return (
    <section aria-labelledby="contact-band-title" className="border-t-2 bg-accent text-accent-foreground">
      <Container className="flex flex-col items-start gap-6 py-12 sm:py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="contact-band-title" className="text-3xl font-extrabold sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-[55ch] text-lg">{text}</p>
        </div>
        {/* The default focus ring is cobalt in the light theme, so it is set here. */}
        <Button asChild className="shrink-0 focus-visible:outline-accent-foreground">
          <Link href="/contact">Start a project</Link>
        </Button>
      </Container>
    </section>
  );
}
