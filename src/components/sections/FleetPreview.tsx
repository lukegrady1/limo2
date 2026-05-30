import Image from "next/image";
import { Eyebrow } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";

/** Horizontal snap-scroll gallery of three signature vehicles. */
const vehicles = [
  {
    name: "Lincoln MKT Stretch",
    seats: "Seats 8-10",
    image: "/images/home/fleet-lincoln-stretch.jpg",
    alt: "Classic stretch limousine in pristine black, parked against a modern glass architecture background.",
  },
  {
    name: "Executive Sprinter",
    seats: "Seats 14",
    image: "/images/home/fleet-sprinter.jpg",
    alt: "Modern Mercedes Sprinter executive van, luxury configuration. Deep black finish, tinted windows.",
  },
  {
    name: "Luxury SUV",
    seats: "Seats 6",
    image: "/images/home/fleet-suv.jpg",
    alt: "Sleek black Cadillac Escalade SUV, polished to a mirror finish.",
  },
] as const;

export function FleetPreview() {
  return (
    <section className="overflow-hidden py-24 md:py-32">
      <FadeIn className="mx-auto mb-16 max-w-frame px-margin-mobile md:px-margin-desktop">
        <Eyebrow className="mb-4">The Selection</Eyebrow>
        <h2 className="font-headline text-5xl text-on-surface">
          Pristine Fleet Gallery
        </h2>
      </FadeIn>

      <div className="scroll-hide flex snap-x gap-8 overflow-x-auto px-margin-mobile md:px-margin-desktop">
        {vehicles.map((v) => (
          <div
            key={v.name}
            className="group w-[350px] flex-none snap-center border border-secondary/10 p-4 md:w-[600px]"
          >
            <div className="relative mb-6 aspect-video overflow-hidden">
              <Image
                src={v.image}
                alt={v.alt}
                fill
                sizes="(min-width: 768px) 600px, 350px"
                className="object-cover transition-all duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex items-baseline justify-between">
              <h3 className="font-headline text-2xl text-secondary">
                {v.name}
              </h3>
              <span className="font-editorial text-sm text-secondary/40">
                {v.seats}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
