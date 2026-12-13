"use client";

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

  return (
    <>
      <div className="bg-white border border-gray-200 p-6 rounded-xl">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Send Me a Message
        </h2>

        {errorMessage && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 leading-relaxed"
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Jane Doe"
              required
              className="w-full px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/15 focus:border-gray-900 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="jane@example.com"
              required
              className="w-full px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/15 focus:border-gray-900 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              placeholder="How can I help you?"
              className="w-full px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/15 focus:border-gray-900 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-semibold text-gray-700 mb-1.5"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Your message here..."
              required
              rows={5}
              className="w-full px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900/15 focus:border-gray-900 transition-colors resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gray-900 text-white py-2.5 px-4 rounded-lg font-medium text-sm hover:bg-gray-800 active:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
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
            className="fixed inset-0 bg-black/45 animate-in fade-in duration-200 cursor-default"
          />
          <div className="relative z-10 bg-white rounded-xl shadow-2xl p-8 max-w-md w-full animate-in slide-in-from-bottom-4 duration-300">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                aria-hidden="true"
                className="w-6 h-6 text-gray-900"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h3
              id="contact-success-title"
              className="text-xl font-bold text-gray-900 text-center mb-2"
            >
              Message Sent
            </h3>
            <p className="text-gray-600 text-center mb-6 text-sm leading-relaxed">
              Thanks for reaching out. I&apos;ll get back to you as soon as I
              can.
            </p>

            <button
              type="button"
              onClick={closeSuccess}
              className="w-full bg-gray-900 text-white py-2.5 rounded-lg font-medium text-sm hover:bg-gray-800 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
