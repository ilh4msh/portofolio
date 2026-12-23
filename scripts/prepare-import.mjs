// Generate a local Sanity import from the public portfolio. This script never writes to the API.
import { writeFileSync } from "node:fs";
import { profile, experiences, achievements } from "../src/data/profile.ts";
import { projects } from "../src/data/projects.ts";
import { skills, carouselSkills } from "../src/data/skills.ts";

const ref = (id) => ({ _type: "reference", _ref: id, _weak: true });
const keyed = (items, type) =>
  items?.map((item, i) => ({ _key: "item" + i, _type: type, ...item }));
const skillRefs = (ids) =>
  keyed(
    ids.map((id) => ref("skill-" + id)),
    "reference",
  );
const blockTypes = {
  text: "paragraph",
  image: "figure",
  list: "bulletList",
  link: "projectLink",
  comparison: "comparison",
  forecast: "forecast",
};
function section({ title, blocks }) {
  return {
    title,
    blocks: blocks.map(({ type, ...data }, i) => {
      if (!blockTypes[type]) throw Error("Unknown project block " + type);
      if (data.size) data.size = { _type: "dimensions", ...data.size };
      if (data.screens) data.screens = keyed(data.screens, "screen");
      if (data.years) data.years = keyed(data.years, "forecastYear");
      return { _key: "block" + i, _type: blockTypes[type], ...data };
    }),
  };
}
const { socials, ...publicProfile } = profile;
const docs = [
  {
    _id: "profile",
    _type: "profile",
    ...publicProfile,
    approach: { _type: "object", ...profile.approach },
    email: socials.Email.slice(7),
    linkedin: socials.LinkedIn,
    instagram: socials.Instagram,
  },
  ...Object.entries(skills).map(([code, label]) => ({
    _type: "skill",
    _id: "skill-" + code,
    code,
    label,
    carouselOrder: carouselSkills.indexOf(code) + 1 || undefined,
  })),
  ...projects.map((p, order) => ({
    _type: "project",
    _id: "project-" + p.slug,
    order,
    ...p,
    slug: { _type: "slug", current: p.slug },
    coverSize: p.coverSize && { _type: "dimensions", ...p.coverSize },
    info: keyed(p.info, "fact"),
    metrics: keyed(p.metrics, "metric"),
    contributions: keyed(p.contributions, "contribution"),
    skills: skillRefs(p.skills),
    sections: keyed(p.sections.map(section), "section"),
    outputs: keyed(p.outputs, "projectLink"),
  })),
  ...experiences.map(({ projectSlugs, skills, ...entry }, order) => ({
    _type: "experience",
    _id: "experience-" + order,
    order,
    ...entry,
    skills: skillRefs(skills),
    projects: keyed(
      projectSlugs?.map((slug) => ref("project-" + slug)),
      "reference",
    ),
  })),
  ...achievements.map(({ label, project }, order) => ({
    _type: "achievement",
    _id: "achievement-" + order,
    order,
    label,
    project: ref("project-" + project),
  })),
];
writeFileSync(
  new URL("../studio/portfolio.ndjson", import.meta.url),
  docs.map((doc) => JSON.stringify(doc)).join("\n") + "\n",
);
console.log(
  "Prepared",
  docs.length,
  "public documents locally in studio/portfolio.ndjson. Nothing uploaded.",
);
