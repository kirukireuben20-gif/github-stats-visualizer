'use client';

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

interface TopReposProps {
  repos: Repo[];
}

export default function TopRepos({ repos }: TopReposProps) {
  const languageColors: Record<string, string> = {
    TypeScript: '#3178c6',
    JavaScript: '#f1e05a',
    Python: '#3572A5',
    Go: '#00ADD8',
    Rust: '#dea584',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Shell: '#89e051',
    Vue: '#41b883',
    Svelte: '#ff3e00',
    Java: '#b07219',
    C: '#555555',
    'C++': '#f34b7d',
    CSharp: '#178600',
    PHP: '#4F5D95',
    Ruby: '#701516',
    Swift: '#ffac45',
    Kotlin: '#A97BFF',
    Dart: '#00B4AB',
    Lua: '#000080',
    R: '#198CE7',
    Scala: '#c22d40',
  };

  return (
    <div className="space-y-4">
      {repos.map((repo) => (
        <a
          key={repo.full_name}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-colors"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {repo.name}
              </h3>
              {repo.description && (
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
                  {repo.description}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {repo.language && (
                  <span
                    className="inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400"
                    style={{ color: languageColors[repo.language] || '#6b7280' }}
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: languageColors[repo.language] || '#6b7280' }}
                    />
                    {repo.language}
                  </span>
                )}
                {repo.topics.length > 0 && (
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    {repo.topics.slice(0, 3).map((t) => `#${t}`).join(' ')}
                    {repo.topics.length > 3 && ` +${repo.topics.length - 3} more`}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16"><path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25zm0 2.445L6.615 5.5a.75.75 0 01-.564.41l-3.097.45 2.24 2.184a.75.75 0 01.216.664l-.528 3.084 2.769-1.456a.75.75 0 01.698 0l2.77 1.456-.53-3.084a.75.75 0 01.216-.664l2.24-2.183-3.096-.45a.75.75 0 01-.564-.41L8 2.694v.001z"/></svg>
                {repo.stargazers_count}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16"><path fillRule="evenodd" d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 101.5 0 .75.75 0 011.5 0 2.25 2.25 0 00-1.5 0zM7.405 3.308a.75.75 0 10-1.293 1.062l.93 1.86 1.86-.93a.75.75 0 10-1.063-1.293l-1.86.93-.93-1.86a.75.75 0 00-1.293-1.062l-.93 1.86-1.86-.93a.75.75 0 00-1.063 1.293l1.86.93-.93 1.86a.75.75 0 101.063 1.293l.93-1.86 1.86.93a.75.75 0 101.293-1.063l-1.86-.93.93-1.86a.75.75 0 001.293 1.062l.93-1.86 1.86.93a.75.75 0 001.063-1.293l-1.86-.93.93-1.86a.75.75 0 10-1.293-1.062z" clipRule="evenodd"/></svg>
                {repo.forks_count}
              </span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}