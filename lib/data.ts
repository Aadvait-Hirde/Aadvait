export const workExperiences = [
  {
    company: "CloudShield",
    position: "Founder",
    startDate: "May 2026",
    endDate: "Present",
    location: "Bloomington, IN",
    description: [
      "Founded and built a cloud infrastructure security platform that scans running instances with a multi-scanner SAST, dependency, secret, and misconfiguration detection pipeline.",
      "Architected an always-on scanner worker that runs eight security tools in parallel, deduplicates findings by file, line, and CWE, and ranks results with per-language heuristic filters.",
      "Designed a findings dashboard that surfaces severity, confidence scores, CWE and CVSS context, CISA KEV flags, and actionable remediation guidance as scan results stream in.",
      "Implemented a just-in-time credential workflow that keeps SSH keys, passphrases, and source code in memory only for the duration of each scan, without persisting sensitive data.",
      "Developed integration surfaces for cloud platforms through a React component, hosted iframe, and REST API, enabling embedded scanning and headless CI/CD workflows.",
    ],
  },
  {
    company: "Antryb",
    position: "Founder & CEO",
    startDate: "Feb 2025",
    endDate: "Dec 2025",
    location: "Bloomington, IN",
    description: [
      "Built a voice-first context engineering tool that extracted screen context, asked targeted questions, and generated prompts or outputs for any AI without leaving the current app.",
      "Developed the core product using Swift for macOS, implementing local speech-to-text processing, screen capture analysis, and system-wide keyboard shortcuts for instant activation.",
      "Designed and shipped a marketing site with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion, featuring interactive product demos and animated UI components.",
      "Secured backing from executives at KPMG, Pfizer, and NCR during the pre-launch phase and built a private beta waitlist.",
    ],
  },
  {
    company: "Oracle",
    position:
      "Software Development Intern - Oracle Cloud Infrastructure (OCI) Team",
    startDate: "May 2024",
    endDate: "Aug 2024",
    location: "Dubai, UAE",
    description: [
      "Built cloud management portal with Next.js, TypeScript, and Oracle APEX, implementing real-time monitoring dashboards for clients like Emirates NBD and Etisalat.",
      "Enhanced microservices reliability by implementing RabbitMQ message queuing, supporting 99.9% uptime SLA for Oracle Cloud's UAE deployment.",
      "Integrated OAuth 2.0 with Oracle IDCS APIs and NextAuth.js v4.22, implementing RBAC for multi-tenant applications serving Dubai government entities.",
      "Developed Stripe payment gateway integrations for Oracle NetSuite clients with webhooks and fraud detection, ensuring compliance for e-commerce implementations.",
      "Automated infrastructure provisioning using Terraform and OCI CLI for dev/staging environments, accelerating the team's infrastructure-as-code migration.",
    ],
  },
  {
    company: "IBM",
    position: "Data & AI Intern - Watson & Cloud Pak Team",
    startDate: "May 2023",
    endDate: "Aug 2023",
    location: "Dubai, UAE",
    description: [
      "Enhanced recommendation engine using PyTorch and collaborative filtering for IBM Watson pilot with MAF (Carrefour), processing 80K+ loyalty user transactions.",
      "Built ETL pipelines with Apache Spark, Pandas to process 3TB+ retail datasets, reducing preprocessing time by 30% through data optimization and feature extraction.",
      "Conducted model evaluation using scikit-learn metrics (precision, recall, ROC-AUC), contributing to 12% accuracy improvement over baseline rule-based system.",
      "Fine-tuned BERT models with Transformers for Arabic-English sentiment analysis on telecom customer tickets, achieving 93% production classification accuracy.",
      "Deployed ML models via Flask REST APIs on IBM Cloud Foundry with Redis caching, creating documentation for internal teams to integrate inference endpoints.",
    ],
  },
];

