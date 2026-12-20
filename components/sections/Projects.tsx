import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-16">
          <p className="font-mono text-sm text-[var(--accent)]">
            03 / PROJECTS
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Things I've built.
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-[var(--muted)]">
            A selection of projects I've worked on while
            learning, experimenting, and building software.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        {/* GitHub Link */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/SudheerKumarDas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-b border-[var(--accent)] pb-1 font-mono text-sm text-[var(--accent)] hover:opacity-75"
          >
            Explore more on GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}
