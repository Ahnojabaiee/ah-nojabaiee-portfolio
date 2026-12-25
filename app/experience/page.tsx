"use client";

import { GitBranch, GitCommitHorizontal } from "lucide-react";
import { useApp } from "@/components/Providers";
import { experienceCommits, uiCopy } from "@/lib/content";
import { SpotlightCard } from "@/components/SpotlightCard";

export default function ExperiencePage() {
  const { lang } = useApp();
  const t = uiCopy[lang];

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          git log --graph --oneline
        </p>
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{t.experienceTitle}</h1>
        <p className="max-w-2xl text-base text-muted">{t.experienceSub}</p>
      </header>

      <div className="relative space-y-6 before:absolute before:bottom-4 before:start-5 before:top-4 before:w-px before:bg-line">
        {experienceCommits.map((commit) => (
          <div key={commit.hash} className="relative ps-12">
            <span className="absolute start-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-accent bg-bg text-accent">
              <GitCommitHorizontal size={13} />
            </span>

            <SpotlightCard className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-accent/15 px-2 py-0.5 font-semibold text-accent">
                    {commit.hash}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-line bg-bg px-2 py-0.5 text-accent2">
                    <GitBranch size={12} />
                    {commit.branch}
                  </span>
                </div>
                <span className="text-muted">{commit.period[lang]}</span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-ink">{commit.role[lang]}</h2>
              <p className="mt-1 text-sm font-medium text-accent">
                {commit.company[lang]} · {commit.location[lang]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {commit.summary[lang]}
              </p>

              <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-ink">
                {commit.highlights[lang].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {commit.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-line bg-bg px-2.5 py-1 font-mono text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </div>
  );
}
