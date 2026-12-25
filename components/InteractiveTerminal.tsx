"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { useApp } from "./Providers";
import { siteConfig } from "@/lib/site-config";
import type { ThemeId } from "@/lib/content";

interface TermLine {
  id: number;
  type: "cmd" | "out" | "accent";
  text: string;
}

function triggerConfetti() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  canvas.style.position = "fixed";
  canvas.style.inset = "0";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9999";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const colors = ["#b7f36b", "#7aa2f7", "#c099ff", "#facc15", "#fb7185"];
  const pieces = Array.from({ length: 110 }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 260,
    y: window.innerHeight * 0.65,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 14 - 4,
    size: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.2
  }));

  let frames = 0;
  const loop = () => {
    frames++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }
    if (frames < 120) {
      requestAnimationFrame(loop);
    } else {
      canvas.remove();
    }
  };
  requestAnimationFrame(loop);
}

export function InteractiveTerminal() {
  const router = useRouter();
  const { terminalOpen, setTerminalOpen, setTheme, setLang, lang } = useApp();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TermLine[]>([
    {
      id: 1,
      type: "accent",
      text: "AH.NOJABAIEE Interactive Shell v2.0 — type `help` to see available commands."
    }
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines, terminalOpen]);

  // Esc closes the terminal (like the command palette and the dialogs)
  useEffect(() => {
    if (!terminalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTerminalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [terminalOpen, setTerminalOpen]);

  const append = (newLines: Omit<TermLine, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({ ...l, id: Date.now() + idx }))
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();

    if (lower === "clear") {
      setLines([]);
      return;
    }

    const out: Omit<TermLine, "id">[] = [{ type: "cmd", text: `$ ${trimmed}` }];

    if (lower === "help") {
      out.push(
        { type: "out", text: "Available commands:" },
        { type: "out", text: "  whoami               — About Amirhossein" },
        { type: "out", text: "  skills               — Open interactive package.json" },
        { type: "out", text: "  projects             — Open Vamgard + Kiasho case studies & SEO Lab" },
        { type: "out", text: "  seo                  — Why Front-end + SEO matters" },
        { type: "out", text: "  theme <dark|dracula|monokai|light> — Switch editor theme" },
        { type: "out", text: "  lang <en|fa>         — Switch language & RTL/LTR" },
        { type: "out", text: "  contact              — Show email & open contact page" },
        { type: "out", text: "  sudo hire amir       — Try it :)" },
        { type: "out", text: "  clear                — Clear terminal" }
      );
    } else if (lower === "whoami") {
      out.push({
        type: "out",
        text:
          lang === "fa"
            ? "امیرحسین نجبائی — توسعه‌دهنده فرانت‌اند (React/Next.js) و کارشناس سئو در کیاشو (وامگرد)، دانشجوی علوم کامپیوتر."
            : "Amirhossein Nojabaiee — Front-end Developer (React/Next.js) & Technical SEO Specialist at Kiasho (Vamgard.org). CS undergrad in Tehran."
      });
    } else if (lower === "skills") {
      out.push({ type: "accent", text: "Opening /stack (package.json)..." });
      router.push("/stack");
    } else if (lower === "projects") {
      out.push({ type: "accent", text: "Opening /projects (Vamgard, Kiasho + SEO Lab)..." });
      router.push("/projects");
    } else if (lower === "seo") {
      out.push({
        type: "out",
        text: "Real App Router URLs + dynamic OG image + sitemap.xml + robots.txt + JSON-LD Person schema + Core Web Vitals focus."
      });
    } else if (lower === "contact") {
      out.push({ type: "accent", text: `Email: ${siteConfig.email} — Opening /contact...` });
      router.push("/contact");
    } else if (lower.startsWith("theme ")) {
      const target = lower.replace("theme ", "").trim() as ThemeId;
      if (["dark", "dracula", "monokai", "light"].includes(target)) {
        setTheme(target);
        out.push({ type: "accent", text: `✓ Theme switched to "${target}".` });
      } else {
        out.push({ type: "out", text: "Unknown theme. Use: dark, dracula, monokai, or light." });
      }
    } else if (lower.startsWith("lang ")) {
      const target = lower.replace("lang ", "").trim();
      if (target === "fa" || target === "en") {
        setLang(target);
        out.push({ type: "accent", text: `✓ Language set to "${target}".` });
      } else {
        out.push({ type: "out", text: "Use: lang en or lang fa" });
      }
    } else if (lower === "sudo hire amir" || lower === "hire --amir") {
      triggerConfetti();
      out.push(
        { type: "accent", text: "🎉 Access granted! Deploying Amirhossein to your team..." },
        { type: "out", text: `Direct line: ${siteConfig.email} — Let's ship something great.` }
      );
    } else {
      out.push({
        type: "out",
        text: `zsh: command not found: ${trimmed}. Type "help" for available commands.`
      });
    }

    append(out);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          initial={{ y: 260, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 260, opacity: 0 }}
          transition={{ duration: 0.22 }}
          dir="ltr"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-line bg-panel/95 shadow-2xl backdrop-blur-md"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-xs text-muted">
              <div className="flex items-center gap-2 text-ink">
                <TerminalIcon size={14} className="text-accent" />
                <span>TERMINAL — zsh</span>
                <span className="hidden text-muted sm:inline">
                  (try: help, seo, theme dracula, sudo hire amir)
                </span>
              </div>
              <button
                onClick={() => setTerminalOpen(false)}
                aria-label="Close terminal"
                className="rounded p-1 text-muted hover:bg-panel2 hover:text-ink"
              >
                <X size={15} />
              </button>
            </div>
            <div className="h-82 overflow-y-auto px-4 py-3 font-mono text-xs leading-6 sm:text-sm">
              {lines.map((line) => (
                <div
                  key={line.id}
                  dir="auto"
                  className={
                    line.type === "cmd"
                      ? "text-ink font-semibold"
                      : line.type === "accent"
                        ? "text-accent"
                        : "text-muted"
                  }
                >
                  {line.text}
                </div>
              ))}
              <form onSubmit={handleSubmit} className="mt-1 flex items-center gap-2">
                <span className="text-accent">amir@ah-nojabaiee:~$</span>
                <input
                  autoFocus
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="type a command..."
                  className="w-full bg-transparent text-ink outline-none placeholder:text-muted/60"
                />
              </form>
              <div ref={endRef} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
