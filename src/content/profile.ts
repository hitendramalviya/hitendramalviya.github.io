/**
 * Single source of truth for everything the site says about Hitendra.
 *
 * Components, page metadata, JSON-LD and the resume route all read from here,
 * so updating copy never means touching layout code.
 */

export type SocialNetwork = "linkedin" | "github" | "instagram";

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
  /** Short handle shown where the full URL is too long (e.g. the resume). */
  handle: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ExpertiseArea {
  title: string;
  body: string;
  tags: readonly string[];
  featured?: boolean;
}

export interface CaseStudy {
  title: string;
  tag: string;
  challenge: string;
  approach: string;
  impact: readonly string[];
}

export interface LeadershipPillar {
  title: string;
  body: string;
}

export interface Role {
  role: string;
  company: string;
  period: string;
  body: string;
  current?: boolean;
}

export const site = {
  url: "https://hitendramalviya.com",
  domain: "hitendramalviya.com",
  repoUrl: "https://github.com/hitendramalviya/hitendramalviya.github.io",
  /** 4:5 head-and-shoulders crop used in the hero and on the resume. */
  portrait: {
    src: "/hitendra-portrait.webp",
    width: 666,
    height: 832,
    alt: "Portrait of Hitendra Malviya",
  },
  /** 1200×630 image for link previews (Open Graph, Twitter) and JSON-LD. */
  socialImage: {
    src: "/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "Hitendra Malviya",
  },
} as const;

export const person = {
  name: "Hitendra Malviya",
  initials: "HM",
  jobTitle: "Technical Director & GenAI Solution Architect",
  employer: "Comviva",
  currentRole: "Technical Director",
  location: "Bengaluru, India",
  email: "hitendramalviya@gmail.com",
  phone: { display: "+91 90392 36569", href: "tel:+919039236569" },
} as const;

export const socials: readonly SocialLink[] = [
  {
    network: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hitendra-malviya-38398918/",
    handle: "in/hitendra-malviya-38398918",
  },
  {
    network: "github",
    label: "GitHub",
    href: "https://github.com/hitendramalviya",
    handle: "github.com/hitendramalviya",
  },
  {
    network: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/procodinghq/",
    handle: "@procodinghq",
  },
];

export function socialLink(network: SocialNetwork): SocialLink {
  const link = socials.find((s) => s.network === network);
  if (!link) throw new Error(`Missing social link: ${network}`);
  return link;
}

export const seo = {
  title: "Hitendra Malviya — Technical Director & GenAI Solution Architect",
  description:
    "I design enterprise AI and lead the teams that ship it. 15+ years across telecom and enterprise software, now focused on GenAI and agentic AI.",
  ogDescription:
    "I design enterprise AI and lead the teams that ship it. 15+ years across telecom and enterprise software, now focused on GenAI and agentic AI.",
  keywords: [
    "Hitendra Malviya",
    "GenAI Solution Architect",
    "AI Solution Architecture",
    "Agentic AI",
    "Technical Director",
    "Frontend Architect",
    "Engineering Leader",
    "UI Architecture",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "AI-driven Development",
    "Mentorship",
  ],
  personDescription:
    "I design enterprise AI and lead the teams that ship it. 15+ years across telecom and enterprise software, now focused on GenAI and agentic AI.",
  knowsAbout: [
    "Generative AI Solution Architecture",
    "Solution Architecture",
    "Frontend Architecture",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Design Systems",
    "Web Performance",
    "Engineering Leadership",
    "Generative AI",
    "Agentic AI Development",
  ],
} as const;

export const hero = {
  headline: {
    before: "I design",
    emphasis: "enterprise AI",
    after: "and lead the teams that ship it.",
  },
  intro:
    "15+ years across telecom and enterprise software, now focused on GenAI and agentic AI at Comviva.",
  stats: [
    { value: "15+", label: "Years building enterprise software" },
    { value: "6", label: "Companies — startup to global enterprise" },
    { value: "10+", label: "Years leading and mentoring engineering teams" },
    {
      value: "GenAI",
      label: "Solutions architected from strategy to production",
    },
  ] satisfies readonly Stat[],
} as const;

