import { memo, useId } from "react";
import styles from "./contact-owl.module.css";

function Eye({ x, iris }: { x: number; iris: string }) {
  return (
    <g transform={`translate(${x} 86)`}>
      <g className={styles.eye}>
        <circle r="32" fill="#19294c" />
        <circle r="29" fill={iris} />
        <path
          d="M-23 7a24 24 0 0 0 46 0"
          fill="none"
          stroke="#fff3ad"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g className={styles.pupil}>
          <circle r="20" fill="#0a162f" />
          <path d="M-15 8Q0 19 15 8Q1 26-15 8" fill="#384e83" />
          <circle cx="-6" cy="-8" r="6" fill="#fff" />
          <circle cx="7" cy="5" r="2.6" fill="#c2e7ff" />
        </g>
      </g>
      <path
        className={styles.smile}
        d="M-18 4Q0-19 18 4"
        fill="none"
        stroke="#182950"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </g>
  );
}

export const OwlArt = memo(function OwlArt() {
  const id = useId();
  const paint = (part: string) => `url(#${id}-${part})`;

  return (
    <svg viewBox="0 0 220 200" aria-hidden="true" className={styles.art}>
      <defs>
        <linearGradient id={`${id}-blue`} x2="0" y2="1">
          <stop stopColor="#91bcff" />
          <stop offset=".38" stopColor="#5388dd" />
          <stop offset="1" stopColor="#254389" />
        </linearGradient>
        <linearGradient id={`${id}-down`} x2="0" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#b9d9ff" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x2="0" y2="1">
          <stop stopColor="#ffaf3e" />
          <stop offset="1" stopColor="#ffe88a" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="192" rx="72" ry="5" fill="#0b1626" opacity=".16" />
      <path
        d="M39 117C31 157 51 189 110 191C169 189 189 157 181 117Z"
        fill={paint("blue")}
        stroke="#89baff"
        strokeWidth="2"
      />
      <ellipse cx="110" cy="152" rx="56" ry="37" fill={paint("down")} />
      <path
        d="M83 152q6 10 12 0m9 0q6 10 12 0m9 0q6 10 12 0m-44 14q6 9 12 0m10 0q6 9 12 0"
        fill="none"
        stroke="#7da4e5"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <g className={styles.letter}>
        <rect
          x="71"
          y="137"
          width="78"
          height="49"
          rx="6"
          fill="#fff9e7"
          stroke="#25457e"
          strokeWidth="3"
        />
        <path
          d="m74 181 28-22m44 22-28-22M73 141l37 25 37-25"
          fill="none"
          stroke="#7293cd"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M110 158c-7-8-17 2 0 13 17-11 7-21 0-13" fill="#f36d77" />
      </g>

      {[false, true].map((right) => (
        <g
          key={String(right)}
          transform={right ? "translate(220 0) scale(-1 1)" : undefined}
        >
          <g className={styles.wing}>
            <path
              d="M53 109C23 104 9 134 16 164Q18 172 26 166Q29 181 40 172Q47 182 53 170Q71 140 53 109Z"
              fill={paint("blue")}
              stroke="#93bdff"
              strokeWidth="2"
            />
            <path
              d="M27 164Q23 148 32 135M40 171Q35 151 44 140"
              fill="none"
              stroke="#26478b"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
          <g stroke="#8f4c22" strokeWidth="1.6" fill={paint("gold")}>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={61 + i * 10}
                y={i === 1 ? 178 : 180}
                width="11"
                height={i === 1 ? 20 : 16}
                rx="5.5"
              />
            ))}
          </g>
        </g>
      ))}

      <g className={styles.head}>
        <path
          d="M31 57Q18 36 22 12Q23 6 29 10Q48 24 66 26Q110 8 154 26Q172 24 191 10Q197 6 198 12Q202 36 189 57C210 105 175 140 110 144C45 140 10 105 31 57Z"
          fill={paint("blue")}
          stroke="#a6cbff"
          strokeWidth="2.4"
        />
        <path
          d="M31 22Q43 31 59 33L38 47Q32 36 31 22M189 22Q177 31 161 33L182 47Q188 36 189 22"
          fill="#294b91"
        />
        <path
          d="M86 31l13 4-2 10Zm48 0-13 4 2 10Zm-31-4 7 16 7-16Z"
          fill="#cfebff"
        />
        <path
          d="M110 62C86 29 35 39 31 82C27 117 66 131 93 134L110 141L127 134C154 131 193 117 189 82C185 39 134 29 110 62Z"
          fill={paint("down")}
        />
        <path
          d="M38 75C47 44 83 38 106 64M182 75C173 44 137 38 114 64"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <Eye x={73} iris={paint("gold")} />
        <Eye x={147} iris={paint("gold")} />
        <g fill="#f39788" opacity=".72">
          <ellipse cx="51" cy="113" rx="9" ry="4" />
          <ellipse cx="169" cy="113" rx="9" ry="4" />
        </g>
        <path
          d="M99 107Q110 95 121 107Q119 116 110 123Q101 116 99 107"
          fill="#ef8530"
          stroke="#a75522"
          strokeWidth="2"
        />
        <path d="M100 107Q110 96 120 107L110 112Z" fill="#ffe188" />
        <path
          className={styles.brows}
          d="M50 63Q63 64 77 50M170 63Q157 64 143 50"
          fill="none"
          stroke="#28437d"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
});
