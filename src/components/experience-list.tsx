import { Reveal } from "./reveal";
import Link from "next/link";
import type { Experience } from "@/data/profile";
import { getPortfolio } from "@/lib/portfolio";
import { Icon } from "./icons";
import { ProjectJump } from "./project-jump";
import { SkillTags } from "./ui";

export async function ExperienceList({
  entries,
  preview = false,
}: {
  entries: Experience[];
  preview?: boolean;
}) {
  const { projects } = await getPortfolio();
  const Title = preview ? "h3" : "h2";
  return (
    <div className="divide-y divide-line">
      {entries.map((entry, index) => {
        const related = projects.filter((project) =>
          entry.projectSlugs?.includes(project.slug),
        );
        const contributions = preview
          ? entry.contributions.slice(0, 2)
          : entry.contributions;
        return (
          <article
            key={entry.organization}
            id={preview ? undefined : "experience-" + (index + 1)}
            className={`grid gap-y-4 py-8 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-x-8 ${preview ? "" : "career-entry md:py-12"}`}
          >
            <Reveal className={preview ? "md:col-span-9" : "md:col-span-8"}>
              <Title
                className={
                  preview
                    ? "title"
                    : "text-2xl font-semibold tracking-tight sm:text-3xl"
                }
              >
                {entry.role}
              </Title>
              <p
                className={`mt-1 text-lg font-medium leading-[26px] ${preview ? "text-muted" : "text-accent"}`}
              >
                {entry.organization}
              </p>
            </Reveal>
            <p
              className={`-mt-2 text-sm font-medium text-muted md:mt-1 md:text-right ${preview ? "md:col-span-3" : "md:col-span-4"}`}
            >
              {entry.period}
            </p>
            <Reveal
              delay={55}
              className={`flex flex-col items-start gap-5 ${preview ? "md:col-span-9" : "md:col-span-12"}`}
            >
              <ul className="max-w-prose list-disc space-y-2 pl-5 leading-[26px] text-pretty text-muted">
                {contributions.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {!preview && (
                <SkillTags
                  ids={entry.skills}
                  large
                  linked={entry.skills.filter((id) =>
                    projects.some((project) => project.skills.includes(id)),
                  )}
                />
              )}
              {related.map((project) =>
                !preview ? (
                  <ProjectJump
                    key={project.slug}
                    project={project}
                    label="Related project"
                  />
                ) : (
                  <Link
                    key={project.slug}
                    className="action"
                    href={`/projects/${project.slug}`}
                  >
                    {project.title}
                    <Icon name="external" size={16} />
                  </Link>
                ),
              )}
              {preview && <SkillTags ids={entry.skills} />}
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}