export const about = {
  eyebrow: "Executive Summary",
  title: "From enterprise architecture to GenAI in production",
  paragraphs: [
    "As Technical Director at Comviva, I work where customers and engineering meet: understanding the business problem, shaping the solution architecture, and leading the cross-functional teams that build and run it on large-scale enterprise platforms.",
    "My path spans 15+ years and every major shift in how software is built — from ASP.NET through KnockoutJS to modern React and Next.js ecosystems. That perspective is the job: knowing which patterns survive scale, which migrations pay for themselves, and how to keep a platform reliable while the organization around it grows.",
    "Today my focus is generative AI: architecting GenAI and agentic solutions end to end so they hold up against real enterprise constraints — security, data, cost and scale — and making engineering organizations AI-native in how they design, build and ship.",
  ],
  impactTitle: "Leadership impact",
  impact: [
    "Architected an agentic AI solution that turns Figma-led requirements into a micro-frontend architecture, published as independently deployable units",
    "Embedded AI productivity tooling and agentic pipelines into everyday delivery workflows",
    "Defined org-wide architecture strategy and coding standards for React and Next.js ecosystems",
    "Aligned technical roadmaps with business goals across product, backend, and UX functions",
    "Owned release planning, production stability, and CI/CD quality gates across teams",
    "Grew developers into senior engineers and leads through mentoring, reviews, and appraisals",
  ],
} as const;

export const expertise = {
  eyebrow: "Technical Arsenal",
  title: "Depth where it compounds",
  areas: [
    {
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
      title: "Frameworks & Core Ecosystems",
      body: "Enterprise React and Next.js at scale, built on JavaScript and TypeScript fundamentals that predate the frameworks.",
      tags: ["React", "Next.js", "TypeScript", "Node.js"],
    },
    {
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
      title: "Build, Tooling & Delivery",
      body: "The pipeline as a product: fast builds, automated review gates, and CI/CD that makes quality the default path.",
      tags: ["Monorepos", "Webpack / Vite", "CI/CD", "Review automation"],
    },
  ] satisfies readonly ExpertiseArea[],
} as const;

export const work = {
  eyebrow: "Case Studies",
  title: "Problems, decisions, outcomes",
  caseStudies: [
    {
      title: "Agentic design-to-delivery: Figma to micro-frontends",
      tag: "Agentic AI · Micro-frontend architecture",
      challenge:
        "Turning Figma-led requirements into production UI was slow and manual, and a single monolithic frontend meant every feature waited on one shared release.",
      approach:
        "Architected an agentic AI solution that reads Figma-led requirements, breaks them into self-contained features and generates each as its own micro-frontend, packaged and published as an independently deployable unit.",
      impact: [
        "Design-to-code handoff driven by agents instead of manual spec translation",
        "Each micro-frontend builds, versions and releases on its own cycle",
        "Teams ship features independently instead of waiting on one monolithic release",
        "[Add a metric: e.g. time from design hand-off to first deployable build]",
      ],
    },
    {
      title: "Making an engineering org AI-native",
      tag: "Technical Director · AI Transformation",
      challenge:
        "Deliver faster at enterprise scale without trading away quality — while AI tooling matured faster than teams could evaluate it.",
      approach:
        "Drove evaluation and integration of AI productivity tools across the organization: agentic coding workflows, automation of routine engineering tasks, and adoption guardrails so speed and quality scaled together.",
      impact: [
        "Accelerated delivery cycles across engineering teams",
        "Routine work automated — attention shifted to design and edge cases",
        "AI-assisted development as standard practice, not an experiment",
      ],
    },
    {
      title: "UI architecture for enterprise telecom platforms",
      tag: "Comviva · Architecture & Governance",
      challenge:
        "Large-scale enterprise applications, multiple cross-functional teams — and no single source of truth for how frontend should be built, reviewed, or shipped.",
      approach:
        "Defined the UI architecture strategy end to end: scalable application structures, coding standards for the React and Next.js ecosystem, review workflows, and CI/CD quality gates adopted across teams.",
      impact: [
        "One architecture standard shared by every team",
        "Production stability owned through release planning and review discipline",
        "Faster onboarding — the structure explains itself",
      ],
    },
  ] satisfies readonly CaseStudy[],
} as const;

