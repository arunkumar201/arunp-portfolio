import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)} {...props} />;
}

/** A page section with its heading. `id` doubles as the anchor target. */
export function Section({
  id,
  title,
  intro,
  className,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-14 sm:py-20", className)}>
      <Container>
        <h2 id={`${id}-title`} className="text-3xl font-extrabold sm:text-5xl">
          {title}
        </h2>
        {intro ? <p className="mt-4 max-w-[62ch] text-lg text-muted-foreground">{intro}</p> : null}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
