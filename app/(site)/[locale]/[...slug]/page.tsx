import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/pages/about-page";
import { BlogIndexPage } from "@/components/pages/blog-index";
import { BlogPostPage } from "@/components/pages/blog-post";
import { ContactPage } from "@/components/pages/contact-page";
import { FaqPage } from "@/components/pages/faq-page";
import { LegalPage } from "@/components/pages/legal-page";
import { PricingPage } from "@/components/pages/pricing-page";
import { ProblemDetailPage } from "@/components/pages/problem-detail";
import { ProblemsIndexPage } from "@/components/pages/problems-index";
import { ServiceAreasPage } from "@/components/pages/service-areas-page";
import { ServiceDetailPage } from "@/components/pages/service-detail";
import { ServicesIndexPage } from "@/components/pages/services-index";
import { postBySlug, posts } from "@/lib/content/blog";
import { getArea, publishedAreas, problemByRoute, serviceByRoute } from "@/lib/content";
import { AreaDetailPage } from "@/components/pages/area-detail";
import { locales, type Locale } from "@/lib/i18n/config";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { routes, type RouteKey } from "@/lib/i18n/routes";

/**
 * Single catch-all route for every inner page in every language.
 *
 * Why one route instead of ~40 folders: the URL slug differs per language
 * (`/services` vs `/ms/servis` vs `/zh/services`), so a static folder tree
 * would need three parallel trees that must stay in sync. Resolving against
 * `lib/i18n/routes.ts` keeps one source of truth and makes the trilingual
 * sitemap impossible to fall out of step.
 *
 * All pages are statically generated — see `generateStaticParams` below.
 */

export const dynamicParams = false;

type PageKind =
  | { kind: "about" }
  | { kind: "contact" }
  | { kind: "faq" }
  | { kind: "pricing" }
  | { kind: "services" }
  | { kind: "service"; route: RouteKey }
  | { kind: "problems" }
  | { kind: "problem"; route: RouteKey }
  | { kind: "areas" }
  | { kind: "area"; slug: string }
  | { kind: "blog" }
  | { kind: "post"; slug: string }
  | { kind: "legal"; doc: "privacy" | "terms" | "cookies" };

/** Resolve a slug path (without the locale prefix) to a page descriptor. */
function resolve(locale: Locale, slug: string[]): PageKind | null {
  const path = slug.join("/");

  const findRoute = (value: string): RouteKey | undefined =>
    (Object.keys(routes) as RouteKey[]).find((key) => routes[key][locale] === value);

  const key = findRoute(path);
  if (key) {
    switch (key) {
      case "about":
        return { kind: "about" };
      case "contact":
        return { kind: "contact" };
      case "faq":
        return { kind: "faq" };
      case "pricing":
        return { kind: "pricing" };
      case "services":
        return { kind: "services" };
      case "problems":
        return { kind: "problems" };
      case "serviceAreas":
        return { kind: "areas" };
      case "blog":
        return { kind: "blog" };
      case "privacy":
        return { kind: "legal", doc: "privacy" };
      case "terms":
        return { kind: "legal", doc: "terms" };
      case "cookies":
        return { kind: "legal", doc: "cookies" };
      default:
        if (serviceByRoute[key]) return { kind: "service", route: key };
        if (problemByRoute[key]) return { kind: "problem", route: key };
        return null;
    }
  }

  // Area detail pages: <areas-prefix>/<area-slug> — slug is a proper noun and
  // is identical in every locale. See docs/phase-3-owner-decisions.md §5.
  const areasPrefix = routes.serviceAreas[locale];
  if (areasPrefix && path.startsWith(`${areasPrefix}/`)) {
    const areaSlug = path.slice(areasPrefix.length + 1);
    const area = getArea(areaSlug);
    if (area?.confirmed && !areaSlug.includes("/")) return { kind: "area", slug: areaSlug };
  }

  // Blog posts: <blog-prefix>/<slug> — the slug is identical in every locale.
  const blogPrefix = routes.blog[locale];
  if (path.startsWith(`${blogPrefix}/`)) {
    const postSlug = path.slice(blogPrefix.length + 1);
    if (postBySlug(postSlug)) return { kind: "post", slug: postSlug };
  }

  return null;
}

