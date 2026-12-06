import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import {
  ArrowLeftIcon,
  GitHubIcon,
  GlobeIcon,
  type IconProps,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/icons";
import { person, resume, site, socialLink } from "@/content/profile";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  title: `Resume — ${person.name}`,
  description: resume.metaDescription,
  robots: { index: false, follow: false },
};

interface ContactLine {
  Icon: ComponentType<IconProps>;
  label: string;
  href?: string;
}

const linkedin = socialLink("linkedin");
const github = socialLink("github");

const contactLines: ContactLine[] = [
  { Icon: MailIcon, label: person.email, href: `mailto:${person.email}` },
  { Icon: PhoneIcon, label: person.phone.display, href: person.phone.href },
  { Icon: MapPinIcon, label: person.location },
  { Icon: GlobeIcon, label: site.domain, href: site.url },
  { Icon: LinkedInIcon, label: linkedin.handle, href: linkedin.href },
  { Icon: GitHubIcon, label: github.handle, href: github.href },
];

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="border-b border-line pb-1.5 text-[11px] font-semibold tracking-[0.16em] text-accent-ink uppercase">
      {children}
    </h2>
  );
}

function Bullet() {
  return (
    <span
      aria-hidden="true"
      className="mt-[7px] h-px w-2.5 shrink-0 bg-accent"
    />
  );
}

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-sunken px-4 py-10 print:bg-surface print:p-0">
      <div className="mx-auto mb-6 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-ink-soft transition-colors duration-200 hover:text-ink"
        >
          <ArrowLeftIcon className="size-4" />
          {site.domain}
        </Link>
        <PrintButton />
      </div>

      <article className="mx-auto w-full max-w-[210mm] bg-surface text-ink shadow-xl ring-1 ring-line [-webkit-print-color-adjust:exact] [print-color-adjust:exact] print:max-w-none print:shadow-none print:ring-0">
        <div aria-hidden="true" className="h-1.5 bg-accent" />

        <header className="flex flex-col gap-6 px-9 pt-6 pb-3 sm:flex-row sm:items-center print:flex-row print:items-center">
          <Image
            src={site.portrait.src}
            alt={site.portrait.alt}
            width={128}
            height={128}
            priority
            className="size-28 shrink-0 self-center rounded-full object-cover object-[50%_18%] ring-2 ring-accent ring-offset-2 ring-offset-surface"
          />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-[34px] leading-none tracking-tight">
              {person.name}
            </h1>
            <p className="mt-2 text-[11.5px] font-semibold tracking-[0.12em] text-accent-ink uppercase">
              {resume.tagline}
            </p>
            <p className="mt-3 max-w-[120mm] text-[11px] leading-relaxed text-ink-soft">
              {resume.summary}
            </p>
          </div>
          <ul className="shrink-0 space-y-2 text-[10px] text-ink-soft sm:max-w-[54mm] print:max-w-[54mm]">
            {contactLines.map(({ Icon, label, href }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-3.5 shrink-0 text-accent-ink" />
                {href ? (
                  <a href={href} className="truncate hover:text-ink">
                    {label}
                  </a>
                ) : (
                  <span className="truncate">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </header>

        <div className="grid gap-x-9 gap-y-7 px-9 pt-4 pb-6 md:grid-cols-[1.55fr_1fr] print:grid-cols-[1.55fr_1fr]">
          <section aria-label="Work experience">
            <SectionTitle>Work Experience</SectionTitle>
            <div className="mt-3 space-y-4">
              {resume.experience.map((job) => (
                <article key={`${job.role}-${job.company}`}>
                  <h3 className="font-display text-[14px] leading-snug font-semibold">
                    {job.role}
                  </h3>
                  <p className="text-[11.5px] font-semibold text-accent-ink">
                    {job.company}
                  </p>
                  <p className="mt-0.5 flex justify-between gap-3 text-[10px] text-ink-muted italic">
                    <span>{job.period}</span>
                    <span>{job.location}</span>
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-[10.5px] leading-relaxed text-ink-soft"
                      >
                        <Bullet />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <h3 className="mt-4 text-[11px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
              Earlier Roles
            </h3>
            <ul className="mt-2 space-y-1.5">
              {resume.earlierRoles.map((job) => (
                <li
                  key={job.company}
                  className="flex items-baseline justify-between gap-3 text-[10.5px] text-ink-soft"
                >
                  <span>
                    <span className="font-semibold text-ink">{job.role}</span>
                    {" — "}
                    {job.company}
                  </span>
                  <span className="shrink-0 text-[10px] text-ink-muted italic">
                    {job.period}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <SectionTitle>Leadership &amp; Community</SectionTitle>
              <ul className="mt-3 space-y-2">
                {resume.community.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-[10.5px] leading-relaxed text-ink-soft"
                  >
                    <Bullet />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <aside className="space-y-6">
            <section aria-label="Skills and competencies">
              <SectionTitle>Skills &amp; Competencies</SectionTitle>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {resume.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-sm bg-accent-wash px-2 py-1 text-[10px] font-semibold text-accent-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Education">
              <SectionTitle>Education</SectionTitle>
              <p className="mt-3 text-[11.5px] leading-snug font-semibold">
                {resume.education.degree}
              </p>
              <p className="mt-0.5 text-[10.5px] text-ink-soft">
                {resume.education.institution}
              </p>
              <p className="text-[10px] text-ink-muted italic">
                {resume.education.period}
              </p>
            </section>

            <section aria-label="Languages">
              <SectionTitle>Languages</SectionTitle>
              <ul className="mt-3 space-y-1.5 text-[10.5px] text-ink-soft">
                {resume.languages.map(({ name, level }) => (
                  <li key={name}>
                    <span className="font-semibold text-ink">{name}</span> —{" "}
                    {level}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Interests">
              <SectionTitle>Interests</SectionTitle>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {resume.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-sm border border-line px-2 py-1 text-[10px] font-medium text-ink-soft"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </main>
  );
}
