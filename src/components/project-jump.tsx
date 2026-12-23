import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import type { ProjectCardData } from "@/data/projects";

export function ProjectJump({
  project,
  label,
  previous = false,
}: {
  project: ProjectCardData;
  label: string;
  previous?: boolean;
}) {
  return (
    <Link href={"/projects/" + project.slug} className="project-jump">
      <span className="relative aspect-video w-20 shrink-0 overflow-hidden rounded-md sm:w-24">
        <Image
          src={project.cover}
          alt=""
          fill
          sizes="96px"
          className="object-cover"
        />
      </span>
      <span>
        <span className="mb-1 block text-xs font-medium text-muted">
          {label}
        </span>
        <span className="text-sm font-semibold sm:text-base">
          {project.title}
        </span>
      </span>
      <Icon name={previous ? "left" : "right"} />
    </Link>
  );
}
