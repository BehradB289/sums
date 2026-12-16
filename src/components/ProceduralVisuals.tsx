import React, { useEffect, useRef, useState } from 'react';
import {
  resolvePublicAsset,
  shouldUpgradeToHighRes,
  type NetworkConnectionLike,
} from '../utils/exhibitionUtils';

interface ResilientImageProps {
  src: string;
  hdSrc?: string;
  alt: string;
  className?: string;
  fallback: React.ReactNode;
}

/**
 * Renders an <img> with zero broken-frame flash and progressive HD upgrade:
 * 1. Displays the ultra-lightweight `src` immediately (already preloaded in cache).
 * 2. On healthy internet connections, silently fetches and decodes `hdSrc` in the
 *    background and swaps it in seamlessly in a single frame with zero flicker.
 */
export function ResilientImage({
  src,
  hdSrc,
  alt,
  className = '',
  fallback,
}: ResilientImageProps) {
  const resolvedLiteSrc = resolvePublicAsset(src, import.meta.env.BASE_URL);
  const resolvedHdSrc = hdSrc ? resolvePublicAsset(hdSrc, import.meta.env.BASE_URL) : '';

  const [activeSrc, setActiveSrc] = useState<string>(resolvedLiteSrc);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [errored, setErrored] = useState<boolean>(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Sync if props change and detect already-cached instant load
  useEffect(() => {
    setActiveSrc(resolvedLiteSrc);
    setErrored(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [resolvedLiteSrc]);

  // Silently upgrade from lite image to full-resolution original in the background
  useEffect(() => {
    if (!loaded || !resolvedHdSrc || resolvedHdSrc === resolvedLiteSrc) return;

    const nav = navigator as Navigator & { connection?: NetworkConnectionLike };
    if (!shouldUpgradeToHighRes(nav.connection)) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      const hdImage = new Image();
      const applyUpgrade = () => {
        if (!cancelled) {
          setActiveSrc(resolvedHdSrc);
        }
      };

      hdImage.onload = () => {
        if (typeof hdImage.decode === 'function') {
          hdImage.decode().then(applyUpgrade).catch(applyUpgrade);
        } else {
          applyUpgrade();
        }
      };
      hdImage.src = resolvedHdSrc;
    }, 900);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [loaded, resolvedHdSrc, resolvedLiteSrc]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      {(!loaded || errored) && <div className="h-full w-full">{fallback}</div>}
      {!errored && (
        <img
          ref={imgRef}
          src={activeSrc}
          alt={alt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => {
            // If HD somehow failed, safely stay on lite; if lite failed, show procedural fallback
            if (activeSrc !== resolvedLiteSrc) {
              setActiveSrc(resolvedLiteSrc);
            } else {
              setErrored(true);
            }
          }}
          className={`${className} transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'
          }`}
        />
      )}
    </div>
  );
}

/**
 * Custom academic & medical-science geometric crest rendered when
 * ./assets/school-logo-orange.png is not yet placed on disk.
 */
export function SchoolEmblemFallback({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'h-full w-full p-1.5' : 'h-full w-full p-2';
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 text-white ${dim}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" fill="none" className="h-full w-full">
        <path
          d="M32 6L54 18.5V45.5L32 58L10 45.5V18.5L32 6Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeOpacity="0.92"
        />
        <path
          d="M32 14L46 22V42L32 50L18 42V22L32 14Z"
          fill="white"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />
        <path
          d="M32 21V43M21 32H43"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="32" cy="32" r="5" fill="#F97316" stroke="white" strokeWidth="2.2" />
      </svg>
    </div>
  );
}

/**
 * Architectural glassmorphic campus illustration bathed in warm autumn-orange light,
 * displayed seamlessly when ./assets/school-campus.jpg is not yet placed in public/assets/.
 */
export function CampusArchitecturalFallback({ filenameHint }: { filenameHint: string }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5]/75 to-[#F8FAFC] dark:from-[#17110E] dark:via-[#110D0C] dark:to-[#08080B]">
      <svg
        viewBox="0 0 800 560"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="campusSun" cx="76%" cy="22%" r="58%">
            <stop offset="0%" stopColor="#FB923C" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#F97316" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="buildingGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="archStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FB923C" stopOpacity="0.24" />
          </linearGradient>
        </defs>

        {/* Warm autumn solar wash */}
        <rect width="800" height="560" fill="url(#campusSun)" />

        {/* Fine architectural perspective grid */}
        <g stroke="#F97316" strokeOpacity="0.12" strokeWidth="1">
          <line x1="0" y1="430" x2="800" y2="430" />
          <line x1="0" y1="468" x2="800" y2="468" />
          <line x1="0" y1="512" x2="800" y2="512" />
          <line x1="120" y1="430" x2="40" y2="560" />
          <line x1="280" y1="430" x2="230" y2="560" />
          <line x1="400" y1="430" x2="400" y2="560" />
          <line x1="520" y1="430" x2="570" y2="560" />
          <line x1="680" y1="430" x2="760" y2="560" />
        </g>

        {/* Shirazi-inspired modern arched courtyard pavilion */}
        <g>
          {/* Left wing */}
          <rect
            x="78"
            y="224"
            width="174"
            height="206"
            rx="8"
            fill="url(#buildingGlass)"
            stroke="url(#archStroke)"
            strokeWidth="1.6"
          />
          {/* Right wing */}
          <rect
            x="548"
            y="224"
            width="174"
            height="206"
            rx="8"
            fill="url(#buildingGlass)"
            stroke="url(#archStroke)"
            strokeWidth="1.6"
          />
          {/* Central academic atrium */}
          <path
            d="M236 430V162C236 144 250 130 268 130H532C550 130 564 144 564 162V430H236Z"
            fill="url(#buildingGlass)"
            stroke="url(#archStroke)"
            strokeWidth="2"
          />
          {/* Persian pointed glass portal arch */}
          <path
            d="M326 430V292C326 242 362 206 400 192C438 206 474 242 474 292V430"
            fill="#F97316"
            fillOpacity="0.14"
            stroke="#EA580C"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <path
            d="M352 430V304C352 268 374 242 400 232C426 242 448 268 448 304V430"
            fill="none"
            stroke="#FB923C"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />

          {/* Atrium glass mullions */}
          <g stroke="#F97316" strokeOpacity="0.28" strokeWidth="1.2">
            <rect x="104" y="254" width="48" height="62" rx="4" />
            <rect x="176" y="254" width="48" height="62" rx="4" />
            <rect x="104" y="336" width="48" height="62" rx="4" />
            <rect x="176" y="336" width="48" height="62" rx="4" />
            <rect x="576" y="254" width="48" height="62" rx="4" />
            <rect x="648" y="254" width="48" height="62" rx="4" />
            <rect x="576" y="336" width="48" height="62" rx="4" />
            <rect x="648" y="336" width="48" height="62" rx="4" />
          </g>

          {/* Subtle geometric dome & solar ring above central facade */}
          <circle
            cx="400"
            cy="128"
            r="46"
            stroke="#F97316"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <path
            d="M372 130C376 106 388 94 400 88C412 94 424 106 428 130"
            fill="#F97316"
            fillOpacity="0.22"
            stroke="#EA580C"
            strokeOpacity="0.65"
            strokeWidth="1.8"
          />

          {/* Stylized autumn cypress silhouettes framing Shiraz campus */}
          <path
            d="M42 430C36 392 40 344 50 306C60 344 64 392 58 430H42Z"
            fill="#EA580C"
            fillOpacity="0.22"
          />
          <path
            d="M742 430C736 392 740 344 750 306C760 344 764 392 758 430H742Z"
            fill="#EA580C"
            fillOpacity="0.22"
          />
        </g>
      </svg>

      {/* Non-intrusive filename hint for the site owner */}
      <div className="relative z-10 flex items-start justify-end p-3.5">
        <span
          dir="ltr"
          className="font-mono-tech rounded-lg border border-orange-500/20 bg-white/60 px-2 py-0.5 text-[10px] font-medium text-slate-500 backdrop-blur-md dark:bg-black/45 dark:text-slate-400"
        >
          {filenameHint}
        </span>
      </div>
    </div>
  );
}

/**
 * Futuristic 3D glassmorphic spatial stage for Artemis AI preview,
 * displayed seamlessly when ./assets/artemis-preview.jpg is not yet placed on disk.
 */
export function ArtemisStageFallback({
  filenameHint,
  isPlaying,
}: {
  filenameHint: string;
  isPlaying: boolean;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#171110] via-[#0F0C0E] to-[#07070A]">
      <svg
        viewBox="0 0 900 540"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="artemisCore" cx="50%" cy="44%" r="48%">
            <stop offset="0%" stopColor="#F97316" stopOpacity={isPlaying ? '0.52' : '0.36'} />
            <stop offset="52%" stopColor="#EA580C" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wireOrange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        <rect width="900" height="540" fill="url(#artemisCore)" />

        {/* 3D Perspective exhibition hall floor grid */}
        <g stroke="#F97316" strokeOpacity="0.18" strokeWidth="1">
          <ellipse cx="450" cy="402" rx="340" ry="62" />
          <ellipse cx="450" cy="402" rx="230" ry="42" />
          <ellipse cx="450" cy="402" rx="125" ry="24" />
          <line x1="110" y1="402" x2="790" y2="402" />
          <line x1="450" y1="340" x2="450" y2="464" />
          <line x1="210" y1="358" x2="690" y2="446" />
          <line x1="690" y1="358" x2="210" y2="446" />
        </g>

        {/* Volumetric 3D polyhedral holographic node representing Artemis */}
        <g transform="translate(450 226)">
          <circle
            r="128"
            stroke="#FB923C"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeDasharray="5 7"
          />
          <ellipse
            rx="168"
            ry="52"
            transform="rotate(-16)"
            stroke="url(#wireOrange)"
            strokeWidth="1.4"
            strokeOpacity="0.55"
          />
          <ellipse
            rx="168"
            ry="52"
            transform="rotate(16)"
            stroke="url(#wireOrange)"
            strokeWidth="1.2"
            strokeOpacity="0.38"
          />

          {/* Faceted octahedral 3D figure */}
          <polygon
            points="0,-96 76,-28 52,72 -52,72 -76,-28"
            fill="#F97316"
            fillOpacity="0.12"
            stroke="#FB923C"
            strokeWidth="1.8"
          />
          <polygon
            points="0,-96 42,6 0,88 -42,6"
            fill="#F97316"
            fillOpacity="0.18"
            stroke="#FDBA74"
            strokeWidth="1.4"
          />
          <line x1="-76" y1="-28" x2="76" y2="-28" stroke="#FB923C" strokeOpacity="0.45" />
          <line x1="-42" y1="6" x2="52" y2="72" stroke="#FB923C" strokeOpacity="0.35" />
          <line x1="42" y1="6" x2="-52" y2="72" stroke="#FB923C" strokeOpacity="0.35" />

          {/* Neural constellation nodes */}
          <circle cx="0" cy="-96" r="4.5" fill="#FDBA74" />
          <circle cx="76" cy="-28" r="4" fill="#FB923C" />
          <circle cx="-76" cy="-28" r="4" fill="#FB923C" />
          <circle cx="52" cy="72" r="3.5" fill="#F97316" />
          <circle cx="-52" cy="72" r="3.5" fill="#F97316" />
          <circle cx="0" cy="88" r="4.5" fill="#FDBA74" />
        </g>

        {/* Left & Right spatial exhibition booth silhouettes */}
        <g stroke="#FB923C" strokeOpacity="0.22" strokeWidth="1.2">
          <rect x="64" y="140" width="128" height="176" rx="14" fill="white" fillOpacity="0.03" />
          <line x1="88" y1="184" x2="168" y2="184" strokeOpacity="0.35" />
          <line x1="88" y1="208" x2="146" y2="208" strokeOpacity="0.22" />
          <rect x="708" y="140" width="128" height="176" rx="14" fill="white" fillOpacity="0.03" />
          <line x1="732" y1="184" x2="812" y2="184" strokeOpacity="0.35" />
          <line x1="732" y1="208" x2="790" y2="208" strokeOpacity="0.22" />
        </g>
      </svg>

      {/* Subtle filename indicator in top-left */}
      <div className="relative z-10 flex items-center justify-between p-4">
        <span
          dir="ltr"
          className="font-mono-tech rounded-lg border border-orange-400/25 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-orange-200/90 backdrop-blur-md"
        >
          ARTEMIS 3D STAGE
        </span>
        <span
          dir="ltr"
          className="font-mono-tech rounded-lg border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md"
        >
          {filenameHint}
        </span>
      </div>
    </div>
  );
}

/**
 * Museum-grade academic & institutional SVG crests rendered with layered
 * precision geometry when external partner PNG/SVG files are not yet supplied.
 */
export function InstitutionalCrestFallback({ index }: { index: number }) {
  const variant = index % 4;
  return (
    <div
      className="relative flex h-full w-full items-center justify-center rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-50 via-white to-amber-50/80 p-2 shadow-inner dark:border-orange-400/25 dark:from-orange-950/50 dark:via-zinc-900 dark:to-amber-950/40"
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" fill="none" className="h-full w-full">
        <defs>
          <linearGradient id={`crestGrad-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="55%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        {/* Variant 0: Shiraz University of Medical Sciences — Heritage Medical Shield, Caduceus & Laurels */}
        {variant === 0 && (
          <g>
            {/* Outer ceremonial ring */}
            <circle cx="40" cy="40" r="34" stroke={`url(#crestGrad-${variant})`} strokeWidth="1.4" strokeDasharray="2 3.5" opacity="0.55" />
            {/* Pointed Persian-academic shield */}
            <path
              d="M40 10L62 19V37.5C62 52.2 52.5 63.4 40 68C27.5 63.4 18 52.2 18 37.5V19L40 10Z"
              fill={`url(#crestGrad-${variant})`}
              fillOpacity="0.1"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M40 15.5L56.8 22.4V37.2C56.8 48.6 49.4 57.6 40 61.5C30.6 57.6 23.2 48.6 23.2 37.2V22.4L40 15.5Z"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            {/* Medical staff & twin stylized serpents / wings */}
            <line x1="40" y1="22" x2="40" y2="54" stroke={`url(#crestGrad-${variant})`} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="40" cy="21" r="3" fill={`url(#crestGrad-${variant})`} />
            <path
              d="M28 28.5C32 25.5 36.5 26 40 29C43.5 26 48 25.5 52 28.5C49 32.5 44.5 33.5 40 32C35.5 33.5 31 32.5 28 28.5Z"
              fill={`url(#crestGrad-${variant})`}
              fillOpacity="0.22"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M34 36C34 39.5 46 39.5 46 43C46 46.5 34 46.5 34 50"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M46 36C46 39.5 34 39.5 34 43C34 46.5 46 46.5 46 50"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Variant 1: Education District 2 Shiraz — Eight-Point Shamsa, Open Book & Knowledge Nib */}
        {variant === 1 && (
          <g>
            {/* 8-point Persian geometric Shamsa star */}
            <rect
              x="19"
              y="19"
              width="42"
              height="42"
              rx="6"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1.8"
              fill={`url(#crestGrad-${variant})`}
              fillOpacity="0.07"
            />
            <rect
              x="19"
              y="19"
              width="42"
              height="42"
              rx="6"
              transform="rotate(45 40 40)"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1.8"
              fill={`url(#crestGrad-${variant})`}
              fillOpacity="0.07"
            />
            <circle cx="40" cy="40" r="22" fill="white" fillOpacity="0.06" stroke={`url(#crestGrad-${variant})`} strokeWidth="1.2" strokeOpacity="0.55" />
            {/* Fountain pen nib rising above open book */}
            <path
              d="M40 20L46.5 34.5L40 40L33.5 34.5L40 20Z"
              fill={`url(#crestGrad-${variant})`}
              fillOpacity="0.22"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <line x1="40" y1="20" x2="40" y2="32" stroke={`url(#crestGrad-${variant})`} strokeWidth="1.6" />
            <circle cx="40" cy="33.5" r="1.7" fill={`url(#crestGrad-${variant})`} />
            {/* Open book wings */}
            <path
              d="M24 44.5C29.5 42.5 35.5 43.5 40 47.5C44.5 43.5 50.5 42.5 56 44.5V54.5C50.5 52.5 44.5 53.5 40 57C35.5 53.5 29.5 52.5 24 54.5V44.5Z"
              fill={`url(#crestGrad-${variant})`}
              fillOpacity="0.14"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <line x1="40" y1="47.5" x2="40" y2="57" stroke={`url(#crestGrad-${variant})`} strokeWidth="1.6" />
          </g>
        )}

        {/* Variant 2: School Heritage Hex Seal */}
        {variant === 2 && (
          <g>
            <polygon
              points="40,8 67,24 67,56 40,72 13,56 13,24"
              fill={`url(#crestGrad-${variant})`}
              fillOpacity="0.1"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points="40,16 60,28 60,52 40,64 20,52 20,28"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
            <path d="M40 26V54M26 40H54" stroke={`url(#crestGrad-${variant})`} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="40" cy="40" r="6" fill={`url(#crestGrad-${variant})`} />
          </g>
        )}

        {/* Variant 3: Student Research & Technology Committee — Orbital Science & Innovation Prism */}
        {variant === 3 && (
          <g>
            <circle cx="40" cy="40" r="32" stroke={`url(#crestGrad-${variant})`} strokeWidth="1.3" strokeDasharray="3 4" opacity="0.55" />
            <ellipse cx="40" cy="40" rx="28" ry="12" transform="rotate(-32 40 40)" stroke={`url(#crestGrad-${variant})`} strokeWidth="1.9" />
            <ellipse cx="40" cy="40" rx="28" ry="12" transform="rotate(32 40 40)" stroke={`url(#crestGrad-${variant})`} strokeWidth="1.9" />
            <ellipse cx="40" cy="40" rx="28" ry="12" transform="rotate(90 40 40)" stroke={`url(#crestGrad-${variant})`} strokeWidth="1.5" strokeOpacity="0.65" />
            {/* Faceted discovery crystal core */}
            <polygon
              points="40,28 49,40 40,52 31,40"
              fill={`url(#crestGrad-${variant})`}
              fillOpacity="0.24"
              stroke={`url(#crestGrad-${variant})`}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="40" cy="40" r="3.2" fill={`url(#crestGrad-${variant})`} />
            {/* Orbital nodes */}
            <circle cx="62" cy="26" r="2.6" fill={`url(#crestGrad-${variant})`} />
            <circle cx="18" cy="54" r="2.6" fill={`url(#crestGrad-${variant})`} />
            <circle cx="40" cy="12" r="2.6" fill={`url(#crestGrad-${variant})`} />
          </g>
        )}
      </svg>
    </div>
  );
}
