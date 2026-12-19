import { TrendingDown, TrendingUp } from 'lucide-react';
import { KpiMetric } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';

interface KpiCardProps {
  metric: KpiMetric;
}

function MiniSparkline({
  points,
  isPositiveTrend,
}: {
  points: number[];
  isPositiveTrend: boolean;
}) {
  const width = 76;
  const height = 28;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const pathD = points
    .map((val, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - 3 - ((val - min) / range) * (height - 6);
      return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path
        d={pathD}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={
          isPositiveTrend
            ? 'text-blue-600 dark:text-blue-400'
            : 'text-rose-500 dark:text-rose-400'
        }
      />
    </svg>
  );
}

const SUBTITLE_KEY_MAP = {
  'vs prior 30 days': 'vsPrior30',
  'vs prior quarter': 'vsPriorQuarter',
  'avg quarterly pace': 'avgQuarterlyPace',
  'vs prior year': 'vsPriorYear',
  'trailing 12m avg': 'trailing12Avg',
} as const;

export function KpiCard({ metric }: KpiCardProps) {
  const { t, kpiLabel } = useLanguage();
  const isUp = metric.delta >= 0;
  const isFavorable = metric.positiveIsGood ? isUp : !isUp;
  const TrendIcon = isUp ? TrendingUp : TrendingDown;
  const subtitleKey =
    SUBTITLE_KEY_MAP[metric.subtitle as keyof typeof SUBTITLE_KEY_MAP];

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {kpiLabel(metric.id)}
        </p>
        <MiniSparkline points={metric.sparkline} isPositiveTrend={isFavorable} />
      </div>

      <div className="mt-3">
        <p
          dir="ltr"
          className="inline-block font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-slate-50 sm:text-[26px]"
        >
          {metric.value}
        </p>

        <div className="mt-2.5 flex items-center gap-2 text-xs">
          <span
            dir="ltr"
            className={`inline-flex items-center gap-1 font-medium tabular-nums ${
              isFavorable
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            <TrendIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {metric.deltaLabel}
          </span>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            ·
          </span>
          <span className="truncate text-slate-500 dark:text-slate-400">
            {subtitleKey ? t(subtitleKey) : metric.subtitle}
          </span>
        </div>
      </div>
    </article>
  );
}
