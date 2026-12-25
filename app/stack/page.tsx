"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useApp } from "@/components/Providers";
import { skillDependencies, uiCopy } from "@/lib/content";

type Filter = "all" | "frontend" | "seo" | "design" | "tools";

export default function StackPage() {
  const { lang } = useApp();
  const t = uiCopy[lang];
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState<string>("next");

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: t.allFilter },
    { id: "frontend", label: "Frontend" },
    { id: "seo", label: "SEO" },
    { id: "design", label: "Design & Video" },
    { id: "tools", label: "Workflow" }
  ];

  const list =
    filter === "all"
      ? skillDependencies
      : skillDependencies.filter((s) => s.category === filter);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">package.json</p>
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{t.stackTitle}</h1>
        <p className="max-w-2xl text-base text-muted">{t.stackSub}</p>
      </header>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors ${
              filter === f.id
                ? "border-accent bg-accent/15 font-semibold text-accent"
                : "border-line bg-panel text-muted hover:border-accent/50 hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Interactive JSON Block */}
      <div className="overflow-hidden rounded-xl border border-line bg-panel">
        <div
          dir="ltr"
          className="border-b border-line bg-panel2/60 px-5 py-3 font-mono text-xs text-muted"
        >
          {`"dependencies": { // ${list.length} production capabilities }`}
        </div>

        <div className="divide-y divide-line/60">
          {list.map((dep) => {
            const isOpen = expanded === dep.pkg;
            return (
              <div key={dep.pkg} className="transition-colors hover:bg-panel2/40">
                <button
                  onClick={() => setExpanded(isOpen ? "" : dep.pkg)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
                >
                  <div dir="ltr" className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs sm:gap-x-3 sm:text-sm">
                    {isOpen ? (
                      <ChevronDown size={16} className="shrink-0 text-accent" />
                    ) : (
                      <ChevronRight size={16} className="shrink-0 text-muted" />
                    )}
                    <span className="font-semibold text-accent2">&quot;{dep.pkg}&quot;</span>
                    <span className="text-muted">:</span>
                    <span className="text-accent">&quot;{dep.version}&quot;</span>
                  </div>
                  <span className="shrink-0 rounded bg-bg px-2.5 py-0.5 font-mono text-xs text-muted">
                    {dep.category}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-line/40 bg-bg/60 px-6 py-4 text-sm">
                    <p className="leading-relaxed text-ink">{dep.summary[lang]}</p>
                    <p className="mt-2 font-mono text-xs text-accent">
                      {lang === "fa" ? "کاربرد واقعی:" : "Used in:"} {dep.usedIn[lang]}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
