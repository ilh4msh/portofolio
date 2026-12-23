"use client";

import { useEffect, useRef } from "react";

const pitch = 10;
const reach = 145;
const fadeDuration = 340;
const glyphs = "---++++***##%%@";
const waveRadius = 250;
const waveDuration = 600;

type Point = { x: number; y: number };
type Wave = Point & { start: number };
type Cell = Point & { energy: number; noise: number };

// Static dots and the animated characters share the same grid, including after a resize.
function forDots(
  center: Point,
  radius: number,
  visit: (x: number, y: number) => void,
) {
  const first = (v: number) =>
    Math.floor((v - radius) / pitch) * pitch + pitch / 2;
  for (let y = first(center.y); y <= center.y + radius; y += pitch) {
    for (let x = first(center.x); x <= center.x + radius; x += pitch)
      visit(x, y);
  }
}

function drawGlyph(ctx: CanvasRenderingContext2D, cell: Cell) {
  const { x, y, energy, noise } = cell;
  // Uneven thresholds keep the character changes from forming concentric rings.
  const level = energy + (noise - 0.5) * 0.28;
  if (level <= 0) return;
  const glyph =
    glyphs[Math.min(glyphs.length - 1, Math.floor(level * glyphs.length))];
  ctx.globalAlpha = energy * (0.44 + 0.52 * noise);
  ctx.fillStyle =
    level > 0.85 ? "#e1deff" : level > 0.65 ? "#b0a6ff" : "#8b9cff";
  ctx.fillText(glyph, x, y);
}

function drawWave(ctx: CanvasRenderingContext2D, wave: Wave, now: number) {
  const progress = (now - wave.start) / waveDuration;
  ctx.fillStyle = "#92c4ff";
  forDots(wave, waveRadius, (x, y) => {
    const d = Math.hypot(x - wave.x, y - wave.y) / waveRadius;
    const pulse = (1 - Math.abs(d - progress) * 8) * (1 - progress);
    if (pulse <= 0 || d > 1) return;
    ctx.globalAlpha = pulse * 0.8;
    ctx.beginPath();
    ctx.arc(x, y, 0.8 + pulse * 2.3, 0, Math.PI * 2);
    ctx.fill();
  });
}

// Reserve the individual lines of text on sections without an opaque panel.
function textLines(ctx: CanvasRenderingContext2D) {
  const range = document.createRange();
  const lines: DOMRect[] = [];
  const labels: { box: DOMRect; mask: CanvasGradient }[] = [];
  for (const element of document.querySelectorAll(
    "main :is(h1,h2,h3,p,li,a,figcaption)",
  )) {
    if (element.closest("#penutup, .project-card, form, .skill-tags")) continue;
    if (element.matches(".section-label, .action, .button")) {
      // Keep each icon and its label in one box. Fade one row of dots
      // symmetrically instead of snapping the two edges independently.
      const box = element.getBoundingClientRect();
      if (!box.width || box.bottom < 0 || box.top > window.innerHeight)
        continue;
      const mask = ctx.createLinearGradient(
        0,
        box.top - pitch,
        0,
        box.bottom + pitch,
      );
      const edge = pitch / (box.height + 2 * pitch);
      mask.addColorStop(0, "transparent");
      mask.addColorStop(edge, "black");
      mask.addColorStop(1 - edge, "black");
      mask.addColorStop(1, "transparent");
      labels.push({ box, mask });
      continue;
    }
    range.selectNodeContents(element);
    for (const box of range.getClientRects()) {
      if (box.bottom < 0 || box.top > window.innerHeight) continue;
      // Exclude whole cells to avoid slivers of characters between lines.
      const left = Math.floor((box.left - 3) / pitch) * pitch;
      const top = Math.floor((box.top - 2) / pitch) * pitch;
      const right = Math.ceil((box.right + 3) / pitch) * pitch;
      const bottom = Math.ceil((box.bottom + 2) / pitch) * pitch;
      lines.push(new DOMRect(left, top, right - left, bottom - top));
    }
  }
  return { lines, labels };
}

