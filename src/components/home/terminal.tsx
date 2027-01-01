"use client";

import { useEffect, useRef, type FormEvent, type KeyboardEvent } from "react";

import { TerminalEntry } from "@/components/home/terminal-output";
import { initialState } from "@/components/home/terminal-state";
import { useTerminal } from "@/components/home/use-terminal";

const chips = ["help", "services", "work", "stack", "contact", "theme", "clear"];

export function Terminal() {
  const { entries, value, run, type, recall } = useTerminal();
  const output = useRef<HTMLDivElement>(null);

  // Moves only this box, never the page. The first transcript stays at its top.
  useEffect(() => {
    if (entries === initialState.entries) return;
    output.current?.scrollTo({ top: output.current.scrollHeight });
  }, [entries]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    run(value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    recall(event.key === "ArrowUp" ? -1 : 1);
  }

  return (
    <div className="flex h-full min-w-0 flex-col font-mono text-sm">
      <div
        ref={output}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        tabIndex={0}
        className="h-96 overflow-y-auto overscroll-contain p-4 wrap-anywhere focus-visible:-outline-offset-3 focus-visible:outline-term-prompt lg:h-0 lg:min-h-96 lg:grow"
      >
        {entries.map((entry) => (
          <TerminalEntry key={entry.id} entry={entry} />
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t-2 border-term-muted px-4 focus-within:border-term-prompt"
      >
        <label htmlFor="terminal-input" className="sr-only">
          Type a command, for example help
        </label>
        <span aria-hidden="true" className="text-base text-term-prompt">
          $
        </span>
        <input
          id="terminal-input"
          type="text"
          value={value}
          onChange={(event) => type(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type a command"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          className="min-h-12 w-full min-w-0 bg-transparent text-base caret-term-prompt placeholder:text-term-muted focus-visible:-outline-offset-3 focus-visible:outline-term-prompt"
        />
      </form>

      <ul aria-label="Commands to try" className="flex flex-wrap gap-2 px-4 pb-4 pt-1">
        {chips.map((chip) => (
          <li key={chip}>
            <button
              type="button"
              onClick={() => run(chip)}
              className="min-h-11 min-w-11 cursor-pointer rounded-sm border-2 border-term-muted px-3 hover:border-term-prompt hover:text-term-prompt focus-visible:outline-term-prompt"
            >
              {chip}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
