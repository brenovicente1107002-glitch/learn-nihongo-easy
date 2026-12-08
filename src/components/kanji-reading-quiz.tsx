import { useEffect, useState } from "react";
import { Check, HelpCircle, LoaderCircle, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isCorrectReading, readingQuestion, type KanjiReadings, type ReadingMode, type ReadingQuestion } from "@/lib/kanji-reading-quiz";

const labels = { on: "On’yomi (chinesa)", kun: "Kun’yomi (japonesa)", mixed: "As duas" };
const cache = new Map<string, KanjiReadings>();

export function KanjiReadingQuiz({ characters }: { characters: string[] }) {
  const [mode, setMode] = useState<ReadingMode>("mixed");
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState<ReadingQuestion | null>(null);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!started || index >= 10) return;
    const controller = new AbortController();
    setQuestion(null);
    setAnswer("");
    setChecked(false);
    setError("");
    async function load() {
      const pool = [...characters].sort(() => Math.random() - 0.5);
      try {
        for (const char of pool.slice(0, 20)) {
          let data = cache.get(char);
          if (!data) {
            const response = await fetch(`https://kanjiapi.dev/v1/kanji/${encodeURIComponent(char)}`, {
              signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
            });
            if (!response.ok) throw new Error("dictionary unavailable");
            const payload = await response.json() as Partial<KanjiReadings>;
            if (!Array.isArray(payload.on_readings) || !Array.isArray(payload.kun_readings)) throw new Error("invalid readings");
            data = { on_readings: payload.on_readings.filter((r): r is string => typeof r === "string"), kun_readings: payload.kun_readings.filter((r): r is string => typeof r === "string") };
            cache.set(char, data);
          }
          const next = readingQuestion(char, data, mode);
          if (controller.signal.aborted) return;
          if (next) { setQuestion(next); return; }
        }
        setError("Não encontramos essa leitura nos kanji disponíveis. Tente outro nível ou tipo de leitura.");
      } catch {
        if (!controller.signal.aborted) setError("Não foi possível carregar as leituras. Confira sua conexão e tente novamente.");
      }
    }
    void load();
    return () => controller.abort();
  }, [started, index, mode, characters, retry]);

  const reset = () => { setStarted(false); setIndex(0); setScore(0); setQuestion(null); };
  const correct = question ? isCorrectReading(answer, question.readings) : false;

  return (
    <section className="space-y-4" aria-label="Quiz de leituras de kanji">
      <h2 className="flex items-center gap-2 font-display text-xl font-bold"><HelpCircle className="h-5 w-5 text-primary" />Quiz de leituras</h2>
      {!started ? <>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Tipo de leitura">
          {(["on", "kun", "mixed"] as const).map((type) => <Button key={type} variant={mode === type ? "default" : "outline"} aria-pressed={mode === type} onClick={() => setMode(type)}>{labels[type]}</Button>)}
        </div>
        <Button disabled={!characters.length} onClick={() => setStarted(true)}>Começar quiz</Button>
      </> : index >= 10 ? <div className="space-y-4 py-6 text-center" aria-live="polite">
        <Check className="mx-auto h-10 w-10 text-trail-mint" />
        <h3 className="font-display text-2xl font-bold">Quiz concluído!</h3>
        <p>{score} de 10 respostas corretas</p>
        <Button onClick={reset}><RotateCcw className="h-4 w-4" />Novo quiz</Button>
      </div> : <>
        <div className="flex items-center justify-between text-sm text-muted-foreground"><span>Questão {index + 1} de 10</span><span>{score} acertos</span></div>
        {error ? <div className="space-y-3" role="alert"><p>{error}</p><Button variant="outline" onClick={() => setRetry((r) => r + 1)}><RotateCcw className="h-4 w-4" />Tentar novamente</Button></div> : !question ? <p className="flex items-center gap-2 py-8" role="status"><LoaderCircle className="h-5 w-5 animate-spin motion-reduce:animate-none" />Carregando leitura…</p> : <form className="space-y-4" onSubmit={(event) => {
          event.preventDefault();
          if (checked || !answer.trim()) return;
          setChecked(true);
          if (correct) setScore((s) => s + 1);
        }}>
          <div className="py-4 text-center">
            <div className="font-display text-7xl font-bold" lang="ja">{question.char}</div>
            <h3 className="mt-4 font-medium">Qual é uma leitura {labels[question.type]}?</h3>
          </div>
          <label className="block space-y-2"><span className="text-sm font-medium">Sua resposta em hiragana ou katakana</span>
            <input key={`${index}-${retry}`} autoFocus value={answer} disabled={checked} onChange={(event) => setAnswer(event.target.value)} aria-label="Sua leitura" autoComplete="off" spellCheck={false} placeholder={question.type === "on" ? "カタカナ" : "ひらがな"} className="h-12 w-full rounded-lg border border-input bg-background px-3 font-display text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70" />
          </label>
          {checked ? <>
            <div className="space-y-2 rounded-lg bg-muted p-4" role="status">
              <p className={`flex items-center gap-2 font-semibold ${correct ? "text-trail-mint" : "text-destructive"}`}>{correct ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}{correct ? "Correto!" : "Ainda não. Vamos praticar!"}</p>
              <p>Leituras aceitas: <span lang="ja" className="font-display">{question.readings.join("・")}</span></p>
            </div>
            <Button type="button" className="w-full" onClick={() => setIndex((i) => i + 1)}>{index === 9 ? "Ver resultado" : "Próxima questão"}</Button>
          </> : <Button type="submit" className="w-full" disabled={!answer.trim()}>Verificar</Button>}
        </form>}
        <Button variant="ghost" onClick={reset}>Sair do quiz</Button>
      </>}
    </section>
  );
}