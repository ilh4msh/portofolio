"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icons";

type Stop = { id: string; label: string; note?: string };

export function ReadingNav({ items, title }: { items: Stop[]; title: string }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id));
    let frame = 0;
    let limit = 0;
    function update() {
      frame = 0;
      let current = 0;
      targets.forEach((target, index) => {
        if (target && target.getBoundingClientRect().top <= limit)
          current = index;
      });
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
      ) {
        // Several short sections may share the same final scroll position.
        const selected = items.findIndex(
          (item) => "#" + item.id === window.location.hash,
        );
        const target = targets[selected];
        current =
          target && target.getBoundingClientRect().top >= limit - 34
            ? selected
            : items.length - 1;
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      // Match the CSS anchor offsets on both sides of the sticky-nav breakpoint.
      const padding = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      const margin = targets[0]
        ? parseFloat(getComputedStyle(targets[0]).scrollMarginTop)
        : 0;
      limit = padding + margin + 32;
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("hashchange", schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", schedule);
    };
  }, [items]);

  return (
    <nav className="reading-nav" aria-label={title}>
      <div className="reading-rail">
        <p className="mb-2 flex items-center gap-2 border-b border-line pb-3 text-sm font-semibold text-ink">
          <Icon name="list" size={17} />
          {title}
        </p>
        <ol>
          {items.map(({ id, label, note }, i) => (
            <li key={id} data-passed={i < active}>
              <a
                href={"#" + id}
                aria-current={i === active ? "location" : undefined}
              >
                {note && <span>{note}</span>}
                {label}
              </a>
            </li>
          ))}
        </ol>
      </div>
      <label className="reading-picker hidden">
        <span aria-hidden="true">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </span>
        <select
          aria-label={title}
          value={items[active]?.id}
          onChange={(e) => {
            window.location.hash = e.target.value;
          }}
        >
          {items.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <Icon name="chevron" size={16} />
      </label>
    </nav>
  );
}
