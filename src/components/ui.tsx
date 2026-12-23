"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import type { SkillId } from "@/data/skills";
import { useSkillLabels } from "./skill-context";
import { Icon, SkillIcon } from "./icons";

type ButtonProps = (
  | ({ href: string } & ComponentProps<"a">)
  | ({ href?: never } & ComponentProps<"button">)
) & { variant?: "primary" | "outline" | "submit" };

export function Button({
  variant = "outline",
  className = "",
  ...props
}: ButtonProps) {
  const style = `button button-${variant} ${className}`;
  if (props.href !== undefined) return <a className={style} {...props} />;
  return <button type="button" className={style} {...props} />;
}

export function SkillTags({
  ids,
  large = false,
  linked = [],
}: {
  ids: SkillId[];
  large?: boolean;
  linked?: SkillId[];
}) {
  const skills = useSkillLabels();
  return (
    <ul className="skill-tags flex flex-wrap gap-2" aria-label="Skills">
      {ids.map((id) => {
        const label = (
          <>
            <SkillIcon id={id} className="size-[1.25em] text-accent" />
            {skills[id]}
          </>
        );
        const style =
          "flex items-center gap-1.5 rounded-full " +
          (large
            ? "px-3.5 py-1.5 text-sm"
            : "px-3 py-1 text-xs tracking-[0.2px]");
        return (
          <li
            key={id}
            className="rounded-full border border-line bg-tag font-medium text-pale"
          >
            {linked.includes(id) ? (
              <Link
                className={style}
                href={"/projects?skill=" + id}
                aria-label={"View projects using " + skills[id]}
              >
                {label}
                <Icon name="external" size={12} />
              </Link>
            ) : (
              <span className={style}>{label}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
