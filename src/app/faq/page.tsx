import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { InverseCTA } from "@/components/sections/InverseCTA";
import { FaqAccordion, type FaqItem } from "@/components/sections/FaqAccordion";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Questions, considered. Pricing, booking lead time, deposits, capacity, and the standards behind every AETHER LUXE journey.",
};

const faqs: FaqItem[] = [
  {
    question: "How are your chauffeured services priced?",
    answer:
      "Our pricing is bespoke, calculated based on vehicle selection, duration of hire, and specific itinerary requirements. We provide comprehensive quotes inclusive of fuel and gratuities to ensure transparency.",
  },
  {
    question: "What is the recommended booking lead time?",
    answer:
      "To guarantee the availability of your preferred vehicle, we recommend a minimum of 48 hours notice. For large-scale events or high-demand periods, 2 to 4 weeks is advisable.",
  },
  {
    question: "Are deposits required for reservations?",
    answer:
      "Yes, a 25% non-refundable deposit is required at the time of booking to secure your reservation. The remaining balance is typically settled 7 days prior to the service date.",
  },
  {
    question: "What is the maximum passenger capacity?",
    answer:
      "Our fleet ranges from intimate luxury sedans for 2 passengers to executive sprinters and coach-style limousines capable of hosting up to 20 guests in total comfort.",
  },
  {
    question: "Do you allow alcohol consumption on board?",
    answer:
      "In accordance with local regulations, passengers of legal age may consume beverages provided or brought on board in our specialty vehicles. We provide crystal glassware and chilled hydration as standard.",
  },
  {
    question: "How do you manage airport arrivals and delays?",
    answer:
      "Our dispatch team monitors flight statuses in real-time. Your chauffeur will be waiting in the arrivals hall with a name board, adjusted for any delays or early landings automatically.",
  },
  {
    question: "What are your cleanliness and safety standards?",
    answer:
      "Every vehicle undergoes a rigorous multi-point inspection and professional detailing prior to every service. We maintain a strict no-smoking policy across the entire fleet.",
  },
  {
    question: "Are your chauffeurs professionally trained?",
    answer:
      "Absolutely. Our chauffeurs are seasoned professionals who undergo defensive driving training, background checks, and regular etiquette certifications to provide world-class service.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Questions, Considered"
        image="/images/faq/faq-hero-vintage-limousine-night.jpg"
        imageAlt="A cinematic, low-angle shot of a polished vintage black limousine parked under a glowing streetlamp in a rain-slicked European city at night. The lighting is moody and high-contrast, with deep emerald shadows and sharp ivory highlights on the chrome. The atmosphere is quiet, exclusive, and timeless, perfectly capturing a heritage luxury concierge aesthetic."
      />

      <Section className="bg-background">
        <Container>
          <div className="mx-auto max-w-3xl">
            <FadeIn>
              <FaqAccordion items={faqs} />
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* At Your Service */}
      <Section className="border-t border-secondary/10 bg-surface-container-low py-20 md:py-28">
        <Container>
          <FadeIn className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-secondary/10">
              <Image
                src="/images/faq/faq-gloved-hand-door-handle.jpg"
                alt="A macro detail shot of a chauffeur's gloved hand resting on a gleaming silver door handle of a high-end luxury vehicle. The background is a blurred city landscape at dusk with warm golden lights."
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover brightness-90 transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="flex flex-col items-start">
              <Eyebrow className="mb-5">Immediate Assistance</Eyebrow>
              <h2 className="font-headline text-3xl text-secondary-fixed-dim md:text-5xl">
                At Your Service
              </h2>
              <a
                href={siteConfig.phoneHref}
                className="mt-6 inline-flex items-center gap-3 font-editorial text-xl text-secondary transition-colors duration-300 hover:text-tertiary md:text-2xl"
              >
                <Phone strokeWidth={1.25} className="size-5 text-tertiary" />
                {siteConfig.phone}
              </a>
              <Button href="/contact" variant="secondary" size="lg" className="mt-8">
                Request a Private Quote
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>

      <InverseCTA
        heading="A Legacy of Distilled Luxury"
        body="Beyond the vehicles, we provide the peace of mind that only decades of heritage concierge experience can offer. Every detail, considered."
        buttons={[{ label: "Explore the Fleet", href: "/fleet" }]}
      />
    </>
  );
}
