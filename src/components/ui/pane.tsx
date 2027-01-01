import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A terminal window: hard edge, title bar with a path. The one container shape
 * of the design system. Do not nest panes inside panes.
 */
export function Pane({
  title,
  aside,
  className,
  bodyClassName,
  children,
  ...props
}: Omit<ComponentProps<"div">, "title"> & {
  title: string;
  aside?: ReactNode;
  bodyClassName?: string;
}) {
  return (
    <div
      className={cn("flex min-w-0 flex-col overflow-hidden rounded-sm border-2 bg-card shadow-hard", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3 border-b-2 bg-secondary px-3 py-1.5 font-mono text-xs text-secondary-foreground">
        <span className="truncate">{title}</span>
        {aside ?? (
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 border border-border" />
            <span className="size-2.5 border border-border" />
            <span className="size-2.5 border border-border bg-primary" />
          </span>
        )}
      </div>
      <div className={cn("min-w-0 flex-1", bodyClassName)}>{children}</div>
    </div>
  );
}
