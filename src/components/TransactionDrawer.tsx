import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { Transaction } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatDate, formatExactCurrency } from '../utils/formatters';
import { StatusBadge } from './StatusBadge';

interface TransactionDrawerProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export function TransactionDrawer({
  transaction,
  onClose,
}: TransactionDrawerProps) {
  const { t, isRtl, categoryLabel } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [transaction?.id]);

  useEffect(() => {
    if (!transaction) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [transaction, onClose]);

  if (!transaction) return null;

  const isPositive = transaction.amount >= 0;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(transaction.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-drawer-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
        onClick={onClose}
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
            id="tx-drawer-title"
            className="text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            {t('transactionDetails')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
            aria-label={t('close')}
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Amount & status */}
          <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isPositive ? t('income') : t('expense')}
              </span>
              <StatusBadge status={transaction.status} />
            </div>
            <p
              dir="ltr"
              className={`mt-2 font-mono text-3xl font-semibold tracking-tight tabular-nums ${
                isRtl ? 'text-right' : 'text-left'
              } ${
                isPositive
                  ? 'text-slate-900 dark:text-slate-50'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              {isPositive ? '+' : ''}
              {formatExactCurrency(transaction.amount)}
            </p>
            <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">
              {transaction.customer}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {transaction.description}
            </p>
          </div>

          {/* Detail list */}
          <dl className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">{t('invoiceId')}</dt>
              <dd className="flex items-center gap-2">
                <span className="font-mono text-xs font-medium text-slate-900 tabular-nums dark:text-slate-100">
                  {transaction.id}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600" />
                      {t('copied')}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      {t('copyId')}
                    </>
                  )}
                </button>
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">{t('dateCol')}</dt>
              <dd className="font-medium text-slate-900 tabular-nums dark:text-slate-100">
                {formatDate(transaction.date)}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">{t('categoryCol')}</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100">
                {categoryLabel(transaction.category)}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">{t('billingCycle')}</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100">
                {transaction.billingCycle}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">{t('paymentMethod')}</dt>
              <dd className="font-mono text-xs text-slate-900 dark:text-slate-100">
                {transaction.paymentMethod}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">{t('region')}</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100">
                {transaction.region}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-slate-500 dark:text-slate-400">{t('contactEmail')}</dt>
              <dd className="truncate font-mono text-xs text-blue-600 dark:text-blue-400">
                {transaction.email}
              </dd>
            </div>
          </dl>

          {transaction.notes && (
            <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800/60">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {t('notes')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {transaction.notes}
              </p>
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-slate-200 px-6 py-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
}
