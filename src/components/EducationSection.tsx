import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCallout } from "@/components/StatCallout";
import { Reveal } from "@/components/Reveal";
import { education } from "@/content/resume";

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-28">
      <Container>
        <SectionHeading index="04" title="Education" />
        <Reveal>
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-card-hover sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-lg font-semibold">{education.degree}</h3>
              <p className="mt-1 text-sm text-muted">
                {education.school}, {education.location}
              </p>
              <p className="mt-1 font-mono text-sm text-muted">
                {education.period}
              </p>
            </div>
            <StatCallout value={education.gpa} label="CGPA" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
