import { CodeIcon, LayersIcon, SparklesIcon, UsersIcon } from "./icons";
import { SectionHeading } from "./section-heading";

const areas = [
  {
    Icon: CodeIcon,
    title: "JavaScript & Frontend",
    body: "Mastery of React, Next.js, and Node.js with responsive, accessible interfaces grounded in solid web fundamentals and modern tooling.",
  },
  {
    Icon: LayersIcon,
    title: "Application Architecture",
    body: "Scalable, maintainable system design with a focus on long-term performance — architectures that improve both speed and user experience.",
  },
  {
    Icon: UsersIcon,
    title: "Mentorship & Coaching",
    body: "Guiding developers to learn fast, collaborate effectively, and reach their career goals — building productive teams across diverse projects.",
  },
  {
    Icon: SparklesIcon,
    title: "AI & Innovation",
    body: "Leveraging AI to streamline development workflows, increase efficiency, and solve complex technical challenges creatively.",
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Expertise" title="What I do best" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {areas.map(({ Icon, title, body }) => (
            <article
              key={title}
              className="group rounded-2xl border border-edge bg-surface p-6 transition-colors duration-200 hover:border-ember/50 sm:p-8"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-raised text-ember transition-colors duration-200 group-hover:bg-ember group-hover:text-white">
                <Icon className="size-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                {title}
              </h3>
              <p className="mt-3 leading-relaxed text-soft">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
