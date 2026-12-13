import RotatingText from "@/components/RotatingText";
import { currentRoles, recognitions } from "@/lib/data";

export default function Home() {
  return (
    <div className="bg-white">
      <main
        id="main-content"
        className="max-w-3xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10 pb-20"
      >
        <section className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1.5">
            Aadvait Hirde
          </h1>
          <div className="text-lg sm:text-xl text-gray-600 mb-7 min-h-7 flex items-center">
            <RotatingText
              texts={["Software Engineer", "Founder", "Researcher"]}
              rotationInterval={3000}
              splitBy="words"
            />
          </div>

          <p className="text-gray-700 leading-relaxed mb-5">
            I&apos;m from Dubai, currently studying at Indiana University,
            Bloomington. I&apos;ve been building software for the past couple of
            years. Working on some pretty cool research in the cybersecurity
            space and a patent application on my algorithm.
          </p>

          <p className="text-gray-700 leading-relaxed mb-7">
            Was bored so apparently I&apos;m writing my own book now. It&apos;s
            like gotten to 400+ pages now somehow. Will publish in July 2026 if
            I stop obsessing over the 0.01in margins, May 2040 if I don&apos;t.
          </p>

          <p className="text-gray-600 leading-relaxed mb-8">
            You can reach me at{" "}
            <a
              href="mailto:aadvait.cr@gmail.com"
              className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
            >
              aadvait.cr@gmail.com
            </a>{" "}
            or{" "}
            <a
              href="mailto:ahirde@iu.edu"
              className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
            >
              ahirde@iu.edu
            </a>{" "}
            or find me on{" "}
            <a
              href="https://linkedin.com/in/aadvait-hirde"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
            >
              LinkedIn
            </a>
            {", "}
            <a
              href="https://github.com/Aadvait-Hirde"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
            >
              GitHub
            </a>
            {", & "}
            <a
              href="https://twitter.com/aadvaitn"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
            >
              X
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="/documents/Aadvait-Hirde-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-gray-900 border border-gray-300 rounded-md hover:border-gray-900 hover:bg-gray-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Download Resume</span>
              <svg
                aria-hidden="true"
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </a>
            <a
              href="https://calendly.com/aadvait-hirde"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-gray-900 border border-gray-300 rounded-md hover:border-gray-900 hover:bg-gray-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Book a call</span>
              <svg
                aria-hidden="true"
                className="w-4 h-4 text-gray-600"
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
            </a>
          </div>
        </section>

        {/* Current Roles */}
        <section className="border-t border-gray-100 pt-10">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">
            Current Roles
          </h2>
          <div className="space-y-7">
            {currentRoles.map((role) => (
              <div key={role.company}>
                <div className="mb-1.5">
                  <h3 className="font-semibold text-base text-gray-900">
                    {role.company}
                  </h3>
                  <p className="text-sm text-gray-600">{role.position}</p>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {role.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Recognition */}
        <section className="border-t border-gray-100 pt-10 mt-12">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">
            Recognition
          </h2>
          <div className="space-y-5">
            {recognitions.map((item) => (
              <div key={item.title}>
                <h3 className="font-semibold text-sm text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
