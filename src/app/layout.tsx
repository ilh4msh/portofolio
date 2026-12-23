import type { Metadata } from "next";
import localFont from "next/font/local";
import { Background } from "@/components/background";
import { Header } from "@/components/header";
import { getPortfolio } from "@/lib/portfolio";
import { SkillLabels } from "@/components/skill-context";
import "./globals.css";
import "./portfolio.css";

// Regenerate published pages on demand without a deployment or a write token.
export const revalidate = 60;

const instrument = localFont({
  src: "./fonts/instrument-sans.woff2",
  weight: "400 700",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getPortfolio();
  return {
    title: {
      default: `${profile.name} · ${profile.focus}`,
      template: `%s · ${profile.name}`,
    },
    description: profile.bio,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile, skills } = await getPortfolio();
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={instrument.className}
    >
      <body className="isolate min-h-svh bg-canvas text-ink antialiased">
        <Background />
        <Header name={profile.name} />
        <SkillLabels value={skills}>{children}</SkillLabels>
      </body>
    </html>
  );
}
