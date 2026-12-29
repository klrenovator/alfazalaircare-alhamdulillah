import type { AreaContent, BrandContent, Faq } from "@/lib/content/types";
import { publishedBrands } from "@/lib/content/brands";
import { getArea, publishedAreas } from "@/lib/content/areas";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { priceText, unitGroups, unitTypeLabels } from "@/lib/pricing";

/**
 * Brand × area — the fourth Wave 1 family.
 *
 * One question: is this brand the right machine for this place, and what does it
 * cost to keep it running here? The page is assembled from material written for
 * the area and material written for the brand, plus one paragraph that says what
 * this brand's population looks like in the Klang Valley (age, what is being
 * replaced, how parts arrive) — that paragraph is unique per brand, and the area
 * paragraphs are chosen by a hash of the pair, so two brands in one area do not
 * open with the same two paragraphs.
 *
 * URL: `/<areas-prefix>/<area-slug>/<brand-slug>`. The second segment is a
 * published brand slug, which never collides with a service leaf.
 */

/**
 * Which areas each brand is written for. Four for the flagship brands, three for
 * the rest — chosen on where that brand's population actually is: condos and
 * link houses for the Japanese and Korean splits, shop-lots and light industry
 * for the commercial cassette brands, handed-over apartments for the bundle
 * brands.
 */
export const BRAND_AREAS: Record<string, string[]> = {
  daikin: ["mont-kiara", "bangsar", "petaling-jaya", "shah-alam"],
  panasonic: ["subang-jaya", "cheras", "kajang", "bandar-sunway"],
  mitsubishi: ["damansara", "ara-damansara", "bukit-jalil", "cyberjaya"],
  acson: ["puchong", "klang", "seri-kembangan", "setapak"],
  midea: ["cheras", "kepong", "bandar-sunway"],
  haier: ["ampang", "setapak", "kajang"],
  hisense: ["balakong", "serdang", "rawang"],
  lg: ["mont-kiara", "bangsar", "cyberjaya"],
  samsung: ["damansara", "tropicana", "bandar-utama"],
  sharp: ["bangsar", "taman-desa", "setia-alam"],
  toshiba: ["petaling-jaya", "ss15-subang-jaya", "wangsa-maju"],
  hitachi: ["klang", "port-klang", "pandamaran"],
  york: ["puchong", "klang", "balakong"],
  carrier: ["shah-alam", "cyberjaya", "bukit-jelutong"],
  gree: ["cheras", "kajang", "semenyih"],
  aux: ["seri-kembangan", "beranang", "sungai-long"],
  tcl: ["setapak", "bandar-mahkota-cheras", "kampung-baru"],
  "fujitsu-general": ["damansara", "kelana-jaya", "mutiara-damansara"],
  fujiaire: ["setapak", "ampang", "taman-melawati"],
  isonic: ["kampung-baru", "sentul", "wangsa-maju"],
  "dunham-bush": ["shah-alam", "bukit-jelutong", "port-klang"],
};

