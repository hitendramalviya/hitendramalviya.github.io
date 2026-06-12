import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/icons";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  title: "Resume — Hitendra Malviya",
  description:
    "One-page resume of Hitendra Malviya — Frontend Architect, Engineering Leader, and JavaScript & React mentor.",
  robots: { index: false, follow: false },
};

const contact = [
  { Icon: MailIcon, label: "hitendramalviya@gmail.com", href: "mailto:hitendramalviya@gmail.com" },
  { Icon: PhoneIcon, label: "+91 90392 36569", href: "tel:+919039236569" },
  { Icon: MapPinIcon, label: "Bengaluru, India" },
  { Icon: GlobeIcon, label: "hitendramalviya.com", href: "https://hitendramalviya.com" },
  {
    Icon: LinkedInIcon,
    label: "in/hitendra-malviya-38398918",
    href: "https://www.linkedin.com/in/hitendra-malviya-38398918/",
  },
  { Icon: GitHubIcon, label: "github.com/hitendramalviya", href: "https://github.com/hitendramalviya" },
];

const experience = [
  {
    role: "Technical Director",
    company: "Comviva",
    period: "Jul 2025 — Present",
    location: "India",
    points: [
      "Drive the strategic vision for scalable front-end architecture and organizational technology growth, embedding AI-driven innovation across engineering teams.",
      "Evaluate and integrate AI productivity tooling to automate routine engineering work, enhance development workflows, and accelerate delivery cycles.",
      "Lead large, cross-functional engineering groups — fostering a culture of clarity, speed, and accountability to ship high-impact digital products.",
    ],
  },
  {
    role: "Senior Technical Manager",
    company: "Comviva",
    period: "Apr 2022 — Jun 2025",
    location: "Bengaluru, India",
    points: [
      "Defined the UI architecture strategy for large-scale enterprise applications — scalable structures, coding standards, and best practices across React.js and Next.js ecosystems.",
      "Owned feature delivery, release planning, and production stability through code reviews, CI/CD pipelines, and modern development workflows.",
      "Mentored and grew developers as people manager and coach; ran JavaScript & React workshops under my Code with Clarity initiative.",
    ],
  },
  {
    role: "Technical Architect · Associate Tech Specialist",
    company: "Tech Mahindra",
    period: "Jun 2019 — Mar 2022",
    location: "Bengaluru, India",
    points: [
      "Led the migration of an Office 365 add-in to React — modern JavaScript patterns and hooks with a measurable lift in code quality and maintainability.",
      "Progressed from specialist to architect, designing maintainable frontend systems and applying clean engineering practices across teams.",
    ],
  },
];

const earlierRoles = [
  { role: "Senior Application Developer", company: "DynaCommerce", period: "2017 — 2019" },
  { role: "Associate Tech Lead", company: "Mialo Technologies", period: "2016 — 2017" },
  { role: "Development Engineer", company: "Kongsberg Digital", period: "2013 — 2016" },
  { role: "Software Engineer", company: "Fitwell Corporation", period: "2010 — 2013" },
];

const skills = [
  "Frontend Architecture",
  "React.js",
  "Next.js",
  "JavaScript / TypeScript",
  "Node.js",
  "Generative AI in UI",
  "Agentic AI Development",
  "Claude & AI Tooling",
  "System Design",
  "Performance & Scalability",
  "CI/CD",
  "Code Quality & Reviews",
  "Mentoring & Coaching",
  "Technical Leadership",
];

const community = [
  "Founded Code with Clarity — a JavaScript & React workshop initiative helping developers code with deeper understanding and confidence.",
  "Mentor and coach — simplifying complex JavaScript concepts, guiding teams, and creating environments where people learn and contribute with confidence.",
  "Building a community of developers who want to go deeper in their craft — through mentoring, workshops, and shared insights.",
];

const interests = [
  "Generative AI",
  "Frontend Architecture",
  "Developer Communities",
  "Emerging Tech",
  "Sci-fi Movies",
  "Music",
];

