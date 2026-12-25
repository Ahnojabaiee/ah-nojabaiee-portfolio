import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Career timeline of Amirhossein Nojabaiee: Front-end Developer and SEO Specialist at Kiasho (Vamgard.org), previously video editor and content producer.",
  alternates: {
    canonical: "/experience"
  }
};

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
