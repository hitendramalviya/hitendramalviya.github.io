import {
  ArrowUpRightIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-4 py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-edge bg-surface px-6 py-16 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.22),transparent_70%)]"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Looking for an engineering leader to scale your next-gen web
            platform?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-soft">
            I&rsquo;m always open to conversations about frontend architecture,
            engineering leadership, and what AI-native development can do for
            your organization. Let&rsquo;s talk.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:hitendramalviya@gmail.com"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
            >
              <MailIcon className="size-4" />
              Email me
            </a>
            <a
              href="https://www.linkedin.com/in/hitendra-malviya-38398918/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-edge bg-base/40 px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-faint hover:bg-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <LinkedInIcon className="size-4" />
              Connect on LinkedIn
              <ArrowUpRightIcon className="size-4" />
            </a>
            <a
              href="https://github.com/hitendramalviya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex size-11 items-center justify-center rounded-xl border border-edge text-soft transition-colors duration-200 hover:border-faint hover:text-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <GitHubIcon className="size-5" />
            </a>
            <a
              href="https://www.instagram.com/procodinghq/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-11 items-center justify-center rounded-xl border border-edge text-soft transition-colors duration-200 hover:border-faint hover:text-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <InstagramIcon className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
