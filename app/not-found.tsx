import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="max-w-[640px] mx-auto px-6 pt-16 sm:pt-24 pb-4"
    >
      <Reveal immediate>
        <p className="font-mono text-[12px] text-[var(--fg-faint)] mb-2 tabular-nums">
          404
        </p>
        <h1 className="text-[17px] font-medium tracking-[-0.02em] text-[var(--fg)] mb-2">
          Page not found
        </h1>
        <p className="text-[14.5px] text-[var(--fg-muted)] leading-[1.65] mb-6">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13.5px] editorial-link"
        >
          <ArrowLeft
            className="size-3.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>Back to index</span>
        </Link>
      </Reveal>
    </main>
  );
}
