import type { ComponentType } from "react";
import { type SocialNetwork, socials } from "@/content/profile";
import { cn } from "@/lib/cn";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  type IconProps,
} from "./icons";

const icons: Record<SocialNetwork, ComponentType<IconProps>> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
};

/** Icon-only links to every social profile in the content module. */
export function SocialLinks({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <ul
      aria-label="Social profiles"
      className={cn("flex items-center gap-1", className)}
    >
      {socials.map(({ network, label, href }) => {
        const Icon = icons[network];
        return (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={cn(
                "flex size-11 items-center justify-center rounded-sm transition-colors duration-200",
                tone === "light"
                  ? "text-ink-muted hover:bg-sunken hover:text-ink"
                  : "text-on-ink-soft hover:bg-on-ink/10 hover:text-on-ink",
              )}
            >
              <Icon className="size-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
