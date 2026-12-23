import { Reveal } from "@/components/reveal";
import Link from "next/link";
import Image from "next/image";
import { ProfileStage } from "@/components/profile-stage";
import { ContactForm } from "@/components/contact-form";
import { ContactTitle } from "@/components/contact-title";
import { ExperienceList } from "@/components/experience-list";
import { Icon } from "@/components/icons";
import { SectionIcon } from "@/components/section-icon";
import { ProjectCount } from "@/components/project-count";
import { ProjectGrid } from "@/components/project-grid";
import { SkillCarousel } from "@/components/skill-carousel";
import { SocialLinks } from "@/components/social-links";
import { Button } from "@/components/ui";
import { getPortfolio } from "@/lib/portfolio";

const experienceLimit = 3;
const projectLimit = 4;

function SectionTitle({
  icon,
  title,
  label,
  more,
}: {
  icon: "experience" | "projects";
  title: React.ReactNode;
  label: string;
  more: boolean;
}) {
  return (
    <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 md:mb-12">
      <h2 className="section-label heading flex items-center gap-3">
        <SectionIcon name={icon} />
        <span>{title}</span>
      </h2>
      {more && (
        <Link className="section-label action" href={"/" + icon}>
          <span>{label}</span>
          <Icon name="right" />
        </Link>
      )}
    </Reveal>
  );
}

async function Profile() {
  const { profile, achievements } = await getPortfolio();
  return (
    <ProfileStage {...profile.approach}>
      <div className="intro order-1 md:order-first md:col-span-7">
        <h1 className="display text-balance">{profile.name}</h1>
        <p className="title mt-4 text-balance text-accent">{profile.focus}</p>
        <p className="lead mt-4 max-w-xl">{profile.bio}</p>
        {achievements.map((award) => (
          <Link
            key={award.project + award.label}
            href={"/projects/" + award.project}
            className="action mt-5 gap-2.5"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
              className="shrink-0 text-amber-300"
              aria-hidden="true"
            >
              <path d="M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v6m-5 0h10" />
            </svg>
            <span>{award.label}</span>
            <Icon name="right" size={16} />
          </Link>
        ))}
        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8">
          <Button href="#projects" variant="primary" className="max-sm:px-4">
            View projects <Icon name="down" />
          </Button>
          {profile.cvUrl && (
            <Button href={profile.cvUrl} download className="max-sm:px-4">
              <Icon name="download" />
              Download CV
            </Button>
          )}
          <SocialLinks />
        </div>
      </div>
      <figure className="portrait relative mx-auto w-full max-w-[430px] md:col-span-5 md:max-w-[380px]">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-3 bottom-0 translate-x-2 -translate-y-2 rounded-3xl border border-accent/40 md:translate-x-3 md:-translate-y-3"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-3 bottom-0 rounded-3xl border border-line bg-linear-to-br from-[#294a78] via-tag to-[#101e35]"
        />
        <div className="relative h-[clamp(190px,56vw,244px)] overflow-hidden rounded-3xl md:aspect-[5/6] md:h-auto">
          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 380 456"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            stroke="#a6d9ff"
            aria-hidden="true"
          >
            <circle cx="190" cy="219" r="154" opacity=".3" />
            <circle
              cx="190"
              cy="219"
              r="170"
              opacity=".48"
              strokeDasharray="2 8"
              strokeWidth="2"
            />
            <path
              d="M44 113h18m-9-9v18m251-9h24m-12-12v24"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <Image
            src={
              profile.photo.startsWith("https://cdn.sanity.io/")
                ? profile.photo + "?w=1024&fit=max"
                : profile.photo
            }
            alt={profile.name}
            width={3375}
            height={4219}
            sizes="(min-width:1024px) 380px, (min-width:768px) 38vw, 260px"
            preload
            className="relative mx-auto h-full w-auto object-cover object-top md:w-full"
          />
          <figcaption className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-canvas/90 px-3 py-1.5 text-xs font-medium text-ink">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {profile.location}
          </figcaption>
        </div>
      </figure>
    </ProfileStage>
  );
}

export default async function Home() {
  const { profile, projects, experiences, carouselSkills } =
    await getPortfolio();
  const featured = projects
    .filter((project) => project.featuredOrder !== undefined)
    .sort((a, b) => a.featuredOrder! - b.featuredOrder!)
    .slice(0, projectLimit);

  return (
    <main>
      <Profile />
      <section
        id="experience"
        className="wrap band border-b border-divider pt-12 md:pt-16"
      >
        <SectionTitle
          title="Experience"
          icon="experience"
          label="View full experience"
          more={experiences.length > experienceLimit}
        />
        <ExperienceList
          entries={experiences.slice(0, experienceLimit)}
          preview
        />
      </section>
      <section id="projects" className="wrap band border-b border-divider">
        <SectionTitle
          title={
            <>
              Projects <ProjectCount total={projects.length} />
            </>
          }
          icon="projects"
          label="View all projects"
          more={projects.length > projectLimit}
        />
        <ProjectGrid items={featured} preview />
      </section>
      {carouselSkills.length > 0 && (
        <section id="skills" className="wrap py-8 md:py-12">
          <Reveal>
            <SkillCarousel ids={carouselSkills} />
          </Reveal>
        </section>
      )}
      <section id="contact" className="relative isolate">
        <div className="wrap band grid items-start gap-9 md:grid-cols-12 md:gap-7 lg:gap-12">
          <div className="md:col-span-5 md:pt-2">
            <ContactTitle />
            <Reveal>
              <p className="lead mt-4 mb-8 md:mb-10">
                I’m looking for internships and project opportunities in product
                or project management. If you have a role or project in mind,
                I’d love to hear about it.
              </p>
              <SocialLinks labels />
            </Reveal>
          </div>
          <Reveal className="md:col-span-7" delay={80}>
            <ContactForm emailLink={profile.socials.Email} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
