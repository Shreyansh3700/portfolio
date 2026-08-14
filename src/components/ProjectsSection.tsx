import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/content/resume";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <Container>
        <SectionHeading index="02" title="Projects" />
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => {
            const isLastOdd =
              projects.length % 2 === 1 && i === projects.length - 1;
            return (
              <Reveal
                key={project.name}
                delay={i * 0.1}
                className={isLastOdd ? "sm:col-span-2" : undefined}
              >
                <ProjectCard project={project} />
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
