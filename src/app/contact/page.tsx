import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Reserve Your Ride",
  description:
    "Reserve your luxury limousine with Aether Luxe. Personalized, chauffeured travel curated for the discerning traveler across the Tri-State Area.",
};

type DetailLine = { text: string; href?: string };

const contactDetails: {
  icon: typeof Phone;
  label: string;
  lines: DetailLine[];
}[] = [
  {
    icon: Phone,
    label: "Direct Contact",
    lines: [
      { text: `T: ${siteConfig.phone}`, href: siteConfig.phoneHref },
      { text: `E: ${siteConfig.email}`, href: `mailto:${siteConfig.email}` },
    ],
  },
  {
    icon: MapPin,
    label: "Global Presence",
    lines: [
      { text: siteConfig.address.street },
      {
        text: `${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`,
      },
    ],
  },
  {
    icon: Clock,
    label: "Operational Hours",
    lines: [{ text: siteConfig.hours.weekday }, { text: siteConfig.hours.saturday }],
  },
  {
    icon: Mail,
    label: "Service Area",
    lines: [{ text: siteConfig.serviceArea }, { text: "Hamptons • CT • NJ" }],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Reserve Your Ride"
        subtitle="Elegance in motion. Personalized travel curated for the discerning traveler."
        image="/images/reserve/reserve-hero-limousine-heritage-mansion.jpg"
        imageAlt="A luxury black limousine parked in front of a majestic heritage mansion at twilight."
      />

      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
            {/* LEFT — Inquiry Submission form */}
            <FadeIn>
              <Eyebrow className="mb-6">Inquiry Submission</Eyebrow>
              <ContactForm />
            </FadeIn>

            {/* RIGHT — Contact details + map */}
            <FadeIn delay={0.1}>
              <div className="flex flex-col gap-12">
                {/* Monogram + details panel */}
                <div className="border border-secondary/15 bg-surface-container-low p-10 md:p-12">
                  {/* Monogram in thin-line hexagon ring */}
                  <div className="mb-12 flex justify-center">
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      <svg
                        viewBox="0 0 100 100"
                        className="absolute inset-0 h-full w-full text-tertiary/50"
                        aria-hidden="true"
                      >
                        <polygon
                          points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                        />
                      </svg>
                      <span className="font-display text-2xl tracking-[0.2em] text-secondary-fixed-dim">
                        AL
                      </span>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
                    {contactDetails.map(({ icon: Icon, label, lines }) => (
                      <div key={label}>
                        <dt className="mb-3 flex items-center gap-3">
                          <Icon
                            strokeWidth={1.25}
                            className="h-4 w-4 text-tertiary"
                            aria-hidden="true"
                          />
                          <span className="font-label text-[10px] uppercase tracking-[0.3em] text-secondary/60">
                            {label}
                          </span>
                        </dt>
                        <dd className="space-y-1 font-body text-base text-secondary-fixed/90">
                          {lines.map((line) =>
                            line.href ? (
                              <a
                                key={line.text}
                                href={line.href}
                                className="block transition-colors hover:text-tertiary"
                              >
                                {line.text}
                              </a>
                            ) : (
                              <span key={line.text} className="block">
                                {line.text}
                              </span>
                            ),
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Map image with overlay label */}
                <div className="relative aspect-[4/3] overflow-hidden border border-secondary/15">
                  <Image
                    src="/images/reserve/reserve-manhattan-dark-map.jpg"
                    alt="A dark-mode map visualization of Manhattan, New York City, with hairline ivory streets."
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <span className="absolute bottom-6 left-6 flex items-center gap-2 font-label text-[10px] uppercase tracking-[0.3em] text-secondary-fixed">
                    <MapPin strokeWidth={1.25} className="h-3.5 w-3.5 text-tertiary" aria-hidden="true" />
                    Headquarters: Manhattan
                  </span>
                </div>

                {/* Closing quote */}
                <blockquote className="border-l border-tertiary/40 pl-6">
                  <p className="font-headline text-xl italic leading-relaxed text-secondary/80 md:text-2xl">
                    “Excellence is not a destination, but a continuous journey we
                    navigate for you.”
                  </p>
                </blockquote>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
