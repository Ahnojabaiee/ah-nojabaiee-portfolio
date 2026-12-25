"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const BOOT_KEY = "ahn-booted";

function hasBooted() {
  try {
    return Boolean(sessionStorage.getItem(BOOT_KEY));
  } catch {
    return false;
  }
}

function markBooted() {
  try {
    sessionStorage.setItem(BOOT_KEY, "1");
  } catch {
    /* storage can be unavailable (private mode) - the intro simply plays again */
  }
}

export function BootIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const dismiss = useCallback(() => {
    setVisible(false);
    markBooted();
  }, []);

  useEffect(() => {
    if (prefersReduced || hasBooted()) return;
    setVisible(true);
    // The flag is written when the intro ends (not before), so React StrictMode's
    // double-run in development can no longer leave the overlay stuck on screen.
    const timer = setTimeout(dismiss, 1150);
    return () => clearTimeout(timer);
  }, [prefersReduced, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg/95 backdrop-blur-md px-6"
        >
          <div
            dir="ltr"
            className="w-full max-w-md rounded-xl border border-line bg-panel p-6 font-mono text-sm shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between text-xs text-muted">
              <span>ah-nojabaiee-portfolio — zsh</span>
              <button
                onClick={dismiss}
                className="rounded border border-line px-2 py-0.5 text-xs text-ink hover:border-accent hover:text-accent"
              >
                Skip
              </button>
            </div>
            <div className="space-y-1.5 text-ink">
              <p>
                <span className="text-accent">$</span> npm run dev
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-muted"
              >
                ▲ Next.js 15 · App Router · SEO &amp; RTL Ready
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="text-accent"
              >
                ✓ Compiled workspace in 184ms
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
