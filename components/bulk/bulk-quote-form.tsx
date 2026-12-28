"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Mail, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import {
  bulkAcTypes,
  bulkFrequencies,
  bulkPropertyTypes,
  bulkServiceTypes,
  bulkUnitBands,
  type BulkQuoteApiResponse,
} from "@/lib/bulk-quote-options";
import { bulkFormCopy } from "@/lib/content/bulk-servicing";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { mailtoLink, publishedPhone, whatsappLink } from "@/lib/site";
import { track, type EventName } from "@/lib/analytics";
import { readStoredConsent } from "@/lib/consent";

/**
 * Bulk quotation form.
 *
 * Same visual language and validation behaviour as the single-unit quote form,
 * but the fields a 40-unit job actually needs: who is responsible, which
 * building, how many units, which type, phasing and a preferred window.
 */

interface FormValues {
  name: string;
  company: string;
  phone: string;
  whatsapp: string;
  email: string;
  location: string;
  propertyType: string;
  units: string;
  serviceType: string;
  acType: string;
  hp: string;
  date: string;
  frequency: string;
  details: string;
  consent: boolean;
  website: string;
}

const initialValues: FormValues = {
  name: "",
  company: "",
  phone: "",
  whatsapp: "",
  email: "",
  location: "",
  propertyType: "",
  units: "20-49",
  serviceType: "normal",
  acType: "wall",
  hp: "",
  date: "",
  frequency: "one-time",
  details: "",
  consent: false,
  website: "",
};

function trackEvent(name: EventName, data: Record<string, string | number>) {
  try {
    if (readStoredConsent() === "denied") return;
    track(name, data);
  } catch {
    // Analytics is optional.
  }
}

