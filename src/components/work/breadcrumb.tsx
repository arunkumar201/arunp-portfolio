import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { absoluteUrl } from "@/lib/seo";

interface Crumb {
  name: string;
  path: string;
}

interface BreadcrumbProps {
  parent: Crumb;
  current: Crumb;
}

/** Link back to the parent list, plus the matching BreadcrumbList data. */
export function Breadcrumb({ parent, current }: BreadcrumbProps) {
  const trail = [{ name: "Home", path: "/" }, parent, current];

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 font-mono text-sm">
        <li>
          <Link href={parent.path} className="flex min-h-11 items-center underline underline-offset-4">
            {parent.name}
          </Link>
        </li>
        <li className="flex min-w-0 items-center gap-2 text-muted-foreground">
          <span aria-hidden="true">/</span>
          <span aria-current="page">{current.name}</span>
        </li>
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map(({ name, path }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: absoluteUrl(path),
          })),
        }}
      />
    </nav>
  );
}