export const experienceRoles = [
  {
    company: "Kappa Theta Pi — Alpha Eta",
    position: "Founder & President",
    startDate: "Feb 2025",
    endDate: "Dec 2025",
    location: "Bloomington, IN",
    description: [
      "Founded and scaled the Indiana University chapter of Kappa Theta Pi, the nation's premier professional technology fraternity, leading 14 executive board members and 73 active members across technical and business disciplines",
      "Built an integrated recruitment system using Airtable, n8n, and Zapier automations, processing 200+ applicants per semester and centralizing evaluation, attendance, and decision workflows",
      "Oversaw all executive operations from governance and bylaws to brand design, mentorship systems, and long-term strategic planning for future pledge classes. Includes internal operations such as rush, budgeting, marketing, sponsorships, curriculum etc",
      "Onboarded Humana Insurance as a Silver Corporate Partner, establishing recurring sponsorship and professional development opportunities for members",
      "Organized cross-campus case competitions, startup panels, and technical workshops with Luddy and Kelley organizations, positioning KTP as a central tech-leadership hub on campus",
    ],
  },
  {
    company: "Luddy Consulting Association",
    position: "Project Manager: Solutions Engineering Team",
    startDate: "Feb 2025",
    endDate: "Sep 2025",
    location: "Bloomington, IN",
    description: [
      "Managed a 10-member technical team through the planning and development of a custom, local LLaMA chatbot and client-facing support platform",
      "Designed and prototyped the frontend experience using Framer, focusing on clean UI and intuitive interaction flows",
      "Collaborated with developers to integrate the platform with Zoho CRM via API, enabling lead tracking and user data management",
      "Coordinated task delegation, timelines, and weekly standups to ensure consistent progress across frontend, backend, and automation subteams",
      "Worked closely with the client (TrueLeap) to align on feature requirements and deliver iterative updates throughout the development cycle",
    ],
  },
];

export const currentRoles = [
  {
    company: "CloudShield",
    position: "Founder",
    description:
      "Building a cloud infrastructure security platform that runs eight security scanners against live instances, filters false positives with per-language heuristics, and delivers ranked, actionable findings without persisting credentials or source code.",
  },
  {
    company: "NSF-SAFE OSE Project",
    position: "Research Engineer",
    description:
      "Architecting and deploying an automated vulnerability scanning pipeline for Jetstream2, NSF's national research cloud, scanning 118+ public VM images using Trivy for CVE detection. Built parallel infrastructure provisioning system with OpenStack APIs and deploying MySQL database for centralized vulnerability data analysis across research disciplines.",
  },
];

export const researchProjects = [
  {
    title: "NSF-SAFE OSE Project",
    duration: "Aug 2025 - Present",
    description:
      "Built an automated vulnerability scanning pipeline for Jetstream2, scanning 118+ public VM images with Trivy and storing results in a centralized database for cross-image analysis. Extended it to map vulnerabilities to running research workloads and detect non-CVE dependency risks using Semgrep and ecosystem APIs.",
    links: [],
  },
  {
    title:
      "Assessing the Vulnerabilities in Large Language Model (LLM)-generated Code: A Benchmarking Study",
    duration: "Aug 2025 - Apr 2026",
    description:
      "Published at IEEE SAGAI '26, this study introduces LLMVulnBench and evaluates 2,400 agentic code-generation scenarios across four languages, application domains, and prompt strategies. Static analysis identified 1,115 deduplicated findings across 32 CWE categories, while structured prompts reduced vulnerability prevalence by 61% compared with naive prompts.",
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
    title:
      "Using Transformers and DL with Stance Detection to Forecast Crypto Price Movement",
    duration: "May 2022 - Dec 2022",
    description:
      "Developed a stance-detection-based forecasting system that predicted Bitcoin price movements by combining transformer-based NLP and deep learning time-series models. Achieved 80% stance-detection accuracy and a mean absolute error of $1,144 on price prediction.",
    links: [
      { label: "IEEE", url: "https://ieeexplore.ieee.org/document/9953018" },
      { label: "PDF", url: "/documents/Paper-1.pdf" },
    ],
  },
];

export const projects = [
  {
    title: "Locus Project",
    description:
      "Built in Unity using C#, AR Foundation, and ARKit/ARCore for real-time indoor navigation with <1m accuracy. Designed a 3D campus model with QR-based tracking and mapped over 200+ classrooms.",
    links: [{ label: "GitHub", url: "https://github.com/Aadvait-Hirde/Locus" }],
  },
  {
    title: "KTP Indiana Website & Member Portal",
    description:
      "Replaced the Framer prototype with a scalable production website using Next.js 15, TypeScript, and Tailwind CSS. Built a full Clerk + Supabase role-based access control system with 5 hierarchical user types.",
    links: [
      { label: "GitHub", url: "https://github.com/Aadvait-Hirde/KTP-Indiana" },
      { label: "Live Site", url: "https://ktpiu.com/" },
    ],
  },
  {
    title: "ThirdLayer - Semantic Google Drive Search",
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
    title: "Nodebase",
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
