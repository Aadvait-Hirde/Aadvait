import type { BrandIconId } from "@/lib/data";

interface BrandIconProps {
  id: BrandIconId;
  size?: "sm" | "md";
}

const IMAGE_ICONS: Partial<
  Record<BrandIconId, { src: string; padded?: boolean; bg?: string }>
> = {
  cloudshield: {
    src: "/logos/cloudshield.png",
    padded: true,
    bg: "#ffffff",
  },
  oracle: { src: "/logos/oracle.png", bg: "#f80000" },
  ibm: { src: "/logos/ibm.png", bg: "#1f70c1" },
  nsf: { src: "/logos/nsf.png", padded: true, bg: "#ffffff" },
  ieee: { src: "/logos/ieee.svg", padded: true, bg: "#ffffff" },
  ktp: { src: "/images/work/ktp-logo.png", bg: "#0a2540" },
  lca: { src: "/images/work/lca-logo.jpg", padded: true, bg: "#ffffff" },
  verbind: { src: "/logos/verbind.ico", padded: true, bg: "#ffffff" },
};

export default function BrandIcon({ id, size = "sm" }: BrandIconProps) {
  const boxClass =
    size === "md" ? "size-[22px] rounded-[6px]" : "size-[18px] rounded-[5px]";

  const imgEntry = IMAGE_ICONS[id];
  if (imgEntry) {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 overflow-hidden inline-flex items-center justify-center ring-1 ring-black/10 dark:ring-white/14 select-none`}
        style={{ backgroundColor: imgEntry.bg }}
      >
        {/* biome-ignore lint/performance/noImgElement: Tiny 18-22px official venue & brand marks */}
        <img
          src={imgEntry.src}
          alt=""
          loading="eager"
          className={
            imgEntry.padded
              ? "size-full object-contain p-[1.5px]"
              : "size-full object-cover"
          }
        />
      </span>
    );
  }

  if (id === "iu") {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 inline-flex items-center justify-center bg-[#990000] text-white ring-1 ring-black/10 dark:ring-white/15 select-none`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[12px]"
          fill="currentColor"
        >
          <path d="M9.5 3h5v2.2h-1.3v10.2h2.3V8.2h-1.2V6h4.7v2.2h-1.2v8.2c0 1.4-1.1 2.4-2.5 2.4h-2.1v1.4h1.3V22h-5v-1.8h1.3v-1.4H8.7c-1.4 0-2.5-1-2.5-2.4V8.2H5V6h4.7v2.2H8.5v7.2h2.3V5.2H9.5V3z" />
        </svg>
      </span>
    );
  }

  if (id === "antryb") {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 inline-flex items-center justify-center bg-[#18181b] text-white dark:bg-[#27272a] ring-1 ring-black/10 dark:ring-white/15 select-none`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[12px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M5 10v4M9 7v10M13 5v14M17 8v8M20 11v2" />
        </svg>
      </span>
    );
  }

  if (id === "origin") {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 inline-flex items-center justify-center bg-[#18181b] text-[#e4e4e7] dark:bg-[#27272a] ring-1 ring-black/10 dark:ring-white/15 select-none`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[12px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="7" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      </span>
    );
  }

  if (id === "locus") {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 inline-flex items-center justify-center bg-[#5b21b6] text-white ring-1 ring-black/10 dark:ring-white/15 select-none`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[12px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      </span>
    );
  }

  if (id === "thirdlayer") {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 inline-flex items-center justify-center bg-[#4f46e5] text-white ring-1 ring-black/10 dark:ring-white/15 select-none`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[12px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path d="M12 4l9 4.5-9 4.5-9-4.5L12 4z" />
          <path d="M3 13l9 4.5 9-4.5" />
          <path d="M3 17.5L12 22l9-4.5" />
        </svg>
      </span>
    );
  }

  if (id === "nodebase") {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 inline-flex items-center justify-center bg-[#0f766e] text-white ring-1 ring-black/10 dark:ring-white/15 select-none`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[12px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="4" width="6" height="6" rx="1.5" />
          <rect x="15" y="14" width="6" height="6" rx="1.5" />
          <path d="M9 7h3a2 2 0 012 2v6a2 2 0 002 2h-1" />
        </svg>
      </span>
    );
  }

  if (id === "press") {
    return (
      <span
        aria-hidden="true"
        className={`${boxClass} shrink-0 inline-flex items-center justify-center bg-[#b91c1c] text-white ring-1 ring-black/10 dark:ring-white/15 select-none`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[12px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 5h12v14H4zM16 9h4v8a2 2 0 01-2 2h-2M8 9h4M8 13h4" />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${boxClass} shrink-0 inline-flex items-center justify-center bg-[var(--bg-subtle)] text-[var(--fg)] ring-1 ring-[var(--border-strong)] select-none`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[11px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 7h14M5 12h14M5 17h9" />
      </svg>
    </span>
  );
}
