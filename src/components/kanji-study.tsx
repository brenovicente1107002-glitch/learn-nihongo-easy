import { useState } from "react";
import { BookOpen, Check, RotateCcw, Volume2 } from "lucide-react";
import type { Kanji } from "@/data/kanji";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { learnedKanji, nextKanjiGroup, shuffleKanji } from "@/lib/kanji-study";
import { speakJa } from "@/lib/tts";

export function KanjiStudy({ list, learned, learn }: { list: Kanji[]; learned: ReadonlySet<string>; learn: (characters: string[]) => void }) {
  const [tab, setTab] = useState<"learn" | "review">("learn");
  const [session, setSession] = useState<Kanji[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [choices, setChoices] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const group = nextKanjiGroup(list, learned);
  const review = learnedKanji(list, learned);
  const current = session[index];

  function prepare(items: Kanji[], next: number) {
    const item = items[next];
    setIndex(next);
    setAnswer(null);
    if (!item) return;
    const wrong = shuffleKanji(Array.from(new Set(list.map((entry) => entry.meaning))).filter((meaning) => meaning !== item.meaning)).slice(0, 3);
    setChoices(shuffleKanji([item.meaning, ...wrong]));
  }
  function start() {
    const items = shuffleKanji(review).slice(0, 10);
    setSession(items);
    setScore(0);
    prepare(items, 0);
  }

  return <div className="space-y-5">
    <div role="tablist" aria-label="Estudo de kanji" className="grid grid-cols-2 gap-2">
      <Button role="tab" id="kanji-learn-tab" aria-controls="kanji-study-panel" aria-selected={tab === "learn"} variant={tab === "learn" ? "default" : "outline"} onClick={() => setTab("learn")}><BookOpen className="h-4 w-4" />Aprender</Button>
      <Button role="tab" id="kanji-review-tab" aria-controls="kanji-study-panel" aria-selected={tab === "review"} variant={tab === "review" ? "default" : "outline"} onClick={() => setTab("review")}><RotateCcw className="h-4 w-4" />Revisar</Button>
    </div>
    <div role="tabpanel" id="kanji-study-panel" aria-labelledby={tab === "learn" ? "kanji-learn-tab" : "kanji-review-tab"} className="space-y-5">
      {tab === "learn" ? <>
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-display text-xl font-bold">{group.length ? `Aprender ${group.length} kanji` : "Nível concluído!"}</h2><span className="text-sm text-muted-foreground">{review.length} de {list.length} aprendidos</span></div>
        {notice && <p role="status" className="flex items-center gap-2 text-sm text-trail-mint"><Check className="h-4 w-4 shrink-0" />{notice}</p>}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {group.map((item) => <Card key={item.char}>
            <CardContent className="flex items-start gap-4 pt-5">
              <span lang="ja" className="font-display text-5xl font-bold">{item.char}</span>
              <div className="min-w-0 flex-1 space-y-2"><h3 className="font-display text-lg font-semibold text-primary">{item.meaning}</h3>
                <div className="flex flex-wrap gap-1">{item.readings.map((reading) => <Button key={reading} size="sm" variant="ghost" aria-label={`Ouvir ${reading}`} onClick={() => speakJa(reading)}><span lang="ja">{reading}</span><Volume2 className="h-3 w-3" /></Button>)}</div>
              </div>
            </CardContent>
          </Card>)}
        </div>
        {group.length > 0 ? <Button className="w-full sm:w-auto" onClick={() => {
          learn(group.map((item) => item.char));
          setNotice(`${group.length} kanji aprendidos! Já estão na aba Revisar.`);
        }}><Check className="h-4 w-4" />Aprendi estes {group.length} kanji</Button> : <Button onClick={() => setTab("review")}><RotateCcw className="h-4 w-4" />Revisar kanji aprendidos</Button>}
      </> : !session.length ? <div className="space-y-4 py-4">
        <h2 className="font-display text-xl font-bold">Kanji aprendidos</h2>
        <p className="text-muted-foreground">{review.length ? `${review.length} kanji disponíveis para revisão neste nível.` : "Você ainda não aprendeu kanji neste nível."}</p>
        {review.length ? <Button onClick={start}><RotateCcw className="h-4 w-4" />Começar revisão</Button> : <Button onClick={() => setTab("learn")}><BookOpen className="h-4 w-4" />Aprender os primeiros 5</Button>}
      </div> : !current ? <div className="space-y-4 py-8 text-center" role="status">
        <Check className="mx-auto h-10 w-10 text-trail-mint" /><h2 className="font-display text-2xl font-bold">Revisão concluída!</h2><p>{score} de {session.length} respostas corretas</p>
        <Button onClick={start}><RotateCcw className="h-4 w-4" />Revisar novamente</Button>
      </div> : <div className="mx-auto max-w-lg space-y-4">
        <div className="flex justify-between text-sm text-muted-foreground"><span>Questão {index + 1} de {session.length}</span><span>{score} acertos</span></div>
        <div className="space-y-4 py-5 text-center"><span lang="ja" className="font-display text-7xl font-bold">{current.char}</span><h2 className="font-medium">Qual é o significado deste kanji?</h2></div>
        <div className="grid gap-2 sm:grid-cols-2">{choices.map((choice) => <Button key={choice} variant={answer === choice ? "default" : "outline"} disabled={answer !== null} className="h-auto min-h-12 whitespace-normal py-3" onClick={() => {
          setAnswer(choice);
          if (choice === current.meaning) setScore((value) => value + 1);
        }}>{choice}</Button>)}</div>
        {answer !== null && <div className="space-y-3" role="status">
          <div className="rounded-lg bg-muted p-4"><p className={answer === current.meaning ? "font-semibold text-trail-mint" : "font-semibold text-destructive"}>{answer === current.meaning ? "Correto!" : `Resposta correta: ${current.meaning}`}</p><p className="mt-2 text-sm text-muted-foreground">Leituras: <span lang="ja">{current.readings.join("・")}</span></p></div>
          <Button className="w-full" onClick={() => prepare(session, index + 1)}>{index + 1 === session.length ? "Ver resultado" : "Próximo kanji"}</Button>
        </div>}
        <Button variant="ghost" onClick={() => setSession([])}>Sair da revisão</Button>
      </div>}
    </div>
  </div>;
}