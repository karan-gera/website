import { useState, useEffect } from "react"
import * as Icons from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { useTranslation } from "react-i18next"
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const IconMap = Icons as any as Record<string, LucideIcon>
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  commercialServices,
  residentialServices,
  specializedServices,
} from "@/data/services"
import type { ServiceItem } from "@/data/services"
import {
  SERVICE_TAB_BANNERS,
  SERVICE_TAB_KEYS,
  type ServiceTabBannerKey,
} from "@/data/serviceTabBanners"
import { useFadeInOnScroll } from "@/hooks/useFadeInOnScroll"

function ServiceTabPlaceholderBanner({
  tab,
  alt,
}: {
  tab: ServiceTabBannerKey
  alt: string
}) {
  const { src } = SERVICE_TAB_BANNERS[tab]
  return (
    <div className="mx-auto mb-6 max-w-4xl overflow-hidden rounded-xl border border-brand-100 bg-white shadow-sm">
      <img src={src} alt={alt} className="h-auto w-full object-cover" />
    </div>
  )
}

function isServiceTabKey(value: unknown): value is ServiceTabBannerKey {
  return (
    typeof value === "string" &&
    (SERVICE_TAB_KEYS as readonly string[]).includes(value)
  )
}

/** Base UI tab panels: fade via data-starting-style / data-ending-style; grid stacks panels during crossfade */
const serviceTabPanelClass = cn(
  "col-start-1 row-start-1 min-w-0 !flex-none w-full",
  "transition-opacity duration-300 ease-out motion-reduce:transition-none",
  "opacity-100 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
  "data-[starting-style]:z-[2] data-[ending-style]:z-0"
)

function getIcon(name: string): LucideIcon {
  return IconMap[name] ?? Icons.Sparkles
}

/** Pick column counts so full rows at lg (no orphan slots): 10→5×2, 8→4×2, 6→3×2, etc. */
function serviceGridColsClass(count: number): string {
  if (count >= 5 && count % 5 === 0) return "sm:grid-cols-2 lg:grid-cols-5"
  if (count >= 4 && count % 4 === 0) return "sm:grid-cols-2 lg:grid-cols-4"
  if (count % 3 === 0) return "sm:grid-cols-2 lg:grid-cols-3"
  if (count % 2 === 0) return "sm:grid-cols-2 lg:grid-cols-2"
  return "sm:grid-cols-2 lg:grid-cols-3"
}

type ServiceCategory = "commercial" | "residential" | "specialized"

function ServiceGrid({
  services,
  category,
}: {
  services: ServiceItem[]
  category: ServiceCategory
}) {
  const { t } = useTranslation()
  const n = services.length
  return (
    <div className={cn("grid gap-4", serviceGridColsClass(n))}>
      {services.map((service, i) => {
        const Icon = getIcon(service.icon)
        return (
          <Card
            key={service.id}
            className="h-full border-brand-100/50 bg-white"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <CardContent className="p-5 flex items-start gap-4">
              <div className="shrink-0 h-10 w-10 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground text-sm">
                  {t(`services.${category}.${service.id}.title`)}
                </h3>
                <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                  {t(`services.${category}.${service.id}.description`)}
                </p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

export function ServicesSection() {
  const { t } = useTranslation()
  const sectionRef = useFadeInOnScroll()
  const [activeTab, setActiveTab] = useState<ServiceTabBannerKey>("commercial")

  useEffect(() => {
    function handleSwitchTab(e: Event) {
      const detail = (e as CustomEvent<unknown>).detail
      if (isServiceTabKey(detail)) setActiveTab(detail)
    }
    window.addEventListener("switch-service-tab", handleSwitchTab)
    return () => window.removeEventListener("switch-service-tab", handleSwitchTab)
  }, [])

  return (
    <section id="services" className="bg-brand-50 py-20 md:py-28">
      <div>
        <div ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 opacity-0">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              {t("services.sectionTitle")}
            </h2>
            <p className="mt-4 text-muted-foreground text-base sm:text-lg">
              {t("services.sectionSubtitle")}
            </p>
          </div>

          {/* Tabbed content */}
          <Tabs
            value={activeTab}
            onValueChange={(val) => {
              if (isServiceTabKey(val)) setActiveTab(val)
            }}
            className="w-full"
          >
            <div className="flex justify-center mb-8">
              <TabsList className="bg-white/80 backdrop-blur-sm shadow-sm border border-brand-100 p-1 h-auto">
                <TabsTrigger
                  value="commercial"
                  className="data-[state=active]:bg-brand-600 data-[state=active]:text-white rounded-md px-4 py-2 text-sm font-medium transition-all"
                >
                  <Icons.Building2 className="h-4 w-4 mr-2" />
                  {t("services.tabs.commercial")}
                </TabsTrigger>
                <TabsTrigger
                  value="residential"
                  className="data-[state=active]:bg-brand-600 data-[state=active]:text-white rounded-md px-4 py-2 text-sm font-medium transition-all"
                >
                  <Icons.Home className="h-4 w-4 mr-2" />
                  {t("services.tabs.residential")}
                </TabsTrigger>
                <TabsTrigger
                  value="specialized"
                  className="data-[state=active]:bg-brand-600 data-[state=active]:text-white rounded-md px-4 py-2 text-sm font-medium transition-all"
                >
                  <Icons.Sparkles className="h-4 w-4 mr-2" />
                  {t("services.tabs.specialized")}
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="relative isolate grid w-full grid-cols-1 [&>*]:col-start-1 [&>*]:row-start-1 [&>*]:min-w-0">
              <TabsContent
                value="commercial"
                keepMounted
                className={serviceTabPanelClass}
              >
                <ServiceTabPlaceholderBanner
                  tab="commercial"
                  alt={t("services.bannerAlt.commercial")}
                />
                <div className="mb-6 text-center">
                  <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                    {t("services.blurbs.commercial")}
                  </p>
                </div>
                <ServiceGrid services={commercialServices} category="commercial" />
              </TabsContent>

              <TabsContent
                value="residential"
                keepMounted
                className={serviceTabPanelClass}
              >
                <ServiceTabPlaceholderBanner
                  tab="residential"
                  alt={t("services.bannerAlt.residential")}
                />
                <div className="mb-6 text-center">
                  <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                    {t("services.blurbs.residential")}
                  </p>
                </div>
                <ServiceGrid services={residentialServices} category="residential" />
              </TabsContent>

              <TabsContent
                value="specialized"
                keepMounted
                className={serviceTabPanelClass}
              >
                <ServiceTabPlaceholderBanner
                  tab="specialized"
                  alt={t("services.bannerAlt.specialized")}
                />
                <div className="mb-6 text-center">
                  <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                    {t("services.blurbs.specialized")}
                  </p>
                </div>
                <ServiceGrid services={specializedServices} category="specialized" />
              </TabsContent>
            </div>
          </Tabs>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground text-sm mb-4">
              {t("services.cta.line")}
            </p>
            <a
              href="#quote"
              className={cn(
                buttonVariants(),
                "rounded-full bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-600/20 px-8"
              )}
            >
              {t("services.cta.button")}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
