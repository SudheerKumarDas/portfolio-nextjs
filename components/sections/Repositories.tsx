"use client";

import { useEffect, useState } from "react";
import RepositoryCard, { type Repository, } from "@/components/ui/RepositoryCard";

export default function Repositories() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchRepositories() {
      try {
        const response = await fetch("/api/github/repos");

        if (!response.ok) {
          throw new Error("Failed to fetch repositories");
        }

        const data: Repository[] = await response.json();
        setRepositories(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchRepositories();
  }, []);

  return (
    <section id="repositories" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-lime-400">
            My Open Source Work
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            GitHub Repositories<span className="text-lime-400">.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            A collection of my projects, experiments, and contributions
            to the developer community.
          </p>
        </div>

        {loading ? (
          <p className="text-zinc-400">Loading repositories...</p>
        ) : error ? (
          <p className="text-red-400">
            Unable to load repositories. Please try again later.
          </p>
        ) : repositories.length === 0 ? (
          <p className="text-zinc-400">
            No public repositories found.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repositories.map((repository) => (
              <RepositoryCard
                key={repository.id}
                repository={repository}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}