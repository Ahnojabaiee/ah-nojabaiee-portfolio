"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from "lucide-react";
import { useApp } from "@/components/Providers";
import { uiCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { SpotlightCard } from "@/components/SpotlightCard";
import { MagneticButton } from "@/components/MagneticButton";
import { ResumeDownload } from "@/components/ResumeDownload";

export default function ContactPage() {
  const { lang } = useApp();
  const t = uiCopy[lang];
  const [copied, setCopied] = useState(false);
  const [sender, setSender] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${sender || "Visitor"}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const socials = [
    { label: "GitHub", href: siteConfig.links.github },
    { label: "LinkedIn", href: siteConfig.links.linkedin },
    { label: "Telegram", href: siteConfig.links.telegram },
    { label: `Instagram (${siteConfig.links.instagramHandle})`, href: siteConfig.links.instagram },
    { label: "Vamgard.org", href: siteConfig.links.vamgard },
    { label: lang === "fa" ? "کیاشو (دمو)" : "Kiasho (demo)", href: siteConfig.links.kiashoDemo },
    { label: "Kiasho (GitHub)", href: siteConfig.links.kiashoGithub }
  ].filter((s) => Boolean(s.href));

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">contact.ts</p>
        <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">{t.contactTitle}</h1>
        <p className="max-w-2xl text-base text-muted">{t.contactSub}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <SpotlightCard className="p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <Mail size={18} className="mt-1 text-accent" />
                <div className="min-w-0">
                  <p className="text-xs text-muted">{lang === "fa" ? "ایمیل" : "Email"}</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    dir="ltr"
                    className="break-all font-mono text-sm font-medium text-ink hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg px-2.5 py-1.5 font-mono text-xs text-muted hover:border-accent hover:text-ink"
              >
                {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                <span>{copied ? t.copied : t.copyEmail}</span>
              </button>
            </div>

            {siteConfig.showPhone && (
              <div className="flex items-start gap-3 border-t border-line pt-4">
                <Phone size={18} className="mt-1 text-accent" />
                <div>
                  <p className="text-xs text-muted">{lang === "fa" ? "تلفن" : "Phone"}</p>
                  <a
                    href={siteConfig.phoneHref}
                    dir="ltr"
                    className="font-mono text-sm font-medium text-ink hover:text-accent"
                  >
                    {lang === "fa" ? siteConfig.phoneFa : siteConfig.phone}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3 border-t border-line pt-4">
              <MapPin size={18} className="mt-1 text-accent" />
              <div>
                <p className="text-xs text-muted">{lang === "fa" ? "موقعیت" : "Location"}</p>
                <p className="text-sm font-medium text-ink">
                  {lang === "fa" ? siteConfig.locationFa : siteConfig.locationEn}
                </p>
              </div>
            </div>

            <div className="border-t border-line pt-4">
              <ResumeDownload variant="accent" />
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-5">
            <p className="mb-3 font-mono text-xs text-muted">
              {lang === "fa" ? "لینک‌های عمومی" : "PUBLIC LINKS"}
            </p>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-1.5 font-mono text-xs text-ink hover:border-accent hover:text-accent"
                >
                  <span>{s.label}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </SpotlightCard>
        </div>

        <SpotlightCard className="min-w-0 p-6 lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">
                {t.nameField}
              </label>
              <input
                required
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-accent"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">
                {t.msgField}
              </label>
              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-accent"
              />
            </div>

            <MagneticButton
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-[#090b10] transition-opacity hover:opacity-90"
            >
              <Send size={16} />
              <span>{t.sendMsg}</span>
            </MagneticButton>
          </form>
        </SpotlightCard>
      </div>
    </div>
  );
}
