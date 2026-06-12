import { CheckIcon } from "./icons";
import { SectionHeading } from "./section-heading";

const caseStudies = [
  {
    title: "Making an engineering org AI-native",
    tag: "Technical Director · AI Transformation",
    challenge:
      "Deliver faster at enterprise scale without trading away quality — while AI tooling matured faster than teams could evaluate it.",
    approach:
      "Drove evaluation and integration of AI productivity tools across the organization: agentic coding workflows, automation of routine engineering tasks, and adoption guardrails so speed and quality scaled together.",
    impact: [
      "Accelerated delivery cycles across engineering teams",
      "Routine work automated — attention shifted to design and edge cases",
      "AI-assisted development as standard practice, not an experiment",
    ],
  },
  {
    title: "UI architecture for enterprise telecom platforms",
    tag: "Comviva · Architecture & Governance",
    challenge:
      "Large-scale enterprise applications, multiple cross-functional teams — and no single source of truth for how frontend should be built, reviewed, or shipped.",
    approach:
      "Defined the UI architecture strategy end to end: scalable application structures, coding standards for the React and Next.js ecosystem, review workflows, and CI/CD quality gates adopted across teams.",
    impact: [
      "One architecture standard shared by every team",
      "Production stability owned through release planning and review discipline",
      "Faster onboarding — the structure explains itself",
    ],
  },
];

export function Work() {
  return (
    <section id="work" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Case Studies"
          title="Problems, decisions, outcomes"
        />
        <div className="mt-10 space-y-6">
          {caseStudies.map((cs) => (
            <article
              key={cs.title}
              className="overflow-hidden rounded-2xl border border-edge bg-surface transition-colors duration-200 hover:border-accent/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge px-6 py-5 sm:px-8">
                <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                  {cs.title}
                </h3>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-glow">
                  {cs.tag}
                </span>
              </div>
              <div className="grid gap-px bg-edge md:grid-cols-3">
                <div className="bg-surface p-6 sm:p-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
                    Challenge
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-soft">
                    {cs.challenge}
                  </p>
                </div>
                <div className="bg-surface p-6 sm:p-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
                    Architectural approach
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-soft">
                    {cs.approach}
                  </p>
                </div>
                <div className="bg-surface p-6 sm:p-7">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">
                    Impact
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {cs.impact.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm leading-relaxed text-soft"
                      >
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-glow" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
