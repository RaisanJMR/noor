/**
 * Resolve curated verse references against the bundled Tanzil datasets.
 *
 * Reads:
 *   data/curated.json
 *   data/raw/quran-uthmani.txt
 *   data/raw/en.sahih.txt
 *   data/surah-names.en.json
 *
 * Writes:
 *   src/data/verses.json
 *   src/data/translations/en.json
 *
 * Never alters Arabic text. Excerpts must be contiguous verbatim spans.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Canonical ayah counts per surah (1..114). Sum must be 6,236. */
export const SURAH_AYA_COUNTS: readonly number[] = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111,
  110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83,
  182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96,
  29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31,
  50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5,
  8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6,
];

export const EXPECTED_SURAH_COUNT = 114;
export const EXPECTED_AYAH_COUNT = 6236;

export interface VerseRef {
  surah: number;
  start: number;
  end: number;
}

export interface CuratedExcerpt {
  ar: string;
  en: string;
}

export interface CuratedEntry {
  id: string;
  excerpt?: CuratedExcerpt;
}

export interface ResolvedVerse {
  id: string;
  surahName: string;
  ar: string;
  excerpt: boolean;
}

export class VerseBuildError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'VerseBuildError';
  }
}

export function parseReference(id: string): VerseRef {
  const match = /^(\d+):(\d+)(?:-(\d+))?$/.exec(id);
  if (!match) {
    throw new VerseBuildError(`Invalid reference format: ${JSON.stringify(id)}`);
  }
  const surah = Number(match[1]);
  const start = Number(match[2]);
  const end = match[3] === undefined ? start : Number(match[3]);

  if (!Number.isInteger(surah) || surah < 1 || surah > EXPECTED_SURAH_COUNT) {
    throw new VerseBuildError(`Surah out of range in ${id}: ${surah}`);
  }
  const ayahCount = SURAH_AYA_COUNTS[surah - 1];
  if (ayahCount === undefined) {
    throw new VerseBuildError(`Missing ayah count for surah ${surah}`);
  }
  if (!Number.isInteger(start) || start < 1 || start > ayahCount) {
    throw new VerseBuildError(`Start ayah out of range in ${id}: ${start}`);
  }
  if (!Number.isInteger(end) || end < start || end > ayahCount) {
    throw new VerseBuildError(`End ayah out of range in ${id}: ${end}`);
  }
  return { surah, start, end };
}

export function flatIndex(surah: number, ayah: number): number {
  let index = 0;
  for (let s = 1; s < surah; s++) {
    const count = SURAH_AYA_COUNTS[s - 1];
    if (count === undefined) throw new VerseBuildError(`Missing count for surah ${s}`);
    index += count;
  }
  return index + ayah - 1;
}

export function loadArabicMap(text: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const line of text.split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const match = /^(\d+)\|(\d+)\|(.*)$/.exec(line);
    if (!match) {
      throw new VerseBuildError(`Malformed Arabic line: ${line.slice(0, 60)}`);
    }
    const key = `${match[1]}:${match[2]}`;
    if (map.has(key)) {
      throw new VerseBuildError(`Duplicate Arabic ayah: ${key}`);
    }
    map.set(key, match[3] ?? '');
  }
  return map;
}

export function loadTranslationLines(text: string): string[] {
  return text.split(/\r?\n/).filter((line) => line.length > 0 && !line.startsWith('#'));
}

export function validateDataset(
  arabic: Map<string, string>,
  english: readonly string[],
): void {
  if (SURAH_AYA_COUNTS.length !== EXPECTED_SURAH_COUNT) {
    throw new VerseBuildError(
      `Internal surah table has ${SURAH_AYA_COUNTS.length} entries, expected ${EXPECTED_SURAH_COUNT}`,
    );
  }
  const expectedTotal = SURAH_AYA_COUNTS.reduce((a, b) => a + b, 0);
  if (expectedTotal !== EXPECTED_AYAH_COUNT) {
    throw new VerseBuildError(
      `Internal ayah sum is ${expectedTotal}, expected ${EXPECTED_AYAH_COUNT}`,
    );
  }
  if (arabic.size !== EXPECTED_AYAH_COUNT) {
    throw new VerseBuildError(
      `Arabic dataset has ${arabic.size} ayahs, expected ${EXPECTED_AYAH_COUNT}`,
    );
  }
  if (english.length !== EXPECTED_AYAH_COUNT) {
    throw new VerseBuildError(
      `English dataset has ${english.length} ayahs, expected ${EXPECTED_AYAH_COUNT}`,
    );
  }

  for (let surah = 1; surah <= EXPECTED_SURAH_COUNT; surah++) {
    const count = SURAH_AYA_COUNTS[surah - 1]!;
    for (let ayah = 1; ayah <= count; ayah++) {
      const key = `${surah}:${ayah}`;
      if (!arabic.has(key)) {
        throw new VerseBuildError(`Arabic dataset missing ${key}`);
      }
    }
  }
}

