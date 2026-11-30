import Link from "next/link";
import { ArrowLeft, Home, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { navLinks, whatsappLink } from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 size-[30rem] -translate-x-1/2 rounded-full bg-brand-700/25 blur-[120px]"
      />
      <div className="container-page relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/5 text-brand-300 ring-1 ring-white/10">
          <Snowflake aria-hidden className="size-7" />
        </span>
        <p className="mt-6 font-display text-sm font-bold uppercase tracking-[0.2em] text-brand-300">
          404 — page not found
        </p>
        <h1 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          This page lost its cool
        </h1>
        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-white/60">
          The link you followed doesn&apos;t exist (or moved). Let&apos;s get you back
          to something useful.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="light" size="lg">
            <Link href="/">
              <Home aria-hidden />
              Back to home
            </Link>
          </Button>
          <Button asChild variant="whatsapp" size="lg">
            <a
              href={whatsappLink(waMessages.floating)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              Message us
            </a>
          </Button>
        </div>

        <nav aria-label="Site pages" className="mt-10">
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1 text-white/55 transition hover:text-white"
                >
                  <ArrowLeft aria-hidden className="size-3.5" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
