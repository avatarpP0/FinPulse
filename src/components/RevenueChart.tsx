import { useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RevenuePoint } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatCurrency } from '../utils/formatters';

interface RevenueChartProps {
  data: RevenuePoint[];
  periodLabel: string;
  isDark: boolean;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    dataKey?: string;
    name?: string;
    value?: number;
    color?: string;
  }>;
  label?: string;
}

function RevenueTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 shadow-md dark:border-slate-700 dark:bg-slate-900">
      <p className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
        {label}
      </p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div
            key={entry.dataKey}
            className="flex items-center justify-between gap-5 text-xs"
          >
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
                aria-hidden="true"
              />
              {entry.name}
            </span>
            <span
              dir="ltr"
              className="font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100"
            >
              {formatCurrency(entry.value ?? 0)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RevenueChart({ data, periodLabel, isDark }: RevenueChartProps) {
  const { t } = useLanguage();
  const [showPrior, setShowPrior] = useState(true);
  const [showExpenses, setShowExpenses] = useState(false);
  const [showProfit, setShowProfit] = useState(false);

  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const tickColor = isDark ? '#94A3B8' : '#64748B';
  const revenueColor = isDark ? '#3B82F6' : '#2563EB';
  const priorColor = isDark ? '#64748B' : '#94A3B8';
  const expensesColor = isDark ? '#F59E0B' : '#D97706';
  const profitColor = isDark ? '#34D399' : '#059669';

  const totalRevenue = data.reduce((sum, pt) => sum + pt.revenue, 0);
  const totalProfit = data.reduce((sum, pt) => sum + pt.netProfit, 0);

  return (
    <section className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t('revenueTrend')}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {periodLabel}
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span
              dir="ltr"
              className="inline-block font-mono tabular-nums text-slate-700 dark:text-slate-300"
            >
              {formatCurrency(totalRevenue)}
            </span>{' '}
            {t('gross')}
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span
              dir="ltr"
              className="inline-block font-mono tabular-nums text-slate-700 dark:text-slate-300"
            >
              {formatCurrency(totalProfit)}
            </span>{' '}
            {t('net')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowPrior((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              showPrior
                ? 'border-slate-300 bg-slate-100 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                : 'border-slate-200 text-slate-500 hover:text-slate-700 dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            aria-pressed={showPrior}
          >
            <span className="h-1.5 w-3 rounded-xs bg-slate-400" aria-hidden="true" />
            {t('priorPeriod')}
          </button>

          <button
            type="button"
            onClick={() => setShowExpenses((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              showExpenses
                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                : 'border-slate-200 text-slate-500 hover:text-slate-700 dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            aria-pressed={showExpenses}
          >
            <span className="h-1.5 w-3 rounded-xs bg-amber-500" aria-hidden="true" />
            {t('expensesSeries')}
          </button>

          <button
            type="button"
            onClick={() => setShowProfit((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              showProfit
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'border-slate-200 text-slate-500 hover:text-slate-700 dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            aria-pressed={showProfit}
          >
            <span className="h-1.5 w-3 rounded-xs bg-emerald-500" aria-hidden="true" />
            {t('netProfit')}
          </button>
        </div>
      </div>

      <div className="mt-5 h-[280px] w-full" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 12, left: -6, bottom: 0 }}
          >
            <CartesianGrid
              stroke={gridColor}
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="period"
              axisLine={false}
              tickLine={false}
              tick={{ fill: tickColor, fontSize: 12 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: tickColor, fontSize: 12 }}
              tickFormatter={(value: number) => formatCurrency(value, true)}
              width={54}
            />
            <Tooltip
              content={<RevenueTooltip />}
              cursor={{ stroke: isDark ? '#334155' : '#CBD5E1', strokeWidth: 1 }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              name={t('revenueSeries')}
              stroke={revenueColor}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 2, stroke: isDark ? '#0F172A' : '#FFFFFF' }}
            />
            {showPrior && (
              <Line
                type="monotone"
                dataKey="previousPeriod"
                name={t('priorPeriod')}
                stroke={priorColor}
                strokeWidth={1.75}
                strokeDasharray="5 4"
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
            )}
            {showExpenses && (
              <Line
                type="monotone"
                dataKey="expenses"
                name={t('expensesSeries')}
                stroke={expensesColor}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2, stroke: isDark ? '#0F172A' : '#FFFFFF' }}
              />
            )}
            {showProfit && (
              <Line
                type="monotone"
                dataKey="netProfit"
                name={t('netProfit')}
                stroke={profitColor}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 2, stroke: isDark ? '#0F172A' : '#FFFFFF' }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
