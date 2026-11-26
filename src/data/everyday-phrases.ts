import type { VocabItem } from "@/data/vocabulario";

export type EverydayPhrase = {
  jp: string;
  pt: string;
  dica: string;
  palavras: string[];
};

/** Reviewed, complete utterances: never build Japanese by translating a noun. */
const EXAMPLES: Record<VocabItem["level"], EverydayPhrase[]> = {
  N5: [
    { jp: "すみません、水をください。", pt: "Com licença, uma água, por favor.", dica: "Objeto + をください é um pedido educado.", palavras: ["水", "すみません", "ください"] },
    { jp: "このパンはおいしいですね。", pt: "Este pão é gostoso, né?", dica: "ね convida a outra pessoa a concordar.", palavras: ["パン", "おいしい", "美味しい"] },
    { jp: "駅はどこですか。", pt: "Onde fica a estação?", dica: "どこですか pergunta onde algo fica.", palavras: ["駅", "どこ"] },
    { jp: "明日、学校に行きます。", pt: "Amanhã vou à escola.", dica: "に marca o destino com 行きます.", palavras: ["明日", "学校", "行く"] },
    { jp: "お茶を飲みませんか。", pt: "Que tal tomar um chá?", dica: "ませんか faz um convite, não uma ordem.", palavras: ["お茶", "飲む"] },
    { jp: "今日はありがとうございます。", pt: "Obrigado por hoje.", dica: "ありがとうございます agradece de maneira educada.", palavras: ["今日", "ありがとう", "ありがとうございます"] },
    { jp: "こんばんは。お元気ですか。", pt: "Boa noite. Como você está?", dica: "こんばんは cumprimenta à noite; não é despedida para dormir.", palavras: ["こんばんは", "元気"] },
    { jp: "おやすみなさい。また明日。", pt: "Boa noite. Até amanhã.", dica: "おやすみなさい é usado ao se despedir para dormir.", palavras: ["おやすみなさい", "お休みなさい", "明日"] },
  ],
  N4: [
    { jp: "もう少しゆっくり話してください。", pt: "Fale um pouco mais devagar, por favor.", dica: "Verbo na forma て + ください faz um pedido educado.", palavras: ["少し", "ゆっくり", "話す"] },
    { jp: "この服を着てみてもいいですか。", pt: "Posso experimentar esta roupa?", dica: "てみる é experimentar; てもいいですか pede permissão.", palavras: ["服", "着る"] },
    { jp: "雨が降っているので、傘を持っていきます。", pt: "Como está chovendo, vou levar um guarda-chuva.", dica: "ている descreve o que está acontecendo agora.", palavras: ["雨", "降る", "傘", "持つ"] },
    { jp: "仕事が終わってから、買い物に行きます。", pt: "Depois que terminar o trabalho, vou fazer compras.", dica: "てから indica que uma ação acontece depois da outra.", palavras: ["仕事", "終わる", "買い物", "行く"] },
    { jp: "週末、一緒に映画を見ませんか。", pt: "Que tal assistirmos a um filme juntos no fim de semana?", dica: "一緒に significa juntos; 見ませんか é um convite educado.", palavras: ["週末", "一緒", "映画", "見る"] },
    { jp: "すみません、ここに座ってもいいですか。", pt: "Com licença, posso me sentar aqui?", dica: "てもいいですか pergunta se você tem permissão.", palavras: ["すみません", "ここ", "座る"] },
    { jp: "今日は手伝ってくれてありがとう。", pt: "Obrigado por me ajudar hoje.", dica: "てくれてありがとう agradece algo que alguém fez por você.", palavras: ["今日", "手伝う", "ありがとう"] },
    { jp: "明日は早く起きなければなりません。", pt: "Amanhã preciso acordar cedo.", dica: "なければなりません expressa uma obrigação.", palavras: ["明日", "早い", "起きる"] },
  ],
  N3: [
    { jp: "電車が遅れたので、少し遅れそうです。", pt: "Como o trem atrasou, parece que vou chegar um pouco tarde.", dica: "そうです aqui indica uma previsão baseada na situação.", palavras: ["電車", "遅れる", "少し"] },
    { jp: "予約を変更したいんですが、できますか。", pt: "Gostaria de mudar a reserva. É possível?", dica: "んですが apresenta o pedido de forma menos direta.", palavras: ["予約", "変更", "できる"] },
    { jp: "忘れないように、メモしておきます。", pt: "Vou anotar para não esquecer.", dica: "ておく indica fazer algo como preparação.", palavras: ["忘れる", "メモ"] },
    { jp: "この店は安いし、料理もおいしいです。", pt: "Este restaurante é barato, e a comida também é boa.", dica: "し acrescenta um motivo; も significa também.", palavras: ["店", "安い", "料理", "おいしい"] },
    { jp: "分からないことがあったら、聞いてください。", pt: "Se houver algo que você não entender, pergunte.", dica: "たら apresenta uma condição: se isso acontecer.", palavras: ["分かる", "聞く", "こと"] },
    { jp: "最近、毎日歩くようにしています。", pt: "Ultimamente, procuro caminhar todos os dias.", dica: "ようにしている indica um esforço para manter um hábito.", palavras: ["最近", "毎日", "歩く"] },
    { jp: "財布を家に忘れてしまいました。", pt: "Acabei esquecendo a carteira em casa.", dica: "てしまう pode transmitir arrependimento por um imprevisto.", palavras: ["財布", "家", "忘れる"] },
    { jp: "もう一度説明してもらえますか。", pt: "Você poderia explicar mais uma vez?", dica: "てもらえますか pede que alguém faça algo por você.", palavras: ["説明", "もう一度"] },
  ],
  N2: [
    { jp: "念のため、予約を確認しておきます。", pt: "Por precaução, vou confirmar a reserva.", dica: "念のため significa por precaução, só para garantir.", palavras: ["予約", "確認", "念"] },
    { jp: "都合が悪ければ、別の日でも構いません。", pt: "Se não for um bom momento, pode ser em outro dia.", dica: "ても構いません diz que uma alternativa não tem problema.", palavras: ["都合", "別", "構う"] },
    { jp: "急なお願いで申し訳ありません。", pt: "Desculpe por fazer este pedido de última hora.", dica: "申し訳ありません é uma desculpa mais formal que すみません.", palavras: ["急", "お願い", "申し訳"] },
    { jp: "詳しいことが分かり次第、連絡します。", pt: "Entrarei em contato assim que souber os detalhes.", dica: "Verbo + 次第 indica assim que a ação acontecer.", palavras: ["詳しい", "分かる", "連絡", "次第"] },
    { jp: "無理をせず、少し休んだほうがいいですよ。", pt: "É melhor descansar um pouco, sem se esforçar demais.", dica: "たほうがいい dá um conselho, não uma obrigação.", palavras: ["無理", "休む", "少し"] },
    { jp: "予算に合わせて、ホテルを選びましょう。", pt: "Vamos escolher um hotel de acordo com o orçamento.", dica: "に合わせて significa ajustar a escolha a uma condição.", palavras: ["予算", "ホテル", "選ぶ"] },
    { jp: "お忙しいところ、ありがとうございます。", pt: "Obrigado por me atender mesmo estando ocupado.", dica: "お忙しいところ reconhece o tempo que a pessoa dedicou.", palavras: ["忙しい", "ありがとうございます"] },
    { jp: "雨のせいで、予定が変わりました。", pt: "Os planos mudaram por causa da chuva.", dica: "せいで atribui a causa a algo visto como negativo.", palavras: ["雨", "予定", "変わる"] },
  ],
  N1: [
    { jp: "差し支えなければ、お名前を教えていただけますか。", pt: "Se não houver inconveniente, poderia me dizer seu nome?", dica: "差し支えなければ deixa uma pergunta pessoal mais delicada.", palavras: ["名前", "教える", "差し支え"] },
    { jp: "お手数ですが、もう一度ご確認いただけますか。", pt: "Desculpe o trabalho, mas poderia conferir mais uma vez?", dica: "お手数ですが reconhece o esforço exigido pelo pedido.", palavras: ["手数", "確認", "もう一度"] },
    { jp: "せっかくなので、近くの店にも寄りましょう。", pt: "Já que temos a oportunidade, vamos passar também na loja ali perto.", dica: "せっかくなので sugere aproveitar uma oportunidade.", palavras: ["せっかく", "近く", "店", "寄る"] },
    { jp: "念のため、出発前にもう一度確認しましょう。", pt: "Por precaução, vamos conferir mais uma vez antes de sair.", dica: "念のため suaviza a ideia de conferir algo novamente.", palavras: ["出発", "確認", "念"] },
    { jp: "あいにく、その日は予定が入っています。", pt: "Infelizmente, já tenho um compromisso nesse dia.", dica: "あいにく apresenta uma recusa ou notícia desfavorável com delicadeza.", palavras: ["あいにく", "予定", "入る"] },
    { jp: "できる限り、ご希望に沿うようにします。", pt: "Farei o possível para atender ao que você deseja.", dica: "できる限り significa na medida do possível, sem garantir tudo.", palavras: ["限り", "希望", "沿う"] },
    { jp: "ご都合に合わせて、日程を調整いたします。", pt: "Ajustarei as datas conforme a sua disponibilidade.", dica: "いたします é a forma humilde de します, comum no atendimento.", palavras: ["都合", "日程", "調整"] },
    { jp: "おかげさまで、無事に終えることができました。", pt: "Graças ao apoio recebido, consegui terminar sem problemas.", dica: "おかげさまで reconhece a ajuda de outras pessoas com gratidão.", palavras: ["おかげ", "無事", "終える"] },
  ],
};

/** Prefer the lesson's vocabulary, then rotate within its level without repeats. */
export function everydayPhrases(level: VocabItem["level"] | "Kana", words: string[], lessonId: string): EverydayPhrase[] {
  const examples = EXAMPLES[level === "Kana" ? "N5" : level];
  const offset = Array.from(lessonId).reduce((sum, char) => sum + char.charCodeAt(0), 0) % examples.length;
  const rotated = [...examples.slice(offset), ...examples.slice(0, offset)];
  const relevant = rotated.filter((phrase) => phrase.palavras.some((word) => words.includes(word)));
  return [...relevant, ...rotated.filter((phrase) => !relevant.includes(phrase))].slice(0, 6);
}