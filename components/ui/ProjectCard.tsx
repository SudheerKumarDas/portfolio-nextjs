
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";

type ProjectCardProps = {
  project: {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    github: string;
    demo: string;
    featured: boolean;
    status: string;
  };
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]">

      {/* Top Section */}
      <div className="flex items-start justify-between">
        <div>
          {project.featured && (
            <span className="font-mono text-xs text-[var(--accent)]">
              ★ FEATURED PROJECT
            </span>
          )}

          <h3 className="mt-3 text-xl font-semibold transition-colors group-hover:text-[var(--accent)]">
            {project.title}
          </h3>
        </div>

        <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[10px] text-[var(--muted)]">
          {project.status}
        </span>
      </div>

      {/* Description */}
      <p className="mt-5 flex-1 text-sm leading-7 text-[var(--muted)]">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-md border border-[var(--border)] px-2.5 py-1.5 font-mono text-xs text-[var(--muted)]"
          >
            {technology}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-8 flex items-center gap-5 border-t border-[var(--border)] pt-5">
        <Link
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          <SiGithub size={17} />
          Source Code
        </Link>

        {project.demo && (
          <Link
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            Live Demo
            <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </article>
  );
}
