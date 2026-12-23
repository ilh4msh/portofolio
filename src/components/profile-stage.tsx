"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./profile-stage.module.css";

type ProfileStageProps = {
  children: React.ReactNode;
  lead: string;
  phrases: string[];
};

export function ProfileStage({ children, lead, phrases }: ProfileStageProps) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const count = phrases.length;

  useEffect(() => {
    if (count < 2) return;
    const outer = track.current!;
    const sticky = stage.current!;
    const element = panel.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastProgress = -1;

    function update() {
      frame = 0;
      if (motion.matches) return;
      // Measure only the distance travelled while the profile is pinned.
      const travel = outer.clientHeight - sticky.offsetHeight;
      if (travel <= 0) return;
      const distance =
        sticky.getBoundingClientRect().top - outer.getBoundingClientRect().top;
      const progress = Math.max(0, Math.min(1, distance / travel));
      if (progress === lastProgress) return;
      lastProgress = progress;
      element.style.setProperty("--progress", progress.toFixed(4));
      // Give the final phrase a full interval before releasing the panel.
      setCurrent(Math.min(count - 1, Math.floor(progress * count)));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      const center = element.offsetTop + element.offsetHeight / 2;
      sticky.style.setProperty("--panel-center", center + "px");
      schedule();
    }
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    resize.observe(sticky);
    resize.observe(outer);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, [count]);

  return (
    <section
      ref={track}
      id="profile"
      className={`${styles.track} border-b border-divider`}
      style={{ "--intervals": count > 1 ? count : 0 } as CSSProperties}
    >
      <div
        ref={stage}
        className={`${styles.stage} wrap grid items-center gap-6 pt-6 pb-9 md:grid-cols-12 md:gap-7 md:pt-16 md:pb-12 lg:gap-12`}
      >
        {children}
        <div
          ref={panel}
          id="penutup"
          className={`${styles.panel} order-last md:col-span-12`}
          style={{ "--current": current } as CSSProperties}
        >
          <p className="text-sm font-medium tracking-normal sm:text-base">
            {lead}
          </p>
          <div className={styles.window}>
            <ul role="list">
              {phrases.map((phrase, index) => (
                <li
                  key={phrase}
                  className={index === current ? styles.active : undefined}
                >
                  {phrase}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.ribbon} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
