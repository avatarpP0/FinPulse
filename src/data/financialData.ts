import avatarFinanceLead from '../assets/images/avatar_finance_lead_1797701667082.jpg';

export type TimeRange = '30d' | '90d' | '12m';

export type NavSection =
  | 'overview'
  | 'revenue'
  | 'expenses'
  | 'transactions'
  | 'customers';

export type TransactionStatus = 'Completed' | 'Pending' | 'Failed';

export interface KpiMetric {
  id: 'revenue' | 'users' | 'growth' | 'churn';
  label: string;
  value: string;
  delta: number;
  deltaLabel: string;
  positiveIsGood: boolean;
  subtitle: string;
  sparkline: number[];
}

export interface RevenuePoint {
  period: string;
  revenue: number;
  previousPeriod: number;
  expenses: number;
  netProfit: number;
}

export interface ExpenseCategory {
  category: string;
  actual: number;
  budget: number;
  share: number;
  owner: string;
  deltaPct: number;
}

export interface Transaction {
  id: string;
  date: string;
  customer: string;
  email: string;
  description: string;
  category: 'Subscription' | 'Enterprise' | 'Services' | 'Cloud Infra' | 'Payroll' | 'Marketing' | 'Software';
  type: 'income' | 'expense';
  paymentMethod: string;
  amount: number;
  status: TransactionStatus;
  billingCycle: string;
  region: string;
  notes?: string;
  isCustom?: boolean;
}

export interface PlanBreakdown {
  plan: string;
  mrr: number;
  customers: number;
  arpu: number;
  growth: number;
  share: number;
}

export interface CustomerAccount {
  id: string;
  name: string;
  industry: string;
  plan: 'Enterprise' | 'Growth' | 'Scale' | 'Starter';
  mrr: number;
  seats: number;
  status: 'Active' | 'At Risk' | 'Trial';
  renewalDate: string;
  contact: string;
  email: string;
  nrr: number;
}

export interface PeriodDataset {
  label: string;
  comparisonLabel: string;
  kpis: KpiMetric[];
  revenueSeries: RevenuePoint[];
  expensesByCategory: ExpenseCategory[];
}

export const EXECUTIVE_AVATAR = avatarFinanceLead;

