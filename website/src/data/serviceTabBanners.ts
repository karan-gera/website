export const SERVICE_TAB_KEYS = [
  "commercial",
  "residential",
  "specialized",
] as const

export type ServiceTabBannerKey = (typeof SERVICE_TAB_KEYS)[number]

import { publicAsset } from "@/lib/publicAsset"

export const SERVICE_TAB_BANNERS: Record<ServiceTabBannerKey, { src: string }> =
  {
    commercial: {
      src: publicAsset("images/services-commercial.webp"),
    },
    residential: {
      src: publicAsset("images/services-residential.webp"),
    },
    specialized: {
      src: publicAsset("images/services-specialized.webp"),
    },
  }

/** For preloading on app mount (same order as tabs). */
export const SERVICE_TAB_BANNER_SRCS: readonly string[] = SERVICE_TAB_KEYS.map(
  (k) => SERVICE_TAB_BANNERS[k].src
)
