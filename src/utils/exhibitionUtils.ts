export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'sums-exhibition-theme';

/**
 * Resolves initial theme preference. Defaults strictly to luminous 'light'
 * unless 'dark' was explicitly stored by the user.
 */
export function resolveThemePreference(storedValue: string | null | undefined): ThemeMode {
  return storedValue === 'dark' ? 'dark' : 'light';
}

/**
 * Converts Western digits 0-9 into Persian numerals ۰-۹.
 */
export function toPersianDigits(input: string | number): string {
  const persianMap = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (digit) => persianMap[Number(digit)] ?? digit);
}

/**
 * Formats seconds into crisp monospace MM:SS string (clamping invalid or negative numbers).
 */
export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00';
  }
  const totalSeconds = Math.floor(seconds);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface TiltTransform {
  rotateX: number;
  rotateY: number;
  sheenX: number;
  sheenY: number;
}

/**
 * Computes bounded 3D glass tilt angles (±maxDeg) and specular sheen coordinates
 * from pointer coordinates inside a bounding rectangle.
 */
export function computeTiltTransform(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDeg = 4
): TiltTransform {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, sheenX: 50, sheenY: 50 };
  }
  const relX = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  const relY = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
  const rotateY = Number(((relX - 0.5) * 2 * maxDeg).toFixed(2));
  const rotateX = Number(((0.5 - relY) * 2 * maxDeg).toFixed(2));
  return {
    rotateX,
    rotateY,
    sheenX: Math.round(relX * 100),
    sheenY: Math.round(relY * 100),
  };
}

/**
 * Generates deterministic 16-bar equalizer bar heights (percentage 18..96)
 * for smooth live audio visualization during playback or gentle idle rhythm.
 */
export function computeWaveformBarHeights(
  phase: number,
  isPlaying: boolean,
  barCount = 16
): number[] {
  const heights: number[] = [];
  for (let i = 0; i < barCount; i++) {
    const centerEnvelope = 1 - Math.abs((i - (barCount - 1) / 2) / ((barCount - 1) / 2)) * 0.45;
    if (!isPlaying) {
      const idleWave = 22 + Math.round(((Math.sin(i * 0.85) + 1) / 2) * 26 * centerEnvelope);
      heights.push(Math.max(16, Math.min(54, idleWave)));
    } else {
      const primary = Math.sin(phase * 4.2 + i * 0.68);
      const harmonic = Math.cos(phase * 6.7 - i * 1.12) * 0.45;
      const normalized = (primary + harmonic + 1.45) / 2.9;
      const pct = Math.round((20 + normalized * 76) * centerEnvelope);
      heights.push(Math.max(18, Math.min(96, pct)));
    }
  }
  return heights;
}

export interface HeadlineWord {
  text: string;
  highlighted: boolean;
  index: number;
}

/**
 * Splits a Persian headline into words and marks words belonging to highlighted phrases
 * so the Hero kinetic animation can stagger each word smoothly with gradient emphasis.
 */
export function buildHeadlineWords(
  headline: string,
  highlightedPhrases: string[]
): HeadlineWord[] {
  const trimmed = headline.trim();
  if (!trimmed) return [];

  const tokens = trimmed.split(/\s+/);
  const highlightedIndices = new Set<number>();

  for (const phrase of highlightedPhrases) {
    const phraseTokens = phrase.trim().split(/\s+/).filter(Boolean);
    if (phraseTokens.length === 0) continue;

    for (let i = 0; i <= tokens.length - phraseTokens.length; i++) {
      let match = true;
      for (let j = 0; j < phraseTokens.length; j++) {
        if (tokens[i + j] !== phraseTokens[j]) {
          match = false;
          break;
        }
      }
      if (match) {
        for (let j = 0; j < phraseTokens.length; j++) {
          highlightedIndices.add(i + j);
        }
      }
    }
  }

  return tokens.map((word, index) => ({
    text: word,
    highlighted: highlightedIndices.has(index),
    index,
  }));
}

/**
 * Resolves a relative public asset path (e.g. './complex-logo.png') against Vite's BASE_URL
 * so assets work reliably across GitHub Pages subpaths ('/sums/'), root domains ('/'),
 * and relative static builds ('./'). External URLs pass through unchanged.
 */
export function resolvePublicAsset(assetPath: string, baseUrl = './'): string {
  const trimmed = assetPath.trim();
  if (!trimmed) return '';
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/i.test(trimmed)) {
    return trimmed;
  }

  const safeBase = baseUrl && baseUrl.trim() ? baseUrl.trim() : './';
  const normalizedBase = safeBase.endsWith('/') ? safeBase : `${safeBase}/`;
  const cleanAsset = trimmed.replace(/^\.\//, '').replace(/^\/+/, '');
  return `${normalizedBase}${cleanAsset}`;
}

/**
 * Computes a bounded integer progress percentage (0..100) for the page asset preloader.
 */
export function computePreloadProgress(loadedCount: number, totalCount: number): number {
  if (!Number.isFinite(totalCount) || totalCount <= 0) {
    return 100;
  }
  if (!Number.isFinite(loadedCount) || loadedCount <= 0) {
    return 0;
  }
  const ratio = Math.min(1, Math.max(0, loadedCount / totalCount));
  return Math.round(ratio * 100);
}

export interface NetworkConnectionLike {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * Determines whether the visitor's connection is healthy enough to silently
 * download and swap in full-resolution HD images after lightweight versions render.
 */
export function shouldUpgradeToHighRes(
  connection?: NetworkConnectionLike | null
): boolean {
  if (!connection) {
    return true;
  }
  if (connection.saveData) {
    return false;
  }
  const type = (connection.effectiveType || '').toLowerCase();
  if (type === 'slow-2g' || type === '2g') {
    return false;
  }
  return true;
}


