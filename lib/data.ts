export type BrandIconId =
  | "cloudshield"
  | "antryb"
  | "oracle"
  | "ibm"
  | "nsf"
  | "iu"
  | "ieee"
  | "origin"
  | "ktp"
  | "lca"
  | "verbind"
  | "locus"
  | "thirdlayer"
  | "nodebase"
  | "writing"
  | "press";

export interface PreviewMeta {
  image: string;
  href?: string;
}

export interface ExperienceEntry {
  slug: string;
  company: string;
  position: string;
  shortPosition: string;
  startDate: string;
  endDate?: string;
  shortDate: string;
  location: string;
  brandIcon: BrandIconId;
  preview?: PreviewMeta;
  description: string[];
}

export interface CurrentRole {
  company: string;
  position: string;
  brandIcon: BrandIconId;
  href?: string;
  preview?: PreviewMeta;
  description: string;
}

export interface RecognitionItem {
  title: string;
  detail: string;
  brandIcon: BrandIconId;
  href?: string;
  preview?: PreviewMeta;
}

export interface LinkItem {
  label: string;
  url: string;
}

export interface ResearchProject {
  slug: string;
  title: string;
  shortTitle: string;
  venue: string;
  year: string;
  duration: string;
  brandIcon: BrandIconId;
  preview?: PreviewMeta;
  description: string;
  links: LinkItem[];
}

export interface DisclosureItem {
  title: string;
  meta: string;
  tag: string;
  brandIcon: BrandIconId;
  preview?: PreviewMeta;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  domain: string;
  brandIcon: BrandIconId;
  preview?: PreviewMeta;
  description: string;
  links: LinkItem[];
}

export const siteProfile = {
  name: "Aadvait Hirde",
  url: "https://aadvait.com",
  location: "Bloomington, IN",
  origin: "Dubai",
  emails: [
    { address: "aadvait.cr@gmail.com", label: "Personal" },
    { address: "ahirde@iu.edu", label: "Academic" },
  ],
  phone: "+1 (812) 947-8569",
  phoneHref: "tel:+18129478569",
  calendly: "https://calendly.com/aadvait-hirde",
  resumePath: "/documents/Aadvait-Hirde-Resume.pdf",
  socials: [
    { label: "LinkedIn", url: "https://linkedin.com/in/aadvait-hirde" },
    { label: "GitHub", url: "https://github.com/Aadvait-Hirde" },
    { label: "X", url: "https://x.com/aadvait" },
  ],
  academicProfiles: [
    "https://scholar.google.com/citations?user=K7Z50hIAAAAJ",
    "https://www.researchgate.net/profile/Aadvait-Hirde",
    "https://huggingface.co/aadvait-hirde",
  ],
} as const;

