import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { TransactionStatus } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';

interface StatusBadgeProps {
  status: TransactionStatus;
}

const STATUS_STYLES: Record<
  TransactionStatus,
  { wrapper: string; icon: typeof CheckCircle2 }
> = {
  Completed: {
    wrapper:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70',
    icon: CheckCircle2,
  },
  Pending: {
    wrapper:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/70',
    icon: Clock,
  },
  Failed: {
    wrapper:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/70',
    icon: XCircle,
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const { statusLabel } = useLanguage();
  const { wrapper, icon: Icon } = STATUS_STYLES[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${wrapper}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {statusLabel(status)}
    </span>
  );
}
