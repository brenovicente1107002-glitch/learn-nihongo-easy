import type { Kanji } from "@/data/kanji";

export function nextKanjiGroup(list: Kanji[], learned: ReadonlySet<string>): Kanji[] {
  return list.filter((item) => !learned.has(item.char)).slice(0, 5);
}

export function learnedKanji(list: Kanji[], learned: ReadonlySet<string>): Kanji[] {
  return list.filter((item) => learned.has(item.char));
}

export function lessonKanji(completions: string[], lessons: { id: string; content: { kind: string; kanji?: Kanji[] } }[]): string[] {
  const completed = new Set(completions);
  return Array.from(new Set(lessons.filter((lesson) => completed.has(lesson.id)).flatMap((lesson) => lesson.content.kanji?.map((item) => item.char) ?? [])));
}

export function shuffleKanji<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    const a = result[index];
    const b = result[other];
    if (a === undefined || b === undefined) continue;
    result[index] = b;
    result[other] = a;
  }
  return result;
}