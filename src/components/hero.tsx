import Image from "next/image";
import { hero, person, site } from "@/content/profile";
import { ArrowUpRightIcon } from "./icons";
import { SocialLinks } from "./social-links";
import { ButtonLink } from "./ui/button";
import { Container } from "./ui/container";

export function Hero() {
  const { headline, intro, stats } = hero;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-14 pb-16 sm:pt-20"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-accent-ink uppercase">
              {person.name} · {person.currentRole}, {person.employer} ·{" "}
              {person.location}
            </p>
            <h1
              id="hero-heading"
              className="mt-6 font-display text-[2.6rem] leading-[1.04] font-normal tracking-tight text-balance sm:text-6xl lg:text-[4.1rem]"
            >
              {headline.before}{" "}
              <em className="font-normal text-accent italic">
                {headline.emphasis}
              </em>{" "}
              {headline.after}
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              {intro}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href="#work">View case studies</ButtonLink>
              <ButtonLink href="/resume" variant="secondary">
                Download resume
                <ArrowUpRightIcon className="size-4" />
              </ButtonLink>
              <SocialLinks className="ml-1" />
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 border border-accent"
            />
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              width={site.portrait.width}
              height={site.portrait.height}
              priority
              sizes="(min-width: 1024px) 28rem, 24rem"
              className="relative h-auto w-full bg-sunken"
            />
          </figure>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1.5">
              <dt className="text-sm leading-snug text-ink-muted">
                {stat.label}
              </dt>
              <dd className="font-display text-4xl tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
