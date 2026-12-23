import { useId } from "react";

const marks = {
  experience: (
    <>
      <path
        d="M2 12 29 3 21 29 13 19 8 24 9 15Z"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path d="M2 12 29 3 9 15Z" fill="currentColor" fillOpacity=".5" />
      <path d="M8 24 11 17 29 3 13 19" />
    </>
  ),
  projects: (
    <>
      <path d="m2 10 14-7 14 7-14 7Z" fill="currentColor" fillOpacity=".32" />
      <path d="m2 16 14 7 14-7M2 22l14 7 14-7" />
    </>
  ),
  skills: <path d="m9 9-7 7 7 7m14-14 7 7-7 7M19 4l-6 24" strokeWidth={3} />,
};

export function SectionIcon({ name }: { name: keyof typeof marks }) {
  const gradient = useId();
  return (
    <svg
      viewBox="0 0 32 32"
      width="32"
      height="32"
      aria-hidden="true"
      className="size-[1em] shrink-0 text-accent"
      fill="none"
      stroke={"url(#" + gradient + ")"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={gradient} x1="0%" y1="0%" x2="100%" y2="75%">
          <stop stopColor="#8ddffb" />
          <stop offset=".6" stopColor="#85b6ff" />
          <stop offset="1" stopColor="#c1aaff" />
        </linearGradient>
      </defs>
      {marks[name]}
    </svg>
  );
}
