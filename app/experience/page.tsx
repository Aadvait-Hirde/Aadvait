import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import HoverPreview from "@/components/HoverPreview";
import {
  Reveal,
  StaggerItem,
  StaggerList,
} from "@/components/MotionPrimitives";
import { experienceRoles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Leadership and technical organizations led by Aadvait Hirde — Program Director at Origin Lab Research, Founder & President of Kappa Theta Pi Alpha Eta at Indiana University, and Project Manager at Luddy Consulting Association.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <main
      id="main-content"
      className="max-w-[640px] mx-auto px-6 pt-10 sm:pt-14 pb-4"
    >
      <Reveal immediate>
        <header className="mb-10">
          <Link
            href="/"
            className="group/back inline-flex items-center gap-1 text-[12.5px] text-[var(--fg-faint)] hover:text-[var(--fg)] transition-colors duration-150 mb-5"
          >
            <ArrowLeft
              className="size-3 group-hover/back:-translate-x-[2px] transition-transform duration-150"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Index</span>
          </Link>
          <h1 className="text-[17px] font-medium tracking-[-0.02em] text-[var(--fg)]">
            Experience
          </h1>
          <p className="mt-1 text-[14px] text-[var(--fg-muted)]">
            Leadership, research mentorship, and technical organizations.
          </p>
        </header>
      </Reveal>

      <StaggerList className="divide-y divide-[var(--border)]" delay={0.05}>
        {experienceRoles.map((exp) => {
          const hasPreview = Boolean(exp.preview);
          return (
            <StaggerItem key={exp.slug} className="py-8 first:pt-0 last:pb-0">
              <article id={exp.slug} className="scroll-mt-24">
                <HoverPreview preview={exp.preview}>
                  <header
                    className={
                      hasPreview
                        ? "bleed-row py-2 -my-2 group/entry"
                        : "group/entry"
                    }
                  >
                    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-1 sm:gap-x-0">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <BrandIcon id={exp.brandIcon} size="md" />
                        <h2 className="text-[15px] font-medium tracking-[-0.012em] text-[var(--fg)]">
                          {exp.preview?.href ? (
                            <a
                              href={exp.preview.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity"
                            >
                              <span>{exp.company}</span>
                              <ArrowUpRight
                                className="size-3.5 text-[var(--fg-faint)] opacity-0 -translate-x-0.5 translate-y-0.5 group-hover/entry:opacity-100 group-hover/entry:translate-x-0 group-hover/entry:translate-y-0 transition-all duration-150 shrink-0"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </a>
                          ) : (
                            exp.company
                          )}
                        </h2>
                      </div>
                      <span
                        aria-hidden="true"
                        className="leader hidden sm:block mx-3"
                      />
                      <p className="font-mono text-[12px] tabular-nums text-[var(--fg-faint)] shrink-0">
                        {exp.endDate
                          ? `${exp.startDate} – ${exp.endDate}`
                          : exp.startDate}
                      </p>
                    </div>
                    <div className="mt-1 pl-[32px] flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                      <p className="text-[13.5px] text-[var(--fg-muted)]">
                        {exp.position}
                      </p>
                      <span
                        aria-hidden="true"
                        className="text-[var(--fg-faint)]"
                      >
                        ·
                      </span>
                      <p className="text-[13px] text-[var(--fg-faint)]">
                        {exp.location}
                      </p>
                    </div>
                  </header>
                </HoverPreview>

                <ul className="mt-4 space-y-2">
                  {exp.description.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[14px] leading-[1.65] text-[var(--fg-body)]"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[var(--fg-faint)] select-none shrink-0"
                      >
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          );
        })}
      </StaggerList>
    </main>
  );
}
