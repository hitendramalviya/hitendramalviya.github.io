import { CheckIcon } from "./icons";
import { SectionHeading } from "./section-heading";

const impact = [
  "Defined org-wide UI architecture strategy and coding standards for React and Next.js ecosystems",
  "Aligned technical roadmaps with business goals across product, backend, and UX functions",
  "Embedded AI productivity tooling and agentic pipelines into everyday delivery workflows",
  "Owned release planning, production stability, and CI/CD quality gates across teams",
  "Grew developers into senior engineers and leads through mentoring, reviews, and appraisals",
];

export function About() {
  return (
    <section id="about" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Executive Summary"
          title="Architecture strategy that ships as product"
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-12">
          {/* text-[1rem], not text-base: --color-base makes text-base a color utility */}
          <div className="space-y-5 text-[1rem] leading-relaxed text-soft sm:text-lg">
            <p>
              As Technical Director at Comviva, I own the frontend architecture
              strategy for large-scale enterprise platforms — scalable
              application structures, governance, and the engineering standards
              that keep multiple cross-functional teams shipping consistently on
              React and Next.js.
            </p>
            <p>
              My path spans 15+ years and every major shift in the web&rsquo;s
              evolution — from ASP.NET through KnockoutJS to modern React
              ecosystems. That perspective is the job: knowing which patterns
              survive scale, which migrations pay for themselves, and how to
              keep a platform fast while the organization around it grows.
            </p>
            <p>
              Today my focus is making engineering organizations AI-native —
              evaluating and integrating AI productivity tools, automating
              routine engineering work, and building agentic pipelines that
              accelerate delivery cycles without trading away quality.
            </p>
          </div>
          <aside className="h-fit rounded-2xl border border-edge bg-surface p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-ink">
              Leadership impact
            </h3>
            <ul className="mt-5 space-y-4">
              {impact.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-soft"
                >
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-glow" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
