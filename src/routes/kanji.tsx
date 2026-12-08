import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { KanjiStudy } from "@/components/kanji-study";
import { useKanjiStudy } from "@/hooks/use-kanji-study";
import { LevelTabs } from "@/components/level-tabs";
import { kanji, jlptInfo, jlptLevels, type JlptLevel } from "@/data/japanese";

export const Route = createFileRoute("/kanji")({
  head: () => ({
    meta: [
      { title: "Kanji N5 a N1 — Nihongo Quest" },
      {
        name: "description",
        content:
          "Aprenda kanji de cinco em cinco do JLPT N5 ao N1 e revise os caracteres já aprendidos.",
      },
      { property: "og:title", content: "Kanji N5 a N1 — Nihongo Quest" },
      {
        property: "og:description",
        content: "Aprenda grupos de cinco kanji com significados e leituras e revise somente os kanji já aprendidos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KanjiPage,
});

function KanjiPage() {
  const [level, setLevel] = useState<JlptLevel>("N5");
  const { learned, learn, ready } = useKanjiStudy();
  const counts = Object.fromEntries(
    jlptLevels.map((l) => [l, kanji.filter((k) => k.level === l).length]),
  );
  const list = kanji.filter((k) => k.level === level);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Kanji</h1>
        <p className="mt-1 text-muted-foreground">
          Caracteres de origem chinesa, organizados por nível do JLPT — do N5 ao N1.
        </p>
      </div>

      <LevelTabs value={level} onChange={setLevel} counts={counts} />

      <div>
        <h2 className="font-display text-lg font-semibold">{jlptInfo[level].title}</h2>
        <p className="text-sm text-muted-foreground">{jlptInfo[level].description}</p>
      </div>
      {ready ? <KanjiStudy key={level} list={list} learned={learned} learn={learn} /> : <p role="status" className="text-muted-foreground">Carregando seu progresso…</p>}
      <section className="space-y-3">
          <h2 className="font-display text-lg font-semibold">Leituras on'yomi e kun'yomi</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <strong className="text-foreground">On'yomi:</strong> leitura de origem chinesa, usada
              em compostos como 日本 (Nihon).
            </li>
            <li>
              <strong className="text-foreground">Kun'yomi:</strong> leitura japonesa nativa, usada
              sozinha ou com hiragana, como 山 (yama).
            </li>
            <li>
              <strong className="text-foreground">Dica:</strong> kanji sozinhos frequentemente usam
              kun'yomi; em palavras compostas, on'yomi é mais comum.
            </li>
          </ul>
      </section>
    </div>
  );
}
