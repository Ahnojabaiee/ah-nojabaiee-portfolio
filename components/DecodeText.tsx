"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/<>#";

export function DecodeText({ text, className = "" }: { text: string; className?: string }) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(text);
      return;
    }
    let frame = 0;
    const totalFrames = Math.max(14, text.length * 2);
    const interval = setInterval(() => {
      frame += 1;
      const resolved = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < resolved) return ch;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");
      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 28);
    return () => clearInterval(interval);
  }, [text, prefersReduced]);

  return <span className={className}>{display}</span>;
}
