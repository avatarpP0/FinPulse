export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    if (Math.abs(value) >= 1_000_000) {
      return `$${(value / 1_000_000).toFixed(2)}M`;
    }
    if (Math.abs(value) >= 1_000) {
      return `$${(value / 1_000).toFixed(0)}k`;
    }
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatExactCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatDate(isoDate: string, language: 'en' | 'ar' = 'en'): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function downloadReceiptJson(tx: {
  id: string;
  date: string;
  customer: string;
  email: string;
  description: string;
  category: string;
  type: string;
  paymentMethod: string;
  amount: number;
  status: string;
  billingCycle: string;
  region: string;
  notes?: string;
}): void {
  const content = JSON.stringify(
    {
      platform: 'FinPulse',
      generatedAt: new Date().toISOString(),
      receipt: tx,
    },
    null,
    2
  );
  const blob = new Blob([content], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${tx.id.toLowerCase()}-receipt.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportTransactionsCsv(
  rows: Array<{
    id: string;
    date: string;
    customer: string;
    email: string;
    description: string;
    category: string;
    paymentMethod: string;
    amount: number;
    status: string;
  }>,
  filename = 'finpulse-transactions.csv'
): void {
  const headers = [
    'Invoice ID',
    'Date',
    'Customer',
    'Email',
    'Description',
    'Category',
    'Payment Method',
    'Amount (USD)',
    'Status',
  ];

  const escapeCsv = (val: string | number) => {
    const str = String(val);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csvContent = [
    headers.join(','),
    ...rows.map((r) =>
      [
        r.id,
        r.date,
        r.customer,
        r.email,
        r.description,
        r.category,
        r.paymentMethod,
        r.amount.toFixed(2),
        r.status,
      ]
        .map(escapeCsv)
        .join(',')
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
