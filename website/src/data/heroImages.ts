import { publicAsset } from "@/lib/publicAsset"

export const HERO_SLIDES = [
  { src: publicAsset("images/hero-1.webp"), id: "slide1" as const },
  { src: publicAsset("images/hero-2.webp"), id: "slide2" as const },
  { src: publicAsset("images/hero-3.webp"), id: "slide3" as const },
] as const

export const HERO_SLIDE_SRCS: readonly string[] = HERO_SLIDES.map((s) => s.src)
