import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { NavSection, TimeRange, TransactionStatus } from '../data/financialData';

export type Language = 'en' | 'ar';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isRtl: boolean;
  t: (key: TranslationKey) => string;
  navLabel: (section: NavSection) => string;
  statusLabel: (status: TransactionStatus) => string;
  rangeLabel: (range: TimeRange) => string;
  kpiLabel: (id: 'revenue' | 'users' | 'growth' | 'churn') => string;
  categoryLabel: (category: string) => string;
  planLabel: (plan: string) => string;
  billingCycleLabel: (cycle: string) => string;
  regionLabel: (region: string) => string;
}

const TRANSLATIONS = {
  en: {
    workspace: 'Workspace',
    collapseSidebar: 'Collapse sidebar',
    expandSidebar: 'Expand sidebar',
    roleTitle: 'VP of Finance',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    switchLanguage: 'Switch to Arabic',
    exportCsv: 'Export CSV',
    exportedToast: 'Exported {count} transactions to CSV',
    addedToast: 'Transaction {id} added to ledger',
    deletedToast: 'Removed custom transaction {id}',
    overviewHeading: 'Financial Overview',
    overviewSub: 'Key metrics, revenue performance, and ledger activity across {period}.',
    revenueTrend: 'Revenue Trend',
    gross: 'gross',
    net: 'net',
    revenueSeries: 'Revenue',
    priorPeriod: 'Prior period',
    expensesSeries: 'Expenses',
    netProfit: 'Net profit',
    expenseBreakdown: 'Expense Breakdown',
    spent: 'spent',
    ofBudget: 'of budget',
    vsBudget: 'vs Budget',
    actual: 'Actual',
    budget: 'Budget',
    variance: 'Variance',
    filteredTo: 'Filtered to',
    clearFilter: 'Clear filter',
    clickBarHint: 'Click a bar to highlight category expenses in the table below.',
    recentTransactions: 'Recent Transactions',
    transactionsLedger: 'Transactions Ledger',
    showingResults: '{count} matching records',
    searchPlaceholder: 'Search customer, invoice ID, or description...',
    allStatuses: 'All',
    allCategories: 'All categories',
    dateCol: 'Date',
    customerCol: 'Customer',
    categoryCol: 'Category',
    amountCol: 'Amount',
    statusCol: 'Status',
    noTransactionsTitle: 'No matching transactions',
    noTransactionsSub: 'Try adjusting your search query or clearing active status and category filters.',
    resetFilters: 'Reset filters',
    showingRange: 'Showing {start}–{end} of {total}',
    prev: 'Previous',
    next: 'Next',
    transactionDetails: 'Transaction Details',
    invoiceId: 'Invoice ID',
    copyId: 'Copy ID',
    copied: 'Copied',
    billingCycle: 'Billing cycle',
    paymentMethod: 'Payment method',
    region: 'Region',
    contactEmail: 'Billing contact',
    notes: 'Notes',
    close: 'Close',
    income: 'Inflow',
    expense: 'Outflow',
    downloadReceipt: 'Download receipt',
    deleteTransaction: 'Remove entry',
    customBadge: 'Custom',
    // Ledger summary
    completedTotal: 'Completed volume',
    pendingTotal: 'Pending clearing',
    failedTotal: 'Failed volume',
    // Add transaction modal
    addTransaction: 'New transaction',
    addTransactionTitle: 'Record Transaction',
    addTransactionSub: 'Saved locally in your browser and included in CSV exports.',
    typeLabel: 'Type',
    customerNameLabel: 'Customer or vendor',
    descriptionLabel: 'Description',
    amountLabel: 'Amount (USD)',
    emailLabel: 'Contact email',
    paymentMethodLabel: 'Payment method',
    notesLabel: 'Notes (optional)',
    saveTransaction: 'Save transaction',
    cancel: 'Cancel',
    requiredFieldsError: 'Please enter a customer name, description, and valid amount greater than 0.',
    footerCredit: 'صنع بواسطة محمد تامر',
    // Revenue view
    revHeading: 'Revenue Analytics',
    revSub: 'Recurring revenue mix, average revenue per account, and tier growth.',
    mrrLabel: 'Monthly Recurring Revenue',
    arrLabel: 'Annual Run Rate',
    nrrLabel: 'Net Revenue Retention',
    arpuLabel: 'Avg Revenue Per Account',
    planMix: 'Revenue by Plan Tier',
    planCol: 'Plan Tier',
    customersCol: 'Accounts',
    mrrCol: 'MRR',
    arpuCol: 'ARPU',
    growthCol: 'Growth',
    shareCol: 'Share',
    // Expenses view
    expHeading: 'Expense Management',
    expSub: 'Departmental spend tracking, budget variance, and operating efficiency.',
    totalSpend: 'Total Spend',
    totalBudget: 'Allocated Budget',
    budgetRemaining: 'Remaining Budget',
    overBudgetCats: 'Over-budget Categories',
    categorySummary: 'Spend by Department',
    ownerCol: 'Owner',
    utilizationCol: 'Utilization',
    // Customers view
    custHeading: 'Customer Accounts',
    custSub: 'Active SaaS accounts sorted by monthly recurring revenue and renewal window.',
    searchCustomers: 'Search customer, industry, or contact...',
    renewalCol: 'Renewal',
    seatsCol: 'Seats',
    nrrCol: 'NRR',
    activeStatus: 'Active',
    atRiskStatus: 'At Risk',
    trialStatus: 'Trial',
    noCustomersTitle: 'No matching accounts',
    noCustomersSub: 'Clear your search or status filter to view all accounts.',
    customerDetails: 'Account Details',
    primaryContact: 'Primary contact',
    industryLabel: 'Industry',
    annualContract: 'Annual contract value',
    clickAccountHint: 'Select any account row to view renewal and contact details.',
    vsPrior30: 'vs prior 30 days',
    vsPriorQuarter: 'vs prior quarter',
    avgQuarterlyPace: 'avg quarterly pace',
    vsPriorYear: 'vs prior year',
    trailing12Avg: 'trailing 12m avg',
  },
  ar: {
    workspace: 'مساحة العمل',
    collapseSidebar: 'طي القائمة',
    expandSidebar: 'توسيع القائمة',
    roleTitle: 'نائب رئيس المالية',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
    switchToLight: 'التبديل إلى الوضع الفاتح',
    switchToDark: 'التبديل إلى الوضع الداكن',
    switchLanguage: 'Switch to English',
    exportCsv: 'تصدير CSV',
    exportedToast: 'تم تصدير {count} معاملة إلى ملف CSV',
    addedToast: 'تمت إضافة المعاملة {id} إلى السجل',
    deletedToast: 'تم حذف المعاملة المخصصة {id}',
    overviewHeading: 'النظرة المالية العامة',
    overviewSub: 'المؤشرات الرئيسية وأداء الإيرادات وحركة المعاملات خلال {period}.',
    revenueTrend: 'اتجاه الإيرادات',
    gross: 'إجمالي',
    net: 'صافي',
    revenueSeries: 'الإيرادات',
    priorPeriod: 'الفترة السابقة',
    expensesSeries: 'المصروفات',
    netProfit: 'صافي الربح',
    expenseBreakdown: 'توزيع المصروفات',
    spent: 'تم إنفاق',
    ofBudget: 'من الميزانية',
    vsBudget: 'مقابل الميزانية',
    actual: 'الفعلي',
    budget: 'الميزانية',
    variance: 'الفرق',
    filteredTo: 'مُصفّى حسب',
    clearFilter: 'مسح التصفية',
    clickBarHint: 'اضغط على أي عمود لتصفية مصروفات الفئة في الجدول أدناه.',
    recentTransactions: 'أحدث المعاملات',
    transactionsLedger: 'سجل المعاملات',
    showingResults: '{count} سجل مطابق',
    searchPlaceholder: 'ابحث باسم العميل أو رقم الفاتورة أو الوصف...',
    allStatuses: 'الكل',
    allCategories: 'جميع الفئات',
    dateCol: 'التاريخ',
    customerCol: 'العميل',
    categoryCol: 'الفئة',
    amountCol: 'المبلغ',
    statusCol: 'الحالة',
    noTransactionsTitle: 'لا توجد معاملات مطابقة',
    noTransactionsSub: 'جرّب تعديل عبارة البحث أو مسح عوامل تصفية الحالة والفئة.',
    resetFilters: 'إعادة ضبط التصفية',
    showingRange: 'عرض {start}–{end} من {total}',
    prev: 'السابق',
    next: 'التالي',
    transactionDetails: 'تفاصيل المعاملة',
    invoiceId: 'رقم الفاتورة',
    copyId: 'نسخ الرقم',
    copied: 'تم النسخ',
    billingCycle: 'دورة الفوترة',
    paymentMethod: 'طريقة الدفع',
    region: 'المنطقة',
    contactEmail: 'البريد المالي',
    notes: 'ملاحظات',
    close: 'إغلاق',
    income: 'وارد',
    expense: 'مصروف',
    downloadReceipt: 'تنزيل الإيصال',
    deleteTransaction: 'حذف السجل',
    customBadge: 'مخصصة',
    // Ledger summary
    completedTotal: 'إجمالي المكتمل',
    pendingTotal: 'قيد التسوية',
    failedTotal: 'إجمالي الفاشل',
    // Add transaction modal
    addTransaction: 'معاملة جديدة',
    addTransactionTitle: 'تسجيل معاملة جديدة',
    addTransactionSub: 'تُحفظ محليًا في متصفحك وتُضمّن تلقائيًا عند تصدير CSV.',
    typeLabel: 'النوع',
    customerNameLabel: 'العميل أو المورد',
    descriptionLabel: 'الوصف',
    amountLabel: 'المبلغ (بالدولار)',
    emailLabel: 'البريد الإلكتروني',
    paymentMethodLabel: 'طريقة الدفع',
    notesLabel: 'ملاحظات (اختياري)',
    saveTransaction: 'حفظ المعاملة',
    cancel: 'إلغاء',
    requiredFieldsError: 'يرجى إدخال اسم العميل والوصف ومبلغ صحيح أكبر من 0.',
    footerCredit: 'صنع بواسطة محمد تامر',
    // Revenue view
    revHeading: 'تحليلات الإيرادات',
    revSub: 'توزيع الإيرادات المتكررة ومتوسط العائد لكل حساب ونمو الباقات.',
    mrrLabel: 'الإيراد المتكرر الشهري',
    arrLabel: 'معدل التشغيل السنوي',
    nrrLabel: 'صافي الاحتفاظ بالإيرادات',
    arpuLabel: 'متوسط الإيراد لكل حساب',
    planMix: 'الإيرادات حسب الباقة',
    planCol: 'الباقة',
    customersCol: 'الحسابات',
    mrrCol: 'MRR',
    arpuCol: 'متوسط الحساب',
    growthCol: 'النمو',
    shareCol: 'الحصة',
    // Expenses view
    expHeading: 'إدارة المصروفات',
    expSub: 'تتبع إنفاق الأقسام وفروقات الميزانية وكفاءة التشغيل.',
    totalSpend: 'إجمالي الإنفاق',
    totalBudget: 'الميزانية المخصصة',
    budgetRemaining: 'المتبقي من الميزانية',
    overBudgetCats: 'فئات تجاوزت الميزانية',
    categorySummary: 'الإنفاق حسب القسم',
    ownerCol: 'المسؤول',
    utilizationCol: 'نسبة الاستهلاك',
    // Customers view
    custHeading: 'حسابات العملاء',
    custSub: 'حسابات SaaS النشطة مرتبة حسب الإيراد الشهري ومواعيد التجديد.',
    searchCustomers: 'ابحث باسم العميل أو القطاع أو جهة الاتصال...',
    renewalCol: 'موعد التجديد',
    seatsCol: 'المقاعد',
    nrrCol: 'NRR',
    activeStatus: 'نشط',
    atRiskStatus: 'معرض للخطر',
    trialStatus: 'تجريبي',
    noCustomersTitle: 'لا توجد حسابات مطابقة',
    noCustomersSub: 'امسح البحث أو تصفية الحالة لعرض جميع الحسابات.',
    customerDetails: 'تفاصيل الحساب',
    primaryContact: 'جهة الاتصال الرئيسية',
    industryLabel: 'القطاع',
    annualContract: 'قيمة العقد السنوي',
    clickAccountHint: 'اضغط على أي حساب لعرض تفاصيل التجديد وجهة الاتصال.',
    vsPrior30: 'مقارنة بآخر 30 يومًا',
    vsPriorQuarter: 'مقارنة بالربع السابق',
    avgQuarterlyPace: 'متوسط الربع',
    vsPriorYear: 'مقارنة بالعام السابق',
    trailing12Avg: 'متوسط آخر 12 شهرًا',
  },
} as const;

