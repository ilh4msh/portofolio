import { ExperienceList } from "@/components/experience-list";
import { InnerFooter, PageIntro } from "@/components/page-layout";
import { ReadingNav } from "@/components/reading-nav";
import { getPortfolio } from "@/lib/portfolio";

export const metadata = {
  title: "Experience",
  description:
    "My work in student organizations and volunteer programs spans product management, business development, robotics, and mentoring.",
};

export default async function AllExperience() {
  const { experiences } = await getPortfolio();
  const timeline = experiences.map((entry, index) => ({
    id: "experience-" + (index + 1),
    label: entry.organization,
    note: entry.period.split(" – ")[0],
  }));
  return (
    <main id="top" className="wrap inner-page">
      <PageIntro
        title={metadata.title}
        summary={metadata.description}
        kind="experience"
      />
      <div className="reader">
        <ReadingNav title="Organizations" items={timeline} />
        <ExperienceList entries={experiences} />
      </div>
      <InnerFooter />
    </main>
  );
}