export const leadership = {
  eyebrow: "Leadership & Methodology",
  title: "Leading teams through the shift to AI-native delivery",
  pillars: [
    {
      title: "Customer-Facing Architecture",
      body: "Working directly with customers and with product, UX, and backend teams — turning business problems into solution designs and roadmaps, and owning delivery from release planning to production stability.",
    },
    {
      title: "Standards & AI Guardrails",
      body: "Coding standards, architecture reviews, and adoption guardrails for AI tooling that make the right way the easy way — so speed and quality scale together, and governance feels like clarity, not bureaucracy.",
    },
    {
      title: "People Growth",
      body: "Mentoring and appraisals treated with engineering rigor: clear growth paths, honest feedback, and senior developers grown into leads who set standards of their own.",
    },
    {
      title: "Code with Clarity",
      body: "My teaching initiative: JavaScript and React workshops that take developers past syntax into how things actually work — from closures to rendering models — so they code with understanding, not recipes. [Add any GenAI sessions, talks or workshops you run]",
    },
  ] satisfies readonly LeadershipPillar[],
} as const;

export const career = {
  eyebrow: "Career",
  title: "Fifteen years, one craft",
  roles: [
    {
      role: "Technical Director",
      company: "Comviva",
      period: "2025 — Present",
      body: "Driving the strategic vision for scalable frontend architecture and organizational technology growth — leading large cross-functional engineering groups, embedding AI-driven innovation and agentic workflows across teams, and aligning technical strategy with business goals so the organization scales rapidly without losing engineering excellence.",
      current: true,
    },
    {
      role: "Senior Technical Manager",
      company: "Comviva",
      period: "2022 — 2025",
      body: "Led and architected frontend solutions for large-scale enterprise applications — defining the UI architecture strategy, scalable application structures, and coding standards for the React and Next.js ecosystem. Owned feature delivery, release planning, and production stability while mentoring developers into stronger contributors and running JavaScript and React workshops under Code with Clarity.",
    },
    {
      role: "Technical Architect · Associate Tech Specialist",
      company: "Tech Mahindra",
      period: "2019 — 2022",
      body: "Owned frontend architecture and technical direction for enterprise client programs — designing component-driven application structures, raising code-quality and review standards, and growing from senior individual contributor into the architect accountable for how teams build, test, and ship.",
    },
    {
      role: "Senior Application Developer",
      company: "DynaCommerce",
      period: "2017 — 2019",
      body: "Built and evolved commerce platform frontends in the modern JavaScript ecosystem.",
    },
    {
      role: "Associate Tech Lead",
      company: "Mialo Technologies",
      period: "2016 — 2017",
      body: "First leadership chapter — guiding a team while staying deep in the code.",
    },
    {
      role: "Development Engineer",
      company: "Kongsberg Digital",
      period: "2013 — 2016",
      body: "Engineering for industrial digital systems through the KnockoutJS-era web.",
    },
    {
      role: "Software Engineer",
      company: "Fitwell Corporation",
      period: "2010 — 2013",
      body: "The foundation years — ASP.NET, core JavaScript, and web fundamentals.",
    },
  ] satisfies readonly Role[],
} as const;

export const contact = {
  title: "Planning a GenAI solution that has to work in production?",
  body: "I’m always open to conversations about GenAI solution architecture, agentic AI, engineering leadership, and what AI-native delivery can do for your organization. Let’s talk.",
} as const;

