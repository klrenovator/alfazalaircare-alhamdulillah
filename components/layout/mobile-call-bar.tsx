import { Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { mailtoLink, publishedPhone, siteConfig, telLink, whatsappLink } from "@/lib/site";

/**
 * Sticky action bar for phones — the highest-converting element on mobile
 * for local service businesses. Hidden from tablet/desktop.
 *
 * Once the number is published the bar carries all three channels — call,
 * WhatsApp and email — because a caller who cannot talk right now (driving,
 * at work) still has two ways to reach us without scrolling back up.
 */
export function MobileCallBar({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200/70 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg sm:hidden">
      <div
        className={publishedPhone ? "grid grid-cols-3 gap-2 p-2.5" : "grid grid-cols-2 gap-2 p-2.5"}
      >
        <a
          href={telLink(locale)}
          aria-label={publishedPhone ? `${t.actions.call} ${publishedPhone}` : t.nav.contact}
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-white text-[12.5px] font-semibold text-ink-900 active:bg-muted"
        >
          <Phone aria-hidden className="size-4" />
          {publishedPhone ? t.actions.call : t.nav.contact}
        </a>
        {publishedPhone && (
          <a
            href={whatsappLink(t.whatsapp.hero, locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#1faa53] text-[12.5px] font-semibold text-white active:bg-[#178f46]"
          >
            <WhatsAppIcon className="size-4" />
            {t.actions.whatsapp}
          </a>
        )}
        <a
          href={mailtoLink(t.email.general, t.email.body)}
          aria-label={`${t.actions.email} ${siteConfig.email}`}
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-white text-[12.5px] font-semibold text-ink-900 active:bg-muted"
        >
          <Mail aria-hidden className="size-4 text-brand-700" />
          {t.actions.email}
        </a>
      </div>
      <p className="sr-only">
        {publishedPhone
          ? `${t.actions.call} ${siteConfig.name} ${publishedPhone} — ${t.actions.whatsapp} — ${t.actions.email} ${siteConfig.email}`
          : `${t.nav.contact} — ${siteConfig.name}`}
      </p>
    </div>
  );
}
