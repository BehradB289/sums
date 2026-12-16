import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHeadlineWords,
  computePreloadProgress,
  computeTiltTransform,
  computeWaveformBarHeights,
  formatAudioTime,
  resolvePublicAsset,
  resolveThemePreference,
  shouldUpgradeToHighRes,
  toPersianDigits,
} from './exhibitionUtils';

test('resolveThemePreference defaults to luminous light unless dark is explicitly stored', () => {
  assert.equal(resolveThemePreference(null), 'light');
  assert.equal(resolveThemePreference(undefined), 'light');
  assert.equal(resolveThemePreference('light'), 'light');
  assert.equal(resolveThemePreference('invalid'), 'light');
  assert.equal(resolveThemePreference('dark'), 'dark');
});

test('toPersianDigits converts ASCII numerals cleanly while preserving Persian prose', () => {
  assert.equal(toPersianDigits('ناحیه 2 شیراز - 1404'), 'ناحیه ۲ شیراز - ۱۴۰۴');
  assert.equal(toPersianDigits(0), '۰');
});

test('formatAudioTime formats seconds as MM:SS and clamps invalid input', () => {
  assert.equal(formatAudioTime(0), '00:00');
  assert.equal(formatAudioTime(6), '00:06');
  assert.equal(formatAudioTime(75.9), '01:15');
  assert.equal(formatAudioTime(-10), '00:00');
  assert.equal(formatAudioTime(Number.NaN), '00:00');
});

test('computeTiltTransform bounds rotation to ±maxDeg and maps sheen coordinates', () => {
  const rect = { left: 100, top: 200, width: 400, height: 300 };
  const center = computeTiltTransform(300, 350, rect, 4);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, sheenX: 50, sheenY: 50 });

  const topLeft = computeTiltTransform(100, 200, rect, 4);
  assert.equal(topLeft.rotateX, 4);
  assert.equal(topLeft.rotateY, -4);
  assert.equal(topLeft.sheenX, 0);
  assert.equal(topLeft.sheenY, 0);

  const clampedOut = computeTiltTransform(9999, 9999, rect, 4);
  assert.equal(clampedOut.rotateX, -4);
  assert.equal(clampedOut.rotateY, 4);
  assert.equal(clampedOut.sheenX, 100);
  assert.equal(clampedOut.sheenY, 100);
});

test('computeWaveformBarHeights returns 16 bounded bar percentages in idle and playing modes', () => {
  const idle = computeWaveformBarHeights(0, false, 16);
  const playingA = computeWaveformBarHeights(0.4, true, 16);
  const playingB = computeWaveformBarHeights(1.2, true, 16);

  assert.equal(idle.length, 16);
  assert.equal(playingA.length, 16);
  assert.ok(idle.every((v) => v >= 16 && v <= 54));
  assert.ok(playingA.every((v) => v >= 18 && v <= 96));
  assert.notDeepEqual(playingA, playingB);
});

test('buildHeadlineWords marks multi-word Persian highlighted phrases accurately', () => {
  const words = buildHeadlineWords(
    'افتتاح نمایشگاه فصلی پژوهشی ناحیه ۲ شیراز به مناسبت هفته پژوهش',
    ['نمایشگاه فصلی پژوهشی', 'هفته پژوهش']
  );

  assert.equal(words.length, 11);
  assert.equal(words[0].text, 'افتتاح');
  assert.equal(words[0].highlighted, false);
  assert.equal(words[1].text, 'نمایشگاه');
  assert.equal(words[1].highlighted, true);
  assert.equal(words[2].text, 'فصلی');
  assert.equal(words[2].highlighted, true);
  assert.equal(words[3].text, 'پژوهشی');
  assert.equal(words[3].highlighted, true);
  assert.equal(words[9].text, 'هفته');
  assert.equal(words[9].highlighted, true);
  assert.equal(words[10].text, 'پژوهش');
  assert.equal(words[10].highlighted, true);
});

test('resolvePublicAsset resolves relative public assets across GitHub Pages and local bases', () => {
  assert.equal(resolvePublicAsset('./complex-logo.png', '/sums/'), '/sums/complex-logo.png');
  assert.equal(resolvePublicAsset('./campus-autumn.jpeg', './'), './campus-autumn.jpeg');
  assert.equal(resolvePublicAsset('/artemis-character.png', '/sums'), '/sums/artemis-character.png');
  assert.equal(resolvePublicAsset('https://example.com/a.png', '/sums/'), 'https://example.com/a.png');
});

test('computePreloadProgress computes bounded 0..100 percentages cleanly', () => {
  assert.equal(computePreloadProgress(0, 4), 0);
  assert.equal(computePreloadProgress(2, 4), 50);
  assert.equal(computePreloadProgress(3, 4), 75);
  assert.equal(computePreloadProgress(4, 4), 100);
  assert.equal(computePreloadProgress(9, 4), 100);
  assert.equal(computePreloadProgress(0, 0), 100);
});

test('shouldUpgradeToHighRes upgrades on fast connections and skips saveData or 2g', () => {
  assert.equal(shouldUpgradeToHighRes(undefined), true);
  assert.equal(shouldUpgradeToHighRes({ effectiveType: '4g', saveData: false }), true);
  assert.equal(shouldUpgradeToHighRes({ effectiveType: '3g', saveData: false }), true);
  assert.equal(shouldUpgradeToHighRes({ effectiveType: '4g', saveData: true }), false);
  assert.equal(shouldUpgradeToHighRes({ effectiveType: '2g', saveData: false }), false);
  assert.equal(shouldUpgradeToHighRes({ effectiveType: 'slow-2g', saveData: false }), false);
});
