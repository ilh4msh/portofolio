import Link from "next/link";
import { Icon } from "@/components/icons";
import styles from "./not-found.module.css";

export const metadata = { title: "404 · Page not found" };

// Inspired by Jon Kantner's 404 Error Face, https://codepen.io/jkantner/pen/YPwZWoy
function ErrorFace() {
  return (
    <svg
      viewBox="0 0 360 360"
      className={styles.face}
      fill="none"
      stroke="currentColor"
      strokeWidth="23"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g className={styles.eyes}>
        {[0, 228].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path className={styles.lid} d="M66 24 22 132h88" />
            <path className={styles.pupil} d="M84 132v39" />
          </g>
        ))}
      </g>
      <rect
        className={styles.nose}
        x="147"
        y="24"
        width="66"
        height="147"
        rx="19"
      />
      <g className={styles.mouth}>
        <path pathLength="1" d="M180 312Q120 312 76 341" />
        <path pathLength="1" d="M180 312Q240 312 284 341" />
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[calc(100svh-var(--header-height))] flex-col items-center justify-center gap-8 py-12 text-center">
      <p aria-hidden="true">
        <ErrorFace />
      </p>
      <h1 className="heading text-balance">
        <span className="sr-only">404. </span>Page not found
      </h1>
      <Link className="button button-primary" href="/">
        <Icon name="left" /> Back home
      </Link>
    </main>
  );
}
