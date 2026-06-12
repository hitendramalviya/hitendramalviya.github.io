import { SectionHeading } from "./section-heading";

const phases = [
  {
    title: "The Foundation",
    body: "Fell for JavaScript early and built deep fundamentals across the stack — from browser internals and responsive design to server-side engineering with Node.js.",
  },
  {
    title: "Architecture & Scale",
    body: "Moved from building features to designing systems: scalable architectures that lifted application performance and user experience for the long term.",
  },
  {
    title: "Leadership & Mentorship",
    body: "Grew into technical leadership — mentoring and coaching teams, fostering a culture of collaboration, and driving projects toward impactful results.",
  },
  {
    title: "The AI Era",
    body: "Today, deeply invested in AI's transformative potential: AI-driven solutions that streamline processes, boost efficiency, and reshape how software gets built.",
    now: true,
  },
];

export function Journey() {
  return (
    <section id="journey" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Journey" title="15+ years, four chapters" />
        <ol className="relative mt-12 space-y-12 border-l border-edge pl-8 sm:pl-10">
          {phases.map((phase) => (
            <li key={phase.title} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-8 top-1.5 ml-px size-3.5 -translate-x-1/2 rounded-full sm:-left-10 ${
                  phase.now
                    ? "bg-gradient-to-br from-ember to-amber ring-4 ring-ember/25"
                    : "border-2 border-faint bg-base"
                }`}
              />
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {phase.title}
                </h3>
                {phase.now && (
                  <span className="rounded-full bg-ember/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber">
                    Now
                  </span>
                )}
              </div>
              <p className="mt-3 max-w-3xl leading-relaxed text-soft">
                {phase.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
