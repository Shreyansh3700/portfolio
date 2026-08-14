import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsGrid } from "@/components/SkillsGrid";
import { EducationSection } from "@/components/EducationSection";
import { ContactFooter } from "@/components/ContactFooter";

export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsGrid />
        <EducationSection />
        <ContactFooter />
      </main>
    </>
  );
}
