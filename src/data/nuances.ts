export type Nuance = { palavras: { jp: string; uso: string }[]; explicacao: string };

/** Os vários "obrigado", do casual ao muito educado. */
const OBRIGADOS: Nuance = {
  palavras: [
    { jp: "ありがとう", uso: "amigos e família" },
    { jp: "ありがとうございます", uso: "educado, agora" },
    { jp: "ありがとうございました", uso: "educado, algo que já terminou" },
    { jp: "どうもありがとうございます", uso: "muito grato" },
    { jp: "どうも", uso: "'valeu' rápido" },
    { jp: "すみません", uso: "obrigado com desculpa" },
    { jp: "どういたしまして", uso: "de nada" },
  ],
  explicacao:
    "Os 'obrigados': ありがとう é casual. ございます deixa educado (agradece algo presente, ex.: um presente agora). ございました agradece algo que já acabou (ao sair da loja, fim da aula). どうも antes reforça: 'muito obrigado'; sozinho é um 'valeu'. すみません agradece quando a pessoa teve trabalho por você ('desculpe o incômodo, obrigado'). Para responder 'de nada', diga どういたしまして (doitashimashite); entre amigos basta ううん.",
};

/** Os vários "por favor", do pedido educado ao favor entre amigos. */
const POR_FAVOR: Nuance = {
  palavras: [
    { jp: "お願いします", uso: "educado, serve para tudo" },
    { jp: "お願い", uso: "curto, entre amigos" },
    { jp: "ください", uso: "com objeto ou verbo て" },
    { jp: "たのむ", uso: "só com gente íntima" },
    { jp: "もらえますか", uso: "pedir se pode" },
  ],
  explicacao:
    "Os 'por favors': お願いします (onegaishimasu) é o coringa educado — vale pedir qualquer coisa. お願い é a versão curta, só com amigos. ください (kudasai) vem grudado na coisa pedida: 水をください ('uma água, por favor') ou depois do verbo na forma て: 読んでください ('leia, por favor'). たのむ é informal e com estranhos soa mandão. Para perguntar se pode algo: 〜もらえますか / 〜いただけますか. Em japonês pedir direto soa rude, então muitos começam com すみません ou ちょっと.",
};

/** Pares formal/informal e palavras de mesmo sentido, com a diferença de uso. */
export const NUANCES: Nuance[] = [
  { palavras: [{ jp: "食べます", uso: "formal" }, { jp: "食べる", uso: "informal" }], explicacao: "-masu é educado (estranhos, trabalho); forma de dicionário é para amigos e família." },
  { palavras: [{ jp: "飲みます", uso: "formal" }, { jp: "飲む", uso: "informal" }], explicacao: "Mesma regra: ます com desconhecidos, forma simples entre amigos." },
  { palavras: [{ jp: "行きます", uso: "formal" }, { jp: "行く", uso: "informal" }], explicacao: "行きます em situações educadas; 行く na conversa casual." },
  { palavras: [{ jp: "です", uso: "formal" }, { jp: "だ", uso: "informal" }], explicacao: "です é a cópula educada; だ é casual e soa firme." },
  OBRIGADOS,
  POR_FAVOR,
  { palavras: [{ jp: "こんばんは", uso: "boa noite ao chegar" }, { jp: "お休みなさい", uso: "boa noite ao ir dormir" }], explicacao: "こんばんは (konbanwa) é cumprimento ao encontrar alguém à noite. お休みなさい (oyasuminasai) é despedida antes de dormir; entre amigos basta おやすみ." },
  { palavras: [{ jp: "すみません", uso: "formal" }, { jp: "ごめん", uso: "informal" }], explicacao: "すみません pede desculpas ou chama atenção educadamente; ごめん é entre amigos." },
  { palavras: [{ jp: "私", uso: "neutro/formal" }, { jp: "僕", uso: "casual (masc.)" }, { jp: "俺", uso: "bem casual (masc.)" }], explicacao: "Todos significam 'eu'; mudam o tom e a imagem de quem fala." },
  { palavras: [{ jp: "あなた", uso: "distante" }, { jp: "君", uso: "casual" }], explicacao: "Japoneses evitam 'você': prefira o nome da pessoa + さん." },
  { palavras: [{ jp: "はい", uso: "formal" }, { jp: "うん", uso: "informal" }], explicacao: "Ambos são 'sim'; うん só com pessoas próximas." },
  { palavras: [{ jp: "見る", uso: "ver/olhar" }, { jp: "観る", uso: "assistir (filme, show)" }], explicacao: "Mesma leitura みる; 観る é para espetáculos." },
  { palavras: [{ jp: "言う", uso: "dizer algo" }, { jp: "話す", uso: "conversar, falar uma língua" }], explicacao: "言う cita palavras; 話す é o ato de conversar." },
  { palavras: [{ jp: "知る", uso: "saber, conhecer" }, { jp: "分かる", uso: "entender" }], explicacao: "分かる é compreender algo; 知る é ter a informação." },
  { palavras: [{ jp: "家", uso: "casa (prédio)" }, { jp: "うち", uso: "meu lar, minha família" }], explicacao: "家 é a construção; うち tem sentido afetivo de 'nossa casa'." },
  { palavras: [{ jp: "美味しい", uso: "gostoso (neutro)" }, { jp: "うまい", uso: "gostoso (casual, masc.)" }], explicacao: "美味しい serve sempre; うまい é coloquial." },
  { palavras: [{ jp: "始める", uso: "começar algo (transitivo)" }, { jp: "始まる", uso: "algo começa (intransitivo)" }], explicacao: "授業を始める (eu começo a aula) × 授業が始まる (a aula começa)." },
  { palavras: [{ jp: "上手", uso: "habilidoso (elogio a outros)" }, { jp: "得意", uso: "ponto forte (pode falar de si)" }], explicacao: "Dizer 'sou 上手' soa convencido; use 得意." },
];

