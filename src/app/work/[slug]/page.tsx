import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/layout/container";
import { Badge, TagList } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pane } from "@/components/ui/pane";
import { Breadcrumb } from "@/components/work/breadcrumb";
import { CheckList } from "@/components/work/check-list";
import { ContactBand } from "@/components/work/contact-band";
import { PageIntro } from "@/components/work/page-intro";
import { getProject, projects, type Project } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const WORK_CRUMB = { name: "Work", path: "/work" };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.name,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

function projectJsonLd(project: Project) {
  const links = [project.live, project.repo].filter((link) => link !== undefined);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: absoluteUrl(`/work/${project.slug}`),
    creator: { "@id": `${site.url}/#person` },
    keywords: project.tags.join(", "),
    ...(links.length > 0 ? { sameAs: links } : {}),
  };
}

function ProjectLinks({ live, repo }: Pick<Project, "live" | "repo">) {
  if (!live && !repo) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      {live ? (
        <Button asChild>
          <a href={live} target="_blank" rel="noopener noreferrer">
            Visit site <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      ) : null}
      {repo ? (
        <Button asChild variant="outline">
          <a href={repo} target="_blank" rel="noopener noreferrer">
            View code on GitHub <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      ) : null}
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const path = `/work/${project.slug}`;
  const relatedServices = services.filter(({ proof }) => proof.includes(project.slug));

  return (
    <>
      <PageIntro
        title={project.name}
        lead={project.summary}
        before={<Breadcrumb parent={WORK_CRUMB} current={{ name: project.name, path }} />}
        badge={project.status ? <Badge variant="status">{project.status}</Badge> : null}
      >
        <ProjectLinks live={project.live} repo={project.repo} />
      </PageIntro>

      <Container className="grid items-start gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="space-y-10">
          <section aria-labelledby="about-title">
            <h2 id="about-title" className="text-2xl font-extrabold sm:text-3xl">
              About the project
            </h2>
            <p className="mt-4 max-w-[62ch] text-lg">{project.about}</p>
          </section>
          <section aria-labelledby="tags-title">
            <h2 id="tags-title" className="text-2xl font-extrabold sm:text-3xl">
              Tools and topics
            </h2>
            <TagList tags={project.tags} className="mt-4" />
          </section>
          {relatedServices.length > 0 ? (
            <section aria-labelledby="services-title">
              <h2 id="services-title" className="text-2xl font-extrabold sm:text-3xl">
                Related services
              </h2>
              <ul className="mt-2">
                {relatedServices.map(({ slug, name }) => (
                  <li key={slug}>
                    <Link
                      href={`/services/${slug}`}
                      className="inline-flex min-h-11 items-center text-lg font-semibold underline underline-offset-4"
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
        <Pane title={`~/work/${project.slug}`} bodyClassName="p-5 sm:p-8">
          <h2 className="text-2xl font-extrabold sm:text-3xl">What is in it</h2>
          <CheckList items={project.highlights} className="mt-6 text-lg" />
        </Pane>
      </Container>

      <ContactBand
        title="Want something like this?"
        text="Tell me what you want to make and what you have so far."
      />
      <JsonLd data={projectJsonLd(project)} />
    </>
  );
}
