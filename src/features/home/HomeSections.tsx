import { Hero } from "./Hero";
import { LogoMarquee } from "./LogoMarquee";
import { ProductShowcase } from "./ProductShowcase";
import { SolutionsGrid } from "./SolutionsGrid";
import { TutorialRail } from "./TutorialRail";
import { Testimonials } from "./Testimonials";
import { PricingCards } from "./PricingCards";
import { FAQ } from "./FAQ";
import { FinalCTA } from "./FinalCTA";

export function HomeSections() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <ProductShowcase />
      <SolutionsGrid />
      <TutorialRail />
      <Testimonials />
      <PricingCards />
      <FAQ />
      <FinalCTA />
    </>
  );
}