/** What this brand's population looks like here. One paragraph, unique per brand. */
const BRAND_LOCAL: Record<string, Record<Locale, string>> = {
  daikin: {
    en: "Daikin is what most of these buildings were handed over with, so the stock is mature: units from 2015 to 2020 now on their second or third wash, and on the ones cleaned with the wrong chemical the coil coating is already gone.",
    ms: "Daikin ialah apa yang kebanyakan bangunan ini diserahkan bersama, jadi stoknya matang: unit 2015 hingga 2020 kini pada cucian kedua atau ketiga, dan pada unit yang dicuci dengan bahan salah, salutan gegelungnya sudah hilang.",
    zh: "这些楼交付时配的大多是大金，机器都上年纪了：2015–2020 年的机组如今洗到第二三遍；被错药水洗过的那批，盘管涂层已经没了。",
  },
  panasonic: {
    en: "Panasonic turns up here as the family choice in condos and link houses, and the nanoe units are now old enough that the ion generator — not the compressor — is the part being replaced.",
    ms: "Panasonic muncul di sini sebagai pilihan keluarga di kondominium dan rumah teres, dan unit nanoe kini cukup lama sehingga penjana ion — bukan kompresor — menjadi alat yang diganti.",
    zh: "松下在这里是公寓和排屋的家庭首选，nanoe 机器现在够老了 —— 要换的零件是离子发生器，不是压缩机。",
  },
  mitsubishi: {
    en: "Mitsubishi Electric is the office and cassette brand here: ceilings in commercial blocks, MLZ cassettes over reception areas, and a drain pump in every one of them that will ask for attention before the compressor does.",
    ms: "Mitsubishi Electric ialah jenama pejabat dan cassette di sini: siling di blok komersial, cassette MLZ di atas ruang penerimaan, dan pam saliran dalam setiap satu yang akan minta perhatian sebelum kompresor.",
    zh: "三菱电机在这里是办公室和卡式机的品牌：商业楼的天花、前台之上的 MLZ 卡式机 —— 每台里的排水泵都比压缩机更早要人照顾。",
  },
  acson: {
    en: "Acson is the shop-lot cassette — twelve-hour days, grease on the coil rather than dust, and the drain pan of an older unit that has been repaired twice already.",
    ms: "Acson ialah cassette kedai — dua belas jam sehari, minyak pada gegelung dan bukan habuk, serta dulang saliran unit lama yang sudah dibaiki dua kali.",
    zh: "Acson 就是店铺里的卡式机 —— 一天开十二小时，盘管上积的是油不是灰，老机器的水盘已经修过两回。",
  },
  midea: {
    en: "Midea is the rental default here: fitted by the landlord, used hard, and carrying the cheap parts that make a repair worth doing — the outdoor board is the one that decides whether it is.",
    ms: "Midea ialah pilihan lalai untuk sewa di sini: dipasang tuan rumah, digunakan keras, dan membawa alat ganti murah yang menjadikan pembaikan berbaloi — papan luar yang menentukan sama ada ia berbaloi.",
    zh: "美的在这里是出租房的默认选择：房东装的、用得狠，零件便宜所以修得起 —— 值不值得，就看室外那块板。",
  },
  haier: {
    en: "Haier units here mostly came through chain stores and online, so they were hung by whoever was cheapest — which is why the first visit on one is usually about the installation rather than the machine.",
    ms: "Unit Haier di sini kebanyakannya datang melalui kedai rangkaian dan dalam talian, jadi ia digantung oleh yang paling murah — sebab itu lawatan pertama biasanya tentang pemasangan, bukan mesin.",
    zh: "这里的海尔多是从连锁店和网上买的，挂上去的是最便宜的那支队伍 —— 所以第一次上门，问题通常在安装，不在机器。",
  },
  hisense: {
    en: "Hisense arrived here in smaller numbers and through mixed channels, so the first job on one is confirming the model, the refrigerant and the voltage before anyone quotes a repair.",
    ms: "Hisense tiba di sini dalam jumlah lebih kecil dan melalui saluran bercampur, jadi kerja pertama ialah mengesahkan model, gas dan voltan sebelum sesiapa menyebut harga pembaikan.",
    zh: "Hisense 在这边数量不多、渠道也杂，所以第一件事是把型号、雪种和电压确认清楚，再谈维修报价。",
  },
  lg: {
    en: "LG is the condo brand that reads its own faults: the units here are young enough to still be under warranty, which makes reading the code before opening the panel more than a nicety.",
    ms: "LG ialah jenama kondominium yang membaca kerosakannya sendiri: unit di sini cukup baharu untuk masih dalam waranti, jadi membaca kod sebelum membuka panel bukan sekadar kemudahan.",
    zh: "LG 是那种会自己报码的公寓品牌：这里的机器还新，多数仍在保修期内 —— 所以开面板之前先读码，不只是讲究。",
  },
  samsung: {
    en: "Samsung's WindFree units are the newest population here, and the failures we meet are installation-shaped: charge against pipe length, and a diffuser that has never been washed through.",
    ms: "Unit WindFree Samsung ialah populasi terbaharu di sini, dan kerosakan yang kami temui berbentuk pemasangan: cas berbanding panjang paip, dan penyebar yang belum pernah dicuci.",
    zh: "三星 WindFree 是这里最新的一批机器，我们遇到的故障多是安装留下的：充填与管长不匹配、出风面从没洗透过。",
  },
  sharp: {
    en: "Sharp is a smaller population here, mostly in link houses and older condos, and the recurring cost is the ion module — which is why we quote it before it fails rather than after.",
    ms: "Sharp ialah populasi lebih kecil di sini, kebanyakannya di rumah teres dan kondominium lama, dan kos berulangnya ialah modul ion — sebab itu kami sebut harganya sebelum ia rosak.",
    zh: "夏普在这里数量不多，多在排屋和老公寓，反复花钱的是离子模块 —— 所以我们趁它还活着先报价。",
  },
  toshiba: {
    en: "Toshiba here is mostly ten to fifteen years old and still running, which says something: the repairs are capacitors and pans, and the units are worth keeping.",
    ms: "Toshiba di sini kebanyakannya berusia sepuluh hingga lima belas tahun dan masih berjalan, dan itu bermakna sesuatu: pembaikannya kapasitor dan dulang, dan unitnya wajar dikekalkan.",
    zh: "这里的东芝多半十到十五年机龄，还在跑 —— 这本身就说明问题：修的是电容和水盘，机器值得留。",
  },
  hitachi: {
    en: "Hitachi in these areas is shophouse and light-industrial equipment: R22 units that run all day, contactors that pit, and a compressor that outlives everything bolted to it.",
    ms: "Hitachi di kawasan ini ialah peralatan kedai dan industri ringan: unit R22 yang berjalan sepanjang hari, kontaktor yang berlekuk, dan kompresor yang hidup lebih lama daripada semua yang diskrukan padanya.",
    zh: "这些区域的日立是店铺和轻工业设备：全天开的 R22 机、烧坑的接触器，以及一台比身上所有螺栓都活得久的压缩机。",
  },
  york: {
    en: "York is the workhorse of the shop-lots and small offices here: simple, repairable, and usually on its second pan — which is the part that decides whether the unit is worth another year.",
    ms: "York ialah kuda kerja kedai dan pejabat kecil di sini: ringkas, boleh dibaiki, dan biasanya pada dulang kedua — itulah bahagian yang menentukan sama ada unit itu wajar setahun lagi.",
    zh: "约克是这里店铺和小办公室的老黄牛：结构简单、修得起，通常已经换过第二个水盘 —— 值不值得再撑一年，就看它。",
  },
  carrier: {
    en: "Carrier here means commercial cassettes and ducted splits over shop floors and offices, where a failed drain pump stops trading rather than inconveniencing a bedroom.",
    ms: "Carrier di sini bermaksud cassette komersial dan split bersalur di atas lantai kedai dan pejabat, di mana pam saliran yang rosak menghentikan perniagaan dan bukan sekadar menyusahkan bilik tidur.",
    zh: "这里的开利是店铺和办公室上方的商用卡式机与风管机 —— 排水泵一坏，停的是生意，不是一间卧室。",
  },
  gree: {
    en: "Gree arrived here on price, and the population is young and light: the common failures are the outdoor board and a fan bearing, both cheap enough that repair usually wins over replacement.",
    ms: "Gree tiba di sini atas faktor harga, dan populasinya muda serta ringan: kerosakan biasa ialah papan luar dan galas kipas, kedua-duanya cukup murah sehingga pembaikan biasanya menang.",
    zh: "格力是冲着价格来的，机龄轻、机身也轻：常见故障是室外板和风机轴承，两样都便宜，所以修通常比换划算。",
  },
  aux: {
    en: "AUX units here came mostly from online sellers, and the difficulty is not the machine but the part: we establish what exists before anyone promises a repair date.",
    ms: "Unit AUX di sini kebanyakannya daripada penjual dalam talian, dan kesukarannya bukan mesin tetapi alat ganti: kami pastikan apa yang ada sebelum sesiapa menjanjikan tarikh pembaikan.",
    zh: "这里的 AUX 多是网购来的，难的从来不是机器，是件：先确认有没有，才谈什么时候能修。",
  },
  tcl: {
    en: "TCL here is largely apartment handover stock and tenanted units, so the coil has often never been washed and the room sensor is already drifting.",
    ms: "TCL di sini sebahagian besarnya stok penyerahan apartmen dan unit sewa, jadi gegelungnya kerap belum pernah dicuci dan sensor biliknya sudah melayang.",
    zh: "这里的 TCL 多是交楼配套机和出租机，盘管往往一次没洗过，室温传感器已经在漂。",
  },
  "fujitsu-general": {
    en: "Fujitsu General is the quiet choice in the link houses and low-rise blocks here, installed to a better standard than most — which is why the failures we meet are drains and boards, not installs.",
    ms: "Fujitsu General ialah pilihan senyap di rumah teres dan blok rendah di sini, dipasang pada standard lebih baik daripada kebanyakan — sebab itu kerosakan yang kami temui ialah saliran dan papan, bukan pemasangan.",
    zh: "富士通将军是这里排屋和低层楼盘的低调选择，装得比多数品牌规矩 —— 所以我们碰到的故障是排水和电路板，不是安装。",
  },
  fujiaire: {
    en: "Fujiaire is budget-renovation stock here: simple electrics, parts on the shelf, and a run capacitor that has often been changed once already.",
    ms: "Fujiaire ialah stok pengubahsuaian bajet di sini: elektrik ringkas, alat ganti di rak, dan kapasitor jalan yang kerap sudah pernah diganti.",
    zh: "Fujiaire 是这里预算装修的常客：电路简单、零件就在货架上，运行电容往往已经换过一次。",
  },
  isonic: {
    en: "Isonic is the flat and small-office brand here: inexpensive, repairable, and decided almost entirely by how it was installed — the bracket and the drain matter more than the badge.",
    ms: "Isonic ialah jenama flat dan pejabat kecil di sini: murah, boleh dibaiki, dan hampir sepenuhnya ditentukan oleh cara ia dipasang — braket dan saliran lebih penting daripada jenama.",
    zh: "Isonic 是这里的组屋和小办公室品牌：便宜、修得起，结果几乎全看安装 —— 挂架和排水比牌子重要。",
  },
  "dunham-bush": {
    en: "Dunham-Bush is the locally made commercial plant in these areas: heavy, run all day, and failing mechanically — contactors, pumps, pans and belts rather than electronics.",
    ms: "Dunham-Bush ialah loji komersial buatan tempatan di kawasan ini: berat, berjalan sepanjang hari, dan gagal secara mekanikal — kontaktor, pam, dulang dan tali sawat, bukan elektronik.",
    zh: "Dunham-Bush 是这些区域本地制造的商用机组：机身重、全天跑，坏的是机械件 —— 接触器、泵、水盘、皮带，不是电子。",
  },
};