export const PERIOD_DATA: Record<TimeRange, PeriodDataset> = {
  '30d': {
    label: 'Last 30 days',
    comparisonLabel: 'vs prior 30 days',
    kpis: [
      {
        id: 'revenue',
        label: 'Total Revenue',
        value: '$128,450',
        delta: 14.2,
        deltaLabel: '+14.2%',
        positiveIsGood: true,
        subtitle: 'vs prior 30 days',
        sparkline: [94, 98, 101, 99, 108, 112, 115, 118, 121, 124, 126, 128],
      },
      {
        id: 'users',
        label: 'Active Users',
        value: '18,492',
        delta: 8.6,
        deltaLabel: '+8.6%',
        positiveIsGood: true,
        subtitle: 'vs prior 30 days',
        sparkline: [16400, 16650, 16820, 17050, 17190, 17410, 17680, 17890, 18020, 18190, 18340, 18492],
      },
      {
        id: 'growth',
        label: 'Monthly Growth',
        value: '12.4%',
        delta: 2.1,
        deltaLabel: '+2.1%',
        positiveIsGood: true,
        subtitle: 'vs prior 30 days',
        sparkline: [8.4, 8.9, 9.2, 9.6, 10.1, 10.3, 10.8, 11.2, 11.0, 11.7, 12.0, 12.4],
      },
      {
        id: 'churn',
        label: 'Churn Rate',
        value: '2.18%',
        delta: -0.42,
        deltaLabel: '-0.42%',
        positiveIsGood: false,
        subtitle: 'vs prior 30 days',
        sparkline: [2.85, 2.79, 2.72, 2.66, 2.60, 2.54, 2.48, 2.41, 2.35, 2.29, 2.22, 2.18],
      },
    ],
    revenueSeries: [
      { period: 'Nov 20', revenue: 16200, previousPeriod: 14100, expenses: 9800, netProfit: 6400 },
      { period: 'Nov 24', revenue: 17850, previousPeriod: 15200, expenses: 10200, netProfit: 7650 },
      { period: 'Nov 28', revenue: 19400, previousPeriod: 16450, expenses: 11100, netProfit: 8300 },
      { period: 'Dec 02', revenue: 18900, previousPeriod: 16900, expenses: 10850, netProfit: 8050 },
      { period: 'Dec 06', revenue: 21300, previousPeriod: 17800, expenses: 11600, netProfit: 9700 },
      { period: 'Dec 10', revenue: 22600, previousPeriod: 19100, expenses: 11900, netProfit: 10700 },
      { period: 'Dec 14', revenue: 24150, previousPeriod: 20400, expenses: 12450, netProfit: 11700 },
      { period: 'Dec 18', revenue: 25800, previousPeriod: 21650, expenses: 12800, netProfit: 13000 },
    ],
    expensesByCategory: [
      { category: 'Payroll', actual: 38400, budget: 40000, share: 48.2, owner: 'People Ops', deltaPct: -4.0 },
      { category: 'Cloud Infra', actual: 16200, budget: 15000, share: 20.3, owner: 'Platform Eng', deltaPct: 8.0 },
      { category: 'Marketing', actual: 11850, budget: 13500, share: 14.9, owner: 'Growth', deltaPct: -12.2 },
      { category: 'Software', actual: 7900, budget: 8200, share: 9.9, owner: 'IT & Security', deltaPct: -3.7 },
      { category: 'Operations', actual: 5350, budget: 6000, share: 6.7, owner: 'Finance', deltaPct: -10.8 },
    ],
  },
  '90d': {
    label: 'Last 90 days',
    comparisonLabel: 'vs prior 90 days',
    kpis: [
      {
        id: 'revenue',
        label: 'Total Revenue',
        value: '$368,920',
        delta: 18.7,
        deltaLabel: '+18.7%',
        positiveIsGood: true,
        subtitle: 'vs prior quarter',
        sparkline: [98, 104, 109, 114, 118, 121, 126, 128, 134, 139, 145, 152],
      },
      {
        id: 'users',
        label: 'Active Users',
        value: '18,492',
        delta: 19.4,
        deltaLabel: '+19.4%',
        positiveIsGood: true,
        subtitle: 'vs prior quarter',
        sparkline: [14900, 15250, 15600, 15980, 16240, 16600, 16920, 17300, 17650, 17980, 18210, 18492],
      },
      {
        id: 'growth',
        label: 'Monthly Growth',
        value: '11.6%',
        delta: 3.4,
        deltaLabel: '+3.4%',
        positiveIsGood: true,
        subtitle: 'avg quarterly pace',
        sparkline: [7.8, 8.2, 8.7, 9.1, 9.4, 10.0, 10.4, 10.9, 11.1, 11.3, 11.5, 11.6],
      },
      {
        id: 'churn',
        label: 'Churn Rate',
        value: '2.41%',
        delta: -0.65,
        deltaLabel: '-0.65%',
        positiveIsGood: false,
        subtitle: 'vs prior quarter',
        sparkline: [3.12, 3.05, 2.98, 2.91, 2.84, 2.78, 2.71, 2.66, 2.58, 2.52, 2.46, 2.41],
      },
    ],
    revenueSeries: [
      { period: 'Sep W3', revenue: 36400, previousPeriod: 31200, expenses: 24200, netProfit: 12200 },
      { period: 'Oct W1', revenue: 39100, previousPeriod: 33400, expenses: 25100, netProfit: 14000 },
      { period: 'Oct W3', revenue: 42800, previousPeriod: 35800, expenses: 26300, netProfit: 16500 },
      { period: 'Nov W1', revenue: 44200, previousPeriod: 37200, expenses: 26900, netProfit: 17300 },
      { period: 'Nov W3', revenue: 47900, previousPeriod: 39600, expenses: 27800, netProfit: 20100 },
      { period: 'Dec W1', revenue: 51400, previousPeriod: 42100, expenses: 28900, netProfit: 22500 },
      { period: 'Dec W2', revenue: 52800, previousPeriod: 44000, expenses: 29400, netProfit: 23400 },
      { period: 'Dec W3', revenue: 54320, previousPeriod: 45900, expenses: 29700, netProfit: 24620 },
    ],
    expensesByCategory: [
      { category: 'Payroll', actual: 112500, budget: 116000, share: 48.6, owner: 'People Ops', deltaPct: -3.0 },
      { category: 'Cloud Infra', actual: 46800, budget: 44000, share: 20.2, owner: 'Platform Eng', deltaPct: 6.4 },
      { category: 'Marketing', actual: 34200, budget: 38000, share: 14.8, owner: 'Growth', deltaPct: -10.0 },
      { category: 'Software', actual: 22900, budget: 24000, share: 9.9, owner: 'IT & Security', deltaPct: -4.6 },
      { category: 'Operations', actual: 15100, budget: 17500, share: 6.5, owner: 'Finance', deltaPct: -13.7 },
    ],
  },
  '12m': {
    label: 'Last 12 months',
    comparisonLabel: 'vs prior 12 months',
    kpis: [
      {
        id: 'revenue',
        label: 'Total Revenue',
        value: '$1,284,650',
        delta: 28.4,
        deltaLabel: '+28.4%',
        positiveIsGood: true,
        subtitle: 'vs prior year',
        sparkline: [72, 78, 84, 89, 95, 102, 108, 112, 118, 121, 125, 128],
      },
      {
        id: 'users',
        label: 'Active Users',
        value: '18,492',
        delta: 42.1,
        deltaLabel: '+42.1%',
        positiveIsGood: true,
        subtitle: 'vs prior year',
        sparkline: [12800, 13400, 13950, 14500, 15120, 15680, 16210, 16740, 17190, 17650, 18110, 18492],
      },
      {
        id: 'growth',
        label: 'Monthly Growth',
        value: '10.8%',
        delta: 4.3,
        deltaLabel: '+4.3%',
        positiveIsGood: true,
        subtitle: 'trailing 12m avg',
        sparkline: [6.4, 7.1, 7.5, 8.2, 8.8, 9.1, 9.6, 10.2, 10.8, 11.4, 11.9, 12.4],
      },
      {
        id: 'churn',
        label: 'Churn Rate',
        value: '2.54%',
        delta: -1.12,
        deltaLabel: '-1.12%',
        positiveIsGood: false,
        subtitle: 'vs prior year',
        sparkline: [3.85, 3.62, 3.45, 3.31, 3.18, 3.04, 2.91, 2.79, 2.65, 2.48, 2.31, 2.18],
      },
    ],
    revenueSeries: [
      { period: 'Jan', revenue: 74200, previousPeriod: 58400, expenses: 54100, netProfit: 20100 },
      { period: 'Feb', revenue: 79800, previousPeriod: 61200, expenses: 56400, netProfit: 23400 },
      { period: 'Mar', revenue: 88400, previousPeriod: 67800, expenses: 59200, netProfit: 29200 },
      { period: 'Apr', revenue: 91200, previousPeriod: 71500, expenses: 61400, netProfit: 29800 },
      { period: 'May', revenue: 98600, previousPeriod: 76200, expenses: 64100, netProfit: 34500 },
      { period: 'Jun', revenue: 104300, previousPeriod: 81400, expenses: 66800, netProfit: 37500 },
      { period: 'Jul', revenue: 109800, previousPeriod: 84900, expenses: 69500, netProfit: 40300 },
      { period: 'Aug', revenue: 114200, previousPeriod: 89100, expenses: 71200, netProfit: 43000 },
      { period: 'Sep', revenue: 121600, previousPeriod: 94200, expenses: 73800, netProfit: 47800 },
      { period: 'Oct', revenue: 129400, previousPeriod: 99800, expenses: 76400, netProfit: 53000 },
      { period: 'Nov', revenue: 134700, previousPeriod: 104500, expenses: 78100, netProfit: 56600 },
      { period: 'Dec', revenue: 138450, previousPeriod: 109200, expenses: 79700, netProfit: 58750 },
    ],
    expensesByCategory: [
      { category: 'Payroll', actual: 412000, budget: 425000, share: 48.9, owner: 'People Ops', deltaPct: -3.1 },
      { category: 'Cloud Infra', actual: 168500, budget: 160000, share: 20.0, owner: 'Platform Eng', deltaPct: 5.3 },
      { category: 'Marketing', actual: 124800, budget: 138000, share: 14.8, owner: 'Growth', deltaPct: -9.6 },
      { category: 'Software', actual: 82400, budget: 86000, share: 9.8, owner: 'IT & Security', deltaPct: -4.2 },
      { category: 'Operations', actual: 54900, budget: 61000, share: 6.5, owner: 'Finance', deltaPct: -10.0 },
    ],
  },
};

