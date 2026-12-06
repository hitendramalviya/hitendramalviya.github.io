import { person } from "@/content/profile";
import { Container } from "./ui/container";

const links = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise", hideOnMobile: true },
  { href: "#work", label: "Work" },
  { href: "#leadership", label: "Leadership", hideOnMobile: true },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-sm">
      <Container>
        <nav
          aria-label="Primary"
          className="flex h-16 items-center justify-between gap-4"
        >
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight"
          >
            <span className="hidden sm:inline">{person.name}</span>
            <span className="sm:hidden">{person.initials}</span>
          </a>
          <div className="flex items-center gap-1 sm:gap-2">
            <ul className="flex items-center">
              {links.map((link) => (
                <li
                  key={link.href}
                  className={link.hideOnMobile ? "hidden md:block" : undefined}
                >
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center px-2.5 text-sm text-ink-soft transition-colors duration-200 hover:text-ink sm:px-3"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="/resume"
              className="ml-1 inline-flex min-h-10 items-center rounded-sm border border-ink px-3.5 text-sm font-semibold transition-colors duration-200 hover:bg-ink hover:text-canvas"
            >
              Resume
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}
