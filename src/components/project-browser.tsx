"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import type { ProjectCardData } from "@/data/projects";
import { useSkillLabels } from "./skill-context";
import { ProjectGrid } from "./project-grid";
import { Icon } from "./icons";
import { Button } from "./ui";

const batchSize = 8;
type Props = { items: ProjectCardData[] };

export function ProjectBrowser({ items }: Props) {
  const params = useSearchParams();
  return <ProjectResults items={items} query={params.toString()} />;
}

// Render the same layout while the static page waits for the browser's URL.
export function ProjectResults({
  items,
  query = "",
}: Props & { query?: string }) {
  const skills = useSkillLabels();
  const available = [...new Set(items.flatMap((item) => item.skills))].sort(
    (a, b) => skills[a].localeCompare(skills[b]),
  );
  const input = useRef<HTMLInputElement>(null);
  const [filters, setFilters] = useState(() => {
    const params = new URLSearchParams(query);
    return {
      q: params.get("q") ?? "",
      skill: available.find((id) => id === params.get("skill")) ?? "",
      list: params.get("view") === "list",
      count: params.get("all") === "1" ? items.length : batchSize,
    };
  });
  const { q, skill, list, count } = filters;
  function update(change: Partial<typeof filters>) {
    const next = { ...filters, ...change };
    if ("q" in change || "skill" in change) next.count = batchSize;
    setFilters(next);
    const url = new URL(window.location.href);
    const values = {
      q: next.q,
      skill: next.skill,
      view: next.list ? "list" : "",
      all: next.count > batchSize ? "1" : "",
    };
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    window.history.replaceState(null, "", url);
  }
  const words = q.toLowerCase().trim().split(/\s+/);
  const matches = items.filter((item) => {
    if (skill && !item.skills.some((id) => id === skill)) return false;
    const text = [
      item.title,
      item.summary,
      ...item.skills.map((id) => skills[id]),
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const visible = matches.slice(0, count);
  return (
    <section aria-label="Project collection">
      <div className="project-tools">
        <label className="project-search">
          <Icon name="search" size={20} />
          <input
            ref={input}
            type="search"
            aria-label="Search projects"
            placeholder="Search projects or skills"
            value={q}
            onChange={(e) => update({ q: e.target.value })}
          />
        </label>
        <label className="project-filter">
          <select
            aria-label="Filter by skill"
            value={skill}
            onChange={(e) => update({ skill: e.target.value })}
          >
            <option value="">All skills</option>
            {available.map((id) => (
              <option key={id} value={id}>
                {skills[id]}
              </option>
            ))}
          </select>
          <Icon name="chevron" size={16} />
        </label>
        <div role="group" aria-label="Project view" className="view-toggle">
          {(["grid", "list"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-label={mode === "grid" ? "Grid view" : "List view"}
              aria-pressed={list === (mode === "list")}
              onClick={() => update({ list: mode === "list" })}
            >
              <Icon name={mode} size={20} />
            </button>
          ))}
        </div>
      </div>
      <div className="my-5 flex items-center justify-between gap-3 text-sm text-muted">
        <p role="status">
          Showing {visible.length} of {matches.length}{" "}
          {matches.length === 1 ? "project" : "projects"}
        </p>
        {(skill || q) && (
          <button
            className="action"
            onClick={() => {
              update({ q: "", skill: "" });
              input.current?.focus();
            }}
          >
            <Icon name="close" size={15} />
            Clear filters
          </button>
        )}
      </div>
      {matches.length ? (
        <ProjectGrid items={visible} list={list} />
      ) : (
        <div className="grid justify-items-center gap-3 rounded-2xl border border-dashed border-line bg-panel/60 px-5 py-16 text-center">
          <span className="text-accent">
            <Icon name="search" size={32} />
          </span>
          <h2 className="title">No matching projects</h2>
          <p className="text-muted">
            Try another search or clear the skill filter.
          </p>
        </div>
      )}
      {matches.length > count && (
        <div className="mt-10 flex justify-center md:mt-14">
          <Button onClick={() => update({ count: items.length })}>
            Show more projects <Icon name="down" size={16} />
          </Button>
        </div>
      )}
    </section>
  );
}
