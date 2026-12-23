import { getPortfolio } from "@/lib/portfolio";
import { socialIcons } from "./icons";

export async function SocialLinks({ labels = false }: { labels?: boolean }) {
  const { profile } = await getPortfolio();
  return (
    <ul
      className={`flex gap-4 ${labels ? "flex-col" : ""}`}
      aria-label={`Contact ${profile.name}`}
    >
      {Object.entries(profile.socials).map(([label, href]) => (
        <li key={label}>
          <a
            data-social={label}
            href={href}
            aria-label={label}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="group flex w-fit items-center gap-3 rounded-lg text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <span
              className={`grid place-items-center rounded-lg border border-line bg-panel transition-colors group-hover:border-accent ${labels ? "size-9" : "size-11"}`}
            >
              <svg
                viewBox="0 0 24 24"
                className={labels ? "size-4" : "size-5"}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {socialIcons[label as keyof typeof profile.socials]}
              </svg>
            </span>
            {labels && (label === "Email" ? href.slice(7) : label)}
          </a>
        </li>
      ))}
    </ul>
  );
}
