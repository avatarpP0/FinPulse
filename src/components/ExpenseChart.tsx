import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ExpenseCategory } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatCurrency } from '../utils/formatters';

interface ExpenseChartProps {
  data: ExpenseCategory[];
  isDark: boolean;
  selectedCategory: string | null;
  onSelectCategory?: (category: string | null) => void;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload?: ExpenseCategory & { displayCategory: string };
  }>;
  actualLabel: string;
  budgetLabel: string;
  varianceLabel: string;
}

function ExpenseTooltip({
  active,
  payload,
  actualLabel,
  budgetLabel,
  varianceLabel,
}: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload;
  const variance = item ? item.actual - item.budget : 0;

  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 shadow-md dark:border-slate-700 dark:bg-slate-900">
      <p className="mb-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
        {item?.displayCategory}
      </p>
      {item && (
        <div className="space-y-1 text-xs">
          <div className="flex items-center justify-between gap-5">
            <span className="text-slate-600 dark:text-slate-300">{actualLabel}</span>
            <span
              dir="ltr"
              className="font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100"
            >
              {formatCurrency(item.actual)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-5">
            <span className="text-slate-600 dark:text-slate-300">{budgetLabel}</span>
            <span
              dir="ltr"
              className="font-mono text-slate-700 tabular-nums dark:text-slate-300"
            >
              {formatCurrency(item.budget)}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between gap-5 border-t border-slate-100 pt-1 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400">{varianceLabel}</span>
            <span
              dir="ltr"
              className={`font-mono font-medium tabular-nums ${
                variance <= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {variance > 0 ? '+' : ''}
              {formatCurrency(variance)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ExpenseChart({
  data,
  isDark,
  selectedCategory,
  onSelectCategory,
}: ExpenseChartProps) {
  const { t, categoryLabel } = useLanguage();
  const [compareBudget, setCompareBudget] = useState(true);

  const gridColor = isDark ? '#1E293B' : '#E2E8F0';
  const tickColor = isDark ? '#94A3B8' : '#64748B';
  const actualColor = isDark ? '#3B82F6' : '#2563EB';
  const actualMuted = isDark ? '#1E3A5F' : '#BFDBFE';
  const budgetColor = isDark ? '#334155' : '#CBD5E1';

  const chartData = data.map((d) => ({
    ...d,
    displayCategory: categoryLabel(d.category),
  }));

  const totalActual = data.reduce((sum, d) => sum + d.actual, 0);
  const totalBudget = data.reduce((sum, d) => sum + d.budget, 0);
  const utilization = Math.round((totalActual / totalBudget) * 100);

  return (
    <section className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t('expenseBreakdown')}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            <span
              dir="ltr"
              className="inline-block font-mono tabular-nums text-slate-700 dark:text-slate-300"
            >
              {formatCurrency(totalActual)}
            </span>{' '}
            {t('spent')}
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span dir="ltr" className="inline-block font-mono tabular-nums">
              {utilization}%
            </span>{' '}
            {t('ofBudget')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCompareBudget((v) => !v)}
          className={`self-start inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
            compareBudget
              ? 'border-slate-300 bg-slate-100 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
              : 'border-slate-200 text-slate-500 hover:text-slate-700 dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
          aria-pressed={compareBudget}
        >
          <span
            className="h-2.5 w-2.5 rounded-xs bg-slate-300 dark:bg-slate-600"
            aria-hidden="true"
          />
          {t('vsBudget')}
        </button>
      </div>

      <div className="mt-5 h-[280px] w-full" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 8, right: 8, left: -6, bottom: 0 }}
            barGap={4}
          >
            <CartesianGrid
              stroke={gridColor}
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="displayCategory"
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
              width={50}
            />
            <Tooltip
              content={
                <ExpenseTooltip
                  actualLabel={t('actual')}
                  budgetLabel={t('budget')}
                  varianceLabel={t('variance')}
                />
              }
              cursor={{
                fill: isDark ? 'rgba(30, 41, 59, 0.45)' : 'rgba(241, 245, 249, 0.8)',
              }}
            />
            {compareBudget && (
              <Bar
                dataKey="budget"
                name={t('budget')}
                fill={budgetColor}
                radius={[4, 4, 0, 0]}
                maxBarSize={24}
              />
            )}
            <Bar
              dataKey="actual"
              name={t('actual')}
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
              className={onSelectCategory ? 'cursor-pointer' : undefined}
              onClick={(barData) => {
                if (!onSelectCategory) return;
                const payload = barData?.payload as { category?: string } | undefined;
                const clicked = payload?.category;
                if (!clicked) return;
                onSelectCategory(selectedCategory === clicked ? null : clicked);
              }}
            >
              {chartData.map((entry) => {
                const isSelected =
                  !selectedCategory || selectedCategory === entry.category;
                return (
                  <Cell
                    key={entry.category}
                    fill={isSelected ? actualColor : actualMuted}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {onSelectCategory && (
        <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
          {selectedCategory ? (
            <>
              {t('filteredTo')}{' '}
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {categoryLabel(selectedCategory)}
              </span>
              .{' '}
              <button
                type="button"
                onClick={() => onSelectCategory(null)}
                className="text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
              >
                {t('clearFilter')}
              </button>
            </>
          ) : (
            t('clickBarHint')
          )}
        </p>
      )}
    </section>
  );
}
