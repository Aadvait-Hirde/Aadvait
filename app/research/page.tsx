import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import BrandIcon from "@/components/BrandIcon";
import ExternalLink from "@/components/ExternalLink";
import HoverPreview from "@/components/HoverPreview";
import {
  Reveal,
  StaggerItem,
  StaggerList,
} from "@/components/MotionPrimitives";
import {
  disclosuresAndWriting,
  researchProjects,
  siteProfile,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
  description:
    "AI & cybersecurity research by Aadvait Hirde — IEEE SAGAI '26 LLMVulnBench, Hybrid-Lift multi-vulnerability chain discovery, NSF CICI cyber-physical risk, NSF Safe-OSE Jetstream2 security, IEEE crypto stance detection, and IU ICO patent disclosure.",
  alternates: { canonical: "/research" },
};

const researchJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...researchProjects.map((paper) => ({
      "@type": "ScholarlyArticle",
      headline: paper.title,
      description: paper.description,
      datePublished: paper.year,
      author: { "@id": `${siteProfile.url}/#person` },
      publisher: { "@type": "Organization", name: paper.venue },
      url: paper.links[0]?.url || `${siteProfile.url}/research#${paper.slug}`,
    })),
    {
      "@type": "Dataset",
      name: "LLMVulnBench",
      description:
        "2,400 agentic LLM code-generation security evaluation scenarios across four languages, application domains, and prompt strategies (32 CWE categories).",
      creator: { "@id": `${siteProfile.url}/#person` },
      url: "https://huggingface.co/datasets/aadvait-hirde/LLMVulnBench",
    },
  ],
};

export default function ResearchPage() {
  return (
    <main
      id="main-content"
      className="max-w-[640px] mx-auto px-6 pt-10 sm:pt-14 pb-4"
    >
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Static ScholarlyArticle and Dataset JSON-LD for search and agentic indexing.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(researchJsonLd) }}
      />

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
            Research
          </h1>
          <p className="mt-1 text-[14px] text-[var(--fg-muted)]">
            Cybersecurity, autonomous agent risk, LLM code security, and formal
            analysis.
          </p>
        </header>
      </Reveal>

      <StaggerList className="divide-y divide-[var(--border)]" delay={0.05}>
        {researchProjects.map((project) => {
          const hasPreview = Boolean(project.preview);
          return (
            <StaggerItem
              key={project.slug}
              className="py-7 first:pt-0 last:pb-0"
            >
              <article id={project.slug} className="scroll-mt-24">
                <HoverPreview preview={project.preview}>
                  <header className={hasPreview ? "bleed-row py-2 -my-2" : ""}>
                    <div className="flex flex-wrap items-center gap-2">
                      <BrandIcon id={project.brandIcon} size="sm" />
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                        <span className="font-mono text-[11.5px] text-[var(--fg-faint)]">
                          {project.venue}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[var(--fg-faint)]"
                        >
                          ·
                        </span>
                        <span className="font-mono text-[11.5px] tabular-nums text-[var(--fg-faint)]">
                          {project.duration}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-2 text-[15px] font-medium leading-[1.45] tracking-[-0.012em] text-[var(--fg)]">
                      {project.title}
                    </h2>
                  </header>
                </HoverPreview>

                <p className="mt-2.5 text-[14px] leading-[1.68] text-[var(--fg-body)]">
                  {project.description}
                </p>

                {project.links.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px]">
                    {project.links.map((link) => (
                      <ExternalLink key={link.url} href={link.url}>
                        {link.label}
                      </ExternalLink>
                    ))}
                  </div>
                )}
              </article>
            </StaggerItem>
          );
        })}
      </StaggerList>

      <section
        id="disclosures"
        className="mt-14 pt-10 border-t border-[var(--border)] scroll-mt-24"
      >
        <Reveal>
          <h2 className="text-[13px] font-normal text-[var(--fg-muted)] mb-5">
            Invention &amp; Additional Writing
          </h2>
        </Reveal>

        <StaggerList className="divide-y divide-[var(--border)]">
          {disclosuresAndWriting.map((item) => {
            const hasPreview = Boolean(item.preview);
            return (
              <StaggerItem
                key={item.title}
                className="py-5 first:pt-0 last:pb-0"
              >
                <HoverPreview preview={item.preview}>
                  <article className={hasPreview ? "bleed-row py-2 -my-2" : ""}>
                    <div className="flex items-center gap-2">
                      <BrandIcon id={item.brandIcon} size="sm" />
                      <span className="font-mono text-[11px] text-[var(--fg-faint)]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[14.5px] font-medium tracking-[-0.012em] text-[var(--fg)] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-[var(--fg-muted)] mt-1">
                      {item.meta}
                    </p>
                  </article>
                </HoverPreview>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </section>
    </main>
  );
}
