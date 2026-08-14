import { ArrowRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { StatCallout } from "@/components/StatCallout";
import { Terminal } from "@/components/Terminal";
import { Reveal } from "@/components/Reveal";
import { contact, heroStats, person } from "@/content/resume";

export function Hero() {
  return (
    <section className="pt-28 pb-24 sm:pt-40 sm:pb-32">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Reveal>
              <p className="font-mono text-sm text-accent">{person.eyebrow}</p>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="text-gradient">{person.name}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted">{person.summary}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-transform hover:-translate-y-0.5 hover:opacity-90"
                >
                  View projects
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  Get in touch
                </a>
                <div className="flex items-center gap-3 text-muted">
                  <a
                    href={contact.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="transition-colors hover:text-fg"
                  >
                    <GithubIcon width={20} height={20} />
                  </a>
                  <a
                    href={contact.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-fg"
                  >
                    <LinkedinIcon width={20} height={20} />
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    aria-label="Email"
                    className="transition-colors hover:text-fg"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:hidden">
                {heroStats.map((stat) => (
                  <StatCallout key={stat.label} {...stat} />
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="hidden lg:block">
            <Terminal />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
