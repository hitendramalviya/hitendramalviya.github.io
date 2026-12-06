import { person, site } from "@/content/profile";
import { Container } from "./ui/container";

export function Footer() {
  return (
    <footer className="bg-ink text-on-ink-soft [--focus-ring:var(--color-on-ink-accent)]">
      <Container className="flex flex-col justify-between gap-3 border-t border-on-ink/15 py-8 text-sm sm:flex-row">
        <p>
          © {new Date().getFullYear()} {person.name}
        </p>
        <p>
          Built with Next.js ·{" "}
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-ink underline decoration-on-ink-soft underline-offset-4 transition-colors duration-200 hover:decoration-on-ink-accent"
          >
            Source on GitHub
          </a>
        </p>
      </Container>
    </footer>
  );
}
