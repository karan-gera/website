/**
 * Renders OG image (1200×630) with HTML + text overlay, writes public/og-cover.jpg
 * Run: node scripts/render-og.mjs  (after build-photos.sh produces public/images/og-bg.jpg)
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const websiteRoot = path.join(__dirname, "..")
const bgPath = path.join(websiteRoot, "public/images/og-bg.jpg")
const outPath = path.join(websiteRoot, "public/og-cover.jpg")

if (!fs.existsSync(bgPath)) {
  console.error("Missing", bgPath, "— run scripts/build-photos.sh first.")
  process.exit(1)
}

const bgB64 = fs.readFileSync(bgPath).toString("base64")
const bgDataUrl = `data:image/jpeg;base64,${bgB64}`

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,500;0,600;1,400&family=Outfit:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      font-family: "Outfit", system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .root {
      position: relative;
      width: 100%;
      height: 100%;
      background: #1a3a6e url("${bgDataUrl}") center / cover no-repeat;
    }
    .veil {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        115deg,
        rgba(15, 40, 75, 0.92) 0%,
        rgba(26, 58, 110, 0.55) 42%,
        rgba(48, 153, 249, 0.25) 100%
      );
    }
    .content {
      position: relative;
      z-index: 1;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 56px 64px;
      max-width: 720px;
    }
    .kicker {
      font-family: "DM Sans", system-ui, sans-serif;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.72);
      margin-bottom: 12px;
    }
    h1 {
      font-size: 52px;
      font-weight: 700;
      line-height: 1.08;
      color: #fff;
      letter-spacing: -0.02em;
      text-shadow: 0 2px 24px rgba(0, 0, 0, 0.25);
    }
    .tagline {
      margin-top: 20px;
      font-family: "DM Sans", system-ui, sans-serif;
      font-size: 22px;
      font-weight: 500;
      font-style: italic;
      color: rgba(255, 255, 255, 0.88);
      line-height: 1.35;
    }
    .region {
      margin-top: 28px;
      font-family: "DM Sans", system-ui, sans-serif;
      font-size: 17px;
      font-weight: 600;
      color: #ade2fc;
      letter-spacing: 0.02em;
    }
  </style>
</head>
<body>
  <div class="root">
    <div class="veil"></div>
    <div class="content">
      <p class="kicker">Commercial &amp; residential</p>
      <h1>Fresh Aura Cleaning Services</h1>
      <p class="tagline">Purify your space, elevate your Aura!</p>
      <p class="region">Vancouver Mainland &amp; Fraser Valley</p>
    </div>
  </div>
</body>
</html>`

let browser
try {
  browser = await chromium.launch({ channel: "chrome" })
} catch {
  browser = await chromium.launch()
}
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
})
await page.setContent(html, { waitUntil: "networkidle" })
await page.screenshot({
  path: outPath,
  type: "jpeg",
  quality: 90,
})
await browser.close()

console.log("Wrote", outPath)
