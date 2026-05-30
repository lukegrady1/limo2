import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { InverseCTA } from "@/components/sections/InverseCTA";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Visual archives of the AETHER LUXE experience — the cabin signature, impeccable service, the elite fleet, and curated amenities.",
};

type Tile = {
  index: string;
  title: string;
  image: string;
  alt: string;
  /** col/row span classes for the editorial grid */
  span: string;
  aspect: string;
  sizes: string;
};

const tiles: Tile[] = [
  {
    index: "01",
    title: "The Cabin Signature",
    image: "/images/gallery/gallery-cabin-emerald-leather-interior.jpg",
    alt: "An interior close-up of a high-end limousine cabin featuring rich deep emerald leather seating and polished walnut wood accents. The lighting is soft and atmospheric, highlighting the intricate stitching and the pristine condition of the interior. The style is classic luxury, emphasizing a heritage feel with high-contrast shadows and ivory highlights.",
    span: "lg:col-span-7",
    aspect: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  {
    index: "02",
    title: "Impeccable Service",
    image: "/images/gallery/gallery-chauffeur-gloved-hand-door.jpg",
    alt: "A vertical composition showing a close-up of a chauffeur's gloved hand holding an open door of a vintage black luxury car. The focus is sharp on the texture of the white leather glove and the chrome handle. The background is a blurred, high-contrast urban environment with a deep emerald tint, evoking a sense of meticulous service and arrival.",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 42vw, 100vw",
  },
  {
    index: "03",
    title: "The Elite Fleet",
    image: "/images/gallery/gallery-sedan-fleet-classical-building.jpg",
    alt: "A wide cinematic shot of a luxury sedan fleet lined up in front of a grand, classical stone building with ornate pillars. The lighting is low-key, emphasizing the sharp lines of the vehicles and the architectural detail of the heritage site. The color palette is restricted to deep greens, blacks, and ivory, creating an aura of stability and prestige.",
    span: "lg:col-span-5",
    aspect: "aspect-[4/5]",
    sizes: "(min-width: 1024px) 42vw, 100vw",
  },
  {
    index: "04",
    title: "Curated Amenities",
    image: "/images/gallery/gallery-crystal-decanter-bar-detail.jpg",
    alt: "A focused detail shot of a crystal glass decanter and two glasses resting on a built-in bar within a luxury vehicle. The amber liquid catches the soft, warm interior light, contrasting with the dark emerald upholstery. The composition is tight and minimalist, suggesting a curated, bespoke experience for the passenger.",
    span: "lg:col-span-7",
    aspect: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  {
    index: "05",
    title: "Precision Design",
    image: "/images/gallery/gallery-grille-emblem-art-deco.jpg",
    alt: "An abstract close-up of a luxury car's front grille and emblem, rendered in high-contrast black and white with a subtle emerald wash. The sharp edges of the chrome and the intricate pattern of the mesh are highlighted by a single directional light source, creating a technical, drafted appearance that aligns with Art Deco influences.",
    span: "lg:col-span-6",
    aspect: "aspect-[3/4]",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
  {
    index: "06",
    title: "The Journey",
    image: "/images/gallery/gallery-drivers-view-coastal-road.jpg",
    alt: "A driver's perspective looking out through a clean windshield at a winding coastal road during the golden hour. The steering wheel and dashboard are visible in the foreground in shadow. The light is warm and hazy, contrasting with the deep emerald car interior. The image captures the feeling of a quiet, luxurious journey toward an exclusive destination.",
    span: "lg:col-span-6",
    aspect: "aspect-[3/4]",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Archives"
        title="Gallery"
        image="/images/gallery/gallery-hero-limousine-cobblestone-twilight.jpg"
        imageAlt="A moody, high-contrast wide shot of a sleek black luxury limousine parked on a cobblestone street in a historic European city at twilight. The scene is bathed in deep emerald and cool blue evening light, with warm golden streetlamps reflecting off the polished car surface. The aesthetic is sophisticated, heritage-driven, and whispers of exclusive nocturnal elegance."
      />

      <Section className="bg-background">
        <Container>
          <FadeIn className="mb-16 max-w-2xl">
            <Eyebrow className="mb-6">The Archive</Eyebrow>
            <h2 className="font-headline text-4xl leading-tight text-secondary-fixed-dim md:text-5xl">
              Moments of distilled refinement
            </h2>
          </FadeIn>

          <Stagger className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
            {tiles.map((t) => (
              <StaggerItem key={t.index} className={t.span}>
                <figure
                  className={`group relative ${t.aspect} overflow-hidden border border-secondary/15`}
                >
                  <Image
                    src={t.image}
                    alt={t.alt}
                    fill
                    sizes={t.sizes}
                    className="object-cover brightness-90 transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-7 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="font-label text-xs uppercase tracking-[0.4em] text-tertiary">
                      {t.index} / {t.title}
                    </span>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <InverseCTA
        eyebrow="Experience Aether"
        heading="Your Private Carriage Awaits"
        body="Discover the intersection of heritage craftsmanship and modern discretion. Our concierge team is standing by to curate your next journey."
        buttons={[
          { label: "Begin Reservation", href: "/contact" },
          { label: "View Fleet Details", href: "/fleet" },
        ]}
      />
    </>
  );
}
