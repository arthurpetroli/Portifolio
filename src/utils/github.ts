const GITHUB_USERNAME = 'arthurpetroli';
const GITHUB_API_BASE = 'https://api.github.com';

export interface GitHubEvent {
  id: string;
  type: string;
  repo: {
    name: string;
    url: string;
  };
  payload: {
    commits?: Array<{
      sha: string;
      message: string;
    }>;
    ref?: string;
    ref_type?: string;
    action?: string;
    pull_request?: {
      title: string;
      number: number;
    };
  };
  created_at: string;
}

export interface GitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  created_at: string;
}

export interface GitHubStats {
  totalRepos: number;
  totalStars: number;
  totalCommits: number;
  recentActivity: FormattedActivity[];
  topLanguages: { name: string; count: number }[];
}

export interface FormattedActivity {
  type: 'push' | 'create' | 'pr' | 'star' | 'fork' | 'other';
  action: string;
  repo: string;
  repoUrl: string;
  time: string;
  details?: string;
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) {
    return `${diffMins}min atrás`;
  } else if (diffHours < 24) {
    return `${diffHours}h atrás`;
  } else if (diffDays === 1) {
    return 'ontem';
  } else if (diffDays < 7) {
    return `${diffDays}d atrás`;
  } else {
    return date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' });
  }
}

function formatEvent(event: GitHubEvent): FormattedActivity {
  const repoName = event.repo.name.replace(`${GITHUB_USERNAME}/`, '');
  const repoUrl = `https://github.com/${event.repo.name}`;
  const time = formatTimeAgo(event.created_at);

  switch (event.type) {
    case 'PushEvent': {
      const commits = event.payload.commits?.length || 0;
      return {
        type: 'push',
        action: `Push ${commits} commit${commits > 1 ? 's' : ''}`,
        repo: repoName,
        repoUrl,
        time,
        details: event.payload.commits?.[0]?.message?.split('\n')[0]
      };
    }
    case 'CreateEvent': {
      const refType = event.payload.ref_type;
      if (refType === 'repository') {
        return {
          type: 'create',
          action: 'Criou repositório',
          repo: repoName,
          repoUrl,
          time
        };
      }
      return {
        type: 'create',
        action: `Criou ${refType} ${event.payload.ref || ''}`,
        repo: repoName,
        repoUrl,
        time
      };
    }
    case 'PullRequestEvent': {
      const action = event.payload.action === 'opened' ? 'Abriu' : 
                     event.payload.action === 'closed' ? 'Fechou' : 
                     event.payload.action === 'merged' ? 'Merge' : event.payload.action;
      return {
        type: 'pr',
        action: `${action} PR #${event.payload.pull_request?.number}`,
        repo: repoName,
        repoUrl,
        time,
        details: event.payload.pull_request?.title
      };
    }
    case 'WatchEvent':
      return {
        type: 'star',
        action: 'Starred',
        repo: repoName,
        repoUrl,
        time
      };
    case 'ForkEvent':
      return {
        type: 'fork',
        action: 'Fork',
        repo: repoName,
        repoUrl,
        time
      };
    default:
      return {
        type: 'other',
        action: event.type.replace('Event', ''),
        repo: repoName,
        repoUrl,
        time
      };
  }
}

export async function fetchGitHubEvents(limit = 10): Promise<FormattedActivity[]> {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/events/public?per_page=${limit}`,
      {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const events: GitHubEvent[] = await response.json();
    return events.map(formatEvent);
  } catch (error) {
    console.error('Error fetching GitHub events:', error);
    return [];
  }
}

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return [];
  }
}

export async function fetchGitHubStats(): Promise<GitHubStats> {
  try {
    const [events, repos] = await Promise.all([
      fetchGitHubEvents(30),
      fetchGitHubRepos()
    ]);

    // Calculate total commits from recent push events
    const totalCommits = events
      .filter(e => e.type === 'push')
      .length;

    // Calculate total stars
    const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);

    // Calculate top languages
    const languageCounts: Record<string, number> = {};
    repos.forEach(repo => {
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      }
    });
    
    const topLanguages = Object.entries(languageCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return {
      totalRepos: repos.length,
      totalStars,
      totalCommits,
      recentActivity: events.slice(0, 5),
      topLanguages
    };
  } catch (error) {
    console.error('Error fetching GitHub stats:', error);
    return {
      totalRepos: 0,
      totalStars: 0,
      totalCommits: 0,
      recentActivity: [],
      topLanguages: []
    };
  }
}
