"use client";

import { useEffect, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  FileCode2,
  Languages,
  Palette,
  Search,
  Terminal,
  X
} from "lucide-react";
import { useApp } from "./Providers";
import { navItems, themes } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: "file" | "theme" | "lang" | "terminal" | "copy";
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { cmdOpen, setCmdOpen, lang, toggleLang, setTheme, setTerminalOpen } = useApp();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!cmdOpen) setQuery("");
  }, [cmdOpen]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, cmdOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCmdOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCmdOpen]);

  const items = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = navItems.map((item) => ({
      id: `nav-${item.href}`,
      label: `${item.label[lang]} — ${item.file}`,
      hint: item.shortDesc[lang],
      group: lang === "fa" ? "صفحات" : "Pages",
      icon: "file",
      run: () => {
        router.push(item.href);
        setCmdOpen(false);
      }
    }));

    const themeCommands: CommandItem[] = themes.map((th) => ({
      id: `theme-${th.id}`,
      label: `${lang === "fa" ? "تم ادیتور" : "Theme"}: ${th.name}`,
      hint: th.id,
      group: lang === "fa" ? "ظاهر" : "Themes",
      icon: "theme",
      run: () => {
        setTheme(th.id);
        setCmdOpen(false);
      }
    }));

    const actionCommands: CommandItem[] = [
      {
        id: "action-lang",
        label: lang === "fa" ? "Switch to English (LTR)" : "تغییر زبان به فارسی (RTL)",
        hint: "FA / EN",
        group: lang === "fa" ? "عملیات" : "Actions",
        icon: "lang",
        run: () => {
          toggleLang();
          setCmdOpen(false);
        }
      },
      {
        id: "action-terminal",
        label: lang === "fa" ? "باز کردن ترمینال تعاملی" : "Toggle Interactive Terminal",
        hint: "Ctrl + `",
        group: lang === "fa" ? "عملیات" : "Actions",
        icon: "terminal",
        run: () => {
          setTerminalOpen((v) => !v);
          setCmdOpen(false);
        }
      },
      {
        id: "action-copy-email",
        label: lang === "fa" ? `کپی ایمیل (${siteConfig.email})` : `Copy email (${siteConfig.email})`,
        hint: "Clipboard",
        group: lang === "fa" ? "عملیات" : "Actions",
        icon: "copy",
        run: () => {
          navigator.clipboard?.writeText(siteConfig.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            setCmdOpen(false);
          }, 600);
        }
      }
    ];

    return [...navCommands, ...actionCommands, ...themeCommands];
  }, [lang, router, setCmdOpen, setTheme, setTerminalOpen, toggleLang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  // Keep the highlighted row visible while moving with the arrow keys
  useEffect(() => {
    if (!cmdOpen) return;
    document.getElementById(`cmd-item-${activeIdx}`)?.scrollIntoView({ block: "nearest" });
  }, [activeIdx, cmdOpen]);

  const handleInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIdx]?.run();
    }
  };

  const renderIcon = (kind: CommandItem["icon"]) => {
    switch (kind) {
      case "file":
        return <FileCode2 size={16} className="text-accent" />;
      case "theme":
        return <Palette size={16} className="text-accent2" />;
      case "lang":
        return <Languages size={16} className="text-accent3" />;
      case "terminal":
        return <Terminal size={16} className="text-accent" />;
      case "copy":
        return copied ? <Check size={16} className="text-accent" /> : <Copy size={16} className="text-muted" />;
    }
  };

  return (
    <AnimatePresence>
      {cmdOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCmdOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-line bg-panel shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search size={18} className="text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={
                  lang === "fa"
                    ? "جست‌وجوی صفحه، تم، ترمینال یا دستور..."
                    : "Type a command, page, or theme..."
                }
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
              <button
                onClick={() => setCmdOpen(false)}
                aria-label="Close"
                className="rounded p-1 text-muted hover:bg-panel2 hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-6 text-center text-sm text-muted">
                  {lang === "fa" ? "نتیجه‌ای پیدا نشد." : "No matching commands."}
                </p>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    id={`cmd-item-${idx}`}
                    onClick={item.run}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-start transition-colors hover:bg-panel2 ${
                      idx === activeIdx ? "bg-panel2" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {renderIcon(item.icon)}
                      <div>
                        <p className="text-sm font-medium text-ink">{item.label}</p>
                        <p className="text-xs text-muted">{item.hint}</p>
                      </div>
                    </div>
                    <span className="rounded bg-bg px-2 py-0.5 font-mono text-[11px] text-muted">
                      {item.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
