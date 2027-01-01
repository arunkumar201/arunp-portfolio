import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { Container, Section } from "@/components/layout/container";
import { ProjectCard } from "@/components/project-card";
import { TagList } from "@/components/ui/badge";
import { Pane } from "@/components/ui/pane";
import { Breadcrumb } from "@/components/work/breadcrumb";
import { CheckList } from "@/components/work/check-list";
import { ContactBand } from "@/components/work/contact-band";
import { PageIntro } from "@/components/work/page-intro";
import { getProject } from "@/content/projects";
import { getService, services, type Service } from "@/content/services";
import { site } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const SERVICES_CRUMB = { name: "Services", path: "/services" };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seoName,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.seoName,
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": `${site.url}/#person` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const proofProjects = service.proof.flatMap((slug) => getProject(slug) ?? []);

  return (
    <>
      <PageIntro
        title={service.name}
        lead={service.summary}
        before={<Breadcrumb parent={SERVICES_CRUMB} current={{ name: service.name, path }} />}
      />

      <Container className="grid items-start gap-10 pt-12 sm:pt-16 lg:grid-cols-2">
        <Pane title={`~${path}`} bodyClassName="p-5 sm:p-8">
          <h2 className="text-2xl font-extrabold sm:text-3xl">What I can build</h2>
          <CheckList items={service.includes} className="mt-6 text-lg" />
        </Pane>
        <div className="space-y-10">
          <section aria-labelledby="fit-title">
            <h2 id="fit-title" className="text-2xl font-extrabold sm:text-3xl">
              A good fit if
            </h2>
            <CheckList items={service.goodFit} className="mt-4 text-lg" />
          </section>
          <section aria-labelledby="tools-title">
            <h2 id="tools-title" className="text-2xl font-extrabold sm:text-3xl">
              Tools I use for this
            </h2>
            <TagList tags={service.tools} className="mt-4" />
          </section>
        </div>
      </Container>

      {proofProjects.length > 0 ? (
        <Section id="proof" title="Work that shows this">
          <ul className="grid gap-6 md:grid-cols-2">
            {proofProjects.map((project) => (
              <li key={project.slug} className="min-w-0">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <ContactBand
        title="Have a project like this?"
        text="Tell me what you want to make and what you have so far."
      />
      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
