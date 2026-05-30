import type { Metadata } from "next";
import Image from "next/image";
import { Clock, EyeOff, Sparkles, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { InverseCTA } from "@/components/sections/InverseCTA";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Story",
};

const values = [
  {
    icon: Clock,
    title: "Punctuality",
    body: "Time is your most precious asset. We arrive 15 minutes early to ensure you're never late.",
  },
  {
    icon: EyeOff,
    title: "Discretion",
    body: "What happens in the cabin stays in the cabin. Your privacy is our absolute priority.",
  },
  {
    icon: Sparkles,
    title: "Presentation",
    body: "From the immaculate polish of the wheels to the crisp lines of the chauffeur's suit.",
  },
  {
    icon: HeartHandshake,
    title: "Care",
    body: "Personalized climate, beverage preference, and route selection tailored to your taste.",
  },
];

const serviceAreas = ["Manhattan & NYC", "The Hamptons", "Greenwich, CT"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Legacy of Excellence"
        title="A Family Name on Every Ride"
        subtitle="Founded on the principles of trust and distinction, Joey's Limousine Service bridges the gap between traditional hospitality and modern luxury."
        image="/images/our-story/our-story-hero-chauffeur-limousine.jpg"
        imageAlt="A distinguished chauffeur in a sharp tailored black suit standing confidently beside a sleek, high-gloss black executive limousine."
      />

      {/* Narrative */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            <FadeIn>
              <blockquote className="font-headline text-3xl leading-snug text-secondary-fixed-dim md:text-4xl">
                Our journey began in 1982 with a single sedan and a commitment
                to treat every passenger like a guest in our own home.
              </blockquote>
              <div className="mt-10 space-y-6 font-editorial text-base text-secondary/80 md:text-lg">
                <p>
                  What started as a small family operation in the heart of the
                  city has grown into the region&apos;s premier executive
                  transport service. Joey founded this company on a simple
                  realization: that luxury isn&apos;t just about the vehicle,
                  it&apos;s about the feeling of being completely cared for.
                </p>
                <p>
                  Over four decades, we have evolved with the times, integrating
                  state-of-the-art fleet management while never losing sight of
                  the handshake that built our reputation. Today, AETHER LUXE by
                  Joey represents the pinnacle of private travel, serving global
                  leaders and local legends alike.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-secondary/10 sm:mt-12">
                <Image
                  src="/images/our-story/our-story-vintage-sedan-grill.jpg"
                  alt="A vintage luxury sedan's polished chrome grill and headlight reflecting a sunset in a classic European city street."
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-secondary/10">
                <Image
                  src="/images/our-story/our-story-gloved-hands-steering-wheel.jpg"
                  alt="A detailed shot of white-gloved hands holding a polished leather steering wheel of a modern high-end vehicle."
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* Values row */}
      <Section className="border-y border-secondary/10 bg-surface-container-low">
        <Container>
          <Stagger className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-secondary/10 bg-secondary/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <StaggerItem key={v.title} className="bg-surface-container p-8">
                <v.icon strokeWidth={1.25} className="h-8 w-8 text-tertiary" />
                <h3 className="mt-6 font-headline text-2xl text-secondary-fixed-dim">
                  {v.title}
                </h3>
                <p className="mt-3 font-editorial text-sm text-secondary/80">
                  {v.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Service Area */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            <FadeIn>
              <Eyebrow>Service Area</Eyebrow>
              <h2 className="mt-6 font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
                Serving the Tri-State &amp; Beyond
              </h2>
              <p className="mt-6 max-w-xl font-editorial text-lg text-secondary/80">
                Our reach extends across the metropolitan area, providing
                seamless transitions between airports, corporate headquarters,
                and private estates.
              </p>
              <ul className="mt-10 divide-y divide-secondary/10 border-y border-secondary/10">
                {serviceAreas.map((area) => (
                  <li
                    key={area}
                    className="py-5 font-headline text-2xl text-secondary-fixed-dim"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn
              delay={0.1}
              className="relative aspect-square overflow-hidden rounded-sm border border-secondary/10"
            >
              <Image
                src="/images/our-story/our-story-nyc-architectural-map.jpg"
                alt="A sophisticated, minimalist architectural map of New York City, rendered in dark emerald and graphite tones with glowing amber veins representing major routes and transit paths."
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-6 left-6 rounded-sm border border-secondary/20 bg-background/80 px-8 py-6 backdrop-blur">
                <span className="font-label text-[11px] uppercase tracking-[0.3em] text-tertiary">
                  24/7 Dispatch
                </span>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-2 block font-headline text-2xl text-secondary-fixed-dim transition-colors hover:text-tertiary"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <InverseCTA
        heading="Your Private Sanctuary Awaits"
        body="Experience the meticulous care that only a family-run heritage service can provide. Let us take the wheel."
        buttons={[
          { label: "Schedule Arrival", href: "/contact", variant: "white" },
          { label: "Inquire for Events", href: "/contact", variant: "white" },
        ]}
      />
    </>
  );
}
