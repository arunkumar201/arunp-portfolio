"use client";

import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useReducer } from "react";

import { runCommand } from "@/components/home/commands";
import { initialState, terminalReducer } from "@/components/home/terminal-state";

/** Connects the pure command logic to the router and the theme. */
export function useTerminal() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [state, dispatch] = useReducer(terminalReducer, initialState);

  function run(raw: string) {
    const input = raw.trim();
    const { output, action } = runCommand(input);

    if (action?.type === "clear") {
      dispatch({ type: "cleared", input });
      return;
    }
    dispatch({ type: "printed", input, output });
    if (action?.type === "theme") setTheme(resolvedTheme === "dark" ? "light" : "dark");
    if (action?.type === "navigate") router.push(action.href);
  }

  return {
    entries: state.entries,
    value: state.value,
    run,
    type: (value: string) => dispatch({ type: "typed", value }),
    recall: (step: -1 | 1) => dispatch({ type: "recalled", step }),
  };
}
