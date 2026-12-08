import { useEffect, useMemo, useState } from "react";
import { licoes } from "@/data/licoes";
import { lessonKanji } from "@/lib/kanji-study";
import { useProgress } from "@/hooks/use-progress";

const KEY = "nihongo-quest-learned-kanji";
function read(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch { return []; }
}

export function useKanjiStudy() {
  const { done } = useProgress();
  const [saved, setSaved] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setSaved(read());
    setReady(true);
    const update = () => setSaved(read());
    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }, []);
  const learned = useMemo(() => new Set([...saved, ...lessonKanji(done, licoes)]), [saved, done]);
  function learn(characters: string[]) {
    const next = Array.from(new Set([...read(), ...saved, ...characters]));
    setSaved(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Storage can be unavailable. */ }
  }
  return { learned, learn, ready };
}