"use client";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="relative inline-flex size-7 items-center justify-center rounded-lg text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-subtle)] transition-colors duration-150 active:scale-90 cursor-pointer overflow-hidden"
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "sun" : "moon"}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: -65, scale: 0.65 }
            }
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotate: 65, scale: 0.65 }
            }
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="inline-flex items-center justify-center"
          >
            {isDark ? (
              <Sun
                className="size-[14px]"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            ) : (
              <Moon
                className="size-[14px]"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            )}
          </motion.span>
        </AnimatePresence>
      ) : (
        <span className="size-[14px]" aria-hidden="true" />
      )}
    </button>
  );
}
