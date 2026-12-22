# FinPulse — SaaS Financial Analytics Dashboard

A clean, responsive SaaS financial analytics dashboard built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Recharts**, supporting **English / Arabic (RTL)** switching and **Light / Dark** themes.

## Features

- **Collapsible Sidebar Navigation**: Persistent desktop sidebar (expand/collapse) and slide-over mobile drawer across Overview, Revenue, Expenses, Transactions, and Customers views.
- **KPI Summary Cards**: Total Revenue, Active Users, Monthly Growth, and Churn Rate with tabular numerals, percentage trend indicators, and inline sparklines across `30D`, `90D`, and `12M` timeframes.
- **Interactive Charts**:
  - Revenue Trend line chart with toggles for Prior Period, Expenses, and Net Profit.
  - Expense Breakdown bar chart with Actual vs. Budget mode and click-to-filter category cross-highlighting.
- **Transactions Ledger**: Live search, status filter (`Completed`, `Pending`, `Failed`), category filter, sortable columns, pagination, filtered status volume totals, detail drawer with receipt download (JSON), local custom transaction entry (`localStorage`), and CSV export.
- **Bilingual & Dual Theme**: Instant switching between English (`LTR`) and Arabic (`RTL`) with locale-aware dates, plus persistent Light / Dark theme toggle.

## Local Development

```bash
npm install
npm run dev
```

## Build & Type Check

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects `vercel.json` (`framework: vite`, build command `npm run build`, output directory `dist`).
4. No environment variables are required.

---

صنع بواسطة محمد تامر