export type TranslationKey = keyof typeof TRANSLATIONS.en;

const NAV_LABELS: Record<Language, Record<NavSection, string>> = {
  en: {
    overview: 'Overview',
    revenue: 'Revenue',
    expenses: 'Expenses',
    transactions: 'Transactions',
    customers: 'Customers',
  },
  ar: {
    overview: 'نظرة عامة',
    revenue: 'الإيرادات',
    expenses: 'المصروفات',
    transactions: 'المعاملات',
    customers: 'العملاء',
  },
};

const STATUS_LABELS: Record<Language, Record<TransactionStatus, string>> = {
  en: {
    Completed: 'Completed',
    Pending: 'Pending',
    Failed: 'Failed',
  },
  ar: {
    Completed: 'مكتملة',
    Pending: 'قيد الانتظار',
    Failed: 'فاشلة',
  },
};

const RANGE_LABELS: Record<Language, Record<TimeRange, string>> = {
  en: {
    '30d': 'Last 30 days',
    '90d': 'Last 90 days',
    '12m': 'Last 12 months',
  },
  ar: {
    '30d': 'آخر 30 يومًا',
    '90d': 'آخر 90 يومًا',
    '12m': 'آخر 12 شهرًا',
  },
};

const KPI_LABELS: Record<Language, Record<'revenue' | 'users' | 'growth' | 'churn', string>> = {
  en: {
    revenue: 'Total Revenue',
    users: 'Active Users',
    growth: 'Monthly Growth',
    churn: 'Churn Rate',
  },
  ar: {
    revenue: 'إجمالي الإيرادات',
    users: 'المستخدمون النشطون',
    growth: 'النمو الشهري',
    churn: 'معدل التسرب',
  },
};

