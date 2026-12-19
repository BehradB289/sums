import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import {
  computePreloadProgress,
  resolvePublicAsset,
  toPersianDigits,
  type ThemeMode,
} from '../utils/exhibitionUtils';

interface PagePreloaderProps {
  theme: ThemeMode;
}

/**
 * Full-screen architectural preloader tailored for GitHub Pages and slower
 * networks: waits for all primary exhibition images (complex logo, autumn
 * campus photo, and 3D Artemis character) and fonts to load and decode before
 * gracefully revealing the page with zero image pop-in.
 */
export function PagePreloader({ theme }: PagePreloaderProps) {
  const [progress, setProgress] = useState<number>(8);
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(true);

  useEffect(() => {
    // Seamlessly remove the instant inline HTML boot loader once React's preloader is mounted
    const initialBoot = document.getElementById('initial-boot-loader');
    if (initialBoot) {
      initialBoot.remove();
    }

    // Allow instant inspection of the loading screen via ?previewLoader=1 if ever needed
    const params = new URLSearchParams(window.location.search);
    const forcePreview = params.get('previewLoader') === '1';

    const institutionalLitePaths = siteConfig.closingSection.institutionalLogos.logos
      .map((logo) => logo.logoLitePath)
      .filter((p): p is string => Boolean(p));

    const assetPaths = Array.from(
      new Set([
        siteConfig.header.schoolLogoLitePath,
        siteConfig.hero.schoolPhotoLitePath,
        siteConfig.artemisSection.environmentImageLitePath,
        ...institutionalLitePaths,
      ])
    ).map((path) => resolvePublicAsset(path, import.meta.env.BASE_URL));

    // Total tasks = all 6 lightweight critical images (~364 KB combined)
    const totalTasks = assetPaths.length;
    let completedTasks = 0;
    let finished = false;
    let fadeTimer: number | null = null;
    let unmountTimer: number | null = null;

    const finishPreload = () => {
      if (finished || forcePreview) return;
      finished = true;
      setProgress(100);

      // Brief settle frame so visitors see 100% completion smoothly before reveal
      fadeTimer = window.setTimeout(() => {
        setIsFadingOut(true);
        unmountTimer = window.setTimeout(() => {
          setIsMounted(false);
        }, 380);
      }, 180);
    };

    const markTaskComplete = () => {
      completedTasks += 1;
      const pct = computePreloadProgress(completedTasks, totalTasks);
      setProgress((prev) => Math.max(prev, pct));
      if (completedTasks >= totalTasks) {
        finishPreload();
      }
    };

    // Preload and decode every lightweight image so every <img> is 100% ready at reveal
    const imageCleanups: Array<() => void> = [];
    assetPaths.forEach((src) => {
      const img = new Image();
      let settled = false;

      const onSettle = () => {
        if (settled) return;
        settled = true;
        markTaskComplete();
      };

      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(onSettle).catch(onSettle);
        } else {
          onSettle();
        }
      };
      img.onerror = onSettle;
      img.src = src;

      imageCleanups.push(() => {
        img.onload = null;
        img.onerror = null;
      });
    });

    // Generous 20s offline safety net (lite images are only ~276 KB total so they load fast)
    const hardTimeout = window.setTimeout(finishPreload, 20000);

    return () => {
      imageCleanups.forEach((cleanup) => cleanup());
      window.clearTimeout(hardTimeout);
      if (fadeTimer !== null) window.clearTimeout(fadeTimer);
      if (unmountTimer !== null) window.clearTimeout(unmountTimer);
    };
  }, []);

  // Lock body scrolling only while the preloader curtain is actively visible
  useEffect(() => {
    if (!isMounted) return;
    const prevOverflow = document.body.style.overflow;
    if (!isFadingOut) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = prevOverflow;
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMounted, isFadingOut]);

  if (!isMounted) return null;

  const isDark = theme === 'dark';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="در حال بارگذاری تصاویر نمایشگاه"
      data-testid="page-preloader"
      data-status={isFadingOut ? 'ready' : 'loading'}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 transition-opacity duration-400 ease-out ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      } ${isDark ? 'bg-[#050507] text-slate-100' : 'bg-[#FFFBF7] text-slate-900'}`}
    >
      {/* Subtle Ambient Orange Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(249, 115, 22, 0.24) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(249, 115, 22, 0.18) 0%, transparent 70%)',
        }}
      />

      {/* Pure Circular Inline Vector Orbital Loader (Zero external image dependency) */}
      <div className="relative flex flex-col items-center text-center">
        <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          {/* Outer Rotating Orange Orbital Arc */}
          <svg
            viewBox="0 0 120 120"
            fill="none"
            className="absolute inset-0 h-full w-full animate-spin"
            style={{ animationDuration: '2.2s' }}
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke={isDark ? 'rgba(249, 115, 22, 0.16)' : 'rgba(249, 115, 22, 0.2)'}
              strokeWidth="2.5"
            />
            <path
              d="M60 6 A54 54 0 0 1 114 60"
              stroke="url(#preloaderOuterArc)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="preloaderOuterArc" x1="60" y1="6" x2="114" y2="60">
                <stop stopColor="#FDBA74" />
                <stop offset="1" stopColor="#EA580C" />
              </linearGradient>
            </defs>
          </svg>

          {/* Inner Counter-Rotating Dashed Ring */}
          <svg
            viewBox="0 0 120 120"
            fill="none"
            className="absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)] animate-spin"
            style={{ animationDuration: '4.8s', animationDirection: 'reverse' }}
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="46"
              stroke={isDark ? 'rgba(251, 146, 60, 0.34)' : 'rgba(234, 88, 12, 0.28)'}
              strokeWidth="1.8"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
          </svg>

          {/* Circular Glass Core with Research Spark */}
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/35 shadow-[0_10px_28px_-8px_rgba(249,115,22,0.45)] sm:h-16 sm:w-16 ${
              isDark ? 'bg-black/90' : 'bg-white/95'
            }`}
          >
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-7 w-7 text-orange-500 sm:h-8 sm:w-8"
              aria-hidden="true"
            >
              <path
                d="M18 4L21.4 14.6L32 18L21.4 21.4L18 32L14.6 21.4L4 18L14.6 14.6L18 4Z"
                fill="currentColor"
                fillOpacity="0.2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="18" cy="18" r="3" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Title & Status */}
        <p className="mt-6 text-base font-black tracking-tight sm:text-lg">
          {siteConfig.header.siteTitle}
        </p>
        <p
          className={`mt-1.5 text-xs font-medium sm:text-sm ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          در حال بارگذاری تصاویر و آماده‌سازی فضای نمایشگاه
        </p>

        {/* Smooth Orange Progress Track */}
        <div className="mt-6 w-64 max-w-[82vw] sm:w-72">
          <div
            className={`h-2 w-full overflow-hidden rounded-full ${
              isDark ? 'bg-white/10' : 'bg-orange-500/12'
            }`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-l from-amber-400 via-orange-500 to-orange-600 transition-[width] duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-xs font-bold">
            <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
              بارگذاری محتوای نمایشگاه
            </span>
            <span className="text-orange-600 dark:text-orange-400">
              {toPersianDigits(progress)}٪
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
