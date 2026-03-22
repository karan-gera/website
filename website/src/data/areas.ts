/** Stable keys for i18n — display strings live in locales under `areas.cities.*`. */
export const SERVICE_AREA_IDS = [
  "vancouver",
  "burnaby",
  "surrey",
  "langley",
  "coquitlam",
  "richmond",
  "delta",
  "abbotsford",
  "mission",
  "fraserValley",
] as const

export type ServiceAreaId = (typeof SERVICE_AREA_IDS)[number]
