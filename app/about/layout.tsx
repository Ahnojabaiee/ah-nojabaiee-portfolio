import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Amirhossein Nojabaiee: computer science student, former video editor, now building Next.js interfaces and technical SEO for Vamgard.",
  alternates: {
    canonical: "/about"
  }
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
