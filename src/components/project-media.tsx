"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./icons";

// One pending navigation, consumed by the matching detail page after Next restores scroll.
let source: { slug: string; rect: DOMRect; time: number } | undefined;

export function ProjectLink({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const card = useRef<HTMLAnchorElement>(null);
  return (
    <Link
      ref={card}
      className="project-card group flex h-full flex-col overflow-clip rounded-xl border border-line bg-panel hover:border-accent focus-visible:border-accent"
      href={`/projects/${slug}`}
      onNavigate={() => {
        const image = card.current?.querySelector("img");
        if (image)
          source = {
            slug,
            rect: image.getBoundingClientRect(),
            time: performance.now(),
          };
      }}
    >
      {children}
    </Link>
  );
}

type MediaProps = {
  src: string;
  alt: string;
  slug?: string;
  width?: number;
  height?: number;
};

export function ProjectMedia({
  src,
  alt,
  slug,
  width = 1376,
  height = 768,
}: MediaProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);

  useLayoutEffect(() => {
    if (!slug) return;
    const previous = source;
    source = undefined;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (
      media.matches ||
      previous?.slug !== slug ||
      performance.now() - previous.time > 1800
    )
      return;
    const start = previous.rect;
    let animation: Animation | undefined;
    const cancel = () => animation?.cancel();
    const frame = requestAnimationFrame(() => {
      const button = trigger.current!;
      const end = button.getBoundingClientRect();
      if (!end.width || !start.width || media.matches) return;
      const dx = start.left - end.left;
      const dy = start.top - end.top;
      animation = button.animate(
        [
          {
            transform: `translate(${dx}px, ${dy}px) scale(${start.width / end.width})`,
            borderRadius: "24px",
          },
          { transform: "none", borderRadius: "16px" },
        ],
        { duration: 460, easing: "cubic-bezier(.19,.8,.24,1)" },
      );
    });
    media.addEventListener("change", cancel);
    return () => {
      cancelAnimationFrame(frame);
      cancel();
      media.removeEventListener("change", cancel);
    };
  }, [slug]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label={`Open image of ${alt}`}
        aria-haspopup="dialog"
        className={`media-preview relative block w-full origin-top-left overflow-hidden rounded-2xl border border-line bg-panel ${slug ? "mt-8 aspect-video shadow-lg" : ""}`}
        onClick={() => dialog.current?.showModal()}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={slug ? "size-full object-cover" : "h-auto w-full"}
          sizes={
            slug
              ? "(min-width: 1120px) 1056px, 96vw"
              : "(min-width: 780px) 716px, 94vw"
          }
          preload={Boolean(slug)}
        />
        <span className="zoom-badge absolute right-3 bottom-3 grid size-10 place-items-center rounded-full border border-line bg-canvas/90 text-ink">
          <Icon name="zoom" size={21} />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        className="image-viewer"
        onClose={() => setZoom(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button
          type="button"
          aria-label={zoom ? "Zoom out" : "Zoom in"}
          className="absolute top-3 right-18 grid size-11 place-items-center rounded-full border border-line bg-panel text-ink hover:text-accent"
          onClick={() => setZoom(!zoom)}
        >
          <Icon name={zoom ? "unzoom" : "zoom"} size={22} />
        </button>
        <button
          type="button"
          aria-label="Close image"
          className="absolute top-3 right-4 grid size-11 place-items-center rounded-full border border-line bg-panel text-ink hover:text-accent"
          onClick={() => dialog.current?.close()}
        >
          <Icon name="close" size={22} />
        </button>
        <div className="viewer-scroll">
          <button
            type="button"
            className="viewer-image"
            style={{ "--aspect": width / height } as React.CSSProperties}
            data-portrait={height > width || undefined}
            aria-pressed={zoom}
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            onClick={() => setZoom(!zoom)}
          >
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              className="h-auto w-full"
            />
          </button>
        </div>
      </dialog>
    </>
  );
}
