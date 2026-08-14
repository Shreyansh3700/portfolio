import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { contact } from "@/content/resume";

export function ContactFooter() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <Container>
        <SectionHeading index="05" title="Contact" />
        <Reveal>
          <p className="max-w-xl text-muted">
            Open to Data Engineering and AI/ML Engineering roles — especially
            ones where data infrastructure and applied AI overlap. Reach out
            directly, or connect below.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-transform hover:-translate-y-0.5 hover:opacity-90"
            >
              <Mail size={16} />
              {contact.email}
            </a>
            <a
              href={contact.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedinIcon width={16} height={16} />
              {contact.linkedin.label}
            </a>
            <a
              href={contact.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <GithubIcon width={16} height={16} />
              {contact.github.label}
            </a>
          </div>
        </Reveal>
      </Container>
      <Container className="mt-16 border-t border-border pt-6">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} Shreyansh Pandey
        </p>
      </Container>
    </section>
  );
}