export const workExperiences: ExperienceEntry[] = [
  {
    slug: "cloudshield",
    company: "CloudShield",
    position: "Co-Founder",
    shortPosition: "Co-Founder",
    startDate: "May 2026",
    endDate: "Present",
    shortDate: "2026 – Present",
    location: "Bloomington, IN",
    brandIcon: "cloudshield",
    preview: {
      href: "https://cloudshield.vercel.app",
      image: "/images/previews/cloudshield.jpg",
    },
    description: [
      "Co-founded and built an AI-enabled cloud infrastructure security platform executing eight SAST and dependency engines in parallel, deduplicating 2,300+ raw findings via per-language heuristic filters and CVSS/CWE normalization.",
      "Integrated the CISA KEV catalog and automated package remediation, cross-referencing live CVE advisories and generating single-command upgrade paths for outdated dependencies.",
      "Architected a human-in-the-loop LLM remediation engine (Qwen / Gemma) that auto-generates localized vulnerability diffs alongside confidence-scored triage and actionable remediation guidance.",
      "Implemented a just-in-time credential workflow that keeps SSH keys, passphrases, and source code in memory only for the duration of each scan, without persisting sensitive data.",
      "Developed integration surfaces for cloud platforms through a drop-in React component, hosted iframe, and WebSocket live-stream and REST API for embedded scanning and headless CI/CD workflows.",
    ],
  },
  {
    slug: "antryb",
    company: "Antryb",
    position: "Founder & CEO",
    shortPosition: "Founder & CEO",
    startDate: "Feb 2025",
    endDate: "Dec 2025",
    shortDate: "2025",
    location: "Bloomington, IN",
    brandIcon: "antryb",
    description: [
      "Built a voice-first context engineering tool that extracted screen context, asked targeted questions, and generated prompts or outputs for any AI without leaving the current app.",
      "Developed the core product using Swift for macOS, implementing local speech-to-text processing, screen capture analysis, and system-wide keyboard shortcuts for instant activation.",
      "Designed and shipped a marketing site with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion, featuring interactive product demos and animated UI components.",
      "Secured backing from executives at KPMG, Pfizer, and NCR during the pre-launch phase and built a private beta waitlist.",
    ],
  },
  {
    slug: "oracle",
    company: "Oracle",
    position:
      "Software Development Intern - Oracle Cloud Infrastructure (OCI) Team",
    shortPosition: "SWE Intern, OCI",
    startDate: "May 2024",
    endDate: "Aug 2024",
    shortDate: "2024",
    location: "Dubai, UAE",
    brandIcon: "oracle",
    description: [
      "Built cloud management portal features with Next.js, TypeScript, Oracle APEX, and OCI tooling, implementing real-time monitoring dashboards for clients like Emirates NBD and Etisalat.",
      "Enhanced microservices reliability by implementing RabbitMQ message queuing, supporting 99.9% uptime SLA for Oracle Cloud's UAE deployment.",
      "Integrated OAuth 2.0 with Oracle IDCS APIs and NextAuth.js v4.22, implementing RBAC for multi-tenant applications serving Dubai government entities.",
      "Developed Stripe payment gateway integrations for Oracle NetSuite clients with webhooks and fraud detection, ensuring compliance for e-commerce implementations.",
      "Automated infrastructure provisioning using Terraform and OCI CLI for dev/staging environments, accelerating the team's infrastructure-as-code migration.",
    ],
  },
  {
    slug: "ibm",
    company: "IBM",
    position: "Data & AI Intern - Watson & Cloud Pak Team",
    shortPosition: "Data & AI Intern",
    startDate: "May 2023",
    endDate: "Aug 2023",
    shortDate: "2023",
    location: "Dubai, UAE",
    brandIcon: "ibm",
    description: [
      "Enhanced recommendation engine using PyTorch and collaborative filtering for an IBM Watson pilot with MAF (Carrefour), processing 80K+ loyalty user transactions.",
      "Built ETL and preprocessing pipelines with Apache Spark, Pandas, and Python to process 3TB+ retail datasets, reducing preprocessing time by 30% through feature extraction and optimization.",
      "Conducted model evaluation using scikit-learn metrics (precision, recall, ROC-AUC), contributing to a 12% accuracy improvement over the baseline rule-based system.",
      "Fine-tuned transformer-based NLP models for Arabic-English sentiment and ticket classification for Carrefour and telecom customer workflows, achieving 93% production classification accuracy.",
      "Deployed ML models via Flask REST APIs on IBM Cloud Foundry with Redis caching, creating documentation for internal teams to integrate inference endpoints.",
    ],
  },
];

export const experienceRoles: ExperienceEntry[] = [
  {
    slug: "origin-lab",
    company: "Origin Lab Research",
    position: "Program Director",
    shortPosition: "Program Director",
    startDate: "2026",
    shortDate: "2026",
    location: "Remote / Bloomington, IN",
    brandIcon: "origin",
    description: [
      "Directed research-training programming for students entering AI/ML research.",
      "Led curriculum covering research methodology, experimental design, project scoping, peer review, and conference publishing.",
    ],
  },
  {
    slug: "ktp",
    company: "Kappa Theta Pi — Alpha Eta",
    position: "Founder & President",
    shortPosition: "Founder & President",
    startDate: "Jan 2025",
    endDate: "Dec 2025",
    shortDate: "2025",
    location: "Bloomington, IN",
    brandIcon: "ktp",
    preview: {
      href: "https://ktpiu.com",
      image: "/images/previews/ktpiu.jpg",
    },
    description: [
      "Founded and scaled Indiana University's chapter of Kappa Theta Pi, growing to 75+ active members across technical and business disciplines while managing a 15-member executive board and an $18K budget.",
      "Built an integrated recruitment system using Airtable, n8n, and Zapier automations, processing 200+ applicants per semester and centralizing evaluation, attendance, and decision workflows.",
      "Oversaw executive operations from governance, university recognition, and bylaws to brand design, mentorship systems, technical programming, and long-term strategic planning.",
      "Coordinated speaker sessions, workshops, and partnerships with Accenture, Humana, n8n, Woz (YC W25), and Mark Cuban.",
      "Organized cross-campus case competitions, startup panels, and technical workshops with Luddy and Kelley organizations, positioning KTP as a central tech-leadership hub on campus.",
    ],
  },
  {
    slug: "lca",
    company: "Luddy Consulting Association",
    position: "Project Manager: Solutions Engineering Team",
    shortPosition: "Project Manager",
    startDate: "Feb 2025",
    endDate: "Sep 2025",
    shortDate: "2025",
    location: "Bloomington, IN",
    brandIcon: "lca",
    preview: {
      href: "https://beinvolved.indiana.edu/organization/luddyconsultingassociation",
      image: "/images/previews/lca-iu.jpg",
    },
    description: [
      "Managed a 10-member technical team through the planning and development of a custom, local LLaMA chatbot and client-facing support platform.",
      "Designed and prototyped the frontend experience using Framer, focusing on clean UI and intuitive interaction flows.",
      "Collaborated with developers to integrate the platform with Zoho CRM via API, enabling lead tracking and user data management.",
      "Coordinated task delegation, timelines, and weekly standups to ensure consistent progress across frontend, backend, and automation subteams.",
      "Worked closely with the client (TrueLeap) to align on feature requirements and deliver iterative updates throughout the development cycle.",
    ],
  },
];

