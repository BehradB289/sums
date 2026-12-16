import { useEffect, useRef } from 'react';

/**
 * Ambient Living Glass Background:
 * Fixed behind all content with 3 GPU-composited drifting warm orange glass orbs
 * and an architectural dot-grid layer that subtly responds to vertical scroll.
 */
export function GlassBackground() {
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (parallaxRef.current) {
          const offset = Math.min(120, window.scrollY * 0.045);
          parallaxRef.current.style.transform = `translate3d(0, ${-offset}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle top-down warm porcelain / obsidian ember radial wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(249,115,22,0.09),transparent_68%)] dark:bg-[radial-gradient(ellipse_80%_55%_at_50%_-12%,rgba(249,115,22,0.16),transparent_70%)]" />

      {/* Parallax container for 3 slow-drifting ambient glass orbs */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <div
          className="animate-orb-a absolute -top-24 -right-24 h-[440px] w-[440px] rounded-full opacity-55 blur-[110px] dark:opacity-28"
          style={{
            background:
              'radial-gradient(circle, rgba(249,115,22,0.28) 0%, rgba(251,146,60,0.08) 55%, transparent 75%)',
          }}
        />
        <div
          className="animate-orb-b absolute top-[38%] -left-32 h-[480px] w-[480px] rounded-full opacity-45 blur-[120px] dark:opacity-24"
          style={{
            background:
              'radial-gradient(circle, rgba(234,88,12,0.24) 0%, rgba(249,115,22,0.07) 58%, transparent 78%)',
          }}
        />
        <div
          className="animate-orb-c absolute -bottom-32 right-[18%] h-[420px] w-[420px] rounded-full opacity-40 blur-[115px] dark:opacity-22"
          style={{
            background:
              'radial-gradient(circle, rgba(251,146,60,0.25) 0%, rgba(249,115,22,0.05) 60%, transparent 78%)',
          }}
        />
      </div>

      {/* Ultra-fine architectural dot grid */}
      <div className="bg-architectural-grid absolute inset-0 opacity-75 dark:opacity-90" />
    </div>
  );
}
