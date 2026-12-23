"use client";

import { useEffect, useRef } from "react";

// Elements remain visible without JS. Only start an entrance as a section comes into view.
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current!;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!media.matches && !element.matches(":focus-within")) {
          element.style.setProperty("--reveal-delay", delay + "ms");
          element.classList.add("enter-view");
        }
      },
      { rootMargin: "0px 0px 12px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
