import * as React from "react";
import Link from "next/link";
import { ArrowRight, Info, Mail, RotateCcw, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { Locale } from "@/lib/i18n/config";
import { toolUi } from "@/lib/tools/i18n";
import { cn } from "@/lib/utils";
import { mailtoLink, whatsappLink } from "@/lib/site";
import { dictionaries } from "@/lib/i18n/dictionary";
import { href } from "@/lib/i18n/routes";

/** The white card that holds a calculator's inputs and results. */
export function ToolCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border bg-white p-5 shadow-soft sm:p-7",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Label + control + hint/error, with the htmlFor wiring done once. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id} className="text-[13px] font-semibold text-ink-800">
        {label}
      </Label>
      {children}
      {error ? (
        <p role="alert" className="text-[12px] font-medium text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[12px] leading-relaxed text-ink-500">{hint}</p>
      ) : null}
    </div>
  );
}

export interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  hint?: string;
  error?: string;
}

/** Numeric input with an inline unit suffix. */
export function NumberField({
  id,
  label,
  value,
  onChange,
  min = 0,
  max = 1000,
  step = 1,
  suffix,
  hint,
  error,
}: NumberFieldProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <div className="relative">
        <Input
          id={id}
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          aria-invalid={Boolean(error)}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange(Number.isFinite(next) ? next : 0);
          }}
          className={suffix ? "pr-14" : undefined}
        />
        {suffix ? (
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-ink-400">
            {suffix}
          </span>
        ) : null}
      </div>
    </Field>
  );
}

export interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  hint?: string;
}

export function SelectField({ id, label, value, onChange, options, hint }: SelectFieldProps) {
  return (
    <Field id={id} label={label} hint={hint}>
      <Select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </Field>
  );
}

/** Small labelled stat used inside result panels. */
export function Stat({
  label,
  value,
  sub,
}: {
  label: string;
  value: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-white px-4 py-3">
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink-500">{label}</p>
      <p className="mt-1 font-display text-[1.15rem] font-extrabold leading-tight text-ink-950">
        {value}
      </p>
      {sub ? <p className="mt-0.5 text-[12px] leading-relaxed text-ink-500">{sub}</p> : null}
    </div>
  );
}

/** The headline answer of any calculator. */
export function ResultHero({
  eyebrow,
  value,
  unit,
  sub,
  children,
}: {
  eyebrow: string;
  value: React.ReactNode;
  unit?: string;
  sub?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-cyan-50 p-5">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">{eyebrow}</p>
      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
        <span className="font-display text-[2.1rem] font-extrabold leading-none tracking-tight text-ink-950 sm:text-[2.5rem]">
          {value}
        </span>
        {unit ? (
          <span className="text-[13px] font-semibold text-ink-500">{unit}</span>
        ) : null}
      </div>
      {sub ? <p className="mt-2 text-[13px] leading-relaxed text-ink-600">{sub}</p> : null}
      {children}
    </div>
  );
}

/** Two-column breakdown of the inputs that produced the number. */
export function Breakdown({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="mt-4 divide-y divide-border rounded-2xl border border-border bg-white">
      {rows.map((row) => (
        <div key={row.label} className="flex items-baseline justify-between gap-4 px-4 py-2.5">
          <dt className="text-[12.5px] text-ink-600">{row.label}</dt>
          <dd className="text-[12.5px] font-semibold tabular-nums text-ink-900">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Reset + WhatsApp + quote CTA, identical on every tool. */
export function ToolActions({
  locale,
  onReset,
  message,
  quoteHref,
}: {
  locale: Locale;
  onReset: () => void;
  /** Pre-filled WhatsApp body with the visitor's own inputs and results. */
  message: string;
  /** Defaults to the contact page in the reader's own language. */
  quoteHref?: string;
}) {
  const t = toolUi[locale];

  return (
    <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
      <Button asChild variant="whatsapp" size="lg" className="w-full sm:w-auto">
        <a
          href={whatsappLink(message, locale)}
          {...(whatsappLink(message, locale).startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          <WhatsAppIcon className="size-4" />
          {t.sendResults}
        </a>
      </Button>
      <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
        <Link href={quoteHref ?? href(locale, "contact")}>
          <ArrowRight aria-hidden />
          {t.requestQuote}
        </Link>
      </Button>
      <Button asChild variant="ghost" size="lg" className="w-full sm:w-auto">
        <a href={mailtoLink(dictionaries[locale].email.tools, message)}>
          <Mail aria-hidden />
          {t.emailResults}
        </a>
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="lg"
        onClick={onReset}
        className="w-full text-ink-600 sm:w-auto"
      >
        <RotateCcw aria-hidden />
        {t.reset}
      </Button>
    </div>
  );
}

/** The "estimate, not a quotation" note that must appear with every figure. */
export function EstimateNote({ locale }: { locale: Locale }) {
  const t = toolUi[locale];
  return (
    <div className="mt-4 flex items-start gap-2 rounded-xl border border-brand-200 bg-brand-50/70 px-3.5 py-2.5">
      <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
      <p className="text-[12.5px] leading-relaxed text-ink-700">
        <strong className="font-semibold">{t.estimateOnly}</strong> {t.estimateOnlyBody}
      </p>
    </div>
  );
}

/** Trust strip under the result card. */
export function ToolTrust({ locale }: { locale: Locale }) {
  const points =
    locale === "en"
      ? ["Published prices only", "Written quote before work", "One-month workmanship warranty"]
      : locale === "ms"
        ? ["Harga diterbitkan sahaja", "Sebut harga bertulis sebelum kerja", "Waranti kerja satu bulan"]
        : ["只用已公开价格", "动工前书面报价", "一个月工艺保修"];
  return (
    <ul className="mt-6 grid gap-2 sm:grid-cols-3">
      {points.map((point) => (
        <li
          key={point}
          className="flex items-start gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2 text-[12px] font-medium text-ink-700"
        >
          <ShieldCheck aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
          {point}
        </li>
      ))}
    </ul>
  );
}
