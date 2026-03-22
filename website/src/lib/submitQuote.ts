import type { QuoteFormValues } from "@/components/forms/schema"

export type SubmitQuoteResult =
  | { ok: true }
  | { ok: false; error: string }

/**
 * Quote submission boundary.
 *
 * EmailJS is OK for public keys only (service ID + template + public key are meant for the client).
 * Do not put private API secrets in `VITE_*`; use a Netlify/Cloudflare Worker with server-side secrets
 * if you need non-public credentials.
 */
export async function submitQuote(
  data: QuoteFormValues
): Promise<SubmitQuoteResult> {
  await new Promise((r) => setTimeout(r, 900))
  if (import.meta.env.DEV) {
    console.log("[submitQuote] payload", data)
  }
  return { ok: true }
}
