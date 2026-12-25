"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Image as ImageIcon, X } from "lucide-react";
import { useApp } from "./Providers";
import { siteConfig } from "@/lib/site-config";
import { uiCopy } from "@/lib/content";
import { ProfileImage } from "./ProfileImage";

const profileBio = {
  fa: [
    "فردی کنجکاو، خلاق و نتیجه‌گرا هستم که همیشه به دنبال یادگیری، تجربه کردن و پیدا کردن راه‌های بهتر برای انجام کارهاست. به جزئیات اهمیت می‌دهم و ترجیح می‌دهم به‌جای متوقف شدن در اولین راه‌حل، ایده‌ها را توسعه دهم و به بهترین شکل ممکن اجرا کنم.",
    "از چالش‌های جدید استقبال می‌کنم، به یادگیری تکنولوژی‌های تازه علاقه دارم و سعی می‌کنم با ترکیب خلاقیت، تفکر تحلیلی و ابزارهای روز، راه‌حل‌هایی کاربردی و مؤثر خلق کنم. برای من هر پروژه فرصتی است برای یادگیری بیشتر، پیشرفت و ساختن چیزی بهتر از قبل."
  ],
  en: [
    "I'm a curious, creative, and results-driven developer who is always looking to learn, experiment, and find better ways to build. I care deeply about details and prefer refining and developing ideas to their full potential rather than settling for the first working solution.",
    "I welcome new challenges, love exploring modern technologies, and combine creativity, analytical thinking, and today's best tools to craft practical, effective solutions. For me, every project is an opportunity to learn more, grow, and build something better than before."
  ]
} as const;

export function ProfileModal() {
  const { profileModalOpen, setProfileModalOpen, lang } = useApp();
  const t = uiCopy[lang];

  useEffect(() => {
    if (!profileModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [profileModalOpen, setProfileModalOpen]);

  return (
    <AnimatePresence>
      {profileModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setProfileModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={lang === "fa" ? "پروفایل و بیوگرافی" : "Profile & Bio"}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-line bg-panel shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-panel/95 px-4 py-3 font-mono text-xs text-muted backdrop-blur">
              <span className="flex items-center gap-2 text-ink">
                <ImageIcon size={15} className="text-accent" />
                public/images/profile.jpeg
              </span>
              <button
                onClick={() => setProfileModalOpen(false)}
                aria-label="Close"
                className="rounded p-1 text-muted hover:bg-panel2 hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <ProfileImage
                alt={lang === "fa" ? siteConfig.nameFa : siteConfig.nameEn}
                wrapperClassName="block w-full rounded-xl border border-line"
                className="aspect-[3/2] w-full object-cover"
                fallback={
                  <div className="flex aspect-[16/9] flex-col items-center justify-center rounded-xl border border-dashed border-line bg-panel2 p-6 text-center">
                    <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border-2 border-accent/50 bg-bg font-mono text-2xl font-bold text-accent">
                      AN
                    </div>
                    <p className="text-sm font-medium text-ink">{t.photoPlaceholderNote}</p>
                    <p className="mt-1.5 font-mono text-xs text-muted">
                      lib/site-config.ts → media.profileImage
                    </p>
                  </div>
                }
              />

              {/* Personal Bio Section */}
              <div className="space-y-3 rounded-xl border border-line bg-bg/70 p-4 sm:p-5">
                <div className="flex items-center justify-between border-b border-line/70 pb-2.5">
                  <h3 className="text-sm font-bold text-ink">
                    {lang === "fa" ? siteConfig.nameFa : siteConfig.nameEn}
                  </h3>
                  <span className="font-mono text-[11px] text-accent">
                    {lang === "fa" ? "توسعه‌دهنده فرانت‌اند" : "Front-end Developer"}
                  </span>
                </div>
                {profileBio[lang].map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-7 text-muted sm:leading-8"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
