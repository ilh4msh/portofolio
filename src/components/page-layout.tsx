import Link from "next/link";
import { Icon } from "./icons";
import { OwlArt } from "./owl-art";

type IntroProps = {
  title: React.ReactNode;
  summary: string;
  kind: "detail" | "projects" | "experience";
};

export function PageIntro(props: IntroProps) {
  const detail = props.kind === "detail";
  return (
    <div className="intro">
      <Link href={detail ? "/projects" : "/#" + props.kind} className="action">
        <Icon name="left" />
        {detail ? "All projects" : "Home"}
      </Link>
      <h1 className="display mt-5 text-balance md:mt-6">{props.title}</h1>
      <p className="lead mt-4 max-w-3xl">{props.summary}</p>
    </div>
  );
}

export function InnerFooter() {
  return (
    <footer className="flex items-center justify-between gap-3 border-t border-line pt-6 sm:pt-10">
      <Link
        href="/#contact"
        className="footer-contact group flex items-center gap-3 rounded-lg sm:gap-5"
      >
        <span className="w-16 sm:w-24">
          <OwlArt />
        </span>
        <span>
          <span className="block text-lg font-semibold sm:text-2xl">
            Have a project in mind?
          </span>
          <span className="action mt-1 group-hover:text-pale">
            Get in touch <Icon name="right" />
          </span>
        </span>
      </Link>
      <a
        href="#top"
        aria-label="Back to top"
        className="button button-outline size-11 rounded-full !p-0"
      >
        <Icon name="up" size={20} />
      </a>
    </footer>
  );
}