export const TRANSACTIONS: Transaction[] = [
  {
    id: 'INV-2026-4812',
    date: '2026-12-18',
    customer: 'Northstar Logistics',
    email: 'ap@northstarlogistics.io',
    description: 'Enterprise Annual Renewal (120 seats)',
    category: 'Enterprise',
    type: 'income',
    paymentMethod: 'ACH Wire',
    amount: 24800.0,
    status: 'Completed',
    billingCycle: 'Annual',
    region: 'North America',
    notes: 'Auto-reconciled against PO-99421.',
  },
  {
    id: 'INV-2026-4811',
    date: '2026-12-17',
    customer: 'Kestrel Health Systems',
    email: 'finance@kestrelhealth.com',
    description: 'Growth Plan — Monthly Subscription',
    category: 'Subscription',
    type: 'income',
    paymentMethod: 'Visa •••• 4242',
    amount: 4250.0,
    status: 'Completed',
    billingCycle: 'Monthly',
    region: 'North America',
  },
  {
    id: 'EXP-2026-1194',
    date: '2026-12-17',
    customer: 'Amazon Web Services',
    email: 'aws-billing@amazon.com',
    description: 'Production cluster compute & RDS usage',
    category: 'Cloud Infra',
    type: 'expense',
    paymentMethod: 'Corp Card •••• 8810',
    amount: -8940.5,
    status: 'Completed',
    billingCycle: 'Monthly',
    region: 'US-East / EU-West',
    notes: 'Includes $1,120 savings plan credit.',
  },
  {
    id: 'INV-2026-4810',
    date: '2026-12-16',
    customer: 'Meridian Freight Group',
    email: 'billing@meridianfreight.co.uk',
    description: 'Scale Plan + Analytics Add-on',
    category: 'Subscription',
    type: 'income',
    paymentMethod: 'SEPA Direct Debit',
    amount: 6890.0,
    status: 'Pending',
    billingCycle: 'Quarterly',
    region: 'EMEA',
    notes: 'Awaiting clearing from Barclays settlement window.',
  },
  {
    id: 'INV-2026-4809',
    date: '2026-12-15',
    customer: 'Harborview Capital',
    email: 'treasury@harborviewcap.com',
    description: 'Custom Data Migration & Onboarding',
    category: 'Services',
    type: 'income',
    paymentMethod: 'Mastercard •••• 1094',
    amount: 11500.0,
    status: 'Failed',
    billingCycle: 'One-time',
    region: 'North America',
    notes: 'Card declined due to transaction limit. Retry scheduled.',
  },
  {
    id: 'EXP-2026-1193',
    date: '2026-12-14',
    customer: 'Gusto Payroll',
    email: 'payroll@finpulse.internal',
    description: 'Bi-weekly engineering & ops payroll',
    category: 'Payroll',
    type: 'expense',
    paymentMethod: 'ACH Debit',
    amount: -19200.0,
    status: 'Completed',
    billingCycle: 'Bi-weekly',
    region: 'Global',
  },
  {
    id: 'INV-2026-4808',
    date: '2026-12-13',
    customer: 'Bluepeak Robotics',
    email: 'accounts@bluepeakrobotics.com',
    description: 'Enterprise Tier — 85 seats',
    category: 'Enterprise',
    type: 'income',
    paymentMethod: 'ACH Wire',
    amount: 18400.0,
    status: 'Completed',
    billingCycle: 'Annual',
    region: 'North America',
  },
  {
    id: 'EXP-2026-1192',
    date: '2026-12-12',
    customer: 'LinkedIn Marketing Solutions',
    email: 'ads-receipts@linkedin.com',
    description: 'Q4 B2B demand-gen campaign',
    category: 'Marketing',
    type: 'expense',
    paymentMethod: 'Corp Card •••• 8810',
    amount: -4680.0,
    status: 'Pending',
    billingCycle: 'Monthly',
    region: 'Global',
    notes: 'Invoice under budget review by Growth Lead.',
  },
  {
    id: 'INV-2026-4807',
    date: '2026-12-11',
    customer: 'Solstice Energy Tech',
    email: 'payables@solsticeenergy.io',
    description: 'Scale Plan — Monthly Subscription',
    category: 'Subscription',
    type: 'income',
    paymentMethod: 'Visa •••• 7731',
    amount: 3490.0,
    status: 'Completed',
    billingCycle: 'Monthly',
    region: 'North America',
  },
  {
    id: 'INV-2026-4806',
    date: '2026-12-10',
    customer: 'Caledonia Retail Partners',
    email: 'finance@caledoniaretail.com',
    description: 'Growth Plan — Seat Expansion (+18)',
    category: 'Subscription',
    type: 'income',
    paymentMethod: 'Amex •••• 3008',
    amount: 2160.0,
    status: 'Completed',
    billingCycle: 'Monthly',
    region: 'EMEA',
  },
  {
    id: 'EXP-2026-1191',
    date: '2026-12-09',
    customer: 'Datadog Inc.',
    email: 'billing@datadoghq.com',
    description: 'APM logs & observability subscription',
    category: 'Software',
    type: 'expense',
    paymentMethod: 'Corp Card •••• 8810',
    amount: -2850.0,
    status: 'Completed',
    billingCycle: 'Monthly',
    region: 'North America',
  },
  {
    id: 'INV-2026-4805',
    date: '2026-12-08',
    customer: 'Redwood BioAnalytics',
    email: 'ap@redwoodbio.com',
    description: 'Enterprise Advisory & API Setup',
    category: 'Services',
    type: 'income',
    paymentMethod: 'ACH Wire',
    amount: 9200.0,
    status: 'Pending',
    billingCycle: 'One-time',
    region: 'North America',
  },
  {
    id: 'INV-2026-4804',
    date: '2026-12-07',
    customer: 'Vanguard Marine Supply',
    email: 'billing@vanguardmarine.net',
    description: 'Growth Plan — Monthly Subscription',
    category: 'Subscription',
    type: 'income',
    paymentMethod: 'Visa •••• 5520',
    amount: 1980.0,
    status: 'Failed',
    billingCycle: 'Monthly',
    region: 'APAC',
    notes: 'Expired card on file. Automated reminder sent.',
  },
  {
    id: 'EXP-2026-1190',
    date: '2026-12-05',
    customer: 'Snowflake Computing',
    email: 'invoicing@snowflake.com',
    description: 'Data warehouse credits',
    category: 'Cloud Infra',
    type: 'expense',
    paymentMethod: 'ACH Wire',
    amount: -5120.75,
    status: 'Completed',
    billingCycle: 'Monthly',
    region: 'US-West',
  },
  {
    id: 'INV-2026-4803',
    date: '2026-12-04',
    customer: 'Alderwood Insurance',
    email: 'vendors@alderwoodins.com',
    description: 'Enterprise Renewal — 200 seats',
    category: 'Enterprise',
    type: 'income',
    paymentMethod: 'ACH Wire',
    amount: 31200.0,
    status: 'Completed',
    billingCycle: 'Annual',
    region: 'North America',
  },
  {
    id: 'EXP-2026-1189',
    date: '2026-12-03',
    customer: 'Figma Enterprise',
    email: 'billing@figma.com',
    description: 'Design & product workspace licenses',
    category: 'Software',
    type: 'expense',
    paymentMethod: 'Corp Card •••• 8810',
    amount: -1440.0,
    status: 'Completed',
    billingCycle: 'Monthly',
    region: 'North America',
  },
  {
    id: 'INV-2026-4802',
    date: '2026-12-02',
    customer: 'Cobalt Mobility',
    email: 'finance@cobaltmobility.de',
    description: 'Scale Plan — Quarterly Billing',
    category: 'Subscription',
    type: 'income',
    paymentMethod: 'SEPA Direct Debit',
    amount: 7650.0,
    status: 'Completed',
    billingCycle: 'Quarterly',
    region: 'EMEA',
  },
  {
    id: 'INV-2026-4801',
    date: '2026-12-01',
    customer: 'Pinnacle Freight Tech',
    email: 'ap@pinnaclefreight.com',
    description: 'Enterprise Add-on — SSO & Audit Logs',
    category: 'Enterprise',
    type: 'income',
    paymentMethod: 'ACH Wire',
    amount: 5400.0,
    status: 'Failed',
    billingCycle: 'Annual',
    region: 'North America',
    notes: 'Bank routing number mismatch flagged by processor.',
  },
];

