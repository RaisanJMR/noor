import assert from 'node:assert/strict';
import test from 'node:test';
import {
  EXPECTED_AYAH_COUNT,
  EXPECTED_SURAH_COUNT,
  SURAH_AYA_COUNTS,
  VerseBuildError,
  assertExcerpt,
  loadArabicMap,
  loadTranslationLines,
  parseReference,
  resolveCurated,
  validateDataset,
} from './build-verses.ts';

test('surah table matches the canonical Quran structure', () => {
  assert.equal(SURAH_AYA_COUNTS.length, EXPECTED_SURAH_COUNT);
  assert.equal(
    SURAH_AYA_COUNTS.reduce((a, b) => a + b, 0),
    EXPECTED_AYAH_COUNT,
  );
});

test('parseReference accepts valid ranges', () => {
  assert.deepEqual(parseReference('2:286'), { surah: 2, start: 286, end: 286 });
  assert.deepEqual(parseReference('94:5-6'), { surah: 94, start: 5, end: 6 });
});

test('parseReference fails loudly on an invalid reference', () => {
  assert.throws(() => parseReference('not-a-ref'), VerseBuildError);
  assert.throws(() => parseReference('0:1'), /Surah out of range/);
  assert.throws(() => parseReference('115:1'), /Surah out of range/);
  assert.throws(() => parseReference('1:8'), /Start ayah out of range/);
  assert.throws(() => parseReference('94:6-5'), /End ayah out of range/);
  assert.throws(() => parseReference('2:286-300'), /End ayah out of range/);
});

test('validateDataset fails when an ayah is missing', () => {
  const arabic = new Map<string, string>();
  for (let s = 1; s <= 114; s++) {
    const count = SURAH_AYA_COUNTS[s - 1]!;
    for (let a = 1; a <= count; a++) arabic.set(`${s}:${a}`, 'x');
  }
  arabic.delete('2:286');
  const english = Array.from({ length: EXPECTED_AYAH_COUNT }, () => 'y');
  assert.throws(
    () => validateDataset(arabic, english),
    /Arabic dataset has 6235 ayahs|missing 2:286/,
  );
});

test('assertExcerpt requires a contiguous verbatim span', () => {
  const source = 'alpha beta gamma';
  assert.doesNotThrow(() => assertExcerpt(source, 'beta', 'en', '1:1'));
  assert.throws(() => assertExcerpt(source, 'beta gammaa', 'en', '1:1'), VerseBuildError);
  assert.throws(() => assertExcerpt(source, source, 'en', '1:1'), /equals the full text/);
});

test('resolveCurated rejects a bad excerpt against real-shaped data', () => {
  const arabic = loadArabicMap('1|1|hello world\n1|2|second\n');
  // Pad to pass size checks only inside resolveCurated path — call resolve directly.
  const english = ['hello world', 'second'];
  const names = Array.from({ length: 114 }, (_, i) => `S${i + 1}`);
  assert.throws(
    () =>
      resolveCurated(
        [{ id: '1:1', excerpt: { ar: 'goodbye', en: 'hello' } }],
        arabic,
        english,
        names,
      ),
    /not a contiguous verbatim span/,
  );
});

test('loadTranslationLines strips Tanzil comment headers', () => {
  const lines = loadTranslationLines('# comment\n\nFirst\nSecond\n');
  assert.deepEqual(lines, ['First', 'Second']);
});
