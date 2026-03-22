import { Phone, Mail, MapPin } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Separator } from "@/components/ui/separator"
import {
  PHONE,
  PHONE_HREF,
  EMAIL_INFO,
  NAV_LINKS,
} from "@/lib/constants"
import { publicAsset } from "@/lib/publicAsset"

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={publicAsset("logo.jpg")}
                alt={t("company.short")}
                className="h-12 w-12 rounded-full"
              />
              <span className="font-heading text-xl font-semibold">
                {t("company.short")}
              </span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              {t("footer.blurb")}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">
              {t("footer.quickLinks")}
            </h4>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-white transition-colors text-sm w-fit"
                >
                  {t(`nav.${link.key}`)}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">
              {t("footer.contactUs")}
            </h4>
            <div className="space-y-3">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Phone className="h-4 w-4 text-brand-400 shrink-0" />
                {PHONE}
              </a>
              <a
                href={`mailto:${EMAIL_INFO}`}
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Mail className="h-4 w-4 text-brand-400 shrink-0" />
                {EMAIL_INFO}
              </a>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin className="h-4 w-4 text-brand-400 shrink-0 mt-0.5" />
                {t("footer.address")}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>
            {t("footer.copyright", {
              year,
              company: t("company.full"),
              rights: t("footer.rights"),
            })}
          </p>
          <p className="italic text-white/40">{t("company.tagline")}</p>
        </div>
      </div>
    </footer>
  )
}
