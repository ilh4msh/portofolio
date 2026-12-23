import type { Metadata } from "next";
import localFont from "next/font/local";
import { Background } from "@/components/background";
import { Header } from "@/components/header";
import { profile } from "@/data/profile";
import "./globals.css";
import "./portfolio.css";

const instrument = localFont({
  src: "./fonts/instrument-sans.woff2",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} · ${profile.focus}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.bio,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={instrument.className}
    >
      <body className="isolate min-h-svh bg-canvas text-ink antialiased">
        <Background />
        <Header name={profile.name} />
        {children}
      </body>
    </html>
  );
}