const COPY = {
  en: {
    crumb: "Brands",
    areaTitle: () => "The buildings this brand is fitted in here",
    areaTitleFallback: "The buildings this area is made of",
    issuesTitle: "What goes wrong first in this area",
    accessTitle: "Access rules we plan around",
    brandTitle: "What this brand's population looks like",
    priceTitle: "What it costs here",
    priceNote:
      "Prices are the same in every area and for every brand — capacity and unit type decide the figure, never the address or the badge.",
    priceList: "Full price list",
    includedFallback:
      "Servicing, chemical wash and installation are all quoted from the published table in writing.",
    faqTitle: "This brand, in this area — answered",
    otherBrands: (area: string) => `Other brands we work on in ${area}`,
    otherAreas: (brand: string) => `${brand} elsewhere in the valley`,
    quote: "Request a quotation",
    quoteNote:
      "The figure on the invoice is the figure agreed in writing. Nothing is added on the day without a quotation first.",
    servicesTitle: "Services for this brand",
    faultsTitle: "What fails first on this brand",
    partsTitle: "How parts for this brand reach a job here",
  },
  ms: {
    crumb: "Jenama",
    areaTitle: () => "Bangunan tempat jenama ini dipasang di sini",
    areaTitleFallback: "Bangunan yang membentuk kawasan ini",
    issuesTitle: "Apa yang rosak dahulu di kawasan ini",
    accessTitle: "Peraturan akses yang kami rancang",
    brandTitle: "Rupa populasi jenama ini",
    priceTitle: "Kosnya di sini",
    priceNote:
      "Harga sama di setiap kawasan dan untuk setiap jenama — kapasiti dan jenis unit menentukan angka, bukan alamat atau jenama.",
    priceList: "Senarai harga penuh",
    includedFallback:
      "Servis, cuci kimia dan pemasangan semuanya disebut secara bertulis daripada jadual yang diterbitkan.",
    faqTitle: "Jenama ini, di kawasan ini — dijawab",
    otherBrands: (area: string) => `Jenama lain yang kami kerjakan di ${area}`,
    otherAreas: (brand: string) => `${brand} di tempat lain di lembah ini`,
    quote: "Minta sebut harga",
    quoteNote:
      "Angka pada invois ialah angka yang dipersetujui secara bertulis. Tiada tambahan pada hari itu tanpa sebut harga dahulu.",
    servicesTitle: "Perkhidmatan untuk jenama ini",
    faultsTitle: "Apa yang rosak dahulu pada jenama ini",
    partsTitle: "Bagaimana alat ganti jenama ini sampai ke lokasi",
  },
  zh: {
    crumb: "品牌",
    areaTitle: () => "这个品牌在这一带的房子",
    areaTitleFallback: "这一带的房子",
    issuesTitle: "在这个区域，先坏的是什么",
    accessTitle: "我们会预先算好的进场条件",
    brandTitle: "这个品牌在这边的机器长什么样",
    priceTitle: "在这里的价格",
    priceNote: "每个区域、每个品牌价格都一样 —— 决定数字的是冷量和机型，不是地址，也不是牌子。",
    priceList: "完整价目表",
    includedFallback: "保养、化学清洗、安装，全部按公布价目表书面报价。",
    faqTitle: "这个品牌，在这个区域 —— 答疑",
    otherBrands: (area: string) => `${area}的其他品牌`,
    otherAreas: (brand: string) => `${brand} 在谷里的其他区域`,
    quote: "索取报价",
    quoteNote: "发票上的数字，就是书面谈定的数字。当天不加价，任何追加都先给报价。",
    servicesTitle: "这个品牌的服务",
    faultsTitle: "这个品牌先坏的是什么",
    partsTitle: "这个品牌的零件怎么到现场",
  },
} as const;

