import { runCommand, type Line } from "@/components/home/commands";

export type Entry = { id: number; input: string; output: Line[] };

export type TerminalState = {
  entries: Entry[];
  history: string[];
  /** Position in history. Equal to history.length when typing something new. */
  cursor: number;
  value: string;
  nextId: number;
};

export type TerminalEvent =
  | { type: "typed"; value: string }
  | { type: "printed"; input: string; output: Line[] }
  | { type: "cleared"; input: string }
  | { type: "recalled"; step: -1 | 1 };

const transcript = ["whoami", "help"];

export const initialState: TerminalState = {
  entries: transcript.map((input, id) => ({ id, input, output: runCommand(input).output })),
  history: [],
  cursor: 0,
  value: "",
  nextId: transcript.length,
};

function remember(state: TerminalState, input: string): TerminalState {
  const history = input ? [...state.history, input] : state.history;
  return { ...state, history, cursor: history.length, value: "" };
}

export function terminalReducer(state: TerminalState, event: TerminalEvent): TerminalState {
  switch (event.type) {
    case "typed":
      return { ...state, value: event.value };
    case "printed":
      return {
        ...remember(state, event.input),
        entries: [...state.entries, { id: state.nextId, input: event.input, output: event.output }],
        nextId: state.nextId + 1,
      };
    case "cleared":
      return { ...remember(state, event.input), entries: [] };
    case "recalled": {
      const cursor = Math.min(Math.max(state.cursor + event.step, 0), state.history.length);
      if (cursor === state.cursor) return state;
      return { ...state, cursor, value: state.history[cursor] ?? "" };
    }
  }
}
