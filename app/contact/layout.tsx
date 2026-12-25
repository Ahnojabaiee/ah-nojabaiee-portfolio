import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Resume",
  description:
    "Contact Amirhossein Nojabaiee for front-end roles, Next.js and SEO collaboration or freelance builds. Resume available in English and Persian.",
  alternates: {
    canonical: "/contact"
  }
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
