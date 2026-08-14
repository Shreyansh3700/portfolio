import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { EmphasisText } from "@/components/EmphasisText";
import { Reveal } from "@/components/Reveal";
import { experience } from "@/content/resume";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <Container>
        <SectionHeading index="01" title="Experience" />
        <Reveal delay={0.1}>
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="text-lg font-semibold">
              {experience.role} · {experience.company}
            </h3>
            <span className="font-mono text-sm text-muted">
              {experience.period}
            </span>
          </div>
          <ul className="relative mt-8 space-y-6 border-l border-border pl-6">
            {experience.bullets.map((bullet, i) => (
              <li key={i} className="relative text-sm leading-relaxed text-muted sm:text-base">
                <span
                  aria-hidden
                  className="absolute top-2 -left-[29px] h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg"
                />
                <EmphasisText parts={bullet} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
