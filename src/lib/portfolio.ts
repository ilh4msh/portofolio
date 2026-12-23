import { cache } from "react";
import { z } from "zod";
import { projectId as id, dataset } from "@/data/sanity";
import {
  achievements,
  experiences,
  profile,
  type Experience,
} from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { skills, carouselSkills, type SkillId } from "@/data/skills";

const local = {
  profile,
  experiences,
  projects,
  achievements,
  skills,
  carouselSkills,
};
export type Portfolio = {
  profile: typeof profile;
  projects: Project[];
  experiences: Experience[];
  achievements: typeof achievements;
  skills: Record<SkillId, string>;
  carouselSkills: SkillId[];
};

// One published snapshot keeps cards, routes, counts and cross-links in sync.
export const portfolioQuery = `{
  "profile": *[_type == "profile" && _id == "profile"][0]{
    name, bio, focus, location, approach,
    "photo": coalesce(portrait.asset->url, photo),
    "cvUrl": coalesce(resume.asset->url, cvUrl),
    "socials": {"Email": "mailto:" + email, "LinkedIn": linkedin, "Instagram": instagram}
  },
  "skills": *[_type == "skill"] | order(carouselOrder asc, _id asc){code,label,carouselOrder},
  "experiences": *[_type == "experience"] | order(order asc, _id asc){
    role,organization,period,contributions,
    "skills": array::compact(skills[]->code),
    "projectSlugs": array::compact(projects[]->slug.current)
  },
  "achievements": *[_type == "achievement" && defined(project->slug.current)] | order(order asc, _id asc){
    label,"project":project->slug.current
  },
  "projects": *[_type == "project"] | order(order asc, _id asc){
    "slug":slug.current, title,summary,overview,coverAlt,featuredOrder,info,metrics,contributions,outputs,
    "cover":coalesce(coverImage.asset->url,cover),
    "coverSize":coalesce(coverImage.asset->metadata.dimensions,coverSize),
    "skills":array::compact(skills[]->code),
    "sections":sections[]{ title, "blocks":blocks[]{
      _type,text,items,label,url,years,width,height,caption,alt,
      "src":coalesce(image.asset->url,src),
      "size":coalesce(image.asset->metadata.dimensions,size),
      "screens":screens[]{label,alt,"src":coalesce(image.asset->url,src)}
    }}
  }
}`;

const text = z.string().trim().min(1);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const web = z.url({ protocol: /^https$/ });
const pdf = z.union([
  text.regex(/^\/[\w-]+\.pdf$/i),
  text.regex(/^https:\/\/cdn\.sanity\.io\/files\/[\w/-]+\.pdf$/i),
]);
const image = text.regex(
  /^(?:\/images\/|https:\/\/cdn\.sanity\.io\/images\/[a-z0-9]+\/[\w-]+\/)[\w.-]+\.(?:png|jpe?g|webp|avif|gif|svg)$/i,
);
const dim = z.number().int().positive();
const size = z.object({ width: dim, height: dim });
const link = { label: text, url: z.union([web, pdf]) };
const skill = z.enum(Object.keys(skills) as [SkillId, ...SkillId[]]);
const list = <T extends z.ZodType>(schema: T) => z.array(schema).default([]);
const block = z
  .discriminatedUnion("_type", [
    z.object({ _type: z.literal("paragraph"), text }),
    z.object({
      _type: z.literal("bulletList"),
      items: z.array(text).nonempty(),
    }),
    z.object({ _type: z.literal("projectLink"), ...link }),
    z.object({
      _type: z.literal("figure"),
      src: image,
      alt: text,
      caption: text.optional(),
      size: size.optional(),
    }),
    z.object({
      _type: z.literal("comparison"),
      width: dim,
      height: dim,
      screens: z.array(z.object({ label: text, src: image, alt: text })).min(2),
    }),
    z.object({
      _type: z.literal("forecast"),
      years: z
        .array(
          z.object({
            revenue: z.number(),
            operatingProfit: z.number(),
            cashFlow: z.number(),
          }),
        )
        .nonempty(),
    }),
  ])
  .transform((item) => {
    switch (item._type) {
      case "paragraph":
        return { type: "text" as const, text: item.text };
      case "bulletList":
        return { type: "list" as const, items: item.items };
      case "projectLink":
        return { type: "link" as const, label: item.label, url: item.url };
      case "figure":
        return {
          type: "image" as const,
          src: item.src,
          alt: item.alt,
          caption: item.caption,
          size: item.size,
        };
      case "comparison":
        return {
          type: "comparison" as const,
          width: item.width,
          height: item.height,
          screens: item.screens,
        };
      case "forecast":
        return { type: "forecast" as const, years: item.years };
    }
  });
