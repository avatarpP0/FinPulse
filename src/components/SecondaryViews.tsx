import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Search,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  CUSTOMERS,
  CustomerAccount,
  ExpenseCategory,
  PLAN_BREAKDOWN,
  RevenuePoint,
} from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatCurrency, formatDate, formatNumber } from '../utils/formatters';
import { ExpenseChart } from './ExpenseChart';
import { RevenueChart } from './RevenueChart';

interface RevenueViewProps {
  data: RevenuePoint[];
  periodLabel: string;
  isDark: boolean;
}

export function RevenueView({ data, periodLabel, isDark }: RevenueViewProps) {
  const { t, isRtl, planLabel } = useLanguage();
  const totalMrr = PLAN_BREAKDOWN.reduce((sum, p) => sum + p.mrr, 0);
  const totalArr = totalMrr * 12;
  const totalAccounts = PLAN_BREAKDOWN.reduce((sum, p) => sum + p.customers, 0);
  const avgArpu = totalMrr / totalAccounts;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {t('revHeading')}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('revSub')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: t('mrrLabel'), value: formatCurrency(totalMrr), delta: '+14.2%' },
          { label: t('arrLabel'), value: formatCurrency(totalArr), delta: '+28.4%' },
          { label: t('nrrLabel'), value: '116.4%', delta: '+3.1%' },
          { label: t('arpuLabel'), value: formatCurrency(Math.round(avgArpu)), delta: '+6.8%' },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {item.label}
            </p>
            <div className="mt-3 flex items-baseline justify-between gap-2">
              <p
                dir="ltr"
                className="font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-slate-50"
              >
                {item.value}
              </p>
              <span
                dir="ltr"
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400"
              >
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                {item.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <RevenueChart data={data} periodLabel={periodLabel} isDark={isDark} />

      <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t('planMix')}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
                <th className={`px-6 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('planCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('customersCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('mrrCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('arpuCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('growthCol')}
                </th>
                <th className={`px-6 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('shareCol')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {PLAN_BREAKDOWN.map((row) => (
                <tr
                  key={row.plan}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/40"
                >
                  <td className="px-6 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                    {planLabel(row.plan)}
                  </td>
                  <td className={`px-4 py-3.5 font-mono tabular-nums text-slate-700 dark:text-slate-300 ${isRtl ? 'text-left' : 'text-right'}`}>
                    {formatNumber(row.customers)}
                  </td>
                  <td dir="ltr" className={`px-4 py-3.5 font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100 ${isRtl ? 'text-left' : 'text-right'}`}>
                    {formatCurrency(row.mrr)}
                  </td>
                  <td dir="ltr" className={`px-4 py-3.5 font-mono tabular-nums text-slate-600 dark:text-slate-300 ${isRtl ? 'text-left' : 'text-right'}`}>
                    {formatCurrency(row.arpu)}
                  </td>
                  <td dir="ltr" className={`px-4 py-3.5 font-mono font-medium tabular-nums text-emerald-700 dark:text-emerald-400 ${isRtl ? 'text-left' : 'text-right'}`}>
                    +{row.growth}%
                  </td>
                  <td className="px-6 py-3.5">
                    <div className={`flex items-center gap-2.5 ${isRtl ? 'justify-start' : 'justify-end'}`}>
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-blue-600 dark:bg-blue-500"
                          style={{ width: `${row.share}%` }}
                        />
                      </div>
                      <span dir="ltr" className="w-11 text-right font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                        {row.share.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

interface ExpensesViewProps {
  data: ExpenseCategory[];
  isDark: boolean;
}

export function ExpensesView({ data, isDark }: ExpensesViewProps) {
  const { t, isRtl, categoryLabel } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);

  const totalActual = data.reduce((sum, d) => sum + d.actual, 0);
  const totalBudget = data.reduce((sum, d) => sum + d.budget, 0);
  const remaining = totalBudget - totalActual;
  const overBudgetCount = data.filter((d) => d.actual > d.budget).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {t('expHeading')}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('expSub')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: t('totalSpend'), value: formatCurrency(totalActual) },
          { label: t('totalBudget'), value: formatCurrency(totalBudget) },
          {
            label: t('budgetRemaining'),
            value: formatCurrency(remaining),
            accent: remaining >= 0,
          },
          {
            label: t('overBudgetCats'),
            value: String(overBudgetCount),
            warn: overBudgetCount > 0,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {item.label}
            </p>
            <p
              dir="ltr"
              className={`mt-3 inline-block font-mono text-2xl font-semibold tracking-tight tabular-nums ${
                item.warn
                  ? 'text-amber-700 dark:text-amber-400'
                  : item.accent
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-900 dark:text-slate-50'
              }`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <ExpenseChart
        data={data}
        isDark={isDark}
        selectedCategory={selected}
        onSelectCategory={setSelected}
      />

      <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800 sm:px-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t('categorySummary')}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
                <th className={`px-6 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('categoryCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('ownerCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('actual')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('budget')}
                </th>
                <th className={`px-6 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('utilizationCol')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {data.map((row) => {
                const pct = Math.round((row.actual / row.budget) * 100);
                const over = row.actual > row.budget;
                return (
                  <tr
                    key={row.category}
                    className={`transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40 ${
                      selected === row.category
                        ? 'bg-blue-50/60 dark:bg-blue-950/25'
                        : ''
                    }`}
                  >
                    <td className="px-6 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                      {categoryLabel(row.category)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300">
                      {row.owner}
                    </td>
                    <td dir="ltr" className={`px-4 py-3.5 font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100 ${isRtl ? 'text-left' : 'text-right'}`}>
                      {formatCurrency(row.actual)}
                    </td>
                    <td dir="ltr" className={`px-4 py-3.5 font-mono tabular-nums text-slate-600 dark:text-slate-300 ${isRtl ? 'text-left' : 'text-right'}`}>
                      {formatCurrency(row.budget)}
                    </td>
                    <td className="px-6 py-3.5">
                      <div className={`flex items-center gap-2.5 ${isRtl ? 'justify-start' : 'justify-end'}`}>
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className={`h-full rounded-full ${
                              over
                                ? 'bg-rose-500'
                                : 'bg-blue-600 dark:bg-blue-500'
                            }`}
                            style={{ width: `${Math.min(100, pct)}%` }}
                          />
                        </div>
                        <span
                          dir="ltr"
                          className={`w-10 text-right font-mono text-xs font-medium tabular-nums ${
                            over
                              ? 'text-rose-700 dark:text-rose-400'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {pct}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function CustomersView() {
  const { t, language, isRtl, planLabel } = useLanguage();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'All' | CustomerAccount['status']
  >('All');
  const [selectedAccount, setSelectedAccount] = useState<CustomerAccount | null>(
    null
  );

  useEffect(() => {
    if (!selectedAccount) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAccount(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedAccount]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CUSTOMERS.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (q) {
        const hay = `${c.name} ${c.industry} ${c.contact} ${c.plan}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => b.mrr - a.mrr);
  }, [search, statusFilter]);

  const renderStatus = (status: CustomerAccount['status']) => {
    if (status === 'Active') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          {t('activeStatus')}
        </span>
      );
    }
    if (status === 'At Risk') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/50 dark:text-rose-300">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          {t('atRiskStatus')}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {t('trialStatus')}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {t('custHeading')}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('custSub')}
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 dark:border-slate-800 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ${
                isRtl ? 'right-3' : 'left-3'
              }`}
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('searchCustomers')}
              className={`h-9 w-full rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900 ${
                isRtl ? 'pr-9 pl-3' : 'pl-9 pr-3'
              }`}
            />
          </div>

          <div
            role="group"
            aria-label={t('statusCol')}
            className="flex items-center gap-0.5 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
          >
            {(['All', 'Active', 'At Risk', 'Trial'] as const).map((opt) => {
              const active = statusFilter === opt;
              const label =
                opt === 'All'
                  ? t('allStatuses')
                  : opt === 'Active'
                  ? t('activeStatus')
                  : opt === 'At Risk'
                  ? t('atRiskStatus')
                  : t('trialStatus');
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setStatusFilter(opt)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
                <th className={`px-5 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('customerCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('planCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('statusCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('seatsCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('nrrCol')}
                </th>
                <th className={`px-4 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                  {t('renewalCol')}
                </th>
                <th className={`px-5 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                  {t('mrrCol')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length > 0 ? (
                filtered.map((acc) => (
                  <tr
                    key={acc.id}
                    onClick={() => setSelectedAccount(acc)}
                    className="cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {acc.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {acc.industry}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        {acc.contact}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                      {planLabel(acc.plan)}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {renderStatus(acc.status)}
                    </td>
                    <td className={`px-4 py-3.5 font-mono tabular-nums text-slate-600 dark:text-slate-300 ${isRtl ? 'text-left' : 'text-right'}`}>
                      {acc.seats}
                    </td>
                    <td
                      dir="ltr"
                      className={`px-4 py-3.5 font-mono text-xs font-medium tabular-nums ${
                        isRtl ? 'text-left' : 'text-right'
                      } ${
                        acc.nrr >= 100
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {acc.nrr}%
                    </td>
                    <td className="px-4 py-3.5 text-xs whitespace-nowrap tabular-nums text-slate-600 dark:text-slate-300">
                      {formatDate(acc.renewalDate, language)}
                    </td>
                    <td dir="ltr" className={`px-5 py-3.5 font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100 ${isRtl ? 'text-left' : 'text-right'}`}>
                      {formatCurrency(acc.mrr)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {t('noCustomersTitle')}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {t('noCustomersSub')}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearch('');
                        setStatusFilter('All');
                      }}
                      className="mt-4 rounded-lg border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      {t('resetFilters')}
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
          {t('clickAccountHint')}
        </div>
      </section>

      {/* Customer Detail Drawer */}
      {selectedAccount && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="customer-drawer-title"
        >
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
            onClick={() => setSelectedAccount(null)}
            aria-hidden="true"
          />
          <div
            className={`relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-xl dark:bg-slate-900 ${
              isRtl
                ? 'border-e border-slate-200 dark:border-slate-800'
                : 'border-s border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-6 dark:border-slate-800">
              <h2
                id="customer-drawer-title"
                className="text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                {t('customerDetails')}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedAccount(null)}
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
                aria-label={t('close')}
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {selectedAccount.id}
                  </span>
                  {renderStatus(selectedAccount.status)}
                </div>
                <p className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
                  {selectedAccount.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {selectedAccount.industry}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  {planLabel(selectedAccount.plan)}
                </p>
              </div>

              <dl className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t('mrrCol')}</dt>
                  <dd dir="ltr" className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {formatCurrency(selectedAccount.mrr)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t('annualContract')}</dt>
                  <dd dir="ltr" className="font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100">
                    {formatCurrency(selectedAccount.mrr * 12)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t('seatsCol')}</dt>
                  <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
                    {selectedAccount.seats}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t('nrrCol')}</dt>
                  <dd
                    dir="ltr"
                    className={`font-mono font-medium tabular-nums ${
                      selectedAccount.nrr >= 100
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {selectedAccount.nrr}%
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t('renewalCol')}</dt>
                  <dd className="tabular-nums text-slate-900 dark:text-slate-100">
                    {formatDate(selectedAccount.renewalDate, language)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t('primaryContact')}</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100">
                    {selectedAccount.contact}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">{t('contactEmail')}</dt>
                  <dd className="truncate font-mono text-xs text-blue-600 dark:text-blue-400">
                    {selectedAccount.email}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="shrink-0 border-t border-slate-200 px-6 py-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedAccount(null)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                {t('close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
