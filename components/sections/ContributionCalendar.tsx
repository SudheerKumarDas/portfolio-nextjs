"use client";

import { useEffect, useState } from "react";

interface ContributionDay {
  contributionCount: number;
  date: string;
  weekday: number;
  color: string;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
}

interface ContributionData {
  totalContributions: number;
  weeks: ContributionWeek[];
}

export default function ContributionCalendar() {
  const [data, setData] = useState<ContributionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchContributions() {
      try {
        const response = await fetch("/api/github/contributions");

        if (!response.ok) {
          throw new Error("Failed to fetch contributions");
        }

        const result: ContributionData = await response.json();
        setData(result);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchContributions();
  }, []);

  return (
    <section id="contributions" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-lime-400">
            Consistency Matters
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Contribution Activity<span className="text-lime-400">.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            A look at my coding activity and contributions throughout
            the past year.
          </p>
        </div>

        {loading ? (
          <p className="text-zinc-400">
            Loading contribution activity...
          </p>
        ) : error || !data ? (
          <p className="text-red-400">
            Unable to load contribution activity.
          </p>
        ) : (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 md:p-8">
            <div className="mb-8">
              <p className="text-sm text-zinc-400">
                Contributions in the last year
              </p>

              <p className="mt-2 text-4xl font-bold text-lime-400">
                {data.totalContributions.toLocaleString()}
              </p>
            </div>

            <div className="overflow-x-auto pb-4">
              <div className="flex min-w-max gap-1">
                {data.weeks.map((week, weekIndex) => (
                  <div
                    key={weekIndex}
                    className="flex flex-col gap-1"
                  >
                    {week.contributionDays.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.contributionCount} contributions on ${day.date}`}
                        aria-label={`${day.contributionCount} contributions on ${day.date}`}
                        className="h-3 w-3 rounded-[3px] border border-white/5 transition hover:scale-125"
                        style={{
                          backgroundColor: day.color,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-zinc-500">
              <span>Less</span>

              <div className="flex items-center gap-1">
                {["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"].map(
                  (color) => (
                    <div
                      key={color}
                      className="h-3 w-3 rounded-[3px]"
                      style={{ backgroundColor: color }}
                    />
                  )
                )}
              </div>

              <span>More</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}