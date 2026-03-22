import * as Icons from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { useTranslation } from "react-i18next"
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const IconMap = Icons as any as Record<string, LucideIcon>
import { differentiators } from "@/data/differentiators"
import { useFadeInOnScroll } from "@/hooks/useFadeInOnScroll"

function getIcon(name: string): LucideIcon {
  return IconMap[name] ?? Icons.Sparkles
}

export function AboutSection() {
  const { t } = useTranslation()
  const sectionRef = useFadeInOnScroll()

  return (
    <section id="about" className="relative py-20 md:py-28 bg-surface">
      <div ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 opacity-0">
        <div className="grid gap-12 lg:grid-cols-5 items-start">
          {/* Left: Heading + intro */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground tracking-tight leading-tight">
              {t("about.title")}
            </h2>
            <p className="mt-4 text-muted-foreground text-base leading-relaxed">
              {t("about.introBefore")}{" "}
              <span className="text-brand-700 font-medium">
                {t("about.principle")}
              </span>
              .
            </p>
          </div>

          {/* Right: Differentiators as compact list */}
          <div className="lg:col-span-3 space-y-4">
            {differentiators.map((item) => {
              const Icon = getIcon(item.icon)
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white border border-brand-100/50"
                >
                  <div className="shrink-0 h-10 w-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground text-sm">
                      {t(`about.diff.${item.id}.title`)}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-0.5 leading-relaxed">
                      {t(`about.diff.${item.id}.description`)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
