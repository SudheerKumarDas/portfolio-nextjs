
import { Star, GitFork, ExternalLink } from "lucide-react";

export interface Repository {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

interface RepositoryCardProps {
  repository: Repository;
}

export default function RepositoryCard({
  repository,
}: RepositoryCardProps) {
  const updatedDate = new Date(
    repository.updatedAt
  ).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <article className="group rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="break-all text-lg font-semibold text-[var(--foreground)] transition group-hover:text-[var(--accent)]">
            {repository.name}
          </h3>

          <p className="mt-3 min-h-12 text-sm leading-6 text-[var(--muted)]">
            {repository.description || "No description provided."}
          </p>
        </div>

        <a
          href={repository.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${repository.name} on GitHub`}
          className="text-[var(--muted)] transition hover:text-[var(--accent)]"
        >
          <ExternalLink size={19} />
        </a>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-[var(--muted)]">
        {repository.language && (
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            {repository.language}
          </span>
        )}

        <span className="flex items-center gap-1.5">
          <Star size={14} />
          {repository.stars}
        </span>

        <span className="flex items-center gap-1.5">
          <GitFork size={14} />
          {repository.forks}
        </span>
      </div>

      <p className="mt-5 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
        Updated {updatedDate}
      </p>
    </article>
  );
}
