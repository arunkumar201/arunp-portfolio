import { ServiceList } from "@/components/home/service-list";
import { Terminal } from "@/components/home/terminal";
import { Container } from "@/components/layout/container";
import { Pane } from "@/components/ui/pane";
import { site } from "@/content/site";

/** Two panes that share one edge and one shadow, like a tmux split. */
export function Workspace() {
  return (
    <section aria-labelledby="services-title" className="pb-14 sm:pb-20">
      <Container>
        <h2 id="services-title" className="sr-only">
          Services
        </h2>
        <div className="grid grid-cols-[minmax(0,1fr)] rounded-sm shadow-hard lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Pane
            title={`${site.handle}@portfolio: ~`}
            className="bg-term text-term-foreground shadow-none"
          >
            <Terminal />
          </Pane>
          <Pane title="~/services" className="border-t-0 shadow-none lg:border-l-0 lg:border-t-2">
            <ServiceList />
          </Pane>
        </div>
      </Container>
    </section>
  );
}
