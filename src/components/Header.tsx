import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import type { ThemeMode } from '../utils/exhibitionUtils';
import { ResilientImage, SchoolEmblemFallback } from './ProceduralVisuals';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({
  theme,
  onToggleTheme,
  activeSection,
  onNavigateSection,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-2.5 z-50 mx-auto w-full max-w-7xl px-2.5 sm:top-3 sm:px-6">
      <div
        className={`relative flex items-center justify-between gap-2 rounded-2xl px-2.5 transition-[height,box-shadow,border-color] duration-200 sm:gap-4 sm:rounded-3xl sm:px-5 lg:gap-6 ${
          scrolled
            ? 'glass-panel-strong h-[62px] sm:h-[68px]'
            : 'glass-panel h-[66px] sm:h-[76px]'
        }`}
      >
        {/* Zone 1 (RTL Start): Larger Complex Emblem & Full Unclipped Brand Title */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="group flex shrink-0 items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050507] sm:gap-3"
        >
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-orange-500/30 bg-white/95 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:bg-black sm:h-13 sm:w-13">
            <ResilientImage
              src={siteConfig.header.schoolLogoLitePath}
              hdSrc={siteConfig.header.schoolLogoPath}
              alt={siteConfig.header.siteTitle}
              className="h-full w-full object-contain p-0.5"
              fallback={<SchoolEmblemFallback size="sm" />}
            />
          </span>
          <span className="whitespace-nowrap text-[clamp(11.5px,3.1vw,17px)] font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            {siteConfig.header.siteTitle}
          </span>
        </a>

        {/* Zone 2 (Center): Single-Line Section Navigation (shown on lg+ so md tablets never crowd or wrap) */}
        <nav
          aria-label="ناوبری اصلی نمایشگاه"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {siteConfig.header.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 xl:px-3.5 ${
                  isActive
                    ? 'bg-orange-500/12 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300'
                    : 'text-slate-700 hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/8 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-3 bottom-1 left-3 h-[2px] rounded-full bg-gradient-to-l from-orange-500 to-orange-600 transition-transform duration-300 ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3 (RTL End): Theme Toggle & Mobile/Tablet Menu Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="تغییر تم روشن و تاریک"
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
            className={`group relative flex h-9 w-9 items-center justify-center rounded-xl border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 active:scale-95 sm:h-10 sm:w-auto sm:gap-2 sm:px-3.5 ${
              theme === 'dark'
                ? 'border-orange-500/30 bg-zinc-900/85 text-orange-300 hover:border-orange-400/55 hover:bg-orange-500/20 hover:text-orange-200'
                : 'border-orange-500/20 bg-white/75 text-slate-700 hover:border-orange-500/45 hover:bg-orange-50/90 hover:text-orange-600'
            }`}
          >
            <span className="relative h-5 w-5">
              {/* Custom SVG Sun Icon (Light Mode) */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${
                  theme === 'light'
                    ? 'rotate-0 scale-100 opacity-100 text-orange-600'
                    : '-rotate-90 scale-50 opacity-0'
                }`}
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56" />
              </svg>
              {/* Custom SVG Crescent Moon Icon (Dark Mode) */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                className={`absolute inset-0 h-5 w-5 transition-all duration-500 ${
                  theme === 'dark'
                    ? 'rotate-0 scale-100 opacity-100 text-orange-300'
                    : 'rotate-90 scale-50 opacity-0'
                }`}
                aria-hidden="true"
              >
                <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z" />
              </svg>
            </span>
            <span className="hidden whitespace-nowrap text-xs font-semibold sm:inline">
              {theme === 'dark' ? 'حالت تاریک' : 'حالت روشن'}
            </span>
          </button>

          {/* Mobile & Tablet Hamburger / Close Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'بستن فهرست بخش‌ها' : 'باز کردن فهرست بخش‌ها'}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/20 bg-white/75 text-slate-800 transition-colors hover:border-orange-500/45 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-zinc-900/85 dark:text-slate-100 sm:h-10 sm:w-10 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <>
                  <path d="M6 6L18 18" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7H20" />
                  <path d="M4 12H20" />
                  <path d="M8 17H20" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Sleek Frosted Glass Mobile/Tablet Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="فهرست موبایل نمایشگاه"
          className="glass-panel-strong mt-2.5 flex flex-col gap-1.5 rounded-2xl p-3 lg:hidden"
        >
          {siteConfig.header.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-orange-500/14 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300'
                    : 'text-slate-700 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/8'
                }`}
              >
                <span>{item.label}</span>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 opacity-60"
                  aria-hidden="true"
                >
                  <path d="M12.5 5L7.5 10L12.5 15" />
                </svg>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
