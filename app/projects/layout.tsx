import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & SEO Lab",
  description:
    "Case studies: Vamgard.org (Next.js front-end + technical SEO, 580K+ visits) and the Kiasho SaaS landing page (Next.js, RTL, 4 themes), plus a live on-page SEO lab with a weighted score.",
  alternates: {
    canonical: "/projects"
  }
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
