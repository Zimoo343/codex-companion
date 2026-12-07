// The answer should be in the language the question was asked in, while in-game names stay
// English. Detection is deliberately crude: this is a signal for the prompt, not a classifier.

export type Language = "en" | "es" | "pt" | "fr" | "de" | "other";

const HINTS: Array<[Language, RegExp]> = [
  [
    "es",
    /\b(que|como|cual|cuales|donde|cuando|por que|para|con|una|uno|los|las|es|son|puedo|necesito|tengo|hay|mejor|arma|armadura|habilidad|granada|jefe)\b|[ñáéíóú¿¡]/i,
  ],
  [
    "pt",
    /\b(que|como|qual|onde|quando|por que|para|com|uma|um|os|as|posso|preciso|tenho|melhor|arma|armadura|habilidade)\b|[ãõç]/i,
  ],
  [
    "fr",
    /\b(quel|quelle|comment|pourquoi|avec|une|des|les|je|peux|armure|arme)\b|[àâçéèêëîïôûùü]/i,
  ],
  ["de", /\b(was|wie|welche|warum|mit|eine|der|die|das|ich|kann|waffe|rüstung)\b|[äöüß]/i],
];

export function detectLanguage(text: string): Language {
  const lower = text.toLowerCase();
  // Spanish questions often contain English game names, so a single hint is not enough for
  // very short prompts. Two hits, or a Spanish-only character, counts.
  for (const [language, pattern] of HINTS) {
    const matches = lower.match(new RegExp(pattern.source, "gi")) ?? [];
    const distinctive = language === "es" && /[ñáéíóú¿¡]/.test(lower);
    if (matches.length >= 2 || distinctive) return language;
  }
  return "en";
}

const NAME: Record<Exclude<Language, "en" | "other">, string> = {
  es: "Spanish",
  pt: "Portuguese",
  fr: "French",
  de: "German",
};

export function languageRules(text: string): string {
  const language = detectLanguage(text);
  if (language === "en" || language === "other") return "";
  return `The question is written in ${NAME[language]}. Answer in ${NAME[language]}, but keep every in-game name (weapons, abilities, aspects, perks, activities, vendors) exactly as shipped in English. Never invent a translated name for one.`;
}
