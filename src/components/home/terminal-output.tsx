import Link from "next/link";

import type { Line } from "@/components/home/commands";
import type { Entry } from "@/components/home/terminal-state";

const linkClass =
  "inline-block py-0.5 underline decoration-term-muted underline-offset-4 hover:decoration-term-prompt focus-visible:outline-term-prompt";

function LineText({ text, href }: Line) {
  if (!href) return text;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {text}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={linkClass}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {text}
    </a>
  );
}

function OutputLine({ line }: { line: Line }) {
  if (!line.label) {
    return (
      <p>
        <LineText {...line} />
      </p>
    );
  }
  return (
    <p className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-2">
      <span className="text-term-ok">{line.label}</span>
      <span>
        <LineText {...line} />
      </span>
    </p>
  );
}

export function TerminalEntry({ entry }: { entry: Entry }) {
  return (
    <div className="mb-4">
      <p>
        <span aria-hidden="true" className="text-term-prompt">
          ${" "}
        </span>
        {entry.input}
      </p>
      {entry.output.map((line) => (
        <OutputLine key={`${line.label ?? ""}:${line.text}`} line={line} />
      ))}
    </div>
  );
}
