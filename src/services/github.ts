export interface GitHubUserSummary {
  publicRepos: number;
  followers: number;
  following: number;
  avatarUrl: string;
  bio: string | null;
  location: string | null;
}

export interface GitHubRepoSummary {
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
}

export interface GitHubProfileData {
  user: GitHubUserSummary | null;
  repos: GitHubRepoSummary[];
  fetchedAt: string;
}

interface RawGitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  bio: string | null;
  location: string | null;
}

interface RawGitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

const GITHUB_API = 'https://api.github.com';
const REQUEST_TIMEOUT_MS = 5000;

async function fetchJson<T>(url: string): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'bernardooldz-dev-feed',
      },
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchGitHubProfileData(username: string): Promise<GitHubProfileData> {
  const [rawUser, rawRepos] = await Promise.all([
    fetchJson<RawGitHubUser>(`${GITHUB_API}/users/${username}`),
    fetchJson<RawGitHubRepo[]>(`${GITHUB_API}/users/${username}/repos?sort=pushed&per_page=30`),
  ]);

  const user: GitHubUserSummary | null = rawUser
    ? {
        publicRepos: rawUser.public_repos,
        followers: rawUser.followers,
        following: rawUser.following,
        avatarUrl: rawUser.avatar_url,
        bio: rawUser.bio,
        location: rawUser.location,
      }
    : null;

  const repos: GitHubRepoSummary[] = (rawRepos || [])
    .filter((repo) => !repo.fork && repo.name.toLowerCase() !== username.toLowerCase())
    .map((repo) => ({
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description,
      htmlUrl: repo.html_url,
      homepage: repo.homepage || null,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      pushedAt: repo.pushed_at,
    }));

  return {
    user,
    repos,
    fetchedAt: new Date().toISOString(),
  };
}

export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';

  const diffMs = Date.now() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return 'agora';
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 30) return `${diffDays}d`;

  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}
