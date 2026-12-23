import Image from "next/image";
import { ProjectLink } from "./project-media";
import { Reveal } from "./reveal";
import type { ProjectCardData } from "@/data/projects";
import { Icon } from "./icons";
import { SkillTags } from "./ui";

function ProjectCard({
  project,
  preview,
}: {
  project: ProjectCardData;
  preview: boolean;
}) {
  const Title = preview ? "h3" : "h2";
  return (
    <ProjectLink slug={project.slug}>
      <div className="project-thumb sheen relative aspect-video overflow-hidden border-b border-line">
        <Image
          src={project.cover}
          alt=""
          fill
          sizes="(min-width: 1120px) 512px, (min-width: 768px) 46vw, 94vw"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 grow flex-col justify-center p-5 sm:p-6">
        <Title className="title transition-colors group-hover:text-accent">
          {project.title}
        </Title>
        <p className="mt-2 mb-4 grow leading-[26px] text-pretty text-muted">
          {project.summary}
        </p>
        {!preview && project.skills.length > 0 && (
          <SkillTags ids={project.skills} />
        )}
        <span className={preview ? "action" : "action mt-5"}>
          {project.preview ? "Preview project" : "View project"}{" "}
          <Icon name="right" />
        </span>
      </div>
    </ProjectLink>
  );
}

export function ProjectGrid({
  items,
  preview = false,
  list = false,
}: {
  items: ProjectCardData[];
  preview?: boolean;
  list?: boolean;
}) {
  return (
    <div
      className={
        list ? "project-list grid gap-5" : "grid gap-6 md:grid-cols-2 md:gap-8"
      }
    >
      {items.map((project, index) => (
        <Reveal key={project.slug} delay={list ? 0 : (index % 2) * 70}>
          <ProjectCard project={project} preview={preview} />
        </Reveal>
      ))}
    </div>
  );
}
