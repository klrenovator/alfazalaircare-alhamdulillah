"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Send, ShieldCheck, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import type { QuoteApiResponse, QuoteInput } from "@/lib/quote-schema";
import { propertyTypeOptions, serviceOptions } from "@/lib/quote-schema";
import { siteConfig, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

interface QuoteFormProps {
  /** Pre-selects a service, e.g. when arriving from a service page. */
  defaultService?: string;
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

export function QuoteForm({ defaultService, className, compact }: QuoteFormProps) {
  const [values, setValues] = React.useState<QuoteInput>({
    ...initialValues,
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
  // Read after hydration so the contact page can stay fully static (no
  // useSearchParams Suspense boundary) and still deep-link correctly.
  React.useEffect(() => {
    if (preselected.current) return;
    preselected.current = true;

    const fromQuery = new URLSearchParams(window.location.search).get("service");
    const match = serviceOptions.find((option) => option.value === fromQuery);
    if (match) {
      // One-off sync from an external system (the URL) on mount.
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
    setStatus("submitting");
    setErrors({});
    setServerMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as QuoteApiResponse;

      if (!response.ok || !data.ok) {
        setErrors(data.fieldErrors ?? {});
        setServerMessage(data.message || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      // Capture the details *before* the form is cleared, so the optional
      // WhatsApp hand-off can pre-fill them without them lingering in state.
      setSubmitted(
        data.reference ? { values: { ...values }, reference: data.reference } : null,
      );
      setServerMessage(data.message);
      setStatus("success");
      setValues(initialValues);
    } catch {
      setServerMessage(
        "We could not reach the server. Please WhatsApp us instead — we'll pick it up right away.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex flex-col items-start gap-4 rounded-2xl border border-teal-500/25 bg-teal-500/[0.06] p-6 sm:p-8",
          className,
        )}
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-teal-500/15 text-teal-700">
          <CheckCircle2 aria-hidden className="size-6" />
        </span>
        <div>
          <h3 className="font-display text-xl font-bold text-ink-950">
            Request received — thank you!
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{serverMessage}</p>
        </div>
        {submitted ? (
          <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
            <a
              href={whatsappLink(referenceMessage(submitted.values, submitted.reference))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              Continue on WhatsApp (faster)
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
          Submit another request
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
        <Field label="Your name" htmlFor="quote-name" error={errors.name} required>
          <Input
            id="quote-name"
            name="name"
            autoComplete="name"
            placeholder="e.g. Aiman Rahman"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field label="Phone / WhatsApp" htmlFor="quote-phone" error={errors.phone} required>
          <Input
            id="quote-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="012-345 6789"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field label="E-mail (optional)" htmlFor="quote-email" error={errors.email}>
          <Input
            id="quote-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email ?? ""}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            disabled={disabled}
          />
        </Field>

        <Field label="Area / postcode" htmlFor="quote-area" error={errors.area} required>
          <Input
            id="quote-area"
            name="area"
            autoComplete="address-level2"
            placeholder="e.g. Puchong, 47100"
            value={values.area}
            onChange={(event) => update("area", event.target.value)}
            aria-invalid={Boolean(errors.area)}
            aria-describedby={errors.area ? "quote-area-error" : undefined}
            disabled={disabled}
            required
          />
        </Field>

        <Field label="What do you need?" htmlFor="quote-service" error={errors.service} required>
          <Select
            id="quote-service"
            name="service"
            value={values.service}
            onChange={(event) =>
              update("service", event.target.value as QuoteInput["service"])
            }
            aria-invalid={Boolean(errors.service)}
            disabled={disabled}
          >
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Property type" htmlFor="quote-property" error={errors.propertyType} required>
          <Select
            id="quote-property"
            name="propertyType"
            value={values.propertyType}
            onChange={(event) =>
              update("propertyType", event.target.value as QuoteInput["propertyType"])
            }
            aria-invalid={Boolean(errors.propertyType)}
            disabled={disabled}
          >
            {propertyTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      {!compact ? (
        <Field
          label="Tell us more (optional)"
          htmlFor="quote-message"
          error={errors.message}
          hint="Number of units, brand, symptoms — anything that helps us quote accurately."
        >
          <Textarea
            id="quote-message"
            name="message"
            placeholder="e.g. Two 1.5HP Daikin units, bedroom not cold, water dripping from the indoor unit."
            value={values.message ?? ""}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            disabled={disabled}
          />
        </Field>
      ) : null}

      {/* Honeypot — visually hidden, tab-index skipped */}
      <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website ?? ""}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-ink-600">
        <input
          type="checkbox"
          name="consent"
          checked={values.consent}
          onChange={(event) => update("consent", event.target.checked)}
          className="mt-0.5 size-4 shrink-0 rounded border-input accent-brand-600"
          aria-invalid={Boolean(errors.consent)}
          disabled={disabled}
          required
        />
        <span>
          I agree to be contacted by {siteConfig.name} about this enquiry. We never
          share your details.{" "}
          {errors.consent ? (
            <span className="block text-xs font-semibold text-destructive">
              {errors.consent}
            </span>
          ) : null}
        </span>
      </label>

      {status === "error" && serverMessage ? (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/[0.06] px-4 py-3 text-sm text-red-800"
        >
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          <p>{serverMessage}</p>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          variant="brand"
          disabled={disabled}
          className="w-full sm:w-auto"
        >
          {disabled ? (
            <>
              <Loader2 aria-hidden className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send aria-hidden />
              Get my free quotation
            </>
          )}
        </Button>
        <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
          <a
            href={whatsappLink(
              "Hi Al Fazal Air Care, I'd like a free quotation. My area is:",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="size-4 text-[#1faa53]" />
            WhatsApp instead
          </a>
        </Button>
      </div>

      <p
        id="quote-form-privacy"
        className="flex items-start gap-2 text-xs leading-relaxed text-ink-500"
      >
        <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-teal-600" />
        Your details are used only to prepare your quotation. No spam, no sharing, ever.
      </p>
    </form>
  );
}

function referenceMessage(values: QuoteInput, reference: string) {
  const lines = [
    `Hi Al Fazal Air Care, I submitted a quotation request on your website.`,
    `Ref: ${reference}`,
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Area: ${values.area}`,
    `Service: ${serviceOptions.find((o) => o.value === values.service)?.label ?? values.service}`,
    values.message ? `Details: ${values.message}` : "",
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
