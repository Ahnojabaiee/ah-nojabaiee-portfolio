import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { AppShell } from "@/components/AppShell";
import { siteConfig } from "@/lib/site-config";

// Self-hosted fonts: no request to Google Fonts at build/dev time (Google is unreachable
// from some networks, which silently dropped the Persian font), and zero layout shift.
const vazirmatn = localFont({
  src: "./fonts/Vazirmatn.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  display: "swap"
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090b10"
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.brand,
  title: {
    default: `${siteConfig.nameEn} — Front-end Developer & Technical SEO`,
    template: `%s | ${siteConfig.brand}`
  },
  description:
    "Front-end Developer (React, Next.js, Tailwind CSS) & Technical SEO Specialist in Tehran. Building fast, crawlable, bilingual web experiences.",
  keywords: [
    "Amirhossein Nojabaiee",
    "Amirhossein Nojabaei",
    "AH.NOJABAIEE",
    "امیرحسین نجبائی",
    "Front-end Developer",
    "Next.js Developer",
    "Technical SEO",
    "Vamgard",
    "React Portfolio"
  ],
  authors: [{ name: siteConfig.nameEn, url: siteConfig.siteUrl }],
  creator: siteConfig.nameEn,
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    title: `${siteConfig.nameEn} — Front-end Developer & Technical SEO`,
    description:
      "Interactive editor-inspired portfolio: Vamgard (580K+ visits) and Kiasho case studies, plus a live SEO lab.",
    siteName: siteConfig.brand,
    locale: "en_US",
    alternateLocale: ["fa_IR"]
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.nameEn} — Front-end Developer & Technical SEO`,
    description: "React, Next.js, Technical SEO & Bilingual RTL/LTR UI Engineering."
  },
  // Home canonical only. Every other route sets its own canonical in its route layout.
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    siteConfig.links.telegram,
    siteConfig.links.instagram
  ].filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.nameEn,
    alternateName: [siteConfig.nameFa, siteConfig.brand],
    jobTitle: "Front-end Developer & SEO Specialist",
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}${siteConfig.media.profileImage}`,
    email: `mailto:${siteConfig.email}`,
    sameAs,
    worksFor: { "@type": "Organization", name: "Kiasho" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tehran",
      addressCountry: "IR"
    },
    knowsLanguage: ["fa", "en"],
    knowsAbout: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Technical SEO",
      "Google Search Console"
    ]
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${vazirmatn.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement,t=localStorage.getItem('ahn-theme'),l=localStorage.getItem('ahn-lang');if(t)d.setAttribute('data-theme',t);if(l){d.setAttribute('lang',l);d.setAttribute('dir',l==='fa'?'rtl':'ltr')}}catch(e){}"
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c")
          }}
        />
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
