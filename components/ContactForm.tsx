"use client";

import { Check } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export default function ContactForm() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeSuccess = useCallback(() => {
    setShowSuccess(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!showSuccess) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSuccess();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showSuccess, closeSuccess]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://submit-form.com/SVjeVNLrT", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      if (!response.ok) {
        setErrorMessage(
          "Could not send your message right now. Please try again or email ahirde@iu.edu directly.",
        );
        return;
      }

      setShowSuccess(true);
      form.reset();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setShowSuccess(false);
        timerRef.current = null;
      }, 5000);
    } catch {
      setErrorMessage(
        "Network error while sending your message. Please check your connection or email ahirde@iu.edu directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full bg-[var(--bg-elevated)] px-3 py-2 text-[14px] text-[var(--fg)] placeholder:text-[var(--fg-faint)] border border-[var(--border-strong)] rounded-md focus:outline-none focus:border-[var(--fg)] transition-colors duration-150";

  return (
    <>
      <div
        className="rounded-lg bg-[var(--bg-elevated)] p-5 sm:p-6"
        style={{ boxShadow: "var(--shadow-hairline)" }}
      >
        {errorMessage && (
          <div
            role="alert"
            className="mb-5 rounded-md border px-3.5 py-2.5 text-[13.5px] leading-relaxed"
            style={{
              backgroundColor: "var(--error-bg)",
              borderColor: "var(--error-border)",
              color: "var(--error-fg)",
            }}
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="name"
                className="block font-mono text-[11.5px] text-[var(--fg-muted)] mb-1.5"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Jane Doe"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block font-mono text-[11.5px] text-[var(--fg-muted)] mb-1.5"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                placeholder="jane@example.com"
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block font-mono text-[11.5px] text-[var(--fg-muted)] mb-1.5"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="How can I help you?"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block font-mono text-[11.5px] text-[var(--fg-muted)] mb-1.5"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Your message here..."
              required
              rows={5}
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-md bg-[var(--fg)] text-[var(--bg)] px-4 py-2 text-[13.5px] font-medium hover:opacity-85 active:scale-[0.98] transition-all duration-150 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
          </div>
        </form>
      </div>

      {showSuccess && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-success-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close confirmation dialog"
            onClick={closeSuccess}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px] animate-in fade-in duration-200 cursor-default"
          />
          <div
            className="relative z-10 bg-[var(--bg-elevated)] rounded-xl p-7 max-w-sm w-full animate-in slide-in-from-bottom-3 fade-in duration-200"
            style={{ boxShadow: "var(--shadow-dialog)" }}
          >
            <div className="size-10 bg-[var(--bg-subtle)] rounded-full flex items-center justify-center mx-auto mb-4">
              <Check
                className="size-4 text-[var(--fg)]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>

            <h3
              id="contact-success-title"
              className="text-[16px] font-medium text-[var(--fg)] text-center mb-1.5"
            >
              Message sent
            </h3>
            <p className="text-[var(--fg-muted)] text-center mb-6 text-[13.5px] leading-relaxed">
              Thanks for reaching out. I&apos;ll get back to you as soon as I
              can.
            </p>

            <button
              type="button"
              onClick={closeSuccess}
              className="w-full bg-[var(--fg)] text-[var(--bg)] py-2 rounded-md font-medium text-[13.5px] hover:opacity-85 active:scale-[0.99] transition-all duration-150 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
