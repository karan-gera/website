import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useForm, type DefaultValues } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslation } from "react-i18next"
import { Send, CheckCircle2, Loader2, CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { enUS } from "date-fns/locale"
import { frCA } from "date-fns/locale"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { submitQuote } from "@/lib/submitQuote"
import { normalizeLanguage } from "@/i18n"
import { createQuoteFormSchema, type QuoteFormValues } from "./schema"

const SERVICE_TYPE_KEYS = ["commercial", "residential", "specialized"] as const
const PROPERTY_TYPE_KEYS = [
  "office",
  "retail",
  "medical",
  "house",
  "condo",
  "strata",
  "other",
] as const
const FREQUENCY_KEYS = [
  "one-time",
  "daily",
  "weekly",
  "bi-weekly",
  "monthly",
] as const

const defaultFormValues: DefaultValues<QuoteFormValues> = {
  fullName: "",
  companyName: "",
  phone: "",
  email: "",
  serviceAddress: "",
  city: "",
  postalCode: "",
  serviceType: "",
  propertyType: "",
  approxSize: "",
  frequency: "",
  preferredStartDate: "",
  preferredTimeWindow: "",
  message: "",
  consent: undefined,
}

function useDateFnsLocale() {
  const { i18n } = useTranslation()
  return useMemo(() => {
    const lng = normalizeLanguage(i18n.language)
    if (lng === "fr-CA") return frCA
    return enUS
  }, [i18n.language])
}

export function QuoteForm() {
  const { t } = useTranslation()
  const dateLocale = useDateFnsLocale()
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const quoteFormSchema = useMemo(() => createQuoteFormSchema(t), [t])

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: defaultFormValues,
  })

  const consentValue = watch("consent")
  const serviceType = watch("serviceType")
  const propertyType = watch("propertyType")
  const frequency = watch("frequency")

  /** Scroll Y to restore; set on pointerdown (before focus) or focusin capture (keyboard). */
  const consentScrollYRef = useRef<number | null>(null)
  const consentScrollClearRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const honeypotRef = useRef<HTMLInputElement>(null)

  const clearConsentScrollLockLater = useCallback(() => {
    if (consentScrollClearRef.current !== null) {
      clearTimeout(consentScrollClearRef.current)
    }
    consentScrollClearRef.current = setTimeout(() => {
      consentScrollYRef.current = null
      consentScrollClearRef.current = null
    }, 750)
  }, [])

  const restoreConsentScroll = useCallback(() => {
    const y = consentScrollYRef.current
    if (y === null) return
    const restore = () => {
      window.scrollTo({ top: y, left: 0, behavior: "auto" })
    }
    queueMicrotask(restore)
    setTimeout(restore, 0)
    setTimeout(restore, 10)
    setTimeout(restore, 50)
    setTimeout(restore, 100)
    setTimeout(restore, 200)
    setTimeout(restore, 300)
    setTimeout(restore, 400)
    setTimeout(restore, 500)
    let frames = 0
    const rafLoop = () => {
      restore()
      if (++frames < 14) requestAnimationFrame(rafLoop)
    }
    requestAnimationFrame(rafLoop)
  }, [])

  const onConsentPointerDownCapture = useCallback(() => {
    consentScrollYRef.current = window.scrollY
    restoreConsentScroll()
    clearConsentScrollLockLater()
  }, [restoreConsentScroll, clearConsentScrollLockLater])

  const onConsentFocusInCapture = useCallback(() => {
    if (consentScrollYRef.current === null) {
      consentScrollYRef.current = window.scrollY
    }
    restoreConsentScroll()
    clearConsentScrollLockLater()
  }, [restoreConsentScroll, clearConsentScrollLockLater])

  const [startDate, setStartDate] = useState<Date | undefined>(undefined)
  const [datePickerOpen, setDatePickerOpen] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const st = params.get("serviceType")
    if (
      st === "commercial" ||
      st === "residential" ||
      st === "specialized"
    ) {
      setValue("serviceType", st, { shouldValidate: true })
    }
  }, [setValue])

  const handleSubmitAnother = () => {
    setSubmitted(false)
    setSubmitError(null)
    reset(defaultFormValues)
    setStartDate(undefined)
    setDatePickerOpen(false)
  }

  const onSubmit = async (data: QuoteFormValues) => {
    if (honeypotRef.current?.value) {
      return
    }
    setSubmitting(true)
    setSubmitError(null)
    const result = await submitQuote(data)
    setSubmitting(false)
    if (!result.ok) {
      setSubmitError(result.error ?? t("quote.errorGeneric"))
      return
    }
    setSubmitted(true)
  }

  const serviceTypeLabel = serviceType
    ? t(`quote.serviceTypeOptions.${serviceType}`)
    : ""
  const propertyTypeLabel = propertyType
    ? t(`quote.propertyTypeOptions.${propertyType}`)
    : ""
  const frequencyLabel = frequency
    ? t(`quote.frequencyOptions.${frequency}`)
    : ""

  if (submitted) {
    return (
      <div className="text-center py-16 max-w-lg mx-auto px-2">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 border border-brand-200/80 mb-4">
          <CheckCircle2 className="h-8 w-8 text-brand-700" />
        </div>
        <h3 className="font-heading text-2xl font-bold text-brand-900 mb-2">
          {t("quote.success.title")}
        </h3>
        <p className="text-brand-800/90 max-w-md mx-auto mb-8">
          {t("quote.success.body")}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={handleSubmitAnother}
          className="rounded-full border-brand-300 text-brand-800 hover:bg-brand-50"
        >
          {t("quote.success.another")}
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8 [overflow-anchor:none]"
    >
      {submitError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {submitError}
        </div>
      )}
      {/* Section 1: Contact Info */}
      <div>
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-white text-xs font-bold">
            1
          </span>
          {t("quote.sections.contact")}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="fullName">
              {t("quote.labels.fullName")}{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              id="fullName"
              placeholder={t("quote.placeholders.fullName")}
              {...register("fullName")}
              className="bg-white border-brand-100 focus:border-brand-500"
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs">{errors.fullName.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="companyName">{t("quote.labels.companyName")}</Label>
            <Input
              id="companyName"
              placeholder={t("quote.placeholders.optional")}
              {...register("companyName")}
              className="bg-white border-brand-100 focus:border-brand-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">
              {t("quote.labels.phone")}{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder={t("quote.placeholders.phone")}
              {...register("phone")}
              className="bg-white border-brand-100 focus:border-brand-500"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs">{errors.phone.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">
              {t("quote.labels.email")}{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder={t("quote.placeholders.email")}
              {...register("email")}
              className="bg-white border-brand-100 focus:border-brand-500"
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="serviceAddress">
              {t("quote.labels.serviceAddress")}
            </Label>
            <Input
              id="serviceAddress"
              placeholder={t("quote.placeholders.serviceAddress")}
              {...register("serviceAddress")}
              className="bg-white border-brand-100 focus:border-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">{t("quote.labels.city")}</Label>
              <Input
                id="city"
                placeholder={t("quote.placeholders.city")}
                {...register("city")}
                className="bg-white border-brand-100 focus:border-brand-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="postalCode">{t("quote.labels.postalCode")}</Label>
              <Input
                id="postalCode"
                placeholder={t("quote.placeholders.postalCode")}
                {...register("postalCode")}
                className="bg-white border-brand-100 focus:border-brand-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-100/50" />

      {/* Section 2: Service Details */}
      <div>
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-white text-xs font-bold">
            2
          </span>
          {t("quote.sections.details")}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>
              {t("quote.labels.serviceType")}{" "}
              <span className="text-red-500">*</span>
            </Label>
            <Select
              value={serviceType || null}
              onValueChange={(v) => {
                if (v == null) return
                const val = String(v)
                setValue("serviceType", val, { shouldValidate: true })
              }}
            >
              <SelectTrigger className="w-full bg-white border-brand-100 focus:border-brand-500">
                <span
                  className={cn(
                    "flex flex-1 text-left",
                    !serviceTypeLabel && "text-muted-foreground"
                  )}
                >
                  {serviceTypeLabel || t("quote.selectPlaceholder")}
                </span>
              </SelectTrigger>
              <SelectContent>
                {SERVICE_TYPE_KEYS.map((key) => (
                  <SelectItem key={key} value={key}>
                    {t(`quote.serviceTypeOptions.${key}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.serviceType && (
              <p className="text-red-500 text-xs">
                {errors.serviceType.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label>{t("quote.labels.propertyType")}</Label>
            <Select
              value={propertyType || null}
              onValueChange={(v) => {
                if (v == null) return
                setValue("propertyType", String(v))
              }}
            >
              <SelectTrigger className="w-full bg-white border-brand-100 focus:border-brand-500">
                <span
                  className={cn(
                    "flex flex-1 text-left",
                    !propertyTypeLabel && "text-muted-foreground"
                  )}
                >
                  {propertyTypeLabel || t("quote.selectPlaceholder")}
                </span>
              </SelectTrigger>
              <SelectContent>
                {PROPERTY_TYPE_KEYS.map((key) => (
                  <SelectItem key={key} value={key}>
                    {t(`quote.propertyTypeOptions.${key}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="approxSize">{t("quote.labels.approxSize")}</Label>
            <Input
              id="approxSize"
              placeholder={t("quote.placeholders.approxSize")}
              {...register("approxSize")}
              className="bg-white border-brand-100 focus:border-brand-500"
            />
          </div>
          <div className="space-y-2">
            <Label>{t("quote.labels.frequency")}</Label>
            <Select
              value={frequency || null}
              onValueChange={(v) => {
                if (v == null) return
                setValue("frequency", String(v))
              }}
            >
              <SelectTrigger className="w-full bg-white border-brand-100 focus:border-brand-500">
                <span
                  className={cn(
                    "flex flex-1 text-left",
                    !frequencyLabel && "text-muted-foreground"
                  )}
                >
                  {frequencyLabel || t("quote.selectPlaceholder")}
                </span>
              </SelectTrigger>
              <SelectContent>
                {FREQUENCY_KEYS.map((key) => (
                  <SelectItem key={key} value={key}>
                    {t(`quote.frequencyOptions.${key}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>{t("quote.labels.preferredStartDate")}</Label>
            <Popover open={datePickerOpen} onOpenChange={setDatePickerOpen}>
              <PopoverTrigger
                render={
                  <button
                    type="button"
                    className={cn(
                      "flex h-9 w-full items-center justify-between rounded-lg border bg-white border-brand-100 px-3 py-2 text-sm transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20",
                      !startDate && "text-muted-foreground"
                    )}
                  />
                }
              >
                <span>
                  {startDate
                    ? format(startDate, "PPP", { locale: dateLocale })
                    : t("quote.pickDate")}
                </span>
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              </PopoverTrigger>
              <PopoverContent align="start" className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={startDate}
                  locale={dateLocale}
                  onSelect={(date) => {
                    setStartDate(date)
                    setValue(
                      "preferredStartDate",
                      date ? format(date, "yyyy-MM-dd") : ""
                    )
                    setDatePickerOpen(false)
                  }}
                  disabled={(date) =>
                    date < new Date(new Date().setHours(0, 0, 0, 0))
                  }
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferredTimeWindow">
              {t("quote.labels.preferredTimeWindow")}
            </Label>
            <Input
              id="preferredTimeWindow"
              placeholder={t("quote.placeholders.timeWindow")}
              {...register("preferredTimeWindow")}
              className="bg-white border-brand-100 focus:border-brand-500"
            />
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <Label htmlFor="message">{t("quote.labels.message")}</Label>
          <Textarea
            id="message"
            placeholder={t("quote.placeholders.message")}
            rows={4}
            {...register("message")}
            className="bg-white border-brand-100 focus:border-brand-500"
          />
        </div>
      </div>

      {/* Consent & Submit */}
      <div className="space-y-4">
        <div
          className="flex items-start gap-3 [overflow-anchor:none]"
          onPointerDownCapture={onConsentPointerDownCapture}
          onFocusCapture={onConsentFocusInCapture}
        >
          <Checkbox
            id="consent"
            checked={consentValue === true}
            onCheckedChange={(checked) => {
              setValue(
                "consent",
                checked === true ? true : (undefined as never),
                { shouldValidate: true }
              )
              restoreConsentScroll()
              clearConsentScrollLockLater()
            }}
            className="mt-0.5 data-[state=checked]:bg-brand-600 data-[state=checked]:border-brand-600"
          />
          <Label
            htmlFor="consent"
            className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
          >
            {t("quote.consent")}
          </Label>
        </div>
        <div className="min-h-[1.25rem]" aria-live="polite">
          {errors.consent && (
            <p className="text-red-500 text-xs">{errors.consent.message}</p>
          )}
        </div>

        {/* Honeypot: if filled, treat as bot; backend should mirror this check */}
        <input
          ref={honeypotRef}
          type="text"
          name="website"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <Button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto rounded-full bg-brand-600 hover:bg-brand-700 text-white shadow-lg shadow-brand-600/20 px-10 h-12 text-base font-semibold transition-all hover:scale-[1.02]"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              {t("quote.sending")}
            </>
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" />
              {t("quote.submit")}
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
