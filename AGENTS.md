<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- Group existing lesson IDs in frontend trail nodes and derive unlocks from saved completions; this preserves historical progress and course order.
- Keep decorative motion in semantic CSS tokens with a reduced-motion override; this makes playful visuals accessible across themes.
- Grade generated sentence contexts by each vocabulary item's JLPT level and use verified lexical frames or explicit quotations; this avoids inferring conjugations from Portuguese meanings.
- Enrich existing lesson payloads without rechunking original vocabulary or changing lesson IDs; this preserves saved progress while adding practice material.
- Use dictionary-backed furigana aligned to kana anchors rather than arbitrary individual kanji readings; this prevents guessed compound pronunciations and ruby over kana.
- Keep everyday lesson examples in a reviewed, level-tagged phrase bank with translations and individual tips; select by lesson vocabulary without changing saved lesson IDs.
- Grade practice reading quizzes against dictionary-separated on/kun readings with kana normalization; never infer reading categories from the unclassified local kanji list.
- Keep standalone kanji study progress in a dedicated browser store and merge completed lesson kanji for review eligibility; this avoids changing lesson IDs or inflating lesson statistics.
