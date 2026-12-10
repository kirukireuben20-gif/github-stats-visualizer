'use client';

import React from 'react';

interface ContributionCalendarProps {
  contributions: Record<string, number>;
  year?: number;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function ContributionCalendar({ contributions, year = new Date().getFullYear() }: ContributionCalendarProps) {
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year + 1, 0, 1);
  const daysInYear = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));

  const getColor = (count: number) => {
    if (count === 0) return 'bg-zinc-200 dark:bg-zinc-800';
    if (count <= 3) return 'bg-green-300 dark:bg-green-800';
    if (count <= 6) return 'bg-green-400 dark:bg-green-700';
    if (count <= 9) return 'bg-green-500 dark:bg-green-600';
    return 'bg-green-600 dark:bg-green-500';
  };

  const cells: React.ReactNode[] = [];
  const firstDayOfYear = startDate.getDay(); // 0 = Sunday
  const startOffset = firstDayOfYear;

  // Add empty cells for days before Jan 1
  for (let i = 0; i < startOffset; i++) {
    cells.push(<div key={`empty-${i}`} className="w-3 h-3 rounded-sm" />);
  }

  // Add cells for each day of the year
  for (let day = 0; day < daysInYear; day++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];
    const count = contributions[dateStr] || 0;

    cells.push(
      <div
        key={dateStr}
        className={`w-3 h-3 rounded-sm transition-colors hover:scale-150 hover:z-10 ${getColor(count)}`}
        title={`${dateStr}: ${count} contributions`}
      />
    );
  }

  // Calculate month label positions (first day of each month)
  const monthPositions: { month: string; index: number }[] = [];
  for (let month = 0; month < 12; month++) {
    const firstOfMonth = new Date(year, month, 1);
    const dayOfYear = Math.floor((firstOfMonth.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const weekIndex = Math.floor((dayOfYear + startOffset) / 7);
    monthPositions.push({ month: MONTHS[month], index: weekIndex });
  }

  return (
    <div className="overflow-x-auto">
      <svg width="100%" height="160" className="block">
        {/* Month labels */}
        {monthPositions.map(({ month, index }) => (
          <text
            key={month}
            x={index * 17 + 30}
            y="12"
            className="text-[10px] fill-zinc-500 dark:fill-zinc-400"
            textAnchor="middle"
          >
            {month}
          </text>
        ))}

        {/* Day labels (Mon, Wed, Fri) */}
        {['Mon', 'Wed', 'Fri'].map((day, i) => (
          <text
            key={day}
            x="5"
            y={30 + i * 34 + 10}
            className="text-[10px] fill-zinc-500 dark:fill-zinc-400"
            textAnchor="end"
            dominantBaseline="middle"
          >
            {day}
          </text>
        ))}

        {/* Grid cells */}
        <g transform="translate(25, 20)">
          {cells.map((cell, i) => {
            const week = Math.floor(i / 7);
            const dayOfWeek = i % 7;
            return (
              <g key={i} transform={`translate(${week * 17}, ${dayOfWeek * 17})`}>
                {React.isValidElement(cell) ? React.cloneElement(cell as React.ReactElement<any>, {}) : cell}
              </g>
            );
          })}
        </g>

        {/* Legend */}
        <g transform="translate(25, 145)">
          <text x="0" y="0" className="text-[10px] fill-zinc-500 dark:fill-zinc-400">Less</text>
          {[0, 1, 2, 3].map((level) => (
            <rect
              key={level}
              x={40 + level * 14}
              y="-8"
              width="11"
              height="11"
              rx="2"
              className={[
                'bg-zinc-200 dark:bg-zinc-800',
                'bg-green-300 dark:bg-green-800',
                'bg-green-400 dark:bg-green-700',
                'bg-green-500 dark:bg-green-600',
              ][level]}
            />
          ))}
          <text x="100" y="0" className="text-[10px] fill-zinc-500 dark:fill-zinc-400">More</text>
        </g>
      </svg>
    </div>
  );
}