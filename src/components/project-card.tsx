import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Badge, TagList } from "@/components/ui/badge";
import { Pane } from "@/components/ui/pane";
import type { Project } from "@/content/projects";

/** Large card for Arun's own products. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Pane title={`~/work/${project.slug}`} className="h-full" bodyClassName="flex flex-col gap-4 p-5">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-2xl font-extrabold">
          <Link href={`/work/${project.slug}`} className="underline-offset-4 hover:underline">
            {project.name}
          </Link>
        </h3>
        {project.status ? <Badge variant="status">{project.status}</Badge> : null}
      </div>
      <p className="text-muted-foreground">{project.summary}</p>
      <TagList tags={project.tags} />
      <div className="mt-auto flex flex-wrap gap-x-5 pt-2 font-semibold">
        <Link href={`/work/${project.slug}`} className="flex min-h-11 items-center underline underline-offset-4">
          Read about {project.name}
        </Link>
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-1 underline underline-offset-4"
          >
            Visit site <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </Pane>
  );
}

/** Compact listing, like `ls -l`, for public repositories. */
export function ProjectListing({ projects, title }: { projects: Project[]; title: string }) {
  return (
    <Pane title={title}>
      <ul className="divide-y-2 divide-rule">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/work/${project.slug}`}
              className="group grid gap-1 px-4 py-4 hover:bg-muted sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6"
            >
              <span className="font-bold underline-offset-4 group-hover:underline">{project.name}</span>
              <span>
                <span className="block">{project.summary}</span>
                <span className="mt-1 block font-mono text-xs text-muted-foreground">
                  {project.tags.join(" / ")}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Pane>
  );
}
