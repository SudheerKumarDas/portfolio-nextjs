import { NextResponse } from "next/server";

const query = `
  query($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
              weekday
              color
            }
          }
        }
      }
    }
  }
`;

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;

    if (!token) {
      return NextResponse.json(
        { error: "GitHub token is not configured" },
        { status: 500 }
      );
    }

    const to = new Date();
    const from = new Date();
    from.setFullYear(from.getFullYear() - 1);

    const response = await fetch(
      "https://api.github.com/graphql",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          variables: {
            username: "SudheerKumarDas",
            from: from.toISOString(),
            to: to.toISOString(),
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || result.errors) {
      console.error("GitHub GraphQL error:", result.errors);

      return NextResponse.json(
        { error: "Failed to fetch contribution data" },
        { status: 502 }
      );
    }

    const calendar =
      result.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      return NextResponse.json(
        { error: "GitHub contribution calendar not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks,
    });
  } catch (error) {
    console.error("Contribution API error:", error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}