import { FadeIn } from "@/components/motion/FadeIn";

/** "The Joey's Standard" — three heritage stats divided by ivory keylines. */
const stats = [
  {
    value: "15+",
    label: "Years of Heritage",
    copy: "A legacy built on trust, founded in the heart of the Tri-State Area since 1998.",
  },
  {
    value: "50k+",
    label: "Seamless Rides",
    copy: "Delivering excellence across thousands of miles and countless miles of smiles.",
  },
  {
    value: "24h",
    label: "Concierge Support",
    copy: "We never sleep, ensuring your arrangements are perfectly executed day or night.",
  },
] as const;

export function StatsStandard() {
  return (
    <section className="border-y border-secondary/5 bg-surface-container py-24 md:py-32">
      <div className="mx-auto max-w-frame px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 gap-16 divide-y divide-secondary/10 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {stats.map((s, i) => (
            <FadeIn
              key={s.value}
              delay={i * 0.1}
              className={`py-12 text-center lg:py-0 lg:text-left ${
                i === 0 ? "lg:pr-16" : i === 1 ? "lg:px-16" : "lg:pl-16"
              }`}
            >
              <span className="mb-4 block font-headline text-8xl text-tertiary">
                {s.value}
              </span>
              <h3 className="mb-4 font-label text-lg uppercase tracking-widest text-secondary">
                {s.label}
              </h3>
              <p className="font-editorial text-secondary/60">{s.copy}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
