import React, { useMemo, useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { buildHeadlineWords, computeTiltTransform, type TiltTransform } from '../utils/exhibitionUtils';
import {
  CampusArchitecturalFallback,
  ResilientImage,
  SchoolEmblemFallback,
} from './ProceduralVisuals';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

const DEFAULT_TILT: TiltTransform = {
  rotateX: 0,
  rotateY: 0,
  sheenX: 50,
  sheenY: 50,
};

export function HeroSection({ onNavigateSection }: HeroSectionProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<TiltTransform>(DEFAULT_TILT);
  const [isHoveringFrame, setIsHoveringFrame] = useState(false);

  const headlineWords = useMemo(
    () =>
      buildHeadlineWords(
        siteConfig.hero.animatedSubtitle,
        siteConfig.hero.highlightedPhrases
      ),
    []
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    setTilt(computeTiltTransform(e.clientX, e.clientY, rect, 4));
  };

  const handlePointerEnter = () => setIsHoveringFrame(true);

  const handlePointerLeave = () => {
    setIsHoveringFrame(false);
    setTilt(DEFAULT_TILT);
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-16"
    >
      <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Right Column (7 cols on Desktop — RTL Start): Ceremony Typography & Actions */}
        <div className="flex flex-col items-start lg:col-span-7">
          {/* Ceremonial Kicker Line */}
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-orange-700 dark:text-orange-400 sm:text-sm">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 shrink-0 text-orange-500"
              aria-hidden="true"
            >
              <path
                d="M10 2L12.1 7.9L18 10L12.1 12.1L10 18L7.9 12.1L2 10L7.9 7.9L10 2Z"
                fill="currentColor"
                fillOpacity="0.2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span>{siteConfig.hero.kickerBadge}</span>
          </div>

          {/* Complex Emblem Medallion + Official Name */}
          <div className="mt-4 flex flex-col items-start gap-3 sm:mt-5 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex h-22 w-22 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-orange-500/30 bg-white/95 p-1 shadow-[0_12px_28px_-10px_rgba(249,115,22,0.38)] ring-1 ring-orange-500/15 dark:bg-black sm:h-24 sm:w-24 sm:rounded-3xl">
              <ResilientImage
                src={siteConfig.header.schoolLogoLitePath}
                hdSrc={siteConfig.header.schoolLogoPath}
                alt={siteConfig.hero.schoolName}
                className="h-full w-full object-contain"
                fallback={<SchoolEmblemFallback size="md" />}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[clamp(13.5px,3.7vw,20px)] leading-snug font-extrabold whitespace-nowrap text-slate-900 dark:text-slate-100">
                {siteConfig.hero.schoolName}
              </span>
              <span className="mt-1 text-[clamp(11.5px,3.1vw,14px)] leading-relaxed font-medium text-slate-500 dark:text-slate-400">
                از کودکستان تا دبیرستان • دبیرخانه رویدادهای پژوهشی مجتمع
              </span>
            </div>
          </div>

          {/* Kinetic Word-by-Word Masked Headline */}
          <h1
            id="hero-heading"
            className="mt-5 max-w-2xl text-balance text-[1.7rem] leading-[1.45] font-black tracking-tight text-slate-950 dark:text-slate-50 sm:mt-6 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.35]"
          >
            {headlineWords.map((word) => (
              <span
                key={word.index}
                style={{ animationDelay: `${word.index * 55}ms` }}
                className={`animate-word-reveal ml-1.5 last:ml-0 sm:ml-2 ${
                  word.highlighted ? 'text-orange-gradient' : ''
                }`}
              >
                {word.text}
              </span>
            ))}
          </h1>

          {/* Refined Welcoming Lead Prose */}
          <p className="mt-4 max-w-2xl text-sm leading-[1.9] font-normal text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-[17px]">
            {siteConfig.hero.description}
          </p>

          {/* Hero CTA Action Row — Full-width safe on small mobile, inline on sm+ */}
          <div className="mt-7 flex w-full flex-col items-stretch gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <button
              type="button"
              onClick={() => onNavigateSection('artemis-ai')}
              className="btn-orange-glass inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3 text-sm font-bold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050507] sm:w-auto sm:px-7 sm:text-base"
            >
              <span>{siteConfig.hero.primaryCtaText}</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M14 6L6 14" />
                <path d="M13 14H6V7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => onNavigateSection('projects-portal')}
              className="glass-panel glass-panel-hover inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold whitespace-nowrap text-slate-800 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 active:scale-[0.98] dark:text-slate-100 dark:hover:text-orange-300 sm:w-auto sm:text-base"
            >
              <span>{siteConfig.hero.secondaryCtaText}</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M12.5 5L7.5 10L12.5 15" />
              </svg>
            </button>
          </div>
        </div>

        {/* Left Column (5 cols on Desktop — RTL End): Interactive 3D-Tilt School Photo Glass Frame */}
        <div className="lg:col-span-5" style={{ perspective: '1100px' }}>
          <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: isHoveringFrame
                ? 'transform 120ms ease-out'
                : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="glass-panel-strong relative overflow-hidden rounded-[26px] p-2.5 will-change-transform sm:rounded-[28px] sm:p-3"
          >
            {/* Inner Framed Photo Viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-orange-500/20 bg-orange-50/40 dark:bg-zinc-950 sm:rounded-[20px]">
              <ResilientImage
                src={siteConfig.hero.schoolPhotoLitePath}
                hdSrc={siteConfig.hero.schoolPhotoPath}
                alt={siteConfig.hero.schoolPhotoCaption}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                fallback={
                  <CampusArchitecturalFallback filenameHint={siteConfig.hero.schoolPhotoPath} />
                }
              />

              {/* Interactive Specular Glass Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHoveringFrame ? 0.5 : 0,
                  background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,255,255,0.34), transparent 58%)`,
                }}
              />

              {/* Measured Scrim + Floating Campus Caption (Single crisp line, never truncated) */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent px-2.5 pt-10 pb-2.5 sm:px-4 sm:pb-3.5">
                <div className="inline-flex max-w-full items-center gap-1.5 rounded-xl border border-white/20 bg-slate-950/65 px-2.5 py-1.5 text-[clamp(10px,2.65vw,12px)] leading-none font-semibold whitespace-nowrap text-white backdrop-blur-md sm:gap-2 sm:px-3">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5 shrink-0 text-orange-400"
                    aria-hidden="true"
                  >
                    <path d="M10 17.5s5.5-4.3 5.5-9a5.5 5.5 0 1 0-11 0c0 4.7 5.5 9 5.5 9Z" />
                    <circle cx="10" cy="8.5" r="2" />
                  </svg>
                  <span>{siteConfig.hero.schoolPhotoCaption}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
