import type { Metadata } from "next";
import Image from "next/image";
import {
  UserCheck,
  Wine,
  Sparkles,
  Clock,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { InverseCTA } from "@/components/sections/InverseCTA";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "Limousine Service Excellence",
};

const occasions = [
  {
    label: "Occasion 01 — Weddings",
    title: "Weddings",
    body: "Arrive in unparalleled elegance with a red-carpet service tailored to your grandest day.",
    image: "/images/limousine-service/wedding-bouquet-limousine-leather.jpg",
    alt: "Close up of a luxurious white wedding bouquet resting on the leather interior of a vintage limousine.",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    label: "Corporate",
    title: "Corporate",
    body: "Seamless mobility for global leaders.",
    image: "/images/limousine-service/executive-laptop-limousine-cabin.jpg",
    alt: "A focused image of a businessman in a tailored suit working on a laptop inside a dark, luxurious vehicle cabin.",
    className: "",
  },
  {
    label: "Galas",
    title: "Galas",
    body: "Command attention before you even step out.",
    image: "/images/limousine-service/gala-limousine-door-red-carpet.jpg",
    alt: "A dramatic low-angle shot of a limousine door opening to reveal a glamorous gala setting with flashbulbs and a red carpet.",
    className: "",
  },
  {
    label: "Anniversaries & Proms",
    title: "Anniversaries & Proms",
    body: "Transform a milestone into a lifelong memory with our premium cabin service.",
    image:
      "/images/limousine-service/champagne-toast-limousine-city-lights.jpg",
    alt: "Two crystal champagne flutes being toasted inside a softly lit, plush limousine interior.",
    className: "md:col-span-2",
  },
];

const features = [
  {
    icon: UserCheck,
    title: "Elite Chauffeurs",
    body: "Discreet, professional, and extensively trained in the art of hospitality.",
  },
  {
    icon: Wine,
    title: "Refreshments",
    body: "A selection of vintage champagnes, artisanal waters, and chilled towels.",
  },
  {
    icon: Sparkles,
    title: "Red Carpet Arrival",
    body: "A ceremonial entrance prepared for every guest, upon request.",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    body: "Your schedule is ours. We accommodate shifts in timing seamlessly.",
  },
];

const inquiries = [
  {
    q: "How far in advance should I book?",
    a: "For major events like weddings and galas, we recommend a minimum of 4–6 months. For corporate or short-range travel, 48 hours is typically sufficient.",
  },
  {
    q: "Are multi-city stops possible?",
    a: "Absolutely. Our concierge team can pre-plan complex itineraries across multiple metropolitan hubs to ensure seamless transitions.",
  },
  {
    q: "Can specific refreshments be requested?",
    a: "Yes. We pride ourselves on customization. Whether it's a specific vintage, dietary-conscious snacks, or floral arrangements, simply inform your agent.",
  },
];

export default function LimousineServicePage() {
  return (
    <>
      <PageHero
        eyebrow="The Pinnacle of Travel"
        title="For the Moments That Deserve It"
        image="/images/limousine-service/hero-stretch-limousine-heritage-building.jpg"
        imageAlt="A side view of a sleek, black luxury stretch limousine parked in front of a grand heritage building at dusk."
        buttons={[
          { label: "Inquire Availability", href: "/contact", variant: "primary" },
          { label: "View Fleet Details", href: "/fleet", variant: "ghost" },
        ]}
      />

      {/* Occasion bento */}
      <Section>
        <Container>
          <FadeIn>
            <h2 className="max-w-2xl font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
              Curated Experiences
            </h2>
          </FadeIn>
          <Stagger className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3 md:auto-rows-[18rem]">
            {occasions.map((o) => (
              <StaggerItem
                key={o.title}
                className={`group relative overflow-hidden rounded-sm border border-secondary/10 ${o.className}`}
              >
                <div className="relative h-full min-h-[18rem] w-full">
                  <Image
                    src={o.image}
                    alt={o.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover brightness-[0.55] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <span className="block font-label text-[11px] uppercase tracking-[0.3em] text-tertiary">
                      {o.label}
                    </span>
                    <h3 className="mt-3 font-headline text-2xl text-secondary-fixed-dim md:text-3xl">
                      {o.title}
                    </h3>
                    <p className="mt-2 max-w-md font-editorial text-sm text-secondary/80 md:text-base">
                      {o.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* What Defines An Aether Journey */}
      <Section className="border-y border-secondary/10 bg-surface-container-low">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
            <FadeIn className="relative aspect-[4/5] overflow-hidden rounded-sm border border-secondary/10">
              <Image
                src="/images/limousine-service/uniformed-chauffeur-open-door-airfield.jpg"
                alt="A portrait of a uniformed chauffeur standing beside an open car door, wearing white gloves."
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </FadeIn>
            <div>
              <FadeIn>
                <Eyebrow>Unrivaled Standards</Eyebrow>
                <h2 className="mt-6 font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
                  What Defines An Aether Journey
                </h2>
                <p className="mt-6 max-w-xl font-editorial text-lg text-secondary/80">
                  Luxury is not simply in the destination, but in the meticulous
                  care taken throughout the journey. We curate every detail to
                  ensure absolute serenity.
                </p>
              </FadeIn>
              <Stagger className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-secondary/10 bg-secondary/10 sm:grid-cols-2">
                {features.map((f) => (
                  <StaggerItem
                    key={f.title}
                    className="bg-surface-container p-8"
                  >
                    <f.icon
                      strokeWidth={1.25}
                      className="h-7 w-7 text-tertiary"
                    />
                    <h3 className="mt-5 font-headline text-2xl text-secondary-fixed-dim">
                      {f.title}
                    </h3>
                    <p className="mt-2 font-editorial text-sm text-secondary/80">
                      {f.body}
                    </p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </Container>
      </Section>

      {/* Common Inquiries */}
      <Section>
        <Container>
          <FadeIn>
            <h2 className="font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
              Common Inquiries
            </h2>
          </FadeIn>
          <Stagger className="mt-12 max-w-3xl divide-y divide-secondary/10 border-y border-secondary/10">
            {inquiries.map((item) => (
              <StaggerItem key={item.q} className="py-8">
                <h3 className="font-headline text-2xl text-secondary-fixed-dim">
                  {item.q}
                </h3>
                <p className="mt-3 font-editorial text-base text-secondary/80">
                  {item.a}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <InverseCTA
        heading="Secure Your Legacy Experience"
        body="Our fleet is in high demand. Contact our concierge desk today to reserve your preferred vehicle and finalize your bespoke itinerary."
        buttons={[
          { label: "Start Booking", href: "/contact", variant: "white" },
          { label: "Speak to Concierge", href: "/contact", variant: "white" },
        ]}
      />
    </>
  );
}