export const PLAN_BREAKDOWN: PlanBreakdown[] = [
  { plan: 'Enterprise', mrr: 68400, customers: 24, arpu: 2850, growth: 18.4, share: 53.2 },
  { plan: 'Scale', mrr: 31250, customers: 62, arpu: 504, growth: 11.9, share: 24.3 },
  { plan: 'Growth', mrr: 19800, customers: 148, arpu: 134, growth: 7.2, share: 15.4 },
  { plan: 'Starter', mrr: 9000, customers: 310, arpu: 29, growth: 3.1, share: 7.1 },
];

export const CUSTOMERS: CustomerAccount[] = [
  {
    id: 'CUS-101',
    name: 'Alderwood Insurance',
    industry: 'Financial Services',
    plan: 'Enterprise',
    mrr: 14200,
    seats: 200,
    status: 'Active',
    renewalDate: '2027-12-04',
    contact: 'David Callahan',
    email: 'd.callahan@alderwoodins.com',
    nrr: 124,
  },
  {
    id: 'CUS-102',
    name: 'Northstar Logistics',
    industry: 'Supply Chain',
    plan: 'Enterprise',
    mrr: 11800,
    seats: 120,
    status: 'Active',
    renewalDate: '2027-12-18',
    contact: 'Hannah Mercer',
    email: 'hmercer@northstarlogistics.io',
    nrr: 118,
  },
  {
    id: 'CUS-103',
    name: 'Bluepeak Robotics',
    industry: 'Industrial Automation',
    plan: 'Enterprise',
    mrr: 9400,
    seats: 85,
    status: 'Active',
    renewalDate: '2027-06-15',
    contact: 'Kenji Takahashi',
    email: 'ktakahashi@bluepeakrobotics.com',
    nrr: 112,
  },
  {
    id: 'CUS-104',
    name: 'Meridian Freight Group',
    industry: 'Logistics',
    plan: 'Scale',
    mrr: 6890,
    seats: 64,
    status: 'Active',
    renewalDate: '2027-03-16',
    contact: 'Claire Bennett',
    email: 'c.bennett@meridianfreight.co.uk',
    nrr: 106,
  },
  {
    id: 'CUS-105',
    name: 'Harborview Capital',
    industry: 'Asset Management',
    plan: 'Scale',
    mrr: 5400,
    seats: 42,
    status: 'At Risk',
    renewalDate: '2027-01-28',
    contact: 'Marcus Reed',
    email: 'mreed@harborviewcap.com',
    nrr: 91,
  },
  {
    id: 'CUS-106',
    name: 'Cobalt Mobility',
    industry: 'Transportation',
    plan: 'Scale',
    mrr: 4950,
    seats: 58,
    status: 'Active',
    renewalDate: '2027-03-02',
    contact: 'Lukas Weber',
    email: 'l.weber@cobaltmobility.de',
    nrr: 109,
  },
  {
    id: 'CUS-107',
    name: 'Kestrel Health Systems',
    industry: 'Healthcare SaaS',
    plan: 'Growth',
    mrr: 4250,
    seats: 38,
    status: 'Active',
    renewalDate: '2027-04-17',
    contact: 'Priya Nair',
    email: 'pnair@kestrelhealth.com',
    nrr: 115,
  },
  {
    id: 'CUS-108',
    name: 'Solstice Energy Tech',
    industry: 'Clean Energy',
    plan: 'Growth',
    mrr: 3490,
    seats: 29,
    status: 'Trial',
    renewalDate: '2027-01-11',
    contact: 'Rachel Alvarez',
    email: 'r.alvarez@solsticeenergy.io',
    nrr: 100,
  },
  {
    id: 'CUS-109',
    name: 'Vanguard Marine Supply',
    industry: 'Maritime',
    plan: 'Growth',
    mrr: 1980,
    seats: 18,
    status: 'At Risk',
    renewalDate: '2027-01-07',
    contact: 'Owen Gallagher',
    email: 'ogallagher@vanguardmarine.net',
    nrr: 84,
  },
  {
    id: 'CUS-110',
    name: 'Caledonia Retail Partners',
    industry: 'Retail',
    plan: 'Growth',
    mrr: 2160,
    seats: 32,
    status: 'Active',
    renewalDate: '2027-05-10',
    contact: 'Fiona Stewart',
    email: 'fstewart@caledoniaretail.com',
    nrr: 121,
  },
];
