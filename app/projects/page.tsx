"use client";

import { ArrowUpRight, Check, ExternalLink, Github, Images, Layers3, Sparkles } from "lucide-react";
import { useApp } from "@/components/Providers";
import { kiashoCaseStudy, uiCopy, vamgardCaseStudy } from "@/lib/content";
import { kiashoGallery, siteConfig, vamgardGallery } from "@/lib/site-config";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SeoGrowthChart } from "@/components/SeoGrowthChart";
import { SeoLab } from "@/components/SeoLab";
import { ProjectGallery } from "@/components/ProjectGallery";

function CaseStep({ label, tone, children }: { label: string; tone: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-line bg-bg/70 p-5">
      <p className={`font-mono text-xs ${tone}`}>{label}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}

export default function ProjectsPage() {
  const { lang } = useApp();
  const t = uiCopy[lang];
  const fa = lang === "fa";

  const k = kiashoCaseStudy;

  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">projects.json</p>
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{t.projectsTitle}</h1>
        <p className="max-w-3xl text-base text-muted">{t.projectsSub}</p>

        {/* quick jump chips */}
        <nav className="flex flex-wrap gap-2 pt-1" aria-label={fa ? "پرش به پروژه" : "Jump to project"}>
          {[
            { id: "vamgard", label: "Vamgard" },
            { id: "kiasho", label: fa ? "کیاشو" : "Kiasho" },
            { id: "seo-lab", label: fa ? "آزمایشگاه سئو" : "SEO Lab" }
          ].map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="rounded-full border border-line bg-panel px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
            >
              {c.label}
            </a>
          ))}
        </nav>
      </header>

      {/* ───────── Case study 01 · Vamgard ───────── */}
      <section id="vamgard" className="scroll-mt-24">
        <SpotlightCard className="p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-accent">CASE STUDY 01</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[11px] text-muted">
                  <Images size={12} className="text-accent" />
                  {vamgardGallery.length} {fa ? "اسکرین‌شات دسکتاپ" : "Desktop Shots"}
                </span>
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-ink sm:text-3xl">{vamgardCaseStudy.title[lang]}</h2>
              <p className="mt-1 text-sm text-muted">{vamgardCaseStudy.subtitle[lang]}</p>
            </div>
            <a
              href={siteConfig.links.vamgard}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-xs font-semibold text-accent transition-colors hover:bg-accent/20"
            >
              <span>vamgard.org</span>
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="mt-6">
            <ProjectGallery items={vamgardGallery} fallbackUrl="vamgard.org" configKey="vamgardGallery" />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <CaseStep label={t.problemLabel} tone="text-accent">{vamgardCaseStudy.problem[lang]}</CaseStep>
            <CaseStep label={t.actionLabel} tone="text-accent2">{vamgardCaseStudy.action[lang]}</CaseStep>
            <CaseStep label={t.resultLabel} tone="text-accent3">{vamgardCaseStudy.result[lang]}</CaseStep>
          </div>

          <div className="mt-6">
            <SeoGrowthChart />
          </div>
        </SpotlightCard>
      </section>

      {/* ───────── Case study 02 · Kiasho landing ───────── */}
      <section id="kiasho" className="scroll-mt-24">
        <SpotlightCard className="p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-accent">CASE STUDY 02</span>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                  {k.badge[lang]}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[11px] text-muted">
                  <Images size={12} className="text-accent" />
                  {kiashoGallery.length} {fa ? "تصویر" : "Shots"}
                </span>
              </div>
              <h2 className="mt-1.5 text-2xl font-bold text-ink sm:text-3xl">{k.title[lang]}</h2>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{k.subtitle[lang]}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={siteConfig.links.kiashoDemo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-xs font-semibold text-accent transition-colors hover:bg-accent/20"
              >
                <span>{fa ? "دمو زنده" : "Live demo"}</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={siteConfig.links.kiashoGithub}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="mt-6">
            <ProjectGallery items={kiashoGallery} fallbackUrl="kiasho-landing-page.vercel.app" configKey="kiashoGallery" />
          </div>

          {/* Theme palette */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-xl border border-line bg-bg/70 px-4 py-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <Sparkles size={14} className="text-accent" />
              {fa ? "چهار تم رنگی" : "Four accent themes"}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {k.palette.map((c) => (
                <span key={c.hex} className="inline-flex items-center gap-2 text-xs text-ink">
                  <span className="h-3.5 w-3.5 rounded-full border border-white/20" style={{ background: c.hex }} />
                  {c.name[lang]}
                  <span dir="ltr" className="font-mono text-[11px] text-muted">{c.hex}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <CaseStep label={fa ? "۰۱ / هدف" : "01 / Goal"} tone="text-accent">{k.problem[lang]}</CaseStep>
            <CaseStep label={t.actionLabel} tone="text-accent2">{k.action[lang]}</CaseStep>
            <CaseStep label={t.resultLabel} tone="text-accent3">{k.result[lang]}</CaseStep>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {k.features.map((f) => (
              <div key={f.title.en} className="min-w-0 rounded-xl border border-line bg-bg/70 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Check size={15} className="shrink-0 text-accent" />
                  <span>{f.title[lang]}</span>
                </p>
                <p className="mt-1.5 text-xs leading-6 text-muted">{f.desc[lang]}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Layers3 size={15} className="text-accent" />
            {k.tech.map((tag) => (
              <span key={tag} className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-xs text-muted">
                {tag}
              </span>
            ))}
          </div>
        </SpotlightCard>
      </section>

      {/* ───────── Live SEO lab ───────── */}
      <section id="seo-lab" className="scroll-mt-24 space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">INTERACTIVE MINI-PROJECT</p>
          <h2 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">
            {fa ? "آزمایشگاه زنده سئو" : "Live SEO Lab"}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-muted">
            {fa
              ? "چک‌لیست واقعی سئوی داخلی که برای تولید محتوای وامگرد استفاده می‌کنم، این‌جا به یک ابزار زنده تبدیل شده. هر چیزی را عوض کنید: امتیاز همان لحظه تغییر می‌کند و می‌بینید رعایت هر قانون دقیقاً چند امتیاز ارزش دارد. (ساخته‌شده با React)"
              : "The on-page checklist I use for Vamgard's content, turned into a live tool. Change anything and the score reacts instantly, showing exactly how many points each rule is worth. (Built in React. Sample content is Persian, like the real search results it models.)"}
          </p>
        </div>
        <SeoLab />
      </section>
    </div>
  );
}
