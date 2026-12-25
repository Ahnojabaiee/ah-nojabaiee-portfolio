"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Film,
  Globe2,
  Images,
  Mail,
  Search,
  Sparkles,
  Terminal
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { kiashoCaseStudy, uiCopy, vamgardCaseStudy, vamgardStats } from "@/lib/content";
import { kiashoGallery, siteConfig, vamgardGallery, type GalleryItem } from "@/lib/site-config";
import { DecodeText } from "@/components/DecodeText";
import { SpotlightCard } from "@/components/SpotlightCard";
import { MagneticButton } from "@/components/MagneticButton";
import { ProfileImage } from "@/components/ProfileImage";
import { ResumeDownload } from "@/components/ResumeDownload";

const heroSnippetLines = [
  "const developer = {",
  '  name: "Amirhossein Nojabaiee",',
  '  role: "Front-end Developer",',
  '  stack: ["React", "Next.js", "Tailwind"],',
  `  product: "vamgard.org (${vamgardStats.totalVisits} visits)",`,
  '  plus: "UI Motion & Technical SEO"',
  "};"
];

export default function OverviewPage() {
  const { lang, setTerminalOpen } = useApp();
  const t = uiCopy[lang];

  const [typedCount, setTypedCount] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setTypedCount((prev) => (prev < heroSnippetLines.length ? prev + 1 : prev));
    }, 200);
    return () => clearInterval(id);
  }, []);

  const highlightIcons = [Code2, Search, Film, Globe2];

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Layered Hero Section — Zero CLS & Clean Mobile Stack */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 sm:p-8 lg:p-10">
        <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-accent">
              <Sparkles size={13} className="shrink-0" />
              <span className="truncate">{t.heroKicker}</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-6xl">
              {lang === "fa" ? (
                <span>
                  {siteConfig.nameFa}
                  <span className="text-accent">.</span>
                </span>
              ) : (
                <>
                  <DecodeText text={siteConfig.firstNameEn} />
                  <br />
                  <span className="text-accent">
                    <DecodeText text={siteConfig.lastNameEn} />
                  </span>
                  <span className="text-ink">.</span>
                </>
              )}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base lg:text-lg">
              {t.heroSubtitle}
            </p>

            {/* Quick Growth Proof Strip */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:max-w-lg sm:gap-3">
              <div className="rounded-xl border border-line bg-bg/70 px-3 py-2.5">
                <p className="font-mono text-base font-bold text-accent sm:text-lg">
                  {vamgardStats.totalVisits}
                </p>
                <p className="text-[11px] text-muted sm:text-xs">
                  {lang === "fa" ? "بازدید کل وامگرد" : "Vamgard Visits"}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-bg/70 px-3 py-2.5">
                <p className="font-mono text-base font-bold text-accent2 sm:text-lg">
                  {vamgardStats.monthlyRunRate}
                </p>
                <p className="text-[11px] text-muted sm:text-xs">
                  {lang === "fa" ? "بازدید ۳۰ روز اخیر" : "Visits / 30 days"}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-bg/70 px-3 py-2.5">
                <p className="font-mono text-base font-bold text-accent3 sm:text-lg">
                  {vamgardStats.verifiedUsers}
                </p>
                <p className="text-[11px] text-muted sm:text-xs">
                  {lang === "fa" ? "کاربر تأییدشده" : "Verified Users"}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <MagneticButton
                href="/projects"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-[#090b10] shadow-lg transition-opacity hover:opacity-90 sm:w-auto"
              >
                <span>{t.ctaProjects}</span>
                <ArrowUpRight size={17} />
              </MagneticButton>

              <MagneticButton
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-panel2 px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent sm:w-auto"
              >
                <Mail size={16} />
                <span>{t.ctaContact}</span>
              </MagneticButton>

              <ResumeDownload variant="ghost" />
            </div>
          </div>

          {/* Right Column: Portrait Slot + Fixed-Height Typing Terminal */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-line bg-bg p-3">
              <ProfileImage
                alt={lang === "fa" ? siteConfig.nameFa : siteConfig.nameEn}
                wrapperClassName="relative z-10 block w-full rounded-lg"
                className="aspect-[3/2] w-full object-cover"
                fallback={
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-panel font-mono text-xl font-bold text-accent sm:h-16 sm:w-16 sm:text-2xl">
                      AN
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">
                        {lang === "fa" ? "جایگاه عکس پرتره شما" : "Portrait Photo Ready"}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{t.photoPlaceholderNote}</p>
                    </div>
                  </div>
                }
              />
            </div>

            {/* Typing Code Card with fixed min-height to prevent jumping */}
            <div
              dir="ltr"
              className="overflow-hidden rounded-xl border border-line bg-bg font-mono text-xs sm:text-sm"
            >
              <div className="flex items-center justify-between border-b border-line bg-panel2/70 px-4 py-2.5 text-xs text-muted">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span>profile.ts</span>
                <button
                  onClick={() => setTerminalOpen(true)}
                  className="flex items-center gap-1 text-accent hover:underline"
                >
                  <Terminal size={13} />
                  <span>Run</span>
                </button>
              </div>
              <div className="min-h-[212px] space-y-1 overflow-x-auto p-4 leading-6">
                {heroSnippetLines.slice(0, typedCount).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-3 whitespace-nowrap"
                  >
                    <span className="select-none text-muted/50">0{i + 1}</span>
                    <span className="text-ink">{line}</span>
                  </motion.div>
                ))}
                <div className="flex gap-3">
                  <span className="select-none text-muted/50">08</span>
                  <span className="inline-block h-4 w-2 animate-pulse bg-accent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Strengths Grid */}
      <section>
        <h2 className="mb-5 font-mono text-xs uppercase tracking-widest text-accent">
          01 / {t.highlightsTitle}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.highlights.map((item, idx) => {
            const Icon = highlightIcons[idx] || Code2;
            return (
              <SpotlightCard key={item.title} className="p-5">
                <div className="mb-3 inline-flex rounded-lg border border-line bg-panel2 p-2.5 text-accent">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.desc}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* Featured Projects */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
            02 / {t.featuredTitle}
          </h2>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
          >
            <span>{t.viewFullCase}</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="space-y-5">
          <ProjectTeaser
            badge={`PRODUCTION · 0 → ${vamgardStats.totalVisits} VISITS`}
            title={vamgardCaseStudy.title[lang]}
            desc={vamgardCaseStudy.action[lang]}
            tags={["Next.js", "Tailwind CSS", "Technical SEO", `${vamgardStats.totalVisits} Visits`]}
            shot={vamgardGallery[0]}
            shotCount={vamgardGallery.length}
            href="/projects#vamgard"
            externalHref={siteConfig.links.vamgard}
            externalLabel="vamgard.org"
          />
          <ProjectTeaser
            badge={kiashoCaseStudy.badge[lang]}
            title={kiashoCaseStudy.title[lang]}
            desc={kiashoCaseStudy.subtitle[lang]}
            tags={["Next.js 15", "Framer Motion", "Tailwind CSS", "RTL"]}
            shot={kiashoGallery[0]}
            shotCount={kiashoGallery.length}
            href="/projects#kiasho"
            externalHref={siteConfig.links.kiashoDemo}
            externalLabel={lang === "fa" ? "دمو زنده" : "Live demo"}
          />
        </div>
      </section>
    </div>
  );
}

interface ProjectTeaserProps {
  badge: string;
  title: string;
  desc: string;
  tags: string[];
  shot?: GalleryItem;
  shotCount: number;
  href: string;
  externalHref?: string;
  externalLabel: string;
}

function ProjectTeaser({ badge, title, desc, tags, shot, shotCount, href, externalHref, externalLabel }: ProjectTeaserProps) {
  const { lang } = useApp();
  const t = uiCopy[lang];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <SpotlightCard tilt className="p-5 sm:p-8">
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-0.5 font-mono text-xs text-accent">
              {badge}
            </span>
            {externalHref && (
              <a
                href={externalHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-accent"
              >
                <span>{externalLabel}</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
          <h3 className="mt-3 text-xl font-bold text-ink sm:text-2xl">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{desc}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <Link
            href={href}
            className="group relative block aspect-video overflow-hidden rounded-xl border border-line bg-bg transition-colors hover:border-accent"
          >
            {shot && !imgFailed ? (
              <>
                <img
                  src={shot.src}
                  alt={shot.title[lang]}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 font-mono backdrop-blur-sm">
                    <Images size={13} className="text-accent" />
                    {shotCount} {lang === "fa" ? "اسکرین‌شات" : "Shots"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-accent">
                    {lang === "fa" ? "باز کردن گالری" : "Open Gallery"}
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                  <Images size={14} />
                  {shotCount} {lang === "fa" ? "تصویر" : "SHOTS"}
                </span>
                <p className="mt-2 text-sm font-medium text-ink">{t.gallerySlotTitle}</p>
              </div>
            )}
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}
