import { Pane } from "@/components/ui/pane";
import { stack } from "@/content/about";

/** The stack, drawn like the output of `tree`. */
export function StackTree() {
  return (
    <Pane title="tree ~/stack" bodyClassName="bg-term p-5 font-mono text-sm text-term-foreground sm:p-8">
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map(({ group, items }) => (
          <li key={group}>
            <span className="font-bold text-term-prompt">{group}/</span>
            <ul className="mt-1">
              {items.map((item, index) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="shrink-0 text-term-muted">
                    {index === items.length - 1 ? "└──" : "├──"}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Pane>
  );
}
