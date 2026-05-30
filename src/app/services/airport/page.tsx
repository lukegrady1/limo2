import type { Metadata } from "next";
import Image from "next/image";
import { Plane, Clock, UserCheck, Headset, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { InverseCTA } from "@/components/sections/InverseCTA";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "Airport Transportation",
};

const highlights = [
  {
    icon: Plane,
    title: "Flight Tracking",
    body: "We monitor flight data in real-time, adjusting for delays or early arrivals automatically.",
  },
  {
    icon: Clock,
    title: "On-Time Guarantee",
    body: "Punctuality is our core ethos. Your chauffeur arrives 15 minutes before your scheduled landing.",
  },
  {
    icon: UserCheck,
    title: "Meet & Greet",
    body: "Personalized greeting at the arrivals gate with luggage assistance to your waiting vehicle.",
  },
  {
    icon: Headset,
    title: "24/7 Service",
    body: "Our dispatch and concierge teams are available around the clock for global connectivity.",
  },
];

const hubs = [
  {
    region: "Boston Hub",
    name: "Logan International",
    detail: "BOS - Primary Hub",
  },
  {
    region: "Rhode Island Hub",
    name: "T.F. Green",
    detail: "PVD - Regional Executive",
  },
  {
    region: "New Hampshire Hub",
    name: "Manchester-Boston",
    detail: "MHT - Quiet Gateway",
  },
];

const corporate = [
  {
    title: "Consolidated Billing",
    body: "Simplified monthly expense reporting for teams.",
  },
  {
    title: "High-Priority Status",
    body: "Guaranteed vehicle availability during peak demand.",
  },
  {
    title: "Dedicated Concierge",
    body: "Direct line to a dedicated travel specialist.",
  },
];

export default function AirportServicePage() {
  return (
    <>
      <PageHero
        eyebrow="Executive Airport Transfers"
        title="A Composed Arrival, Every Time"
        subtitle="Experience the pinnacle of logistics. Our chauffeurs anticipate your arrival before you touch the ground, ensuring a seamless transition from the cabin to the city."
        image="/images/airport-service/airport-hero-terminal-golden-hour.jpg"
        imageAlt="A cinematic low-angle shot of a luxury private terminal entrance during golden hour."
        buttons={[
          { label: "Schedule Pickup", href: "/contact", variant: "primary" },
          { label: "View Fleet", href: "/fleet", variant: "ghost" },
        ]}
      />

      {/* Highlights grid */}
      <Section>
        <Container>
          <Stagger className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-secondary/10 bg-secondary/10 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <StaggerItem key={h.title} className="bg-surface-container p-8">
                <h.icon strokeWidth={1.25} className="h-8 w-8 text-tertiary" />
                <h3 className="mt-6 font-headline text-2xl text-secondary-fixed-dim">
                  {h.title}
                </h3>
                <p className="mt-3 font-editorial text-sm text-secondary/80">
                  {h.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Major Hubs Served */}
      <Section className="border-y border-secondary/10 bg-surface-container-low">
        <Container>
          <FadeIn className="max-w-2xl">
            <Eyebrow>Network coverage</Eyebrow>
            <h2 className="mt-6 font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
              Major Hubs Served
            </h2>
            <p className="mt-6 font-editorial text-lg text-secondary/80">
              Our network extends across the Northeast&apos;s primary aviation
              hubs, providing consistent luxury from any terminal.
            </p>
          </FadeIn>
          <Stagger className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
            {hubs.map((hub) => (
              <StaggerItem
                key={hub.name}
                className="rounded-sm border border-secondary/10 bg-surface-container p-8"
              >
                <span className="font-label text-[11px] uppercase tracking-[0.3em] text-tertiary">
                  {hub.region}
                </span>
                <h3 className="mt-4 font-headline text-3xl text-secondary-fixed-dim">
                  {hub.name}
                </h3>
                <p className="mt-3 font-editorial text-sm text-secondary/80">
                  {hub.detail}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* The Executive Standard bento */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:auto-rows-fr">
            <FadeIn className="relative overflow-hidden rounded-sm border border-secondary/10 min-h-[26rem]">
              <Image
                src="/images/airport-service/airport-executive-working-in-rear-seat.jpg"
                alt="A sharp, close-up photograph of a professional business executive working on a high-end laptop in the rear seat of a luxury vehicle."
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover brightness-[0.6]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-10">
                <h2 className="font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
                  The Executive Standard
                </h2>
                <p className="mt-4 max-w-md font-editorial text-base text-secondary/80">
                  Dedicated account management and priority scheduling for
                  corporate entities. We transform transit time into a private
                  mobile office.
                </p>
              </div>
            </FadeIn>

            <FadeIn
              delay={0.1}
              className="flex flex-col justify-between rounded-sm border border-secondary/10 bg-surface-container p-10"
            >
              <div>
                <span className="font-label text-xs uppercase tracking-[0.3em] text-tertiary">
                  Corporate Accounts
                </span>
                <ul className="mt-8 divide-y divide-secondary/10 border-y border-secondary/10">
                  {corporate.map((c) => (
                    <li key={c.title} className="flex gap-4 py-6">
                      <Check
                        strokeWidth={1.25}
                        className="mt-1 h-5 w-5 shrink-0 text-tertiary"
                      />
                      <div>
                        <h3 className="font-headline text-xl text-secondary-fixed-dim">
                          {c.title}
                        </h3>
                        <p className="mt-1 font-editorial text-sm text-secondary/80">
                          {c.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10">
                <Button href="/contact" variant="secondary" size="md">
                  Apply for Partnership
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <InverseCTA
        eyebrow="Secure your arrival"
        heading="The Final Component of Your Journey."
        buttons={[
          { label: "Reserve Online", href: "/contact", variant: "white" },
          { label: "Speak to Concierge", href: "/contact", variant: "white" },
        ]}
      />
    </>
  );
}
