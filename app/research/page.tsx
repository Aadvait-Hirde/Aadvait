import type { Metadata } from "next";
import { disclosuresAndWriting, researchProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
};

export default function ResearchPage() {
  return (
    <div className="bg-white">
      <main
        id="main-content"
        className="max-w-3xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10 pb-20"
      >
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 mb-10">
          Research
        </h1>

        <div className="divide-y divide-gray-100">
          {researchProjects.map((project) => (
            <article key={project.title} className="py-7 first:pt-0 last:pb-0">
              <h2 className="font-semibold text-lg text-gray-900 leading-snug mb-1">
                {project.title}
              </h2>
              <p className="text-sm text-gray-500 tabular-nums mb-3">
                {project.duration}
              </p>
              <p className="text-gray-700 text-sm leading-relaxed">
                {project.description}
              </p>
              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-3">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-gray-700 hover:text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        <section className="border-t border-gray-100 mt-12 pt-10">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">
            Invention &amp; Additional Writing
          </h2>
          <div className="space-y-5">
            {disclosuresAndWriting.map((item) => (
              <div key={item.title}>
                <h3 className="font-semibold text-sm text-gray-900 leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
