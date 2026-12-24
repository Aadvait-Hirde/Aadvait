"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import type { PreviewMeta } from "@/lib/data";

interface HoverPreviewProps {
  preview?: PreviewMeta;
  children: ReactNode;
  className?: string;
}

export default function HoverPreview({
  preview,
  children,
  className = "",
}: HoverPreviewProps) {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<{
    left: number;
    top: number;
    side: "right" | "top";
  }>({ left: 0, top: 0, side: "right" });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const computePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cardW = 320;
    const cardH = 200;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 16;

    const rightSpace = vw - rect.right - 24;
    if (rightSpace >= cardW + margin) {
      const idealTop = rect.top + rect.height / 2 - cardH / 2;
      const clampedTop = Math.max(76, Math.min(vh - cardH - margin, idealTop));
      setCoords({
        left: rect.right + 22,
        top: clampedTop,
        side: "right",
      });
      return;
    }

    const idealLeft = rect.left + rect.width / 2 - cardW / 2;
    const clampedLeft = Math.max(
      margin,
      Math.min(vw - cardW - margin, idealLeft),
    );
    const fitsAbove = rect.top - cardH - 14 >= 68;
    setCoords({
      left: clampedLeft,
      top: fitsAbove
        ? rect.top - cardH - 12
        : Math.min(vh - cardH - margin, rect.bottom + 12),
      side: "top",
    });
  }, []);

  const handleEnter = useCallback(() => {
    if (!preview?.image || typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    openTimerRef.current = setTimeout(() => {
      computePosition();
      setOpen(true);
    }, 90);
  }, [computePosition, preview]);

  const handleLeave = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 60);
  }, []);

  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 12) {
        setOpen(false);
      }
    };
    const close = () => setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", close, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  if (!preview?.image) {
    return <>{children}</>;
  }

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Decorative hover preview wrapper; underlying links handle keyboard and click interactions.
    <div
      ref={triggerRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="presentation"
                aria-hidden="true"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.95,
                        x: coords.side === "right" ? -8 : 0,
                        y: coords.side === "top" ? 8 : 0,
                        filter: "blur(4px)",
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                  filter: "blur(0px)",
                }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        scale: 0.96,
                        filter: "blur(3px)",
                        transition: { duration: 0.14, ease: "easeOut" },
                      }
                }
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                  mass: 0.75,
                }}
                style={{
                  position: "fixed",
                  left: coords.left,
                  top: coords.top,
                  width: 320,
                  zIndex: 60,
                  boxShadow: "var(--shadow-preview)",
                }}
                className="pointer-events-none aspect-[16/10] overflow-hidden rounded-xl bg-[var(--bg-elevated)]"
              >
                {/* biome-ignore lint/performance/noImgElement: Instant hover preview screenshot */}
                <img
                  src={preview.image}
                  alt=""
                  className="size-full object-cover object-top"
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
