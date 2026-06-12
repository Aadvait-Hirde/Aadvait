import { projects } from "@/lib/data";

export default function ProjectsPage() {
  return (
    <div className="bg-white">
      <main className="max-w-3xl mx-auto px-8 pt-6 pb-16">
        <h2 className="text-2xl font-bold mb-12">Projects</h2>

        <div className="space-y-8">
          {projects.map((project) => (
            <div key={project.title}>
              <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
              <p className="text-gray-700 text-sm mb-3">
                {project.description}
              </p>
              <div className="flex gap-4">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-600 hover:text-black underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
