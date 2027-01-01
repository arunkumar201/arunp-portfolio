import { stack } from "@/content/about";
import { featuredProjects, openSourceProjects, projects } from "@/content/projects";
import { services } from "@/content/services";
import { formUrl, nav, site } from "@/content/site";

export type Line = {
  text: string;
  /** Short left-hand column, e.g. a command name. */
  label?: string;
  href?: string;
};

export type CommandAction = { type: "navigate"; href: string } | { type: "theme" } | { type: "clear" };

export type CommandResult = { output: Line[]; action?: CommandAction };

type Target = { name: string; href: string; aliases: string[] };

const HELP: Line[] = [
  { label: "whoami", text: "who I am" },
  { label: "services", text: "what you can hire me for" },
  { label: "work", text: "things I have built" },
  { label: "stack", text: "tools I use" },
  { label: "contact", text: "how to reach me" },
  { label: "open <name>", text: "go to a service, project or page" },
  { label: "theme", text: "switch light and dark" },
  { label: "clear", text: "empty this screen" },
];

const normalise = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

const targets: Target[] = [
  ...services.map(({ name, slug, command }) => ({
    name,
    href: `/services/${slug}`,
    aliases: [slug, command, normalise(name)],
  })),
  ...projects.map(({ name, slug }) => ({
    name,
    href: `/work/${slug}`,
    aliases: [slug, normalise(name)],
  })),
  ...nav.map(({ label, href }) => ({ name: label, href, aliases: [normalise(label)] })),
];

/** An exact alias wins. Otherwise every target containing the words matches. */
function findTargets(query: string): Target[] {
  const exact = targets.find(({ aliases }) => aliases.includes(query));
  if (exact) return [exact];
  return targets.filter(({ aliases }) => aliases.some((alias) => alias.includes(query)));
}

function open(query: string): CommandResult {
  if (!query) {
    return {
      output: [
        { text: "Add a name after open, for example: open zelvara" },
        { text: "Type services or work to see the names." },
      ],
    };
  }

  const matches = findTargets(query);
  const [match] = matches;

  if (!match) {
    return {
      output: [
        { text: `Nothing here is called "${query}".` },
        { text: "Type services or work to see the names." },
      ],
    };
  }
  if (matches.length > 1) {
    return {
      output: [
        { text: `"${query}" matches more than one thing. Pick one:` },
        ...matches.map(({ name, href }) => ({ text: name, href })),
      ],
    };
  }
  return {
    output: [{ text: `Opening ${match.name}` }],
    action: { type: "navigate", href: match.href },
  };
}

const commands = new Map<string, (args: string) => CommandResult>([
  ["help", () => ({ output: HELP })],
  [
    "whoami",
    () => ({
      output: [
        { text: site.name },
        { text: `${site.role}, ${site.location}` },
        { text: `${site.experience} of experience` },
      ],
    }),
  ],
  [
    "services",
    () => ({
      output: services.map(({ command, name, slug }) => ({
        label: command,
        text: name,
        href: `/services/${slug}`,
      })),
    }),
  ],
  [
    "work",
    () => ({
      output: [...featuredProjects, ...openSourceProjects].map(({ name, slug }) => ({
        text: name,
        href: `/work/${slug}`,
      })),
    }),
  ],
  ["stack", () => ({ output: stack.map(({ group, items }) => ({ label: group, text: items.join(", ") })) })],
  [
    "contact",
    () => ({
      output: [
        { label: "email", text: site.email, href: `mailto:${site.email}` },
        { label: "form", text: "Tell me about your project", href: formUrl },
        { label: "github", text: "arunkumar201", href: site.social.github },
        { label: "linkedin", text: "arunkumarp2020", href: site.social.linkedin },
      ],
    }),
  ],
  ["open", open],
  ["theme", () => ({ output: [{ text: "Theme switched." }], action: { type: "theme" } })],
  ["clear", () => ({ output: [], action: { type: "clear" } })],
]);

/** Turns typed text into lines to print and, at most, one thing to do. No side effects. */
export function runCommand(input: string): CommandResult {
  const [name = "", ...args] = normalise(input).split(" ");
  if (!name) return { output: [] };

  const command = commands.get(name);
  if (command) return command(args.join(" "));

  return {
    output: [{ text: `${name}: command not found` }, { text: "Type help to see what works here." }],
  };
}
