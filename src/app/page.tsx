import { HeroSection } from "@/components/sections/hero-section";
import { ArticlesSection } from "@/components/sections/articles-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ConnectSection } from "@/components/sections/connect-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ArticlesSection />
      <ProjectsSection />
      <ConnectSection />
    </main>
  );
}