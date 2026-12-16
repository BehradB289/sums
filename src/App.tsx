import { useCallback, useEffect, useState } from 'react';
import { AcknowledgementsSection } from './components/AcknowledgementsSection';
import { ArtemisSection } from './components/ArtemisSection';
import { GlassBackground } from './components/GlassBackground';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PagePreloader } from './components/PagePreloader';
import { ProjectsPortalSection } from './components/ProjectsPortalSection';
import { siteConfig } from './config/siteConfig';
import {
  resolveThemePreference,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './utils/exhibitionUtils';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return resolveThemePreference(window.localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'light';
    }
  });

  const [activeSection, setActiveSection] = useState<string>('hero');

  // Synchronize Tailwind .dark class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [theme]);

  // Track currently visible section for Header active state
  useEffect(() => {
    const sectionIds = siteConfig.header.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const handleBackToTop = useCallback(() => {
    setActiveSection('hero');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  return (
    <div className="relative min-h-screen text-slate-900 selection:bg-orange-500/20 selection:text-orange-900 dark:text-slate-100 dark:selection:bg-orange-500/30 dark:selection:text-orange-100">
      <PagePreloader theme={theme} />
      <GlassBackground />

      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />

      <main className="relative z-10">
        <HeroSection onNavigateSection={handleNavigateSection} />
        <ArtemisSection />
        <ProjectsPortalSection />
        <AcknowledgementsSection onBackToTop={handleBackToTop} />
      </main>
    </div>
  );
}
