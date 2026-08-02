import { AboutSection } from "./AboutSection";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";

export function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      {/* Temporary spacer to test Services horizontal scroll */}
      <div className="h-[200vh] w-full bg-white" aria-hidden />
    </main>
  );
}