function joinRange(
  arabic: Map<string, string>,
  english: readonly string[],
  ref: VerseRef,
): { ar: string; en: string } {
  const arParts: string[] = [];
  const enParts: string[] = [];
  for (let ayah = ref.start; ayah <= ref.end; ayah++) {
    const key = `${ref.surah}:${ayah}`;
    const ar = arabic.get(key);
    if (ar === undefined) {
      throw new VerseBuildError(`Missing Arabic for ${key}`);
    }
    const en = english[flatIndex(ref.surah, ayah)];
    if (en === undefined) {
      throw new VerseBuildError(`Missing English for ${key}`);
    }
    arParts.push(ar);
    enParts.push(en);
  }
  return { ar: arParts.join(' '), en: enParts.join(' ') };
}

/**
 * Ensure an excerpt is a contiguous verbatim span of the source text.
 * Rejects empty excerpts and excerpts that equal the whole range (use no excerpt).
 */
export function assertExcerpt(
  source: string,
  excerpt: string,
  field: 'ar' | 'en',
  id: string,
): void {
  if (!excerpt) {
    throw new VerseBuildError(`Empty ${field} excerpt for ${id}`);
  }
  if (!source.includes(excerpt)) {
    throw new VerseBuildError(
      `${field} excerpt for ${id} is not a contiguous verbatim span of the dataset text`,
    );
  }
  if (excerpt === source) {
    throw new VerseBuildError(
      `${field} excerpt for ${id} equals the full text; omit excerpt and use the whole ayah(s)`,
    );
  }
}

export function resolveCurated(
  curated: readonly CuratedEntry[],
  arabic: Map<string, string>,
  english: readonly string[],
  surahNames: readonly string[],
): { verses: ResolvedVerse[]; translationsEn: Record<string, string> } {
  if (surahNames.length !== EXPECTED_SURAH_COUNT) {
    throw new VerseBuildError(
      `Expected ${EXPECTED_SURAH_COUNT} surah names, got ${surahNames.length}`,
    );
  }

  const verses: ResolvedVerse[] = [];
  const translationsEn: Record<string, string> = {};
  const seen = new Set<string>();

  for (const entry of curated) {
    if (seen.has(entry.id)) {
      throw new VerseBuildError(`Duplicate curated id: ${entry.id}`);
    }
    seen.add(entry.id);

    const ref = parseReference(entry.id);
    const full = joinRange(arabic, english, ref);
    const surahName = surahNames[ref.surah - 1];
    if (!surahName) {
      throw new VerseBuildError(`Missing surah name for ${ref.surah}`);
    }

    let ar = full.ar;
    let en = full.en;
    let isExcerpt = false;

    if (entry.excerpt) {
      assertExcerpt(full.ar, entry.excerpt.ar, 'ar', entry.id);
      assertExcerpt(full.en, entry.excerpt.en, 'en', entry.id);
      ar = entry.excerpt.ar;
      en = entry.excerpt.en;
      isExcerpt = true;
    }

    verses.push({ id: entry.id, surahName, ar, excerpt: isExcerpt });
    translationsEn[entry.id] = en;
  }

  return { verses, translationsEn };
}

function readJson<T>(filePath: string): T {
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
}

export function buildVerses(root: string = ROOT): {
  verses: ResolvedVerse[];
  translationsEn: Record<string, string>;
} {
  const arabic = loadArabicMap(
    fs.readFileSync(path.join(root, 'data/raw/quran-uthmani.txt'), 'utf8'),
  );
  const english = loadTranslationLines(
    fs.readFileSync(path.join(root, 'data/raw/en.sahih.txt'), 'utf8'),
  );
  validateDataset(arabic, english);

  const curated = readJson<CuratedEntry[]>(path.join(root, 'data/curated.json'));
  const surahNames = readJson<string[]>(path.join(root, 'data/surah-names.en.json'));
  return resolveCurated(curated, arabic, english, surahNames);
}

function writeOutputs(
  root: string,
  verses: ResolvedVerse[],
  translationsEn: Record<string, string>,
): void {
  const versesPath = path.join(root, 'src/data/verses.json');
  const enPath = path.join(root, 'src/data/translations/en.json');
  fs.mkdirSync(path.dirname(enPath), { recursive: true });
  fs.writeFileSync(versesPath, `${JSON.stringify(verses, null, 2)}\n`);
  fs.writeFileSync(enPath, `${JSON.stringify(translationsEn, null, 2)}\n`);
}

function main(): void {
  const { verses, translationsEn } = buildVerses(ROOT);
  writeOutputs(ROOT, verses, translationsEn);
  const excerpts = verses.filter((v) => v.excerpt).length;
  console.log(
    `Wrote ${verses.length} verses (${excerpts} excerpts) to src/data/verses.json and translations/en.json`,
  );
}

const isDirectRun = process.argv[1]
  ? path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
  : false;

if (isDirectRun) {
  try {
    main();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`build-verses failed: ${message}`);
    process.exit(1);
  }
}
