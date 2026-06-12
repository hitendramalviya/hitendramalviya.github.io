import { SectionHeading } from "./section-heading";

const stats = [
  { value: "15+", label: "Years in software engineering" },
  { value: "JS · TS", label: "React, Next.js & Node.js ecosystem" },
  { value: "Mentor", label: "Coaching engineers to grow & lead" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="About" title="Engineer first, leader always" />
        <div className="mt-10 grid gap-12 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-5 text-base leading-relaxed text-soft sm:text-lg">
            <p>
              Hi! I&rsquo;m Hitendra Kumar Malviya, an experienced JavaScript
              developer and technical leader with over 15 years in the
              industry. My passion lies in creating elegant, scalable
              applications using modern frameworks like React, Next.js, and
              Node.js — while ensuring best practices and a solid foundation
              for every project.
            </p>
            <p>
              As a mentor and coach, I help developers grow their skills,
              foster a culture of collaboration, and drive projects toward
              impactful results. These days, I&rsquo;m deeply invested in
              exploring AI&rsquo;s transformative potential to revolutionize
              development workflows and push boundaries in the tech space.
            </p>
          </div>
          <dl className="flex flex-col gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-edge bg-surface p-5"
              >
                <dt className="order-2 mt-1 block text-sm text-faint">
                  {stat.label}
                </dt>
                <dd className="font-display text-2xl font-bold text-amber">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
