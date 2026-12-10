'use client';

interface LanguageChartProps {
  languages: Record<string, number>;
}

export default function LanguageChart({ languages }: LanguageChartProps) {
  const entries = Object.entries(languages).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((sum, [, count]) => sum + count, 0);
  const topLanguages = entries.slice(0, 8);
  const otherCount = entries.slice(8).reduce((sum, [, count]) => sum + count, 0);
  const displayData: Array<[string, number]> = otherCount > 0 ? [...topLanguages, ['Other', otherCount]] : topLanguages;

  const colors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
    '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1',
  ];

  const maxCount = Math.max(...displayData.map(([, count]) => count));

  return (
    <div className="space-y-3">
      {displayData.map(([lang, count], i) => {
        const percentage = ((count / total) * 100).toFixed(1);
        const width = (count / maxCount) * 100;
        return (
          <div key={lang} className="group">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="font-medium text-zinc-700 dark:text-zinc-300 truncate pr-2">{lang}</span>
              <span className="text-zinc-500 dark:text-zinc-400 whitespace-nowrap">{percentage}%</span>
            </div>
            <div className="relative h-3 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{
                  width: `${width}%`,
                  backgroundColor: colors[i % colors.length],
                }}
                role="progressbar"
                aria-valuenow={Number(percentage)}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}