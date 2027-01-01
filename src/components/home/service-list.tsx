import Link from "next/link";

import { services } from "@/content/services";

export function ServiceList() {
  return (
    <ul className="flex h-full flex-col divide-y-2 divide-rule">
      {services.map(({ slug, name, summary }) => (
        <li key={slug} className="grow">
          <Link
            href={`/services/${slug}`}
            className="group block h-full px-4 py-3.5 hover:bg-muted focus-visible:-outline-offset-3"
          >
            <span className="block text-lg font-bold underline-offset-4 group-hover:underline">{name}</span>
            <span className="block text-sm text-muted-foreground">{summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
