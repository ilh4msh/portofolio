import Link from "next/link";
import { FinancialForecast } from "@/components/financial-forecast";
import { ProjectMedia } from "@/components/project-media";
import { Reveal } from "@/components/reveal";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { SkillTags } from "@/components/ui";
import { PageIntro, InnerFooter } from "@/components/page-layout";
import { ReadingNav } from "@/components/reading-nav";
import { ProjectJump } from "@/components/project-jump";
import type { ContentBlock } from "@/data/projects";
import { getPortfolio } from "@/lib/portfolio";

export async function generateStaticParams() {
  const { projects } = await getPortfolio();
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const { projects } = await getPortfolio();
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = await getProject(params);
  return { title: project.title, description: project.summary };
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "forecast":
      return <FinancialForecast years={block.years} />;
    case "text":
      return <p className="lead">{block.text}</p>;
    case "list":
      return (
        <ul className="lead list-disc space-y-2 pl-6">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure>
          <ProjectMedia src={block.src} alt={block.alt} {...block.size} />
          {block.caption && (
            <figcaption className="mt-2 text-sm font-medium text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    case "comparison":
      return (
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-3 py-2 sm:gap-8">
          {block.screens.map(({ src, alt, label }) => (
            <figure key={src} className="min-w-0">
              <figcaption className="mb-3 text-center font-semibold text-accent">
                {label}
              </figcaption>
              <ProjectMedia
                src={src}
                alt={alt}
                width={block.width}
                height={block.height}
              />
            </figure>
          ))}
        </div>
      );
    case "link":
      return (
        <a className="action" href={block.url} target="_blank" rel="noreferrer">
          {block.label} <Icon name="external" />
        </a>
      );
  }
}

export default async function ProjectDetail({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = await getProject(params);
  const { projects } = await getPortfolio();
  const index = projects.indexOf(project);
  const sections = project.sections.map((section, i) => ({
    ...section,
    id: "section-" + (i + 1),
  }));
  const contents = [
    { id: "overview", label: "Project overview" },
    { id: "kontribusi", label: "My contributions" },
    { id: "skills", label: "Skills used" },
    ...sections.map(({ id, title }) => ({ id, label: title })),
    ...(project.outputs.length
      ? [{ id: "output", label: "Project links" }]
      : []),
  ];
  const icons: Record<string, "role" | "team" | "clock"> = {
    Role: "role",
    Team: "team",
    Period: "clock",
  };
  return (
    <main id="top" className="wrap inner-page">
      <div>
        <PageIntro
          title={project.title}
          summary={project.summary}
          kind="detail"
        />
        <ProjectMedia
          src={project.cover}
          alt={project.coverAlt ?? `Illustration for ${project.title}`}
          {...project.coverSize}
          slug={project.slug}
        />
        {project.metrics && project.metrics.length > 0 && (
          <Reveal className="project-facts mt-8 rounded-2xl border border-line p-5 sm:p-8">
            <h2 className="title">Usage and survey findings</h2>
            <dl className="mt-5 grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
              {project.metrics.map(({ label, value, context }) => (
                <div
                  key={label}
                  className="flex flex-col py-5 first:pt-0 last:pb-0 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0"
                >
                  <dt className="mt-2 font-semibold">{label}</dt>
                  <dd className="order-first text-4xl font-semibold tracking-tight text-accent sm:text-5xl">
                    {value}
                  </dd>
                  <dd className="mt-1 text-sm leading-relaxed text-pretty text-muted sm:text-base">
                    {context}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
      {project.preview ? (
        <aside className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-line bg-panel p-5 sm:p-7">
          <div>
            <h2 className="title">Case study in progress</h2>
            <p className="mt-2 text-muted">
              For more about my work on {project.title},{" "}
              <Link className="action" href="/#contact">
                get in touch
              </Link>
              .
            </p>
          </div>
          {project.skills.length > 0 && (
            <SkillTags ids={project.skills} linked={project.skills} />
          )}
        </aside>
      ) : (
        <div className="reader">
          <ReadingNav items={contents} title="On this page" />
          <div className="case-content space-y-10 md:space-y-14">
            <section id="overview">
              <Reveal>
                <h2 className="heading">Project overview</h2>
                <p className="lead mt-4">{project.overview}</p>
                {project.info.length > 0 && (
                  <dl className="project-facts mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-5 rounded-2xl border border-line bg-panel p-5 sm:p-6">
                    {project.info.map(({ label, value }) => (
                      <div key={label}>
                        <dt className="flex items-center gap-2 text-sm font-medium text-accent">
                          <Icon name={icons[label] ?? "file"} size={17} />
                          {label}
                        </dt>
                        <dd className="mt-1.5 text-base font-medium">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </Reveal>
            </section>
            <section id="kontribusi">
              <h2 className="heading">My contributions</h2>
              <ul className="mt-6 space-y-4">
                {project.contributions.map((feature, i) => (
                  <li key={feature.title}>
                    <Reveal className="feature-row">
                      <span aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold leading-[26px]">
                          {feature.title}
                        </h3>
                        <p className="mt-1 leading-[26px] text-pretty text-muted">
                          {feature.description}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </section>
            <section id="skills">
              <h2 className="title mb-4">Skills used</h2>
              <SkillTags ids={project.skills} large linked={project.skills} />
            </section>
            {sections.map(({ id, title, blocks }) => (
              <section key={id} id={id}>
                <Reveal className="space-y-4">
                  <h2 className="heading">{title}</h2>
                  {blocks.map((block, index) => (
                    <Block key={index} block={block} />
                  ))}
                </Reveal>
              </section>
            ))}
            {project.outputs.length > 0 && (
              <section
                id="output"
                className="rounded-2xl border border-line bg-panel p-5 shadow-lg sm:p-8"
              >
                <h2 className="mb-6 text-2xl font-semibold tracking-[-0.3px]">
                  Project links
                </h2>
                <div className="space-y-4">
                  {project.outputs.map(({ label, url }) => (
                    <a
                      href={url}
                      key={url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-output flex items-center gap-3 rounded-xl border border-line bg-canvas p-4 text-[15px] leading-5 font-semibold transition-colors hover:border-accent sm:gap-4 sm:p-6"
                    >
                      <span className="text-accent">
                        <Icon
                          name={
                            url.endsWith(".png") || url.endsWith(".pdf")
                              ? "file"
                              : "globe"
                          }
                          size={20}
                        />
                      </span>
                      {label}
                      <span className="ml-auto text-accent">
                        <Icon name="external" size={20} />
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
      {projects.length > 1 && (
        <nav aria-label="More projects" className="grid gap-4 md:grid-cols-2">
          <ProjectJump
            project={projects[(index + projects.length - 1) % projects.length]}
            label="Previous project"
            previous
          />
          <ProjectJump
            project={projects[(index + 1) % projects.length]}
            label="Next project"
          />
        </nav>
      )}
      <InnerFooter />
    </main>
  );
}
