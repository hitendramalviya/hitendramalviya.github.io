import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Expertise } from "@/components/expertise";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Leadership } from "@/components/leadership";
import { Nav } from "@/components/nav";
import { Work } from "@/components/work";
import { person, seo, site, socials } from "@/content/profile";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.jobTitle,
  description: seo.personDescription,
  url: site.url,
  image: new URL(site.socialImage.src, site.url).toString(),
  worksFor: { "@type": "Organization", name: person.employer },
  sameAs: socials.map((s) => s.href),
  knowsAbout: seo.knowsAbout,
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
