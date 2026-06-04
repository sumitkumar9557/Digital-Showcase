import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import EducationSection from "@/components/sections/EducationSection";
import AchievementsSection from "@/components/sections/AchievementsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden bg-background">
      <Navbar />
      
      <main className="flex flex-col relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <footer className="w-full py-8 text-center border-t border-white/5 bg-background/80 backdrop-blur-md relative z-10 mt-20">
        <p className="text-muted-foreground text-sm font-sans flex items-center justify-center gap-2">
          Designed & Built with <span className="text-accent animate-pulse">❤</span> by Sumit Kumar © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
