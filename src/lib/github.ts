import { cacheLife } from "next/cache";

export interface GithubStats {
  repos: number;
  followers: number;
  /** ISO date of the most recent push, if known */
  lastPush?: string;
}

/**
 * Public numbers from the GitHub API, cached for an hour.
 * Returns null on any failure so the page never breaks (set GITHUB_TOKEN to avoid rate limits).
 */
export async function getGithubStats(username: string): Promise<GithubStats | null> {
  "use cache";
  cacheLife("hours");

  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const [userResponse, reposResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=1`, { headers }),
    ]);
    if (!userResponse.ok) return null;
    const user = (await userResponse.json()) as { public_repos?: number; followers?: number };
    const repos = reposResponse.ok
      ? ((await reposResponse.json()) as { pushed_at?: string }[])
      : [];
    if (typeof user.public_repos !== "number") return null;
    return {
      repos: user.public_repos,
      followers: user.followers ?? 0,
      lastPush: repos[0]?.pushed_at,
    };
  } catch {
    return null;
  }
}
