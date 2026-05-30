import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { UserCheck, Sparkles, Clock, Volume2, Sofa, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { InverseCTA } from "@/components/sections/InverseCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Tailored excellence in chauffeured travel — heritage limousine service, party bus rentals, and precision airport transportation from AETHER LUXE.",
};

const limoFeatures = [
  { icon: UserCheck, label: "Personalized Chauffeur" },
  { icon: Sparkles, label: "Curated Amenities" },
  { icon: Clock, label: "24/7 Availability" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Tailored Excellence"
        title="Services"
        image="/images/services/hero-obsidian-sculpture.jpg"
        imageAlt="A macro shot of a polished obsidian sculpture with sharp angles and dramatic highlights, reflecting a deep emerald environment. The lighting is moody and directional, casting long shadows that emphasize the high-contrast art deco aesthetic of the brand."
      />

      {/* Feature 01 — Limousine Service (Image Left) */}
      <Section className="bg-background">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn>
              <div className="group relative aspect-[4/5] overflow-hidden border border-secondary/15">
                <Image
                  src="/images/services/vintage-black-limousine-night.jpg"
                  alt="A sleek, vintage black limousine parked under a single warm streetlamp in a cobblestone Parisian alley at night. The chrome accents on the vehicle catch the light, while the deep emerald background of the night sky creates a mysterious and exclusive atmosphere. Art deco architectural details are visible in the surrounding buildings."
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover brightness-90 transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <span className="font-label text-xs uppercase tracking-[0.4em] text-tertiary">
                01 / Heritage
              </span>
              <h2 className="mt-6 font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
                Limousine Service
              </h2>
              <p className="mt-8 max-w-lg font-editorial text-lg leading-relaxed text-secondary/80">
                Experience the pinnacle of discreet luxury with our heritage
                fleet. Each journey is curated by a professional chauffeur
                trained in the art of anticipation and etiquette.
              </p>

              <ul className="mt-10 space-y-5">
                {limoFeatures.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center border border-secondary/20 text-tertiary">
                      <Icon strokeWidth={1.25} className="size-5" />
                    </span>
                    <span className="font-label text-sm uppercase tracking-[0.2em] text-secondary">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Link
                  href="/services/limousine"
                  className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.3em] text-secondary transition-colors duration-300 hover:text-tertiary"
                >
                  Explore Limousine Service
                  <ArrowUpRight strokeWidth={1.25} className="size-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* Feature 02 — Party Bus Rentals (Image Right) */}
      <Section className="bg-surface-container-low">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn className="lg:order-2">
              <div className="group relative aspect-[4/5] overflow-hidden border border-secondary/15">
                <Image
                  src="/images/services/party-bus-art-deco-interior.jpg"
                  alt="The interior of a hyper-luxury party bus designed like a private Art Deco club. Plush emerald velvet seating curves around a low marble-topped bar. Warm, indirect amber lighting glows from within recessed ceiling panels, reflecting off polished brass fixtures. The overall mood is intimate, opulent, and exclusive."
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover brightness-90 transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:order-1">
              <span className="font-label text-xs uppercase tracking-[0.4em] text-tertiary">
                02 / Atmosphere
              </span>
              <h2 className="mt-6 font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
                Party Bus Rentals
              </h2>
              <p className="mt-8 max-w-lg font-editorial text-lg leading-relaxed text-secondary/80">
                An interior designed for celebration. Our luxury coaches offer a
                private lounge experience on wheels, featuring artisanal finishes
                and high-fidelity sound.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-secondary/15 bg-secondary/15 sm:grid-cols-2">
                <div className="bg-surface-container p-7">
                  <Volume2 strokeWidth={1.25} className="size-6 text-tertiary" />
                  <h3 className="mt-4 font-label text-xs uppercase tracking-[0.3em] text-tertiary">
                    Audio
                  </h3>
                  <p className="mt-2 font-body text-sm text-secondary/80">
                    Bespoke Sound Systems
                  </p>
                </div>
                <div className="bg-surface-container p-7">
                  <Sofa strokeWidth={1.25} className="size-6 text-tertiary" />
                  <h3 className="mt-4 font-label text-xs uppercase tracking-[0.3em] text-tertiary">
                    Lounge
                  </h3>
                  <p className="mt-2 font-body text-sm text-secondary/80">
                    Leather &amp; Velvet Seating
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button href="/gallery" variant="secondary" size="md">
                  View Gallery
                </Button>
                <Link
                  href="/services/party-bus"
                  className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.3em] text-secondary transition-colors duration-300 hover:text-tertiary"
                >
                  Explore Party Bus Rentals
                  <ArrowUpRight strokeWidth={1.25} className="size-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* Feature 03 — Airport Transportation (Full Width) */}
      <section className="relative overflow-hidden border-y border-secondary/10">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/services/private-jet-terminal-dawn.jpg"
            alt="A wide-angle shot of a private jet terminal at dawn. A black executive sedan sits on the tarmac near a gleaming business jet. The sky is a gradient of deep emerald and soft ivory as the sun begins to rise. The image conveys high-stakes professionalism, speed, and seamless luxury travel for the modern elite."
            fill
            sizes="100vw"
            className="object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-background/20" />
        </div>

        <Container className="relative z-10 py-28 md:py-40">
          <FadeIn className="max-w-xl">
            <span className="font-label text-xs uppercase tracking-[0.4em] text-tertiary">
              03 / Precision
            </span>
            <h2 className="mt-6 font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-6xl">
              Airport Transportation
            </h2>

            <div className="mt-10 border border-secondary/20 bg-background/40 p-8 backdrop-blur-md">
              <p className="font-editorial text-lg leading-relaxed text-secondary/85">
                Seamless transitions between tarmac and city. Our airport service
                prioritizes timing, privacy, and the comfort of frequent
                travelers.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-secondary/15 pt-8">
                {[
                  { stat: "0%", label: "Delay Rate" },
                  { stat: "VIP", label: "Gate Access" },
                  { stat: "Global", label: "Coverage" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-headline text-3xl text-tertiary md:text-4xl">
                      {s.stat}
                    </div>
                    <div className="mt-2 font-label text-[10px] uppercase tracking-[0.25em] text-secondary/70">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <Link
                href="/services/airport"
                className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.3em] text-secondary transition-colors duration-300 hover:text-tertiary"
              >
                Explore Airport Transportation
                <ArrowUpRight strokeWidth={1.25} className="size-4" />
              </Link>
            </div>
          </FadeIn>
        </Container>
      </section>

      <InverseCTA
        heading="Secure Your Elite Journey"
        body="Our specialists are available 24/7 to design an itinerary that mirrors your standard of excellence."
        buttons={[
          { label: "Make a Reservation", href: "/contact" },
          { label: "Speak with a Concierge", href: "/contact" },
        ]}
      />
    </>
  );
}
