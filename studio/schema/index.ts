import { defineType, defineField as field } from "sanity";
import { skills } from "../../src/data/skills";
import { profile as defaults } from "../../src/data/profile";

const line = (name: string, title?: string) =>
  field({ name, title, type: "string", validation: (r) => r.required() });
const paragraph = (name: string) =>
  field({ name, type: "text", rows: 4, validation: (r) => r.required() });
const number = (name: string) =>
  field({ name, type: "number", validation: (r) => r.required() });
const order = field({
  name: "order",
  type: "number",
  description: "Lower numbers appear first.",
});
const stringList = (name: string) =>
  field({
    name,
    type: "array",
    of: [{ type: "string" }],
    validation: (r) => r.required().min(1),
  });
const list = (name: string, type: string) =>
  field({ name, type: "array", of: [{ type }] });
const refs = (name: string, type: string) =>
  field({
    name,
    type: "array",
    of: [{ type: "reference", to: [{ type }], weak: true }],
    validation: (r) => r.unique(),
  });
const url = (name: string) =>
  field({
    name,
    type: "url",
    validation: (r) =>
      r.required().uri({ scheme: ["https"], allowRelative: true }),
  });
const upload = (name: string) =>
  field({
    name,
    type: "image",
    description:
      "Only upload images cleared for public use. Overrides the bundled image.",
  });
const bundled = (name: string) =>
  field({
    name,
    type: "string",
    title: "Bundled asset path",
    readOnly: true,
    hidden: ({ value }) => !value,
  });
const dimensions = (name: string) =>
  field({ name, type: "dimensions", hidden: true });
const media = [
  bundled("src"),
  upload("image"),
  line("alt", "Image description"),
];
const linkFields = [line("label"), url("url")];
const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  groups: [
    { name: "media", title: "Photo & CV", default: true },
    { name: "about", title: "About" },
    { name: "links", title: "Contact" },
  ],
  initialValue: {
    name: defaults.name,
    focus: defaults.focus,
    bio: defaults.bio,
    location: defaults.location,
    approach: defaults.approach,
    email: defaults.socials.Email.slice(7),
    linkedin: defaults.socials.LinkedIn,
    instagram: defaults.socials.Instagram,
    photo: defaults.photo,
    cvUrl: defaults.cvUrl,
  },
  fields: [
    field({
      name: "portrait",
      title: "Profile photo",
      type: "image",
      group: "media",
      description:
        "Replace this image and publish to update your photo. Your other details stay the same.",
    }),
    field({ name: "photo", type: "string", hidden: true }),
    field({ name: "cvUrl", type: "string", hidden: true }),
    field({
      name: "resume",
      title: "Downloadable CV",
      group: "media",
      type: "file",
      options: { accept: "application/pdf" },
      description: "Public CV only. Leave empty to keep the bundled PDF.",
    }),
    { ...line("name"), group: "about" },
    { ...line("focus"), group: "about" },
    { ...paragraph("bio"), group: "about" },
    { ...line("location"), group: "about" },
    field({
      name: "approach",
      group: "about",
      type: "object",
      fields: [line("lead"), stringList("phrases")],
    }),
    field({
      name: "email",
      group: "links",
      type: "email",
      title: "Public contact email",
      validation: (r) => r.required(),
    }),
    { ...url("linkedin"), group: "links" },
    { ...url("instagram"), group: "links" },
  ],
  preview: { select: { title: "name", subtitle: "focus", media: "portrait" } },
});
const project = defineType({
  name: "project",
  type: "document",
  fields: [
    line("title"),
    field({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    order,
    field({
      name: "featuredOrder",
      title: "Homepage position",
      type: "number",
      description: "Leave empty to omit from featured projects.",
      validation: (r) => r.integer().min(1).max(4),
    }),
    paragraph("summary"),
    bundled("cover"),
    upload("coverImage"),
    dimensions("coverSize"),
    line("coverAlt", "Cover description"),
    paragraph("overview"),
    list("info", "fact"),
    list("metrics", "metric"),
    list("contributions", "contribution"),
    refs("skills", "skill"),
    list("sections", "section"),
    list("outputs", "projectLink"),
  ],
  validation: (r) =>
    r.custom((doc) =>
      doc?.cover || doc?.coverImage ? true : "Choose a cover image.",
    ),
  preview: {
    select: { title: "title", subtitle: "slug.current", media: "coverImage" },
  },
});
const experience = defineType({
  name: "experience",
  type: "document",
  fields: [
    line("role"),
    line("organization"),
    line("period"),
    order,
    stringList("contributions"),
    refs("skills", "skill"),
    refs("projects", "project"),
  ],
  preview: { select: { title: "organization", subtitle: "role" } },
});
const skill = defineType({
  name: "skill",
  type: "document",
  fields: [
    line("label"),
    field({
      name: "code",
      type: "string",
      title: "Skill icon and filter ID",
      options: {
        list: Object.entries(skills).map(([value, title]) => ({
          value,
          title,
        })),
      },
      validation: (r) => r.required(),
    }),
    field({
      name: "carouselOrder",
      type: "number",
      description: "Leave empty to hide from the homepage carousel.",
      validation: (r) => r.integer().positive(),
    }),
  ],
  preview: { select: { title: "label", subtitle: "code" } },
});
const achievement = defineType({
  name: "achievement",
  type: "document",
  fields: [
    line("label"),
    order,
    field({
      name: "project",
      type: "reference",
      to: [{ type: "project" }],
      weak: true,
      validation: (r) => r.required(),
    }),
  ],
});
export const types = [
  profile,
  project,
  experience,
  skill,
  achievement,
  defineType({
    name: "fact",
    type: "object",
    fields: [line("label"), line("value")],
  }),
  defineType({
    name: "metric",
    type: "object",
    fields: [line("label"), line("value"), paragraph("context")],
  }),
  defineType({
    name: "contribution",
    type: "object",
    fields: [line("title"), paragraph("description")],
  }),
  defineType({ name: "projectLink", type: "object", fields: linkFields }),
  defineType({
    name: "dimensions",
    type: "object",
    fields: [number("width"), number("height")],
  }),
  defineType({
    name: "section",
    type: "object",
    fields: [
      line("title"),
      field({
        name: "blocks",
        type: "array",
        of: [
          "paragraph",
          "bulletList",
          "figure",
          "comparison",
          "forecast",
          "projectLink",
        ].map((type) => ({ type })),
      }),
    ],
  }),
  defineType({
    name: "paragraph",
    type: "object",
    fields: [paragraph("text")],
  }),
  defineType({
    name: "bulletList",
    type: "object",
    fields: [stringList("items")],
  }),
  defineType({
    name: "figure",
    type: "object",
    fields: [
      ...media,
      dimensions("size"),
      field({ name: "caption", type: "string" }),
    ],
    validation: (r) =>
      r.custom((doc) => (doc?.src || doc?.image ? true : "Choose an image.")),
  }),
  defineType({
    name: "screen",
    type: "object",
    fields: [...media, line("label")],
    validation: (r) =>
      r.custom((doc) => (doc?.src || doc?.image ? true : "Choose an image.")),
  }),
  defineType({
    name: "comparison",
    type: "object",
    fields: [number("width"), number("height"), list("screens", "screen")],
  }),
  defineType({
    name: "forecast",
    type: "object",
    title: "Financial forecast (IDR)",
    fields: [list("years", "forecastYear")],
  }),
  defineType({
    name: "forecastYear",
    type: "object",
    fields: [number("revenue"), number("operatingProfit"), number("cashFlow")],
  }),
];
