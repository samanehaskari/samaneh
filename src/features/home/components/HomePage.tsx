import { AboutSection } from "./AboutSection";
import { HeroSection } from "./HeroSection";
import { ServicesSection } from "./ServicesSection";
import { SkillsSection } from "./SkillsSection";
import { WorksSection } from "./WorksSection";

export function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SkillsSection />
      <WorksSection />
    </main>
  );
}
