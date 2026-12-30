import Link from "next/link";
import { ArrowRight, Clock, Info, MapPin } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { HomeCta } from "@/components/sections/home-cta";
import { services } from "@/lib/content";
import { groupedAreas } from "@/lib/content/areas";
import type { AreaContent } from "@/lib/content/types";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { GuideBand } from "@/components/sections/guide-links";
import { guideSet } from "@/lib/content/guides";
import { SeeAlso } from "@/components/seo/see-also";

const copy = {
  en: {
    eyebrow: "Service areas",
    title: "Where we work across the Klang Valley",
    description:
      "Our technicians cover Kuala Lumpur and Selangor every working day. Coverage is confirmed when you book — we never promise an area we cannot reach on time.",
    populationLabel: "One technician for each of these areas, booked in route order:",
    hq: "Based in the Klang Valley, serving Kuala Lumpur and Selangor.",
    travel: "Travel time and access are included in the quote — no separate call-out charge within the covered areas.",
    note: "Areas are grouped by district, not by a marketing list. If your neighbourhood is not named here, ask us — we will give you a straight yes or no.",
    detail: "Each area page explains the building types we see there, the faults most common in that area, and what access we need.",
    cta: "Tell us your area",
    coverageTitle: "Coverage confirmed per booking",
    coverageBody: "Message us with your postcode before you book. We confirm availability, travel time and the technician assigned — in writing, in your language.",
    planTitle: "How a day across the valley is actually planned",
    plan: [
      "Coverage here is a route, not a list. The technician who comes to your unit is the one whose day already runs through your district, which is why the same area is usually served on the same days of the week and why a morning booking can be moved to the afternoon without losing the slot.",
      "Every area page on this site is written the same way, in the same order: the building stock we actually see there, the faults that repeat in that stock, then the access we need before we arrive — lift size, parking, the management office's working hours. Nothing on those pages is a sentence that could be swapped onto another area.",
      "What we ask before a slot is confirmed: the postcode and the building name, how many units and what type, whether the job is a normal service, a chemical wash or an installation, and whether anything is already dripping or tripping. Those four answers decide the van, the ladder, the time on site and the figure you are quoted. If a unit sits somewhere we cannot reach or work on safely, we say so before the visit rather than after it, and we say what would need to change.",
    ],
  },
  ms: {
    eyebrow: "Kawasan servis",
    title: "Di mana kami beroperasi di Lembah Klang",
    description:
      "Juruteknik kami meliputi Kuala Lumpur dan Selangor setiap hari bekerja. Liputan disahkan semasa anda menempah — kami tidak pernah menjanjikan kawasan yang tidak dapat kami sampaii tepat pada masanya.",
    populationLabel: "Seorang juruteknik bagi setiap kawasan ini, ditempah mengikut urutan laluan:",
    hq: "Berpangkalan di Lembah Klang, berkhidmat di Kuala Lumpur dan Selangor.",
    travel: "Masa perjalanan dan akses termasuk dalam sebut harga — tiada caj panggilan berasingan dalam kawasan liputan.",
    note: "Kawasan dikelompokkan mengikut daerah, bukan senarai pemasaran. Jika kawasan anda tidak dinamakan di sini, tanya kami — kami akan beri jawapan ya atau tidak secara terus.",
    detail: "Setiap halaman kawasan menerangkan jenis bangunan di situ, kerosakan yang paling biasa di kawasan itu, dan akses yang kami perlukan.",
    cta: "Beritahu kawasan anda",
    coverageTitle: "Liputan disahkan mengikut tempahan",
    coverageBody: "Hubungi kami dengan poskod anda sebelum menempah. Kami sahkan ketersediaan, masa perjalanan dan juruteknik yang ditugaskan — secara bertulis, dalam bahasa anda.",
    planTitle: "Bagaimana sehari di lembah ini sebenarnya dirancang",
    plan: [
      "Liputan di sini ialah laluan, bukan senarai. Juruteknik yang datang ke unit anda ialah yang harinya memang melalui daerah anda, sebab itu kawasan yang sama biasanya dilayan pada hari yang sama setiap minggu, dan tempahan pagi boleh beralih ke petang tanpa kehilangan slot.",
      "Setiap halaman kawasan di laman ini ditulis dengan cara dan urutan yang sama: jenis bangunan yang benar-benar kami lihat di situ, kerosakan yang berulang pada bangunan itu, kemudian akses yang kami perlukan sebelum tiba — saiz lif, parkir, waktu pejabat pengurusan. Tiada satu ayat pun di halaman itu yang boleh dipindahkan ke kawasan lain.",
      "Apa yang kami tanya sebelum slot disahkan: poskod dan nama bangunan, berapa unit dan jenisnya, sama ada kerja itu servis biasa, cuci kimia atau pemasangan, dan sama ada sudah ada yang menitis atau trip. Empat jawapan itu menentukan van, tangga, masa di lokasi dan angka yang disebut.",
    ],
  },
  zh: {
    eyebrow: "服务地区",
    title: "我们在巴生谷的服务范围",
    description:
      "技师每个工作日覆盖吉隆坡与雪兰莪。预约时确认覆盖范围 —— 我们绝不承诺无法准时抵达的地区。",
    populationLabel: "以下每个地区都配有技师，按路线顺序安排：",
    hq: "基地在巴生谷，服务吉隆坡与雪兰莪。",
    travel: "车程与进出场已含在报价内 —— 覆盖范围内不另收上门费。",
    note: "这些地区按行政区划分，不是营销清单。若您所在的社区不在名单上，问我们 —— 我们会直接回答行或不行。",
    detail: "每个地区页面都会说明当地常见的建筑类型、该区最常见的故障，以及我们需要什么样的进出条件。",
    cta: "告诉我们您的地区",
    coverageTitle: "每次预约都再次确认覆盖",
    coverageBody: "预约前请把邮区编号传给我们。我们会书面确认可预约时段、车程与指派的技师 —— 用您的语言。",
    planTitle: "谷里的一天，实际是怎么排的",
    plan: [
      "这里的覆盖是路线，不是名单。上门的那位技师，本来当天就走您这一区，所以同一个地区通常固定在一周里的某几天，上午的单也能挪到下午而不丢时段。",
      "本站每个地区页面都按同一个顺序写：我们真正在当地看到的建筑类型、这类建筑里反复出现的故障，然后是到场前必须确认的进出条件 —— 电梯尺寸、停车、管理处办公时间。那些页面里没有一句是可以直接搬到另一个地区的。",
      "确认时段之前，我们问四件事：邮区编号和楼名、台数与机型、这次是普通保养还是化学清洗或安装、现场有没有已经在滴水或跳电。这四个答案决定带哪台车、带什么梯子、留多少时间，以及报给您的数字。",
    ],
  },
};

