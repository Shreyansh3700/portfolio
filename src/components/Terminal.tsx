import { heroStats } from "@/content/resume";

export function Terminal() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/10 dark:shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-muted">
          pipeline-status.sh
        </span>
      </div>
      <div className="space-y-2.5 p-5 font-mono text-[13px] leading-relaxed">
        <p className="text-muted">
          <span className="text-accent">$</span> ./pipeline-status --live
        </p>
        {heroStats.map((stat) => (
          <p key={stat.label} className="flex items-center gap-2 text-muted">
            <span className="text-[#28c840]">✓</span>
            <span className="text-fg">{stat.value}</span>
            <span>{stat.label}</span>
          </p>
        ))}
        <p className="text-muted">
          <span className="text-accent">$</span>
          <span className="cursor-blink ml-2 inline-block h-3.5 w-1.5 translate-y-0.5 bg-accent align-middle" />
        </p>
      </div>
    </div>
  );
}
