import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch(
      "https://api.github.com/users/SudheerKumarDas",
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
        { error: "Failed to fetch GitHub data" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({
      username: data.login,
      name: data.name,
      avatar: data.avatar_url,
      bio: data.bio,
      publicRepos: data.public_repos,
      followers: data.followers,
      following: data.following,
      profileUrl: data.html_url,
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while fetching GitHub data" },
      { status: 500 }
    );
  }
}