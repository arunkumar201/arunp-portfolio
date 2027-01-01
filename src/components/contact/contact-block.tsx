import { FormButton } from "@/components/contact/form-button";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

// The default ring is cobalt in the light theme, so it needs its own colour here.
const ringOnAccent = "focus-visible:outline-accent-foreground";

/** Full-width cobalt region that asks for contact. Use once per page. */
export function ContactBlock() {
  return (
    <section
      id="start"
      aria-labelledby="start-title"
      className="border-y-2 bg-accent py-16 text-accent-foreground sm:py-24"
    >
      <Container>
        <h2 id="start-title" className="max-w-[16ch] text-4xl font-extrabold sm:text-6xl">
          Tell me what you want to build.
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg text-accent-muted">
          Write a few lines on the problem, who it is for and what exists today.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <FormButton className={ringOnAccent}>Open the contact form</FormButton>
          <Button asChild variant="outline" className={ringOnAccent}>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