function hash(value: string): number {
  let h = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    h ^= value.charCodeAt(index);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function brandAreaHref(locale: Locale, areaSlug: string, brandSlug: string): string {
  return `${href(locale, "serviceAreas")}/${areaSlug}/${brandSlug}`;
}

export function brandAreaPairs(): { area: AreaContent; brand: BrandContent }[] {
  return publishedBrands.flatMap((brand) =>
    (BRAND_AREAS[brand.slug] ?? [])
      .map((slug) => getArea(slug))
      .filter((area): area is AreaContent => Boolean(area))
      .map((area) => ({ area, brand })),
  );
}

/** Brands written for one area, for the area page's chip block. */
export function brandsForArea(areaSlug: string): BrandContent[] {
  return publishedBrands.filter((brand) => (BRAND_AREAS[brand.slug] ?? []).includes(areaSlug));
}

/** Areas written for one brand, for the brand page's list. */
export function areasForBrand(brandSlug: string): AreaContent[] {
  return (BRAND_AREAS[brandSlug] ?? [])
    .map((slug) => getArea(slug))
    .filter((area): area is AreaContent => Boolean(area));
}

export function hasBrandAreas(brandSlug: string): boolean {
  return (BRAND_AREAS[brandSlug] ?? []).length > 0;
}

export interface BrandAreaCopy {
  h1: string;
  lead: string;
  brandTitle: string;
  brandParagraphs: string[];
  areaTitle: string;
  areaParagraphs: string[];
  issuesTitle: string;
  issues: { title: string; body: string }[];
  accessTitle: string;
  access: string[];
  faultsTitle: string;
  faults: { title: string; body: string }[];
  partsTitle: string;
  parts: string;
  priceTitle: string;
  priceRows: { label: string; price: string }[];
  priceNote: string;
  faqTitle: string;
  faqs: Faq[];
  otherBrands: { href: string; label: string }[];
  otherAreas: { href: string; label: string }[];
  services: { href: string; label: string }[];
}

export function brandAreaCopy(area: AreaContent, brand: BrandContent, locale: Locale): BrandAreaCopy {
  const c = COPY[locale];
  const seed = hash(`${area.slug}:${brand.slug}`);

  const h1 =
    locale === "zh"
      ? `${area.name.zh}的${brand.name}冷气`
      : locale === "ms"
        ? `Aircond ${brand.name} di ${area.name.ms}`
        : `${brand.name} air-cond in ${area.name.en}`;

  const priceRows = unitGroups("Normal Servicing")
    .filter((group) => group.unitType === "wall" || group.unitType === "cassette")
    .flatMap((group) =>
      group.rows.map((row) => ({
        label: `${unitTypeLabels[group.unitType][locale]} ${row.hp ?? ""}`.trim(),
        price: priceText(row),
      })),
    );

  const intro = area.intro?.[locale] ?? [];
  const chosen: string[] = [];
  for (let step = 0; step < 2 && intro.length; step += 1) {
    const paragraph = intro[(seed + step * 2) % intro.length];
    if (paragraph && !chosen.includes(paragraph)) chosen.push(paragraph);
  }
  if (chosen.length === 0 && intro[0]) chosen.push(intro[0]);

  const lead =
    locale === "zh"
      ? `${area.name.zh}的${brand.name}冷气，保养与清洗按公布价目表报价；${brand.summary.zh.split("。")[0]}。`
      : locale === "ms"
        ? `Aircond ${brand.name} di ${area.name.ms}, diservis dan dicuci pada kadar diterbitkan; ${brand.summary.ms.split(".")[0]}.`
        : `${brand.name} air-cond in ${area.name.en}, serviced and cleaned at the published rate — ${brand.summary.en.split(".")[0]}.`;

  const faqs: Faq[] =
    locale === "zh"
      ? [
          {
            question: `你们在${area.name.zh}做 ${brand.name} 吗？`,
            answer: `做。${area.name.zh}在我们的服务范围内，同一队人、同一份价目表。进场要看的是：${
              area.access?.zh?.[0]?.replace(/。$/, "") ?? "停车与门禁安排"
            }。`,
          },
          {
            question: `${area.name.zh}的 ${brand.name} 最常出什么问题？`,
            answer: `${area.localIssues?.zh?.[0] ?? "盘管积垢与排水堵塞"}。放到这个品牌身上，${BRAND_LOCAL[brand.slug]?.zh.split("，")[0] ?? "先看板再谈换零件"}。`,
          },
          {
            question: `${area.name.zh}的 ${brand.name} 保养多少钱？`,
            answer: `跟别的地方、别的品牌一样：按冷量按台计价，壁挂机 ${priceRows[0]?.price ?? ""} 起。价格不看地址，也不看牌子；变的是环境、机型和现场情况。`,
          },
        ]
      : locale === "ms"
        ? [
            {
              question: `Adakah anda mengendalikan ${brand.name} di ${area.name.ms}?`,
              answer: `Ya. ${area.name.ms} berada dalam liputan, dengan pasukan dan jadual harga yang sama. Yang menentukan lawatan ialah akses: ${
                area.access?.ms?.[0]?.replace(/\.$/, "") ?? "peraturan parkir dan lif bangunan"
              }.`,
            },
            {
              question: `Apa yang paling kerap rosak pada ${brand.name} di ${area.name.ms}?`,
              answer: `${area.localIssues?.ms?.[0] ?? "gegelung kotor dan saliran tersumbat"}. Pada jenama ini, ${BRAND_LOCAL[brand.slug]?.ms.split(",")[0] ?? "papan biasanya dituduh sebelum diuji"}.`,
            },
            {
              question: `Berapa kos servis ${brand.name} di ${area.name.ms}?`,
              answer: `Sama seperti di tempat lain dan untuk jenama lain: dikira setiap unit mengikut kapasiti, unit dinding bermula ${priceRows[0]?.price ?? ""}. Harga tidak mengikut alamat atau jenama; yang berubah ialah akses, jenis unit dan keadaan.`,
            },
          ]
        : [
            {
              question: `Do you work on ${brand.name} in ${area.name.en}?`,
              answer: `Yes — ${area.name.en} is inside the published coverage, with the same team and the same price table. What decides the visit is access: ${
                area.access?.en?.[0]?.replace(/\.$/, "") ?? "parking and lift rules at the building"
              }.`,
            },
            {
              question: `What usually fails on a ${brand.name} in ${area.name.en}?`,
              answer: `${area.localIssues?.en?.[0] ?? "A loaded coil and a blocked drain"}. On this brand specifically, ${BRAND_LOCAL[brand.slug]?.en.split(", ")[0] ?? "the board is blamed before it is tested"}.`,
            },
            {
              question: `What does ${brand.name} servicing cost in ${area.name.en}?`,
              answer: `The same as anywhere else and for any other brand: priced per unit by capacity, a wall-mounted unit from ${priceRows[0]?.price ?? ""}. The address and the badge do not change it; access, unit type and condition do.`,
            },
          ];

  return {
    h1,
    lead,
    brandTitle: c.brandTitle,
    brandParagraphs: [BRAND_LOCAL[brand.slug]?.[locale] ?? brand.summary[locale], brand.overview[locale][0] ?? ""].filter(
      Boolean,
    ),
    areaTitle: area.kind === "commercial" ? c.areaTitle() : c.areaTitleFallback,
    areaParagraphs: chosen,
    issuesTitle: c.issuesTitle,
    issues: (area.localIssues?.[locale] ?? []).slice(0, 3),
    accessTitle: c.accessTitle,
    access: area.access?.[locale] ?? [],
    faultsTitle: c.faultsTitle,
    faults: (brand.faults?.[locale] ?? []).slice(0, 3),
    partsTitle: c.partsTitle,
    parts: brand.parts?.[locale] ?? "",
    priceTitle: c.priceTitle,
    priceRows,
    priceNote: c.priceNote,
    faqTitle: c.faqTitle,
    faqs,
    otherBrands: brandsForArea(area.slug)
      .filter((entry) => entry.slug !== brand.slug)
      .slice(0, 3)
      .map((entry) => ({ href: brandAreaHref(locale, area.slug, entry.slug), label: entry.name })),
    otherAreas: areasForBrand(brand.slug)
      .filter((entry) => entry.slug !== area.slug)
      .map((entry) => ({ href: brandAreaHref(locale, entry.slug, brand.slug), label: entry.name[locale] })),
    services: [
      { href: `${href(locale, "brands")}/${brand.slug}`, label: `${brand.name}` },
      { href: href(locale, "servicing"), label: c.servicesTitle },
    ],
  };
}

/** Areas that exist in the data at all — used by the route guard. */
export function isPublishedArea(slug: string): boolean {
  return publishedAreas.some((area) => area.slug === slug);
}
