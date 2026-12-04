import { NextResponse } from 'next/server';
import { PORTFOLIO_CONTENT } from '@/data/portfolio';

export const dynamic = 'force-dynamic';

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  tooltip: string;
}

export interface ContributionsPayload {
  username: string;
  profileUrl: string;
  totalContributions: number;
  activeDays: number;
  currentStreak: number;
  days: ContributionDay[];
  fetchedAt: string;
}

function getGitHubUsername(): string {
  const url = PORTFOLIO_CONTENT.personal.socials.github;
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split('/').filter(Boolean)[0];
    return segment || 'KrishnaTerminalOpen';
  } catch {
    return 'KrishnaTerminalOpen';
  }
}

function parseAttribute(tag: string, attr: string): string {
  const match = tag.match(new RegExp(`${attr}=["']([^"']*)["']`, 'i'));
  return match ? match[1] : '';
}

function parseContributionCount(tooltipText: string): number {
  const trimmed = tooltipText.trim();
  if (!trimmed || /^no\s+contributions?/i.test(trimmed)) return 0;
  const match = trimmed.match(/^([\d,]+)\s+contributions?/i);
  if (!match) return 0;
  const parsed = Number.parseInt(match[1].replace(/,/g, ''), 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

function computeCurrentStreak(days: ContributionDay[]): number {
  if (days.length === 0) return 0;
  let idx = days.length - 1;
  // If today has 0 commits so far, check streak ending yesterday
  if (days[idx].count === 0 && idx > 0 && days[idx - 1].count > 0) {
    idx -= 1;
  }
  let streak = 0;
  while (idx >= 0 && days[idx].count > 0) {
    streak += 1;
    idx -= 1;
  }
  return streak;
}

export async function GET() {
  const username = getGitHubUsername();
  const profileUrl = `https://github.com/${username}`;

  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
      cache: 'no-store',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PortfolioContributionsBot/1.0)',
        Accept: 'text/html',
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `GitHub returned status ${res.status}` },
        { status: 502 }
      );
    }

    const html = await res.text();

    // Parse tooltip map: for="<cell-id>" -> tooltip text
    const tooltipMap = new Map<string, string>();
    const tooltipRegex = /<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/gi;
    let tipMatch: RegExpExecArray | null;
    while ((tipMatch = tooltipRegex.exec(html)) !== null) {
      const targetId = parseAttribute(tipMatch[1], 'for');
      const text = tipMatch[2].replace(/\s+/g, ' ').trim();
      if (targetId && text) {
        tooltipMap.set(targetId, text);
      }
    }

    // Parse each day cell
    const days: ContributionDay[] = [];
    const cellRegex = /<td\b([^>]*)>/gi;
    let cellMatch: RegExpExecArray | null;
    while ((cellMatch = cellRegex.exec(html)) !== null) {
      const attrs = cellMatch[1];
      const date = parseAttribute(attrs, 'data-date');
      if (!date) continue;

      const id = parseAttribute(attrs, 'id');
      const rawLevel = Number.parseInt(parseAttribute(attrs, 'data-level') || '0', 10);
      const level = (Math.min(4, Math.max(0, Number.isFinite(rawLevel) ? rawLevel : 0)) as
        | 0
        | 1
        | 2
        | 3
        | 4);

      const tooltip =
        (id ? tooltipMap.get(id) : undefined) ||
        (level === 0 ? `No contributions on ${date}.` : `Contributions recorded on ${date}.`);
      const count = parseContributionCount(tooltip);

      days.push({
        date,
        count: count > 0 ? count : level > 0 ? level : 0,
        level,
        tooltip,
      });
    }

    days.sort((a, b) => a.date.localeCompare(b.date));

    const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
    const parsedTotal = totalMatch
      ? Number.parseInt(totalMatch[1].replace(/,/g, ''), 10)
      : NaN;
    const summedTotal = days.reduce((acc, day) => acc + day.count, 0);

    const totalContributions = Number.isFinite(parsedTotal) ? parsedTotal : summedTotal;
    const activeDays = days.filter((d) => d.count > 0 || d.level > 0).length;
    const currentStreak = computeCurrentStreak(days);

    const payload: ContributionsPayload = {
      username,
      profileUrl,
      totalContributions,
      activeDays,
      currentStreak,
      days,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to fetch GitHub contributions right now.' },
      { status: 500 }
    );
  }
}
