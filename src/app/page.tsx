import { Hero } from "@/components/sections/Hero";
import { PromiseStrip } from "@/components/sections/PromiseStrip";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { StatsStandard } from "@/components/sections/StatsStandard";
import { FleetPreview } from "@/components/sections/FleetPreview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { InverseCTA } from "@/components/sections/InverseCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <PromiseStrip />
      <ServicesOverview />
      <StatsStandard />
      <FleetPreview />
      <HowItWorks />
      <Testimonials />
      <InverseCTA
        heading="Ready for Departure?"
        body="Join the elite who choose Joey's for every milestone. Your private car is waiting."
        buttons={[
          { label: "Book Your Ride Now", href: "/contact", variant: "white" },
        ]}
      />
    </>
  );
}
