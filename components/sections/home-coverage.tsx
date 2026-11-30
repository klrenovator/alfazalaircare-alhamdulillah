import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const copy = {
  en: {
    eyebrow: "Coverage",
    title: "Kuala Lumpur and Selangor, covered daily",
    description:
      "Our technicians are on the road across the Klang Valley every working day. If your area is not listed, message us — we will confirm before you book.",
    groups: [
      {
        title: "Kuala Lumpur",
        areas: [
          "Mont Kiara",
          "Bangsar",
          "Cheras",
          "Setapak",
          "Wangsa Maju",
          "Kepong",
          "Ampang",
          "Sri Petaling",
          "Bukit Jalil",
          "KL City Centre",
        ],
      },
      {
        title: "Selangor",
        areas: [
          "Petaling Jaya",
          "Subang Jaya",
          "Shah Alam",
          "Puchong",
          "Klang",
          "Batu Caves",
          "Selayang",
          "Kajang",
          "Seri Kembangan",
          "Cyberjaya",
        ],
      },
    ],
    cta: "See all service areas",
    note: "Coverage is confirmed per booking — we never send a technician to an area we cannot reach on time.",
  },
  ms: {
    eyebrow: "Liputan",
    title: "Kuala Lumpur dan Selangor, diliputi setiap hari",
    description:
      "Juruteknik kami berada di jalan raya di seluruh Lembah Klang setiap hari bekerja. Jika kawasan anda tiada dalam senarai, hubungi kami — kami akan sahkan sebelum anda menempah.",
    groups: [
      {
        title: "Kuala Lumpur",
        areas: [
          "Mont Kiara",
          "Bangsar",
          "Cheras",
          "Setapak",
          "Wangsa Maju",
          "Kepong",
          "Ampang",
          "Sri Petaling",
          "Bukit Jalil",
          "Pusat Bandar KL",
        ],
      },
      {
        title: "Selangor",
        areas: [
          "Petaling Jaya",
          "Subang Jaya",
          "Shah Alam",
          "Puchong",
          "Klang",
          "Batu Caves",
          "Selayang",
          "Kajang",
          "Seri Kembangan",
          "Cyberjaya",
        ],
      },
    ],
    cta: "Lihat semua kawasan servis",
    note: "Liputan disahkan bagi setiap tempahan — kami tidak menghantar juruteknik ke kawasan yang tidak dapat kami sampaii tepat pada masanya.",
  },
  zh: {
    eyebrow: "服务范围",
    title: "吉隆坡与雪兰莪，每日覆盖",
    description:
      "我们的技师每个工作日都在巴生谷各处出勤。若您的地区未列在下方，请传讯给我们 —— 我们会在您预约前先确认。",
    groups: [
      {
        title: "吉隆坡",
        areas: [
          "Mont Kiara",
          "Bangsar",
          "Cheras",
          "Setapak",
          "Wangsa Maju",
          "Kepong",
          "Ampang",
          "Sri Petaling",
          "Bukit Jalil",
          "吉隆坡市中心",
        ],
      },
      {
        title: "雪兰莪",
        areas: [
          "Petaling Jaya",
          "Subang Jaya",
          "Shah Alam",
          "Puchong",
          "Klang",
          "Batu Caves",
          "Selayang",
          "Kajang",
          "Seri Kembangan",
          "Cyberjaya",
        ],
      },
    ],
    cta: "查看全部服务地区",
    note: "每次预约都会确认覆盖范围 —— 我们绝不派技师到无法准时抵达的地区。",
  },
};

export function HomeCoverage({ locale }: { locale: Locale }) {
  const c = copy[locale];

  return (
    <section className="bg-muted/50 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow={c.eyebrow}
          title={c.title}
          description={c.description}
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-3.5 sm:grid-cols-2">
          {c.groups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-border bg-white p-5"
            >
              <h3 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
                <MapPin aria-hidden className="size-4 text-brand-700" />
                {group.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5">
                {group.areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-md bg-muted px-2 py-1 text-[12px] font-medium text-ink-600"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-col items-center gap-3">
          <Link
            href={href(locale, "serviceAreas")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            {c.cta}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <p className="max-w-lg text-center text-[12px] leading-relaxed text-ink-500">
            {c.note}
          </p>
        </div>
      </div>
    </section>
  );
}
