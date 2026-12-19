import { Download, Globe, Menu, Moon, Sun } from 'lucide-react';
import { NavSection, TimeRange } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';

interface TopBarProps {
  activeSection: NavSection;
  timeRange: TimeRange;
  onChangeTimeRange: (range: TimeRange) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onExportCsv: () => void;
}

const RANGE_OPTIONS: Array<{ value: TimeRange; label: string }> = [
  { value: '30d', label: '30D' },
  { value: '90d', label: '90D' },
  { value: '12m', label: '12M' },
];

export function TopBar({
  activeSection,
  timeRange,
  onChangeTimeRange,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
  onExportCsv,
}: TopBarProps) {
  const { language, toggleLanguage, t, navLabel } = useLanguage();

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95 sm:px-6 lg:px-8">
      {/* Left: mobile menu button + breadcrumbs */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100 lg:hidden cursor-pointer"
          aria-label={t('openMenu')}
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-2 text-sm whitespace-nowrap"
        >
          <span className="hidden text-slate-500 dark:text-slate-400 sm:inline">
            FinPulse
          </span>
          <span
            className="hidden text-slate-300 dark:text-slate-700 sm:inline"
            aria-hidden="true"
          >
            /
          </span>
          <span className="truncate font-semibold text-slate-900 dark:text-slate-100">
            {navLabel(activeSection)}
          </span>
        </nav>
      </div>

      {/* Right: timeframe selector, language toggle, theme toggle, export CSV */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <div
          role="group"
          aria-label="Time range"
          dir="ltr"
          className="hidden items-center gap-0.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800 md:flex"
        >
          {RANGE_OPTIONS.map((opt) => {
            const active = timeRange === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeTimeRange(opt.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
                aria-pressed={active}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Language Toggle */}
        <button
          type="button"
          onClick={toggleLanguage}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
          aria-label={t('switchLanguage')}
          title={t('switchLanguage')}
        >
          <Globe className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
          <span>{language === 'en' ? 'عربي' : 'EN'}</span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          aria-label={isDark ? t('switchToLight') : t('switchToDark')}
          title={isDark ? t('switchToLight') : t('switchToDark')}
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-slate-600" />
          )}
        </button>

        {/* Export CSV */}
        <button
          type="button"
          onClick={onExportCsv}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-3 text-xs font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap cursor-pointer sm:px-3.5"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">{t('exportCsv')}</span>
        </button>
      </div>
    </header>
  );
}
