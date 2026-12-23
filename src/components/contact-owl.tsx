"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { OwlArt } from "./owl-art";
import styles from "./contact-owl.module.css";

type OwlProps = {
  status: "idle" | "sending" | "done";
  hint?: string;
};

export function ContactOwl({ status, hint }: OwlProps) {
  const [position, setPosition] = useState(50);
  const owl = useRef<HTMLDivElement>(null);
  const arc = useId();
  const mood = hint ? "error" : status;
  const caption =
    hint ||
    (status === "done"
      ? "Thank you!"
      : status === "sending"
        ? "Sending…"
        : "Drag me");

  useEffect(() => {
    const bird = owl.current!;
    const form = bird.closest("form")!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let target: { x: number; y: number } | HTMLElement | null = null;

    function draw() {
      frame = 0;
      const box = bird.getBoundingClientRect();
      let center = target;
      if (center instanceof HTMLElement) {
        const { left, top, width, height } = center.getBoundingClientRect();
        center = { x: left + width / 2, y: top + height / 2 };
      }
      const dx = center ? center.x - box.left - box.width / 2 : 0;
      const dy = center ? center.y - box.top - box.height * 0.43 : 0;
      // Limit pupil travel in the SVG coordinate system, even on a small phone.
      const radius = Math.max(70, Math.hypot(dx, dy));
      bird.style.setProperty("--look-x", (8 * dx) / radius + "px");
      bird.style.setProperty("--look-y", (8 * dy) / radius + "px");
      bird.style.setProperty("--tilt", (3 * dx) / radius + "deg");
    }

    function schedule() {
      if (visible && !frame && !motion.matches)
        frame = requestAnimationFrame(draw);
    }
    function follow(event: PointerEvent) {
      target = { x: event.clientX, y: event.clientY };
      schedule();
    }
    function focus(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement)) return;
      target = event.target;
      schedule();
    }
    function rest() {
      target = null;
      schedule();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(bird);
    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("pointerdown", follow, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    motion.addEventListener("change", schedule);
    document.documentElement.addEventListener("pointerleave", rest);
    window.addEventListener("blur", rest);
    form.addEventListener("focusin", focus);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", schedule);
      document.documentElement.removeEventListener("pointerleave", rest);
      window.removeEventListener("blur", rest);
      form.removeEventListener("focusin", focus);
    };
  }, []);

  return (
    <div className={styles.track} data-mood={mood}>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        aria-label="Move the owl"
        aria-valuetext={position + "% from the left"}
        className={styles.slider}
        onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
      />
      <div
        ref={owl}
        className={styles.owl}
        style={{ "--position": position + "%" } as CSSProperties}
        aria-hidden="true"
      >
        <svg className={styles.caption} viewBox="0 0 220 64">
          <path id={arc} d="M4 58Q110 -21 216 58" fill="none" />
          <text textAnchor="middle">
            <textPath href={"#" + arc} startOffset="50%">
              {caption}
            </textPath>
          </text>
        </svg>
        <OwlArt />
      </div>
    </div>
  );
}