export const currentRoles: CurrentRole[] = [
  {
    company: "CloudShield",
    position: "Co-Founder",
    brandIcon: "cloudshield",
    href: "https://cloudshield.vercel.app",
    preview: {
      href: "https://cloudshield.vercel.app",
      image: "/images/previews/cloudshield.jpg",
    },
    description:
      "Building an AI-enabled cloud infrastructure security platform that executes eight SAST and dependency scanners in parallel, normalizes findings with CISA KEV context, and pairs heuristic triage with a human-in-the-loop LLM remediation engine without persisting credentials or source code.",
  },
  {
    company: "NSF CICI Project",
    position: "Lead Researcher",
    brandIcon: "nsf",
    href: "https://news.iu.edu/live/news/53166-as-ai-transforms-science-and-research-iu",
    preview: {
      href: "https://news.iu.edu/live/news/53166-as-ai-transforms-science-and-research-iu",
      image: "/images/previews/iu-ai-grant.jpg",
    },
    description:
      "Evaluating autonomous agent cyber-physical risk across critical infrastructure including SCADA, ICS, power grids, and municipal water systems. Building synthetic OT/IT evaluation environments and dynamic process simulations to measure multi-step exploit paths and unsafe physical state transitions.",
  },
  {
    company: "Data Science & AI Lab (DSAIL)",
    position: "Research Assistant · Kelley School of Business",
    brandIcon: "iu",
    href: "https://dsail.kelley.iu.edu/",
    preview: {
      href: "https://dsail.kelley.iu.edu/",
      image: "/images/previews/dsail.jpg",
    },
    description:
      "Leading security-analysis infrastructure under the $1.5M NSF Safe-OSE grant, scaling automated vulnerability scanning across Jetstream2 VM images and research software environments while researching LLM code security and multi-vulnerability chains.",
  },
];

export const recognitions: RecognitionItem[] = [
  {
    title: "Provost's Award for Undergraduate Research and Creative Activity",
    detail:
      "Indiana University's university-wide undergraduate research recognition (1 in 38,000+).",
    brandIcon: "iu",
    href: "https://provost.indiana.edu/",
    preview: {
      href: "https://provost.indiana.edu/",
      image: "/images/previews/provost-iu.jpg",
    },
  },
  {
    title: "Scholarships & Academic Honors",
    detail:
      "Global Engagement Scholar ($40,000), Hutton Honors Scholar ($12,000), Dean's List (3×), and Luddy Direct Admit.",
    brandIcon: "iu",
    href: "https://hutton.indiana.edu/",
    preview: {
      href: "https://hutton.indiana.edu/",
      image: "/images/previews/iu-honors.jpg",
    },
  },
  {
    title: "Press & Features",
    detail:
      "Featured by the Kelley School of Business for NSF Safe-OSE vulnerability management work, and in Khaleej Times and Edarabia for DPS Dubai / KHDA student technology work.",
    brandIcon: "press",
    href: "https://www.edarabia.com/dubai-khda-school-inspections-go-high-tech-thanks-apps-built-students/",
    preview: {
      href: "https://www.edarabia.com/dubai-khda-school-inspections-go-high-tech-thanks-apps-built-students/",
      image: "/images/previews/edarabia.jpg",
    },
  },
];

