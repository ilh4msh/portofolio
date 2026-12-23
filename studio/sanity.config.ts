import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { projectId, dataset } from "./project";
import { types } from "./schema";

export default defineConfig({
  name: "portfolio",
  title: "Ilham’s portfolio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Portfolio")
          .items([
            S.listItem()
              .title("Profile")
              .id("profile")
              .child(S.document().schemaType("profile").documentId("profile")),
            S.divider(),
            S.documentTypeListItem("project").title("Projects"),
            S.documentTypeListItem("experience").title("Experience"),
            S.documentTypeListItem("skill").title("Skills"),
            S.documentTypeListItem("achievement").title("Achievements"),
          ]),
    }),
  ],
  document: {
    newDocumentOptions: (options) =>
      options.filter((o) => o.templateId !== "profile"),
    actions: (actions, ctx) =>
      ctx.schemaType === "profile"
        ? actions.filter(
            (a) => !["delete", "duplicate"].includes(a.action ?? ""),
          )
        : actions,
  },
  schema: { types },
});
