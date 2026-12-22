/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AddTransactionModal } from './components/AddTransactionModal';
import { ExpenseChart } from './components/ExpenseChart';
import { KpiCard } from './components/KpiCard';
import { RevenueChart } from './components/RevenueChart';
import {
  CustomersView,
  ExpensesView,
  RevenueView,
} from './components/SecondaryViews';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { TransactionDrawer } from './components/TransactionDrawer';
import { TransactionsTable } from './components/TransactionsTable';
import {
  NavSection,
  PERIOD_DATA,
  TRANSACTIONS,
  TimeRange,
  Transaction,
} from './data/financialData';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { exportTransactionsCsv } from './utils/formatters';

const THEME_STORAGE_KEY = 'finpulse-theme';
const SIDEBAR_STORAGE_KEY = 'finpulse-sidebar-collapsed';
const CUSTOM_TX_STORAGE_KEY = 'finpulse-custom-transactions';

function loadCustomTransactions(): Transaction[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_TX_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function DashboardShell() {
  const { t, rangeLabel, navLabel } = useLanguage();

  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [customTransactions, setCustomTransactions] = useState<Transaction[]>(
    loadCustomTransactions
  );
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [activeTransaction, setActiveTransaction] = useState<Transaction | null>(
    null
  );
  const [filteredRows, setFilteredRows] = useState<Transaction[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const allTransactions = useMemo(
    () => [...customTransactions, ...TRANSACTIONS],
    [customTransactions]
  );

  useEffect(() => {
    setFilteredRows(allTransactions);
  }, [allTransactions]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CUSTOM_TX_STORAGE_KEY,
        JSON.stringify(customTransactions)
      );
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [customTransactions]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(null), 2600);
  }, []);

  const currentPeriod = PERIOD_DATA[timeRange];
  const localizedPeriodLabel = rangeLabel(timeRange);

  const handleExportCsv = useCallback(() => {
    const rowsToExport =
      activeSection === 'overview' || activeSection === 'transactions'
        ? filteredRows
        : allTransactions;
    exportTransactionsCsv(rowsToExport, `finpulse-transactions-${timeRange}.csv`);
    showToast(t('exportedToast').replace('{count}', String(rowsToExport.length)));
  }, [activeSection, allTransactions, filteredRows, showToast, t, timeRange]);

  const handleAddTransaction = useCallback(
    (tx: Transaction) => {
      setCustomTransactions((prev) => [tx, ...prev]);
      showToast(t('addedToast').replace('{id}', tx.id));
    },
    [showToast, t]
  );

  const handleDeleteCustom = useCallback(
    (id: string) => {
      setCustomTransactions((prev) => prev.filter((item) => item.id !== id));
      showToast(t('deletedToast').replace('{id}', id));
    },
    [showToast, t]
  );

  const handleFilteredRowsChange = useCallback((rows: Transaction[]) => {
    setFilteredRows(rows);
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          setSelectedCategory(null);
        }}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          activeSection={activeSection}
          timeRange={timeRange}
          onChangeTimeRange={setTimeRange}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onExportCsv={handleExportCsv}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Mobile timeframe selector */}
          <div className="mb-5 flex md:hidden">
            <div
              role="group"
              aria-label="Time range"
              dir="ltr"
              className="flex w-full items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
            >
              {(['30d', '90d', '12m'] as TimeRange[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTimeRange(opt)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    timeRange === opt
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-100'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {opt.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {activeSection === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                  {t('overviewHeading')}
                </h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {t('overviewSub').replace('{period}', localizedPeriodLabel)}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {currentPeriod.kpis.map((metric) => (
                  <KpiCard key={metric.id} metric={metric} />
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                <div className="xl:col-span-7">
                  <RevenueChart
                    data={currentPeriod.revenueSeries}
                    periodLabel={localizedPeriodLabel}
                    isDark={isDark}
                  />
                </div>
                <div className="xl:col-span-5">
                  <ExpenseChart
                    data={currentPeriod.expensesByCategory}
                    isDark={isDark}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                  />
                </div>
              </div>

              <TransactionsTable
                transactions={allTransactions}
                pageSize={8}
                categoryFilterExternal={selectedCategory}
                onClearExternalCategory={() => setSelectedCategory(null)}
                onSelectTransaction={setActiveTransaction}
                onOpenAddModal={() => setAddModalOpen(true)}
                onFilteredRowsChange={handleFilteredRowsChange}
              />
            </div>
          )}

          {activeSection === 'revenue' && (
            <RevenueView
              data={currentPeriod.revenueSeries}
              periodLabel={localizedPeriodLabel}
              isDark={isDark}
            />
          )}

          {activeSection === 'expenses' && (
            <ExpensesView
              data={currentPeriod.expensesByCategory}
              isDark={isDark}
            />
          )}

          {activeSection === 'transactions' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
                  {navLabel('transactions')}
                </h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {t('transactionsLedger')}
                </p>
              </div>
              <TransactionsTable
                transactions={allTransactions}
                title={t('transactionsLedger')}
                pageSize={12}
                onSelectTransaction={setActiveTransaction}
                onOpenAddModal={() => setAddModalOpen(true)}
                onFilteredRowsChange={handleFilteredRowsChange}
              />
            </div>
          )}

          {activeSection === 'customers' && <CustomersView />}
        </main>

        <footer className="mt-auto border-t border-slate-200 px-4 py-4 dark:border-slate-800 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 sm:flex-row">
            <span>© 2026 FinPulse</span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {t('footerCredit')}
            </span>
          </div>
        </footer>
      </div>

      <TransactionDrawer
        transaction={activeTransaction}
        onClose={() => setActiveTransaction(null)}
        onDeleteCustom={handleDeleteCustom}
      />

      <AddTransactionModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAdd={handleAddTransaction}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 end-5 z-50 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-900 shadow-lg dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <DashboardShell />
    </LanguageProvider>
  );
}