export const researchProjects: ResearchProject[] = [
  {
    slug: "nsf-cici",
    title: "NSF CICI Project",
    shortTitle: "Autonomous Agent Cyber-Physical Risk (NSF CICI)",
    venue: "NSF CICI",
    year: "2026",
    duration: "Sep 2026 - Present",
    brandIcon: "nsf",
    preview: {
      href: "https://news.iu.edu/live/news/53166-as-ai-transforms-science-and-research-iu",
      image: "/images/previews/iu-ai-grant.jpg",
    },
    description:
      "Lead Researcher on an NSF CICI-supported project evaluating autonomous agent cyber-physical risk across critical infrastructure including SCADA, ICS, power grids, and municipal water systems. Engineered an empirical evaluation harness with dynamic process simulations and synthetic OT/IT environments to measure multi-step exploit paths, unsafe physical state transitions, and failure transferability across Siemens, ABB, and Schneider supply chains.",
    links: [],
  },
  {
    slug: "compositional-blind-spot",
    title:
      "The Compositional Blind Spot: Causal Analysis and Capability-Based Discovery of Multi-Vulnerability Chains",
    shortTitle: "The Compositional Blind Spot (Hybrid-Lift)",
    venue: "Preprint",
    year: "2026",
    duration: "Dec 2026",
    brandIcon: "iu",
    description:
      "Paired 1,826 CISA KEV entries with 15,202 PyPI and npm advisories alongside an 18-family, 92-variant executable benchmark to quantify how moderate flaws compose into critical breaches. Introduced Hybrid-Lift, a neuro-symbolic Z3 capability-lifting pipeline achieving 100% recall on Non-KEV chains and 90.9% pooled recall across 19 open-source codebases (1.34M LOC) with zero isolated-control false positives.",
    links: [],
  },
  {
    slug: "nsf-safe-ose",
    title: "NSF-SAFE OSE Project",
    shortTitle: "Jetstream2 & Research VM Security (NSF Safe-OSE)",
    venue: "NSF Safe-OSE",
    year: "2025",
    duration: "Aug 2025 - Present",
    brandIcon: "nsf",
    preview: {
      href: "https://news.iu.edu/live/news/47843-iu-cybersecurity-experts-protect-health-records",
      image: "/images/previews/iu-safe-ose.jpg",
    },
    description:
      "Led security-analysis infrastructure development under the $1.5M NSF Safe-OSE grant, building an automated Trivy vulnerability scanning pipeline across 118+ public Jetstream2 VM images with centralized cross-image analysis. Extended coverage using Semgrep, Bandit, and ecosystem APIs to detect non-CVE dependency and configuration risks, validated through pilot testing with Kelley IT.",
    links: [],
  },
  {
    slug: "llmvulnbench",
    title:
      "Assessing the Vulnerabilities in Large Language Model (LLM)-generated Code: A Benchmarking Study",
    shortTitle: "LLMVulnBench: Vulnerabilities in LLM-Generated Code",
    venue: "IEEE SAGAI '26",
    year: "2026",
    duration: "Aug 2025 - Apr 2026",
    brandIcon: "ieee",
    preview: {
      href: "https://huggingface.co/datasets/aadvait-hirde/LLMVulnBench",
      image: "/images/research/Paper-2.png",
    },
    description:
      "Published at IEEE SAGAI '26 (47th IEEE S&P Workshop), this study introduces LLMVulnBench and evaluates 2,400 agentic code-generation scenarios across four languages, application domains, and prompt strategies. Static analysis identified 1,115 deduplicated findings across 32 CWE categories, while structured prompts reduced vulnerability prevalence by 61% compared with naive prompts.",
    links: [
      {
        label: "Paper",
        url: "https://www.researchgate.net/publication/404311373_Assessing_the_Vulnerabilities_in_Large_Language_Model_LLM-generated_Code_A_Benchmarking_Study",
      },
      {
        label: "Dataset",
        url: "https://huggingface.co/datasets/aadvait-hirde/LLMVulnBench",
      },
    ],
  },
  {
    slug: "crypto-stance-detection",
    title:
      "Using Transformers and DL with Stance Detection to Forecast Crypto Price Movement",
    shortTitle: "Transformers & Stance Detection for Crypto Forecasting",
    venue: "IEEE",
    year: "2022",
    duration: "May 2022 - Dec 2022",
    brandIcon: "ieee",
    preview: {
      href: "https://ieeexplore.ieee.org/document/9953018",
      image: "/images/research/Paper-1.png",
    },
    description:
      "Developed a stance-detection-based forecasting system that predicted Bitcoin price movements by combining transformer-based NLP and deep learning time-series models. Achieved 80% stance-detection accuracy and a mean absolute error of $1,144 on price prediction.",
    links: [
      { label: "IEEE", url: "https://ieeexplore.ieee.org/document/9953018" },
      { label: "PDF", url: "/documents/Paper-1.pdf" },
    ],
  },
];

