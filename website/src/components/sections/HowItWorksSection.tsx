import { useTranslation } from "react-i18next"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const stepKeys = ["1", "2", "3"] as const

export function HowItWorksSection() {
  const { t } = useTranslation()

  return (
    <section className="relative bg-gradient-to-r from-brand-700 to-brand-600 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-xs uppercase tracking-[0.2em] text-white/60 font-semibold mb-10 font-heading">
          {t("howItWorks.title")}
        </h2>

        <div className="grid gap-8 sm:grid-cols-3 max-w-4xl mx-auto">
          {stepKeys.map((key, i) => (
            <div key={key} className="text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white text-lg font-bold mb-4 ring-1 ring-white/20">
                {i + 1}
              </div>
              <h3 className="font-heading font-semibold text-white text-base mb-1">
                {t(`howItWorks.steps.${key}.title`)}
              </h3>
              <p className="text-white/70 text-sm">
                {t(`howItWorks.steps.${key}.description`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#quote"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full bg-white text-brand-700 hover:bg-brand-50 hover:text-brand-800 font-semibold px-8 h-11 transition-all hover:scale-105"
            )}
          >
            {t("howItWorks.cta")}
          </a>
        </div>
      </div>
    </section>
  )
}
