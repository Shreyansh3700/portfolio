"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const NUMBER_PATTERN = /^([^\d]*)(\d*\.?\d+)(.*)$/;

export function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    const match = value.match(NUMBER_PATTERN);
    if (!isInView || !match) return;

    const [, prefix, numberText, suffix] = match;
    const target = parseFloat(numberText);
    const decimals = numberText.includes(".") ? numberText.split(".")[1].length : 0;

    const controls = animate(0, target, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplay(`${prefix}${latest.toFixed(decimals)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [isInView, value]);

  return <span ref={ref}>{display}</span>;
}
