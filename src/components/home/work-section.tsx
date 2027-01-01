import Link from "next/link";

import { Section } from "@/components/layout/container";
import { ProjectCard, ProjectListing } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { featuredProjects, openSourceProjects } from "@/content/projects";

export function WorkSection() {
  return (
    <Section id="work" title="Things I have built" intro="My own products first, then code you can read on GitHub.">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <li key={project.slug} className="min-w-0 md:first:col-span-2">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <ProjectListing projects={openSourceProjects} title="~/github: public repositories" />
      </div>
      <Button asChild variant="outline" className="mt-8">
        <Link href="/work">See all work</Link>
      </Button>
    </Section>
  );
}
