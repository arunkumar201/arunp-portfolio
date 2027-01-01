import { describe, expect, test } from "bun:test";

import { projects } from "../src/content/projects";
import { services } from "../src/content/services";

const slugs = (items: { slug: string }[]) => items.map((i) => i.slug);

describe("site content", () => {
  test("slugs are unique and URL safe", () => {
    for (const list of [slugs(projects), slugs(services)]) {
      expect(new Set(list).size).toBe(list.length);
      for (const slug of list) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  test("every service points to projects that exist", () => {
    const known = new Set(slugs(projects));
    for (const service of services) {
      for (const slug of service.proof) expect(known.has(slug)).toBe(true);
    }
  });

  test("external links use https", () => {
    for (const project of projects) {
      for (const url of [project.live, project.repo]) {
        if (url) expect(url.startsWith("https://")).toBe(true);
      }
    }
  });

  test("summaries fit in a search result", () => {
    for (const item of [...projects, ...services]) expect(item.summary.length).toBeLessThanOrEqual(160);
  });
});
