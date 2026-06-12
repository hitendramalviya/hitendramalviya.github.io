const links = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise", hideOnMobile: true },
  { href: "#work", label: "Work" },
  { href: "#leadership", label: "Leadership", hideOnMobile: true },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-edge bg-base/80 px-4 py-2.5 backdrop-blur-md sm:px-6"
      >
        <a
          href="#top"
          className="rounded-md font-display text-lg font-bold tracking-tight text-ink transition-colors duration-200 hover:text-glow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          HM<span className="text-glow">.</span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="flex items-center gap-1 sm:gap-2">
            {links.map((link) => (
              <li
                key={link.href}
                className={link.hideOnMobile ? "hidden sm:block" : undefined}
              >
                <a
                  href={link.href}
                  className="rounded-lg px-2.5 py-2 text-sm text-soft transition-colors duration-200 hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/resume"
            className="ml-1 inline-flex min-h-9 items-center rounded-lg bg-accent px-3.5 py-1.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