const project = z.object({
  slug,
  title: text,
  summary: text,
  overview: text,
  cover: image,
  coverAlt: text,
  coverSize: size.optional(),
  featuredOrder: dim.optional(),
  skills: list(skill),
  info: list(z.object({ label: text, value: text })),
  metrics: z
    .array(z.object({ label: text, value: text, context: text }))
    .optional(),
  contributions: list(z.object({ title: text, description: text })),
  sections: list(z.object({ title: text, blocks: list(block) })),
  outputs: list(z.object(link)),
});
const snapshot = z.object({
  profile: z.object({
    name: text,
    location: text,
    bio: text,
    focus: text,
    photo: image,
    cvUrl: pdf,
    approach: z.object({ lead: text, phrases: z.array(text).nonempty() }),
    socials: z.object({
      Email: text.regex(/^mailto:[^\s?]+@[^\s?]+$/),
      LinkedIn: web,
      Instagram: web,
    }),
  }),
  projects: list(project),
  experiences: list(
    z.object({
      role: text,
      organization: text,
      period: text,
      contributions: list(text),
      skills: list(skill),
      projectSlugs: list(slug),
    }),
  ),
  achievements: list(z.object({ label: text, project: slug })),
  skills: list(
    z.object({ code: skill, label: text, carouselOrder: dim.optional() }),
  ),
});
export function parsePortfolio(data: unknown): Portfolio {
  // GROQ returns null for unset optional fields. Let schema defaults handle them.
  const result = snapshot.safeParse(
    JSON.parse(JSON.stringify(data), (_, v) => (v === null ? undefined : v)),
  );
  if (!result.success)
    throw new Error(
      "Invalid published portfolio fields: " +
        result.error.issues.map((i) => i.path.join(".")).join(", "),
    );
  const { skills: entries, ...content } = result.data;
  const slugs = new Set(content.projects.map((p) => p.slug));
  if (slugs.size !== content.projects.length)
    throw new Error("Duplicate project slugs in Sanity");
  const labels = { ...skills } as Record<SkillId, string>;
  for (const entry of entries) labels[entry.code] = entry.label;
  return {
    ...content,
    skills: labels,
    carouselSkills: entries.filter((e) => e.carouselOrder).map((e) => e.code),
  };
}

export const getPortfolio = cache(async (): Promise<Portfolio> => {
  if (process.env.PORTFOLIO_SOURCE === "local") return local;
  if (
    !id ||
    !/^[a-z0-9]+$/.test(id) ||
    !dataset ||
    !/^[-a-z0-9_]+$/.test(dataset)
  )
    throw new Error("Check the Sanity project ID and dataset");
  const url = new URL(
    `https://${id}.api.sanity.io/v2025-02-19/data/query/${dataset}`,
  );
  url.searchParams.set("query", portfolioQuery);
  url.searchParams.set("perspective", "published");
  // The layout controls ISR. A failed refresh keeps the last successful page.
  const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("Sanity query failed: " + response.status);
  const { result } = await response.json();
  return parsePortfolio(result);
});
