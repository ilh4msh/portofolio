"use client";

import { useId, useState } from "react";
import type { ForecastYear } from "@/data/projects";

const metrics = [
  ["revenue", "Net revenue"],
  ["operatingProfit", "Operating profit"],
  ["cashFlow", "Cumulative cash flow"],
] as const;

const inMillions = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function FinancialForecast({ years }: { years: ForecastYear[] }) {
  const group = useId();
  const [index, setIndex] = useState(years.length - 1);
  const selected = years[index];
  if (!selected) return null;

  return (
    <div className="rounded-2xl border border-line bg-panel p-4 sm:p-6">
      <fieldset>
        <legend className="mb-3 text-sm font-medium text-muted">
          Projected figures in millions of IDR, before tax
        </legend>
        <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-canvas p-1">
          {years.map((_, i) => (
            <label key={i} className="cursor-pointer">
              <input
                type="radio"
                name={group}
                checked={index === i}
                onChange={() => setIndex(i)}
                className="peer sr-only"
              />
              <span className="flex min-h-10 items-center justify-center rounded-lg text-xs font-semibold text-muted transition-colors hover:text-ink peer-checked:bg-accent peer-checked:text-canvas peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent sm:text-sm">
                Year {i + 1}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <dl
        className="mt-4 grid gap-3 sm:mt-6 sm:grid-cols-3"
        aria-live="polite"
        aria-atomic="true"
      >
        {metrics.map(([key, label]) => (
          <div
            key={key}
            className="flex items-center justify-between gap-2 sm:block"
          >
            <dt className="text-sm text-muted">{label}</dt>
            <dd
              className={`text-lg font-semibold tabular-nums sm:mt-1 sm:text-2xl ${selected[key] < 0 ? "text-rose-300" : key === "cashFlow" ? "text-emerald-300" : "text-ink"}`}
            >
              {inMillions.format(selected[key] / 1_000_000)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
