import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

interface SectionProps {
  id: string;
  /** Two-digit index shown beside the eyebrow, e.g. "01". */
  index: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Editorial section shell: a hairline rule, a numbered eyebrow in the left
 * column and the serif title on the right, with content below.
 */
export function Section({
  id,
  index,
  eyebrow,
  title,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-20 sm:py-28", className)}
    >
      <Container>
        <header className="grid gap-4 border-t border-line pt-6 md:grid-cols-[12rem_1fr] md:gap-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-accent-ink uppercase">
            <span className="text-ink-muted tabular-nums">{index}</span>
            <span aria-hidden="true" className="mx-2 text-line-strong">
              /
            </span>
            {eyebrow}
          </p>
          <h2
            id={headingId}
            className="max-w-3xl font-display text-3xl leading-[1.1] font-normal tracking-tight text-balance sm:text-[2.75rem]"
          >
            {title}
          </h2>
        </header>
        <div className="mt-12 md:mt-16">{children}</div>
      </Container>
    </section>
  );
}
