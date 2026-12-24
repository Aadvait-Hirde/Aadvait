import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import CopyEmailButton from "@/components/CopyEmailButton";
import ExternalLink from "@/components/ExternalLink";
import HoverPreview from "@/components/HoverPreview";
import {
  Reveal,
  StaggerItem,
  StaggerList,
} from "@/components/MotionPrimitives";
import RotatingText from "@/components/RotatingText";
import {
  currentRoles,
  disclosuresAndWriting,
  projects,
  recognitions,
  researchProjects,
  siteProfile,
  workExperiences,
} from "@/lib/data";

export default function Home() {
  return (
    <main
      id="main-content"
      className="max-w-[640px] mx-auto px-6 pt-10 sm:pt-14 pb-4"
    >
      {/* Identity & Bio */}
      <section>
        <Reveal immediate delay={0.02}>
          <div className="mb-6">
            <h1 className="text-[17px] font-medium tracking-[-0.02em] text-[var(--fg)] leading-[1.35]">
              {siteProfile.name}
            </h1>
            <div className="mt-0.5 text-[14px] text-[var(--fg-muted)] min-h-5 flex items-center">
              <RotatingText
                texts={["Software Engineer", "Co-Founder", "Researcher"]}
                rotationInterval={3000}
                splitBy="words"
              />
            </div>
          </div>
        </Reveal>

        <Reveal immediate delay={0.08}>
          <div className="space-y-4 text-[15px] leading-[1.68] tracking-[-0.011em] text-[var(--fg-body)]">
            <p>
              I&apos;m from Dubai, currently studying at Indiana University,
              Bloomington. I&apos;ve been building software for the past couple
              of years. Working on some pretty cool research in the
              cybersecurity space and a patent application on my algorithm.
            </p>

            <p>
              Was bored so apparently I&apos;m writing my own book now.
              It&apos;s like gotten to 400+ pages now somehow. Will publish in
              July 2026 if I stop obsessing over the 0.01in margins, May 2040 if
              I don&apos;t.
            </p>

            <p>
              You can reach me at{" "}
              <CopyEmailButton email={siteProfile.emails[0].address} /> or{" "}
              <CopyEmailButton email={siteProfile.emails[1].address} /> or find
              me on{" "}
              <ExternalLink href={siteProfile.socials[0].url}>
                LinkedIn
              </ExternalLink>
              {", "}
              <ExternalLink href={siteProfile.socials[1].url}>
                GitHub
              </ExternalLink>
              {", & "}
              <ExternalLink href={siteProfile.socials[2].url}>X</ExternalLink>.
            </p>
          </div>
        </Reveal>

        <Reveal immediate delay={0.14}>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-[13px]">
            <a
              href={siteProfile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-subtle)] px-3 py-1.5 text-[var(--fg)] ring-1 ring-[var(--border)] hover:bg-[var(--border)]/70 transition-all duration-150 active:scale-[0.97]"
            >
              <span>Resume</span>
              <ArrowUpRight
                className="size-3 text-[var(--fg-muted)] group-hover/btn:text-[var(--fg)] group-hover/btn:translate-x-[1px] group-hover/btn:-translate-y-[1px] transition-all duration-150"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
            <a
              href={siteProfile.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-subtle)] px-3 py-1.5 text-[var(--fg)] ring-1 ring-[var(--border)] hover:bg-[var(--border)]/70 transition-all duration-150 active:scale-[0.97]"
            >
              <span>Book a call</span>
              <ArrowUpRight
                className="size-3 text-[var(--fg-muted)] group-hover/btn:text-[var(--fg)] group-hover/btn:translate-x-[1px] group-hover/btn:-translate-y-[1px] transition-all duration-150"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
            <Link
              href="/contact"
              className="group/btn inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-subtle)] transition-all duration-150 active:scale-[0.97]"
            >
              <span>Say hello</span>
              <ArrowRight
                className="size-3 text-[var(--fg-faint)] group-hover/btn:text-[var(--fg)] group-hover/btn:translate-x-[2px] transition-all duration-150"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Now / Current Roles */}
      <section className="mt-14 sm:mt-16">
        <Reveal>
          <h2 className="text-[13px] font-normal text-[var(--fg-muted)] mb-5">
            Now
          </h2>
        </Reveal>
        <StaggerList className="space-y-4">
          {currentRoles.map((role) => (
            <StaggerItem key={role.company}>
              <HoverPreview preview={role.preview}>
                <div className="bleed-row py-2.5 group/role">
                  <div className="flex flex-wrap items-center gap-2">
                    <BrandIcon id={role.brandIcon} size="sm" />
                    {role.href ? (
                      <a
                        href={role.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)] hover:opacity-80 transition-opacity"
                      >
                        <span>{role.company}</span>
                        <ArrowUpRight
                          className="size-3 text-[var(--fg-faint)] opacity-0 -translate-x-0.5 translate-y-0.5 group-hover/role:opacity-100 group-hover/role:translate-x-0 group-hover/role:translate-y-0 transition-all duration-150"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <h3 className="text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)]">
                        {role.company}
                      </h3>
                    )}
                    <span className="text-[13.5px] text-[var(--fg-muted)]">
                      {role.position}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--fg-body)]">
                    {role.description}
                  </p>
                </div>
              </HoverPreview>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {/* Work Index */}
      <section className="mt-14 sm:mt-16">
        <Reveal>
          <div className="flex items-baseline justify-between mb-3.5">
            <h2 className="text-[13px] font-normal text-[var(--fg-muted)]">
              Work
            </h2>
            <Link
              href="/work"
              className="group/all inline-flex items-center gap-1 text-[12.5px] text-[var(--fg-faint)] hover:text-[var(--fg)] transition-colors duration-150"
            >
              <span>All work</span>
              <ArrowRight
                className="size-3 group-hover/all:translate-x-[2px] transition-transform duration-150"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <StaggerList className="focus-list space-y-0.5">
          {workExperiences.map((exp) => (
            <StaggerItem key={exp.slug} className="focus-row">
              <HoverPreview preview={exp.preview}>
                <Link
                  href={`/work#${exp.slug}`}
                  className="bleed-row flex items-center gap-2.5 py-2"
                >
                  <BrandIcon id={exp.brandIcon} size="sm" />
                  <span className="text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)] shrink-0">
                    {exp.company}
                  </span>
                  <span className="text-[13.5px] text-[var(--fg-muted)] truncate hidden sm:inline">
                    {exp.shortPosition}
                  </span>
                  <span aria-hidden="true" className="leader" />
                  <span className="font-mono text-[12px] tabular-nums text-[var(--fg-faint)] shrink-0">
                    {exp.shortDate}
                  </span>
                </Link>
              </HoverPreview>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {/* Research & Disclosures Index */}
      <section className="mt-14 sm:mt-16">
        <Reveal>
          <div className="flex items-baseline justify-between mb-3.5">
            <h2 className="text-[13px] font-normal text-[var(--fg-muted)]">
              Research
            </h2>
            <Link
              href="/research"
              className="group/all inline-flex items-center gap-1 text-[12.5px] text-[var(--fg-faint)] hover:text-[var(--fg)] transition-colors duration-150"
            >
              <span>All research</span>
              <ArrowRight
                className="size-3 group-hover/all:translate-x-[2px] transition-transform duration-150"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <StaggerList className="focus-list space-y-1 sm:space-y-0.5">
          {researchProjects.map((paper) => (
            <StaggerItem key={paper.slug} className="focus-row">
              <HoverPreview preview={paper.preview}>
                <Link
                  href={`/research#${paper.slug}`}
                  className="bleed-row flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 py-2"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <BrandIcon id={paper.brandIcon} size="sm" />
                    <span className="text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)] sm:truncate">
                      {paper.shortTitle}
                    </span>
                  </span>
                  <span aria-hidden="true" className="leader hidden sm:block" />
                  <span className="flex items-baseline gap-2 pl-[28px] sm:pl-0 font-mono text-[11.5px] sm:text-[12px] tabular-nums text-[var(--fg-faint)] shrink-0">
                    <span>{paper.venue}</span>
                    <span>{paper.year}</span>
                  </span>
                </Link>
              </HoverPreview>
            </StaggerItem>
          ))}
          {disclosuresAndWriting.slice(0, 1).map((item) => (
            <StaggerItem key={item.title} className="focus-row">
              <HoverPreview preview={item.preview}>
                <Link
                  href="/research#disclosures"
                  className="bleed-row flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 py-2"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <BrandIcon id={item.brandIcon} size="sm" />
                    <span className="text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)] sm:truncate">
                      Confidence-Scored Triage for Security Scanning
                    </span>
                  </span>
                  <span aria-hidden="true" className="leader hidden sm:block" />
                  <span className="pl-[28px] sm:pl-0 font-mono text-[11.5px] sm:text-[12px] text-[var(--fg-faint)] shrink-0">
                    {item.tag}
                  </span>
                </Link>
              </HoverPreview>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {/* Selected Projects */}
      <section className="mt-14 sm:mt-16">
        <Reveal>
          <div className="flex items-baseline justify-between mb-3.5">
            <h2 className="text-[13px] font-normal text-[var(--fg-muted)]">
              Projects
            </h2>
            <Link
              href="/projects"
              className="group/all inline-flex items-center gap-1 text-[12.5px] text-[var(--fg-faint)] hover:text-[var(--fg)] transition-colors duration-150"
            >
              <span>All projects</span>
              <ArrowRight
                className="size-3 group-hover/all:translate-x-[2px] transition-transform duration-150"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <StaggerList className="focus-list space-y-1">
          {projects.map((project) => {
            const primaryLink =
              project.links.find((l) => l.label === "Live Site") ??
              project.links[0];
            return (
              <StaggerItem key={project.slug} className="focus-row">
                <HoverPreview preview={project.preview}>
                  <a
                    href={primaryLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/proj bleed-row block py-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)]">
                        <BrandIcon id={project.brandIcon} size="sm" />
                        <span>{project.shortTitle}</span>
                        <ArrowUpRight
                          className="size-3.5 text-[var(--fg-faint)] opacity-0 -translate-x-0.5 translate-y-0.5 group-hover/proj:opacity-100 group-hover/proj:translate-x-0 group-hover/proj:translate-y-0 transition-all duration-150"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="font-mono text-[12px] text-[var(--fg-faint)] shrink-0">
                        {project.domain}
                      </span>
                    </div>
                    <p className="mt-1 pl-[26px] text-[13.5px] leading-[1.55] text-[var(--fg-muted)]">
                      {project.tagline}
                    </p>
                  </a>
                </HoverPreview>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </section>

      {/* Recognition & Leadership */}
      <section className="mt-14 sm:mt-16">
        <Reveal>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="text-[13px] font-normal text-[var(--fg-muted)]">
              Recognition
            </h2>
            <Link
              href="/experience"
              className="group/all inline-flex items-center gap-1 text-[12.5px] text-[var(--fg-faint)] hover:text-[var(--fg)] transition-colors duration-150"
            >
              <span>Leadership</span>
              <ArrowRight
                className="size-3 group-hover/all:translate-x-[2px] transition-transform duration-150"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <StaggerList className="space-y-1">
          {recognitions.map((item) => (
            <StaggerItem key={item.title}>
              <HoverPreview preview={item.preview}>
                <div className="bleed-row py-3 group/rec">
                  <div className="flex items-center gap-2">
                    <BrandIcon id={item.brandIcon} size="sm" />
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)] hover:opacity-80 transition-opacity"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight
                          className="size-3 text-[var(--fg-faint)] opacity-0 -translate-x-0.5 translate-y-0.5 group-hover/rec:opacity-100 group-hover/rec:translate-x-0 group-hover/rec:translate-y-0 transition-all duration-150 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <h3 className="text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)]">
                        {item.title}
                      </h3>
                    )}
                  </div>
                  <p className="mt-1 pl-[26px] text-[14px] leading-[1.6] text-[var(--fg-muted)]">
                    {item.detail}
                  </p>
                </div>
              </HoverPreview>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>
    </main>
  );
}
