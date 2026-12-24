import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/MotionPrimitives";
import Navigation from "@/components/Navigation";
import ThemeProvider from "@/components/ThemeProvider";
import { recognitions, siteProfile } from "@/lib/data";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteProfile.url),
  title: {
    default:
      "Aadvait Hirde — Software Engineer, Co-Founder & AI Security Researcher",
    template: "%s — Aadvait Hirde",
  },
  description:
    "Aadvait Hirde is a software engineer, Co-Founder of CloudShield, and AI & cybersecurity researcher at Indiana University Bloomington (DSAIL, Kelley School of Business). Published at IEEE SAGAI '26 (IEEE S&P Workshop) and NSF CICI / Safe-OSE researcher.",
  keywords: [
    "Aadvait Hirde",
    "CloudShield",
    "AI Security Researcher",
    "Cybersecurity Researcher",
    "LLM Code Security",
    "LLMVulnBench",
    "IEEE SAGAI 26",
    "NSF Safe-OSE",
    "NSF CICI",
    "Indiana University Bloomington",
    "Kelley School of Business DSAIL",
    "Software Engineer",
    "Oracle Cloud Infrastructure",
    "IBM Watson",
    "Verbind NLIP",
    "Kappa Theta Pi Indiana University",
  ],
  authors: [{ name: siteProfile.name, url: siteProfile.url }],
  creator: siteProfile.name,
  publisher: siteProfile.name,
  alternates: {
    canonical: "/",
    types: {
      "text/plain": "/llms.txt",
      "application/json": "/agent-card.json",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "Aadvait Hirde — Software Engineer, Co-Founder & AI Security Researcher",
    description:
      "Co-Founder of CloudShield and AI & cybersecurity researcher at Indiana University Bloomington (DSAIL). Researching LLM code security, multi-vulnerability chains, and autonomous agent cyber-physical risk.",
    url: siteProfile.url,
    siteName: "Aadvait Hirde",
    locale: "en_US",
    type: "profile",
    firstName: "Aadvait",
    lastName: "Hirde",
    username: "aadvait",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Aadvait Hirde — Software Engineer, Co-Founder & AI Security Researcher",
    description:
      "Co-Founder of CloudShield and AI & cybersecurity researcher at Indiana University Bloomington (DSAIL).",
    creator: "@aadvait",
  },
};

const structuredGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteProfile.url}/#website`,
      url: siteProfile.url,
      name: siteProfile.name,
      description:
        "Personal portfolio, research index, and engineering profile of Aadvait Hirde.",
      inLanguage: "en-US",
      publisher: { "@id": `${siteProfile.url}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteProfile.url}/#profilepage`,
      url: siteProfile.url,
      name: "Aadvait Hirde",
      isPartOf: { "@id": `${siteProfile.url}/#website` },
      mainEntity: { "@id": `${siteProfile.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteProfile.url}/#person`,
      name: siteProfile.name,
      alternateName: ["aadvait", "Aadvait-Hirde"],
      url: siteProfile.url,
      email: "mailto:aadvait.cr@gmail.com",
      telephone: siteProfile.phone,
      jobTitle: "Software Engineer, Co-Founder & AI Security Researcher",
      description:
        "Software engineer from Dubai studying at Indiana University Bloomington. Co-Founder of CloudShield, Lead Researcher on the NSF CICI critical infrastructure risk project, and Research Assistant at the Data Science & AI Lab (DSAIL), Kelley School of Business.",
      homeLocation: {
        "@type": "Place",
        name: "Bloomington, Indiana, USA",
      },
      worksFor: [
        {
          "@type": "Organization",
          name: "CloudShield",
          url: "https://cloudshield.vercel.app",
        },
        {
          "@type": "ResearchOrganization",
          name: "Data Science & AI Lab (DSAIL), Kelley School of Business, Indiana University",
          url: "https://dsail.kelley.iu.edu/",
        },
      ],
      affiliation: [
        {
          "@type": "CollegeOrUniversity",
          name: "Indiana University Bloomington",
          url: "https://bloomington.iu.edu/",
        },
        {
          "@type": "Organization",
          name: "Oracle Cloud Infrastructure (OCI)",
        },
        {
          "@type": "Organization",
          name: "IBM Watson & Cloud Pak",
        },
      ],
      knowsAbout: [
        "Cybersecurity",
        "AI Security",
        "LLM Code Security",
        "Cloud Infrastructure Security",
        "Static Application Security Testing (SAST)",
        "CISA KEV Vulnerability Management",
        "Multi-Vulnerability Chains",
        "Neuro-Symbolic Program Analysis",
        "Z3 Theorem Proving",
        "Autonomous Agent Cyber-Physical Risk",
        "SCADA and ICS Security",
        "Software Engineering",
        "Full-Stack Web Engineering",
        "Next.js",
        "TypeScript",
        "Python",
        "PyTorch",
        "Swift for macOS",
      ],
      award: recognitions.map((r) => `${r.title}: ${r.detail}`),
      sameAs: [
        ...siteProfile.socials.map((s) => s.url),
        ...siteProfile.academicProfiles,
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--bg)] text-[var(--fg)]">
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Static Schema.org JSON-LD graph for SEO and agentic discovery.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredGraph) }}
        />
        <ThemeProvider>
          <div className="relative z-10 min-h-dvh flex flex-col">
            <ScrollProgress />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[var(--fg)] focus:text-[var(--bg)] focus:px-3 focus:py-2 focus:rounded-md focus:text-sm focus:font-medium"
            >
              Skip to content
            </a>
            <Navigation />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