/** Content specific to the printable one-page resume at /resume. */
export const resume = {
  metaDescription:
    "One-page resume of Hitendra Malviya — Technical Director, GenAI Solution Architect, and engineering leader.",
  tagline: "Technical Director · GenAI Solution Architect · Engineering Leader",
  summary:
    "Solution architect and engineering leader with 15+ years of experience building scalable, maintainable enterprise platforms. I lead engineering organizations, mentor developers, and architect Generative AI solutions that are built to run in production.",
  experience: [
    {
      role: "Technical Director",
      company: "Comviva",
      period: "Jul 2025 — Present",
      location: "India",
      points: [
        "Drive the strategic vision for scalable front-end architecture and organizational technology growth, embedding AI-driven innovation across engineering teams.",
        "Evaluate and integrate AI productivity tooling to automate routine engineering work, enhance development workflows, and accelerate delivery cycles.",
        "Lead large, cross-functional engineering groups — fostering a culture of clarity, speed, and accountability to ship high-impact digital products.",
      ],
    },
    {
      role: "Senior Technical Manager",
      company: "Comviva",
      period: "Apr 2022 — Jun 2025",
      location: "Bengaluru, India",
      points: [
        "Defined the UI architecture strategy for large-scale enterprise applications — scalable structures, coding standards, and best practices across React.js and Next.js ecosystems.",
        "Owned feature delivery, release planning, and production stability through code reviews, CI/CD pipelines, and modern development workflows.",
        "Mentored and grew developers as people manager and coach; ran JavaScript & React workshops under my Code with Clarity initiative.",
      ],
    },
    {
      role: "Technical Architect · Associate Tech Specialist",
      company: "Tech Mahindra",
      period: "Jun 2019 — Mar 2022",
      location: "Bengaluru, India",
      points: [
        "Led the migration of an Office 365 add-in to React — modern JavaScript patterns and hooks with a measurable lift in code quality and maintainability.",
        "Progressed from specialist to architect, designing maintainable frontend systems and applying clean engineering practices across teams.",
      ],
    },
  ],
  earlierRoles: [
    {
      role: "Senior Application Developer",
      company: "DynaCommerce",
      period: "2017 — 2019",
    },
    {
      role: "Associate Tech Lead",
      company: "Mialo Technologies",
      period: "2016 — 2017",
    },
    {
      role: "Development Engineer",
      company: "Kongsberg Digital",
      period: "2013 — 2016",
    },
    {
      role: "Software Engineer",
      company: "Fitwell Corporation",
      period: "2010 — 2013",
    },
  ],
  skills: [
    "Frontend Architecture",
    "React.js",
    "Next.js",
    "JavaScript / TypeScript",
    "Node.js",
    "Generative AI in UI",
    "Agentic AI Development",
    "Claude & AI Tooling",
    "System Design",
    "Performance & Scalability",
    "CI/CD",
    "Code Quality & Reviews",
    "Mentoring & Coaching",
    "Technical Leadership",
  ],
  community: [
    "Founded Code with Clarity — a JavaScript & React workshop initiative helping developers code with deeper understanding and confidence.",
    "Mentor and coach — simplifying complex JavaScript concepts, guiding teams, and creating environments where people learn and contribute with confidence.",
    "Building a community of developers who want to go deeper in their craft — through mentoring, workshops, and shared insights.",
  ],
  education: {
    degree: "B.E. — Electronics & Communication",
    institution: "Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal",
    period: "2003 — 2007",
  },
  languages: [
    { name: "English", level: "Professional working" },
    { name: "Hindi", level: "Full professional" },
  ],
  interests: [
    "Generative AI",
    "Frontend Architecture",
    "Developer Communities",
    "Emerging Tech",
    "Sci-fi Movies",
    "Music",
  ],
} as const;
