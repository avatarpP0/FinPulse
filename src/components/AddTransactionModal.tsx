import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Transaction, TransactionStatus } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';

interface AddTransactionModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (tx: Transaction) => void;
}

const INCOME_CATEGORIES: Array<Transaction['category']> = [
  'Subscription',
  'Enterprise',
  'Services',
];

const EXPENSE_CATEGORIES: Array<Transaction['category']> = [
  'Cloud Infra',
  'Payroll',
  'Marketing',
  'Software',
];

export function AddTransactionModal({
  open,
  onClose,
  onAdd,
}: AddTransactionModalProps) {
  const { t, statusLabel, categoryLabel, billingCycleLabel, regionLabel } =
    useLanguage();

  const todayIso = new Date().toISOString().slice(0, 10);

  const [type, setType] = useState<'income' | 'expense'>('income');
  const [customer, setCustomer] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Transaction['category']>('Subscription');
  const [status, setStatus] = useState<TransactionStatus>('Completed');
  const [date, setDate] = useState(todayIso);
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('ACH Wire');
  const [billingCycle, setBillingCycle] = useState('Monthly');
  const [region, setRegion] = useState('North America');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const availableCategories =
    type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (nextType: 'income' | 'expense') => {
    setType(nextType);
    setCategory(
      nextType === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0]
    );
  };

  const resetForm = () => {
    setType('income');
    setCustomer('');
    setDescription('');
    setAmount('');
    setCategory('Subscription');
    setStatus('Completed');
    setDate(new Date().toISOString().slice(0, 10));
    setEmail('');
    setPaymentMethod('ACH Wire');
    setBillingCycle('Monthly');
    setRegion('North America');
    setNotes('');
    setError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!customer.trim() || !description.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError(t('requiredFieldsError'));
      return;
    }

    const prefix = type === 'income' ? 'INV' : 'EXP';
    const randomNum = Math.floor(5000 + Math.random() * 4900);
    const id = `${prefix}-${new Date().getFullYear()}-${randomNum}`;

    const newTx: Transaction = {
      id,
      date: date || todayIso,
      customer: customer.trim(),
      email: email.trim() || 'billing@finpulse.internal',
      description: description.trim(),
      category,
      type,
      paymentMethod: paymentMethod.trim() || 'ACH Wire',
      amount: type === 'expense' ? -Math.abs(numericAmount) : Math.abs(numericAmount),
      status,
      billingCycle,
      region,
      notes: notes.trim() || undefined,
      isCustom: true,
    };

    onAdd(newTx);
    resetForm();
    onClose();
  };

  const fieldClasses =
    'mt-1 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-tx-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2
              id="add-tx-title"
              className="text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              {t('addTransactionTitle')}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t('addTransactionSub')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
            aria-label={t('close')}
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {/* Type segmented switch */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300">
              {t('typeLabel')}
            </label>
            <div className="mt-1 flex gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {(['income', 'expense'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleTypeChange(opt)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    type === opt
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {opt === 'income' ? t('income') : t('expense')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="tx-customer"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('customerNameLabel')}
              </label>
              <input
                id="tx-customer"
                type="text"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="e.g. Acme Cloud Corp"
                className={fieldClasses}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="tx-description"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('descriptionLabel')}
              </label>
              <input
                id="tx-description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Scale Plan — Quarterly Renewal"
                className={fieldClasses}
                required
              />
            </div>

            <div>
              <label
                htmlFor="tx-amount"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('amountLabel')}
              </label>
              <input
                id="tx-amount"
                type="number"
                step="0.01"
                min="0.01"
                dir="ltr"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="4500.00"
                className={`${fieldClasses} font-mono tabular-nums`}
                required
              />
            </div>

            <div>
              <label
                htmlFor="tx-date"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('dateCol')}
              </label>
              <input
                id="tx-date"
                type="date"
                dir="ltr"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`${fieldClasses} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label
                htmlFor="tx-category"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('categoryCol')}
              </label>
              <select
                id="tx-category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as Transaction['category'])
                }
                className={`${fieldClasses} cursor-pointer`}
              >
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {categoryLabel(cat)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="tx-status"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('statusCol')}
              </label>
              <select
                id="tx-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as TransactionStatus)}
                className={`${fieldClasses} cursor-pointer`}
              >
                {(['Completed', 'Pending', 'Failed'] as TransactionStatus[]).map(
                  (s) => (
                    <option key={s} value={s}>
                      {statusLabel(s)}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="tx-cycle"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('billingCycle')}
              </label>
              <select
                id="tx-cycle"
                value={billingCycle}
                onChange={(e) => setBillingCycle(e.target.value)}
                className={`${fieldClasses} cursor-pointer`}
              >
                {['Monthly', 'Quarterly', 'Annual', 'Bi-weekly', 'One-time'].map(
                  (c) => (
                    <option key={c} value={c}>
                      {billingCycleLabel(c)}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="tx-region"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('region')}
              </label>
              <select
                id="tx-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className={`${fieldClasses} cursor-pointer`}
              >
                {['North America', 'EMEA', 'APAC', 'Global'].map((r) => (
                  <option key={r} value={r}>
                    {regionLabel(r)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="tx-email"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('emailLabel')}
              </label>
              <input
                id="tx-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ap@company.com"
                className={fieldClasses}
              />
            </div>

            <div>
              <label
                htmlFor="tx-method"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('paymentMethodLabel')}
              </label>
              <input
                id="tx-method"
                type="text"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                placeholder="ACH Wire"
                className={fieldClasses}
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="tx-notes"
                className="block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                {t('notesLabel')}
              </label>
              <textarea
                id="tx-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700 cursor-pointer"
            >
              {t('saveTransaction')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