/** Os grupos que sempre valem a pena: os "obrigados" e os "por favors". */
export const NUANCES_GERAIS: Nuance[] = [OBRIGADOS, POR_FAVOR];

const DICAS: [RegExp, string][] = [
  [/ありがとう|どうも/, "Para agradecer algo que já acabou, use ありがとうございました."],
  [/お願いします|お願い/, "お願いします é o 'por favor' educado que serve para tudo; entre amigos basta お願い ou たのむ."],
  [/ください|下さい/, "ください vem com o objeto (水をください) ou depois do verbo em て (読んでください)."],
  [/たのむ|頼む/, "たのむ é 'por favor' só entre amigos; com estranhos soa mandão — use お願いします."],
  [/どういたしまして/, "De nada se responde どういたしまして; entre amigos basta ううん."],
  [/こんばんは/, "こんばんは é para cumprimentar à noite; para ir dormir diga お休みなさい."],
  [/お?休みなさい|おやすみ/, "お休みなさい é só para despedida antes de dormir."],
  [/のが好き/, "Verbo + のが好きです = 'gosto de fazer…'. Entre amigos: 〜のが好き."],
  [/つもり/, "つもり indica intenção planejada; é mais firme que 〜たい (quero)."],
  [/ですね|ますね|ね$/, "ね no fim busca concordância, como o 'né?' do português."],
  [/について/, "について = 'sobre, a respeito de'. Comum em conversas e e-mails."],
  [/ましょう/, "〜ましょう é um convite educado: 'vamos…'. Casual: 〜よう."],
  [/て、/, "A forma て liga ações em sequência: 'faço X e depois Y'."],
  [/ので/, "ので dá motivo de forma suave e educada; から é mais direto."],
  [/ます|です/, "です/ます = forma educada. Com amigos, use a forma simples (だ, forma de dicionário)."],
];

export function dicaFrase(jp: string): string | null {
  for (const [re, dica] of DICAS) if (re.test(jp)) return dica;
  return null;
}

export function nuancesPara(palavras: string[]): Nuance[] {
  return NUANCES.filter((n) =>
    n.palavras.some((p) => palavras.some((w) => w === p.jp || w.includes(p.jp) || p.jp.includes(w))),
  );
}
