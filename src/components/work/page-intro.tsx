import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";

interface PageIntroProps {
  title: string;
  lead?: string;
  /** Sits above the title, e.g. a breadcrumb. */
  before?: ReactNode;
  /** Sits beside the title, e.g. a status badge. */
  badge?: ReactNode;
  children?: ReactNode;
}

/** Top of a page: the only h1, with an optional lead and extra content. */
export function PageIntro({ title, lead, before, badge, children }: PageIntroProps) {
  return (
    <Container className="pt-8 sm:pt-12">
      {before}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        <h1 className="min-w-0 text-4xl font-extrabold sm:text-6xl">{title}</h1>
        {badge}
      </div>
      {lead ? <p className="mt-5 max-w-[62ch] text-lg text-muted-foreground sm:text-xl">{lead}</p> : null}
      {children}
    </Container>
  );
}
