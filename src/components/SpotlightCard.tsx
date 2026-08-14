"use client";

import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        "spotlight rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-card-hover sm:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