const kindLabel: Record<Locale, Record<AreaContent["kind"], string>> = {
  en: {
    metro: "Main city",
    city: "City",
    subcity: "Sub-city",
    district: "District",
    town: "Town",
    subtown: "Neighbourhood",
    kampung: "Kampung",
    commercial: "Commercial area",
    landmark: "Landmark area",
  },
  ms: {
    metro: "Bandar utama",
    city: "Bandar",
    subcity: "Sub-bandar",
    district: "Daerah",
    town: "Bandar kecil",
    subtown: "Kawasan kejiranan",
    kampung: "Kampung",
    commercial: "Kawasan komersial",
    landmark: "Kawasan mercu tanda",
  },
  zh: {
    metro: "主要城市",
    city: "城市",
    subcity: "次级城市",
    district: "行政区",
    town: "城镇",
    subtown: "社区",
    kampung: "甘榜",
    commercial: "商业区",
    landmark: "地标区",
  },
};

export function ServiceAreasPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  const areaGuides = guideSet("areas", 2);
  const guidesHeading = locale === "en" ? "Before you book anywhere" : locale === "ms" ? "Sebelum menempah di mana-mana" : "在任何地方预约之前";
  const guidesIntro = locale === "en" ? "How to tell a workshop that turns up from one that only answers the phone, and what the prices on this site are built from." : locale === "ms" ? "Cara mengenal bengkel yang benar-benar datang daripada yang hanya menjawab telefon, dan dari apa harga di laman ini dibina." : "怎么分辨真的会上门的维修队，以及本站价格是怎么构成的。";

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.areas },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-3.5 sm:grid-cols-2">
            {groupedAreas().map((group) => (
              <div key={group.region} className="rounded-2xl border border-border bg-white p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[16px] font-bold text-ink-950">
                  <MapPin aria-hidden className="size-4 text-brand-700" />
                  {group.regionLabel[locale]}
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-500">
                  {c.detail}
                </p>
                <div className="mt-3.5 flex flex-col gap-3">
                  {group.tiers.map((tier) => (
                    <div key={tier.kind}>
                      <h3 className="px-2 text-[10.5px] font-bold uppercase tracking-[0.09em] text-ink-400">
                        {kindLabel[locale][tier.kind]}
                      </h3>
                      <ul className="mt-1 flex flex-col gap-0.5">
                        {tier.areas.map((area) => (
                          <li key={area.slug}>
                            <Link
                              href={`${href(locale, "serviceAreas")}/${area.slug}`}
                              className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 transition hover:bg-brand-50"
                            >
                              <span className="text-[12.5px] font-semibold text-ink-800 group-hover:text-brand-700">
                                {area.name[locale]}
                              </span>
                              <ArrowRight
                                aria-hidden
                                className="size-3 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
            <div className="rounded-2xl border border-brand-600/20 bg-brand-50/50 p-5">
              <h2 className="font-display text-[15px] font-bold text-ink-950">{c.coverageTitle}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-700">{c.coverageBody}</p>
              <Link
                href={href(locale, "contact")}
                className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-700 hover:underline"
              >
                {c.cta}
                <ArrowRight aria-hidden className="size-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-border bg-muted/40 p-5">
              <p className="inline-flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                <Info aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-600" />
                {c.note}
              </p>
              <p className="mt-2.5 inline-flex items-start gap-2 text-[12.5px] leading-relaxed text-ink-600">
                <Clock aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
                {c.travel}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-lg font-bold text-ink-950">{c.planTitle}</h2>
            <div className="mt-3 flex flex-col gap-2.5">
              {c.plan.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[13.5px] leading-relaxed text-ink-600">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-lg font-bold text-ink-950">
              {locale === "en" ? "Services available in every area" : locale === "ms" ? "Perkhidmatan tersedia di setiap kawasan" : "各地均提供的服务"}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={href(locale, service.route)}
                    className="inline-flex rounded-lg border border-border bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700 transition hover:border-brand-200 hover:text-brand-700"
                  >
                    {service.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* The coverage hub: the honest version of "do you come to me?". */}
          <SeeAlso
            locale={locale}
            className="mt-8"
            links={[
              {
                href: href(locale, "nearMe"),
                label:
                  locale === "zh"
                    ? "附近空调维修：我们怎么排路线"
                    : locale === "ms"
                      ? "Servis aircond berdekatan: bagaimana laluan disusun"
                      : "Air-cond service near me: how the route is planned",
              },
              {
                href: href(locale, "pricing"),
                label: locale === "zh" ? "完整价目表" : locale === "ms" ? "Senarai harga penuh" : "Full price list",
              },
            ]}
          />
        </div>
      </section>

      <GuideBand locale={locale} posts={areaGuides} heading={guidesHeading} description={guidesIntro} />

      <HomeCta locale={locale} />
    </>
  );
}
