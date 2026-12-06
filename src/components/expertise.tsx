import {
  BotIcon,
  CodeIcon,
  ComponentIcon,
  LayersIcon,
  WrenchIcon,
} from "./icons";
import { SectionHeading } from "./section-heading";

const areas = [
  {
    Icon: BotIcon,
    title: "AI-Driven Engineering",
    body: "Embedding generative AI into the frontend lifecycle: agentic coding workflows, AI-assisted reviews, routine-task automation — and the governance to adopt all of it safely across an organization.",
    tags: [
      "Anthropic Claude",
      "Agentic workflows",
      "AI productivity tooling",
      "Adoption governance",
    ],
    featured: true,
  },
  {
    Icon: CodeIcon,
    title: "Frameworks & Core Ecosystems",
    body: "Enterprise React and Next.js at scale, built on JavaScript and TypeScript fundamentals that predate the frameworks.",
    tags: ["React", "Next.js", "TypeScript", "Node.js"],
  },
  {
    Icon: LayersIcon,
    title: "Architecture Practices",
    body: "Scalable application structures, deliberate state management, server-side rendering, and performance treated as a budget — not an afterthought.",
    tags: [
      "SSR / ISR",
      "State management",
      "Micro-frontend patterns",
      "Web performance",
      "Security",
    ],
  },
  {
    Icon: ComponentIcon,
    title: "Design Systems & Styling",
    body: "Token-driven design systems and component architectures that keep large products visually consistent without slowing teams down.",
    tags: [
      "Tailwind CSS",
      "Design tokens",
      "Component-driven UI",
      "Accessibility",
    ],
  },
  {
    Icon: WrenchIcon,
    title: "Build, Tooling & Delivery",
    body: "The pipeline as a product: fast builds, automated review gates, and CI/CD that makes quality the default path.",
    tags: ["Monorepos", "Webpack / Vite", "CI/CD", "Review automation"],
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Depth where it compounds"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map(({ Icon, title, body, tags, featured }) => (
            <article
              key={title}
              className={`group rounded-2xl border border-edge bg-surface p-6 transition-colors duration-200 hover:border-accent/50 sm:p-7 ${
                featured ? "sm:col-span-2" : ""
              }`}
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-raised text-glow transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink sm:text-xl">
                {title}
              </h3>
              {/* text-[1rem], not text-base: --color-base makes text-base a color utility */}
              <p className="mt-2.5 text-sm leading-relaxed text-soft sm:text-[1rem]">
                {body}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-edge bg-raised px-3 py-1 text-xs font-medium text-soft"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
