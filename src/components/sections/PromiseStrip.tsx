/**
 * Trust strip — four bordered cells sitting on the lowest surface tone,
 * each pairing a tiny uppercase eyebrow with a serif value statement.
 */
const promises = [
  { label: "Certification", value: "Licensed & Insured" },
  { label: "Excellence", value: "Professional Chauffeurs" },
  { label: "Standard", value: "Spotless Fleet" },
  { label: "Trust", value: "On-time Guarantee" },
] as const;

export function PromiseStrip() {
  return (
    <section className="border-y border-secondary/10 bg-surface-container-lowest">
      <div className="mx-auto grid max-w-frame grid-cols-2 divide-x divide-secondary/10 md:grid-cols-4">
        {promises.map((p) => (
          <div key={p.label} className="px-6 py-10 text-center">
            <span className="mb-2 block font-label text-[10px] uppercase tracking-[0.3em] text-secondary/40">
              {p.label}
            </span>
            <span className="font-headline text-lg text-secondary">
              {p.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
