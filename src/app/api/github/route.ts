import { NextResponse } from "next/server";
import { socialsData } from "@/data";
import { fetchGitHubPortfolioData } from "@/lib/github";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const refresh = url.searchParams.get("refresh") === "1";

  const result = await fetchGitHubPortfolioData(
    socialsData.github.username,
    socialsData.github.featuredRepos,
    socialsData.github.excludedRepos,
    refresh
  );

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": refresh
        ? "no-store"
        : "public, s-maxage=3600, stale-while-revalidate=600",
    },
  });
}
