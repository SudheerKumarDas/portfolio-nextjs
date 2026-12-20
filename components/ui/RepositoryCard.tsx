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
    <article className="group rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime-400/50">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="break-all text-lg font-semibold transition group-hover:text-lime-400">
            {repository.name}
          </h3>

          <p className="mt-3 min-h-12 text-sm leading-6 text-zinc-400">
            {repository.description || "No description provided."}
          </p>
        </div>

        <a
          href={repository.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${repository.name} on GitHub`}
          className="text-zinc-500 transition hover:text-lime-400"
        >
          <ExternalLink size={19} />
        </a>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-zinc-400">
        {repository.language && (
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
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

      <p className="mt-5 border-t border-zinc-800 pt-4 text-xs text-zinc-500">
        Updated {updatedDate}
      </p>
    </article>
  );
}