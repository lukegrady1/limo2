import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

type CTAButton = { label: string; href: string; variant?: "white" | "ghost" };

/**
 * Inverse ivory closing-CTA block — the high-impact "full stop" that ends most
 * user journeys (ivory #F3EEE3 background, emerald text). Per the design system.
 */
export function InverseCTA({
  eyebrow,
  heading,
  body,
  buttons,
}: {
  eyebrow?: string;
  heading: string;
  body?: string;
  buttons: CTAButton[];
}) {
  return (
    <section className="bg-secondary-fixed py-24 text-primary-container md:py-32">
      <div className="mx-auto max-w-4xl px-margin-mobile text-center md:px-margin-desktop">
        <FadeIn>
          {eyebrow && (
            <span className="mb-4 block font-label text-xs uppercase tracking-[0.4em] text-primary-container/60">
              {eyebrow}
            </span>
          )}
          <h2 className="font-headline text-4xl leading-tight md:text-6xl">
            {heading}
          </h2>
          {body && (
            <p className="mx-auto mt-8 max-w-2xl font-editorial text-lg text-primary-container/80 md:text-xl">
              {body}
            </p>
          )}
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {buttons.map((b) => (
              <Button
                key={b.label}
                href={b.href}
                variant={b.variant ?? "white"}
                size="lg"
              >
                {b.label}
              </Button>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
