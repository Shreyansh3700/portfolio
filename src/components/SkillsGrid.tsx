import { Brain, Cloud, Code, Database, Server, Sparkles, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/Reveal";
import { skills } from "@/content/resume";

const categoryIcons: Record<string, LucideIcon> = {
  Programming: Code,
  "Backend Engineering": Server,
  "Data Engineering": Workflow,
  "Databases & Search": Database,
  "Cloud & DevOps": Cloud,
  "AI & LLM Engineering": Sparkles,
  "Machine Learning & NLP": Brain,
};

export function SkillsGrid() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <Container>
        <SectionHeading index="03" title="Skills" />
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((group, i) => {
            const Icon = categoryIcons[group.category] ?? Code;
            return (
              <Reveal key={group.category} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-card-hover">
                  <div className="flex items-center gap-2.5">
                    <Icon size={16} className="text-accent" />
                    <h3 className="text-sm font-medium text-fg">
                      {group.category}
                    </h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
