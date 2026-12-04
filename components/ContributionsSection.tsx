'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/portfolio';
import { SectionHeader } from './SectionHeader';
import type { ContributionDay, ContributionsPayload } from '@/app/api/contributions/route';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-foreground/[0.06] dark:bg-white/[0.05] border border-foreground/[0.06] dark:border-white/[0.05]',
  1: 'bg-[#9be9a8] dark:bg-[#0e4429] border border-black/5 dark:border-white/5',
  2: 'bg-[#40c463] dark:bg-[#006d32] border border-black/5 dark:border-white/5',
  3: 'bg-[#30a14e] dark:bg-[#26a641] border border-black/5 dark:border-white/5',
  4: 'bg-[#216e39] dark:bg-[#39d353] border border-black/5 dark:border-white/5',
};

interface WeekColumn {
  days: (ContributionDay | null)[];
  monthLabel?: string;
}

function buildWeeks(days: ContributionDay[]): WeekColumn[] {
  if (days.length === 0) return [];

  const weeks: WeekColumn[] = [];
  const firstDate = new Date(`${days[0].date}T00:00:00Z`);
  const startOffset = firstDate.getUTCDay(); // 0 = Sun ... 6 = Sat

  let currentWeek: (ContributionDay | null)[] = Array(startOffset).fill(null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push({ days: currentWeek });
  }

  let lastMonth = -1;
  for (let i = 0; i < weeks.length; i++) {
    const firstValidDay = weeks[i].days.find((d): d is ContributionDay => d !== null);
    if (!firstValidDay) continue;
    const monthIdx = Number.parseInt(firstValidDay.date.slice(5, 7), 10) - 1;
    if (monthIdx !== lastMonth) {
      // Avoid crowding consecutive month labels on the leading partial week
      if (i === 0 && weeks.length > 1) {
        const nextValid = weeks[1].days.find((d): d is ContributionDay => d !== null);
        const nextMonth = nextValid ? Number.parseInt(nextValid.date.slice(5, 7), 10) - 1 : -1;
        if (nextMonth !== monthIdx) {
          lastMonth = monthIdx;
          continue;
        }
      }
      weeks[i].monthLabel = MONTH_NAMES[monthIdx] ?? '';
      lastMonth = monthIdx;
    }
  }

  return weeks;
}

