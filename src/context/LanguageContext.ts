import { createContext } from "react";
import type { Language, Translations } from "./translations";
export type { Language, Translations };
export { LanguageProvider } from "./LanguageProvider";
export { useLanguage } from "./useLanguage";

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
  isRtl: boolean;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
