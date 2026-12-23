import type { SkillId } from "@/data/skills";

const paths = {
  search: "M17 17l4 4m-2-10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z",
  grid: "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z",
  list: "M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",
  chevron: "M6 9l6 6 6-6",
  up: "M12 19V5m-7 7 7-7 7 7",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",
  role: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-11 13a7 6 0 0 1 14 0",
  team: "M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 20a7 5 0 0 1 14 0m0-16a4 4 0 0 1 0 8m2 3q4 1 4 5",
  right: "M5 12h14m-7-7 7 7-7 7",
  left: "M19 12H5m7-7-7 7 7 7",
  down: "M12 5v14m-7-7 7 7 7-7",
  external: "M5 19 19 5M6 5h13v13",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  unzoom: "M17 17l4 4M7 11h8m4 0a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z",
  zoom: "M17 17l4 4M11 7v8m-4-4h8m4 0a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z",
  close: "M5 5l14 14M5 19 19 5",
  pause: "M6 5h4v14H6zM14 5h4v14h-4z",
  play: "M7 4v16l13-8z",
  file: "M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h6",
  globe:
    "M3 12h18M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18zm0 0c-5 5-5 13 0 18 5-5 5-13 0-18z",
};

export function Icon({
  name,
  size = 18,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
      data-icon={name}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export const socialIcons = {
  Instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  Email: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  LinkedIn: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
};
const logos: Record<SkillId, React.ReactNode> = {
  product: (
    <path d="m12 2 9 5-9 5-9-5Zm-9 5v10l9 5 9-5V7M12 12v10M7.5 4.5l9 5V13" />
  ),
  project: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 8v8m4-8v5m4-5v3" />
    </>
  ),
  research: (
    <>
      <circle cx="10" cy="10" r="7.5" />
      <circle cx="10" cy="9" r="2.5" />
      <path d="M5.5 16c0-5 9-5 9 0m1 0 6 6" />
    </>
  ),
  roadmap: <path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3ZM8 3v15m8-12v15" />,
  requirements: <path d="M9 5h6m-7-2H5v18h14V3h-3M8 13l3 3 5-6" />,
  prioritization: <path d="M4 6h16M4 12h11m-11 6h6" />,
  analysis: (
    <>
      <circle cx="10" cy="10" r="7.5" />
      <path d="m16 16 5 5M7 13v-3m3 3V6m3 7V9" />
    </>
  ),
  modeling: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 8h18M8 8v13M11 17l3-4 2 2 2-4" />
    </>
  ),
  risk: <path d="M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6ZM12 7v5m0 4h.01" />,
  business: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="3" />
      <path d="M8 7V3h8v4M2 12q10 5 20 0m-10 0v4" />
    </>
  ),
  strategy: <path d="m2 18 7-8 5 4 8-10m-7 0h7v7" />,
  communication: <path d="M3 4h18v13H9l-6 4ZM7 9h10M7 13h6" />,
  mentoring: <path d="M1 9l11-6 11 6-11 6ZM5 11v6q7 6 14 0v-6m3-1v7" />,
  adaptability: (
    <path d="M3 10a9 9 0 0 1 17-3l1 3m0-6v6h-6m6 4a9 9 0 0 1-17 3l-1-3m0 6v-6h6" />
  ),
  problemSolving: (
    <path d="M9 21h6M9 18v-2a7 7 0 1 1 6 0v2Zm3 0v-7m-2-2 2 2 2-2" />
  ),
  programming: <path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />,
  testing: <path d="M9 3h6m-5 0v7l-7 11h18l-7-11V3M7 15h10" />,
  documentation: <path d="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h6" />,
  detail: (
    <>
      <circle cx="10" cy="10" r="7.5" />
      <path d="m6 10 3 3 5-6m2 9 6 6" />
    </>
  ),
  speaking: (
    <path d="M8 12V6a4 4 0 1 1 8 0v6a4 4 0 1 1-8 0ZM5 11a7 7 0 1 0 14 0M12 18v4M8 22h8" />
  ),
  maze: (
    <path
      d="M2 19V9a3 3 0 0 1 6 0v7a2 2 0 0 0 4 0V7a2 2 0 0 1 4 0v9a3 3 0 0 0 6 0V5"
      strokeWidth={2.5}
    />
  ),
  wordpress: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m4 8 4 11 4-11 4 11 3-10q1-3-2-4M4 8h3m3 0h4" />
    </>
  ),
  vscode: (
    <path d="m3 6 3-1 15 11v4l-5 2L3 9Zm0 12 3 1L21 8V4l-5-2L3 15Zm13-16v20M21 4v16" />
  ),
  arduino: (
    <path d="M12 12C8 3 2 6 2 12s6 9 10 0 10-6 10 0-6 9-10 0Zm-7 0h4m6 0h4m-2-2v4" />
  ),
  mysql: (
    <path d="M20 18C16 9 15 4 3 3q0 5 6 7l1 5 2-3q2 4 8 6Zm-3-2 1 5 2-3h3l-5-3M7 6h.2" />
  ),
  postgres: (
    <path d="M10 12C9 5 7 3 4 4 0 5 4 18 6 18l3-3m5-3c1-7 3-9 6-8 4 1 0 14-2 14l-3-3M7 5Q12 0 17 5m-8 6q0 3 2 4v5q3 4 3-5l1-4m-5 0h.1m4 0h.1" />
  ),
  python: (
    <>
      <path d="M7 7V5q0-3 5-3t5 3v5q0 2-3 2H9q-4 0-4 5-3 0-3-5t3-5h7M10 5h.1" />
      <path d="M17 17v2q0 3-5 3t-5-3v-5q0-2 3-2h5q4 0 4-5 3 0 3 5t-3 5h-7m2 2h-.1" />
    </>
  ),
  java: (
    <path d="M14 2c0 4-7 3-3 8m5-4c-5 2-1 3-2 5M5 13q6 2 12 0l-2 5q-4 2-8 0Zm12 0q7-2 1 4M3 20q8 3 17 0" />
  ),
  c: <path d="M19 6a9 9 0 1 0 0 12" strokeWidth={4} />,
  flutter: <path d="M3 13 14 2h6L6 16Zm6 5 7-7h6l-7 7 4 4h-6Z" />,
  sql: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
      <path d="M4.5 5.5v13c0 4 15 4 15 0v-13M4.5 12c0 4 15 4 15 0" />
    </>
  ),
  figma: (
    <>
      <path d="M9 3h6a3 3 0 0 1 0 6H9a3 3 0 0 1 0-6ZM12 3v15a3 3 0 1 1-3-3h3M9 9a3 3 0 1 0 0 6" />
      <circle cx="15" cy="12" r="3" />
    </>
  ),
};
export function SkillIcon({
  id,
  className = "size-10 sm:size-12",
}: {
  id: SkillId;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {logos[id]}
    </svg>
  );
}
