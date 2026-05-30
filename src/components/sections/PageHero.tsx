import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

type HeroButton = { label: string; href: string; variant?: "primary" | "ghost" };

/**
 * Interior page hero strip — eyebrow + large editorial title over an optional
 * darkened background image. Offsets the fixed header via top padding.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  buttons,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  buttons?: HeroButton[];
  align?: "left" | "center";
}) {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden border-b border-secondary/10 pt-32 pb-20">
      {image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
      )}
      <div
        className={`relative z-10 mx-auto w-full max-w-frame px-margin-mobile md:px-margin-desktop ${
          align === "center" ? "text-center" : ""
        }`}
      >
        <FadeIn>
          {eyebrow && (
            <span className="mb-6 block font-label text-xs uppercase tracking-[0.4em] text-tertiary">
              {eyebrow}
            </span>
          )}
          <h1 className="max-w-4xl font-headline text-5xl leading-[1.05] text-secondary-fixed-dim md:text-7xl">
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-8 max-w-xl font-editorial text-lg text-secondary/80 md:text-xl ${
                align === "center" ? "mx-auto" : ""
              }`}
            >
              {subtitle}
            </p>
          )}
          {buttons && buttons.length > 0 && (
            <div
              className={`mt-12 flex flex-col gap-4 sm:flex-row ${
                align === "center" ? "justify-center" : ""
              }`}
            >
              {buttons.map((b) => (
                <Button
                  key={b.label}
                  href={b.href}
                  variant={b.variant ?? "primary"}
                  size="lg"
                >
                  {b.label}
                </Button>
              ))}
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
