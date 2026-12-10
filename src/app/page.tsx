'use client';

import { useState, useEffect } from 'react';
import StatCard from './components/StatCard';
import ContributionCalendar from './components/ContributionCalendar';
import LanguageChart from './components/LanguageChart';
import TopRepos from './components/TopRepos';

interface User {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
}

interface Repo {
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  topics: string[];
  updated_at: string;
}

interface GitHubData {
  user: User;
  stats: {
    publicRepos: number;
    totalStars: number;
    totalForks: number;
    followers: number;
    following: number;
  };
  languages: Record<string, number>;
  contributions: Record<string, number>;
  topRepos: Repo[];
  recentEvents: Array<{ type: string; created_at: string; repo: { name: string } }>;
}

export default function Home() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [username, setUsername] = useState('kirukireuben20-gif');

  const fetchData = async (user: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/github?username=${user}`);
      if (!response.ok) throw new Error('Failed to fetch');
      const json = await response.json();
      if (json.error) throw new Error(json.error);
      setData(json);
      setUsername(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(username);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const user = formData.get('username') as string;
    if (user.trim()) fetchData(user.trim());
  };

  if (loading && !data) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-600 dark:text-zinc-400">Fetching GitHub stats...</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="text-center p-8">
          <p className="text-red-600 dark:text-red-400 mb-4">Error: {error}</p>
          <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
            <input
              name="username"
              type="text"
              placeholder="Enter GitHub username"
              className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white"
              defaultValue={username}
            />
            <button type="submit" className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
              Load
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { user, stats, languages, contributions, topRepos } = data;
  const joinYear = new Date(user.created_at).getFullYear();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              <h1 className="text-xl font-bold text-zinc-900 dark:text-white">GitHub Stats Visualizer</h1>
            </div>
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                name="username"
                type="text"
                placeholder="GitHub username"
                className="px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-sm w-48"
                defaultValue={username}
              />
              <button type="submit" className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition-colors">
                View
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Card */}
        <div className="mb-8">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-24 h-24 rounded-xl border border-zinc-200 dark:border-zinc-700"
              />
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {user.name || user.login}
                  <span className="text-zinc-500 dark:text-zinc-400 font-normal ml-2">@{user.login}</span>
                </h2>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  Member since {joinYear}
                  {user.location && ` • ${user.location}`}
                </p>
                {user.bio && (
                  <p className="mt-4 text-zinc-700 dark:text-zinc-300 italic">{user.bio}</p>
                )}
                <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                  {user.blog && (
                    <a href={user.blog} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                      {user.blog.replace(/^https?:\/\//, '')}
                    </a>
                  )}
                  {user.twitter_username && (
                    <a href={`https://twitter.com/${user.twitter_username}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
                      @{user.twitter_username}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <StatCard
            label="Public Repos"
            value={stats.publicRepos}
            icon={<svg className="w-8 h-8" fill="currentColor" viewBox="0 0 16 16"><path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/></svg>}
            color="blue"
          />
          <StatCard
            label="Total Stars"
            value={stats.totalStars}
            icon={<svg className="w-8 h-8" fill="currentColor" viewBox="0 0 16 16"><path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25zm0 2.445L6.615 5.5a.75.75 0 01-.564.41l-3.097.45 2.24 2.184a.75.75 0 01.216.664l-.528 3.084 2.769-1.456a.75.75 0 01.698 0l2.77 1.456-.53-3.084a.75.75 0 01.216-.664l2.24-2.183-3.096-.45a.75.75 0 01-.564-.41L8 2.694v.001z"/></svg>}
            color="orange"
          />
          <StatCard
            label="Total Forks"
            value={stats.totalForks}
            icon={<svg className="w-8 h-8" fill="currentColor" viewBox="0 0 16 16"><path fillRule="evenodd" d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 101.5 0 .75.75 0 011.5 0 2.25 2.25 0 00-1.5 0zM7.405 3.308a.75.75 0 10-1.293 1.062l.93 1.86 1.86-.93a.75.75 0 10-1.063-1.293l-1.86.93-.93-1.86a.75.75 0 00-1.293-1.062l-.93 1.86-1.86-.93a.75.75 0 00-1.063 1.293l1.86.93-.93 1.86a.75.75 0 101.063 1.293l.93-1.86 1.86.93a.75.75 0 101.293-1.063l-1.86-.93.93-1.86a.75.75 0 001.293 1.062l.93-1.86 1.86.93a.75.75 0 101.063-1.293l-1.86-.93.93-1.86a.75.75 0 10-1.293-1.062z" clipRule="evenodd"/></svg>}
            color="purple"
          />
          <StatCard
            label="Followers"
            value={stats.followers}
            icon={<svg className="w-8 h-8" fill="currentColor" viewBox="0 0 16 16"><path d="M8 8a3 3 0 100-6 3 3 0 000 6zm0 7a5 5 0 01-5-5V8.5a2.5 2.5 0 015 0v1.5a5 5 0 01-5 5zM13 8a3 3 0 100-6 3 3 0 000 6zm0 7a5 5 0 01-5-5V8.5a2.5 2.5 0 015 0v1.5a5 5 0 01-5 5z"/></svg>}
            color="green"
          />
          <StatCard
            label="Following"
            value={stats.following}
            icon={<svg className="w-8 h-8" fill="currentColor" viewBox="0 0 16 16"><path fillRule="evenodd" d="M13.5 14.25A2.25 2.25 0 0111.25 12H4.75a2.25 2.25 0 010-4.5H11a2.25 2.25 0 012.25 2.25V14.25zm-2.25-8.25a.75.75 0 00-1.5 0V7.5H5.75a.75.75 0 000 1.5h4.25v4.25a.75.75 0 001.5 0V9H12.75a.75.75 0 000-1.5H8.5V6z" clipRule="evenodd"/></svg>}
            color="pink"
          />
        </div>

        {/* Contribution Calendar */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 mb-8">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">Contribution Calendar</h3>
          <ContributionCalendar contributions={contributions} />
        </div>

        {/* Languages & Top Repos */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">Top Repositories</h3>
              <TopRepos repos={topRepos} />
            </div>
          </div>
          <div>
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">Languages</h3>
              <LanguageChart languages={languages} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-zinc-500 dark:text-zinc-400 text-sm py-8">
          <p>Data from <a href="https://api.github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">GitHub API</a> • Built with Next.js & Tailwind CSS</p>
        </footer>
      </main>
    </div>
  );
}