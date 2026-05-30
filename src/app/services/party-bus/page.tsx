import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { InverseCTA } from "@/components/sections/InverseCTA";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "Party Bus Fleet",
};

const features = [
  {
    title: "Premium Sound",
    body: "Custom-tuned acoustic environments featuring master-series audio components for a concert-hall experience.",
    image: "/images/party-bus/premium-speaker-emerald-wood-panel.jpg",
    alt: "Close up of a premium audiophile-grade speaker system integrated into a dark emerald wood panel with golden metallic accents.",
  },
  {
    title: "Ambient Lighting",
    body: "Intelligent illumination systems that adapt to the rhythm of your evening, from vibrant energy to soft lounge glows.",
    image: "/images/party-bus/ambient-led-lighting-leather-ceiling.jpg",
    alt: "Sophisticated ambient lighting within a luxury bus cabin, showing glowing terracotta-colored LED strips recessed into dark emerald leather ceiling panels.",
  },
];

const occasions = [
  {
    title: "Bachelor & Bachelorette",
    body: "Unrivaled nights of elegance before the journey begins.",
    image: "/images/party-bus/group-celebration-luxury-lounge.jpg",
    alt: "A group of elegantly dressed individuals celebrating inside a dark-toned luxury lounge.",
  },
  {
    title: "Elite Birthdays",
    body: "A milestone reached deserves a transit that mirrors the achievement.",
    image: "/images/party-bus/elite-birthday-crystal-gold-tableware.jpg",
    alt: "A sophisticated birthday celebration in a private luxury setting. Fine crystal glassware and gold-rimmed plates are visible on a dark marble surface.",
  },
  {
    title: "Winery Tours",
    body: "Traverse the valley's finest estates in a rolling private cellar.",
    image: "/images/party-bus/winery-tour-vineyard-window-wine.jpg",
    alt: "A scenic vineyard view seen through the window of a luxury vehicle.",
  },
];

export default function PartyBusPage() {
  return (
    <>
      <PageHero
        eyebrow="Signature Collection"
        title="Celebrate in Motion"
        subtitle="Transcending traditional transportation. Experience a mobile sanctuary of celebration where every detail is curated for the extraordinary."
        image="/images/party-bus/hero-party-bus-velvet-brass-interior.jpg"
        imageAlt="An ultra-luxury party bus interior featuring deep emerald velvet seating, a polished brass bar, and soft, warm ambient fiber-optic lighting overhead."
      />

      {/* Highlights grid */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:auto-rows-fr">
            {/* Capacity callout */}
            <FadeIn className="flex flex-col justify-between rounded-sm border border-secondary/10 bg-surface-container p-10 lg:row-span-1">
              <span className="font-label text-xs uppercase tracking-[0.3em] text-tertiary">
                Fleet Capacity
              </span>
              <div className="mt-10">
                <p className="font-headline text-6xl text-secondary-fixed-dim md:text-7xl">
                  14 to 30
                </p>
                <h3 className="mt-3 font-headline text-2xl text-secondary-fixed-dim">
                  Distinguished Passengers
                </h3>
                <p className="mt-4 font-editorial text-sm text-secondary/80">
                  Configurable layouts to accommodate intimate gatherings or
                  grand celebrations with uncompromising comfort.
                </p>
              </div>
            </FadeIn>

            {features.map((f, i) => (
              <FadeIn
                key={f.title}
                delay={(i + 1) * 0.1}
                className="group relative overflow-hidden rounded-sm border border-secondary/10 min-h-[22rem]"
              >
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover brightness-[0.5] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h4 className="font-headline text-2xl text-secondary-fixed-dim md:text-3xl">
                    {f.title}
                  </h4>
                  <p className="mt-2 max-w-sm font-editorial text-sm text-secondary/80">
                    {f.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      {/* Curation for Every Occasion bento */}
      <Section className="border-y border-secondary/10 bg-surface-container-low">
        <Container>
          <FadeIn>
            <h2 className="max-w-2xl font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
              Curation for Every Occasion
            </h2>
          </FadeIn>
          <Stagger className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
            {occasions.map((o) => (
              <StaggerItem
                key={o.title}
                className="group relative overflow-hidden rounded-sm border border-secondary/10 min-h-[26rem]"
              >
                <Image
                  src={o.image}
                  alt={o.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover brightness-[0.55] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <h3 className="font-headline text-2xl text-secondary-fixed-dim md:text-3xl">
                    {o.title}
                  </h3>
                  <p className="mt-2 font-editorial text-sm text-secondary/80">
                    {o.body}
                  </p>
                  <span className="mt-5 inline-block font-label text-[11px] uppercase tracking-[0.3em] text-tertiary opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                    Explore Package
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Julian Thorne blockquote */}
      <Section>
        <Container>
          <FadeIn className="mx-auto max-w-4xl text-center">
            <blockquote className="font-headline text-3xl italic leading-snug text-secondary-fixed-dim md:text-5xl">
              &ldquo;Our philosophy is simple: the arrival is secondary to the
              journey itself. We provide the canvas; you paint the memories.&rdquo;
            </blockquote>
            <p className="mt-8 font-label text-xs uppercase tracking-[0.3em] text-tertiary">
              — Julian Thorne, Fleet Director
            </p>
          </FadeIn>
        </Container>
      </Section>

      <InverseCTA
        heading="Secure Your Experience"
        body="Consult with our concierge to tailor the perfect fleet selection for your upcoming event. Availability is limited for peak seasons."
        buttons={[{ label: "Inquire Now", href: "/contact", variant: "white" }]}
      />
      <div className="bg-secondary-fixed pb-16 text-center -mt-8 md:-mt-12">
        <p className="font-label text-xs uppercase tracking-[0.3em] text-primary-container/60">
          Response within 24 hours
        </p>
      </div>
    </>
  );
}
