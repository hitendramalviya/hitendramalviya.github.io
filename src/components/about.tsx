import { about } from "@/content/profile";
import { Section } from "./ui/section";

export function About() {
  return (
    <Section id="about" index="01" eyebrow={about.eyebrow} title={about.title}>
      <div className="grid gap-12 md:grid-cols-[12rem_1fr] md:gap-10">
        <div aria-hidden="true" className="hidden md:block" />
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside
            aria-labelledby="impact-heading"
            className="h-fit bg-surface p-7 ring-1 ring-line"
          >
            <h3 id="impact-heading" className="font-display text-xl">
              {about.impactTitle}
            </h3>
            <ul className="mt-5 divide-y divide-line">
              {about.impact.map((item) => (
                <li
                  key={item}
                  className="py-3 text-sm leading-relaxed text-ink-soft first:pt-0 last:pb-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </Section>
  );
}
