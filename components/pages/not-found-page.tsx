import Link from "next/link";
import { Home, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { mailtoLink, publishedPhone, telLink, whatsappLink } from "@/lib/site";

/**
 * Trilingual 404 body.
 *
 * Kept as a component so both `app/not-found.tsx` (root) and the `(site)`
 * catch-all can render identical markup. Multiple root layouts do not inherit
 * `app/(global)/not-found.tsx`, so the root file must exist for the 404 to be
 * the branded page instead of Next's default.
 */
export function NotFoundPage() {
  return (
    <main className="relative flex min-h-dvh items-center overflow-hidden bg-ink-950 text-white">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-50" />
      <div
        aria-hidden
        className="absolute -left-24 top-0 size-[30rem] rounded-full bg-brand-600/20 blur-[130px]"
      />

      <div className="container-page relative py-16">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-brand-300">
          404
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-[1.9rem]">
              This page has moved on
            </h1>
            <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">
              The page you are looking for does not exist or has been renamed.
            </p>
            <ul className="mt-4 space-y-1.5 text-[13px] text-white/55">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/problems" className="transition hover:text-white">
                  Common problems
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="transition hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div lang="ms-MY">
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-[1.9rem]">
              Halaman ini telah berpindah
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">
              Halaman yang anda cari tidak wujud atau telah dinamakan semula.
            </p>
            <ul className="mt-4 space-y-1.5 text-[13px] text-white/55">
              <li>
                <Link href="/ms" className="transition hover:text-white">
                  Utama
                </Link>
              </li>
              <li>
                <Link href="/ms/servis" className="transition hover:text-white">
                  Perkhidmatan
                </Link>
              </li>
              <li>
                <Link href="/ms/masalah" className="transition hover:text-white">
                  Masalah biasa
                </Link>
              </li>
              <li>
                <Link href="/ms/harga" className="transition hover:text-white">
                  Harga
                </Link>
              </li>
              <li>
                <Link href="/ms/hubungi" className="transition hover:text-white">
                  Hubungi
                </Link>
              </li>
            </ul>
          </div>

          <div lang="zh-Hans-MY">
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-[1.9rem]">
              此页面已迁移
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">
              您要找的页面不存在或已更名。
            </p>
            <ul className="mt-4 space-y-1.5 text-[13px] text-white/55">
              <li>
                <Link href="/zh" className="transition hover:text-white">
                  首页
                </Link>
              </li>
              <li>
                <Link href="/zh/services" className="transition hover:text-white">
                  服务项目
                </Link>
              </li>
              <li>
                <Link href="/zh/problems" className="transition hover:text-white">
                  常见故障
                </Link>
              </li>
              <li>
                <Link href="/zh/pricing" className="transition hover:text-white">
                  价格
                </Link>
              </li>
              <li>
                <Link href="/zh/contact" className="transition hover:text-white">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2.5 sm:flex-row">
          <Button asChild variant="light" size="lg">
            <Link href="/">
              <Home aria-hidden />
              Home · Utama · 首页
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <a href={whatsappLink("Hi ALFAZAL AIR CARE, I couldn't find the page I needed.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </a>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            {publishedPhone ? (
              <a href={telLink()}>
                <Phone aria-hidden />
                {publishedPhone}
              </a>
            ) : (
              <Link href="/contact">
                <Phone aria-hidden />
                {"Contact · Hubungi · 联络"}
              </Link>
            )}
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <a
              href={mailtoLink(
                "Broken link — ALFAZAL AIR CARE",
                "Hi ALFAZAL AIR CARE,\n\nI followed a link on your site that no longer works. The page I was looking for:\n\n",
              )}
            >
              <Mail aria-hidden />
              {"Email · E-mel · 电邮"}
            </a>
          </Button>
        </div>
      </div>
    </main>
  );
}
