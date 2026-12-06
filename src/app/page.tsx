import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Expertise } from "@/components/expertise";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Leadership } from "@/components/leadership";
import { Nav } from "@/components/nav";
import { Work } from "@/components/work";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hitendra Malviya",
  jobTitle: "Technical Director & GenAI Solution Architect",
  description:
    "GenAI solution architect and engineering leader with 15+ years of experience building enterprise platforms — designing end-to-end AI solutions, leading engineering teams, and driving AI-native delivery.",
  url: "https://hitendramalviya.com",
  image: "https://hitendramalviya.com/hitendra.png",
  worksFor: {
    "@type": "Organization",
    name: "Comviva",
  },
  sameAs: [
    "https://www.linkedin.com/in/hitendra-malviya-38398918/",
    "https://github.com/hitendramalviya",
    "https://www.instagram.com/procodinghq/",
  ],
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
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Work />
        <Leadership />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
