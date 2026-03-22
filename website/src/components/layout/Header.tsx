import { useState, useEffect } from "react"
import { Menu, Phone } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { useScrollSpy } from "@/hooks/useScrollSpy"
import { NAV_LINKS, PHONE, PHONE_HREF } from "@/lib/constants"
import { publicAsset } from "@/lib/publicAsset"
import { cn } from "@/lib/utils"
import { LanguageToggle } from "@/components/layout/LanguageToggle"

export function Header() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const activeId = useScrollSpy(
    NAV_LINKS.map((l) => l.href.slice(1)),
    120
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const headerTone = scrolled ? "light" : "dark"

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-3 group">
            <img
              src={publicAsset("logo.jpg")}
              alt={t("company.short")}
              className="h-10 w-10 rounded-full md:h-12 md:w-12 transition-transform group-hover:scale-105"
            />
            <span
              className={`font-heading text-lg font-semibold transition-colors hidden sm:block ${
                scrolled ? "text-brand-800" : "text-white"
              }`}
            >
              {t("company.short")}
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                  scrolled
                    ? activeId === link.href.slice(1)
                      ? "text-brand-600"
                      : "text-foreground/70 hover:text-brand-600"
                    : activeId === link.href.slice(1)
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {t(`nav.${link.key}`)}
                {activeId === link.href.slice(1) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full bg-current transition-all" />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle tone={headerTone} />
            <a
              href={PHONE_HREF}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                scrolled ? "text-brand-700" : "text-white/90 hover:text-white"
              }`}
            >
              <Phone className="h-4 w-4" />
              {PHONE}
            </a>
            <a
              href="#quote"
              className={cn(
                buttonVariants(),
                "rounded-full bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-600/25 hover:shadow-brand-700/30 transition-all"
              )}
            >
              {t("header.getQuote")}
            </a>
          </div>

          {/* Mobile menu — language control lives in the sheet (plan) */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className={
                      scrolled ? "text-foreground" : "text-white"
                    }
                  />
                }
              >
                <Menu className="h-6 w-6" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-white">
                <SheetTitle className="font-heading text-brand-800 text-lg">
                  {t("company.short")}
                </SheetTitle>
                <div className="mt-6 flex justify-center">
                  <LanguageToggle tone="light" />
                </div>
                <nav className="mt-6 flex flex-col items-center gap-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`w-full px-4 py-3 text-center text-base font-medium rounded-lg transition-colors ${
                        activeId === link.href.slice(1)
                          ? "bg-brand-50 text-brand-700"
                          : "text-foreground/70 hover:bg-brand-50 hover:text-brand-700"
                      }`}
                    >
                      {t(`nav.${link.key}`)}
                    </a>
                  ))}
                </nav>
                <div className="mt-8 flex flex-col items-center gap-3 px-4">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 text-brand-700 font-medium"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    {PHONE}
                  </a>
                  <a
                    href="#quote"
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants(),
                      "w-full rounded-full bg-brand-600 hover:bg-brand-700 text-white"
                    )}
                  >
                    {t("header.getFreeQuote")}
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
