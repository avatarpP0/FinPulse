import { useState } from 'react';
import {
  ArrowLeftRight,
  BarChart3,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  ReceiptText,
  Users,
  X,
} from 'lucide-react';
import { EXECUTIVE_AVATAR, NavSection } from '../data/financialData';
import { useLanguage } from '../i18n/LanguageContext';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'overview', icon: LayoutDashboard },
  { id: 'revenue', icon: BarChart3 },
  { id: 'expenses', icon: ReceiptText },
  { id: 'transactions', icon: ArrowLeftRight },
  { id: 'customers', icon: Users },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { t, navLabel, isRtl } = useLanguage();
  const [avatarFailed, setAvatarFailed] = useState(false);

  const handleNavClick = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  const renderNavContent = (isCollapsed: boolean) => (
    <div className="flex h-full flex-col border-e border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {/* Brand Header */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-slate-200 dark:border-slate-800 ${
          isCollapsed ? 'justify-center px-2' : 'justify-between px-5'
        }`}
      >
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="flex items-center gap-2.5 text-start whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="FinPulse"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
            <svg
              viewBox="0 0 24 24"
              className="h-4.5 w-4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 16l4-5 4 3 5-7 5 4" />
              <path d="M3 20h18" opacity="0.55" />
            </svg>
          </span>
          {!isCollapsed && (
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
              FinPulse
            </span>
          )}
        </button>

        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 lg:hidden cursor-pointer"
            aria-label={t('closeMenu')}
          >
            <X className="h-4.5 w-4.5" />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav
        className={`flex-1 space-y-1 overflow-y-auto py-4 ${
          isCollapsed ? 'px-2' : 'px-3'
        }`}
        aria-label={t('workspace')}
      >
        {!isCollapsed && (
          <p className="px-2.5 pb-2 text-xs font-medium text-slate-400 dark:text-slate-500">
            {t('workspace')}
          </p>
        )}
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const isActive = activeSection === id;
          const label = navLabel(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNavClick(id)}
              title={isCollapsed ? label : undefined}
              className={`group flex w-full items-center gap-3 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                isCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2'
              } ${
                isActive
                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon
                className={`h-4.5 w-4.5 shrink-0 ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'
                }`}
                aria-hidden="true"
              />
              {!isCollapsed && <span className="truncate">{label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="shrink-0 space-y-2 border-t border-slate-200 p-3 dark:border-slate-800">
        <button
          type="button"
          onClick={onToggleCollapse}
          className={`hidden lg:flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer ${
            isCollapsed ? 'justify-center' : ''
          }`}
          aria-label={isCollapsed ? t('expandSidebar') : t('collapseSidebar')}
        >
          {isCollapsed ? (
            <PanelLeftOpen
              className={`h-4 w-4 shrink-0 ${isRtl ? 'rotate-180' : ''}`}
            />
          ) : (
            <>
              <PanelLeftClose
                className={`h-4 w-4 shrink-0 ${isRtl ? 'rotate-180' : ''}`}
              />
              <span className="whitespace-nowrap">{t('collapseSidebar')}</span>
            </>
          )}
        </button>

        <div
          className={`flex items-center gap-3 rounded-lg pt-1 ${
            isCollapsed ? 'justify-center px-0' : 'px-2'
          }`}
        >
          {!avatarFailed ? (
            <img
              src={EXECUTIVE_AVATAR}
              alt="Elena Brooks"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover object-top dark:border-slate-700"
            />
          ) : (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
              EB
            </div>
          )}
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                Elena Brooks
              </p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {t('roleTitle')}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden shrink-0 transition-[width] duration-200 ease-out lg:block ${
          collapsed ? 'w-[68px]' : 'w-[248px]'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderNavContent(collapsed)}</div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 start-0 w-[264px] max-w-[82vw] shadow-xl">
            {renderNavContent(false)}
          </aside>
        </div>
      )}
    </>
  );
}
