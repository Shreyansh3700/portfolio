import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/Badge";
import { EmphasisText } from "@/components/EmphasisText";
import type { Project } from "@/types/resume";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{project.name}</h3>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} on GitHub`}
            className="text-muted transition-colors hover:text-accent"
          >
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>
      <p className="mt-3 text-sm text-muted">{project.summary}</p>
      <ul className="mt-4 space-y-2.5">
        {project.highlights.map((highlight, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted">
            <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
            <span>
              <EmphasisText parts={highlight} />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>
    </SpotlightCard>
  );
}
