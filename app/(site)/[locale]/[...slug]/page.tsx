import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage } from "@/components/pages/about-page";
import { BlogIndexPage } from "@/components/pages/blog-index";
import { BlogCategoryPage } from "@/components/pages/blog-category";
import { BlogPostPage } from "@/components/pages/blog-post";
import { ContactPage } from "@/components/pages/contact-page";
import { FaqPage } from "@/components/pages/faq-page";
import { LegalPage } from "@/components/pages/legal-page";
import { BulkServicingPage } from "@/components/pages/bulk-servicing-page";
import { PricingPage } from "@/components/pages/pricing-page";
import { ProblemDetailPage } from "@/components/pages/problem-detail";
import { ProblemsIndexPage } from "@/components/pages/problems-index";
import { ServiceAreasPage } from "@/components/pages/service-areas-page";
import { BrandsIndexPage } from "@/components/pages/brands-index";
import { BrandDetailPage } from "@/components/pages/brand-detail";
import { ServiceDetailPage } from "@/components/pages/service-detail";
import { UnitSystemPage } from "@/components/pages/unit-system-page";
import { UnitServicePage } from "@/components/pages/unit-service-page";
import { BulkServicePage } from "@/components/pages/bulk-service-page";
import { ProgrammePage } from "@/components/pages/programme-page";
import { HpPage } from "@/components/pages/hp-page";
import { BulkSystemPage } from "@/components/pages/bulk-system-page";
import { ServicesIndexPage } from "@/components/pages/services-index";
import {
  blogPageCount,
  categories,
  getCategory,
  postBySlug,
  posts,
} from "@/lib/content/blog";
import { blogIndexCopy } from "@/lib/content/blog-index-copy";
import { getArea, publishedAreas, problemByRoute, services, serviceByRoute } from "@/lib/content";
import { brandBySlug, publishedBrands } from "@/lib/content/brands";
import { AreaDetailPage } from "@/components/pages/area-detail";
import { localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/site";
import { localizedMetadata } from "@/lib/i18n/metadata";
import {
  areaDescriptionFallback,
  problemDescriptionFallback,
  serpDescription,
  serviceDescriptionFallback,
} from "@/lib/i18n/description";
import { routes, type RouteKey } from "@/lib/i18n/routes";
import { unitSystemByRoute, unitSystemCopy, unitSystems, type UnitSystemKey } from "@/lib/content/unit-systems";
import { type UnitServiceKey, unitServiceByRoute, unitServiceMeta } from "@/lib/content/unit-services";
import { unitServiceCopyTable } from "@/lib/content/unit-services-index";
import { bulkServiceCopy, bulkServicePages } from "@/lib/content/bulk-services";
import { programmeCopy, programmes, type ProgrammeKey } from "@/lib/content/programmes";
import { hpPageCopy, hpPageKeys, hpPageMeta, type HpPageKey } from "@/lib/content/hp-pages";
import { segmentCopy, segments, type SegmentKey } from "@/lib/content/segments";
import { SegmentPage } from "@/components/pages/segment-page";
import { bulkSystemCopy, bulkSystemMeta } from "@/lib/content/bulk-systems";
import { bulkInstallCopy, bulkInstallMeta } from "@/lib/content/bulk-installation";
import { BulkInstallationPage } from "@/components/pages/bulk-installation-page";
import { AreaServicePage } from "@/components/pages/area-service-page";
import { BrandErrorCodesPage } from "@/components/pages/brand-error-codes-page";
import { BrandServicePage } from "@/components/pages/brand-service-page";
import { BrandAreaPage } from "@/components/pages/brand-area-page";
import { SubLocationPage } from "@/components/pages/sub-location-page";
import { InstallationVariantPage } from "@/components/pages/installation-variant-page";
import { InstallCapacityPage } from "@/components/pages/install-capacity-page";
import { NearMePage } from "@/components/pages/near-me-page";
import { WhatsIncludedPage } from "@/components/pages/whats-included-page";
import {
  installationVariantByLeaf,
  installationVariantCopy,
  installationVariants,
} from "@/lib/content/installation-variants";
import {
  getSubLocation,
  subLocationCopy,
  subLocationPairs,
} from "@/lib/content/sub-locations";
import {
  brandAreaCopy,
  brandAreaPairs,
  hasBrandAreas,
} from "@/lib/content/brand-areas";
import {
  brandServiceCopy,
  brandServicePairs,
  hasBrandServices,
  matchBrandServiceSlug,
} from "@/lib/content/brand-services";
import {
  brandErrorCodePages,
  errorCodePairs,
  errorCodeSlugs,
  hasErrorCodes,
} from "@/lib/content/brand-error-codes";
import {
  areaServiceCopy,
  areaServiceKeys,
  areaServiceSlug,
  type AreaServiceKey,
} from "@/lib/content/area-services";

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
  | { kind: "installByCapacity" }
  | { kind: "nearMe" }
  | { kind: "whatsIncluded" }
  | { kind: "bulk" }
  | { kind: "bulkSystem"; system: "wall" | "cassette" }
  | { kind: "bulkInstall"; page: "both" | "wall" | "cassette" }
  | { kind: "bulkService"; page: "chemicalWash" | "routine" }
  | { kind: "programme"; page: ProgrammeKey }
  | { kind: "hpBand"; page: HpPageKey }
  | { kind: "segment"; page: SegmentKey }
  | { kind: "services" }
  | { kind: "service"; route: RouteKey }
  | { kind: "unitSystem"; system: UnitSystemKey }
  | { kind: "unitService"; system: UnitSystemKey; service: UnitServiceKey }
  | { kind: "problems" }
  | { kind: "problem"; route: RouteKey }
  | { kind: "brands" }
  | { kind: "brand"; slug: string }
  | { kind: "areas" }
  | { kind: "area"; slug: string }
  | { kind: "areaService"; area: string; service: AreaServiceKey }
  | { kind: "errorCodes"; slug: string }
  | { kind: "brandService"; slug: string; service: AreaServiceKey }
  | { kind: "brandArea"; area: string; slug: string }
  | { kind: "subLocation"; area: string; slug: string }
  | { kind: "installationVariant"; slug: string }
  | { kind: "blog" }
  | { kind: "blogPage"; page: number }
  | { kind: "post"; slug: string }
  | { kind: "category"; key: string }
  | { kind: "legal"; doc: "privacy" | "terms" | "cookies" };

/** Resolve a slug path (without the locale prefix) to a page descriptor. */
function resolve(locale: Locale, slug: string[]): PageKind | null {
  const path = slug.join("/");

  const findRoute = (value: string): RouteKey | undefined =>
    (Object.keys(routes) as RouteKey[]).find((key) => routes[key][locale] === value);

  const key = findRoute(path);

  // Band pages and single-HP pages share one renderer; the route table says
  // which band each single HP belongs to.
  const hpKey = hpPageKeys.find((pageKey) => hpPageMeta[pageKey].route === key);
  if (hpKey) return { kind: "hpBand", page: hpKey };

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
      case "installByCapacity":
        return { kind: "installByCapacity" };
      case "nearMe":
        return { kind: "nearMe" };
      case "whatsIncluded":
        return { kind: "whatsIncluded" };
      case "bulkServicing":
        return { kind: "bulk" };
      case "services":
        return { kind: "services" };
      case "problems":
        return { kind: "problems" };
      case "serviceAreas":
        return { kind: "areas" };
      case "brands":
        return { kind: "brands" };
      case "blog":
        return { kind: "blog" };
      case "privacy":
        return { kind: "legal", doc: "privacy" };
      case "terms":
        return { kind: "legal", doc: "terms" };
      case "cookies":
        return { kind: "legal", doc: "cookies" };
      case "bulkInstallation":
        return { kind: "bulkInstall", page: "both" };
      case "bulkInstallWall":
        return { kind: "bulkInstall", page: "wall" };
      case "bulkInstallCassette":
        return { kind: "bulkInstall", page: "cassette" };
      case "bulkWall":
        return { kind: "bulkSystem", system: "wall" };
      case "bulkCassette":
        return { kind: "bulkSystem", system: "cassette" };
      case "bulkChemicalWash":
        return { kind: "bulkService", page: "chemicalWash" };
      case "bulkRoutineServicing":
        return { kind: "bulkService", page: "routine" };
      case "commercialBulk":
        return { kind: "programme", page: "commercialBulk" };
      case "corporateMaintenance":
        return { kind: "programme", page: "corporate" };
      case "maintenanceContract":
        return { kind: "programme", page: "contract" };
      case "wallHp15":
        return { kind: "hpBand", page: "wall15" };
      case "wallHp25":
        return { kind: "hpBand", page: "wall25" };
      case "wallHp35":
        return { kind: "hpBand", page: "wall35" };
      case "cassetteHp15":
        return { kind: "hpBand", page: "cassette15" };
      case "cassetteHp25":
        return { kind: "hpBand", page: "cassette25" };
      case "cassetteHp35":
        return { kind: "hpBand", page: "cassette35" };
      case "cassetteHp45":
        return { kind: "hpBand", page: "cassette45" };
      case "cassetteHp56":
        return { kind: "hpBand", page: "cassette56" };
      case "officeServicing":
        return { kind: "segment", page: "office" };
      case "commercialBuildingServicing":
        return { kind: "segment", page: "commercialBuilding" };
      case "condominiumMaintenance":
        return { kind: "segment", page: "condominium" };
      case "hotelMaintenance":
        return { kind: "segment", page: "hotel" };
      case "restaurantServicing":
        return { kind: "segment", page: "restaurant" };
      case "shoppingMallMaintenance":
        return { kind: "segment", page: "shoppingMall" };
      case "retailShopServicing":
        return { kind: "segment", page: "retailShop" };
      case "factoryMaintenance":
        return { kind: "segment", page: "factory" };
      case "warehouseMaintenance":
        return { kind: "segment", page: "warehouse" };
      case "schoolServicing":
        return { kind: "segment", page: "school" };
      case "clinicMaintenance":
        return { kind: "segment", page: "clinic" };
      case "propertyManagementServices":
        return { kind: "segment", page: "propertyManagement" };
      case "facilityManagementServices":
        return { kind: "segment", page: "facilityManagement" };
      case "wallMountServicing":
      case "cassetteServicing": {
        const system = unitSystemByRoute(key);
        return system ? { kind: "unitSystem", system } : null;
      }
      default: {
        const unitService = unitServiceByRoute(key);
        if (unitService) return { kind: "unitService", ...unitService };
        if (serviceByRoute[key]) return { kind: "service", route: key };
        if (problemByRoute[key]) return { kind: "problem", route: key };
        return null;
      }
    }
  }

  /* Installation variants: <installation-route>/<variant-leaf>. The leaf is
     English in every locale (it names a technique, not a place), and the
     parent route itself is handled by the `key` switch above, so only the
     two-segment shape arrives here. */
  const installPrefix = routes.installation[locale];
  if (installPrefix && path.startsWith(`${installPrefix}/`)) {
    const leaf = path.slice(installPrefix.length + 1);
    if (!leaf.includes("/")) {
      const variant = installationVariantByLeaf(leaf);
      if (variant) return { kind: "installationVariant", slug: variant.slug };
    }
    return null;
  }

  // Brand pages: <brands-prefix>/<brand-slug> — the slug is the brand name in
  // Latin script in every locale.
  const brandsPrefix = routes.brands[locale];
  if (brandsPrefix && path.startsWith(`${brandsPrefix}/`)) {
    const brandSlug = path.slice(brandsPrefix.length + 1);
    const [candidate, sub] = brandSlug.split("/");
    /* Brand × error codes: <brands-prefix>/<brand>/<error-codes-leaf>. */
    if (sub) {
      if (sub === errorCodeSlugs[locale] && hasErrorCodes(candidate)) {
        return { kind: "errorCodes", slug: candidate };
      }
      /* Brand × service: <brands-prefix>/<brand>/<service-leaf>. */
      const serviceKey = matchBrandServiceSlug(locale, sub);
      if (serviceKey && brandBySlug[candidate]?.confirmed && hasBrandServices(candidate)) {
        return { kind: "brandService", slug: candidate, service: serviceKey };
      }
      return null;
    }
    const brand = brandBySlug[brandSlug];
    if (brand?.confirmed) return { kind: "brand", slug: brandSlug };
  }

  // Area detail pages: <areas-prefix>/<area-slug> — slug is a proper noun and
  // is identical in every locale. See docs/phase-3-owner-decisions.md §5.
  const areasPrefix = routes.serviceAreas[locale];
  if (areasPrefix && path.startsWith(`${areasPrefix}/`)) {
    const areaSlug = path.slice(areasPrefix.length + 1);
    const [candidate, sub] = areaSlug.split("/");
    /* Area × service: <areas-prefix>/<area>/<service-slug>. The service slug is
       localised by `routes`, so the same page answers to /cuci-kimia and
       /chemical-wash without a second table. */
    if (sub) {
      const match = areaServiceKeys.find((key) => areaServiceSlug(locale, key) === sub);
      const nested = getArea(candidate);
      if (match && nested?.confirmed) {
        return { kind: "areaService", area: candidate, service: match };
      }
      /* Brand × area: <areas-prefix>/<area>/<brand-slug>. A brand slug is never a
         service leaf, so the two branches cannot shadow each other. */
      if (nested?.confirmed && brandBySlug[sub]?.confirmed && hasBrandAreas(sub)) {
        return { kind: "brandArea", area: candidate, slug: sub };
      }
      /* Sub-location: <areas-prefix>/<area>/<place-slug> — a place named in that
         area's own content, so the last resort branch is also the narrowest. */
      if (nested?.confirmed && getSubLocation(candidate, sub)) {
        return { kind: "subLocation", area: candidate, slug: sub };
      }
      return null;
    }
    const area = getArea(areaSlug);
    if (area?.confirmed) return { kind: "area", slug: areaSlug };
  }

  // Blog categories: <category-prefix>/<key> — key is always English.
  const categoryPrefix = routes.blogCategory[locale];
  if (categoryPrefix && path.startsWith(`${categoryPrefix}/`)) {
    const categoryKey = path.slice(categoryPrefix.length + 1);
    if (!categoryKey.includes("/") && getCategory(categoryKey)) {
      return { kind: "category", key: categoryKey };
    }
    return null;
  }

  // Blog pagination: <blog-prefix>/page/<n>. Page 1 is the root itself.
  const blogPrefix = routes.blog[locale];
  if (path.startsWith(`${blogPrefix}/page/`)) {
    const rest = path.slice(blogPrefix.length + "/page/".length);
    if (/^[0-9]+$/.test(rest)) {
      const n = Number(rest);
      if (n >= 2 && n <= blogPageCount) return { kind: "blogPage", page: n };
    }
    return null;
  }

  // Blog posts: <blog-prefix>/<slug> — the slug is identical in every locale.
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
      // `home` has no path, and `blogCategory` is a prefix that only exists
      // with a category key appended — it is emitted below instead.
      .filter((key) => key !== "home" && key !== "blogCategory")
      .map((key) => routes[key][locale])
      .filter(Boolean);

    for (const slug of inner) {
      params.push({ locale, slug: slug.split("/") });
    }

    for (const category of categories) {
      params.push({
        locale,
        slug: [...routes.blogCategory[locale].split("/"), category.key],
      });
    }

    for (let page = 2; page <= blogPageCount; page += 1) {
      params.push({ locale, slug: [...routes.blog[locale].split("/"), "page", String(page)] });
    }

    for (const post of posts) {
      params.push({ locale, slug: [routes.blog[locale], post.slug] });
    }

    for (const brand of publishedBrands) {
      params.push({ locale, slug: [routes.brands[locale], brand.slug] });
    }

    for (const pair of brandServicePairs()) {
      params.push({
        locale,
        slug: [routes.brands[locale], pair.brand.slug, areaServiceSlug(locale, pair.key)],
      });
    }

    for (const pair of errorCodePairs()) {
      params.push({ locale, slug: [routes.brands[locale], pair.slug, errorCodeSlugs[locale]] });
    }

    for (const variant of installationVariants) {
      /* The installation route is two segments ("services/installation"), so
         the prefix is split — a slash inside one param value becomes %2F in the
         build output and the page never resolves. */
      params.push({
        locale,
        slug: [...routes.installation[locale].split("/"), variant.slug],
      });
    }

    for (const area of publishedAreas) {
      params.push({ locale, slug: [routes.serviceAreas[locale], area.slug] });
      for (const pair of subLocationPairs()) {
        params.push({
          locale,
          slug: [routes.serviceAreas[locale], pair.area.slug, pair.place.slug],
        });
      }

      for (const pair of brandAreaPairs()) {
        params.push({
          locale,
          slug: [routes.serviceAreas[locale], pair.area.slug, pair.brand.slug],
        });
      }

      for (const serviceKey of areaServiceKeys) {
        params.push({
          locale,
          slug: [routes.serviceAreas[locale], area.slug, areaServiceSlug(locale, serviceKey)],
        });
      }
    }
  }

  return params;
}

