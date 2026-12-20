import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch(
      "https://api.github.com/users/SudheerKumarDas/repos?sort=updated&per_page=100",
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch repositories" },
        { status: response.status }
      );
    }

    const repositories = await response.json();

    const data = repositories
      .filter((repo: { fork: boolean; private: boolean }) => {
        return !repo.fork && !repo.private;
      })
      .map((repo: {
        id: number;
        name: string;
        description: string | null;
        html_url: string;
        language: string | null;
        stargazers_count: number;
        forks_count: number;
        updated_at: string;
      }) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
      }));

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while fetching repositories" },
      { status: 500 }
    );
  }
}