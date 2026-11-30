"use client";

import {
  AlertCircle,
  Clock,
  ExternalLink,
  GitFork,
  Globe,
  RefreshCw,
  Search,
  Sparkles,
  Star,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { socialsData } from "@/data";
import { cn, isSafeHttpUrl } from "@/lib/cn";
import type { GitHubIntegrationResult } from "@/lib/github";

type SortMode = "featured" | "updated" | "stars" | "name";

function GitHubSkeleton() {
  return (
    <div
      className="mt-8 space-y-6"
      aria-busy="true"
      aria-label="Loading GitHub repositories"
    >
      <div className="surface-card flex animate-pulse items-center gap-4 rounded-2xl p-6">
        <div className="bg-bg-secondary h-16 w-16 rounded-2xl" />
        <div className="flex-1 space-y-2.5">
          <div className="bg-bg-secondary h-4 w-48 rounded" />
          <div className="bg-bg-secondary h-3 w-72 rounded" />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="surface-card h-44 animate-pulse rounded-2xl p-5">
            <div className="bg-bg-secondary h-4 w-36 rounded" />
            <div className="bg-bg-secondary mt-3 h-3 w-full rounded" />
            <div className="bg-bg-secondary mt-2 h-3 w-4/5 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function GitHubSection() {
  const isConfigured = Boolean(socialsData.github.username.trim());
  const [data, setData] = useState<GitHubIntegrationResult | null>(() =>
    isConfigured
      ? null
      : {
          status: "unconfigured",
          profile: null,
          repos: [],
        }
  );
  const [loading, setLoading] = useState<boolean>(isConfigured);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortMode>("featured");

  const featuredSet = useMemo(
    () => new Set(socialsData.github.featuredRepos.map((r) => r.toLowerCase())),
    []
  );

  const fetchLatest = useCallback(
    async (refresh = false): Promise<GitHubIntegrationResult> => {
      try {
        const endpoint = refresh ? "/api/github?refresh=1" : "/api/github";
        const response = await fetch(endpoint);
        if (!response.ok) {
          throw new Error("GitHub endpoint returned an error");
        }
        return (await response.json()) as GitHubIntegrationResult;
      } catch {
        return {
          status: "error",
          profile: null,
          repos: [],
          message: "Unable to load GitHub data right now.",
        };
      }
    },
    []
  );

  const handleRefresh = useCallback(async () => {
    if (!isConfigured) return;
    setRefreshing(true);
    const payload = await fetchLatest(true);
    setData(payload);
    setLoading(false);
    setRefreshing(false);
  }, [fetchLatest, isConfigured]);

  useEffect(() => {
    if (!isConfigured) return;
    let active = true;
    void fetchLatest(false).then((payload) => {
      if (active) {
        setData(payload);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [fetchLatest, isConfigured]);

  const availableLanguages = useMemo(() => {
    const langs = new Set<string>();
    for (const repo of data?.repos ?? []) {
      if (repo.language) langs.add(repo.language);
    }
    return ["All", ...Array.from(langs)];
  }, [data?.repos]);

  const filteredRepos = useMemo(() => {
    const repos = data?.repos ?? [];
    const query = searchQuery.trim().toLowerCase();

    const filtered = repos.filter((repo) => {
      if (selectedLanguage !== "All" && repo.language !== selectedLanguage) {
        return false;
      }
      if (!query) return true;
      const haystacks = [
        repo.name,
        repo.description ?? "",
        repo.language ?? "",
        ...(repo.topics ?? []),
      ];
      return haystacks.some((val) => val.toLowerCase().includes(query));
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "stars") {
        return b.stargazers_count - a.stargazers_count;
      }
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "updated") {
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      }
      const aFeatured = featuredSet.has(a.name.toLowerCase()) ? 1 : 0;
      const bFeatured = featuredSet.has(b.name.toLowerCase()) ? 1 : 0;
      if (aFeatured !== bFeatured) return bFeatured - aFeatured;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
  }, [data?.repos, featuredSet, searchQuery, selectedLanguage, sortBy]);

  return (
    <section id="github" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Open Source & Code"
            title="GitHub Profile & Public Repositories"
            description="Live public repository showcase powered by the official GitHub REST API—excluding forks, empty practice repos, and keeping curated case studies intact."
          />
        </Reveal>

        {loading ? <GitHubSkeleton /> : null}

        {!loading && data?.status === "unconfigured" ? (
          <Reveal delay={0.08} className="mt-8">
            <div className="surface-card rounded-3xl border-dashed p-8 text-center sm:p-10">
              <span className="from-accent-primary/15 to-accent-secondary/15 text-accent-primary mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br">
                <GitHubIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-text-main text-lg font-bold">
                GitHub Integration Ready
              </h3>
              <p className="text-text-secondary mx-auto mt-2 max-w-xl text-sm leading-relaxed">
                Set{" "}
                <code className="font-mono-label text-accent-primary">
                  NEXT_PUBLIC_GITHUB_USERNAME
                </code>{" "}
                in <code className="font-mono-label">.env.local</code> or update{" "}
                <code className="font-mono-label text-accent-primary">
                  src/data/socials.ts
                </code>{" "}
                to display live public profile metrics and repositories.
              </p>
            </div>
          </Reveal>
        ) : null}

        {!loading &&
        (data?.status === "rate_limited" ||
          data?.status === "not_found" ||
          data?.status === "error") ? (
          <Reveal delay={0.08} className="mt-8">
            <div className="surface-card flex flex-col items-center justify-between gap-4 rounded-3xl p-6 sm:flex-row">
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="text-accent-primary mt-0.5 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading text-text-main text-base font-bold">
                    GitHub Feed Temporarily Unavailable
                  </h3>
                  <p className="text-text-secondary mt-1 text-sm">{data.message}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleRefresh()}
                  disabled={refreshing}
                  className="surface-card text-text-main hover:border-accent-primary inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold"
                >
                  <RefreshCw
                    className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
                    aria-hidden="true"
                  />
                  <span>{refreshing ? "Refreshing..." : "Retry"}</span>
                </button>
                {socialsData.github.url ? (
                  <a
                    href={socialsData.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="from-accent-primary to-accent-secondary inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r px-4 text-xs font-semibold text-white"
                  >
                    <span>Explore My GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </Reveal>
        ) : null}

        {!loading && data?.status === "ok" && data.profile ? (
          <div className="mt-8 space-y-6">
            <Reveal>
              <div className="surface-card flex flex-col justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <Image
                    src={data.profile.avatar_url}
                    alt={`${data.profile.login} GitHub avatar`}
                    width={64}
                    height={64}
                    className="border-border-subtle rounded-2xl border"
                  />
                  <div>
                    <h3 className="font-heading text-text-main text-lg font-bold">
                      {data.profile.name ?? data.profile.login}
                    </h3>
                    <p className="font-mono-label text-accent-primary text-xs">
                      @{data.profile.login}
                    </p>
                    {data.profile.bio ? (
                      <p className="text-text-secondary mt-1 max-w-xl text-sm">
                        {data.profile.bio}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="border-border-subtle bg-bg-secondary font-mono-label text-text-main rounded-xl border px-3 py-1.5 text-xs">
                    {data.profile.public_repos} Public Repos
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleRefresh()}
                    disabled={refreshing}
                    title="Refresh live GitHub repository data"
                    className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold"
                  >
                    <RefreshCw
                      className={cn("h-3.5 w-3.5", refreshing && "animate-spin")}
                      aria-hidden="true"
                    />
                    <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
                  </button>
                  <a
                    href={data.profile.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="from-accent-primary to-accent-secondary inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r px-4 text-xs font-semibold text-white"
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>Explore My GitHub</span>
                  </a>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {availableLanguages.map((lang) => {
                  const active = selectedLanguage === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguage(lang)}
                      className={cn(
                        "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all",
                        active
                          ? "from-accent-primary to-accent-secondary border-transparent bg-gradient-to-r text-white shadow-sm"
                          : "surface-card text-text-secondary hover:border-accent-primary/50 hover:text-text-main"
                      )}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 sm:w-56 sm:flex-initial">
                  <Search
                    className="text-text-secondary pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search repositories..."
                    aria-label="Search GitHub repositories"
                    className="border-border-subtle bg-bg-card text-text-main placeholder:text-text-secondary/70 focus:border-accent-primary h-9 w-full rounded-xl border pr-3 pl-8 text-xs outline-none"
                  />
                </div>

                <label htmlFor="github-sort" className="sr-only">
                  Sort repositories
                </label>
                <select
                  id="github-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="border-border-subtle bg-bg-card text-text-main focus:border-accent-primary h-9 rounded-xl border px-3 text-xs font-medium outline-none"
                >
                  <option value="featured">Featured &amp; Updated</option>
                  <option value="updated">Recently Updated</option>
                  <option value="stars">Most Stars</option>
                  <option value="name">Name (A–Z)</option>
                </select>
              </div>
            </div>

            {filteredRepos.length === 0 ? (
              <div className="surface-card rounded-2xl p-8 text-center">
                <p className="text-text-secondary text-sm">
                  No repositories matched your current search or language filter.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredRepos.map((repo, idx) => {
                  const isFeatured = featuredSet.has(repo.name.toLowerCase());
                  const hasLiveDemo = isSafeHttpUrl(repo.homepage);

                  return (
                    <Reveal key={repo.id} delay={Math.min(idx * 0.04, 0.2)}>
                      <article className="surface-card hover:border-accent-primary/60 flex h-full flex-col justify-between rounded-2xl p-5 hover:-translate-y-0.5">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-heading text-text-main truncate text-base font-bold">
                              {repo.name}
                            </h4>
                            {isFeatured ? (
                              <span className="border-accent-primary/30 bg-accent-primary/10 text-accent-primary font-mono-label inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium">
                                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                Featured
                              </span>
                            ) : null}
                          </div>

                          <p className="text-text-secondary mt-2 line-clamp-2 text-sm">
                            {repo.description ?? "Public repository hosted on GitHub."}
                          </p>

                          {repo.topics && repo.topics.length > 0 ? (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {repo.topics.slice(0, 4).map((topic) => (
                                <span
                                  key={topic}
                                  className="border-border-subtle bg-bg-secondary/70 font-mono-label text-text-secondary rounded-md border px-2 py-0.5 text-[10px]"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          ) : null}
                        </div>

                        <div className="mt-5 space-y-3">
                          <div className="font-mono-label text-text-secondary flex flex-wrap items-center gap-3 text-xs">
                            {repo.language ? (
                              <span className="text-accent-primary font-medium">
                                {repo.language}
                              </span>
                            ) : null}
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3.5 w-3.5" aria-hidden="true" />
                              {repo.stargazers_count}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                              {repo.forks_count}
                            </span>
                            <span className="ml-auto inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {new Date(repo.updated_at).toLocaleDateString("en-IN", {
                                month: "short",
                                year: "numeric",
                              })}
                            </span>
                          </div>

                          <div className="border-border-subtle flex items-center gap-2 border-t pt-3">
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="surface-card text-text-main hover:border-accent-primary hover:text-accent-primary inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold"
                            >
                              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Repository</span>
                            </a>
                            {hasLiveDemo && repo.homepage ? (
                              <a
                                href={repo.homepage}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="from-accent-primary to-accent-secondary inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r px-3 text-xs font-semibold text-white"
                              >
                                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Live Demo</span>
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
