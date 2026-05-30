import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/** "Securing Your Journey" — three numbered booking steps. */
const steps = [
  {
    number: "01",
    title: "Inquire",
    copy: "Submit your details through our secure concierge portal or a simple phone call.",
  },
  {
    number: "02",
    title: "Confirm",
    copy: "Receive a tailored itinerary and transparent quote for your bespoke experience.",
  },
  {
    number: "03",
    title: "Arrive",
    copy: "Your chauffeur awaits. Step into a world of comfort and arrive in unparalleled style.",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="border-y border-tertiary/20 bg-surface-container-low px-margin-mobile py-24 md:px-margin-desktop md:py-32">
      <div className="mx-auto max-w-frame">
        <FadeIn className="mb-24 text-center">
          <h2 className="mb-4 font-headline text-5xl text-on-surface">
            Securing Your Journey
          </h2>
          <div className="deco-line mx-auto w-48" />
        </FadeIn>

        <Stagger className="grid grid-cols-1 gap-20 md:grid-cols-3">
          {steps.map((s) => (
            <StaggerItem key={s.number} className="group relative text-center">
              <span className="mb-6 block font-headline text-6xl italic text-tertiary/20 transition-colors duration-500 group-hover:text-tertiary">
                {s.number}
              </span>
              <h3 className="mb-4 font-label text-lg uppercase tracking-widest text-secondary">
                {s.title}
              </h3>
              <p className="font-editorial text-secondary/60">{s.copy}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
