import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Pane } from "@/components/ui/pane";
import { CheckList } from "@/components/work/check-list";
import { ContactBand } from "@/components/work/contact-band";
import { PageIntro } from "@/components/work/page-intro";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Freelance AI and web development services",
  description:
    "Freelance development by Arun Kumar: AI agents, web apps, APIs, AWS serverless backends, data pipelines and scraping.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Services"
        lead="I build AI features, web apps and the backends behind them. Pick the one closest to your project to see what it covers."
      />
      <Container className="py-12 sm:py-16">
        <ul className="space-y-8">
          {services.map(({ slug, name, summary, includes }) => (
            <li key={slug}>
              <Pane
                title={`~/services/${slug}`}
                bodyClassName="grid gap-6 p-5 sm:p-8 md:grid-cols-2 md:gap-10"
              >
                <div className="flex flex-col items-start">
                  <h2 className="text-2xl font-extrabold sm:text-3xl">{name}</h2>
                  <p className="mt-4 text-lg text-muted-foreground">{summary}</p>
                  <Link
                    href={`/services/${slug}`}
                    className="mt-4 flex min-h-11 items-center font-semibold underline underline-offset-4"
                  >
                    More about {name}
                  </Link>
                </div>
                <CheckList items={includes} />
              </Pane>
            </li>
          ))}
        </ul>
      </Container>
      <ContactBand
        title="Not sure which one fits?"
        text="Describe the problem in your own words. We can work out the right shape together."
      />
    </>
  );
}