export const disclosuresAndWriting: DisclosureItem[] = [
  {
    title:
      "Confidence-Scored Triage System for Reducing False Positives in Aggregated Software Security Scanning",
    meta: "Technology disclosure filed with the Indiana University Innovation and Commercialization Office.",
    tag: "IU ICO Filing",
    brandIcon: "iu",
    preview: {
      image: "/images/previews/dsail-deck.png",
    },
  },
  {
    title:
      "How Misconfigured Admin System Prompts Can Invert Every Single LLM Safety Layer",
    meta: "Publication · Aadvait Hirde.",
    tag: "Writing",
    brandIcon: "writing",
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "verbind",
    title: "Verbind - Universal Spatial Client for NLIP Agents",
    shortTitle: "Verbind",
    tagline:
      "Open-source spatial client and consent-gated runtime for ECMA-430 NLIP agents.",
    domain: "verbnd.com",
    brandIcon: "verbind",
    preview: {
      href: "https://verbnd.com",
      image: "/images/previews/verbind.jpg",
    },
    description:
      "Built as a hackathon submission, Verbind is an open-source spatial client and consent-gated runtime connecting ECMA-430 NLIP agents over HTTPS, WebSocket, and AMQP. Built with Next.js and React Flow, featuring SHA-256 field-level transfer consent, a Wire Inspector, and Endpoint Studio.",
    links: [
      { label: "GitHub", url: "https://github.com/Aadvait-Hirde/verbind" },
      { label: "Live Site", url: "https://verbnd.com" },
    ],
  },
  {
    slug: "locus",
    title: "The Locus Project",
    shortTitle: "The Locus Project",
    tagline:
      "Sub-meter AR indoor campus navigation mapping 200+ classrooms in Unity.",
    domain: "github.com",
    brandIcon: "locus",
    preview: {
      href: "https://github.com/Aadvait-Hirde/Locus",
      image: "/images/projects/locus-project.png",
    },
    description:
      "Built in Unity using C#, AR Foundation, and ARKit/ARCore for real-time indoor navigation with <1m accuracy to support DPS Dubai campus navigation during KHDA inspections. Designed a 3D campus model with QR-based tracking mapping 200+ classrooms across iOS and Android.",
    links: [{ label: "GitHub", url: "https://github.com/Aadvait-Hirde/Locus" }],
  },
  {
    slug: "ktp-indiana",
    title: "KTP Indiana Website & Member Portal",
    shortTitle: "KTP Indiana Portal",
    tagline: "Production chapter platform with 5-tier Clerk + Supabase RBAC.",
    domain: "ktpiu.com",
    brandIcon: "ktp",
    preview: {
      href: "https://ktpiu.com/",
      image: "/images/projects/ktp-indiana.png",
    },
    description:
      "Replaced the Framer prototype with a scalable production website using Next.js 15, TypeScript, and Tailwind CSS. Built a full Clerk + Supabase role-based access control system with 5 hierarchical user types.",
    links: [
      { label: "GitHub", url: "https://github.com/Aadvait-Hirde/KTP-Indiana" },
      { label: "Live Site", url: "https://ktpiu.com/" },
    ],
  },
  {
    slug: "thirdlayer",
    title: "ThirdLayer - Semantic Google Drive Search",
    shortTitle: "ThirdLayer",
    tagline:
      "Real-time semantic search across 1,000+ Google Drive files with local embeddings.",
    domain: "github.com",
    brandIcon: "thirdlayer",
    preview: {
      href: "https://github.com/Aadvait-Hirde/thirdlayer",
      image: "/images/projects/thirdlayer.png",
    },
    description:
      "Built a full-stack Next.js application with Google Drive OAuth integration and real-time file indexing across 1000+ files. Implemented semantic search using Transformers.js and Xenova embeddings.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Aadvait-Hirde/thirdlayer",
      },
    ],
  },
  {
    slug: "nodebase",
    title: "Nodebase",
    shortTitle: "Nodebase",
    tagline:
      "Visual React Flow workflow builder with live data previews and AI triggers.",
    domain: "github.com",
    brandIcon: "nodebase",
    preview: {
      href: "https://github.com/Aadvait-Hirde/nodebase",
      image: "/images/projects/nodebase.png",
    },
    description:
      "Built an interactive visual workflow builder using React Flow, featuring drag-and-drop nodes, zooming, keyboard shortcuts, and live data previews. Integrated multiple trigger nodes and AI providers.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Aadvait-Hirde/nodebase",
      },
    ],
  },
];
