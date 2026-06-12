import Image from "next/image";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "./icons";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-20 pt-32 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,rgba(237,91,45,0.16),transparent_65%)]"
      />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
        <div className="rounded-full bg-gradient-to-br from-ember to-amber p-[3px]">
          <Image
            src="/me.jpg"
            alt="Portrait of Hitendra Malviya"
            width={144}
            height={144}
            priority
            className="size-32 rounded-full border-4 border-base object-cover sm:size-36"
          />
        </div>
        <p className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-amber">
          Engineering Leader · JavaScript Expert · Mentor
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl">
          Hitendra Malviya
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">
          Building elegant, scalable web platforms for over 15 years — and
          helping the engineers behind them grow even further.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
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
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-edge bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-faint hover:bg-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
          >
            View GitHub
            <ArrowUpRightIcon className="size-4" />
          </a>
        </div>
        <ul className="mt-10 flex items-center gap-2" aria-label="Social profiles">
          {[
            {
              href: "https://www.linkedin.com/in/hitendra-malviya-38398918/",
              label: "LinkedIn",
              Icon: LinkedInIcon,
            },
            {
              href: "https://github.com/hitendramalviya",
              label: "GitHub",
              Icon: GitHubIcon,
            },
            {
              href: "https://www.instagram.com/procodinghq/",
              label: "Instagram",
              Icon: InstagramIcon,
            },
          ].map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-xl text-faint transition-colors duration-200 hover:bg-raised hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
