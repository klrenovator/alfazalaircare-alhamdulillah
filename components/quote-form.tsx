"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Mail, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import type { QuoteInput } from "@/lib/quote-schema";
import {
  propertyTypeOptions,
  serviceOptions,
  type QuoteApiResponse,
} from "@/lib/quote-options";
import {
  serviceOptionLabels,
  propertyTypeLabels,
} from "@/lib/i18n/form-options";
import { dictionaries } from "@/lib/i18n/dictionary";
import { track } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n/config";
import { mailtoLink, publishedPhone, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

interface QuoteFormProps {
  locale: Locale;
  /** Pre-selects a service value, e.g. when arriving from a service page. */
  defaultService?: string;
  /** Pre-selects the property type, so a clinic page does not open on "residential". */
  defaultPropertyType?: QuoteInput["propertyType"];
  className?: string;
  compact?: boolean;
}

const initialValues: QuoteInput = {
  name: "",
  phone: "",
  email: "",
  service: "chemical-wash",
  propertyType: "residential",
  area: "",
  message: "",
  consent: false,
  website: "",
};

export function QuoteForm({
  locale,
  defaultService,
  defaultPropertyType,
  className,
}: QuoteFormProps) {
  const t = dictionaries[locale];

  const [values, setValues] = React.useState<QuoteInput>({
    ...initialValues,
    propertyType: defaultPropertyType ?? initialValues.propertyType,
    service:
      (serviceOptions.find((option) => option.value === defaultService)?.value ??
        initialValues.service) as QuoteInput["service"],
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const preselected = React.useRef(false);
  const [serverMessage, setServerMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState<{
    values: QuoteInput;
    reference: string;
  } | null>(null);

  // Deep-link support: /contact?service=repair pre-selects the dropdown.
  React.useEffect(() => {
    if (preselected.current) return;
    preselected.current = true;

    const fromQuery = new URLSearchParams(window.location.search).get("service");
    const match = serviceOptions.find((option) => option.value === fromQuery);
    if (match) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues((prev) => ({ ...prev, service: match.value }));
    }
  }, []);

  const update = <K extends keyof QuoteInput>(key: K, value: QuoteInput[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key as string]) return prev;
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    track("quote_submitted", { form: "quote", step: "attempt", service: values.service });
    setStatus("submitting");
    setErrors({});
    setServerMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      const data = (await response.json()) as QuoteApiResponse;

      if (!response.ok || !data.ok) {
        setErrors(data.fieldErrors ?? {});
        setServerMessage(data.message || t.form.errorBody);
        track("quote_failed", { form: "quote", kind: "validation" });
        setStatus("error");
        return;
      }

      setSubmitted(
        data.reference ? { values: { ...values }, reference: data.reference } : null,
      );
      // Counted after the server accepted it. Only non-identifying fields:
      // the form's own values never reach the analytics layer.
      track("quote_submitted", { form: "quote", step: "accepted", service: values.service });
      setServerMessage(data.message);
      setStatus("success");
      setValues(initialValues);
    } catch {
      setServerMessage(t.form.errorBody);
      track("quote_failed", { form: "quote", kind: "network" });
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex flex-col items-start gap-4 rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.06] p-6 sm:p-8",
          className,
        )}
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-800">
          <CheckCircle2 aria-hidden className="size-6" />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-ink-950">
            {t.form.successTitle}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{t.form.successBody}</p>
        </div>
        {submitted && publishedPhone ? (
          <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
            <a
              href={whatsappLink(referenceMessage(submitted.values, submitted.reference, locale), locale)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              {t.form.whatsappFallback}
            </a>
          </Button>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setStatus("idle");
          }}
          className="text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
        >
          {locale === "en"
            ? "Submit another request"
            : locale === "ms"
              ? "Hantar permintaan lain"
              : "再提交一次"}
        </button>
      </div>
    );
  }

  const disabled = status === "submitting";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("flex flex-col gap-4", className)}
      aria-describedby="quote-form-privacy"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.form.name} htmlFor="quote-name" error={errors.name} required>
          <Input
            id="quote-name"
            name="name"
            autoComplete="name"
            placeholder={t.form.namePlaceholder}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field label={t.form.phone} htmlFor="quote-phone" error={errors.phone} required>
          <Input
            id="quote-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t.form.phonePlaceholder}
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field label={t.form.email} htmlFor="quote-email" error={errors.email}>
          <Input
            id="quote-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t.form.emailPlaceholder}
            value={values.email ?? ""}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            disabled={disabled}
          />
        </Field>

        <Field label={t.form.area} htmlFor="quote-area" error={errors.area} required>
          <Input
            id="quote-area"
            name="area"
            autoComplete="address-level2"
            placeholder={t.form.areaPlaceholder}
            value={values.area}
            onChange={(event) => update("area", event.target.value)}
            aria-invalid={Boolean(errors.area)}
            aria-describedby={errors.area ? "quote-area-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field label={t.form.service} htmlFor="quote-service" error={errors.service} required>
          <Select
            id="quote-service"
            name="service"
            value={values.service}
            onChange={(event) =>
              update("service", event.target.value as QuoteInput["service"])
            }
            disabled={disabled}
            aria-invalid={Boolean(errors.service)}
          >
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {serviceOptionLabels[option.value]?.[locale] ?? option.value}
              </option>
            ))}
          </Select>
        </Field>

        <Field label={t.form.propertyType} htmlFor="quote-property" error={errors.propertyType}>
          <Select
            id="quote-property"
            name="propertyType"
            value={values.propertyType}
            onChange={(event) =>
              update("propertyType", event.target.value as QuoteInput["propertyType"])
            }
            disabled={disabled}
          >
            {propertyTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {propertyTypeLabels[option.value]?.[locale] ?? option.value}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label={t.form.message} htmlFor="quote-message" error={errors.message}>
        <Textarea
          id="quote-message"
          name="message"
          rows={3}
          placeholder={t.form.messagePlaceholder}
          value={values.message ?? ""}
          onChange={(event) => update("message", event.target.value)}
          disabled={disabled}
        />
      </Field>

      {/* Honeypot — hidden from humans, catches naive bots */}
      <div aria-hidden className="hidden">
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website ?? ""}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="quote-consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => update("consent", event.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "quote-consent-error" : undefined}
          disabled={disabled}
          className="mt-0.5 size-4 shrink-0 rounded border-ink-300 text-brand-600 focus-visible:ring-2 focus-visible:ring-ring"
        />
        <div>
          <label htmlFor="quote-consent" className="text-[12.5px] leading-relaxed text-ink-600">
            {t.form.consent}
          </label>
          {errors.consent ? (
            <p id="quote-consent-error" role="alert" className="mt-1 text-[11.5px] font-medium text-destructive">
              {errors.consent}
            </p>
          ) : null}
        </div>
      </div>

      {status === "error" ? (
        <p role="alert" className="rounded-xl border border-destructive/25 bg-destructive/[0.06] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-destructive">
          {serverMessage || t.form.errorBody}
        </p>
      ) : null}

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Button type="submit" variant="brand" size="lg" disabled={disabled} className="w-full sm:w-auto">
          {disabled ? (
            <>
              <Loader2 aria-hidden className="animate-spin" />
              {t.form.submitting}
            </>
          ) : (
            <>
              <Send aria-hidden />
              {t.form.submit}
            </>
          )}
        </Button>
        {publishedPhone ? (
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <a
              href={whatsappLink(t.whatsapp.general, locale)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4 text-[#1faa53]" />
              {t.form.whatsappFallback}
            </a>
          </Button>
        ) : null}
        <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto">
          <a href={mailtoLink(t.email.quote, t.email.body)}>
            <Mail aria-hidden />
            {t.form.emailFallback}
          </a>
        </Button>
      </div>

      <p
        id="quote-form-privacy"
        className="flex items-start gap-2 text-xs leading-relaxed text-ink-500"
      >
        <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
        {locale === "en"
          ? "Your details are used only to prepare your quotation. No spam, no sharing, ever. PDPA 2010 compliant."
          : locale === "ms"
            ? "Butiran anda hanya digunakan untuk menyediakan sebut harga. Tiada spam, tiada perkongsian, selamanya. Patuh PDPA 2010."
            : "您的资料仅用于准备报价。绝不发送垃圾讯息，也绝不出售或分享。符合 PDPA 2010。"}
      </p>
    </form>
  );
}

