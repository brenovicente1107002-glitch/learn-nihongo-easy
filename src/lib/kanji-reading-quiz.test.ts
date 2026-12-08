import { test } from "node:test";
import assert from "node:assert/strict";
import { isCorrectReading, readingQuestion } from "./kanji-reading-quiz";

const sun = { on_readings: ["ニチ", "ジツ"], kun_readings: ["ひ", "-び", "-か"] };
test("On'yomi questions only accept Chinese readings, including alternative readings", () => {
  const question = readingQuestion("日", sun, "on");
  assert.equal(question?.type, "on");
  assert.equal(isCorrectReading("ジツ", question?.readings ?? []), true);
  assert.equal(isCorrectReading("ひ", question?.readings ?? []), false);
});
test("Kun'yomi questions only accept Japanese readings", () => {
  const question = readingQuestion("日", sun, "kun");
  assert.equal(question?.type, "kun");
  assert.equal(isCorrectReading("ひ", question?.readings ?? []), true);
  assert.equal(isCorrectReading("ニチ", question?.readings ?? []), false);
});
test("accepts either kana script and pronounced okurigana without dictionary punctuation", () => {
  assert.equal(isCorrectReading("にち", sun.on_readings), true);
  assert.equal(isCorrectReading("たべる", ["た.べる"]), true);
  assert.equal(isCorrectReading("た", ["た.べる"]), false);
  assert.equal(isCorrectReading("", sun.on_readings), false);
});
test("skips kanji with no requested reading rather than inventing one", () => {
  assert.equal(readingQuestion("日", { ...sun, kun_readings: [] }, "kun"), null);
  assert.equal(readingQuestion("日", { ...sun, kun_readings: [] }, "mixed")?.type, "on");
});