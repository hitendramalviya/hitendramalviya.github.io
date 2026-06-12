const links = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#journey", label: "Journey" },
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
          className="rounded-md font-display text-lg font-bold tracking-tight text-ink transition-colors duration-200 hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
        >
          HM<span className="text-ember">.</span>
        </a>
        <ul className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-2.5 py-2 text-sm text-soft transition-colors duration-200 hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember sm:px-3"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
