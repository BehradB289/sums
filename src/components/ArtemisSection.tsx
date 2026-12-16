import { useCallback, useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { resolvePublicAsset } from '../utils/exhibitionUtils';
import { ArtemisStageFallback, ResilientImage } from './ProceduralVisuals';
import { RevealSection } from './RevealSection';

const SIMULATED_DURATION_MS = 8650;

/**
 * Plays a warm, futuristic harmonic welcome chime via Web Audio API when
 * ./assets/artemis-voice.mp3 is not yet present on disk.
 */
function playWelcomeHarmonicChime(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]; // C5 E5 G5 B5 D6

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.065, now + idx * 0.11 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 1.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 1.45);
    });

    return ctx;
  } catch {
    return null;
  }
}

function FeatureIcon({ type }: { type: 'cube' | 'audio' | 'compass' }) {
  if (type === 'cube') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" />
        <path d="M12 12L20 7.5M12 12L4 7.5M12 12V21" />
      </svg>
    );
  }
  if (type === 'audio') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M4 10V14M8 7V17M12 4V20M16 7V17M20 10V14" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" />
    </svg>
  );
}

export function ArtemisSection() {
  const { artemisSection } = siteConfig;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const webAudioCtxRef = useRef<AudioContext | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioFallbackMode, setAudioFallbackMode] = useState(false);

  const stopWebAudio = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (webAudioCtxRef.current) {
      webAudioCtxRef.current.close().catch(() => {});
      webAudioCtxRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopWebAudio();
    };
  }, [stopWebAudio]);

  const startSimulatedPlayback = useCallback(() => {
    setAudioFallbackMode(true);
    stopWebAudio();
    webAudioCtxRef.current = playWelcomeHarmonicChime();
    setIsPlaying(true);
    fallbackTimerRef.current = window.setTimeout(() => {
      setIsPlaying(false);
      stopWebAudio();
    }, SIMULATED_DURATION_MS);
  }, [stopWebAudio]);

  const togglePlayback = useCallback(async () => {
    if (isPlaying) {
      if (audioRef.current && !audioFallbackMode) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } else {
        stopWebAudio();
      }
      setIsPlaying(false);
      return;
    }

    const audio = audioRef.current;
    if (!audio || audioFallbackMode) {
      startSimulatedPlayback();
      return;
    }

    try {
      audio.currentTime = 0;
      await audio.play();
      setIsPlaying(true);
    } catch {
      startSimulatedPlayback();
    }
  }, [isPlaying, audioFallbackMode, startSimulatedPlayback, stopWebAudio]);

  return (
    <section
      id="artemis-ai"
      aria-labelledby="artemis-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16"
    >
      <RevealSection>
        <div className="glass-panel-strong relative overflow-hidden rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-11">
          {/* Corner ambient orange rim light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-orange-500/15 blur-3xl dark:bg-orange-500/20"
          />

          {/* Section Header */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold text-orange-700 dark:text-orange-400">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M10 2.5L17 6.5V13.5L10 17.5L3 13.5V6.5L10 2.5Z" />
                <path d="M10 10L17 6.5M10 10L3 6.5M10 10V17.5" />
              </svg>
              <span dir="ltr" className="font-latin tracking-wider uppercase">
                {artemisSection.badgeText}
              </span>
            </div>

            <h2
              id="artemis-heading"
              className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50 sm:text-3xl lg:text-4xl"
            >
              <span
                dir="ltr"
                className="font-latin inline-flex items-center rounded-xl border border-orange-500/35 bg-gradient-to-br from-orange-500/15 to-orange-600/10 px-2.5 py-0.5 text-xl font-extrabold text-orange-600 dark:text-orange-400 sm:text-2xl"
              >
                AI
              </span>
              <span>{artemisSection.titlePrefix}</span>
              <span
                dir="ltr"
                className="font-latin inline-flex items-center rounded-xl border border-orange-500/35 bg-gradient-to-br from-orange-500/15 to-orange-600/10 px-2.5 py-0.5 text-xl font-extrabold text-orange-600 dark:text-orange-400 sm:text-2xl"
              >
                {artemisSection.modelTag}
              </span>
              <span className="text-slate-400 dark:text-slate-600" aria-hidden="true">
                —
              </span>
              <span className="text-orange-gradient">{artemisSection.modelNamePersian}</span>
              <span
                dir="ltr"
                className="font-latin text-xl font-bold text-slate-500 dark:text-slate-400 sm:text-2xl"
              >
                ({artemisSection.modelNameLatin})
              </span>
            </h2>
          </div>

          {/* Two-Column Showcase Grid */}
          <div className="relative z-10 mt-7 grid grid-cols-1 items-center gap-8 sm:mt-8 lg:grid-cols-12 lg:gap-10">
            {/* Frameless 3D Artemis Character Standing Directly Inside the Environment (7 cols) */}
            <div className="flex flex-col items-center lg:col-span-7">
              {/* Hidden Native Audio Element for Azhdar Khan's compressed MP3 voice */}
              <audio
                ref={audioRef}
                src={resolvePublicAsset(artemisSection.voiceAudioPath, import.meta.env.BASE_URL)}
                preload="auto"
                onCanPlay={() => {
                  setAudioFallbackMode(false);
                }}
                onEnded={() => {
                  setIsPlaying(false);
                }}
                onError={() => {
                  setAudioFallbackMode(true);
                }}
              />

              {/* Direct Click-on-Character Voice Trigger — ZERO surrounding box, ZERO center play icon */}
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={
                  isPlaying
                    ? 'توقف پیام خوش‌آمدگویی صوتی اژدر خان'
                    : 'پخش پیام خوش‌آمدگویی صوتی اژدر خان با کلیک روی کاراکتر'
                }
                aria-pressed={isPlaying}
                className="group relative flex w-full cursor-pointer flex-col items-center justify-end bg-transparent px-2 pt-2 pb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-4 focus-visible:ring-offset-transparent rounded-3xl"
              >
                {/* Soft Environmental Warm Light Halo Behind Character (Blends into section canvas) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px] transition-all duration-500 sm:h-80 sm:w-80 ${
                    isPlaying
                      ? 'scale-110 bg-orange-500/30 dark:bg-orange-500/35'
                      : 'scale-100 bg-orange-400/18 group-hover:bg-orange-500/24 dark:bg-orange-500/20'
                  }`}
                />

                {/* Full-Body 3D Character Floating Directly in the Environment */}
                <div className="relative z-10 flex h-[300px] w-full max-w-[340px] items-end justify-center transition-transform duration-500 group-hover:scale-[1.035] sm:h-[360px] sm:max-w-[400px] lg:h-[400px]">
                  <div className="animate-artemis-float h-full w-full">
                    <ResilientImage
                      src={artemisSection.environmentImageLitePath}
                      hdSrc={artemisSection.environmentImagePath}
                      alt="کاراکتر سه‌بعدی راهنمای هوش مصنوعی اژدر خان"
                      className="h-full w-full object-contain object-bottom drop-shadow-[0_24px_30px_rgba(234,88,12,0.22)] dark:drop-shadow-[0_26px_38px_rgba(249,115,22,0.34)]"
                      fallback={
                        <ArtemisStageFallback
                          filenameHint={artemisSection.environmentImagePath}
                          isPlaying={isPlaying}
                        />
                      }
                    />
                  </div>
                </div>

                {/* Subtle Floor Contact Shadow & Holographic Ground Ring directly under feet */}
                <svg
                  viewBox="0 0 360 44"
                  fill="none"
                  className="pointer-events-none relative z-0 -mt-5 h-10 w-64 sm:w-80"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="180"
                    cy="22"
                    rx="155"
                    ry="16"
                    stroke="#F97316"
                    strokeOpacity={isPlaying ? '0.5' : '0.24'}
                    strokeWidth="1.2"
                    strokeDasharray="5 6"
                  />
                  <ellipse
                    cx="180"
                    cy="22"
                    rx="96"
                    ry="10"
                    fill="#F97316"
                    fillOpacity={isPlaying ? '0.24' : '0.13'}
                  />
                </svg>
              </button>

              {/* Clean Minimal Click-to-Listen Text Hint Only (Zero Box, Zero Scrubber, Zero Play Button) */}
              <p
                data-testid="azhdar-voice-status"
                data-playing={isPlaying ? 'true' : 'false'}
                className={`mt-1 text-center text-xs leading-6 font-semibold transition-colors duration-300 sm:text-sm ${
                  isPlaying
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {isPlaying ? artemisSection.audioPlayingHint : artemisSection.audioPromptHint}
              </p>
            </div>

            {/* Narrative & Launch Action Column (5 cols) */}
            <div className="flex flex-col items-start lg:col-span-5">
              <p className="text-sm leading-[1.95] text-slate-600 dark:text-slate-300 sm:text-base">
                {artemisSection.description}
              </p>

              {/* Feature Highlights separated by subtle hairlines */}
              <ul className="mt-6 w-full divide-y divide-slate-900/8 border-y border-slate-900/8 dark:divide-white/10 dark:border-white/10">
                {artemisSection.features.map((feat) => {
                  const match = feat.label.match(/^(.*?)(\s*\([A-Za-z0-9\s/.-]+\))$/);
                  return (
                    <li key={feat.id} className="flex items-center gap-3.5 py-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/12 text-orange-600 dark:bg-orange-500/18 dark:text-orange-400">
                        <FeatureIcon type={feat.icon} />
                      </span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {match ? (
                          <>
                            <span>{match[1]}</span>{' '}
                            <span
                              dir="ltr"
                              className="font-latin inline-block text-xs font-bold text-orange-700 dark:text-orange-400"
                            >
                              {match[2].trim()}
                            </span>
                          </>
                        ) : (
                          feat.label
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Signature Glass-Orange Launch CTA */}
              <div className="mt-7 w-full sm:w-auto">
                <a
                  href={artemisSection.artemisAppUrl}
                  target={artemisSection.openInNewTab ? '_blank' : undefined}
                  rel={artemisSection.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="btn-orange-glass inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-center text-sm font-bold leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#050507] sm:w-auto sm:whitespace-nowrap sm:px-7 sm:text-base"
                >
                  <span>{artemisSection.ctaButtonText}</span>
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
                    <path d="M13 7L5 15" />
                    <path d="M6 7H13V14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
}
