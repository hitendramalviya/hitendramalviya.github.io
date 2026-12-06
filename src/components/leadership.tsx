import { leadership } from "@/content/profile";
import { Section } from "./ui/section";

export function Leadership() {
  return (
    <Section
      id="leadership"
      index="04"
      eyebrow={leadership.eyebrow}
      title={leadership.title}
    >
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
        {leadership.pillars.map((pillar, i) => (
          <article
            key={pillar.title}
            className="grid grid-cols-[2.5rem_1fr] gap-x-4"
          >
            <span
              className="pt-1 font-display text-lg text-accent-ink tabular-nums"
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="font-display text-2xl leading-snug">
                {pillar.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                {pillar.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
