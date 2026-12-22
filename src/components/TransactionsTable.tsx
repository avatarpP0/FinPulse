import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { Transaction, TransactionStatus } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  formatCurrency,
  formatDate,
  formatExactCurrency,
} from '../utils/formatters';
import { StatusBadge } from './StatusBadge';

interface TransactionsTableProps {
  transactions: Transaction[];
  title?: string;
  pageSize?: number;
  categoryFilterExternal?: string | null;
  onClearExternalCategory?: () => void;
  onSelectTransaction: (tx: Transaction) => void;
  onOpenAddModal?: () => void;
  onFilteredRowsChange?: (rows: Transaction[]) => void;
}

type SortKey = 'date' | 'customer' | 'amount' | 'status';
type SortDir = 'asc' | 'desc';

const STATUS_OPTIONS: Array<'All' | TransactionStatus> = [
  'All',
  'Completed',
  'Pending',
  'Failed',
];

export function TransactionsTable({
  transactions,
  title,
  pageSize = 8,
  categoryFilterExternal = null,
  onClearExternalCategory,
  onSelectTransaction,
  onOpenAddModal,
  onFilteredRowsChange,
}: TransactionsTableProps) {
  const { t, language, isRtl, statusLabel, categoryLabel } = useLanguage();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | TransactionStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (categoryFilterExternal) {
      setCategoryFilter(categoryFilterExternal);
      setPage(1);
    } else if (categoryFilterExternal === null) {
      setCategoryFilter('All');
    }
  }, [categoryFilterExternal]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(transactions.map((tx) => tx.category)));
    return unique.sort();
  }, [transactions]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = transactions.filter((tx) => {
      if (statusFilter !== 'All' && tx.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && tx.category !== categoryFilter) return false;
      if (q) {
        const hay = `${tx.id} ${tx.customer} ${tx.description} ${tx.category} ${tx.email}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      let cmp = 0;
      if (sortKey === 'date') cmp = a.date.localeCompare(b.date);
      else if (sortKey === 'customer') cmp = a.customer.localeCompare(b.customer);
      else if (sortKey === 'amount') cmp = a.amount - b.amount;
      else if (sortKey === 'status') cmp = a.status.localeCompare(b.status);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [transactions, search, statusFilter, categoryFilter, sortKey, sortDir]);

  const summary = useMemo(() => {
    return filtered.reduce(
      (acc, tx) => {
        const absVal = Math.abs(tx.amount);
        if (tx.status === 'Completed') acc.completed += absVal;
        else if (tx.status === 'Pending') acc.pending += absVal;
        else if (tx.status === 'Failed') acc.failed += absVal;
        return acc;
      },
      { completed: 0, pending: 0, failed: 0 }
    );
  }, [filtered]);

  useEffect(() => {
    onFilteredRowsChange?.(filtered);
  }, [filtered, onFilteredRowsChange]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const pageRows = filtered.slice(startIdx, startIdx + pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'customer' ? 'asc' : 'desc');
    }
    setPage(1);
  };

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setCategoryFilter('All');
    onClearExternalCategory?.();
    setPage(1);
  };

  const hasActiveFilters =
    search.trim() !== '' || statusFilter !== 'All' || categoryFilter !== 'All';

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />;
    }
    return sortDir === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
    );
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 border-b border-slate-200 p-5 dark:border-slate-800 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {title ?? t('recentTransactions')}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {t('showingResults').replace('{count}', String(filtered.length))}
            </p>
          </div>

          {onOpenAddModal && (
            <button
              type="button"
              onClick={onOpenAddModal}
              className="self-start inline-flex h-8.5 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer sm:self-auto"
            >
              <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {t('addTransaction')}
            </button>
          )}
        </div>

        {/* Live filtered status volume strip */}
        <div className="grid grid-cols-1 gap-2 border-y border-slate-100 py-3 text-xs dark:border-slate-800 sm:grid-cols-3 sm:gap-6">
          <div className="flex items-center justify-between sm:justify-start sm:gap-2.5">
            <span className="text-slate-500 dark:text-slate-400">
              {t('completedTotal')}
            </span>
            <span
              dir="ltr"
              className="font-mono font-semibold text-emerald-700 tabular-nums dark:text-emerald-400"
            >
              {formatCurrency(summary.completed)}
            </span>
          </div>
          <div className="flex items-center justify-between sm:justify-start sm:gap-2.5">
            <span className="text-slate-500 dark:text-slate-400">
              {t('pendingTotal')}
            </span>
            <span
              dir="ltr"
              className="font-mono font-semibold text-amber-700 tabular-nums dark:text-amber-400"
            >
              {formatCurrency(summary.pending)}
            </span>
          </div>
          <div className="flex items-center justify-between sm:justify-start sm:gap-2.5">
            <span className="text-slate-500 dark:text-slate-400">
              {t('failedTotal')}
            </span>
            <span
              dir="ltr"
              className="font-mono font-semibold text-rose-700 tabular-nums dark:text-rose-400"
            >
              {formatCurrency(summary.failed)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search input */}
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
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t('searchPlaceholder')}
              className={`h-9 w-full rounded-lg border border-slate-200 bg-slate-50/70 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-900 ${
                isRtl ? 'pr-9 pl-8' : 'pl-9 pr-8'
              }`}
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setPage(1);
                }}
                className={`absolute top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer ${
                  isRtl ? 'left-2.5' : 'right-2.5'
                }`}
                aria-label={t('clearFilter')}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Status segmented filter */}
            <div
              role="group"
              aria-label={t('statusCol')}
              className="flex items-center gap-0.5 overflow-x-auto rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
            >
              {STATUS_OPTIONS.map((opt) => {
                const active = statusFilter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setStatusFilter(opt);
                      setPage(1);
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                    aria-pressed={active}
                  >
                    {opt === 'All' ? t('allStatuses') : statusLabel(opt)}
                  </button>
                );
              })}
            </div>

            {/* Category select */}
            <select
              value={categoryFilter}
              onChange={(e) => {
                const val = e.target.value;
                setCategoryFilter(val);
                if (val === 'All') onClearExternalCategory?.();
                setPage(1);
              }}
              aria-label={t('categoryCol')}
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <option value="All">{t('allCategories')}</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {categoryLabel(cat)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400">
              <th className={`px-5 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                <button
                  type="button"
                  onClick={() => toggleSort('customer')}
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap cursor-pointer"
                >
                  {t('customerCol')}
                  {renderSortIcon('customer')}
                </button>
              </th>
              <th className={`px-4 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                <button
                  type="button"
                  onClick={() => toggleSort('date')}
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap cursor-pointer"
                >
                  {t('dateCol')}
                  {renderSortIcon('date')}
                </button>
              </th>
              <th className={`px-4 py-3 whitespace-nowrap ${isRtl ? 'text-right' : 'text-left'}`}>
                {t('categoryCol')}
              </th>
              <th className={`px-4 py-3 ${isRtl ? 'text-right' : 'text-left'}`}>
                <button
                  type="button"
                  onClick={() => toggleSort('status')}
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap cursor-pointer"
                >
                  {t('statusCol')}
                  {renderSortIcon('status')}
                </button>
              </th>
              <th className={`px-5 py-3 ${isRtl ? 'text-left' : 'text-right'}`}>
                <button
                  type="button"
                  onClick={() => toggleSort('amount')}
                  className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap cursor-pointer"
                >
                  {t('amountCol')}
                  {renderSortIcon('amount')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {pageRows.length > 0 ? (
              pageRows.map((tx) => {
                const isPositive = tx.amount >= 0;
                return (
                  <tr
                    key={tx.id}
                    onClick={() => onSelectTransaction(tx)}
                    className="cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-5 py-3.5">
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {tx.customer}
                          {tx.isCustom && (
                            <span className="ms-2 text-xs font-normal text-blue-600 dark:text-blue-400">
                              · {t('customBadge')}
                            </span>
                          )}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono">{tx.id}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span>{tx.description}</span>
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap tabular-nums dark:text-slate-300">
                      {formatDate(tx.date, language)}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap dark:text-slate-300">
                      {categoryLabel(tx.category)}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={tx.status} />
                    </td>
                    <td
                      dir="ltr"
                      className={`px-5 py-3.5 font-mono text-sm font-medium whitespace-nowrap tabular-nums ${
                        isRtl ? 'text-left' : 'text-right'
                      } ${
                        isPositive
                          ? 'text-slate-900 dark:text-slate-100'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {formatExactCurrency(tx.amount)}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {t('noTransactionsTitle')}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {t('noTransactionsSub')}
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-4 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      {t('resetFilters')}
                    </button>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {filtered.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span className="tabular-nums">
            {t('showingRange')
              .replace('{start}', String(startIdx + 1))
              .replace('{end}', String(Math.min(startIdx + pageSize, filtered.length)))
              .replace('{total}', String(filtered.length))}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              {isRtl ? (
                <ChevronRight className="h-3.5 w-3.5" />
              ) : (
                <ChevronLeft className="h-3.5 w-3.5" />
              )}
              {t('prev')}
            </button>
            <span className="font-mono tabular-nums px-1">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              {t('next')}
              {isRtl ? (
                <ChevronLeft className="h-3.5 w-3.5" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