export function BulkQuoteForm({
  locale,
  defaultAcType = "wall",
}: {
  locale: Locale;
  /** Preselects the equipment type when the form sits on a system-specific page. */
  defaultAcType?: "wall" | "cassette";
}) {
  const c = bulkFormCopy[locale];
  const d = dictionaries[locale];
  const blank: FormValues = { ...initialValues, acType: defaultAcType };
  const [values, setValues] = React.useState<FormValues>(blank);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = React.useState("");
  const [submitted, setSubmitted] = React.useState<{ values: FormValues; reference: string } | null>(
    null,
  );

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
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
    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/bulk-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          whatsapp: values.whatsapp.trim(),
          email: values.email.trim(),
          hp: values.hp.trim(),
          details: values.details.trim(),
        }),
      });

      const payload = (await response.json()) as BulkQuoteApiResponse;

      if (!response.ok || !payload.ok) {
        setErrors(payload.fieldErrors ?? {});
        setServerMessage(payload.message || c.errorBody);
        setStatus("error");
        return;
      }

      trackEvent("bulk_quote_submitted", {
        units: values.units,
        service: values.serviceType,
        property: values.propertyType,
      });
      setSubmitted({ values, reference: payload.reference ?? "" });
      setStatus("success");
      setValues(blank);
    } catch {
      setServerMessage(c.errorBody);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-start gap-4 rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.06] p-6 sm:p-8"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-800">
          <CheckCircle2 aria-hidden className="size-6" />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-ink-950">{c.successTitle}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{c.successBody}</p>
          {submitted?.reference ? (
            <p className="mt-2 font-display text-sm font-bold text-ink-950">
              {locale === "en" ? "Reference" : locale === "ms" ? "Rujukan" : "编号"}:{" "}
              {submitted.reference}
            </p>
          ) : null}
        </div>
        {submitted && publishedPhone ? (
          <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
            <a
              href={whatsappLink(whatsappMessage(submitted.values, submitted.reference, locale), locale)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              {c.whatsappFallback}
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
          {c.successAgain}
        </button>
      </div>
    );
  }

  const disabled = status === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5" aria-describedby="bulk-form-privacy">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={c.name} htmlFor="bulk-name" error={errors.name} required>
          <Input
            id="bulk-name"
            name="name"
            autoComplete="name"
            placeholder={c.namePlaceholder}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "bulk-name-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field label={c.company} htmlFor="bulk-company" error={errors.company} required>
          <Input
            id="bulk-company"
            name="company"
            autoComplete="organization"
            placeholder={c.companyPlaceholder}
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "bulk-company-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field label={c.phone} htmlFor="bulk-phone" error={errors.phone} required>
          <Input
            id="bulk-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={c.phonePlaceholder}
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "bulk-phone-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field
          label={c.whatsapp}
          htmlFor="bulk-whatsapp"
          error={errors.whatsapp}
          hint={c.optional}
        >
          <Input
            id="bulk-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            placeholder={c.whatsappPlaceholder}
            value={values.whatsapp}
            onChange={(event) => update("whatsapp", event.target.value)}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? "bulk-whatsapp-error" : undefined}
            disabled={disabled}
          />
        </Field>

        <Field label={c.email} htmlFor="bulk-email" error={errors.email} hint={c.optional}>
          <Input
            id="bulk-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={c.emailPlaceholder}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "bulk-email-error" : undefined}
            disabled={disabled}
          />
        </Field>

        <Field label={c.location} htmlFor="bulk-location" error={errors.location} required>
          <Input
            id="bulk-location"
            name="location"
            autoComplete="address-level2"
            placeholder={c.locationPlaceholder}
            value={values.location}
            onChange={(event) => update("location", event.target.value)}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "bulk-location-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field
          label={c.propertyType}
          htmlFor="bulk-property"
          error={errors.propertyType}
          required
        >
          <Select
            id="bulk-property"
            name="propertyType"
            value={values.propertyType}
            onChange={(event) => update("propertyType", event.target.value)}
            aria-invalid={Boolean(errors.propertyType)}
            aria-describedby={errors.propertyType ? "bulk-property-error" : undefined}
            disabled={disabled}
            required
          >
            <option value="" disabled>
              {c.propertyTypePlaceholder}
            </option>
            {bulkPropertyTypes.map((key) => (
              <option key={key} value={key}>
                {c.propertyTypes[key]}
              </option>
            ))}
          </Select>
        </Field>

        <Field label={c.units} htmlFor="bulk-units-range" error={errors.units} required>
          <Select
            id="bulk-units-range"
            name="units"
            value={values.units}
            onChange={(event) => update("units", event.target.value)}
            aria-invalid={Boolean(errors.units)}
            aria-describedby={errors.units ? "bulk-units-range-error" : undefined}
            disabled={disabled}
            required
          >
            {bulkUnitBands.map((band) => (
              <option key={band} value={band}>
                {c.unitBands[band]}
              </option>
            ))}
          </Select>
        </Field>

        <Field label={c.service} htmlFor="bulk-service" error={errors.serviceType} required>
          <Select
            id="bulk-service"
            name="serviceType"
            value={values.serviceType}
            onChange={(event) => update("serviceType", event.target.value)}
            aria-invalid={Boolean(errors.serviceType)}
            aria-describedby={errors.serviceType ? "bulk-service-error" : undefined}
            disabled={disabled}
            required
          >
            {bulkServiceTypes.map((key) => (
              <option key={key} value={key}>
                {c.serviceTypes[key]}
              </option>
            ))}
          </Select>
        </Field>

        <Field label={c.acType} htmlFor="bulk-actype" error={errors.acType} required>
          <Select
            id="bulk-actype"
            name="acType"
            value={values.acType}
            onChange={(event) => update("acType", event.target.value)}
            aria-invalid={Boolean(errors.acType)}
            aria-describedby={errors.acType ? "bulk-actype-error" : undefined}
            disabled={disabled}
            required
          >
            {bulkAcTypes.map((key) => (
              <option key={key} value={key}>
                {c.acTypes[key]}
              </option>
            ))}
          </Select>
        </Field>

        <Field label={c.hp} htmlFor="bulk-hp" error={errors.hp} hint={c.optional}>
          <Input
            id="bulk-hp"
            name="hp"
            placeholder={c.hpPlaceholder}
            value={values.hp}
            onChange={(event) => update("hp", event.target.value)}
            disabled={disabled}
          />
        </Field>

        <Field label={c.date} htmlFor="bulk-date" error={errors.date} hint={c.dateHint}>
          <Input
            id="bulk-date"
            name="date"
            type="date"
            value={values.date}
            onChange={(event) => update("date", event.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "bulk-date-error" : undefined}
            disabled={disabled}
          />
        </Field>

        <Field label={c.frequency} htmlFor="bulk-frequency" error={errors.frequency} required>
          <Select
            id="bulk-frequency"
            name="frequency"
            value={values.frequency}
            onChange={(event) => update("frequency", event.target.value)}
            aria-invalid={Boolean(errors.frequency)}
            aria-describedby={errors.frequency ? "bulk-frequency-error" : undefined}
            disabled={disabled}
            required
          >
            {bulkFrequencies.map((key) => (
              <option key={key} value={key}>
                {key === "one-time" ? c.frequencyOne : c.frequencyRecurring}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label={c.details} htmlFor="bulk-details" error={errors.details} hint={c.optional}>
        <Textarea
          id="bulk-details"
          name="details"
          rows={4}
          placeholder={c.detailsPlaceholder}
          value={values.details}
          onChange={(event) => update("details", event.target.value)}
          disabled={disabled}
        />
      </Field>

      {/* Honeypot: hidden from people, irresistible to naive bots. Same
          approach as the single-unit quote form — display:none, not an
          off-screen element that a screen reader could still reach. */}
      <div aria-hidden className="hidden">
        <label htmlFor="bulk-website">Website</label>
        <input
          id="bulk-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="bulk-consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => update("consent", event.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "bulk-consent-error" : undefined}
          disabled={disabled}
          className="mt-0.5 size-4 shrink-0 rounded border-ink-300 text-brand-600 focus-visible:ring-2 focus-visible:ring-ring"
        />
        <div>
          <label htmlFor="bulk-consent" className="text-[12.5px] leading-relaxed text-ink-600">
            {c.consent}
          </label>
          {errors.consent ? (
            <p
              id="bulk-consent-error"
              role="alert"
              className="mt-1 text-[11.5px] font-medium text-destructive"
            >
              {errors.consent}
            </p>
          ) : null}
        </div>
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="rounded-xl border border-destructive/25 bg-destructive/[0.06] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-destructive"
        >
          {serverMessage || c.errorBody}
        </p>
      ) : null}

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Button type="submit" variant="brand" size="lg" disabled={disabled} className="w-full sm:w-auto">
          {disabled ? (
            <>
              <Loader2 aria-hidden className="animate-spin" />
              {c.submitting}
            </>
          ) : (
            <>
              <Send aria-hidden />
              {c.submit}
            </>
          )}
        </Button>
        <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
          <a
            href={whatsappLink(whatsappMessage(values, "", locale), locale)}
            {...(publishedPhone ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center gap-2"
          >
            <WhatsAppIcon className="size-4 text-[#1faa53]" />
            {c.whatsappFallback}
          </a>
        </Button>
        <Button asChild variant="ghost" size="lg" className="w-full sm:w-auto">
          <a href={mailtoLink(d.email.bulk, whatsappMessage(values, "", locale))}>
            <Mail aria-hidden />
            {c.emailFallback}
          </a>
        </Button>
      </div>

      <p id="bulk-form-privacy" className="flex items-start gap-2 text-xs leading-relaxed text-ink-500">
        <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
        {c.privacy}
      </p>
    </form>
  );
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
      {hint && !error ? <p className="text-[11.5px] leading-snug text-ink-400">{hint}</p> : null}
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

function whatsappMessage(values: FormValues, reference: string, locale: Locale): string {
  const band = bulkFormCopy[locale].unitBands[values.units] ?? values.units;
  const service = bulkFormCopy[locale].serviceTypes[values.serviceType] ?? values.serviceType;

  const greeting =
    locale === "en"
      ? "Hi ALFAZAL AIR CARE, I would like a bulk aircond servicing quotation."
      : locale === "ms"
        ? "Hai ALFAZAL AIR CARE, saya ingin sebut harga servis aircond pukal."
        : "您好 ALFAZAL AIR CARE，我想索取批量空调保养报价。";

  const lines = [
    greeting,
    reference ? `${locale === "en" ? "Ref" : locale === "ms" ? "Ruj" : "编号"}: ${reference}` : "",
    values.company
      ? `${locale === "en" ? "Company" : locale === "ms" ? "Syarikat" : "公司"}: ${values.company}`
      : "",
    values.name ? `${locale === "en" ? "Name" : locale === "ms" ? "Nama" : "姓名"}: ${values.name}` : "",
    values.phone
      ? `${locale === "en" ? "Phone" : locale === "ms" ? "Telefon" : "电话"}: ${values.phone}`
      : "",
    values.location
      ? `${locale === "en" ? "Location" : locale === "ms" ? "Lokasi" : "地点"}: ${values.location}`
      : "",
    `${locale === "en" ? "Units" : locale === "ms" ? "Unit" : "台数"}: ${band}`,
    `${locale === "en" ? "Service" : locale === "ms" ? "Perkhidmatan" : "服务"}: ${service}`,
    values.hp ? `${locale === "en" ? "HP" : locale === "ms" ? "HP" : "匹数"}: ${values.hp}` : "",
    values.details
      ? `${locale === "en" ? "Details" : locale === "ms" ? "Butiran" : "详情"}: ${values.details}`
      : "",
  ].filter(Boolean);

  return lines.join("\n");
}
