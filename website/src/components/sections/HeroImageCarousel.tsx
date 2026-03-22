import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useTranslation } from "react-i18next"
import { cn } from "@/lib/utils"
import { HERO_SLIDES } from "@/data/heroImages"

const slides = HERO_SLIDES

export function HeroImageCarousel() {
  const { t } = useTranslation()
  const [index, setIndex] = useState(0)
  const n = slides.length

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % n)
    }, 5500)
    return () => window.clearInterval(id)
  }, [n])

  const go = (delta: number) => {
    setIndex((i) => (i + delta + n) % n)
  }

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-white/20 bg-black/10 shadow-lg aspect-[16/10]"
      role="region"
      aria-roledescription="carousel"
      aria-label={t("hero.carousel.regionLabel")}
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={t(`hero.slides.${slide.id}`)}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
            i === index ? "z-[1] opacity-100" : "z-0 opacity-0"
          )}
          draggable={false}
        />
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex justify-center gap-1.5 pb-3">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            tabIndex={i === index ? 0 : -1}
            aria-label={t("hero.carousel.goTo", { n: i + 1 })}
            aria-current={i === index}
            className={cn(
              "pointer-events-auto h-2 rounded-full transition-all",
              i === index ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
            )}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        className="absolute left-2 top-1/2 z-[2] -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-colors hover:bg-black/50"
        aria-label={t("hero.carousel.prev")}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute right-2 top-1/2 z-[2] -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-colors hover:bg-black/50"
        aria-label={t("hero.carousel.next")}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}
