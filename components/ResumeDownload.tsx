"use client";

import React, { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { useApp } from "./Providers";
import { uiCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

type Variant = "ghost" | "accent";

interface ResumeLinkProps {
  href: string;
  filename: string;
  label: string;
  variant: Variant;
}

const baseClass =
  "inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm transition-colors sm:w-auto";

const variantClass: Record<Variant, string> = {
  ghost:
    "border border-line font-medium text-muted hover:border-accent hover:text-ink",
  accent:
    "border border-accent/40 bg-accent/10 font-semibold text-accent hover:bg-accent/20"
};

/**
 * Reliable PDF download.
 * A plain <a download> can fail in Chrome (blocked / "Failed - No file") depending on how the host serves
 * the file. We fetch the PDF as a Blob and save it from a same-origin object URL, which Chrome never blocks.
 * If anything goes wrong we fall back to opening the PDF in a new tab, so the visitor always gets the file.
 */
function ResumeLink({ href, filename, label, variant }: ResumeLinkProps) {
  const [busy, setBusy] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch(href);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = new Blob([await res.arrayBuffer()], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch {
      window.open(href, "_blank", "noopener,noreferrer");
    } finally {
      setBusy(false);
    }
  };

  return (
    <a
      href={href}
      download={filename}
      onClick={handleClick}
      aria-busy={busy}
      className={`${baseClass} ${variantClass[variant]}`}
    >
      {busy ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
      <span>{label}</span>
    </a>
  );
}

interface ResumeDownloadProps {
  variant?: Variant;
  className?: string;
}

/** Renders the English and Persian resume buttons (the visitor's UI language goes first). */
export function ResumeDownload({ variant = "ghost", className = "" }: ResumeDownloadProps) {
  const { lang } = useApp();
  const t = uiCopy[lang];

  const items = [
    {
      key: "en",
      href: siteConfig.media.resumeEn,
      filename: "Amirhossein-Nojabaiee-Resume-EN.pdf",
      label: t.ctaResumeEn
    },
    {
      key: "fa",
      href: siteConfig.media.resumeFa,
      filename: "Amirhossein-Nojabaiee-Resume-FA.pdf",
      label: t.ctaResumeFa
    }
  ].filter((i) => Boolean(i.href));

  if (lang === "fa") items.reverse();

  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      {items.map((item) => (
        <ResumeLink
          key={item.key}
          href={item.href}
          filename={item.filename}
          label={item.label}
          variant={variant}
        />
      ))}
    </div>
  );
}