/* ── Metadata per page ────────────────────────────────────────────────────── */

const staticMeta: Record<
  Exclude<
    PageKind["kind"],
    | "service"
    | "problem"
    | "post"
    | "legal"
    | "area"
    | "areaService"
    | "errorCodes"
    | "brandService"
    | "brandArea"
    | "subLocation"
    | "installationVariant"
    | "category"
    | "brand"
    | "unitSystem"
    | "unitService"
    | "bulkSystem"
    | "bulkInstall"
    | "blogPage"
    | "bulkService"
    | "programme"
    | "hpBand"
    | "segment"
  >,
  { key: RouteKey; copy: Record<Locale, { title: string; description: string }> }
> = {
  about: {
    key: "about",
    copy: {
      en: {
        title: "About us — air-cond specialists, Klang Valley",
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
          "空调专家，不是万能师傅。ALFAZAL AIR CARE 如何在吉隆坡与雪兰莪诊断故障、给出书面固定价格、执行工程并提供施工保修。",
      },
    },
  },
  contact: {
    key: "contact",
    copy: {
      en: {
        title: "Contact — WhatsApp, Call or Request a Quotation",
        description:
          "Reach ALFAZAL AIR CARE by WhatsApp or phone, or send a quotation request. Serving Kuala Lumpur and Selangor; enquiries answered during working hours, Mon–Sun 9am–6pm.",
      },
      ms: {
        title: "Hubungi — WhatsApp, Panggilan atau Permintaan Sebut Harga",
        description:
          "Hubungi ALFAZAL AIR CARE melalui WhatsApp atau telefon, atau hantar permintaan sebut harga. Meliputi Kuala Lumpur dan Selangor; pertanyaan dibalas pada waktu bekerja, Isnin–Ahad 9 pagi–6 petang.",
      },
      zh: {
        title: "联系我们 — WhatsApp、致电或索取报价",
        description:
          "通过 WhatsApp 或电话联系 ALFAZAL AIR CARE，或提交报价请求。服务吉隆坡与雪兰莪；工作时间（周一至周日 上午9点–晚上6点）内回复。",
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
          "关于空调保养价格、保修条款、化学清洗与化学大修的差别、充填冷媒、适用品牌、商业与住家工程，以及技师上门当天完整流程的常见问题解答。",
      },
    },
  },
  installByCapacity: {
    key: "installByCapacity",
    copy: {
      en: {
        title: "Air-cond installation price by horsepower",
        description:
          "Installation prices by capacity: wall-mounted 1.0–1.5 HP RM 360 up to 3.0–3.5 HP RM 460; ceiling cassette RM 390 to RM 650. Every published band, one table.",
      },
      ms: {
        title: "Harga pemasangan aircond mengikut kapasiti",
        description:
          "Harga pemasangan ikut kapasiti: dinding 1.0–1.5 HP RM 360 hingga 3.0–3.5 HP RM 460; cassette RM 390 hingga RM 650. Setiap jalur, satu jadual.",
      },
      zh: {
        title: "空调安装价格：按匹数一览",
        description:
          "按匹数的安装价：壁挂 1.0–1.5 匹 RM 360 至 3.0–3.5 匹 RM 460；天花机 RM 390 至 RM 650。全部已公布区间，一张表。",
      },
    },
  },
  nearMe: {
    key: "nearMe",
    copy: {
      en: {
        title: "Air-cond service near me in the Klang Valley",
        description:
          "One crew based in Mont Kiara, covering Kuala Lumpur, Selangor and Putrajaya. Ninety-one published areas, what distance changes, and what to send when you book.",
      },
      ms: {
        title: "Servis aircond berdekatan anda",
        description:
          "Satu pasukan berpangkalan di Mont Kiara, meliputi Kuala Lumpur, Selangor dan Putrajaya. Sembilan puluh satu kawasan, apa yang jarak ubah, dan apa yang perlu dihantar.",
      },
      zh: {
        title: "附近空调维修服务范围",
        description:
          "一支队伍，基地在 Mont Kiara，覆盖吉隆坡、雪兰莪与布城。91 个区域、距离改变了什么，以及预约时需要准备什么。",
      },
    },
  },
  whatsIncluded: {
    key: "whatsIncluded",
    copy: {
      en: {
        title: "What is included in an air-cond price",
        description:
          "Exactly what the published price covers: 7 ft copper, wiring and PVC casing, 10 ft drain and insulation, bracket and switch — plus the per-foot rates beyond, and the same-day rule.",
      },
      ms: {
        title: "Apa yang termasuk dalam harga aircond",
        description:
          "Apa sebenarnya diliputi harga rasmi: 7 kaki tembaga, pendawaian dan sarung PVC, 10 kaki saliran dan penebat, braket dan suis — serta kadar setiap kaki selepas itu.",
      },
      zh: {
        title: "空调价格包含什么",
        description:
          "公开价格到底包含什么：铜管、电线与 PVC 线槽各 7 英尺，排水管与保温各 10 英尺，挂架与开关；并列出超出的每尺费率与当天上门规则。",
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
          "保养、化学清洗、化学大修、安装与充填冷媒的起价，以及所有会改变最终金额的条件：机型、脏污程度、进出难度、管长、零件与地区。",
      },
    },
  },
  bulk: {
    key: "bulkServicing",
    copy: {
      en: {
        title: "Bulk Aircond Servicing, 20+ Units — KL & Selangor",
        description:
          "Bulk air-cond servicing for 20 units and above in KL and Selangor. Published 20–49 and 50–99 unit rates, written quotations from 100 units, phased scheduling.",
      },
      ms: {
        title: "Servis Aircond Pukal 20+ Unit — KL & Selangor",
        description:
          "Servis aircond pukal untuk 20 unit ke atas di KL dan Selangor. Kadar 20–49 dan 50–99 unit diterbitkan, sebut harga bertulis dari 100 unit, jadual berperingkat.",
      },
      zh: {
        title: "批量空调保养 20 台以上 — 吉隆坡与雪兰莪",
        description:
          "吉隆坡与雪兰莪 20 台以上批量空调保养。公布 20–49 与 50–99 台单价，100 台起书面报价，可分楼栋或分段施工。",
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
          "为吉隆坡与雪兰莪住家与企业提供的九项空调服务：安装、保养、化学清洗、大修、维修、充填冷媒与商用保养。每项服务都先说明包含与不包含的项目，动工前给出书面固定价格。",
      },
    },
  },
  brands: {
    key: "brands",
    copy: {
      en: {
        title: "Air-Cond Brands We Service — Parts, Faults and Installation",
        description:
          "The brands we work on across Kuala Lumpur and Selangor, what usually fails first on each, how parts are sourced and what the installation has to get right.",
      },
      ms: {
        title: "Jenama Aircond Yang Kami Servis — Alat Ganti, Kerosakan & Pemasangan",
        description:
          "Jenama yang kami kerjakan di Kuala Lumpur dan Selangor, apa yang biasanya rosak dahulu pada setiap satu, cara alat ganti diperoleh dan apa yang pemasangan mesti betulkan.",
      },
      zh: {
        title: "我们服务的空调品牌 — 零件、故障与安装",
        description:
          "吉隆坡与雪兰莪我们处理的品牌：各牌子通常先坏什么、零件怎么取得、安装必须做对什么，以及同一个牌子修起来要多久。",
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
          "十二种常见空调故障说明：不冷、漏水、异味、结冰、风弱、压缩机与电路板故障等。每页按可能性排列原因，列出可自行安全检查的项目，并说明技师上门会检测什么、何时修比换划算。",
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
          "空调服务遍及吉隆坡、雪兰莪与布城，从 Mont Kiara 到 Klang、加影、赛城。每个地区都有独立页面，说明当地建筑类型、常见故障与进出规定。预约时以书面确认覆盖。",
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
    case "blogPage": {
      const suffix =
        locale === "en"
          ? `Page ${page.page}`
          : locale === "ms"
            ? `Halaman ${page.page}`
            : `第 ${page.page} 页`;
      // The archive pages need their own visible headline: a shared one plus a
      // suffix got cut at the brand and left three identical <title> tags.
      const pageTitle =
        locale === "en"
          ? `Air-cond guides — page ${page.page} of ${blogPageCount}`
          : locale === "ms"
            ? `Panduan aircond — halaman ${page.page} daripada ${blogPageCount}`
            : `空调指南 — 第 ${page.page} 页，共 ${blogPageCount} 页`;
      // Each page of the archive is its own URL, so it needs its own hreflang
      // set and its own description — never the root's.
      const languages: Record<string, string> = {};
      for (const l of locales) {
        const prefix = l === "en" ? "" : `/${l}`;
        languages[localeMeta[l].hreflang] = `${siteUrl}${prefix}/${routes.blog[l]}/page/${page.page}`;
      }
      languages["x-default"] = `${siteUrl}/${routes.blog.en}/page/${page.page}`;
      return localizedMetadata({
        locale,
        key: "blog",
        pathOverride: `${routes.blog[locale]}/page/${page.page}`,
        languagesOverride: languages,
        title: pageTitle,
        description: serpDescription({
          primary: `${suffix}: ${blogIndexCopy[locale].description}`,
          fallback: blogIndexCopy[locale].description,
        }),
      });
    }
    case "service": {
      const service = serviceByRoute[page.route];
      if (!service) return {};
      return localizedMetadata({
        locale,
        key: service.route,
        title: service.headline[locale],
        description: serpDescription({
          primary: service.summary[locale],
          fallback: serviceDescriptionFallback[locale],
        }),
      });
    }
    case "unitSystem": {
      const system = unitSystems[page.system];
      const copy = unitSystemCopy[page.system][locale];
      return localizedMetadata({
        locale,
        key: system.route,
        title: copy.title,
        description: serpDescription({ primary: copy.description }),
      });
    }
    case "bulkInstall": {
      const copy = bulkInstallCopy(page.page, locale);
      return localizedMetadata({
        locale,
        key: bulkInstallMeta[page.page].route,
        title: copy.title,
        description: serpDescription({ primary: copy.description }),
      });
    }
    case "bulkSystem": {
      const copy = bulkSystemCopy[page.system][locale];
      return localizedMetadata({
        locale,
        key: bulkSystemMeta[page.system].route,
        title: copy.title,
        description: serpDescription({ primary: copy.description }),
      });
    }
    case "bulkService": {
      const copy = bulkServiceCopy[page.page][locale];
      return localizedMetadata({
        locale,
        key: bulkServicePages[page.page].route,
        title: copy.title,
        description: serpDescription({ primary: copy.description }),
      });
    }
    case "segment": {
      const copy = segmentCopy[page.page][locale];
      return localizedMetadata({
        locale,
        key: segments[page.page].route,
        title: copy.title,
        description: serpDescription({ primary: copy.description }),
      });
    }
    case "hpBand": {
      const copy = hpPageCopy[page.page][locale];
      return localizedMetadata({
        locale,
        key: hpPageMeta[page.page].route,
        title: copy.title,
        description: serpDescription({ primary: copy.description }),
      });
    }
    case "programme": {
      const copy = programmeCopy[page.page][locale];
      return localizedMetadata({
        locale,
        key: programmes[page.page].route,
        title: copy.title,
        description: serpDescription({ primary: copy.description }),
      });
    }
    case "unitService": {
      const copy = unitServiceCopyTable[page.system][page.service][locale];
      return localizedMetadata({
        locale,
        key: unitServiceMeta[page.system][page.service].route,
        title: copy.title,
        description: serpDescription({ primary: copy.description }),
      });
    }
    case "problem": {
      const problem = problemByRoute[page.route];
      if (!problem) return {};
      return localizedMetadata({
        locale,
        key: problem.route,
        title: problem.headline[locale],
        description: serpDescription({
          primary: problem.summary[locale],
          fallback: problemDescriptionFallback[locale],
        }),
      });
    }
    case "post": {
      const post = postBySlug(page.slug);
      if (!post) return {};
      // Each post needs its OWN canonical. Pointing every article at /blog
      // would tell Google to drop all three posts from the index.
      return localizedMetadata({
        locale,
        key: "blog",
        title: post.title[locale],
        description: serpDescription({
          primary: post.excerpt[locale],
          fallback: serviceDescriptionFallback[locale],
        }),
        type: "article",
        publishedTime: post.date,
        pathOverride: `${routes.blog[locale]}/${post.slug}`,
        slugOverride: post.slug,
        // A shared social card is a wasted card; each guide gets its own.
        image: post.image?.src,
        imageAlt: post.image?.alt[locale],
      });
    }
    case "category": {
      const category = getCategory(page.key);
      if (!category) return {};
      // Own canonical per category, same reasoning as a post: a shared
      // canonical would collapse the topic pages into one.
      return localizedMetadata({
        locale,
        key: "blogCategory",
        title: category.seoTitle[locale],
        description: serpDescription({
          primary: category.blurb[locale],
          fallback: serviceDescriptionFallback[locale],
        }),
        pathOverride: `${routes.blogCategory[locale]}/${category.key}`,
        // Without the slug override the hreflang map falls back to the bare
        // prefix, telling Google the English version of /blog/topic/energy is
        // /blog/topic. The category key is shared across locales, so passing it
        // builds /blog/topic/<key>, /ms/blog/kategori/<key>, /zh/blog/topic/<key>.
        slugOverride: category.key,
      });
    }
    case "brand": {
      const brand = brandBySlug[page.slug];
      if (!brand) return {};
      return localizedMetadata({
        locale,
        key: "brands",
        title: brand.headline[locale],
        description: serpDescription({
          primary: brand.summary[locale],
          fallback: serviceDescriptionFallback[locale],
        }),
        pathOverride: `${routes.brands[locale]}/${brand.slug}`,
        slugOverride: brand.slug,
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
        description: serpDescription({
          primary: area.summary[locale],
          fallback: areaDescriptionFallback[locale],
        }),
        pathOverride: `${routes.serviceAreas[locale]}/${area.slug}`,
        slugOverride: area.slug,
      });
    }
    case "areaService": {
      const area = getArea(page.area);
      if (!area) return {};
      const copy = areaServiceCopy(area, page.service, locale);
      return localizedMetadata({
        locale,
        key: "serviceAreas",
        // The template appends the brand once; never add it here.
        title: copy.h1,
        description: serpDescription({
          primary: copy.lead,
          fallback: areaDescriptionFallback[locale],
        }),
        pathOverride: `${routes.serviceAreas[locale]}/${area.slug}/${areaServiceSlug(locale, page.service)}`,
        /* Two dynamic segments, so the generic single-slug helper cannot build
           the alternates: they are composed here from the localised area prefix
           and the localised service leaf. */
        languagesOverride: Object.fromEntries([
          ...locales.map((entry) => [
            localeMeta[entry].hreflang,
            `${siteUrl}/${entry === "en" ? "" : `${entry}/`}${routes.serviceAreas[entry]}/${area.slug}/${areaServiceSlug(entry, page.service)}`,
          ]),
          [
            "x-default",
            `${siteUrl}/${routes.serviceAreas.en}/${area.slug}/${areaServiceSlug("en", page.service)}`,
          ],
        ]),
      });
    }
    case "subLocation": {
      const area = getArea(page.area);
      const place = getSubLocation(page.area, page.slug);
      if (!area || !place) return {};
      const copy = subLocationCopy(area, place, locale);
      return localizedMetadata({
        locale,
        key: "serviceAreas",
        title: copy.h1,
        description: serpDescription({
          primary: copy.lead,
          fallback: areaDescriptionFallback[locale],
        }),
        pathOverride: `${routes.serviceAreas[locale]}/${area.slug}/${place.slug}`,
        languagesOverride: Object.fromEntries([
          ...locales.map((entry) => [
            localeMeta[entry].hreflang,
            `${siteUrl}/${entry === "en" ? "" : `${entry}/`}${routes.serviceAreas[entry]}/${area.slug}/${place.slug}`,
          ]),
          [
            "x-default",
            `${siteUrl}/${routes.serviceAreas.en}/${area.slug}/${place.slug}`,
          ],
        ]),
      });
    }
    case "installationVariant": {
      const variant = installationVariantByLeaf(page.slug);
      if (!variant) return {};
      const variantCopy = installationVariantCopy(variant, locale);
      return localizedMetadata({
        locale,
        key: "installation",
        title: variantCopy.h1,
        description: serpDescription({
          primary: variantCopy.lead,
          fallback: serviceDescriptionFallback[locale],
        }),
        pathOverride: `${routes.installation[locale]}/${variant.slug}`,
        languagesOverride: Object.fromEntries([
          ...locales.map((entry) => [
            localeMeta[entry].hreflang,
            `${siteUrl}/${entry === "en" ? "" : `${entry}/`}${routes.installation[entry]}/${variant.slug}`,
          ]),
          ["x-default", `${siteUrl}/${routes.installation.en}/${variant.slug}`],
        ]),
      });
    }
    case "brandArea": {
      const area = getArea(page.area);
      const brand = brandBySlug[page.slug];
      if (!area || !brand) return {};
      const copy = brandAreaCopy(area, brand, locale);
      return localizedMetadata({
        locale,
        key: "serviceAreas",
        title: copy.h1,
        description: serpDescription({
          primary: copy.lead,
          fallback: areaDescriptionFallback[locale],
        }),
        pathOverride: `${routes.serviceAreas[locale]}/${area.slug}/${brand.slug}`,
        languagesOverride: Object.fromEntries([
          ...locales.map((entry) => [
            localeMeta[entry].hreflang,
            `${siteUrl}/${entry === "en" ? "" : `${entry}/`}${routes.serviceAreas[entry]}/${area.slug}/${brand.slug}`,
          ]),
          [
            "x-default",
            `${siteUrl}/${routes.serviceAreas.en}/${area.slug}/${brand.slug}`,
          ],
        ]),
      });
    }
    case "brandService": {
      const brand = brandBySlug[page.slug];
      if (!brand) return {};
      const copy = brandServiceCopy(brand, page.service, locale);
      return localizedMetadata({
        locale,
        key: "brands",
        title: copy.h1,
        description: serpDescription({
          primary: copy.lead,
          fallback: areaDescriptionFallback[locale],
        }),
        pathOverride: `${routes.brands[locale]}/${brand.slug}/${areaServiceSlug(locale, page.service)}`,
        languagesOverride: Object.fromEntries([
          ...locales.map((entry) => [
            localeMeta[entry].hreflang,
            `${siteUrl}/${entry === "en" ? "" : `${entry}/`}${routes.brands[entry]}/${brand.slug}/${areaServiceSlug(entry, page.service)}`,
          ]),
          [
            "x-default",
            `${siteUrl}/${routes.brands.en}/${brand.slug}/${areaServiceSlug("en", page.service)}`,
          ],
        ]),
      });
    }
    case "errorCodes": {
      const brand = brandBySlug[page.slug];
      if (!brand) return {};
      const errorPage = brandErrorCodePages.find((entry) => entry.slug === page.slug);
      if (!errorPage) return {};
      const heading =
        locale === "zh"
          ? `${brand.name} 空调故障码对照表`
          : locale === "ms"
            ? `Kod ralat aircond ${brand.name}`
            : `${brand.name} air-cond error codes`;
      return localizedMetadata({
        locale,
        key: "brands",
        title: heading,
        description: serpDescription({
          primary: errorPage.intro[locale][0],
          fallback: areaDescriptionFallback[locale],
        }),
        pathOverride: `${routes.brands[locale]}/${brand.slug}/${errorCodeSlugs[locale]}`,
        languagesOverride: Object.fromEntries([
          ...locales.map((entry) => [
            localeMeta[entry].hreflang,
            `${siteUrl}/${entry === "en" ? "" : `${entry}/`}${routes.brands[entry]}/${brand.slug}/${errorCodeSlugs[entry]}`,
          ]),
          ["x-default", `${siteUrl}/${routes.brands.en}/${brand.slug}/${errorCodeSlugs.en}`],
        ]),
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
      // Each legal page needs its own description — three identical ones
      // would compete with each other in the index.
      const description =
        page.doc === "privacy"
          ? locale === "en"
            ? "How ALFAZAL AIR CARE collects, uses and protects your personal data under Malaysia's PDPA 2010, and how to exercise your rights."
            : locale === "ms"
              ? "Bagaimana ALFAZAL AIR CARE mengumpul, menggunakan dan melindungi data peribadi anda di bawah PDPA 2010, dan cara menggunakan hak anda."
              : "ALFAZAL AIR CARE 如何依据马来西亚 PDPA 2010 收集、使用与保护您的个人资料，以及如何行使您的权利。"
          : isTerms
            ? locale === "en"
              ? "The terms that apply when you book ALFAZAL AIR CARE: quotations, workmanship warranty, payment, cancellations and liability."
              : locale === "ms"
                ? "Terma yang terpakai apabila anda menempah ALFAZAL AIR CARE: sebut harga, waranti kerja, bayaran, pembatalan dan liabiliti."
                : "预约 ALFAZAL AIR CARE 时适用的条款：报价与确认方式、施工保修的范围与期限、付款安排、取消与改期规定，以及双方的责任范围。"
            : locale === "en"
              ? "Which cookies this site sets, what each one does, and how to control them in your browser. No advertising or cross-site tracking cookies."
              : locale === "ms"
                ? "Kuki yang ditetapkan laman ini, fungsi setiap satu, dan cara mengawalnya dalam pelayar anda. Tiada kuki pengiklanan atau penjejakan merentas laman."
                : "本站设置了哪些 Cookie、每一个的作用与保存期限，以及如何在浏览器中控制或清除它们。我们只使用网站运行所必需的 Cookie，不投放广告，也不做跨站追踪。";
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
        description: serpDescription({ primary: c.description }),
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
    case "installByCapacity":
      return <InstallCapacityPage locale={locale} />;
    case "nearMe":
      return <NearMePage locale={locale} />;
    case "whatsIncluded":
      return <WhatsIncludedPage locale={locale} />;
    case "bulk":
      return <BulkServicingPage locale={locale} />;
    case "services":
      return <ServicesIndexPage locale={locale} />;
    case "unitSystem":
      return <UnitSystemPage locale={locale} systemKey={page.system} />;
    case "unitService":
      return (
        <UnitServicePage locale={locale} systemKey={page.system} serviceKey={page.service} />
      );
    case "bulkInstall":
      return <BulkInstallationPage locale={locale} pageKey={page.page} />;
    case "bulkSystem":
      return <BulkSystemPage locale={locale} systemKey={page.system} />;
    case "bulkService":
      return <BulkServicePage locale={locale} pageKey={page.page} />;
    case "programme":
      return <ProgrammePage locale={locale} pageKey={page.page} />;
    case "hpBand":
      return <HpPage locale={locale} pageKey={page.page} />;
    case "segment":
      return <SegmentPage locale={locale} pageKey={page.page} />;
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
    case "brands":
      return <BrandsIndexPage locale={locale} />;
    case "brand": {
      const brand = brandBySlug[page.slug];
      if (!brand) notFound();
      return (
        <BrandDetailPage
          locale={locale}
          brand={brand}
          serviceNames={Object.fromEntries(
            services.map((service) => [service.route, service.name[locale]]),
          )}
        />
      );
    }
    case "area": {
      const area = getArea(page.slug);
      if (!area) notFound();
      return <AreaDetailPage locale={locale} area={area} />;
    }
    case "areaService": {
      const area = getArea(page.area);
      if (!area) notFound();
      return <AreaServicePage locale={locale} area={area} serviceKey={page.service} />;
    }
    case "errorCodes": {
      const brand = brandBySlug[page.slug];
      if (!brand) notFound();
      return <BrandErrorCodesPage locale={locale} brand={brand} />;
    }
    case "subLocation": {
      const area = getArea(page.area);
      const place = getSubLocation(page.area, page.slug);
      if (!area || !place) notFound();
      return <SubLocationPage locale={locale} area={area} place={place} />;
    }
    case "installationVariant": {
      const variant = installationVariantByLeaf(page.slug);
      if (!variant) notFound();
      return <InstallationVariantPage locale={locale} variant={variant} />;
    }
    case "brandArea": {
      const area = getArea(page.area);
      const brand = brandBySlug[page.slug];
      if (!area || !brand) notFound();
      return <BrandAreaPage locale={locale} area={area} brand={brand} />;
    }
    case "brandService": {
      const brand = brandBySlug[page.slug];
      if (!brand) notFound();
      return <BrandServicePage locale={locale} brand={brand} serviceKey={page.service} />;
    }
    case "blog":
      return <BlogIndexPage locale={locale} />;
    case "blogPage":
      return <BlogIndexPage locale={locale} page={page.page} />;
    case "post": {
      const post = postBySlug(page.slug);
      if (!post) notFound();
      return <BlogPostPage locale={locale} post={post} />;
    }
    case "category": {
      const category = getCategory(page.key);
      if (!category) notFound();
      return <BlogCategoryPage locale={locale} category={category} />;
    }
    case "legal":
      return <LegalPage locale={locale} doc={page.doc} />;
    default:
      notFound();
  }
}
