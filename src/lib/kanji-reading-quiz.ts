export type ReadingType = "on" | "kun";
export type ReadingMode = ReadingType | "mixed";
export type KanjiReadings = { on_readings: string[]; kun_readings: string[] };
export type ReadingQuestion = { char: string; type: ReadingType; readings: string[] };

/** Dictionary dots mark okurigana and hyphens mark affixes, not pronounced kana. */
export function normalizeReading(value: string): string {
  return value.normalize("NFKC").trim().replace(/[.\-\s]/g, "").replace(/[ァ-ヶ]/g, (kana) =>
    String.fromCharCode(kana.charCodeAt(0) - 0x60),
  );
}

export function isCorrectReading(answer: string, readings: string[]): boolean {
  const normalized = normalizeReading(answer);
  return normalized.length > 0 && readings.some((reading) => normalizeReading(reading) === normalized);
}

export function readingQuestion(char: string, data: KanjiReadings, mode: ReadingMode, random = Math.random()): ReadingQuestion | null {
  const available = (["on", "kun"] as const).filter((type) =>
    (mode === "mixed" || mode === type) && data[`${type}_readings`].length > 0,
  );
  const type = available[Math.min(available.length - 1, Math.floor(random * available.length))];
  return type ? { char, type, readings: data[`${type}_readings`] } : null;
}