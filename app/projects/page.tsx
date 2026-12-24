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
import { projects, siteProfile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Open-source tools and software builds by Aadvait Hirde — Verbind (ECMA-430 NLIP spatial client), The Locus Project (Unity AR indoor navigation), KTP Indiana Member Portal, ThirdLayer semantic Drive search, and Nodebase.",
  alternates: { canonical: "/projects" },
};

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@graph": projects.map((project) => {
    const repo = project.links.find((l) => l.label === "GitHub")?.url;
    const live = project.links.find((l) => l.label === "Live Site")?.url;
    return {
      "@type": "SoftwareSourceCode",
      name: project.title,
      description: project.description,
      author: { "@id": `${siteProfile.url}/#person` },
      codeRepository: repo,
      url: live ?? repo,
    };
  }),
};

export default function ProjectsPage() {
  return (
    <main
      id="main-content"
      className="max-w-[640px] mx-auto px-6 pt-10 sm:pt-14 pb-4"
    >
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Static SoftwareSourceCode JSON-LD for search and agentic discovery.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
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
            Projects
          </h1>
          <p className="mt-1 text-[14px] text-[var(--fg-muted)]">
            Open-source tools, spatial clients, and software builds.
          </p>
        </header>
      </Reveal>

      <StaggerList className="divide-y divide-[var(--border)]" delay={0.05}>
        {projects.map((project) => (
          <StaggerItem key={project.slug} className="py-7 first:pt-0 last:pb-0">
            <article id={project.slug} className="scroll-mt-24">
              <HoverPreview preview={project.preview}>
                <div className="bleed-row py-2.5 -my-2.5">
                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-1 sm:gap-x-0">
                    <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                      <span className="shrink-0 mt-[1px] sm:mt-0 inline-flex">
                        <BrandIcon id={project.brandIcon} size="md" />
                      </span>
                      <h2 className="text-[15px] font-medium tracking-[-0.012em] text-[var(--fg)]">
                        {project.title}
                      </h2>
                    </div>
                    <span
                      aria-hidden="true"
                      className="leader hidden sm:block mx-3"
                    />
                    <span className="font-mono text-[12px] text-[var(--fg-faint)] shrink-0">
                      {project.domain}
                    </span>
                  </div>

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
                </div>
              </HoverPreview>
            </article>
          </StaggerItem>
        ))}
      </StaggerList>
    </main>
  );
}
