import {
  GraduationCapIcon,
  ShieldCheckIcon,
  TargetIcon,
  UsersIcon,
} from "./icons";
import { SectionHeading } from "./section-heading";

const pillars = [
  {
    Icon: GraduationCapIcon,
    title: "Code with Clarity",
    body: "My teaching initiative: JavaScript and React workshops that take developers past syntax into how things actually work — from closures to rendering models — so they code with understanding, not recipes.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Governance & Standards",
    body: "Coding standards, architectural reviews, and review workflows that make the right way the easy way. Governance that developers experience as clarity, not bureaucracy.",
  },
  {
    Icon: UsersIcon,
    title: "People Growth",
    body: "Mentoring and appraisals treated with engineering rigor: clear growth paths, honest feedback, and senior developers grown into leads who set standards of their own.",
  },
  {
    Icon: TargetIcon,
    title: "Product-Driven Execution",
    body: "Close collaboration with product, UX, and backend — technical roadmaps that exist to serve business outcomes, with delivery ownership from release planning to production stability.",
  },
];

export function Leadership() {
  return (
    <section id="leadership" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Leadership & Methodology"
          title="Multiplying engineers, not just shipping code"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {pillars.map(({ Icon, title, body }) => (
            <article
              key={title}
              className="group rounded-2xl border border-edge bg-surface p-6 transition-colors duration-200 hover:border-accent/50 sm:p-8"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-raised text-glow transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                <Icon className="size-5" />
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
