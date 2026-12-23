"use client";

import { useEffect, useRef, useState } from "react";
import type { SkillId } from "@/data/skills";
import { useSkillLabels } from "./skill-context";
import { Icon, SkillIcon } from "./icons";
import { SectionIcon } from "./section-icon";

const pixelsPerSecond = 48;

export function SkillCarousel({ ids }: { ids: SkillId[] }) {
  const skills = useSkillLabels();
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; start: number } | null>(null);
  const timer = useRef<number>(undefined);
  const [tip, setTip] = useState<{ id: SkillId; left: number } | null>(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPaused(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const row = track.current!;
    // The middle copy is keyboard-accessible. Its neighbours keep native swipes continuous.
    row.scrollLeft = row.scrollWidth / 3;
    function wrap() {
      const width = row.scrollWidth / 3;
      const offset =
        row.scrollLeft < width / 2
          ? width
          : row.scrollLeft >= width * 2
            ? -width
            : 0;
      if (offset) {
        row.scrollLeft += offset;
        if (drag.current) drag.current.start += offset;
      }
    }
    row.addEventListener("scroll", wrap);
    return () => {
      row.removeEventListener("scroll", wrap);
      window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (paused || tip) return;
    const row = track.current!;
    let frame = 0;
    let last = 0;
    let distance = 0;
    let previous = row.scrollLeft;
    let resumeAt = 0;
    const hover = window.matchMedia("(hover: hover)");
    function advance(now: number) {
      const elapsed = Math.min(50, now - last);
      last = now;
      if (
        previous !== row.scrollLeft &&
        Math.abs(previous - row.scrollLeft) < row.scrollWidth / 3
      )
        resumeAt = now + 600;
      if (
        now >= resumeAt &&
        !drag.current &&
        !row.matches(":focus-within, :active") &&
        !(hover.matches && row.matches(":hover"))
      ) {
        distance += (elapsed * pixelsPerSecond) / 1000;
        if (distance >= 1) {
          row.scrollLeft += Math.floor(distance);
          distance %= 1;
        }
      }
      previous = row.scrollLeft;
      frame = requestAnimationFrame(advance);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(advance);
    });
    observer.observe(row);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, tip]);

  function show(button: HTMLButtonElement, id: SkillId, temporary = false) {
    const bounds = button.getBoundingClientRect();
    const left =
      bounds.left -
      track.current!.getBoundingClientRect().left +
      bounds.width / 2;
    setTip({ id, left });
    window.clearTimeout(timer.current);
    if (temporary) timer.current = window.setTimeout(() => setTip(null), 1700);
  }

  return (
    <div className="overflow-clip rounded-xl border border-line bg-canvas">
      <div className="flex items-center justify-between border-b border-line bg-[repeating-linear-gradient(0deg,#102037_0px,#102037_2px,#14243a_3px)] px-5 py-3 sm:px-6">
        <h2 className="title flex items-center gap-2.5">
          <SectionIcon name="skills" />
          Skills
        </h2>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          className="flex items-center gap-1.5 rounded-md border border-line bg-canvas px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <Icon
            key={paused ? "play" : "pause"}
            name={paused ? "play" : "pause"}
            size={14}
          />
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div className="sheen relative overflow-hidden">
        {tip && (
          <span
            key={tip.id}
            role="tooltip"
            className="pointer-events-none absolute top-1 z-10 -translate-x-1/2 rounded-md border border-accent bg-tag px-2.5 py-1 text-xs font-medium whitespace-nowrap shadow-[0_0_24px_#85b6ff55] sm:top-1.5"
            style={{ left: `clamp(88px, ${tip.left}px, 100% - 88px)` }}
          >
            {skills[tip.id]}
          </span>
        )}
        <div
          ref={track}
          className="skill-track flex h-28 cursor-grab items-center overflow-x-auto overscroll-x-contain select-none [scrollbar-width:none] active:cursor-grabbing sm:h-32"
          onPointerDown={(event) => {
            if (event.pointerType === "touch") setTip(null);
            if (event.pointerType !== "mouse" || event.button !== 0) return;
            event.preventDefault();
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = {
              x: event.clientX,
              start: event.currentTarget.scrollLeft,
            };
          }}
          onPointerMove={(event) => {
            if (!drag.current) return;
            const delta = drag.current.x - event.clientX;
            if (Math.abs(delta) > 3) {
              setTip(null);
              event.currentTarget.scrollLeft = drag.current.start + delta;
            }
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") setTip(null);
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            const buttons = Array.from(
              event.currentTarget.querySelectorAll<HTMLButtonElement>(
                "button[tabindex='0']",
              ),
            );
            const index = buttons.indexOf(event.target as HTMLButtonElement);
            if (index < 0) return;
            event.preventDefault();
            const step = event.key === "ArrowRight" ? 1 : -1;
            buttons[(index + step + buttons.length) % buttons.length].focus();
          }}
        >
          {[-1, 0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy !== 0}>
              {ids.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-label={skills[id]}
                  data-skill={id}
                  data-highlight={tip?.id === id ? "" : undefined}
                  tabIndex={copy === 0 ? 0 : -1}
                  className={`grid h-20 w-24 shrink-0 place-items-center rounded-xl cursor-[inherit] transition duration-150 focus-visible:-outline-offset-4 sm:w-32 ${tip?.id === id ? "text-accent motion-safe:translate-y-1 motion-safe:scale-105" : ""}`}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse" && !drag.current)
                      show(event.currentTarget, id);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") setTip(null);
                  }}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) {
                      event.currentTarget.scrollIntoView({
                        block: "nearest",
                        inline: "nearest",
                      });
                      show(event.currentTarget, id);
                    }
                  }}
                  onBlur={() => setTip(null)}
                  onClick={(event) => {
                    if (event.detail === 0) show(event.currentTarget, id);
                    else {
                      event.currentTarget.blur();
                      show(event.currentTarget, id, true);
                    }
                  }}
                >
                  <SkillIcon id={id} />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
