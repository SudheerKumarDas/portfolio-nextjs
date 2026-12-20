"use client";

import { useEffect, useState } from "react";
import { personalInfo } from "@/data/personal";

interface GitHubData {
  username: string;
  name: string | null;
  avatar: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  profileUrl: string;
}

export default function GitHubStats() {
  const [github, setGithub] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchGitHubData() {
      try {
        const response = await fetch("/api/github");

        if (!response.ok) {
          throw new Error("Failed to fetch GitHub data");
        }

        const data: GitHubData = await response.json();
        setGithub(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchGitHubData();
  }, []);

  const stats = [
    { label: "Public Repositories", value: github?.publicRepos },
    { label: "Followers", value: github?.followers },
    { label: "Following", value: github?.following },
  ];

  return (
    <section id="github" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-lime-400">
            Open Source
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            My GitHub Activity<span className="text-lime-400">.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            I enjoy building projects, experimenting with new technologies,
            and learning through hands-on development.
          </p>
        </div>

        {loading ? (
          <p className="text-zinc-400">Loading GitHub statistics...</p>
        ) : error || !github ? (
          <p className="text-red-400">
            Unable to load GitHub statistics. Please try again later.
          </p>
        ) : (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 md:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <img
                src={github.avatar}
                alt={`${github.username}'s GitHub avatar`}
                className="h-20 w-20 rounded-full border border-zinc-700"
              />

              <div className="flex-1">
                <h3 className="text-xl font-semibold">{github.name}</h3>
                <p className="mt-1 text-zinc-400">@{github.username}</p>
                {github.bio && (
                  <p className="mt-2 text-sm text-zinc-400">{github.bio}</p>
                )}
              </div>

              <a
                href={github.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit rounded-lg border border-zinc-700 px-5 py-3 text-sm transition hover:border-lime-400 hover:text-lime-400"
              >
                Visit GitHub ↗
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 p-6"
                >
                  <p className="text-sm text-zinc-400">{stat.label}</p>
                  <p className="mt-3 text-3xl font-bold text-lime-400">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}