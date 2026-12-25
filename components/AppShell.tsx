"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  BriefcaseBusiness,
  ChevronDown,
  Command,
  FileCode2,
  FolderOpen,
  Image as ImageIcon,
  Languages,
  Layers3,
  Mail,
  Menu,
  Palette,
  Terminal,
  X
} from "lucide-react";
import { useApp } from "./Providers";
import { navItems, themes, uiCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { CommandPalette } from "./CommandPalette";
import { InteractiveTerminal } from "./InteractiveTerminal";
import { BootIntro } from "./BootIntro";
import { LiveBackground } from "./LiveBackground";
import { ProfileModal } from "./ProfileModal";
import { ProfileImage } from "./ProfileImage";

function getNavIcon(href: string) {
  switch (href) {
    case "/":
      return Terminal;
    case "/about":
      return FileCode2;
    case "/experience":
      return BriefcaseBusiness;
    case "/projects":
      return FolderOpen;
    case "/stack":
      return Layers3;
    default:
      return Mail;
  }
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    lang,
    toggleLang,
    theme,
    setTheme,
    setCmdOpen,
    terminalOpen,
    setTerminalOpen,
    setProfileModalOpen
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement | null>(null);
  const t = uiCopy[lang];

  useEffect(() => {
    if (!themeMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [themeMenuOpen]);

  return (
    <div className={`min-h-screen bg-bg text-ink ${lang === "fa" ? "font-fa" : "font-sans"}`}>
      <LiveBackground />
      <BootIntro />
      <CommandPalette />
      <InteractiveTerminal />
      <ProfileModal />

      {/* Top Editor Bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-lg border border-line p-2 text-ink hover:border-accent lg:hidden"
            >
              <Menu size={18} />
            </button>

            <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <ProfileImage
                alt={siteConfig.nameEn}
                wrapperClassName="h-9 w-9 shrink-0 rounded-lg border border-line"
                className="h-full w-full origin-[55%_30%] scale-[2.3] object-cover [object-position:55%_30%]"
                fallback={
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-panel font-mono text-sm font-bold text-accent">
                    AN
                  </span>
                }
              />
              <div className="min-w-0 max-[379px]:hidden">
                <div className="truncate font-mono text-sm font-bold tracking-tight text-ink sm:text-base">
                  AH<span className="text-accent">.</span>NOJABAIEE
                </div>
                <div className="hidden font-mono text-[11px] text-muted sm:block">
                  {lang === "fa" ? "توسعه‌دهنده فرانت‌اند" : "FRONT-END DEVELOPER"}
                </div>
              </div>
            </Link>
          </div>

          {/* Center Status Pill */}
          <div className="hidden items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 font-mono text-xs text-muted xl:flex">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
            <span className="text-ink">{t.available}</span>
          </div>

          {/* Right Controls: Cmd+K, Terminal, Theme, Lang */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="hidden items-center gap-2 rounded-lg border border-line bg-panel px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-ink md:flex"
            >
              <Command size={14} className="text-accent" />
              <span>{t.openCmd}</span>
              <kbd className="rounded bg-bg px-1.5 py-0.5 text-[11px]">Ctrl K</kbd>
            </button>

            <button
              onClick={() => setTerminalOpen((v) => !v)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                terminalOpen
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-line bg-panel text-muted hover:border-accent hover:text-ink"
              }`}
              title="Toggle Terminal (Ctrl + `)"
            >
              <Terminal size={14} />
              <span className="hidden sm:inline">{t.openTerminal}</span>
            </button>

            {/* Theme Switcher */}
            <div ref={themeMenuRef} className="relative">
              <button
                onClick={() => setThemeMenuOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-lg border border-line bg-panel px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-ink"
                aria-label="Switch editor theme"
              >
                <Palette size={14} className="text-accent2" />
                <span className="hidden sm:inline">{themes.find((x) => x.id === theme)?.name}</span>
              </button>
              <AnimatePresence>
                {themeMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute end-0 mt-2 w-44 rounded-xl border border-line bg-panel p-1.5 shadow-xl"
                  >
                    {themes.map((th) => (
                      <button
                        key={th.id}
                        onClick={() => {
                          setTheme(th.id);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors ${
                          theme === th.id
                            ? "bg-panel2 font-semibold text-accent"
                            : "text-ink hover:bg-panel2"
                        }`}
                      >
                        <span>{th.name}</span>
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: th.dot }}
                        />
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Language Switcher */}
            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 rounded-lg border border-line bg-panel px-2.5 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              aria-label="Toggle language"
            >
              <Languages size={14} className="text-accent" />
              <span>{lang === "en" ? "فارسی" : "EN"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main VS Code Workspace */}
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1440px] grid-cols-1 border-x border-line/60 lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* Desktop Sidebar Explorer */}
        <aside className="hidden flex-col border-e border-line bg-panel/60 lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto">
          <div className="flex h-12 items-center justify-between border-b border-line/70 px-5 font-mono text-xs tracking-wider text-muted">
            <span>{t.explorer}</span>
            <span className="text-accent">v2.0</span>
          </div>

          <div className="p-3">
            <div className="mb-2 flex items-center gap-2 px-2 py-1 font-mono text-xs font-semibold text-ink">
              <ChevronDown size={14} className="text-muted" />
              <FolderOpen size={15} className="text-accent" />
              <span>{t.folderName}</span>
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = getNavIcon(item.href);
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      active
                        ? "bg-panel2 font-medium text-ink"
                        : "text-muted hover:bg-panel2/60 hover:text-ink"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={16} className={active ? "text-accent" : "text-muted"} />
                      <span className="font-mono text-xs">{item.file}</span>
                    </span>
                    {active && <span className="h-2 w-2 rounded-full bg-accent" />}
                  </Link>
                );
              })}

              {/* Clickable profile.jpg file in Explorer */}
              <button
                onClick={() => setProfileModalOpen(true)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-panel2/60 hover:text-ink"
              >
                <span className="flex items-center gap-2.5">
                  <ImageIcon size={16} className="text-accent3" />
                  <span className="font-mono text-xs">profile.jpg</span>
                </span>
                <span className="font-mono text-[10px] text-muted">IMG</span>
              </button>
            </nav>
          </div>

          {/* Sidebar Bottom Mini Card */}
          <div className="mt-auto border-t border-line p-4">
            <div className="rounded-lg border border-line bg-bg/80 p-3">
              <p className="text-xs font-semibold text-ink">
                {lang === "fa" ? siteConfig.nameFa : siteConfig.nameEn}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {lang === "fa" ? siteConfig.locationFa : siteConfig.locationEn}
              </p>
              <button
                onClick={() => setTerminalOpen(true)}
                className="mt-2.5 w-full rounded-md border border-accent/40 bg-accent/10 px-2.5 py-1.5 font-mono text-xs text-accent transition-colors hover:bg-accent/20"
              >
                $ sudo hire amir
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm lg:hidden"
            >
              <motion.div
                initial={{ x: lang === "fa" ? 280 : -280 }}
                animate={{ x: 0 }}
                exit={{ x: lang === "fa" ? 280 : -280 }}
                onClick={(e) => e.stopPropagation()}
                className="h-full w-72 border-e border-line bg-panel p-4"
              >
                <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
                  <span className="font-mono text-sm font-bold text-ink">
                    AH<span className="text-accent">.</span>NOJABAIEE
                  </span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="rounded p-1 text-muted hover:text-ink"
                  >
                    <X size={18} />
                  </button>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = getNavIcon(item.href);
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                          active ? "bg-panel2 text-accent" : "text-ink hover:bg-panel2"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon size={16} />
                          <span>{item.label[lang]}</span>
                        </span>
                        <span className="font-mono text-xs text-muted">{item.file}</span>
                      </Link>
                    );
                  })}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setProfileModalOpen(true);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-ink hover:bg-panel2"
                  >
                    <span className="flex items-center gap-2.5">
                      <ImageIcon size={16} className="text-accent3" />
                      <span>{lang === "fa" ? "پروفایل و بیوگرافی" : "Profile & Bio"}</span>
                    </span>
                    <span className="font-mono text-xs text-muted">profile.jpg</span>
                  </button>
                </nav>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Editor Content Pane */}
        <div className="flex min-w-0 flex-col">
          {/* Animated Editor Tabs Bar */}
          <div className="flex overflow-x-auto border-b border-line bg-panel/40">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative shrink-0 border-e border-line/60 px-4 py-3 font-mono text-xs transition-colors ${
                    active ? "bg-bg text-ink" : "text-muted hover:bg-panel2/50 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-tab-indicator"
                      className="absolute inset-x-0 top-0 h-0.5 bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="flex items-center gap-2">
                    <span className={active ? "text-accent" : "text-muted"}>●</span>
                    <span>{item.file}</span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Page Route Content */}
          <main className="flex-1 px-5 py-8 sm:px-8 lg:px-10">{children}</main>

          {/* VS Code Status Bar */}
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-panel/70 px-5 py-2.5 font-mono text-xs text-muted">
            <div className="flex items-center gap-4">
              <span className="text-accent">main*</span>
              <span>{t.statusReady}</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCmdOpen(true)}
                className="hover:text-accent"
              >
                Ctrl+K
              </button>
              <button
                onClick={() => setTerminalOpen((v) => !v)}
                className="hover:text-accent"
              >
                Ctrl+`
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
