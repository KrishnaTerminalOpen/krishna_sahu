/**
 * PROJECTS DATA SOURCE OF TRUTH
 * Single array powering the 03 / Works index list, CommandPalette, and CaseStudyModal.
 * User-added projects can be appended directly to `PROJECTS` using the `Project` shape below.
 */

export const PROJECT_CATEGORIES = [
  'All',
  'Machine Learning',
  'Data Science',
  'Data Analytics',
  'Web Development',
] as const;

export type ProjectCategory = Exclude<(typeof PROJECT_CATEGORIES)[number], 'All'>;
export type ProjectFilterCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  id: string;
  slug: string;
  number: string;
  name: string;
  title: string;
  category: ProjectCategory;
  year: string;
  metricShort: string;
  metricLabel: string;
  metric: string;
  spark: number[];
  description: string;
  problem?: string;
  methodology?: string;
  results?: string;
  tech: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const DEFAULT_SPARK: number[] = [10, 14, 12, 18, 16, 22];

export const PROJECTS: Project[] = [
  {
    id: 'spendwise',
    slug: 'spendwise',
    number: '01',
    name: 'SpendWise',
    title: 'SpendWise — Intelligent Personal Finance Operating System',
    category: 'Web Development',
    year: '2026',
    metricShort: '10+',
    metricLabel: 'core modules',
    metric: 'Full-Stack · Hybrid ML + Offline PWA',
    spark: [12, 15, 14, 18, 20, 22],
    description:
      'Full-stack, offline-capable personal finance web app built with Python (Flask), Turso LibSQL/SQLite, hybrid TF-IDF + Naive Bayes categorization, Gemini AI assistant, and OpenAPI 3.0.',
    problem:
      'Personal finance tracking across bank, cash, wallet, and credit accounts often lacks automated expense categorization, offline reliability, group bill splitting, and proactive overspending forecasts in one unified platform.',
    methodology:
      'Built a multi-tenant Flask 3.x backend with Turso LibSQL / SQLite3, an offline-first PWA service worker sync queue, RFC 6238 TOTP 2FA & CSRF security hardening, Gemini function-calling Q&A + receipt vision OCR, and a pure-Python hybrid TF-IDF Multinomial Naive Bayes categorizer.',
    results:
      'Delivered 10 integrated modules—executive net-worth analytics, day-of-week budget forecasting, anomaly detection, Splitwise-style minimum-transaction settlement with UPI deep links, a What-If simulator, and Swagger OpenAPI 3.0 docs—deployed live on Vercel.',
    tech: ['Python', 'Flask', 'Turso LibSQL', 'SQLite', 'Gemini API', 'Chart.js', 'PWA', 'Docker'],
    repoUrl: 'https://github.com/KrishnaTerminalOpen/expenditure-tracker-',
    liveUrl: 'https://myspendwise-app.vercel.app',
    image: '/projects/spendwise.jpg',
  },
];

function sanitizeSpark(values?: number[]): number[] {
  if (!Array.isArray(values) || values.length === 0) {
    return DEFAULT_SPARK;
  }
  const normalized = values.slice(0, 6).map((val) => {
    const num = Number(val);
    if (!Number.isFinite(num)) return 12;
    return Math.min(22, Math.max(8, Math.round(num)));
  });
  while (normalized.length < 6) {
    normalized.push(DEFAULT_SPARK[normalized.length] ?? 12);
  }
  return normalized;
}

/**
 * Normalizes any project record (including user-added projects) with safe defaults
 * and auto-generates the two-digit index number from its position when omitted.
 */
export function normalizeProject(
  input: Partial<Project> & Pick<Project, 'id' | 'title' | 'category'>,
  index = 0
): Project {
  const shortName = input.name?.trim() || input.title.split(':')[0].trim() || input.title;
  const fullMetric = input.metric?.trim() || '';
  const firstSegment = fullMetric.split('·')[0]?.trim() || '';
  const fallbackTokens = firstSegment.split(/\s+/);

  return {
    id: input.id,
    slug: input.slug?.trim() || input.id,
    number: input.number?.trim() || String(index + 1).padStart(2, '0'),
    name: shortName,
    title: input.title,
    category: input.category,
    year: input.year?.trim() || String(new Date().getFullYear()),
    metricShort: input.metricShort?.trim() || fallbackTokens[0] || '—',
    metricLabel:
      input.metricLabel?.trim() || fallbackTokens.slice(1).join(' ').toLowerCase() || 'metric',
    metric: fullMetric,
    spark: sanitizeSpark(input.spark),
    description: input.description?.trim() || '',
    problem: input.problem?.trim() || '',
    methodology: input.methodology?.trim() || '',
    results: input.results?.trim() || '',
    tech: Array.isArray(input.tech) ? input.tech.filter(Boolean) : [],
    repoUrl: input.repoUrl?.trim() || '',
    liveUrl: input.liveUrl?.trim() || '',
    image: input.image?.trim() || '',
  };
}
