import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/** Two client quotes with a terracotta left keyline. */
const testimonials = [
  {
    quote:
      "The attention to detail was beyond anything I've experienced in Boston. The car was immaculate and the chauffeur knew the city perfectly.",
    cite: "Benjamin Sterling",
  },
  {
    quote:
      "Joey's made our wedding transport seamless. Professional, punctual, and truly elegant. They are the only service we use now.",
    cite: "Eleanor Vance",
  },
] as const;

export function Testimonials() {
  return (
    <section className="px-margin-mobile py-24 md:px-margin-desktop md:py-32">
      <Stagger className="mx-auto grid max-w-4xl grid-cols-1 gap-20 md:grid-cols-2">
        {testimonials.map((t) => (
          <StaggerItem
            key={t.cite}
            className="border-l border-tertiary py-4 pl-12"
          >
            <p className="mb-6 font-headline text-2xl italic leading-relaxed text-secondary">
              &ldquo;{t.quote}&rdquo;
            </p>
            <cite className="font-editorial text-sm uppercase not-italic tracking-widest text-tertiary">
              {t.cite}
            </cite>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
