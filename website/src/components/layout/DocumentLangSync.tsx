import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { normalizeLanguage } from "@/i18n"

/** Keeps <html lang> and document title/description in sync with i18n. */
export function DocumentLangSync() {
  const { i18n, t } = useTranslation()

  useEffect(() => {
    const lng = normalizeLanguage(i18n.language)
    document.documentElement.lang = lng
    document.title = t("meta.title")
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"))
  }, [i18n.language, t])

  return null
}
