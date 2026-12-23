"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact Me"],
];

export function Header({ name }: { name: string }) {
  const path = usePathname();
  const SectionLink = path === "/" ? "a" : Link;
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const sections =
      path === "/" ? links.map(([id]) => document.getElementById(id)) : [];
    function update() {
      frame = 0;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const fraction =
        maxScroll > 0
          ? Math.max(0, Math.min(1, window.scrollY / maxScroll))
          : 0;
      progress.current!.style.transform = `scaleX(${fraction})`;
      let current = "";
      for (const target of sections) {
        if (
          target &&
          target.getBoundingClientRect().top <= window.innerHeight * 0.32
        )
          current = target.id;
      }
      setSection(fraction >= 0.999 ? "contact" : current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [path]);

  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-canvas/95 backdrop-blur-sm"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap flex h-16 items-center justify-between md:h-20">
        <SectionLink
          href="/#profile"
          className="title rounded px-1 transition-colors hover:text-accent"
          onClick={() => setOpen(false)}
        >
          {name}
        </SectionLink>
        <button
          type="button"
          ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
          className="menu-toggle flex size-11 flex-col items-center justify-center gap-2 rounded-lg text-ink hover:text-accent aria-expanded:text-accent md:hidden"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav
          id="navigation"
          aria-label="Main navigation"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-y border-line bg-canvas px-5 py-2 text-sm font-medium shadow-xl md:static md:flex md:flex-row md:gap-8 md:border-none md:bg-transparent md:p-0 md:shadow-none`}
        >
          {links.map(([id, label]) => {
            const active =
              path === "/" ? section === id : path.startsWith("/" + id);
            const highlight =
              active || (path === "/" && !section && id === "contact");
            return (
              <SectionLink
                key={id}
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active ? "location" : undefined}
                className={`nav-link py-3 transition-colors hover:text-accent ${highlight ? "text-accent" : "text-muted"}`}
              >
                {label}
              </SectionLink>
            );
          })}
        </nav>
      </div>
      <div
        ref={progress}
        aria-hidden="true"
        className="reading-progress absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