export function ContributionsSection() {
  const { personal } = PORTFOLIO_CONTENT;
  const [data, setData] = useState<ContributionsPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);
  const lastFetchRef = useRef<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const fetchContributions = useCallback(async (manual = false) => {
    const now = Date.now();
    if (!manual && now - lastFetchRef.current < 15000) return;
    lastFetchRef.current = now;

    if (manual) {
      setIsRefreshing(true);
    }

    try {
      const res = await fetch('/api/contributions', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Status ${res.status}`);
      }
      const json = (await res.json()) as ContributionsPayload;
      setData(json);
      setError(null);
    } catch {
      setError('Could not load live GitHub contributions.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchContributions(true);

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        fetchContributions(false);
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    return () => {
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [fetchContributions]);

  const weeks = useMemo(() => buildWeeks(data?.days ?? []), [data?.days]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el && weeks.length > 0) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [weeks.length]);

  return (
    <section
      id="contributions"
      className="pt-8 sm:pt-10 pb-8 sm:pb-10 border-b border-border scroll-mt-20"
    >
      <SectionHeader
        title="Contributions"
        labelClassName="text-lg sm:text-xl"
        className="mb-5 pb-3"
        rightAction={
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm text-accent hover:text-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            <span>{personal.socials.githubHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        }
      />

      <div className="rounded-xl border border-border bg-surface p-4 sm:p-5">
        {/* Top Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {isLoading && !data ? (
              <div className="h-5 w-52 rounded bg-surface-elevated animate-pulse" />
            ) : error && !data ? (
              <span className="font-mono text-xs text-muted">{error}</span>
            ) : (
              <>
                <span className="font-mono text-sm sm:text-base text-foreground font-medium tabular-nums">
                  {data?.totalContributions.toLocaleString()} contributions
                </span>
                <span className="font-mono text-xs text-muted">in the last year</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] text-muted">
            {data && (
              <>
                <span className="hidden sm:inline tabular-nums">
                  {data.activeDays} active days
                </span>
                <span className="hidden sm:inline text-border" aria-hidden="true">·</span>
                <span className="hidden sm:inline tabular-nums">
                  {data.currentStreak}d streak
                </span>
              </>
            )}
            <button
              type="button"
              onClick={() => fetchContributions(true)}
              disabled={isRefreshing}
              aria-label="Refresh GitHub contributions"
              title="Refresh live GitHub contributions"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border bg-surface-elevated/50 text-muted hover:text-foreground hover:border-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3 h-3 ${isRefreshing ? 'animate-spin text-accent' : ''}`}
                aria-hidden="true"
              />
              <span>Live</span>
            </button>
          </div>
        </div>

        {/* Contribution Heatmap */}
        {isLoading && !data ? (
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-[3px] min-w-full">
              {Array.from({ length: 53 }).map((_, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {Array.from({ length: 7 }).map((__, dIdx) => (
                    <span
                      key={dIdx}
                      className="w-[11px] h-[11px] rounded-[2px] bg-foreground/[0.06] dark:bg-white/[0.05] animate-pulse"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ) : error && !data ? (
          <div className="py-6 text-center space-y-2">
            <p className="font-mono text-xs text-muted">{error}</p>
            <button
              type="button"
              onClick={() => fetchContributions(true)}
              className="px-3 py-1.5 rounded-md border border-border bg-surface-elevated text-xs font-mono text-foreground hover:border-accent transition-colors"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <div ref={scrollContainerRef} className="overflow-x-auto pb-1">
              <div className="inline-flex flex-col min-w-max">
                {/* Month labels */}
                <div className="flex items-center pl-8 mb-1.5 font-mono text-[10px] text-muted select-none">
                  {weeks.map((week, idx) => (
                    <div key={idx} className="w-[14px] lg:w-[16px] shrink-0 overflow-visible">
                      {week.monthLabel ? <span>{week.monthLabel}</span> : null}
                    </div>
                  ))}
                </div>

                <div className="flex items-start">
                  {/* Weekday labels */}
                  <div className="flex flex-col gap-[3px] pr-2 font-mono text-[10px] text-muted select-none leading-[11px] lg:leading-[13px] w-8 shrink-0">
                    <span className="h-[11px] lg:h-[13px]" />
                    <span className="h-[11px] lg:h-[13px]">Mon</span>
                    <span className="h-[11px] lg:h-[13px]" />
                    <span className="h-[11px] lg:h-[13px]">Wed</span>
                    <span className="h-[11px] lg:h-[13px]" />
                    <span className="h-[11px] lg:h-[13px]">Fri</span>
                    <span className="h-[11px] lg:h-[13px]" />
                  </div>

                  {/* Week columns */}
                  <div
                    className="flex gap-[3px]"
                    role="grid"
                    aria-label="GitHub contribution calendar"
                    onMouseLeave={() => setActiveDay(null)}
                  >
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]" role="row">
                        {week.days.map((day, dIdx) =>
                          day ? (
                            <button
                              key={day.date}
                              type="button"
                              role="gridcell"
                              title={day.tooltip}
                              aria-label={day.tooltip}
                              onMouseEnter={() => setActiveDay(day)}
                              onFocus={() => setActiveDay(day)}
                              onClick={() => setActiveDay(day)}
                              className={`w-[11px] h-[11px] lg:w-[13px] lg:h-[13px] rounded-[2px] transition-transform duration-100 hover:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent ${LEVEL_CLASSES[day.level]}`}
                            />
                          ) : (
                            <span
                              key={`empty-${wIdx}-${dIdx}`}
                              className="w-[11px] h-[11px] lg:w-[13px] lg:h-[13px]"
                              aria-hidden="true"
                            />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Readout + Legend */}
            <div className="mt-3 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-muted">
              <span className="truncate max-w-full">
                {activeDay ? activeDay.tooltip : 'Synced live with GitHub · Hover any square for details'}
              </span>

              <div className="flex items-center gap-1.5 shrink-0 select-none">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className={`w-[10px] h-[10px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
                    aria-hidden="true"
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
