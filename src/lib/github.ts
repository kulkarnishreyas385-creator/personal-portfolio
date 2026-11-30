import type { GitHubProfile, GitHubRepo } from "@/types/portfolio";

export interface GitHubIntegrationResult {
  status: "unconfigured" | "ok" | "rate_limited" | "not_found" | "error";
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  message?: string;
}

const GITHUB_USERNAME_REGEX = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export function isValidGitHubUsername(username: string): boolean {
  return GITHUB_USERNAME_REGEX.test(username.trim());
}

export async function fetchGitHubPortfolioData(
  username: string,
  featuredRepoNames: string[] = [],
  excludedRepoNames: string[] = [],
  bypassCache = false
): Promise<GitHubIntegrationResult> {
  const cleanUsername = username.trim();

  if (!cleanUsername) {
    return {
      status: "unconfigured",
      profile: null,
      repos: [],
      message: "GitHub username is not configured yet.",
    };
  }

  if (!isValidGitHubUsername(cleanUsername)) {
    return {
      status: "error",
      profile: null,
      repos: [],
      message: "Configured GitHub username has an invalid format.",
    };
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "shreyas-kulkarni-portfolio",
  };

  const fetchOptions: RequestInit & { next?: { revalidate: number } } = bypassCache
    ? { headers, cache: "no-store" }
    : { headers, next: { revalidate: 3600 } };

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUsername)}`,
        fetchOptions
      ),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?sort=updated&per_page=30&type=owner`,
        fetchOptions
      ),
    ]);

    if (
      profileRes.status === 403 ||
      profileRes.status === 429 ||
      reposRes.status === 403 ||
      reposRes.status === 429
    ) {
      return {
        status: "rate_limited",
        profile: null,
        repos: [],
        message:
          "GitHub API rate limit reached. Please try again shortly or visit the profile directly.",
      };
    }

    if (profileRes.status === 404) {
      return {
        status: "not_found",
        profile: null,
        repos: [],
        message: `GitHub user "${cleanUsername}" was not found.`,
      };
    }

    if (!profileRes.ok || !reposRes.ok) {
      return {
        status: "error",
        profile: null,
        repos: [],
        message: "Unable to load GitHub repositories right now.",
      };
    }

    const profile = (await profileRes.json()) as GitHubProfile;
    const rawRepos = (await reposRes.json()) as GitHubRepo[];

    const excludedSet = new Set(excludedRepoNames.map((r) => r.toLowerCase()));
    const featuredSet = new Set(featuredRepoNames.map((r) => r.toLowerCase()));

    const eligibleRepos = rawRepos.filter((repo) => {
      if (repo.fork) return false;
      const lowerName = repo.name.toLowerCase();
      if (excludedSet.has(lowerName) && !featuredSet.has(lowerName)) {
        return false;
      }
      return true;
    });

    const sortedRepos = [...eligibleRepos].sort((a, b) => {
      const aFeatured = featuredSet.has(a.name.toLowerCase()) ? 1 : 0;
      const bFeatured = featuredSet.has(b.name.toLowerCase()) ? 1 : 0;
      if (aFeatured !== bFeatured) return bFeatured - aFeatured;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });

    return {
      status: "ok",
      profile,
      repos: sortedRepos,
    };
  } catch {
    return {
      status: "error",
      profile: null,
      repos: [],
      message: "Network error while contacting the GitHub API.",
    };
  }
}
