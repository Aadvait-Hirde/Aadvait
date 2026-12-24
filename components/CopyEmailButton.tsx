"use client";

import { Check, Copy } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export default function CopyEmailButton({
  email,
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast(`Copied ${email}`);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 1800);
    } catch {
      toast("Could not copy email to clipboard");
    }
  }, [email]);

  return (
    <span className={`inline-flex items-baseline gap-0.5 ${className}`}>
      <a href={`mailto:${email}`} className="editorial-link break-all">
        {email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${email}`}
        title={`Copy ${email}`}
        className="inline-flex size-4 shrink-0 translate-y-[1.5px] items-center justify-center rounded text-[var(--fg-faint)] hover:text-[var(--fg)] hover:bg-[var(--bg-subtle)] transition-colors duration-150 active:scale-95 cursor-pointer"
      >
        {copied ? (
          <Check
            className="size-[11px] text-[var(--fg)]"
            strokeWidth={2}
            aria-hidden="true"
          />
        ) : (
          <Copy className="size-[11px]" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
    </span>
  );
}
