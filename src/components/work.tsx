import { work } from "@/content/profile";
import { Section } from "./ui/section";

const columns = [
  { key: "challenge", label: "Challenge" },
  { key: "approach", label: "Architectural approach" },
] as const;

export function Work() {
  return (
    <Section id="work" index="03" eyebrow={work.eyebrow} title={work.title}>
      <div className="space-y-16">
        {work.caseStudies.map((study) => (
          <article
            key={study.title}
            className="grid gap-8 md:grid-cols-[12rem_1fr] md:gap-10"
          >
            <p className="text-sm leading-snug text-ink-muted">{study.tag}</p>
            <div>
              <h3 className="font-display text-3xl leading-tight tracking-tight">
                {study.title}
              </h3>
              <div className="mt-8 grid gap-8 lg:grid-cols-3">
                {columns.map(({ key, label }) => (
                  <div key={key} className="border-t border-line pt-4">
                    <h4 className="text-xs font-semibold tracking-[0.16em] text-ink-muted uppercase">
                      {label}
                    </h4>
                    <p className="mt-3 leading-relaxed text-ink-soft">
                      {study[key]}
                    </p>
                  </div>
                ))}
                <div className="border-t-2 border-accent pt-4">
                  <h4 className="text-xs font-semibold tracking-[0.16em] text-accent-ink uppercase">
                    Impact
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {study.impact.map((item) => (
                      <li key={item} className="leading-relaxed text-ink">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
