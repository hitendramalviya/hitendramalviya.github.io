import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Expertise } from "@/components/expertise";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Nav } from "@/components/nav";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hitendra Malviya",
  jobTitle: "Engineering Leader",
  description:
    "Engineering leader with 15+ years of experience building elegant, scalable applications with React, Next.js, and Node.js — mentoring engineers and exploring AI-driven development.",
  url: "https://hitendramalviya.com",
  image: "https://hitendramalviya.com/me.jpg",
  sameAs: [
    "https://www.linkedin.com/in/hitendra-malviya-38398918/",
    "https://github.com/hitendramalviya",
    "https://www.instagram.com/procodinghq/",
  ],
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Frontend Architecture",
    "Engineering Leadership",
    "AI-driven Development",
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
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
