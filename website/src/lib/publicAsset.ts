/**
 * URL for files in `public/` (e.g. `logo.jpg`, `/images/hero-1.webp`).
 * Uses Vite `base` so assets work on GitHub Pages project sites (`/repo/`).
 */
export function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL
  const normalized = path.startsWith("/") ? path.slice(1) : path
  return `${base}${normalized}`
}
