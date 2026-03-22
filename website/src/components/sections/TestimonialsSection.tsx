import { Quote } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useFadeInOnScroll } from "@/hooks/useFadeInOnScroll"

const testimonialIds = ["1", "2", "3", "4", "5"] as const

export function TestimonialsSection() {
  const { t } = useTranslation()
  const sectionRef = useFadeInOnScroll()

  return (
    <section
      id="testimonials"
      className="relative py-16 md:py-20 bg-surface border-y border-brand-100/50"
    >
      <div
        ref={sectionRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 opacity-0"
      >
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            {t("testimonials.title")}
          </h2>
        </div>

        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-6">
          {testimonialIds.map((id) => (
            <figure
              key={id}
              className="min-w-0 mx-auto w-full max-w-md rounded-xl border border-brand-100/50 bg-white p-6 shadow-sm sm:mx-0 sm:w-[calc(50%-0.75rem)] sm:max-w-[calc(50%-0.75rem)] xl:w-[calc((100%-3rem)/3)] xl:max-w-[calc((100%-3rem)/3)]"
            >
              <Quote
                className="h-8 w-8 text-brand-400/80 mb-4"
                aria-hidden
              />
              <blockquote className="text-foreground text-sm sm:text-base leading-relaxed">
                “{t(`testimonials.items.${id}.quote`)}”
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-heading font-semibold text-foreground">
                  {t(`testimonials.items.${id}.author`)}
                </span>
                <span className="text-muted-foreground">
                  {" "}
                  · {t(`testimonials.items.${id}.role`)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
