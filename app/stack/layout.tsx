import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech Stack",
  description:
    "Interactive package.json-style overview of skills: Next.js, React, Tailwind CSS, technical SEO, Google Search Console and Figma.",
  alternates: {
    canonical: "/stack"
  }
};

export default function StackLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
