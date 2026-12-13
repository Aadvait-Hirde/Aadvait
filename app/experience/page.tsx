import type { Metadata } from "next";
import { experienceRoles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
};

export default function ExperiencePage() {
  return (
    <div className="bg-white">
      <main
        id="main-content"
        className="max-w-3xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10 pb-20"
      >
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 mb-10">
          Experience
        </h1>

        <div className="space-y-10">
          {experienceRoles.map((exp) => (
            <article
              key={`${exp.company}-${exp.position}`}
              className="border-l border-gray-200 pl-5 sm:pl-6"
            >
              <div className="mb-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                  <h2 className="font-semibold text-lg text-gray-900">
                    {exp.company}
                  </h2>
                  <p className="text-sm text-gray-500 tabular-nums shrink-0">
                    {exp.endDate
                      ? `${exp.startDate} – ${exp.endDate}`
                      : exp.startDate}
                  </p>
                </div>
                <p className="text-sm text-gray-600 mt-0.5">{exp.position}</p>
                <p className="text-xs text-gray-500 mt-1">{exp.location}</p>
              </div>
              <ul className="mt-4 list-disc pl-4 space-y-2 marker:text-gray-300">
                {exp.description.map((item) => (
                  <li
                    key={item}
                    className="text-gray-700 text-sm leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
