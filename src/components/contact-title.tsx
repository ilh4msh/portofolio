import type { CSSProperties } from "react";

// Starting positions in em keep each letter inside the left column on small screens.
const letters = [
  ["C", 0, -1.02, -33],
  ["o", 1.25, 0.28, 26],
  ["n", -0.84, -0.03, -19],
  ["t", 1.9, -0.74, 43],
  ["a", -0.76, -0.96, 16],
  ["c", 0.32, 0.1, -38],
  ["t", -0.68, -1.15, -11],
  [" ", 0, 0, 0],
  ["M", 0.62, 0.23, 24],
  ["e", 1.22, -0.85, -31],
] as const;

export function ContactTitle() {
  return (
    <h2 className="contact-title" aria-label="Contact Me">
      {letters.map(([letter, x, y, angle], index) => (
        <span
          key={index}
          aria-hidden="true"
          style={
            {
              "--scatter": `translate(${x}em, ${y}em) rotate(${angle}deg)`,
            } as CSSProperties
          }
        >
          {letter}
        </span>
      ))}
    </h2>
  );
}
