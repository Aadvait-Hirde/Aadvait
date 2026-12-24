import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
}

export default function ExternalLink({
  href,
  children,
  className = "",
  showArrow = true,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/ext inline-flex items-baseline gap-0.5 editorial-link ${className}`}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="size-[12px] shrink-0 self-center text-[var(--fg-faint)] group-hover/ext:text-[var(--fg)] group-hover/ext:translate-x-[1px] group-hover/ext:-translate-y-[1px] transition-all duration-150"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </a>
  );
}
