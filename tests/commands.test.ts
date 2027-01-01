import { describe, expect, test } from "bun:test";

import { runCommand } from "@/components/home/commands";
import { initialState, terminalReducer } from "@/components/home/terminal-state";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

const text = (input: string) => runCommand(input).output.map((line) => line.text).join("\n");

describe("runCommand", () => {
  test("help lists every command, and each one works", () => {
    const labels = runCommand("help").output.map((line) => line.label?.split(" ")[0] ?? "");
    expect(labels).toEqual(["whoami", "services", "work", "stack", "contact", "open", "theme", "clear"]);
    for (const label of labels) expect(text(label)).not.toContain("not found");
  });

  test("ignores case and extra spaces", () => {
    expect(runCommand("  HELP ")).toEqual(runCommand("help"));
  });

  test("whoami and contact use the site details", () => {
    expect(text("whoami")).toContain(site.name);
    expect(runCommand("contact").output).toContainEqual({
      label: "email",
      text: site.email,
      href: `mailto:${site.email}`,
    });
  });

  test("services and work link every page", () => {
    expect(runCommand("services").output.map((l) => l.href)).toEqual(services.map((s) => `/services/${s.slug}`));
    expect(runCommand("work").output.map((l) => l.href).sort()).toEqual(projects.map((p) => `/work/${p.slug}`).sort());
  });

  test("open reaches every service and project by slug, id and name", () => {
    for (const { slug, command, name } of services) {
      for (const query of [slug, command, name]) {
        expect(runCommand(`open ${query}`).action).toEqual({ type: "navigate", href: `/services/${slug}` });
      }
    }
    for (const { slug, name } of projects) {
      for (const query of [slug, name]) {
        expect(runCommand(`open ${query}`).action).toEqual({ type: "navigate", href: `/work/${slug}` });
      }
    }
  });

  test("open accepts a page or part of a name", () => {
    expect(runCommand("open contact").action).toEqual({ type: "navigate", href: "/contact" });
    expect(runCommand("open gmail").action).toEqual({ type: "navigate", href: "/work/gmail-client" });
  });

  test("open explains missing, unknown and ambiguous names", () => {
    for (const input of ["open", "open nothing-like-this", "open s"]) {
      expect(runCommand(input).action).toBeUndefined();
      expect(runCommand(input).output.length).toBeGreaterThan(1);
    }
  });

  test("theme and clear return actions", () => {
    expect(runCommand("theme").action).toEqual({ type: "theme" });
    expect(runCommand("clear")).toEqual({ output: [], action: { type: "clear" } });
  });

  test("unknown commands point to help, including object property names", () => {
    for (const input of ["foo", "constructor", "__proto__"]) {
      expect(text(input)).toContain("command not found");
      expect(text(input)).toContain("help");
    }
    expect(runCommand("   ").output).toEqual([]);
  });
});

describe("terminalReducer", () => {
  const ran = ["stack", "work"].reduce(
    (state, input) => terminalReducer(state, { type: "printed", input, output: [] }),
    initialState,
  );
  const recall = (state: typeof ran, step: -1 | 1) => terminalReducer(state, { type: "recalled", step });

  test("arrows walk the history and stop at both ends", () => {
    const last = recall(ran, -1);
    const first = recall(last, -1);
    expect([last.value, first.value, recall(first, -1).value]).toEqual(["work", "stack", "stack"]);
    expect(recall(recall(first, 1), 1).value).toBe("");
  });

  test("clear empties the screen and keeps the history", () => {
    const cleared = terminalReducer(ran, { type: "cleared", input: "clear" });
    expect(cleared.entries).toEqual([]);
    expect(cleared.history).toEqual(["stack", "work", "clear"]);
  });
});
