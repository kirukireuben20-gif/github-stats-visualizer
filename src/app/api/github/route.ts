import { NextRequest, NextResponse } from 'next/server';

const GITHUB_API = 'https://api.github.com';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

async function fetchGitHub<T>(endpoint: string): Promise<T> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'github-stats-visualizer',
  };
  if (GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  }

  const response = await fetch(`${GITHUB_API}${endpoint}`, {
    headers,
    next: { revalidate: 3600 }, // Cache for 1 hour
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get('username') || 'kirukireuben20-gif';

  try {
    // Fetch user data
    const user = await fetchGitHub<{
      login: string;
      name: string;
      avatar_url: string;
      bio: string;
      public_repos: number;
      followers: number;
      following: number;
      created_at: string;
      location: string;
      blog: string;
      twitter_username: string;
    }>(`/users/${username}`);

    // Fetch repositories
    const repos = await fetchGitHub<Array<{
      id: number;
      name: string;
      full_name: string;
      description: string;
      stargazers_count: number;
      forks_count: number;
      language: string;
      html_url: string;
      updated_at: string;
      created_at: string;
      topics: string[];
      private: boolean;
    }>>(`/users/${username}/repos?per_page=100&sort=updated`);

    // Fetch events for contribution data
    const events = await fetchGitHub<Array<{
      type: string;
      created_at: string;
      repo: { name: string };
      payload: { action?: string; ref_type?: string; commits?: Array<{ sha: string }> };
    }>>(`/users/${username}/events/public?per_page=100`);

    // Calculate stats
    const publicRepos = repos.filter(r => !r.private);
    const totalStars = publicRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const totalForks = publicRepos.reduce((sum, r) => sum + r.forks_count, 0);
    const languages = publicRepos.reduce((acc, r) => {
      if (r.language) acc[r.language] = (acc[r.language] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Contribution calendar data (last 365 days)
    const now = new Date();
    const yearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
    const contributions: Record<string, number> = {};

    for (const event of events) {
      if (['PushEvent', 'CreateEvent', 'PullRequestEvent', 'IssuesEvent'].includes(event.type)) {
        const date = new Date(event.created_at).toISOString().split('T')[0];
        if (new Date(date) >= yearAgo) {
          contributions[date] = (contributions[date] || 0) + 1;
        }
      }
    }

    // Top repos by stars
    const topRepos = publicRepos
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 10);

    return NextResponse.json({
      user,
      stats: {
        publicRepos: publicRepos.length,
        totalStars,
        totalForks,
        followers: user.followers,
        following: user.following,
      },
      languages,
      contributions,
      topRepos,
      recentEvents: events.slice(0, 20),
    });
  } catch (error) {
    console.error('GitHub API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch GitHub data' },
      { status: 500 }
    );
  }
}