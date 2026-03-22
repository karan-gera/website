import { z } from "zod"
import type { TFunction } from "i18next"

/** Strip non-digits for validation (NA 10-digit rule after stripping). */
export function normalizePhoneDigits(input: string): string {
  return input.replace(/\D/g, "")
}

export function createQuoteFormSchema(t: TFunction) {
  return z.object({
    fullName: z.string().min(2, t("errors.nameMin")),
    companyName: z.string().optional(),
    phone: z
      .string()
      .min(1, t("errors.phoneRequired"))
      .refine(
        (val) => normalizePhoneDigits(val).length >= 10,
        t("errors.phoneDigits")
      ),
    email: z.string().email(t("errors.email")),
    serviceAddress: z.string().optional(),
    city: z.string().optional(),
    postalCode: z.string().optional(),
    serviceType: z.string().min(1, t("errors.serviceType")),
    propertyType: z.string().optional(),
    approxSize: z.string().optional(),
    frequency: z.string().optional(),
    preferredStartDate: z.string().optional(),
    preferredTimeWindow: z.string().optional(),
    message: z.string().optional(),
    consent: z.literal(true, t("errors.consent")),
  })
}

export type QuoteFormValues = z.infer<ReturnType<typeof createQuoteFormSchema>>
