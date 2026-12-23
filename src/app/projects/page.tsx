import { Suspense } from "react";
import { ProjectBrowser, ProjectResults } from "@/components/project-browser";
import { ProjectCount } from "@/components/project-count";
import { InnerFooter, PageIntro } from "@/components/page-layout";
import { projects } from "@/data/projects";

export const metadata = {
  title: "All projects",
  description:
    "Explore my work on student products, hackathon concepts, and websites for university organizations.",
};

export default function AllProjects() {
  const items = projects.map(
    ({ slug, title, summary, cover, skills, preview }) => ({
      slug,
      title,
      summary,
      cover,
      skills,
      preview,
    }),
  );
  return (
    <main id="top" className="wrap inner-page">
      <PageIntro
        title={
          <>
            {metadata.title} <ProjectCount total={items.length} />
          </>
        }
        summary={metadata.description}
        kind="projects"
      />
      <Suspense fallback={<ProjectResults items={items} />}>
        <ProjectBrowser items={items} />
      </Suspense>
      <InnerFooter />
    </main>
  );
}
