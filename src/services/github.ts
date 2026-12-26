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

export interface GitHubActivityItem {
  id: string;
  type: string;
  repoName: string;
  repoUrl: string;
  title: string;
  detail: string;
  createdAt: string;
}

export interface GitHubProfileData {
  user: GitHubUserSummary | null;
  repos: GitHubRepoSummary[];
  activity: GitHubActivityItem[];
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

interface RawGitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload?: {
    commits?: Array<{ message: string }>;
    ref_type?: string;
    ref?: string;
    action?: string;
    pull_request?: { title: string; html_url: string };
  };
}

const GITHUB_API = 'https://api.github.com';

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'bernardooldz-dev-feed',
      },
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function mapEventToActivity(event: RawGitHubEvent): GitHubActivityItem | null {
  const repoFull = event.repo?.name || '';
  const shortRepo = repoFull.includes('/') ? repoFull.split('/')[1] : repoFull;
  const repoUrl = `https://github.com/${repoFull}`;

  if (event.type === 'PushEvent') {
    const commits = event.payload?.commits || [];
    const lastMessage = commits[commits.length - 1]?.message?.split('\n')[0];
    return {
      id: event.id,
      type: 'Push',
      repoName: shortRepo,
      repoUrl,
      title: `Push em ${shortRepo}`,
      detail: lastMessage || `${commits.length || 1} commit(s) enviados para o repositório.`,
      createdAt: event.created_at,
    };
  }

  if (event.type === 'CreateEvent' && event.payload?.ref_type === 'repository') {
    return {
      id: event.id,
      type: 'Novo repo',
      repoName: shortRepo,
      repoUrl,
      title: `Criou o repositório ${shortRepo}`,
      detail: 'Novo projeto público publicado no GitHub.',
      createdAt: event.created_at,
    };
  }

  if (event.type === 'PullRequestEvent' && event.payload?.pull_request) {
    return {
      id: event.id,
      type: 'PR',
      repoName: shortRepo,
      repoUrl: event.payload.pull_request.html_url || repoUrl,
      title: `Pull Request em ${shortRepo}`,
      detail: event.payload.pull_request.title,
      createdAt: event.created_at,
    };
  }

  if (event.type === 'WatchEvent') {
    return {
      id: event.id,
      type: 'Star',
      repoName: repoFull,
      repoUrl,
      title: `Favoritou ${repoFull}`,
      detail: 'Repositório marcado com estrela no GitHub.',
      createdAt: event.created_at,
    };
  }

  return null;
}

export async function fetchGitHubProfileData(username: string): Promise<GitHubProfileData> {
  const [rawUser, rawRepos, rawEvents] = await Promise.all([
    fetchJson<RawGitHubUser>(`${GITHUB_API}/users/${username}`),
    fetchJson<RawGitHubRepo[]>(`${GITHUB_API}/users/${username}/repos?sort=pushed&per_page=30`),
    fetchJson<RawGitHubEvent[]>(`${GITHUB_API}/users/${username}/events/public?per_page=15`),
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

  const activity: GitHubActivityItem[] = (rawEvents || [])
    .map(mapEventToActivity)
    .filter((item): item is GitHubActivityItem => item !== null)
    .slice(0, 6);

  return {
    user,
    repos,
    activity,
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
