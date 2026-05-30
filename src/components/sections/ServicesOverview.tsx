import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

type Service = {
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  /** Tall lead card spans two rows on large screens. */
  feature?: boolean;
};

const services: Service[] = [
  {
    title: "Corporate Limousine",
    description:
      "Punctual, discreet, and tailored for the discerning professional navigating the city’s pulse.",
    image: "/images/home/corporate-limo-interior.jpg",
    alt: "Interior of a luxury limousine with high-end leather seating and soft ambient lighting.",
    href: "/services/limousine",
    feature: true,
  },
  {
    title: "Luxury Party Bus",
    description:
      "Celebrate in motion with state-of-the-art sound and unparalleled space.",
    image: "/images/home/party-bus-neon.jpg",
    alt: "A festive party bus interior with vibrant neon lighting and a modern sound system.",
    href: "/services/party-bus",
  },
  {
    title: "Executive Airport",
    description:
      "Seamless transitions from runway to the road. Precision timing, every time.",
    image: "/images/home/airport-chauffeur.jpg",
    alt: "A chauffeur in a pristine black suit and white gloves waiting beside a sleek airport sedan at a private terminal.",
    href: "/services/airport",
  },
];

export function ServicesOverview() {
  return (
    <section className="mx-auto max-w-frame px-margin-mobile py-24 md:px-margin-desktop md:py-32">
      <FadeIn className="mb-20 flex flex-col items-end justify-between gap-8 md:flex-row">
        <div className="max-w-xl">
          <Eyebrow className="mb-4">Our Offerings</Eyebrow>
          <h2 className="font-headline text-5xl text-on-surface md:text-6xl">
            Curated Experiences <br />
            For Every Occasion
          </h2>
        </div>
        <Link
          href="/services"
          className="border-b border-secondary/20 pb-2 font-label text-sm uppercase tracking-widest text-secondary transition-all hover:border-tertiary hover:text-tertiary"
        >
          All Services
        </Link>
      </FadeIn>

      <Stagger className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:h-[700px] lg:grid-cols-3">
        {services.map((s) => (
          <StaggerItem
            key={s.title}
            className={s.feature ? "lg:row-span-2" : ""}
          >
            <Link
              href={s.href}
              className={`group relative flex h-full flex-col justify-end overflow-hidden border border-secondary/10 p-8 ${
                s.feature ? "min-h-[500px]" : "h-[330px]"
              }`}
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover brightness-50 transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="relative z-10">
                <h3
                  className={`mb-4 font-headline text-secondary-fixed ${
                    s.feature ? "text-4xl" : "mb-2 text-3xl"
                  }`}
                >
                  {s.title}
                </h3>
                <p
                  className={`font-editorial text-secondary/70 ${
                    s.feature ? "mb-8 max-w-xs" : "mb-6 text-sm"
                  }`}
                >
                  {s.description}
                </p>
                <span className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest text-tertiary transition-transform group-hover:translate-x-2">
                  Discover <ArrowRight className="size-4" strokeWidth={1.25} />
                </span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
