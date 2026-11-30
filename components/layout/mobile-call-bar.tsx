import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

/**
 * Sticky action bar for phones — the highest-converting element on mobile
 * for local service businesses. Hidden from tablet/desktop.
 */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200/70 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg sm:hidden">
      <div className="grid grid-cols-2 gap-2 p-2.5">
        <a
          href={telLink}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-white text-sm font-semibold text-ink-900 active:bg-muted"
        >
          <Phone aria-hidden className="size-4" />
          Call now
        </a>
        <a
          href={whatsappLink(waMessages.hero)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1faa53] text-sm font-semibold text-white active:bg-[#178f46]"
        >
          <WhatsAppIcon className="size-4" />
          WhatsApp
        </a>
      </div>
      <p className="sr-only">Call {siteConfig.name} at {siteConfig.phoneDisplay}.</p>
      <Link href="/contact#quote" className="sr-only">
        Request a quotation
      </Link>
    </div>
  );
}
