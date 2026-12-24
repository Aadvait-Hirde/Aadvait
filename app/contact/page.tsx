import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import CopyEmailButton from "@/components/CopyEmailButton";
import ExternalLink from "@/components/ExternalLink";
import { Reveal } from "@/components/MotionPrimitives";
import { siteProfile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Aadvait Hirde via email (aadvait.cr@gmail.com, ahirde@iu.edu), Calendly, LinkedIn, GitHub, or X (@aadvait).",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main
      id="main-content"
      className="max-w-[640px] mx-auto px-6 pt-10 sm:pt-14 pb-4"
    >
      <Reveal immediate>
        <header className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-[12.5px] text-[var(--fg-faint)] hover:text-[var(--fg)] transition-colors duration-150 mb-5"
          >
            <ArrowLeft
              className="size-3"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Index</span>
          </Link>

          <h1 className="text-[17px] font-medium tracking-[-0.02em] text-[var(--fg)]">
            Get in touch
          </h1>
          <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[var(--fg-muted)] max-w-[56ch]">
            Feel free to reach out to me for collaboration, opportunities, or
            just to say hello. I&apos;m always open to discussing new projects
            and ideas.
          </p>
        </header>
      </Reveal>

      {/* Hairline key-value contact table */}
      <Reveal immediate delay={0.07}>
        <section
          aria-label="Direct contact information"
          className="divide-y divide-[var(--border)] border-y border-[var(--border)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1 sm:gap-4 py-3.5 items-baseline">
            <span className="font-mono text-[12px] text-[var(--fg-faint)]">
              Email
            </span>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-1 text-[14px]">
              <CopyEmailButton email={siteProfile.emails[0].address} />
              <CopyEmailButton email={siteProfile.emails[1].address} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1 sm:gap-4 py-3.5 items-baseline">
            <span className="font-mono text-[12px] text-[var(--fg-faint)]">
              Phone
            </span>
            <div className="text-[14px]">
              <a
                href={siteProfile.phoneHref}
                className="editorial-link tabular-nums"
              >
                {siteProfile.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1 sm:gap-4 py-3.5 items-baseline">
            <span className="font-mono text-[12px] text-[var(--fg-faint)]">
              Calendar
            </span>
            <div className="text-[14px]">
              <ExternalLink href={siteProfile.calendly}>
                Book a time on my Calendly
              </ExternalLink>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1 sm:gap-4 py-3.5 items-baseline">
            <span className="font-mono text-[12px] text-[var(--fg-faint)]">
              Elsewhere
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px]">
              {siteProfile.socials.map((item) => (
                <ExternalLink key={item.label} href={item.url}>
                  {item.label === "X" ? "X (@aadvait)" : item.label}
                </ExternalLink>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Direct Message Form */}
      <Reveal delay={0.12}>
        <section className="mt-12">
          <h2 className="text-[13px] font-normal text-[var(--fg-muted)] mb-4">
            Send a message
          </h2>
          <ContactForm />
        </section>
      </Reveal>
    </main>
  );
}
