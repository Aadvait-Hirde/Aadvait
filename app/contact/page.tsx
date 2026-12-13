import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <main
        id="main-content"
        className="max-w-3xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10 pb-20"
      >
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 mb-10">
          Get In Touch
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {/* Left side - Contact Information */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Contact Information
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed text-sm">
              Feel free to reach out to me for collaboration, opportunities, or
              just to say hello. I&apos;m always open to discussing new projects
              and ideas.
            </p>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    Email
                  </p>
                  <div className="flex flex-col gap-0.5 text-sm">
                    <a
                      href="mailto:aadvait.cr@gmail.com"
                      className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors break-all"
                    >
                      aadvait.cr@gmail.com
                    </a>
                    <a
                      href="mailto:ahirde@iu.edu"
                      className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors break-all"
                    >
                      ahirde@iu.edu
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+18129478569"
                    className="text-gray-900 text-sm tabular-nums underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
                  >
                    +1 (812) 947-8569
                  </a>
                </div>
              </div>

              {/* Schedule a Meeting */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">
                    Schedule a Meeting
                  </p>
                  <a
                    href="https://calendly.com/aadvait-hirde"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 text-sm underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
                  >
                    Book a time on my Calendly
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Contact Form */}
          <ContactForm />
        </div>
      </main>
    </div>
  );
}
