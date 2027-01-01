import { Section } from "@/components/layout/container";
import { Pane } from "@/components/ui/pane";
import { process as projectSteps } from "@/content/about";

/** The steps of a project, drawn as `git log --graph`, oldest first. */
export function ProcessLog() {
  return (
    <Section id="process" title="How a project runs">
      <Pane title="git log --graph --reverse" bodyClassName="p-5 sm:p-8">
        <ol>
          {projectSteps.map(({ hash, title, detail }) => (
            <li
              key={hash}
              className="relative border-l-2 pb-10 pl-6 last:border-transparent last:pb-0 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6 sm:pl-10"
            >
              <span
                aria-hidden="true"
                className="absolute -left-px top-1.5 size-4 -translate-x-1/2 border-2 bg-primary"
              />
              <p className="font-mono text-sm leading-7 text-muted-foreground">
                commit <span className="font-bold text-foreground">{hash}</span>
              </p>
              <div>
                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="mt-2 max-w-[56ch] text-muted-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Pane>
    </Section>
  );
}