export function Background() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const layer = canvas.current!;
    const ctx = layer.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cells = new Map<number, Cell>();
    let waves: Wave[] = [];
    let cursor: Point | null = null;
    let target: Point | null = null;
    let masks: ReturnType<typeof textLines> | null = null;
    let frame = 0;
    let last = 0;
    let settleAt = 0;
    let timer: number;

    const draw = (now: number) => {
      frame = 0;
      const dt = Math.max(0, now - last);
      last = now;
      ctx.clearRect(0, 0, layer.width, layer.height);

      for (const [key, cell] of cells) {
        cell.energy -= dt / fadeDuration;
        if (cell.energy <= 0) cells.delete(key);
      }

      // The cursor eases into place. Each visited cell then fades independently.
      if (target && cursor) {
        const moving =
          Math.hypot(target.x - cursor.x, target.y - cursor.y) > 0.3;
        if (moving) settleAt = now + fadeDuration;
        const ease = moving ? 1 - Math.exp(-Math.min(dt, 60) / 45) : 1;
        cursor.x += (target.x - cursor.x) * ease;
        cursor.y += (target.y - cursor.y) * ease;
        const { x: cx, y: cy } = cursor;
        forDots(cursor, reach, (x, y) => {
          const energy = 1 - Math.hypot(x - cx, (y - cy) * 1.24) / reach;
          if (energy <= 0) return;
          const key = y * (layer.width + reach * 2) + x;
          let cell = cells.get(key);
          if (!cell) {
            const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
            cell = { x, y, energy: 0, noise: seed - Math.floor(seed) };
            cells.set(key, cell);
          }
          cell.energy = Math.max(cell.energy, energy);
        });
      }

      for (const cell of cells.values()) drawGlyph(ctx, cell);
      waves = waves.filter((wave) => now - wave.start < waveDuration);
      for (const wave of waves) drawWave(ctx, wave, now);

      masks ??= textLines(ctx);
      for (const line of masks.lines)
        ctx.clearRect(line.x, line.y, line.width, line.height);
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "destination-out";
      for (const { box, mask } of masks.labels) {
        ctx.fillStyle = mask;
        ctx.fillRect(
          box.left - 6,
          box.top - pitch,
          box.width + 12,
          box.height + 2 * pitch,
        );
      }
      ctx.restore();

      if (waves.length || (target ? now < settleAt : cells.size > 0))
        frame = requestAnimationFrame(draw);
    };

    function schedule() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(draw);
    }
    function invalidate() {
      masks = null;
      if (cursor || waves.length || cells.size) schedule();
    }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      layer.width = Math.round(layer.clientWidth * ratio);
      layer.height = Math.round(layer.clientHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.font = "10px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      cells.clear();
      invalidate();
    };
    const reset = () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      cells.clear();
      cursor = target = null;
      waves = [];
      ctx.clearRect(0, 0, layer.width, layer.height);
    };
    function leave() {
      cursor = target = null;
      schedule();
    }
    function move(event: PointerEvent) {
      const down = event.type === "pointerdown";
      const touch = event.pointerType === "touch";
      if (motion.matches || (touch && !down)) return;
      window.clearTimeout(timer);
      target = { x: event.clientX, y: event.clientY };
      if (!cursor || touch) {
        cursor = { ...target };
        settleAt = performance.now() + fadeDuration;
      }
      if (down) {
        waves.push({ ...target, start: performance.now() });
        if (waves.length > 4) waves.shift();
      }
      if (touch) timer = window.setTimeout(leave, 280);
      schedule();
    }
    function exit(event: PointerEvent) {
      if (event.pointerType !== "touch") leave();
    }

    resize();
    const observer = new ResizeObserver(invalidate);
    observer.observe(document.body);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("blur", reset);
    document.documentElement.addEventListener("pointerleave", exit);
    document.addEventListener("animationend", invalidate);
    motion.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", invalidate);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("blur", reset);
      document.documentElement.removeEventListener("pointerleave", exit);
      document.removeEventListener("animationend", invalidate);
      motion.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="dot-field pointer-events-none fixed inset-0 -z-10 size-full"
      style={{ backgroundSize: `${pitch}px ${pitch}px` }}
    />
  );
}