const CATEGORY_LABELS: Record<Language, Record<string, string>> = {
  en: {
    Payroll: 'Payroll',
    'Cloud Infra': 'Cloud Infra',
    Marketing: 'Marketing',
    Software: 'Software',
    Operations: 'Operations',
    Subscription: 'Subscription',
    Enterprise: 'Enterprise',
    Services: 'Services',
  },
  ar: {
    Payroll: 'الرواتب',
    'Cloud Infra': 'البنية السحابية',
    Marketing: 'التسويق',
    Software: 'البرمجيات',
    Operations: 'العمليات',
    Subscription: 'اشتراك',
    Enterprise: 'مؤسسات',
    Services: 'خدمات',
  },
};

const PLAN_LABELS: Record<Language, Record<string, string>> = {
  en: {
    Enterprise: 'Enterprise',
    Scale: 'Scale',
    Growth: 'Growth',
    Starter: 'Starter',
  },
  ar: {
    Enterprise: 'المؤسسات',
    Scale: 'التوسع',
    Growth: 'النمو',
    Starter: 'الأساسية',
  },
};

const BILLING_CYCLE_LABELS: Record<Language, Record<string, string>> = {
  en: {
    Annual: 'Annual',
    Quarterly: 'Quarterly',
    Monthly: 'Monthly',
    'Bi-weekly': 'Bi-weekly',
    'One-time': 'One-time',
  },
  ar: {
    Annual: 'سنوي',
    Quarterly: 'ربع سنوي',
    Monthly: 'شهري',
    'Bi-weekly': 'نصف شهري',
    'One-time': 'مرة واحدة',
  },
};

