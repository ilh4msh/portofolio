"use client";

import { useEffect, useRef, useState } from "react";

export function ProjectCount({ total }: { total: number }) {
  const counter = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(total);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!total || motion.matches || !("IntersectionObserver" in window)) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const progress = motion.matches
          ? 1
          : Math.min(1, Math.max(0, now - start) / 850);
        setValue(Math.round(total * (1 - (1 - progress) ** 2)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(counter.current!);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [total]);

  return (
    <span
      ref={counter}
      title={`${total} projects in this portfolio`}
      className="inline-grid min-w-[1.85em] place-items-center rounded-lg border border-accent/25 bg-tag px-2 align-[0.18em] text-[0.56em] leading-[1.6] font-semibold tracking-normal text-accent tabular-nums"
    >
      <span className="sr-only">{total} projects in this portfolio</span>
      <span aria-hidden="true">{value}</span>
    </span>
  );
}
