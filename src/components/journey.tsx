import { career } from "@/content/profile";
import { Section } from "./ui/section";

export function Journey() {
  return (
    <Section
      id="career"
      index="05"
      eyebrow={career.eyebrow}
      title={career.title}
    >
      <ol className="divide-y divide-line border-y border-line">
        {career.roles.map((item) => (
          <li
            key={`${item.company}-${item.period}`}
            className="grid gap-2 py-7 md:grid-cols-[12rem_1fr] md:gap-10"
          >
            <p className="text-sm text-ink-muted tabular-nums">
              {item.period}
              {item.current && (
                <span className="ml-2 rounded-sm bg-accent-wash px-1.5 py-0.5 text-xs font-semibold text-accent-ink">
                  Now
                </span>
              )}
            </p>
            <div>
              <h3 className="font-display text-xl leading-snug sm:text-2xl">
                {item.role}
                <span className="text-ink-muted"> · {item.company}</span>
              </h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
