import type { Metadata } from "next";

import { Section } from "@/components/layout/container";
import { ProjectCard, ProjectListing } from "@/components/project-card";
import { ContactBand } from "@/components/work/contact-band";
import { PageIntro } from "@/components/work/page-intro";
import { featuredProjects, openSourceProjects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI, web app and backend projects",
  description:
    "Projects by Arun Kumar: an AI agent platform, a business website, a trading research workspace and public code for web apps and AWS.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageIntro
        title="Work"
        lead="My own products, and public code you can read. Each page says what the project does and what is in it."
      />
      <Section id="products" title="My own products" className="pb-0 sm:pb-0">
        <ul className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <li key={project.slug} className="min-w-0">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
      <Section id="repositories" title="Public repositories" intro="The code for these is on GitHub.">
        <ProjectListing projects={openSourceProjects} title="ls ~/work/public" />
      </Section>
      <ContactBand
        title="Need something built?"
        text="Tell me what you want to make and what you have so far."
      />
    </>
  );
}
