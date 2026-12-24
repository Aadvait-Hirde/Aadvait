"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { siteProfile } from "@/lib/data";

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="relative mt-24 min-h-[50dvh] flex flex-col justify-end overflow-hidden">
      {/* Seamlessly top-masked sunset gradient + subtle grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 footer-sunset"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 footer-grain"
      />

      {/* Minimal bottom row floating gently over the sunset horizon */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[640px] w-full mx-auto px-6 pb-10 pt-36 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
      >
        <Image
          src="/images/hero/aadvait-esign.png"
          alt="Aadvait Hirde"
          width={160}
          height={90}
          loading="eager"
          className="h-8 sm:h-9 w-auto invert opacity-90 select-none pointer-events-none drop-shadow-[0_1px_10px_rgba(0,0,0,0.18)]"
        />

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-white/85"
        >
          {siteProfile.socials.map((item) => (
            <a
              key={item.label}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/contact"
            className="hover:text-white transition-colors duration-150"
          >
            Contact
          </Link>
        </nav>
      </motion.div>
    </footer>
  );
}
