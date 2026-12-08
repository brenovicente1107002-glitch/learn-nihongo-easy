import { test } from "node:test";
import assert from "node:assert/strict";
import { nextKanjiGroup, learnedKanji, lessonKanji } from "./kanji-study";
import type { Kanji } from "../data/kanji";

const list: Kanji[] = Array.from("日一二三四五六七八九", (char) => ({ char, meaning: char, readings: [], level: "N5" }));
test("learning introduces exactly five unlearned kanji in course order", () => {
  const group = nextKanjiGroup(list, new Set());
  assert.deepEqual(group.map((item) => item.char), ["日", "一", "二", "三", "四"]);
  assert.equal(group.length, 5);
  assert.deepEqual(nextKanjiGroup(list, new Set(group.map((item) => item.char))).map((item) => item.char), ["五", "六", "七", "八", "九"]);
});
test("review includes learned kanji only and is empty before any learning", () => {
  assert.deepEqual(learnedKanji(list, new Set()), []);
  assert.deepEqual(learnedKanji(list, new Set(["一", "九", "未"])).map((item) => item.char), ["一", "九"]);
});
test("last learning group contains only remaining kanji and finishes when all are learned", () => {
  assert.equal(nextKanjiGroup(list, new Set(list.slice(0, 8).map((item) => item.char))).length, 2);
  assert.equal(nextKanjiGroup(list, new Set(list.map((item) => item.char))).length, 0);
});
test("recognizes kanji in completed lessons but excludes unfinished lessons", () => {
  assert.deepEqual(lessonKanji(["done"], [
    { id: "done", content: { kind: "mista", kanji: list.slice(0, 2) } },
    { id: "unfinished", content: { kind: "mista", kanji: list.slice(2) } },
  ]), ["日", "一"]);
});