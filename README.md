# arunp-portfolio

Freelance portfolio of Arun Kumar. Next.js (App Router), React, Tailwind CSS and
shadcn/ui style components, run with [Bun](https://bun.sh).

```bash
bun install
bun run dev      # http://localhost:3000
bun run check    # lint, types, tests, production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/content/` | All text and links. Edit here to add a project or service. |
| `src/app/globals.css` | Design tokens for light and dark. |
| `src/components/ui/` | Primitives: button, card, badge, pane. |
| `src/components/layout/` | Header, footer, section, theme toggle. |
| `src/app/` | Pages, sitemap, robots, social image. |

Adding an entry to `src/content/projects.ts` creates its page and sitemap URL.
Only add claims that have a public source.
