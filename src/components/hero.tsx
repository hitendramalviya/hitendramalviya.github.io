import Image from "next/image";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MapPinIcon,
} from "./icons";

const stats = [
  { value: "15+", label: "Years building enterprise software" },
  { value: "6", label: "Companies — startup to global enterprise" },
  { value: "10+", label: "Years leading and mentoring engineering teams" },
  {
    value: "GenAI",
    label: "Solutions architected from strategy to production",
  },
];

const socials = [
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
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pt-32 pb-16 sm:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)] bg-[size:56px_56px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-5xl">
        <div className="grid items-center gap-12 lg:grid-cols-[3fr_2fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface px-3.5 py-1.5 text-xs font-medium text-soft">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-glow"
                />
                Technical Director · Comviva
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-surface px-3.5 py-1.5 text-xs font-medium text-soft">
                <MapPinIcon className="size-3.5 text-glow" />
                Bengaluru, India
              </span>
            </div>
            <h1 className="mt-6 font-display text-4xl leading-[1.08] font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              Technical Director turning{" "}
              <span className="bg-gradient-to-r from-accent-soft to-glow bg-clip-text text-transparent">
                GenAI
              </span>{" "}
              into enterprise-grade products.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
              I&rsquo;m Hitendra Malviya — a customer-facing solution architect
              and engineering leader with 15+ years building enterprise
              platforms. I lead engineering teams and architect GenAI and
              agentic AI solutions that are secure, scalable and built to run in
              production.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
              >
                View case studies
              </a>
              <a
                href="/resume"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-edge bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-faint hover:bg-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Download resume
                <ArrowUpRightIcon className="size-4" />
              </a>
              <ul
                className="flex items-center gap-1"
                aria-label="Social profiles"
              >
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-11 items-center justify-center rounded-xl text-faint transition-colors duration-200 hover:bg-raised hover:text-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/35 via-transparent to-glow/25 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-edge bg-surface">
              <Image
                src="/hitendra.png"
                alt="Portrait of Hitendra Malviya"
                width={1253}
                height={832}
                priority
                className="w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/50 via-transparent to-transparent"
              />
            </div>
          </figure>
        </div>
        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-edge bg-edge lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface p-5 sm:p-6">
              <dd className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {stat.value}
              </dd>
              <dt className="mt-1.5 text-sm leading-snug text-faint">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
