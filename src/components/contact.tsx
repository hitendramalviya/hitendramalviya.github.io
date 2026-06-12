import { ArrowUpRightIcon, GitHubIcon, InstagramIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-4 py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-edge bg-surface px-6 py-16 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_at_bottom,rgba(237,91,45,0.18),transparent_70%)]"
        />
        <div className="relative">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Let&rsquo;s build something great together
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-soft">
            Whether it&rsquo;s architecture, mentorship, or exploring what AI
            can do for your engineering team — I&rsquo;m always happy to
            connect and exchange ideas.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/hitendra-malviya-38398918/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-ember px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ember-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              Connect on LinkedIn
              <ArrowUpRightIcon className="size-4" />
            </a>
            <a
              href="https://github.com/hitendramalviya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex size-11 items-center justify-center rounded-xl border border-edge text-soft transition-colors duration-200 hover:border-faint hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
            >
              <GitHubIcon className="size-5" />
            </a>
            <a
              href="https://www.instagram.com/procodinghq/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-11 items-center justify-center rounded-xl border border-edge text-soft transition-colors duration-200 hover:border-faint hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
            >
              <InstagramIcon className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
