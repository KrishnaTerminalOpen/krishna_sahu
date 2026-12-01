/**
 * PROJECTS DATA SOURCE OF TRUTH
 * Single array powering the 03 / Projects index list, category filters, CommandPalette, and CaseStudyModal.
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
    id: 'auravision',
    slug: 'auravision',
    number: '01',
    name: 'AuraVision',
    title: 'AuraVision: Real-Time Defect Detection',
    category: 'Machine Learning',
    year: '2024',
    metricShort: '98.4%',
    metricLabel: 'precision',
    metric: '98.4% Precision · 32ms Latency',
    spark: [10, 14, 13, 18, 20, 22],
    description:
      'Edge-deployable computer vision pipeline utilizing optimized YOLOv8 and PyTorch to classify manufacturing surface anomalies in real-time.',
    problem:
      'Manual visual inspection suffered an 18% false-negative rate, causing expensive assembly line recalls and inconsistent quality audits.',
    methodology:
      'Engineered a lightweight spatial-attention backbone with TensorRT quantization, trained on 45,000 augmented defect frames with sub-50ms constraints.',
    results:
      'Achieved 98.4% precision with 32ms inference latency per frame, reducing quality inspection overhead by 62%.',
    tech: ['PyTorch', 'YOLOv8', 'FastAPI', 'Docker', 'OpenCV'],
    repoUrl: 'https://github.com/krishnasahu/auravision',
    liveUrl: '',
    image: '',
  },
  {
    id: 'finsignal',
    slug: 'finsignal',
    number: '02',
    // TODO: Replace placeholder project name, title, metrics, spark, copy, tech, and URLs with your real project details.
    name: 'FinSignal',
    title: 'FinSignal: Market Sentiment & Signal Engine',
    category: 'Data Science',
    year: '2024',
    metricShort: '84.2%',
    metricLabel: 'F1',
    metric: '84.2% F1 · 1.2M Records/Day',
    spark: [9, 13, 17, 15, 21, 19],
    description:
      'Automated NLP system ingesting SEC filings, financial news, and earnings call transcripts to generate calibrated predictive sentiment signals.',
    problem:
      'Financial analysts were overwhelmed by hundreds of quarterly 10-K filings, delaying market reaction times and missing key inflection points.',
    methodology:
      'Fine-tuned a domain-adapted FinBERT model with temporal decay scoring and entity resolution over live RSS streams.',
    results:
      '84.2% directional F1 score while processing 1.2M textual items daily with under 500ms processing lag.',
    tech: ['Python', 'Transformers', 'spaCy', 'PostgreSQL', 'Next.js'],
    repoUrl: 'https://github.com/krishnasahu/finsignal',
    liveUrl: 'https://finsignal-demo.vercel.app',
    image: '/projects/finsignal.svg',
  },
  {
    id: 'pulsemetrics',
    slug: 'pulsemetrics',
    number: '03',
    // TODO: Replace placeholder project name, title, metrics, spark, copy, tech, and URLs with your real project details.
    name: 'PulseMetrics',
    title: 'PulseMetrics: Enterprise SaaS Churn Intelligence',
    category: 'Data Analytics',
    year: '2023',
    metricShort: '-40%',
    metricLabel: 'churn',
    metric: '40% Churn Drop · ROC-AUC 0.91',
    spark: [22, 19, 16, 13, 10, 8],
    description:
      'Predictive cohort analysis platform identifying early customer disengagement patterns through survival analysis and gradient boosting on 68 behavioral features.',
    problem:
      'A B2B SaaS platform was losing 6.5% monthly recurring revenue to undetected customer churn without early warning indicators.',
    methodology:
      'Formulated a time-varying hazard model tracking feature adoption velocity, support ticket cadence, and usage inflection curves.',
    results:
      'Enabled targeted proactive interventions that cut customer churn by 40% and preserved an estimated $140k in annual ARR.',
    tech: ['Python', 'XGBoost', 'Pandas', 'Streamlit', 'SQL'],
    repoUrl: 'https://github.com/krishnasahu/pulsemetrics',
    liveUrl: 'https://pulsemetrics-demo.vercel.app',
    image: '/projects/pulsemetrics.svg',
  },
  {
    id: 'synthetix',
    slug: 'synthetix',
    number: '04',
    // TODO: Replace placeholder project name, title, metrics, spark, copy, tech, and URLs with your real project details.
    name: 'Synthetix',
    title: 'Synthetix: Interactive Model Diagnostic Workbench',
    category: 'Web Development',
    year: '2023',
    metricShort: '15ms',
    metricLabel: 'render',
    metric: 'Sub-15ms · 100% Client-Side',
    spark: [20, 17, 14, 12, 10, 8],
    description:
      'Zero-dependency model evaluation workbench in Next.js and D3.js. Lets teams inspect confusion matrices, ROC curves, and thresholds on million-row sets directly in the browser.',
    problem:
      'Static Jupyter notebook plots hindered cross-functional collaboration and delayed stakeholder model sign-off.',
    methodology:
      'Developed a client-side D3 visualization workbench with Web Workers for real-time slicing and threshold tuning across million-row validation sets.',
    results:
      'Accelerated model auditing workflows by 3.5x across research teams and eliminated the need for external notebook hosting.',
    tech: ['Next.js', 'TypeScript', 'D3.js', 'WebAssembly', 'Tailwind CSS'],
    repoUrl: 'https://github.com/krishnasahu/synthetix',
    liveUrl: 'https://synthetix-demo.vercel.app',
    image: '/projects/synthetix.svg',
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
