import { contact, person, socialLink } from "@/content/profile";
import { ArrowUpRightIcon, LinkedInIcon, MailIcon } from "./icons";
import { SocialLinks } from "./social-links";
import { ButtonLink } from "./ui/button";
import { Container } from "./ui/container";

export function Contact() {
  const linkedin = socialLink("linkedin");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-ink py-20 text-on-ink [--focus-ring:var(--color-on-ink-accent)] sm:py-28"
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-[12rem_1fr] md:gap-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-on-ink-accent uppercase">
            <span className="text-on-ink-soft tabular-nums">06</span>
            <span aria-hidden="true" className="mx-2 text-on-ink-soft">
              /
            </span>
            Contact
          </p>
          <div>
            <h2
              id="contact-heading"
              className="max-w-3xl font-display text-4xl leading-[1.08] tracking-tight text-balance sm:text-5xl"
            >
              {contact.title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-ink-soft">
              {contact.body}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href={`mailto:${person.email}`} variant="inverse">
                <MailIcon className="size-4" />
                Email me
              </ButtonLink>
              <ButtonLink
                href={linkedin.href}
                variant="inverse-outline"
                external
              >
                <LinkedInIcon className="size-4" />
                Connect on LinkedIn
                <ArrowUpRightIcon className="size-4" />
              </ButtonLink>
              <SocialLinks tone="dark" className="ml-1" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
