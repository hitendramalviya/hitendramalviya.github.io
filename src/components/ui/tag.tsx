import { cn } from "@/lib/cn";

/** A list of small, quiet labels (skills, technologies). */
export function TagList({
  tags,
  label,
  className,
}: {
  tags: readonly string[];
  label: string;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}

export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-sm border border-line px-2.5 py-1 text-xs font-medium text-ink-soft">
      {children}
    </span>
  );
}
