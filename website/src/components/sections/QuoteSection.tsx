import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { useTranslation } from "react-i18next"
import { QuoteForm } from "@/components/forms/QuoteForm"
import { PHONE, PHONE_HREF, EMAIL_INFO } from "@/lib/constants"
import { useFadeInOnScroll } from "@/hooks/useFadeInOnScroll"

const bulletKeys = ["1", "2", "3", "4", "5"] as const

export function QuoteSection() {
  const { t } = useTranslation()
  const sectionRef = useFadeInOnScroll()

  return (
    <section
      id="quote"
      className="py-20 md:py-28 bg-brand-50"
    >
      <div ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 opacity-0">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            {t("quote.title")}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg">
            {t("quote.subtitle")}
          </p>
        </div>

        {/* Content grid */}
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl shadow-brand-200/20 border border-brand-100/50 p-6 sm:p-8">
              <QuoteForm />
            </div>
          </div>

          {/* Contact sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg shadow-brand-200/10 border border-brand-100/50 p-6">
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
                {t("quote.sidebar.contactTitle")}
              </h3>
              <div className="space-y-4">
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-3 text-foreground/70 hover:text-brand-600 transition-colors group"
                >
                  <div className="h-10 w-10 rounded-lg bg-brand-50 flex items-center justify-center group-hover:bg-brand-100 transition-colors shrink-0">
                    <Phone className="h-5 w-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("quote.sidebar.phone")}
                    </p>
                    <p className="font-medium text-sm text-foreground">
                      {PHONE}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${EMAIL_INFO}`}
                  className="flex items-center gap-3 text-foreground/70 hover:text-brand-600 transition-colors group"
                >
                  <div className="h-10 w-10 rounded-lg bg-brand-50 flex items-center justify-center group-hover:bg-brand-100 transition-colors shrink-0">
                    <Mail className="h-5 w-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("quote.sidebar.email")}
                    </p>
                    <p className="font-medium text-sm text-foreground">
                      {EMAIL_INFO}
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("quote.sidebar.serviceArea")}
                    </p>
                    <p className="font-medium text-sm text-foreground">
                      {t("quote.sidebar.serviceAreaValue")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-brand-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {t("quote.sidebar.responseTime")}
                    </p>
                    <p className="font-medium text-sm text-foreground">
                      {t("quote.sidebar.responseValue")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust signals */}
            <div className="bg-gradient-to-br from-brand-600 to-brand-700 rounded-2xl p-6 text-white noise-overlay">
              <h3 className="font-heading font-semibold text-lg mb-3 relative z-10">
                {t("quote.sidebar.whyTitle")}
              </h3>
              <ul className="space-y-2 text-sm text-white/90 relative z-10">
                {bulletKeys.map((key) => (
                  <li key={key} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-300 shrink-0" />
                    {t(`quote.sidebar.bullets.${key}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