export function generateStaticParams() {
  const params: { locale: string; slug: string[] }[] = [];

  for (const locale of locales) {
    const inner = (Object.keys(routes) as RouteKey[])
      .filter((key) => key !== "home")
      .map((key) => routes[key][locale])
      .filter(Boolean);

    for (const slug of inner) {
      params.push({ locale, slug: slug.split("/") });
    }

    for (const post of posts) {
      params.push({ locale, slug: [routes.blog[locale], post.slug] });
    }

    for (const area of publishedAreas) {
      params.push({ locale, slug: [routes.serviceAreas[locale], area.slug] });
    }
  }

  return params;
}

/* ── Metadata per page ────────────────────────────────────────────────────── */

const staticMeta: Record<
  Exclude<PageKind["kind"], "service" | "problem" | "post" | "legal" | "area">,
  { key: RouteKey; copy: Record<Locale, { title: string; description: string }> }
> = {
  about: {
    key: "about",
    copy: {
      en: {
        title: "About ALFAZAL AIR CARE — Air-Cond Specialists in the Klang Valley",
        description:
          "An air-cond specialist, not a general handyman. How we diagnose, quote and warrant our work across Kuala Lumpur and Selangor.",
      },
      ms: {
        title: "Tentang ALFAZAL AIR CARE — Pakar Aircond di Lembah Klang",
        description:
          "Pakar aircond, bukan tukang serba boleh. Bagaimana kami mendiagnosis, menyebut harga dan menjamin kerja kami di Kuala Lumpur dan Selangor.",
      },
      zh: {
        title: "关于 ALFAZAL AIR CARE — 巴生谷空调专家",
        description:
          "空调专家，不是万能师傅。我们如何在吉隆坡与雪兰莪诊断、报价与保修我们的工程。",
      },
    },
  },
  contact: {
    key: "contact",
    copy: {
      en: {
        title: "Contact — WhatsApp, Call or Request a Quotation",
        description:
          "Reach ALFAZAL AIR CARE by WhatsApp or phone, or send a quotation request. Serving Kuala Lumpur and Selangor, reply within 15 minutes during working hours.",
      },
      ms: {
        title: "Hubungi — WhatsApp, Panggilan atau Permintaan Sebut Harga",
        description:
          "Hubungi ALFAZAL AIR CARE melalui WhatsApp atau telefon, atau hantar permintaan sebut harga. Meliputi Kuala Lumpur dan Selangor, balasan dalam 15 minit pada waktu bekerja.",
      },
      zh: {
        title: "联系我们 — WhatsApp、致电或索取报价",
        description:
          "通过 WhatsApp 或电话联系 ALFAZAL AIR CARE，或提交报价请求。服务吉隆坡与雪兰莪，工作时间内 15 分钟内回复。",
      },
    },
  },
  faq: {
    key: "faq",
    copy: {
      en: {
        title: "Frequently Asked Questions — Price, Warranty & Timing",
        description:
          "Answers on air-cond servicing prices, warranty terms, gas top-ups, brands, commercial work and what happens on the day of the visit.",
      },
      ms: {
        title: "Soalan Lazim — Harga, Waranti & Masa",
        description:
          "Jawapan tentang harga servis aircond, terma waranti, tambah gas, jenama, kerja komersial dan apa yang berlaku pada hari lawatan.",
      },
      zh: {
        title: "常见问题 — 价格、保修与时间",
        description:
          "关于空调保养价格、保修条款、冷媒充注、品牌、商业工程，以及上门当天流程的解答。",
      },
    },
  },
  pricing: {
    key: "pricing",
    copy: {
      en: {
        title: "Air-Cond Service Price List — Kuala Lumpur & Selangor",
        description:
          "Starting prices for servicing, chemical wash, overhaul, installation and gas work, plus every condition that changes the final figure.",
      },
      ms: {
        title: "Senarai Harga Servis Aircond — Kuala Lumpur & Selangor",
        description:
          "Harga permulaan untuk servis, cuci kimia, overhaul, pemasangan dan kerja gas, serta setiap syarat yang mengubah angka akhir.",
      },
      zh: {
        title: "空调服务价目表 — 吉隆坡与雪兰莪",
        description:
          "保养、化学清洗、大修、安装与冷媒工程的起价，以及所有会影响最终金额的条件。",
      },
    },
  },
  services: {
    key: "services",
    copy: {
      en: {
        title: "Air-Cond Services — Installation, Cleaning, Repair & More",
        description:
          "Nine air-cond services for homes and businesses across Kuala Lumpur and Selangor, with what is included and what is not, stated up front.",
      },
      ms: {
        title: "Perkhidmatan Aircond — Pemasangan, Cucian, Pembaikan & Lain-lain",
        description:
          "Sembilan perkhidmatan aircond untuk rumah dan perniagaan di Kuala Lumpur dan Selangor, dengan apa yang termasuk dan tidak, dinyatakan di awal.",
      },
      zh: {
        title: "空调服务 — 安装、清洗、维修等",
        description:
          "为吉隆坡与雪兰莪住家与企业提供的九项空调服务，包含与不包含的项目一律先说清楚。",
      },
    },
  },
  problems: {
    key: "problems",
    copy: {
      en: {
        title: "Air-Cond Problems — Causes, Checks and What to Do",
        description:
          "Twelve common air-cond faults explained: likely causes in order, safe self-checks, what a technician tests, and when repair is worth it.",
      },
      ms: {
        title: "Masalah Aircond — Punca, Semakan dan Apa Perlu Dibuat",
        description:
          "Dua belas kerosakan aircond biasa diterangkan: punca mengikut urutan, semakan sendiri yang selamat, apa yang juruteknik uji, dan bila pembaikan berbaloi.",
      },
      zh: {
        title: "空调故障 — 原因、自查与处理方式",
        description:
          "十二种常见空调故障说明：按可能性排列的原因、安全自查、技师检测内容，以及何时维修值得。",
      },
    },
  },
  areas: {
    key: "serviceAreas",
    copy: {
      en: {
        title: "Service Areas — Kuala Lumpur & Selangor Coverage",
        description:
          "Air-cond service across Kuala Lumpur and Selangor, from Mont Kiara to Klang. Coverage confirmed in writing at booking.",
      },
      ms: {
        title: "Kawasan Servis — Liputan Kuala Lumpur & Selangor",
        description:
          "Servis aircond di seluruh Kuala Lumpur dan Selangor, dari Mont Kiara hingga Klang. Liputan disahkan secara bertulis semasa tempahan.",
      },
      zh: {
        title: "服务地区 — 吉隆坡与雪兰莪覆盖范围",
        description:
          "空调服务遍及吉隆坡与雪兰莪，从 Mont Kiara 到 Klang。预约时以书面确认覆盖范围。",
      },
    },
  },
  blog: {
    key: "blog",
    copy: {
      en: {
        title: "Air-Cond Guides — Sizing, Cleaning, Refrigerants & Costs",
        description:
          "Practical guides written by people who actually service air-cond: HP and BTU sizing, chemical wash vs overhaul, refrigerant types and running costs.",
      },
      ms: {
        title: "Panduan Aircond — Saiz, Cucian, Refrigeran & Kos",
        description:
          "Panduan praktikal ditulis oleh mereka yang benar-benar menservis aircond: saiz HP dan BTU, cuci kimia vs overhaul, jenis refrigeran dan kos operasi.",
      },
      zh: {
        title: "空调指南 — 匹数、清洗、冷媒与成本",
        description:
          "由真正在做空调保养的人撰写的实用指南：HP 与 BTU 匹数、化学清洗与化学大修的分别、冷媒种类与运行成本。",
      },
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  if (!locales.includes(locale)) return {};

  const page = resolve(locale, slug);
  if (!page) return {};

  switch (page.kind) {
    case "service": {
      const service = serviceByRoute[page.route];
      if (!service) return {};
      return localizedMetadata({
        locale,
        key: service.route,
        title: service.headline[locale],
        description: service.summary[locale].slice(0, 158),
      });
    }
    case "problem": {
      const problem = problemByRoute[page.route];
      if (!problem) return {};
      return localizedMetadata({
        locale,
        key: problem.route,
        title: problem.headline[locale],
        description: problem.summary[locale].slice(0, 158),
      });
    }
    case "post": {
      const post = postBySlug(page.slug);
      if (!post) return {};
      return localizedMetadata({
        locale,
        key: "blog",
        title: post.title[locale],
        description: post.excerpt[locale].slice(0, 158),
        type: "article",
        publishedTime: post.date,
      });
    }
    case "area": {
      const area = getArea(page.slug);
      if (!area) return {};
      return localizedMetadata({
        locale,
        key: "serviceAreas",
        // The title template appends the brand once; never add it here.
        title: area.headline[locale],
        description: area.summary[locale].slice(0, 158),
        pathOverride: `${routes.serviceAreas[locale]}/${area.slug}`,
        slugOverride: area.slug,
      });
    }
    case "legal": {
      const isTerms = page.doc === "terms";
      const title =
        page.doc === "privacy"
          ? locale === "en"
            ? "Privacy Notice (PDPA 2010)"
            : locale === "ms"
              ? "Notis Privasi (PDPA 2010)"
              : "隐私声明（PDPA 2010）"
          : isTerms
            ? locale === "en"
              ? "Terms of Service"
              : locale === "ms"
                ? "Terma Perkhidmatan"
                : "服务条款"
            : locale === "en"
              ? "Cookie Policy"
              : locale === "ms"
                ? "Dasar Kuki"
                : "Cookie 政策";
      const description =
        locale === "en"
          ? "How ALFAZAL AIR CARE handles your data, the terms of our service, and what cookies this site uses."
          : locale === "ms"
            ? "Bagaimana ALFAZAL AIR CARE mengendalikan data anda, terma perkhidmatan kami, dan kuki yang digunakan laman ini."
            : "ALFAZAL AIR CARE 如何处理您的资料、我们的服务条款，以及本站使用的 Cookie。";
      return localizedMetadata({
        locale,
        key: page.doc,
        title,
        description,
      });
    }
    default: {
      const meta = staticMeta[page.kind];
      const c = meta.copy[locale];
      return localizedMetadata({
        locale,
        key: meta.key,
        title: c.title,
        description: c.description,
      });
    }
  }
}

/* ── Page rendering ───────────────────────────────────────────────────────── */

export default async function InnerPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = rawLocale as Locale;
  if (!locales.includes(locale)) notFound();

  const page = resolve(locale, slug);
  if (!page) notFound();

  switch (page.kind) {
    case "about":
      return <AboutPage locale={locale} />;
    case "contact":
      return <ContactPage locale={locale} />;
    case "faq":
      return <FaqPage locale={locale} />;
    case "pricing":
      return <PricingPage locale={locale} />;
    case "services":
      return <ServicesIndexPage locale={locale} />;
    case "service": {
      const service = serviceByRoute[page.route];
      if (!service) notFound();
      return <ServiceDetailPage locale={locale} service={service} />;
    }
    case "problems":
      return <ProblemsIndexPage locale={locale} />;
    case "problem": {
      const problem = problemByRoute[page.route];
      if (!problem) notFound();
      return <ProblemDetailPage locale={locale} problem={problem} />;
    }
    case "areas":
      return <ServiceAreasPage locale={locale} />;
    case "area": {
      const area = getArea(page.slug);
      if (!area) notFound();
      return <AreaDetailPage locale={locale} area={area} />;
    }
    case "blog":
      return <BlogIndexPage locale={locale} />;
    case "post": {
      const post = postBySlug(page.slug);
      if (!post) notFound();
      return <BlogPostPage locale={locale} post={post} />;
    }
    case "legal":
      return <LegalPage locale={locale} doc={page.doc} />;
    default:
      notFound();
  }
}
