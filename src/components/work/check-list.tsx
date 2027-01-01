import { cn } from "@/lib/utils";

interface CheckListProps {
  items: readonly string[];
  className?: string;
}

/** Plain list with a terminal-style marker. */
export function CheckList({ items, className }: CheckListProps) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_1fr] gap-3">
          <span aria-hidden="true" className="mt-2 size-2.5 border-2 bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
