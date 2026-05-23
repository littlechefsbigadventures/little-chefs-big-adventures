import { HeroSection } from "@/components/HeroSection";
import { BookFeature } from "@/components/BookFeature";
import { FeaturesGrid } from "@/components/FeaturesGrid";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BookFeature />
      <FeaturesGrid />
      <HowItWorks />
      <Testimonials />
    </>
  );
}
