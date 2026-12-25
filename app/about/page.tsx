"use client";

import { Award, GraduationCap, Image as ImageIcon } from "lucide-react";
import { useApp } from "@/components/Providers";
import { uiCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProfileImage } from "@/components/ProfileImage";

export default function AboutPage() {
  const { lang, setProfileModalOpen } = useApp();
  const t = uiCopy[lang];

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">about.md</p>
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{t.aboutTitle}</h1>
        <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {t.aboutLead}
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <SpotlightCard className="p-6">
            <p className="text-base leading-8 text-ink">{t.aboutBio1}</p>
            <p className="mt-4 text-base leading-8 text-muted">{t.aboutBio2}</p>
          </SpotlightCard>

          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
              <GraduationCap size={16} />
              <span>{t.educationTitle}</span>
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {t.education.map((edu) => (
                <SpotlightCard key={edu.title} className="p-5">
                  <Award size={18} className="mb-2.5 text-accent" />
                  <h3 className="text-base font-semibold text-ink">{edu.title}</h3>
                  <p className="mt-1 text-sm text-muted">{edu.org}</p>
                  <p className="mt-2 font-mono text-xs text-accent">{edu.meta}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive profile.jpg viewer card */}
        <div className="lg:col-span-4">
          <SpotlightCard className="p-5">
            <div className="mb-3 flex items-center justify-between font-mono text-xs text-muted">
              <span className="flex items-center gap-2 text-ink">
                <ImageIcon size={15} className="text-accent3" />
                {t.profileFileTitle}
              </span>
              <span>JPG / WEBP</span>
            </div>

            <button
              onClick={() => setProfileModalOpen(true)}
              className="group block w-full overflow-hidden rounded-lg border border-line bg-bg text-center transition-colors hover:border-accent"
            >
              <ProfileImage
                alt={lang === "fa" ? siteConfig.nameFa : siteConfig.nameEn}
                wrapperClassName="block w-full"
                className="aspect-[4/5] w-full object-cover [object-position:56%_38%]"
                fallback={
                  <div className="flex aspect-[4/5] flex-col items-center justify-center p-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/50 bg-panel font-mono text-2xl font-bold text-accent">
                      AN
                    </div>
                    <p className="mt-4 text-xs text-muted">{t.profileFileHint}</p>
                  </div>
                }
              />
            </button>
          </SpotlightCard>
        </div>
      </div>
    </div>
  );
}
