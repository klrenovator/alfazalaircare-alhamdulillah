import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-brand-700 py-14 text-white sm:py-16">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="absolute -right-24 -top-24 size-[24rem] rounded-full bg-teal-400/20 blur-[90px]"
      />
      <div className="container-page relative flex flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-[1.9rem]">
            Your air-cond won&apos;t fix itself. We can be there tomorrow.
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">
            Free quotation, fixed pricing and a {siteConfig.warranties.workmanship}.
            Tell us your area and we&apos;ll confirm the slot.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg" variant="light" className="w-full sm:w-auto">
            <Link href="/contact#quote">
              Get free quotation
              <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline-light"
            className="w-full sm:w-auto"
          >
            <a
              href={whatsappLink(waMessages.hero)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp us
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="ghost"
            className="w-full text-white hover:bg-white/10 sm:w-auto"
          >
            <a href={telLink}>
              <Phone aria-hidden />
              <span className="sr-only">Call {siteConfig.phoneDisplay}</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
