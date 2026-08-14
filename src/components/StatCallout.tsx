import { AnimatedStat } from "@/components/AnimatedStat";
import type { Stat } from "@/types/resume";

export function StatCallout({ value, label }: Stat) {
  return (
    <div className="group rounded-lg border border-border bg-card p-4 transition-colors duration-300 hover:border-accent/40 hover:bg-card-hover">
      <div className="font-mono text-2xl font-semibold tabular-nums text-accent sm:text-3xl">
        <AnimatedStat value={value} />
      </div>
      <div className="mt-1 text-xs text-muted">{label}</div>
    </div>
  );
}
