import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"
import en from "./locales/en.json"
import frCA from "./locales/fr-CA.json"
import pa from "./locales/pa.json"

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      "fr-CA": { translation: frCA },
      pa: { translation: pa },
    },
    fallbackLng: "en",
    supportedLngs: ["en", "fr-CA", "pa"],
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
      lookupLocalStorage: "i18nextLng",
    },
  })

export function normalizeLanguage(lng: string): "en" | "fr-CA" | "pa" {
  if (lng === "fr-CA" || lng.startsWith("fr")) return "fr-CA"
  if (lng === "pa") return "pa"
  return "en"
}

export default i18n
