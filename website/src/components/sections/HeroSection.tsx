import {
  Phone,
  CheckCircle2,
  Building2,
  Home,
  Sparkles,
  ArrowRight,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { buttonVariants } from "@/components/ui/button"
import { PHONE, PHONE_HREF } from "@/lib/constants"
import { WaveDivider } from "@/components/WaveDivider"
import { HeroImageCarousel } from "@/components/sections/HeroImageCarousel"
import { cn } from "@/lib/utils"

const serviceHighlights = [
  {
    icon: Building2,
    tabKey: "commercial" as const,
  },
  {
    icon: Home,
    tabKey: "residential" as const,
  },
  {
    icon: Sparkles,
    tabKey: "specialized" as const,
  },
] as const

const badgeKeys = ["insured", "estimates", "eco"] as const

export function HeroSection() {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-500" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">
              {t("hero.titleLine1")}
              <span className="block text-brand-200">{t("hero.titleLine2")}</span>
            </h1>

            <p className="mt-4 text-white/70 text-base sm:text-lg max-w-lg leading-relaxed">
              {t("hero.intro")}{" "}
              <span className="italic text-white/50">{t("company.tagline")}</span>
            </p>

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {badgeKeys.map((key) => (
                <div
                  key={key}
                  className="flex items-center gap-2 text-white/80 text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-brand-300 shrink-0" />
                  {t(`hero.badges.${key}`)}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="#quote"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-full bg-white text-brand-700 hover:bg-brand-50 hover:text-brand-800 shadow-xl shadow-black/15 text-base px-8 h-12 font-semibold transition-all hover:scale-105"
                )}
              >
                {t("hero.requestQuote")}
              </a>
              <a
                href={PHONE_HREF}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full border-white/30 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm text-base px-8 h-12 font-medium transition-all"
                )}
              >
                <Phone className="h-4 w-4 mr-2" />
                {t("header.call")} {PHONE}
              </a>
            </div>
          </div>

          {/* Right: Image carousel + service highlights */}
          <div className="flex flex-col gap-4">
            <HeroImageCarousel />
            <div className="flex flex-col gap-3">
              {serviceHighlights.map(({ icon: Icon, tabKey }) => (
                <a
                  key={tabKey}
                  href="#services"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("switch-service-tab", { detail: tabKey })
                    )
                  }}
                  className="group flex items-center gap-4 p-4 sm:p-5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-all"
                >
                  <div className="h-12 w-12 rounded-lg bg-white/15 flex items-center justify-center shrink-0 group-hover:bg-white/25 transition-colors">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading font-semibold text-white text-sm sm:text-base">
                      {t(`hero.highlights.${tabKey}.title`)}
                    </p>
                    <p className="text-white/60 text-xs sm:text-sm">
                      {t(`hero.highlights.${tabKey}.description`)}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-white/70 ml-auto shrink-0 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-[-1px] left-0 right-0">
        <WaveDivider fill="#f1f8f9" flip />
      </div>
    </section>
  )
}
