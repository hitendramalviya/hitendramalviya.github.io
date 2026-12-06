import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  "primary" | "secondary" | "inverse" | "inverse-outline";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold transition-colors duration-200";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-canvas hover:bg-accent-ink",
  secondary: "border border-ink text-ink hover:bg-ink hover:text-canvas",
  inverse: "bg-on-ink text-ink hover:bg-on-ink-accent",
  "inverse-outline":
    "border border-on-ink-soft text-on-ink hover:border-on-ink hover:bg-on-ink/10",
};

/** Class string for anything that should look like a button (links, <button>). */
export function buttonClasses(
  variant: ButtonVariant = "primary",
  className?: string,
) {
  return cn(base, variants[variant], className);
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonClasses(variant, className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
