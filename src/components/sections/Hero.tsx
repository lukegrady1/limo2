import Image from "next/image";
import { Button } from "@/components/ui/Button";

/**
 * Home hero — full-height golden-hour manor with a slow Ken Burns zoom and a
 * darkening brightness filter. Editorial serif headline + ghost/primary CTAs.
 */
export function Hero() {
  return (
    <section className="relative flex h-screen min-h-screen w-full items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/home/hero-manor-golden-hour.jpg"
          alt="A vintage luxury limousine parked gracefully in front of a majestic, ivy-covered historical manor during the golden hour."
          fill
          priority
          sizes="100vw"
          className="ken-burns object-cover brightness-[0.4]"
        />
      </div>

      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-12 px-margin-mobile md:px-margin-desktop lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="mb-8 font-headline text-5xl leading-[1.1] text-secondary-fixed-dim md:text-8xl lg:text-9xl">
            Arrive in an <br />
            <span className="italic text-tertiary">Era of Elegance</span>
          </h1>
          <p className="mb-12 max-w-xl font-editorial text-lg leading-relaxed text-secondary/80 md:text-xl">
            More than a journey—a statement of refinement. Experience the gold
            standard of chauffeured excellence across the Tri-State Area.
          </p>
          <div className="flex flex-col gap-6 sm:flex-row">
            <Button href="/contact" variant="primary" size="lg">
              Book Now
            </Button>
            <Button href="/fleet" variant="ghost" size="lg">
              View Fleet
            </Button>
          </div>
        </div>

        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="aspect-[3/4] overflow-hidden border border-secondary/20 p-4" />
        </div>
      </div>
    </section>
  );
}
