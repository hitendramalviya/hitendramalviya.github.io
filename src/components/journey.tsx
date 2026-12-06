import { SectionHeading } from "./section-heading";

const roles = [
  {
    role: "Technical Director",
    company: "Comviva",
    period: "2025 — Present",
    body: "Driving the strategic vision for scalable frontend architecture and organizational technology growth — leading large cross-functional engineering groups, embedding AI-driven innovation and agentic workflows across teams, and aligning technical strategy with business goals so the organization scales rapidly without losing engineering excellence.",
    now: true,
  },
  {
    role: "Senior Technical Manager",
    company: "Comviva",
    period: "2022 — 2025",
    body: "Led and architected frontend solutions for large-scale enterprise applications — defining the UI architecture strategy, scalable application structures, and coding standards for the React and Next.js ecosystem. Owned feature delivery, release planning, and production stability while mentoring developers into stronger contributors and running JavaScript and React workshops under Code with Clarity.",
  },
  {
    role: "Technical Architect · Associate Tech Specialist",
    company: "Tech Mahindra",
    period: "2019 — 2022",
    body: "Owned frontend architecture and technical direction for enterprise client programs — designing component-driven application structures, raising code-quality and review standards, and growing from senior individual contributor into the architect accountable for how teams build, test, and ship.",
  },
  {
    role: "Senior Application Developer",
    company: "DynaCommerce",
    period: "2017 — 2019",
    body: "Built and evolved commerce platform frontends in the modern JavaScript ecosystem.",
  },
  {
    role: "Associate Tech Lead",
    company: "Mialo Technologies",
    period: "2016 — 2017",
    body: "First leadership chapter — guiding a team while staying deep in the code.",
  },
  {
    role: "Development Engineer",
    company: "Kongsberg Digital",
    period: "2013 — 2016",
    body: "Engineering for industrial digital systems through the KnockoutJS-era web.",
  },
  {
    role: "Software Engineer",
    company: "Fitwell Corporation",
    period: "2010 — 2013",
    body: "The foundation years — ASP.NET, core JavaScript, and web fundamentals.",
  },
];

export function Journey() {
  return (
    <section id="career" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Career" title="Fifteen years, one craft" />
        <ol className="relative mt-12 space-y-10 border-l border-edge pl-8 sm:pl-10">
          {roles.map((item) => (
            <li key={`${item.company}-${item.period}`} className="relative">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-8 ml-px size-3.5 -translate-x-1/2 rounded-full sm:-left-10 ${
                  item.now
                    ? "bg-gradient-to-br from-accent to-glow ring-4 ring-accent/25"
                    : "border-2 border-faint bg-base"
                }`}
              />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                  {item.role}
                </h3>
                {item.now && (
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold tracking-wider text-glow uppercase">
                    Now
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-medium text-glow">
                {item.company}
                <span className="text-faint"> · {item.period}</span>
              </p>
              {/* text-[1rem], not text-base: --color-base makes text-base a color utility */}
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-soft sm:text-[1rem]">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
