export function Footer() {
  return (
    <footer className="border-t border-edge px-4 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-sm text-faint sm:flex-row">
        <p>© {new Date().getFullYear()} Hitendra Malviya</p>
        <p>
          Built with Next.js · Hosted on{" "}
          <a
            href="https://github.com/hitendramalviya/hitendramalviya.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-soft underline-offset-4 transition-colors duration-200 hover:text-glow hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            GitHub Pages
          </a>
        </p>
      </div>
    </footer>
  );
}