const certifications = [
  "Business Process Framework (eTOM) — Foundation",
  "Information Framework (SID) — Foundation",
  "Application Framework (TAM) — Foundation",
  "Open Digital Framework — Foundation",
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 font-display text-[14px] font-bold uppercase tracking-[0.14em] text-paper-ink">
      <span aria-hidden="true" className="h-4 w-1 rounded-full bg-gradient-to-b from-ember to-amber" />
      {children}
    </h2>
  );
}

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-base px-4 py-10 print:bg-paper print:p-0">
      <div className="mx-auto mb-6 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl px-2 text-sm font-medium text-soft transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
        >
          <ArrowLeftIcon className="size-4" />
          hitendramalviya.com
        </Link>
        <PrintButton />
      </div>

      <article className="mx-auto w-full max-w-[210mm] bg-paper text-paper-ink shadow-2xl [print-color-adjust:exact] [-webkit-print-color-adjust:exact] print:max-w-none print:shadow-none">
        <div aria-hidden="true" className="h-1.5 bg-gradient-to-r from-ember via-ember-soft to-amber" />

        {/* Header */}
        <header className="flex flex-col gap-6 px-9 pb-3 pt-6 sm:flex-row sm:items-center print:flex-row print:items-center">
          <div className="shrink-0 self-center rounded-full bg-gradient-to-br from-ember to-amber p-[3px]">
            <Image
              src="/me.jpg"
              alt="Portrait of Hitendra Malviya"
              width={128}
              height={128}
              priority
              className="size-28 rounded-full border-[3px] border-paper object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-[34px] font-bold leading-none tracking-tight">
              Hitendra Malviya
            </h1>
            <p className="mt-2 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-ember">
              Frontend Architect · Engineering Leader · JavaScript &amp; React Mentor
            </p>
            <p className="mt-3 max-w-[120mm] text-[11px] leading-relaxed text-paper-soft">
              Frontend architect and JavaScript specialist with 15+ years of experience
              building scalable, maintainable web platforms. I lead engineering
              organizations, mentor developers, and apply Generative AI to make
              frontend development faster and more enjoyable.
            </p>
          </div>
          <ul className="shrink-0 space-y-2 text-[10px] text-paper-soft sm:max-w-[54mm] print:max-w-[54mm]">
            {contact.map(({ Icon, label, href }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="size-3.5 shrink-0 text-ember" />
                {href ? (
                  <a href={href} className="truncate hover:text-paper-ink">
                    {label}
                  </a>
                ) : (
                  <span className="truncate">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </header>

        <div aria-hidden="true" className="mx-9 border-t border-paper-edge" />

        {/* Body */}
        <div className="grid gap-x-9 gap-y-7 px-9 pb-4 pt-3 md:grid-cols-[1.55fr_1fr] print:grid-cols-[1.55fr_1fr]">
          {/* Main column */}
          <section aria-label="Work experience">
            <SectionTitle>Work Experience</SectionTitle>
            <div className="mt-3 space-y-4">
              {experience.map((job) => (
                <article key={`${job.role}-${job.company}`}>
                  <h3 className="font-display text-[13.5px] font-bold leading-snug">
                    {job.role}
                  </h3>
                  <p className="text-[11.5px] font-semibold text-ember">{job.company}</p>
                  <p className="mt-0.5 flex justify-between gap-3 text-[10px] italic text-paper-faint">
                    <span>{job.period}</span>
                    <span>{job.location}</span>
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-2 text-[10.5px] leading-relaxed text-paper-soft">
                        <span aria-hidden="true" className="mt-[6px] size-1 shrink-0 rounded-full bg-ember" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <h3 className="mt-4 font-display text-[11.5px] font-bold uppercase tracking-[0.1em] text-paper-faint">
              Earlier Roles
            </h3>
            <ul className="mt-2 space-y-1.5">
              {earlierRoles.map((job) => (
                <li
                  key={job.company}
                  className="flex items-baseline justify-between gap-3 text-[10.5px] text-paper-soft"
                >
                  <span>
                    <span className="font-semibold text-paper-ink">{job.role}</span>
                    {" — "}
                    {job.company}
                  </span>
                  <span className="shrink-0 text-[10px] italic text-paper-faint">{job.period}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <SectionTitle>Leadership &amp; Community</SectionTitle>
              <ul className="mt-3 space-y-2">
                {community.map((item) => (
                  <li key={item} className="flex gap-2 text-[10.5px] leading-relaxed text-paper-soft">
                    <span aria-hidden="true" className="mt-[6px] size-1 shrink-0 rounded-full bg-amber" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Sidebar */}
          <aside className="space-y-6">
            <section aria-label="Skills and competencies">
              <SectionTitle>Skills &amp; Competencies</SectionTitle>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md bg-ember/10 px-2.5 py-1 text-[10px] font-semibold text-ember"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Certifications">
              <SectionTitle>Certifications</SectionTitle>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-paper-faint">
                TM Forum
              </p>
              <ul className="mt-1.5 space-y-1.5">
                {certifications.map((cert) => (
                  <li key={cert} className="text-[10.5px] leading-snug text-paper-soft">
                    {cert}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Education">
              <SectionTitle>Education</SectionTitle>
              <p className="mt-4 text-[11.5px] font-semibold leading-snug">
                B.E. — Electronics &amp; Communication
              </p>
              <p className="mt-0.5 text-[10.5px] text-paper-soft">
                Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal
              </p>
              <p className="text-[10px] italic text-paper-faint">2003 — 2007</p>
            </section>

            <section aria-label="Languages">
              <SectionTitle>Languages</SectionTitle>
              <ul className="mt-4 space-y-1.5 text-[10.5px] text-paper-soft">
                <li>
                  <span className="font-semibold text-paper-ink">English</span> — Professional working
                </li>
                <li>
                  <span className="font-semibold text-paper-ink">Hindi</span> — Full professional
                </li>
              </ul>
            </section>

            <section aria-label="Interests">
              <SectionTitle>Interests</SectionTitle>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-md border border-paper-edge px-2.5 py-1 text-[10px] font-medium text-paper-soft"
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