function referenceMessage(values: QuoteInput, reference: string, locale: Locale) {
  const label = serviceOptionLabels[values.service]?.[locale] ?? values.service;
  const greeting =
    locale === "en"
      ? "Hi ALFAZAL AIR CARE, I submitted a quotation request on your website."
      : locale === "ms"
        ? "Hai ALFAZAL AIR CARE, saya telah menghantar permintaan sebut harga di laman web anda."
        : "您好 ALFAZAL AIR CARE，我在您的网站提交了报价请求。";

  const lines = [
    greeting,
    `${locale === "en" ? "Ref" : locale === "ms" ? "Ruj" : "编号"}: ${reference}`,
    `${locale === "en" ? "Name" : locale === "ms" ? "Nama" : "姓名"}: ${values.name}`,
    `${locale === "en" ? "Phone" : locale === "ms" ? "Telefon" : "电话"}: ${values.phone}`,
    `${locale === "en" ? "Area" : locale === "ms" ? "Kawasan" : "地区"}: ${values.area}`,
    `${locale === "en" ? "Service" : locale === "ms" ? "Perkhidmatan" : "服务"}: ${label}`,
    values.message ? `${locale === "en" ? "Details" : locale === "ms" ? "Butiran" : "详情"}: ${values.message}` : "",
  ].filter(Boolean);

  return lines.join("\n");
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={htmlFor}>
        {label}
        {required ? (
          <span aria-hidden className="ml-0.5 text-brand-600">
            *
          </span>
        ) : null}
      </Label>
      {children}
      {hint && !error ? (
        <p className="text-[11.5px] leading-snug text-ink-400">{hint}</p>
      ) : null}
      {error ? (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-[11.5px] font-medium leading-snug text-destructive"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
