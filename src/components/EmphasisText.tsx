import type { BulletPart } from "@/types/resume";

export function EmphasisText({ parts }: { parts: BulletPart[] }) {
  return (
    <>
      {parts.map((part, i) =>
        part.emphasis ? (
          <span key={i} className="font-mono font-medium text-accent">
            {part.text}
          </span>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}
