"use client";

import * as React from "react";
import { MessageCircle, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { publishedPhone, whatsappLink } from "@/lib/site";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp button with a dismissible "tooltip" nudge.
 * Appears after the visitor scrolls, hides itself on the contact page via
 * `hideOn` (handled in the layout) and stays out of the way on small screens.
 */
export function FloatingWhatsApp({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const [visible, setVisible] = React.useState(false);
  const [nudgeOpen, setNudgeOpen] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      if (!dismissed) setNudgeOpen(true);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [visible, dismissed]);

  // No confirmed number yet, so there is no chat to open. Rendering a bubble
  // that leads to the enquiry form would just be a slower form link.
  if (!publishedPhone) return null;

  const dismiss = () => {
    setNudgeOpen(false);
    setDismissed(true);
  };

  return (
    <div
      className={cn(
        "fixed bottom-5 right-4 z-50 hidden items-end gap-2.5 transition-all duration-300 sm:bottom-6 sm:right-6 sm:flex",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      {nudgeOpen ? (
        <div className="relative mb-2 hidden max-w-[15.5rem] rounded-2xl rounded-br-sm bg-white p-4 pr-8 text-left shadow-lift ring-1 ring-border sm:block">
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-2 top-2 rounded-md p-1 text-ink-400 transition hover:bg-muted hover:text-ink-700"
            aria-label={t.whatsapp.dismiss}
          >
            <X aria-hidden className="size-3.5" />
          </button>
          <p className="font-display text-sm font-bold text-ink-900">
            {t.whatsapp.callNudgeTitle}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-500">
            {t.whatsapp.callNudgeBody}
          </p>
        </div>
      ) : null}

      <a
        href={whatsappLink(t.whatsapp.floating, locale)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={dismiss}
        aria-label={t.whatsapp.chatAria}
        className="group relative inline-flex size-14 items-center justify-center rounded-full bg-[#1faa53] text-white shadow-[0_12px_30px_-8px_rgba(18,140,67,0.7)] ring-1 ring-black/5 transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-[#1faa53]/40 [animation-duration:2.4s] motion-reduce:hidden"
        />
        <WhatsAppIcon className="relative size-7" />
        <span className="sr-only">
          <MessageCircle />
        </span>
      </a>
    </div>
  );
}
