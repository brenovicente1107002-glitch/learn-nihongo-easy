import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { everydayPhrases } from "./everyday-phrases";

describe("everyday phrases in every lesson", () => {
  for (const level of ["N5", "N4", "N3", "N2", "N1"] as const) {
    test(`${level} provides six distinct complete phrases, each with a short tip`, () => {
      const phrases = everydayPhrases(level, [], `${level}-lesson`);
      assert.equal(phrases.length, 6);
      assert.equal(new Set(phrases.map((phrase) => phrase.jp)).size, 6);
      for (const phrase of phrases) {
        assert.ok(phrase.dica.length > 10);
        assert.ok(phrase.dica.length < 120);
        assert.ok(phrase.pt.length > 5);
      }
    });
  }
  test("prioritizes vocabulary from the lesson", () => {
    const first = everydayPhrases("N5", ["水"], "lesson")[0];
    assert.equal(first?.jp, "すみません、水をください。");
    assert.equal(first?.pt, "Com licença, uma água, por favor.");
  });
  test("keeps phrase selection stable for a lesson", () => {
    assert.deepEqual(everydayPhrases("N3", ["予約"], "reservation"), everydayPhrases("N3", ["予約"], "reservation"));
  });
  test("kana lessons receive beginner everyday phrases too", () => {
    assert.equal(everydayPhrases("Kana", [], "hiragana-1").length, 6);
  });
});