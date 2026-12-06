import { expertise } from "@/content/profile";
import { cn } from "@/lib/cn";
import { Section } from "./ui/section";
import { TagList } from "./ui/tag";

export function Expertise() {
  return (
    <Section
      id="expertise"
      index="02"
      eyebrow={expertise.eyebrow}
      title={expertise.title}
    >
      <ol className="grid gap-px overflow-hidden bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
        {expertise.areas.map((area, i) => (
          <li
            key={area.title}
            className={cn(
              "flex flex-col bg-canvas p-7 sm:p-8",
              area.featured && "bg-surface sm:col-span-2",
            )}
          >
            <span className="font-display text-sm text-accent-ink tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 font-display text-2xl leading-snug">
              {area.title}
            </h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{area.body}</p>
            <TagList
              tags={area.tags}
              label={`${area.title} skills`}
              className="mt-6 pt-1"
            />
          </li>
        ))}
      </ol>
    </Section>
  );
}
