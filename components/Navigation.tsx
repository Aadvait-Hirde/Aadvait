"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { href: "/", label: "about" },
  { href: "/work", label: "work" },
  { href: "/experience", label: "experience" },
  { href: "/research", label: "research" },
  { href: "/projects", label: "projects" },
  { href: "/contact", label: "contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
  });

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-[640px] mx-auto pointer-events-auto">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            boxShadow: scrolled
              ? "var(--shadow-nav-scrolled)"
              : "var(--shadow-nav)",
          }}
          className={`rounded-2xl backdrop-blur-xl transition-colors duration-200 px-3 py-2 sm:px-3.5 sm:py-1.5 ${
            scrolled
              ? "bg-[var(--bg-elevated)]/92"
              : "bg-[var(--bg-elevated)]/78"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
            {/* Brand mark + identity */}
            <div className="flex items-center justify-between gap-3">
              <Link
                href="/"
                className="group/brand inline-flex items-center gap-2 shrink-0 py-0.5"
              >
                <motion.span
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: -6, scale: 1.06 }
                  }
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 450, damping: 24 }}
                  className="inline-flex size-6 items-center justify-center rounded-[7px] bg-[var(--fg)] text-[var(--bg)] shrink-0"
                >
                  <svg
                    viewBox="0 0 32 32"
                    className="size-3.5"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16 6.5L8.4 25.5H12L13.6 21.1H18.4L20 25.5H23.6L16 6.5ZM14.55 18.3L16 14.1L17.45 18.3H14.55Z" />
                  </svg>
                </motion.span>
                <span className="text-[13.5px] font-medium tracking-[-0.015em] text-[var(--fg)] group-hover/brand:opacity-80 transition-opacity">
                  Aadvait
                </span>
              </Link>

              <div className="sm:hidden">
                <ThemeToggle />
              </div>
            </div>

            {/* Gliding spring-pill nav links + theme toggle */}
            <div className="flex items-center justify-between sm:justify-end gap-2">
              <nav
                aria-label="Primary"
                onMouseLeave={() => setHoveredHref(null)}
                className="flex flex-nowrap items-center justify-between sm:justify-end w-full sm:w-auto gap-0 sm:gap-0.5 text-[11.5px] sm:text-[13px] overflow-x-auto"
              >
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  const isHovered = hoveredHref === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onMouseEnter={() => setHoveredHref(item.href)}
                      className={`relative px-1.5 sm:px-2.5 py-1 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        isActive
                          ? "text-[var(--fg)] font-medium"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 32 }
                          }
                          className="absolute inset-0 rounded-lg bg-[var(--bg-subtle)] ring-1 ring-[var(--border)]"
                          aria-hidden="true"
                        />
                      )}
                      {!isActive && isHovered && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 450, damping: 34 }
                          }
                          className="absolute inset-0 rounded-lg bg-[var(--bg-subtle)]/70"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <span
                aria-hidden="true"
                className="hidden sm:block h-4 w-px bg-[var(--border)] mx-0.5"
              />
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
