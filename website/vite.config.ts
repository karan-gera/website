import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "path"

/** GitHub project pages need a subpath (e.g. /repo-name/). Set VITE_BASE_PATH when building. */
function appBase(): string {
  const raw = process.env.VITE_BASE_PATH
  if (raw === undefined || raw === "" || raw === "/") return "/"
  return raw.endsWith("/") ? raw : `${raw}/`
}

/**
 * Production CSP: tighten XSS impact; extend `connect-src` when you add a Worker/API URL.
 * EmailJS uses https://api.emailjs.com. Same-origin Netlify/Cloudflare proxies are covered by 'self'.
 */
/** Rewrite root-absolute public asset URLs in index.html so favicon / OG work with `base` (e.g. GitHub Pages). */
function htmlBasePublicAssetsPlugin() {
  let base = "/"
  return {
    name: "html-base-public-assets",
    configResolved(config: { base: string }) {
      base = config.base.endsWith("/") ? config.base : `${config.base}/`
    },
    transformIndexHtml(html: string) {
      return html
        .replace(/href="\/(logo\.jpg)"/g, `href="${base}$1"`)
        .replace(/content="\/(og-cover\.jpg)"/g, `content="${base}$1"`)
    },
  }
}

function productionCspPlugin() {
  return {
    name: "inject-production-csp",
    transformIndexHtml(html: string) {
      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: blob:",
        "connect-src 'self' https://api.emailjs.com",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        "frame-src 'none'",
      ].join("; ")
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`
      )
    },
  }
}

export default defineConfig(({ mode }) => ({
  base: appBase(),
  plugins: [
    react(),
    tailwindcss(),
    htmlBasePublicAssetsPlugin(),
    ...(mode === "production" ? [productionCspPlugin()] : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}))
