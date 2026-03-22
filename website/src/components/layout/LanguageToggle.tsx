import { useTranslation } from "react-i18next"
import { ToggleGroup } from "@base-ui/react/toggle-group"
import { Toggle } from "@base-ui/react/toggle"
import { normalizeLanguage } from "@/i18n"
import { cn } from "@/lib/utils"

const LANG_CODES = ["en", "fr-CA", "pa"] as const
type LangCode = (typeof LANG_CODES)[number]

function langLabel(t: (k: string) => string, code: LangCode): string {
  switch (code) {
    case "en":
      return t("lang.en")
    case "fr-CA":
      return t("lang.fr")
    case "pa":
      return t("lang.pa")
    default: {
      const _exhaustive: never = code
      return _exhaustive
    }
  }
}

type HeaderTone = "light" | "dark"

export function LanguageToggle({ tone }: { tone: HeaderTone }) {
  const { i18n, t } = useTranslation()
  const lng = normalizeLanguage(i18n.language) as LangCode

  const shell =
    tone === "light"
      ? "border-brand-200/80 bg-white/90 shadow-sm"
      : "border-white/25 bg-white/10 backdrop-blur-sm"

  return (
    <ToggleGroup
      className={cn(
        "inline-flex shrink-0 items-center gap-0.5 rounded-full border p-0.5",
        shell
      )}
      multiple={false}
      value={[lng]}
      onValueChange={(vals) => {
        const next = vals[0] as LangCode | undefined
        if (next) void i18n.changeLanguage(next)
      }}
    >
      {LANG_CODES.map((code) => (
        <Toggle
          key={code}
          value={code}
          className={cn(
            "min-w-[2.25rem] rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-wide transition-colors",
            "data-[pressed]:z-[1]",
            tone === "light"
              ? "text-foreground/70 hover:bg-brand-50/80 hover:text-brand-700 data-[pressed]:bg-brand-600 data-[pressed]:text-white data-[pressed]:hover:bg-brand-600"
              : "text-white/85 hover:bg-white/15 hover:text-white data-[pressed]:bg-white data-[pressed]:text-brand-800 data-[pressed]:hover:bg-white"
          )}
        >
          {langLabel(t, code)}
        </Toggle>
      ))}
    </ToggleGroup>
  )
}
