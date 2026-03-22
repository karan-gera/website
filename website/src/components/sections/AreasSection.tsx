import { MapPin } from "lucide-react"
import { useTranslation } from "react-i18next"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SERVICE_AREA_IDS } from "@/data/areas"
import { publicAsset } from "@/lib/publicAsset"
import { PHONE, PHONE_HREF } from "@/lib/constants"
import { useFadeInOnScroll } from "@/hooks/useFadeInOnScroll"

export function AreasSection() {
  const { t } = useTranslation()
  const sectionRef = useFadeInOnScroll()

  return (
    <section id="areas" className="py-20 md:py-28 bg-surface">
      <div ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 opacity-0">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            {t("areas.title")}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg">
            {t("areas.subtitle")}
          </p>
        </div>

        <div className="mx-auto mb-10 max-w-5xl overflow-hidden rounded-2xl border border-brand-100 shadow-sm">
          <img
            src={publicAsset("images/areas-regional.webp")}
            alt={t("areas.imageAlt")}
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Areas grid */}
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {SERVICE_AREA_IDS.map((areaId, i) => (
            <div
              key={areaId}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-brand-100 shadow-sm">
                <MapPin className="h-4 w-4 text-brand-500" />
                <span className="font-medium text-sm text-foreground/80">
                  {t(`areas.cities.${areaId}`)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA: w-fit + mx-auto so the row centers as a unit (matches centered pills above) */}
        <div className="mt-10 text-center">
          <p className="text-muted-foreground text-sm mb-4">
            {t("areas.noArea")}
          </p>
          <div className="mx-auto flex w-fit max-w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            <a
              href="#quote"
              className={cn(
                buttonVariants(),
                "rounded-full bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-600/20 px-8"
              )}
            >
              {t("areas.requestQuote")}
            </a>
            <a
              href={PHONE_HREF}
              className="text-center text-sm font-medium text-brand-700 transition-colors hover:text-brand-800"
            >
              {t("areas.orCall", { phone: PHONE })}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
