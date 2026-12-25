"use client";

import React, { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Globe2,
  Image as ImageIcon,
  Images,
  Pause,
  Play,
  X
} from "lucide-react";
import { useApp } from "./Providers";
import { vamgardGallery, type GalleryItem } from "@/lib/site-config";

interface ProjectGalleryProps {
  items?: GalleryItem[];
  /** shown in the fake browser bar when an item has no urlPath */
  fallbackUrl?: string;
  /** used for the empty-state hint */
  configKey?: string;
}

const AUTOPLAY_MS = 5500;

export function ProjectGallery({ items = vamgardGallery, fallbackUrl = "vamgard.org", configKey = "vamgardGallery" }: ProjectGalleryProps) {
  const { lang } = useApp();
  const uid = useId();
  const prefersReduced = useReducedMotion();

  const total = items.length;
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [autoPlay, setAutoPlay] = useState(true);
  const [pausedByHover, setPausedByHover] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keep index valid if items length changes dynamically
  const safeIndex = total > 0 ? ((index % total) + total) % total : 0;
  const activeItem = items[safeIndex];

  const paginate = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      setSlide(([prev]) => {
        const next = (prev + delta + total) % total;
        return [next, delta];
      });
    },
    [total]
  );

  const goTo = useCallback(
    (target: number) => {
      if (target === safeIndex || total <= 1) return;
      setSlide([target, target > safeIndex ? 1 : -1]);
    },
    [safeIndex, total]
  );

  // Auto-play timer (pauses on hover, lightbox, or prefers-reduced-motion)
  useEffect(() => {
    if (!autoPlay || pausedByHover || lightboxOpen || prefersReduced || total <= 1) return;
    const id = setInterval(() => paginate(1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [autoPlay, pausedByHover, lightboxOpen, prefersReduced, total, paginate]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") paginate(lang === "fa" ? -1 : 1);
      if (e.key === "ArrowLeft") paginate(lang === "fa" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, paginate, lang]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (total <= 1) return;
    const threshold = 55;
    if (info.offset.x < -threshold) {
      paginate(lang === "fa" ? -1 : 1);
    } else if (info.offset.x > threshold) {
      paginate(lang === "fa" ? 1 : -1);
    }
  };

  if (total === 0) {
    return (
      <div className="flex aspect-[16/9] flex-col items-center justify-center rounded-xl border border-dashed border-line bg-bg p-8 text-center">
        <Images size={28} className="mb-3 text-accent" />
        <p className="text-sm font-semibold text-ink">
          {lang === "fa"
            ? "هنوز عکسی به این گالری اضافه نشده است"
            : `No screenshots added to ${configKey} yet`}
        </p>
        <p className="mt-1 font-mono text-xs text-muted">
          lib/site-config.ts → {configKey}
        </p>
      </div>
    );
  }

  const markFailed = (src: string) => {
    setFailedMap((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: prefersReduced ? 0 : dir > 0 ? 70 : -70,
      opacity: 0,
      scale: prefersReduced ? 1 : 0.97
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir: number) => ({
      x: prefersReduced ? 0 : dir > 0 ? -70 : 70,
      opacity: 0,
      scale: prefersReduced ? 1 : 0.97
    })
  };

  const formatNum = (n: number) => String(n + 1).padStart(2, "0");
  const isBroken = Boolean(failedMap[activeItem.src]);

  // Dynamic thumbnail grid columns based on count (handles 2, 3, 4, 6, 9+ cleanly)
  const thumbGridCols =
    total === 2
      ? "grid-cols-2"
      : total === 3
        ? "grid-cols-3"
        : total === 4
          ? "grid-cols-2 sm:grid-cols-4"
          : "grid-cols-3 sm:grid-cols-4 md:grid-cols-5";

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setPausedByHover(true)}
      onMouseLeave={() => setPausedByHover(false)}
    >
      {/* Desktop Browser Showcase Frame */}
      <div className="overflow-hidden rounded-2xl border border-line bg-bg shadow-xl">
        {/* Top Browser Chrome Bar */}
        <div
          dir="ltr"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-panel2/80 px-3.5 py-2.5 sm:px-4"
        >
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>

          {/* Animated URL Bar */}
          <div className="flex min-w-0 flex-1 items-center justify-center">
            <div className="flex max-w-xs items-center gap-1.5 truncate rounded-md border border-line/80 bg-bg/80 px-3 py-1 font-mono text-[11px] text-muted sm:max-w-sm">
              <Globe2 size={12} className="shrink-0 text-accent" />
              <span className="truncate">{activeItem.urlPath || fallbackUrl}</span>
            </div>
          </div>

          {/* Counter + Auto-play + Fullscreen Controls */}
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <span className="rounded bg-bg px-2 py-0.5 text-[11px] text-accent">
              {formatNum(safeIndex)} / {String(total).padStart(2, "0")}
            </span>

            {total > 1 && (
              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                title={autoPlay ? "Pause slideshow" : "Play slideshow"}
                aria-label={autoPlay ? "Pause slideshow" : "Play slideshow"}
                className="rounded-md border border-line bg-bg p-1.5 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                {autoPlay ? <Pause size={13} /> : <Play size={13} />}
              </button>
            )}

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              title={lang === "fa" ? "نمایش تمام‌صفحه" : "Fullscreen view"}
              aria-label={lang === "fa" ? "نمایش تمام‌صفحه" : "Fullscreen view"}
              className="rounded-md border border-line bg-bg p-1.5 text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Expand size={13} />
            </button>
          </div>
        </div>

        {/* Animated Main Viewport (16:9 Desktop Ratio) */}
        <div className="group relative aspect-[16/10] w-full overflow-hidden bg-bg sm:aspect-[16/9]">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={`${activeItem.src}-${safeIndex}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 320, damping: 30 },
                opacity: { duration: 0.24 },
                scale: { duration: 0.3 }
              }}
              drag={total > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              {isBroken ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-panel via-bg to-panel2 p-6 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/40 bg-accent/10 text-accent">
                    <ImageIcon size={24} />
                  </div>
                  <p className="text-sm font-bold text-ink sm:text-base">
                    {activeItem.title[lang]}
                  </p>
                  <p className="mt-1.5 max-w-md text-xs text-muted">
                    {lang === "fa"
                      ? "اسکرین‌شات دسکتاپ خود را با این نام در پوشه پروژه قرار دهید تا به‌صورت خودکار نمایش داده شود:"
                      : "Place your desktop screenshot at this path to display it here automatically:"}
                  </p>
                  <code
                    dir="ltr"
                    className="mt-3 rounded-lg border border-line bg-panel px-3 py-1.5 font-mono text-xs text-accent"
                  >
                    public{activeItem.src}
                  </code>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="relative block h-full w-full text-start focus:outline-none"
                  aria-label={lang === "fa" ? "بزرگ‌نمایی اسکرین‌شات" : "Zoom screenshot"}
                >
                  <img
                    src={activeItem.src}
                    alt={activeItem.title[lang]}
                    onError={() => markFailed(activeItem.src)}
                    draggable={false}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.015] ${activeItem.fit === "contain" ? "bg-[#06070b] object-contain" : "object-cover object-top"}`}
                  />
                  {/* Subtle bottom gradient for caption readability */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                </button>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Prev / Next Floating Controls */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => paginate(lang === "fa" ? 1 : -1)}
                aria-label={lang === "fa" ? "اسکرین‌شات قبلی" : "Previous screenshot"}
                className="absolute start-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line/80 bg-panel/85 text-ink shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-accent hover:text-accent sm:opacity-85 sm:group-hover:opacity-100"
              >
                {lang === "fa" ? <ChevronRight size={19} /> : <ChevronLeft size={19} />}
              </button>
              <button
                type="button"
                onClick={() => paginate(lang === "fa" ? -1 : 1)}
                aria-label={lang === "fa" ? "اسکرین‌شات بعدی" : "Next screenshot"}
                className="absolute end-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line/80 bg-panel/85 text-ink shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-accent hover:text-accent sm:opacity-85 sm:group-hover:opacity-100"
              >
                {lang === "fa" ? <ChevronLeft size={19} /> : <ChevronRight size={19} />}
              </button>
            </>
          )}

          {/* Animated Autoplay Progress Line */}
          {autoPlay && !pausedByHover && !lightboxOpen && !prefersReduced && total > 1 && (
            <motion.div
              key={`progress-${safeIndex}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
              style={{ transformOrigin: lang === "fa" ? "right" : "left" }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-0.5 bg-accent"
            />
          )}
        </div>

        {/* Active Slide Info Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-panel/80 px-4 py-3 sm:px-5">
          <motion.div
            key={`caption-${safeIndex}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="min-w-0"
          >
            <p className="text-sm font-semibold text-ink">{activeItem.title[lang]}</p>
            {activeItem.caption && (
              <p className="mt-0.5 text-xs text-muted">{activeItem.caption[lang]}</p>
            )}
          </motion.div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-bg px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Expand size={13} />
            <span>{lang === "fa" ? "بزرگ‌نمایی" : "Inspect"}</span>
          </button>
        </div>
      </div>

      {/* Dynamic Thumbnail Strip — Adapts seamlessly to 2, 3, 6, 9+ screenshots */}
      {total > 1 && (
        <div className={`grid gap-2.5 sm:gap-3 ${thumbGridCols}`}>
          {items.map((item, idx) => {
            const isActive = idx === safeIndex;
            const thumbFailed = Boolean(failedMap[item.src]);
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => goTo(idx)}
                className={`group relative overflow-hidden rounded-xl border text-start transition-all ${
                  isActive
                    ? "border-transparent bg-panel2"
                    : "border-line bg-bg/70 opacity-75 hover:border-accent/50 hover:opacity-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`thumb-${uid}`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="pointer-events-none absolute inset-0 z-20 rounded-xl ring-2 ring-inset ring-accent"
                  />
                )}

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-panel">
                  {thumbFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center">
                      <ImageIcon size={16} className={isActive ? "text-accent" : "text-muted"} />
                      <span className="mt-1 font-mono text-[10px] text-muted">
                        #{formatNum(idx)}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title[lang]}
                      onError={() => markFailed(item.src)}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${item.fit === "contain" ? "bg-[#06070b] object-contain" : "object-cover object-top"}`}
                    />
                  )}
                  <span className="absolute end-1.5 top-1.5 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
                    {formatNum(idx)}
                  </span>
                </div>

                <div className="truncate px-2.5 py-2 text-[11px] font-medium text-ink">
                  {item.title[lang]}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Portal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
              >
                {/* Top Bar */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mb-3 flex w-full max-w-6xl items-center justify-between gap-3 text-white"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold sm:text-base">
                      {activeItem.title[lang]}
                    </p>
                    <p className="font-mono text-xs text-white/60">
                      {formatNum(safeIndex)} / {String(total).padStart(2, "0")} ·{" "}
                      {activeItem.urlPath || fallbackUrl}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close fullscreen"
                    className="rounded-lg border border-white/20 bg-white/10 p-2 text-white transition-colors hover:border-accent hover:text-accent"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Lightbox Image Stage */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[78vh] w-full max-w-6xl items-center justify-center"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`lb-${activeItem.src}-${safeIndex}`}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="flex max-h-[78vh] w-full items-center justify-center"
                    >
                      {isBroken ? (
                        <div className="flex aspect-video w-full max-w-3xl flex-col items-center justify-center rounded-2xl border border-white/15 bg-panel p-8 text-center">
                          <ImageIcon size={32} className="mb-3 text-accent" />
                          <p className="text-sm font-semibold text-ink">
                            {activeItem.title[lang]}
                          </p>
                          <code dir="ltr" className="mt-2 font-mono text-xs text-accent">
                            public{activeItem.src}
                          </code>
                        </div>
                      ) : (
                        <img
                          src={activeItem.src}
                          alt={activeItem.title[lang]}
                          className="max-h-[78vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {total > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => paginate(lang === "fa" ? 1 : -1)}
                        aria-label="Previous"
                        className="absolute start-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur hover:border-accent hover:text-accent sm:start-4"
                      >
                        {lang === "fa" ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => paginate(lang === "fa" ? -1 : 1)}
                        aria-label="Next"
                        className="absolute end-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur hover:border-accent hover:text-accent sm:end-4"
                      >
                        {lang === "fa" ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
                      </button>
                    </>
                  )}
                </div>

                {/* Bottom Dots */}
                {total > 1 && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mt-4 flex flex-wrap items-center justify-center gap-2"
                  >
                    {items.map((item, idx) => (
                      <button
                        key={`dot-${idx}`}
                        type="button"
                        onClick={() => goTo(idx)}
                        aria-label={item.title[lang]}
                        className={`h-2 rounded-full transition-all ${
                          idx === safeIndex
                            ? "w-7 bg-accent"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