const REGION_LABELS: Record<Language, Record<string, string>> = {
  en: {
    'North America': 'North America',
    EMEA: 'EMEA',
    APAC: 'APAC',
    Global: 'Global',
    'US-West': 'US-West',
    'US-East / EU-West': 'US-East / EU-West',
  },
  ar: {
    'North America': 'أمريكا الشمالية',
    EMEA: 'أوروبا والشرق الأوسط وأفريقيا',
    APAC: 'آسيا والمحيط الهادئ',
    Global: 'عالمي',
    'US-West': 'غرب الولايات المتحدة',
    'US-East / EU-West': 'شرق أمريكا / غرب أوروبا',
  },
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'finpulse-language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  });

  const isRtl = language === 'ar';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language, isRtl]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () =>
    setLanguageState((prev) => (prev === 'en' ? 'ar' : 'en'));

  const t = (key: TranslationKey) => TRANSLATIONS[language][key];
  const navLabel = (section: NavSection) => NAV_LABELS[language][section];
  const statusLabel = (status: TransactionStatus) =>
    STATUS_LABELS[language][status];
  const rangeLabel = (range: TimeRange) => RANGE_LABELS[language][range];
  const kpiLabel = (id: 'revenue' | 'users' | 'growth' | 'churn') =>
    KPI_LABELS[language][id];
  const categoryLabel = (category: string) =>
    CATEGORY_LABELS[language][category] ?? category;
  const planLabel = (plan: string) => PLAN_LABELS[language][plan] ?? plan;
  const billingCycleLabel = (cycle: string) =>
    BILLING_CYCLE_LABELS[language][cycle] ?? cycle;
  const regionLabel = (region: string) => REGION_LABELS[language][region] ?? region;

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        isRtl,
        t,
        navLabel,
        statusLabel,
        rangeLabel,
        kpiLabel,
        categoryLabel,
        planLabel,
        billingCycleLabel,
        regionLabel,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
