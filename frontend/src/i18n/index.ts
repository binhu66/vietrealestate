import vi from "./vi";
import en from "./en";
import zh from "./zh";
import ko from "./ko";

export type Locale = "vi" | "en" | "zh" | "ko";

const translations = { vi, en, zh, ko };

export function getT(locale: Locale) {
  return translations[locale] ?? translations.vi;
}

export { vi, en, zh, ko };
