import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { type UnitSystemKey, unitSystemCopy, unitSystemKeys, unitSystems } from "@/lib/content/unit-systems";
import { type UnitServiceKey, unitServiceKeys, unitServiceMeta } from "@/lib/content/unit-services";
import { unitServiceCopyTable } from "@/lib/content/unit-services-index";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

/**
 * "Which system is your unit?" selector.
 *
 * Shown on the services index and on the generic servicing / chemical-wash
 * pages so a visitor with a cassette is never left reading wall-mounted
 * pricing. `only` narrows the block to one service — the wash page says wash,
 * not overhaul.
 */
const copy = {
  en: {
    title: "Wall-mounted or ceiling cassette?",
    description:
      "Both systems are priced from the same published rate card, but the work is different: a cassette has a drop panel, a drain pan and a condensate pump inside the ceiling, a wall unit does not. Open the page for your unit.",
    cta: "Open page",
  },
  ms: {
    title: "Unit dinding atau cassette siling?",
    description:
      "Kedua-dua sistem menggunakan senarai kadar yang sama, tetapi kerjanya berbeza: cassette mempunyai panel turun, dulang takungan dan pam kondensat di dalam siling; unit dinding tidak. Buka halaman untuk unit anda.",
    cta: "Buka halaman",
  },
  zh: {
    title: "壁挂机还是天花卡式机？",
    description:
      "两套系统都按同一份价目表收费，但施工方式不同：卡式机有下垂面板、水盘和藏在吊顶里的冷凝水泵，壁挂机没有。请打开与你的机器相符的页面。",
    cta: "打开页面",
  },
} as const;

export function UnitServiceSelector({
  locale,
  only,
}: {
  locale: Locale;
  only?: UnitServiceKey;
}) {
  const c = copy[locale];
  const services = only ? [only] : unitServiceKeys;

  return (
    <section className="border-t border-border bg-muted/30 py-12 sm:py-14 lg:py-16">
      <div className="container-page">
        <SectionHeading title={c.title} description={c.description} />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {unitSystemKeys.map((systemKey: UnitSystemKey) => {
            const system = unitSystemCopy[systemKey][locale];
            return (
              <div key={systemKey} className="rounded-2xl border border-border bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-[15px] font-bold text-ink-950">{system.eyebrow}</h3>
                  <Link
                    href={href(locale, unitSystems[systemKey].route)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-800 hover:underline"
                  >
                    {c.cta}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </div>
                <ul className="mt-3 space-y-2">
                  {services.map((serviceKey) => {
                    const meta = unitServiceMeta[systemKey][serviceKey];
                    const sc = unitServiceCopyTable[systemKey][serviceKey][locale];
                    return (
                      <li key={serviceKey}>
                        <Link
                          href={href(locale, meta.route)}
                          className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/20 px-4 py-2.5 text-[13px] font-semibold text-ink-800 transition hover:border-brand-300 hover:text-brand-800"
                        >
                          {sc.navLabel}
                          <ArrowRight className="size-3.5 shrink-0 text-ink-400" aria-hidden />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
