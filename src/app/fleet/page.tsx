import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { InverseCTA } from "@/components/sections/InverseCTA";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { FadeIn } from "@/components/motion/FadeIn";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Fleet",
  description:
    "The pinnacle of mobile sanctuary and refinement. Explore the AETHER LUXE fleet — stretch limousines, SUV limos, party buses, executive sedans, and sprinter vans.",
};

type Vehicle = {
  name: string;
  badge?: string;
  meta: string;
  amenity?: string;
  description?: string;
  image: string;
  alt: string;
};

const vehicles: Vehicle[] = [
  {
    name: "Stretch Limousine",
    badge: "Signature",
    meta: "Capacity 10",
    amenity: "Full Bar",
    description:
      "Our signature stretch provides the ultimate in classic luxury, featuring fiber optic lighting and a bespoke climate-controlled cabin.",
    image: "/images/fleet/fleet-stretch-limousine-rain-street.jpg",
    alt: "A side-profile view of a sleek, elongated black stretch limousine gliding through a rain-slicked city street at night. Neon reflections of amber and emerald dance on its polished surface. The lighting is moody and cinematic, emphasizing the car's sharp, elegant lines. High-end editorial photography style with a dark, sophisticated atmosphere.",
  },
  {
    name: "SUV Limo",
    meta: "Capacity: 14 • Power Meets Grace",
    image: "/images/fleet/fleet-suv-limo-underground-garage.jpg",
    alt: "A powerful, black luxury SUV limousine parked in a dimly lit, high-end underground parking garage. The vehicle's metallic finish catches soft overhead spotlights, creating dramatic highlights on its bold fenders. The mood is imposing and secure, with a professional, sharp aesthetic using deep greens and charcoal tones.",
  },
  {
    name: "Party Bus (Small)",
    meta: "Capacity: 20 • Boutique Celebration",
    image: "/images/fleet/fleet-party-bus-small-interior.jpg",
    alt: "Interior view of a boutique luxury party bus, featuring plush cream leather seating and subtle teal ambient lighting. A crystal glassware set is visible on a dark wood surface. The lighting is warm and inviting, emphasizing a private lounge atmosphere. Sophisticated, clean, and high-end aesthetic with rich textures.",
  },
  {
    name: "Party Bus (Large)",
    meta: "Capacity: 40 • The Grand Tourer",
    image: "/images/fleet/fleet-party-bus-large-hotel-night.jpg",
    alt: "A grand luxury coach bus standing outside a prestigious hotel at night. The vehicle is finished in deep matte emerald. Large windows reveal a glimpse of a sophisticated, multi-level interior. The environment is bustling yet orderly, with a focused, professional photographic style and high dynamic range.",
  },
  {
    name: "Executive Sedan",
    meta: "Capacity: 3 • Corporate Refinement",
    image: "/images/fleet/fleet-executive-sedan-front-grille.jpg",
    alt: "A close-up shot of the front grill and headlight of a modern luxury sedan. The black paint is flawless, reflecting a crisp, minimalist architectural setting. The lighting is bright yet soft, highlighting the precision of the car's design. A cold, technical, and extremely high-end visual style.",
  },
  {
    name: "Sprinter Van",
    meta: "Capacity: 12 • Versatile Group Travel",
    image: "/images/fleet/fleet-sprinter-van-coastal-road.jpg",
    alt: "A sleek, black luxury sprinter van traveling along a scenic coastal road during the golden hour. The warm sunlight flares off the windows, while the body remains in deep, rich shadows. The composition is dynamic, suggesting movement and effortless travel. Luxury travel aesthetic with a warm, exclusive mood.",
  },
];

export default function FleetPage() {
  return (
    <>
      <PageHero
        title="Our Fleet"
        subtitle="The pinnacle of mobile sanctuary and refinement"
        image="/images/fleet/fleet-hero-luxury-vehicles-twilight.jpg"
        imageAlt="A cinematic, low-angle shot of a row of pristine, black luxury vehicles parked in front of a sleek, modernist glass mansion at twilight. The scene is illuminated by warm indoor lights and cool, atmospheric street lamps. The overall aesthetic is high-contrast and editorial, with a deep emerald and obsidian color palette. The mood is one of quiet exclusivity and timeless heritage luxury."
      />

      <Section className="bg-background">
        <Container>
          <FadeIn className="mb-16 max-w-2xl">
            <Eyebrow className="mb-6">The Collection</Eyebrow>
            <h2 className="font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
              A vehicle for every occasion
            </h2>
          </FadeIn>

          <Stagger className="grid grid-cols-1 gap-px overflow-hidden border border-secondary/15 bg-secondary/15 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((v) => (
              <StaggerItem key={v.name}>
                <article className="group flex h-full flex-col bg-surface-container">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={v.image}
                      alt={v.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover brightness-90 transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                    {v.badge && (
                      <span className="absolute left-5 top-5 border border-tertiary/60 bg-background/60 px-3 py-1.5 font-label text-[10px] uppercase tracking-[0.3em] text-tertiary backdrop-blur-sm">
                        {v.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="font-headline text-2xl text-secondary-fixed-dim md:text-3xl">
                      {v.name}
                    </h3>
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-xs uppercase tracking-[0.2em] text-secondary/70">
                      <span>{v.meta}</span>
                      {v.amenity && (
                        <>
                          <span className="text-tertiary">•</span>
                          <span>{v.amenity}</span>
                        </>
                      )}
                    </div>

                    {v.description && (
                      <p className="mt-5 font-body text-sm leading-relaxed text-secondary/70">
                        {v.description}
                      </p>
                    )}

                    <div className="mt-auto pt-8">
                      <div className="deco-line mb-6" />
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.3em] text-secondary transition-colors duration-300 hover:text-tertiary"
                      >
                        Book Now
                        <ArrowUpRight
                          strokeWidth={1.25}
                          className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <InverseCTA
        heading="Ready for Departure?"
        body="Whether for a singular gala or global corporate coordination, our concierge team is standing by to curate your transport experience."
        buttons={[
          { label: "Inquire Online", href: "/contact" },
          { label: "Call Concierge", href: siteConfig.phoneHref },
        ]}
      />
    </>
  );
}
