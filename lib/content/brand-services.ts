import type { BrandContent, Faq } from "@/lib/content/types";
import { publishedBrands } from "@/lib/content/brands";
import { services } from "@/lib/content";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { priceText, unitGroups, unitTypeLabels } from "@/lib/pricing";
import { areaServiceMeta, areaServiceSlug, type AreaServiceKey } from "@/lib/content/area-services";
import { errorCodeSlugs } from "@/lib/content/brand-error-codes";
import { NOTES_A } from "@/lib/content/brand-service-notes-a";
import { NOTES_B } from "@/lib/content/brand-service-notes-b";

/**
 * Brand × service — the third Wave 1 family.
 *
 * The page answers one question: what changes when this service is done on this
 * brand? The price does not change — the same approved rows are quoted for every
 * badge — so the page is built from the four things that *do* change:
 *
 *   1. the brand's own overview and its first two failure modes (~270 words,
 *      written by hand for that brand),
 *   2. a note on this service for this brand (~60 words, unique per pair — the
 *      coil coating, the drain pump, the flare work),
 *   3. the brand's parts and installation realities,
 *   4. the service's included and excluded list from the service page.
 *
 * The shared part is the smallest part. That is deliberate: a family where four
 * brands share 70 % of a page is four pages of the same text with a badge
 * swapped, which is exactly what the quality gate measures and blocks.
 */

export type BrandServiceKey = AreaServiceKey;

export const brandServiceKeys: BrandServiceKey[] = ["chemicalWash", "servicing", "installation"];

/** `/<brands-prefix>/<brand>/<service-leaf>` in the current language. */
export function brandServiceHref(locale: Locale, brandSlug: string, key: BrandServiceKey): string {
  return `${href(locale, "brands")}/${brandSlug}/${areaServiceSlug(locale, key)}`;
}

/**
 * The leaf, or null when the segment is not a service leaf in this language.
 *
 * The error-code leaf is checked first by the route, because `error-codes` is a
 * word and not a service leaf; the two never collide, but the order is stated so
 * a future leaf rename cannot silently shadow the code pages.
 */
export function matchBrandServiceSlug(locale: Locale, value: string): BrandServiceKey | null {
  if (value === errorCodeSlugs[locale]) return null;
  return brandServiceKeys.find((key) => areaServiceSlug(locale, key) === value) ?? null;
}

/**
 * A brand gets service pages only when there is a written note for every one of
 * the three services. The other brands on the site are published brand pages
 * without one; giving them a service page would produce four sections of shared
 * text and an empty paragraph where the brand-specific part should be, which is
 * the failure this family exists to avoid. Their notes are the next increment.
 */
export function brandServicePairs(): { brand: BrandContent; key: BrandServiceKey }[] {
  return publishedBrands
    .filter((brand) => Boolean(NOTES[brand.slug]))
    .flatMap((brand) => brandServiceKeys.map((key) => ({ brand, key })));
}

export function hasBrandServices(slug: string): boolean {
  return Boolean(NOTES[slug]);
}

/* ── Copy ─────────────────────────────────────────────────────────────────── */

interface ServiceModule {
  /** Heading over the brand note. */
  noteTitle: string;
  priceTitle: string;
  priceNote: string;
  includedTitle: string;
  excludedTitle: string;
  faultsTitle: string;
  partsTitle: string;
  installTitle: string;
  faqTitle: string;
  /** Three FAQs; the brand sentence is passed in so answers differ per brand. */
  faqs: (brand: BrandContent, locale: Locale, brandNote: string) => Faq[];
}

const h1 = (brand: BrandContent, locale: Locale, key: BrandServiceKey): string => {
  const name = brand.name;
  if (locale === "ms") {
    return key === "chemicalWash"
      ? `Cuci kimia aircond ${name}`
      : key === "servicing"
        ? `Servis aircond ${name}`
        : `Pemasangan aircond ${name}`;
  }
  if (locale === "zh") {
    return key === "chemicalWash"
      ? `${name} 空调化学清洗`
      : key === "servicing"
        ? `${name} 空调保养服务`
        : `${name} 空调安装`;
  }
  return key === "chemicalWash"
    ? `${name} chemical wash`
    : key === "servicing"
      ? `${name} air-cond servicing`
      : `${name} air-cond installation`;
};

const lead = (brand: BrandContent, locale: Locale, key: BrandServiceKey, price: string): string => {
  if (locale === "ms") {
    const what =
      key === "chemicalWash" ? "cuci kimia" : key === "servicing" ? "servis" : "pemasangan";
    return `${what[0].toUpperCase()}${what.slice(1)} untuk unit ${brand.name} di Lembah Klang — ${brand.summary.ms.split(".")[0]}. Harga sama untuk setiap jenama: ${price} untuk unit dinding. Sebut harga bertulis sebelum lawatan.`;
  }
  if (locale === "zh") {
    const what = key === "chemicalWash" ? "化学清洗" : key === "servicing" ? "保养" : "安装";
    return `${brand.name} 冷气的${what} —— ${brand.summary.zh.split("。")[0]}。价格不分品牌：壁挂机 ${price} 起，上门前书面报价。`;
  }
  const what =
    key === "chemicalWash" ? "chemical wash" : key === "servicing" ? "servicing" : "installation";
  return `${what[0].toUpperCase()}${what.slice(1)} for a ${brand.name} split in the Klang Valley — ${brand.summary.en.split(".")[0]}. The price is the same whatever the badge: ${price} for a wall-mounted unit, quoted in writing before the visit.`;
};

/** One paragraph per brand × service. This is the part that must not repeat. */
const NOTES_CORE: Record<string, Record<BrandServiceKey, Record<Locale, string>>> = {
  daikin: {
    chemicalWash: {
      en: "Daikin's wall splits put the blower wheel behind a single screw and a coil that is coated to shed water, so the wash is fast — but that coating is what a harsh alkaline cleaner strips, and a stripped coil comes back dirtier in half the time. We use a foaming coil cleaner and rinse at low pressure, and the wheel comes out rather than being sprayed in place.",
      ms: "Split dinding Daikin meletakkan roda blower di sebalik satu skru dan gegelung bersalut untuk menolak air, jadi cucian cepat — tetapi salutan itulah yang ditanggalkan pencuci beralkali kuat, dan gegelung yang hilang salutan kembali kotor dalam separuh masa. Kami guna pencuci berbuih dan bilas pada tekanan rendah, dan roda itu ditanggalkan, bukan disembur di tempatnya.",
      zh: "大金壁挂机的风轮藏在一颗螺丝后面，盘管带排水涂层，所以洗得快 —— 但强碱清洁剂洗掉的正是那层涂层，洗秃的盘管回来得更快、更脏。我们用发泡盘管清洁剂低压冲洗，风轮拆下来洗，而不是原位喷。",
    },
    servicing: {
      en: "A Daikin service is filter, blower and drain — and on the newer ranges the filter is a flat mesh with a separate fine filter clipped to it, both washed in water and neither with detergent. The trap most owners fall into is rinsing only the mesh: the fine filter is the one that decides how much dust reaches the coil.",
      ms: "Servis Daikin ialah penapis, blower dan saliran — dan pada julat baharu penapisnya jaringan rata dengan penapis halus berasingan yang diklip, kedua-duanya dibasuh dengan air dan bukan detergen. Perangkap biasa ialah hanya membilas jaringan: penapis halus itulah yang menentukan berapa banyak habuk sampai ke gegelung.",
      zh: "大金的保养就是滤网、风轮、排水 —— 新系列的滤网是平网加一片扣上去的细网，两片都用清水洗，都不用清洁剂。最常见的疏忽是只冲平网：决定多少灰尘能到盘管的，是那片细网。",
    },
    installation: {
      en: "Daikin is the most counterfeited split in Malaysia, so the installation starts before the bracket: the outdoor serial is checked against the box and the warranty card names the same number. R32 ranges run at higher pressure than the R22 units they replace, which makes the flare work — not the pipe length — the part of a Daikin install that fails first.",
      ms: "Daikin ialah split paling banyak ditiru di Malaysia, jadi pemasangan bermula sebelum braket: nombor siri unit luar disemak dengan kotak dan kad waranti menyatakan nombor yang sama. Julat R32 beroperasi pada tekanan lebih tinggi daripada unit R22 yang digantikan, jadi kerja flare — bukan panjang paip — bahagian pemasangan Daikin yang paling awal gagal.",
      zh: "大金是马来西亚被仿冒最多的分体机，所以安装从挂架之前就开始：室外机序列号与箱子核对，保修卡上的号码要一致。R32 系列压力比它替换掉的 R22 机器更高，所以最容易失败的环节是喇叭口，而不是管长。",
    },
  },
  panasonic: {
    chemicalWash: {
      en: "Panasonic's nanoe generator sits in the airflow path above the coil, and it is the one component a wash can destroy — it is unplugged and covered before any cleaner is sprayed, not after. The coil itself is denser than a Daikin's, which holds more dust per pass and makes a wash on a Panasonic feel more dramatic in the first week.",
      ms: "Penjana nanoe Panasonic berada dalam laluan aliran udara di atas gegelung, dan itulah komponen yang boleh dimusnahkan oleh cucian — ia dicabut dan ditutup sebelum pencuci disembur, bukan selepas. Gegelungnya lebih rapat daripada Daikin, jadi lebih banyak habuk tertahan setiap laluan dan kesan cucian pada Panasonic lebih ketara pada minggu pertama.",
      zh: "松下的 nanoe 发生器在盘管上方的风路上，也是清洗最容易弄坏的一个件 —— 要在喷任何清洁剂之前拔掉并遮住，不是之后。它的盘管比大金更密，每遍拦下的灰更多，所以松下洗完第一周的反差特别明显。",
    },
    servicing: {
      en: "Panasonic's own service routine is filter, then the econavi sensors — the human and brightness sensors behind the small window on the front panel. They are wiped, never sprayed, and a service that leaves them dusty gives you a unit that keeps deciding the room is empty and easing off.",
      ms: "Rutin servis Panasonic sendiri ialah penapis, kemudian sensor econavi — sensor kehadiran dan kecerahan di sebalik tetingkap kecil pada panel hadapan. Ia dilap, bukan disembur, dan servis yang membiarkannya berdebu menghasilkan unit yang terus menyangka bilik kosong lalu mengurangkan kuasa.",
      zh: "松下自己的保养顺序是滤网，然后 econavi 传感器 —— 面板小窗后面的“人体”和“亮度”两个探头。它们是擦的，不能喷；保养完还留灰，机器就会一直以为房间没人，自动降功率。",
    },
    installation: {
      en: "Panasonic's indoor units are longer than most, which decides bracket placement in a condo with a fixed ledge — the unit has to sit level with room on the drain side, and the extra length is often what turns a two-hour install into a three-hour one. The flare and the drain gradient decide the first month; the model decides nothing.",
      ms: "Unit dalaman Panasonic lebih panjang daripada kebanyakan, dan itu menentukan kedudukan braket di kondominium dengan birai tetap — unit mesti duduk rata dengan ruang di sebelah saliran, dan panjang tambahan itulah yang kerap menjadikan pemasangan dua jam menjadi tiga jam. Flare dan kecerunan saliran menentukan bulan pertama; model tidak menentukan apa-apa.",
      zh: "松下室内机比多数品牌长，这在有固定窗台的单位里直接决定挂架位置 —— 机器要摆平、排水侧要留空间，多出来的长度常常把两小时的安装变成三小时。决定第一个月的是喇叭口和排水坡度，不是型号。",
    },
  },
  mitsubishi: {
    chemicalWash: {
      en: "On a Mitsubishi Electric cassette the wash is really two jobs: the coil and blower, and the drain pump well — the pump sits in a shallow sump that collects the same film as the coil, and a cassette that has been washed but not pumped out smells again within weeks. On the wall splits the i-see sensor is masked before anything is sprayed.",
      ms: "Pada cassette Mitsubishi Electric, cucian sebenarnya dua kerja: gegelung dan blower, serta telaga pam saliran — pam itu duduk dalam lopak cetek yang mengumpul filem sama seperti gegelung, dan cassette yang dicuci tetapi pamnya tidak dibersihkan akan berbau semula dalam beberapa minggu. Pada split dinding, sensor i-see ditutup sebelum semburan.",
      zh: "三菱电机的卡式机，清洗其实是两件事：盘管和风轮，以及排水泵槽 —— 泵躺在一个浅槽里，攒的油膜跟盘管一样，只洗盘管不冲泵槽，几周后又臭。壁挂机则要先遮住 i-see 探头再喷。",
    },
    servicing: {
      en: "Mitsubishi Electric splits take a two-piece filter, and the second piece is the one owners never find. The service also checks the vane and louvre movement — a stepper motor that has lost a step shows up as a vane that stops mid-travel, not as an error code, and it is the kind of thing that is obvious in a service and invisible in daily use.",
      ms: "Split Mitsubishi Electric menggunakan penapis dua keping, dan kepingan kedua itulah yang pemilik tidak pernah jumpa. Servis juga memeriksa pergerakan vane dan louvre — motor stepper yang hilang satu langkah muncul sebagai vane yang berhenti di tengah, bukan sebagai kod ralat, dan itulah perkara yang jelas semasa servis tetapi tidak kelihatan dalam penggunaan harian.",
      zh: "三菱电机的滤网是两片，第二片车主几乎永远找不到。保养也会看导风板行程 —— 步进电机丢步的表现是导风板走到一半停住，不报故障码，这种事保养时才看得出来，日常用根本察觉不到。",
    },
    installation: {
      en: "Mitsubishi Electric publishes a pipe-length and elevation limit per range, and installing past it is the most common way a good unit is made to look like a bad one — the compressor works harder, the suction pressure sits low and the unit ices at the flare. Cassette installs also need the drain lift height respected; a pump asked to lift more than its rating will fail inside a year.",
      ms: "Mitsubishi Electric menerbitkan had panjang paip dan ketinggian bagi setiap julat, dan memasang melebihi had itu ialah cara paling biasa unit baik kelihatan buruk — kompresor bekerja lebih kuat, tekanan sedutan rendah dan unit berais pada flare. Pemasangan cassette juga perlu mematuhi ketinggian angkat saliran; pam yang diminta mengangkat melebihi kadarnya akan gagal dalam setahun.",
      zh: "三菱电机每个系列都公布管长与落差上限，装超了就是把好机器做出坏名声最常见的方式 —— 压缩机吃力、吸气压力偏低、喇叭口结冰。卡式机还要守住排水扬程，让泵抬超过额定高度，一年内必坏。",
    },
  },
  acson: {
    chemicalWash: {
      en: "Acson is the cassette you find in a shop-lot that runs twelve hours a day, and the loading is grease rather than dust — it needs the coil foamed twice and the drain pan scraped, not just flushed. The blower wheel on the older ranges is a pressed metal type that holds film in the blade roots, so it is soaked rather than wiped.",
      ms: "Acson ialah cassette yang anda jumpa di kedai yang beroperasi dua belas jam sehari, dan bebannya minyak, bukan habuk — gegelung perlu dibuih dua kali dan dulang dikikis, bukan sekadar dibilas. Roda blower pada julat lama ialah jenis logam tekan yang menyimpan filem di pangkal bilah, jadi ia direndam, bukan dilap.",
      zh: "Acson 就是店铺里一天开十二小时那台卡式机，积的是油不是灰 —— 盘管要打两遍泡沫，水盘要刮，不是冲一下就行。旧系列的风轮是冲压金属的，油膜藏在叶根，得泡，不是擦。",
    },
    servicing: {
      en: "An Acson service is a short job done properly: filter, blower, drain, and a check of the flare connections that the same shop-lot installer made years ago. Because the parts are inexpensive and widely stocked, the temptation is to replace rather than clean — and on the wall splits the fan motor and capacitor are the two that are worth testing before either is swapped.",
      ms: "Servis Acson ialah kerja pendek yang dibuat dengan betul: penapis, blower, saliran, dan pemeriksaan sambungan flare yang dipasang pemasang kedai yang sama bertahun lalu. Kerana alat gantinya murah dan mudah didapati, godaannya ialah mengganti dan bukan mencuci — dan pada split dinding, motor kipas serta kapasitor ialah dua yang wajar diuji sebelum ditukar.",
      zh: "Acson 的保养是短工但要做得对：滤网、风轮、排水，再查一遍当年店里师傅做的喇叭口。因为零件便宜又好找，很容易一换百了 —— 壁挂机上，风机马达和电容这两个在换之前值得先测。",
    },
    installation: {
      en: "Acson units are usually the budget line in a renovation, which puts the entire result on the installation: the bracket, the pipe route and the drain fall. The one thing worth insisting on is the drain — the pans on the older cassettes are shallow, and a fall measured by eye is the reason a shop-lot ceiling stains six months after a new unit goes in.",
      ms: "Unit Acson biasanya pilihan bajet dalam pengubahsuaian, jadi seluruh hasilnya bergantung pada pemasangan: braket, laluan paip dan kecerunan saliran. Satu perkara yang wajar ditekankan ialah saliran — dulang pada cassette lama cetek, dan kecerunan yang diagak dengan mata itulah sebab siling kedai berbekas enam bulan selepas unit baharu dipasang.",
      zh: "装修里 Acson 通常是预算档，结果全压在安装上：挂架、走管、排水坡。唯一要盯死的是排水 —— 旧卡式机水盘浅，坡度靠目测，就是新机装好半年后店铺天花板泛黄的原因。",
    },
  },
};

/** Every brand with a written note for all three services. */
const NOTES: Record<string, Record<BrandServiceKey, Record<Locale, string>>> = {
  ...NOTES_CORE,
  ...NOTES_A,
  ...NOTES_B,
};

const MODULES: Record<BrandServiceKey, Record<Locale, ServiceModule>> = {
  chemicalWash: {
    en: {
      noteTitle: "What this wash has to get right on this brand",
      priceTitle: "Chemical wash price — same on every brand",
      priceNote:
        "Published rates per unit by capacity. The badge on the machine never changes the figure; access and unit type do.",
      includedTitle: "Included",
      excludedTitle: "Never included",
      faultsTitle: "What usually goes wrong first, and what the wash prevents",
      partsTitle: "Parts, if something does fail",
      installTitle: "Not what this visit is for",
      faqTitle: "Chemical wash on this brand — answered",
      faqs: (brand, _locale, note) => [
        {
          question: `Does a chemical wash cost more on a ${brand.name}?`,
          answer: `No. The wash is priced per unit by capacity, not by brand — a wall-mounted unit is the same figure whether it carries this badge or another. What can change the total is access: a cassette needs a ladder and a second pair of hands, and a unit behind a grille or above a stairwell is quoted after we have seen it.`,
        },
        {
          question: `Can a wash damage a ${brand.name} coil or its electronics?`,
          answer: `${note.split(". ")[0]}. That is what the procedure is built around: the cleaner is chosen for the coil, the rinse is low-pressure, and anything sensitive in the airflow path is masked before a spray bottle is opened.`,
        },
        {
          question: `How often does a ${brand.name} in Kuala Lumpur need it?`,
          answer: `Every 9–12 months for a bedroom unit and 6–9 months for one that runs most of the day — the brand changes how the coil loads, not whether it loads. The tell is the vent: a smell on start-up or a drop in airflow means the coil and wheel are already carrying film, and waiting until next year costs electricity in the meantime.`,
        },
      ],
    },
    ms: {
      noteTitle: "Apa yang cucian ini perlu betulkan pada jenama ini",
      priceTitle: "Harga cuci kimia — sama pada setiap jenama",
      priceNote:
        "Kadar diterbitkan setiap unit mengikut kapasiti. Jenama pada mesin tidak mengubah angka; akses dan jenis unit yang mengubahnya.",
      includedTitle: "Termasuk",
      excludedTitle: "Tidak pernah termasuk",
      faultsTitle: "Apa yang biasanya rosak dahulu, dan apa yang cucian elakkan",
      partsTitle: "Alat ganti, jika ada yang gagal",
      installTitle: "Bukan tujuan lawatan ini",
      faqTitle: "Cuci kimia pada jenama ini — dijawab",
      faqs: (brand, _locale, note) => [
        {
          question: `Adakah cuci kimia lebih mahal pada ${brand.name}?`,
          answer: `Tidak. Cucian dikira setiap unit mengikut kapasiti, bukan mengikut jenama — unit dinding angka yang sama sama ada ia berjenama ini atau lain. Yang boleh mengubah jumlah ialah akses: cassette perlu tangga dan dua orang, dan unit di sebalik gril atau di atas tangga disebut selepas kami melihatnya.`,
        },
        {
          question: `Bolehkah cucian merosakkan gegelung atau elektronik ${brand.name}?`,
          answer: `${note.split(". ")[0]}. Itulah asas prosedurnya: pencuci dipilih mengikut gegelung, bilasan bertekanan rendah, dan apa-apa yang sensitif dalam laluan udara ditutup sebelum botol semburan dibuka.`,
        },
        {
          question: `Berapa kerap ${brand.name} di Kuala Lumpur memerlukannya?`,
          answer: `Setiap 9–12 bulan untuk unit bilik tidur dan 6–9 bulan untuk unit yang berjalan hampir sepanjang hari — jenama mengubah cara gegelung dimuatkan, bukan sama ada ia dimuatkan. Tandanya pada penyembur: bau semasa dihidupkan atau aliran udara menurun bermakna gegelung dan roda sudah berfilem.`,
        },
      ],
    },
    zh: {
      noteTitle: "这个品牌的清洗，难点在哪",
      priceTitle: "化学清洗价格 —— 每个品牌一样",
      priceNote: "按冷量公布的每台价格。机器上的牌子从不改变数字，改变数字的是安装环境和机型。",
      includedTitle: "包含",
      excludedTitle: "从不包含",
      faultsTitle: "这个品牌先坏什么，清洗挡掉了什么",
      partsTitle: "真的坏了，零件怎么来",
      installTitle: "这趟上门不做什么",
      faqTitle: "这个品牌的化学清洗 —— 答疑",
      faqs: (brand, _locale, note) => [
        {
          question: `${brand.name} 化学清洗会贵一点吗？`,
          answer: `不会。清洗按冷量按台计价，不分品牌 —— 壁挂机不管是这个牌子还是别的，数字一样。能改变总价的是环境：卡式机要梯子和两个人，藏在格栅后或楼梯上方的机器，看过现场再报。`,
        },
        {
          question: `清洗会不会伤 ${brand.name} 的盘管或电路？`,
          answer: `${note.split("。")[0]}。流程就是围绕这一点设计的：清洁剂按盘管来选，冲洗低压，风路上怕水怕药的部件先遮住再开喷壶。`,
        },
        {
          question: `吉隆坡的 ${brand.name} 多久洗一次？`,
          answer: `卧室机 9–12 个月，开一整天的 6–9 个月 —— 品牌决定盘管怎么积，不决定要不要积。看风口就知道：一开就有味，或者风量明显变小，盘管和风轮已经在带膜了。`,
        },
      ],
    },
  },
  servicing: {
    en: {
      noteTitle: "What a service covers on this brand",
      priceTitle: "Servicing price — same on every brand",
      priceNote:
        "Published rates per unit. A service is a clean and a set of checks, not a repair; anything found is quoted separately before work starts.",
      includedTitle: "Included",
      excludedTitle: "Never included",
      faultsTitle: "What the check list is looking for on this brand",
      partsTitle: "Parts, if something does fail",
      installTitle: "If the fault is the installation",
      faqTitle: "Servicing this brand — answered",
      faqs: (brand, _locale, note) => [
        {
          question: `Is a service on a ${brand.name} the same price as other brands?`,
          answer: `Yes — priced per unit by capacity, and the same team does it. What differs is the time: a cassette takes longer than a wall unit, and a ${brand.name} cassette with a drain pump takes longer again because the pump well is part of the job.`,
        },
        {
          question: `What does a service actually do on a ${brand.name}?`,
          answer: `${note.split(". ")[0]}. Alongside that: filters washed, blower wiped, drain checked for fall and flow, gas pressures read at the service port, and electrical connections checked for heat at the terminals.`,
        },
        {
          question: `My ${brand.name} was serviced and it still is not cold. Why?`,
          answer: `Because a service cleans; it does not add refrigerant or repair a board. If the airflow is good and the vent is only mildly cool, the next step is a pressure reading, not another service — and that is a different job with a different price, quoted after the reading rather than before.`,
        },
      ],
    },
    ms: {
      noteTitle: "Apa yang servis liputi pada jenama ini",
      priceTitle: "Harga servis — sama pada setiap jenama",
      priceNote:
        "Kadar diterbitkan setiap unit. Servis ialah cucian dan satu set pemeriksaan, bukan pembaikan; apa-apa yang ditemui disebut berasing sebelum kerja bermula.",
      includedTitle: "Termasuk",
      excludedTitle: "Tidak pernah termasuk",
      faultsTitle: "Apa yang senarai pemeriksaan cari pada jenama ini",
      partsTitle: "Alat ganti, jika ada yang gagal",
      installTitle: "Jika kerosakan berpunca daripada pemasangan",
      faqTitle: "Servis jenama ini — dijawab",
      faqs: (brand, _locale, note) => [
        {
          question: `Adakah servis ${brand.name} sama harganya dengan jenama lain?`,
          answer: `Ya — dikira setiap unit mengikut kapasiti, dan pasukan yang sama membuatnya. Yang berbeza ialah masa: cassette lebih lama daripada unit dinding, dan cassette ${brand.name} dengan pam saliran lebih lama lagi kerana telaga pam itu sebahagian daripada kerja.`,
        },
        {
          question: `Apa sebenarnya servis buat pada ${brand.name}?`,
          answer: `${note.split(". ")[0]}. Selain itu: penapis dibasuh, blower dilap, saliran diperiksa kecerunan dan alirannya, tekanan gas dibaca di port servis, dan sambungan elektrik diperiksa kepanasan pada terminal.`,
        },
        {
          question: `${brand.name} saya sudah diservis tetapi masih tidak sejuk. Kenapa?`,
          answer: `Kerana servis mencuci; ia tidak menambah gas atau membaiki papan. Jika aliran udara baik dan penyembur hanya sederhana sejuk, langkah seterusnya ialah bacaan tekanan, bukan servis lagi — dan itu kerja berbeza dengan harga berbeza, disebut selepas bacaan.`,
        },
      ],
    },
    zh: {
      noteTitle: "这个品牌的保养，做到哪里",
      priceTitle: "保养价格 —— 每个品牌一样",
      priceNote: "按台公布的价格。保养是清洗加一套检查，不是维修；查出问题另行报价，开工前说清楚。",
      includedTitle: "包含",
      excludedTitle: "从不包含",
      faultsTitle: "检查单在这个品牌上找什么",
      partsTitle: "真的坏了，零件怎么来",
      installTitle: "如果问题出在安装",
      faqTitle: "这个品牌的保养 —— 答疑",
      faqs: (brand, _locale, note) => [
        {
          question: `${brand.name} 保养跟别的品牌一个价吗？`,
          answer: `一样 —— 按冷量按台计价，同一队人做。差的是时间：卡式机比壁挂机久，${brand.name} 带排水泵的卡式机更久，因为泵槽本来就属于这趟活。`,
        },
        {
          question: `${brand.name} 保养到底做什么？`,
          answer: `${note.split("。")[0]}。除此之外：洗滤网、擦风轮、查排水坡度与出水、在检修口读压力、摸端子看有没有发热。`,
        },
        {
          question: `我的 ${brand.name} 刚保养过，还是不冷，为什么？`,
          answer: `因为保养是清洗，不补雪种、不修板。风量正常、出风口只是微凉的话，下一步是上表读压力，不是再做一次保养 —— 那是另一个活、另一个价，读完再报。`,
        },
      ],
    },
  },
  installation: {
    en: {
      noteTitle: "What this installation has to get right on this brand",
      priceTitle: "Installation price — same on every brand",
      priceNote:
        "Published rates per unit, standard back-to-back installation. Extra copper, brackets and long pipe runs are quoted from the published line before anything is added.",
      includedTitle: "Included in a standard install",
      excludedTitle: "Never included",
      faultsTitle: "Which failures come back to the install, not the unit",
      partsTitle: "Parts and warranty on this brand",
      installTitle: "Why the brand matters here",
      faqTitle: "Installing this brand — answered",
      faqs: (brand, _locale, note) => [
        {
          question: `Is installing a ${brand.name} more expensive than another brand?`,
          answer: `No — the installation is priced per unit by capacity and by how far the pipe has to run, not by the badge. A ${brand.name} is not heavier or harder to hang than its equivalents; what changes the price is the route, the bracket and the extra copper.`,
        },
        {
          question: `What does the installer have to get right on a ${brand.name}?`,
          answer: `${note.split(". ")[0]}. That is the difference between a unit that lasts ten years and one that is back in eighteen months.`,
        },
        {
          question: `Does the ${brand.name} warranty depend on who installs it?`,
          answer: `Yes, and it is the clause owners read last. The manufacturer's warranty assumes an installation to its own standard — correct flare torque, a vacuum rather than a flush, and a drain with fall. Keep the installation invoice: without it, a warranty claim on a compressor is a conversation rather than a repair.`,
        },
      ],
    },
    ms: {
      noteTitle: "Apa yang pemasangan ini perlu betulkan pada jenama ini",
      priceTitle: "Harga pemasangan — sama pada setiap jenama",
      priceNote:
        "Kadar diterbitkan setiap unit, pemasangan standard belakang-ke-belakang. Tembaga tambahan, braket dan laluan paip panjang disebut pada baris diterbitkan sebelum ditambah.",
      includedTitle: "Termasuk dalam pemasangan standard",
      excludedTitle: "Tidak pernah termasuk",
      faultsTitle: "Kerosakan mana yang berpunca daripada pemasangan, bukan unit",
      partsTitle: "Alat ganti dan waranti jenama ini",
      installTitle: "Kenapa jenama penting di sini",
      faqTitle: "Memasang jenama ini — dijawab",
      faqs: (brand, _locale, note) => [
        {
          question: `Adakah memasang ${brand.name} lebih mahal daripada jenama lain?`,
          answer: `Tidak — pemasangan dikira setiap unit mengikut kapasiti dan sejauh mana paip perlu dijalankan, bukan mengikut jenama. ${brand.name} tidak lebih berat atau lebih sukar digantung daripada setaranya; yang mengubah harga ialah laluan, braket dan tembaga tambahan.`,
        },
        {
          question: `Apa yang pemasang perlu betulkan pada ${brand.name}?`,
          answer: `${note.split(". ")[0]}. Itulah beza antara unit yang bertahan sepuluh tahun dan unit yang kembali dalam lapan belas bulan.`,
        },
        {
          question: `Adakah waranti ${brand.name} bergantung pada siapa yang memasang?`,
          answer: `Ya, dan itulah klausa yang pemilik baca paling akhir. Waranti pengeluar menganggap pemasangan mengikut standardnya — tork flare betul, vakum dan bukan bilasan, dan saliran berkecerunan. Simpan invois pemasangan: tanpanya, tuntutan waranti kompresor menjadi perbualan, bukan pembaikan.`,
        },
      ],
    },
    zh: {
      noteTitle: "这个品牌的安装，必须做对什么",
      priceTitle: "安装价格 —— 每个品牌一样",
      priceNote:
        "按台公布的标准背靠背安装价格。加长铜管、挂架、超长走管按公布价另计，加之前先讲清。",
      includedTitle: "标准安装包含",
      excludedTitle: "从不包含",
      faultsTitle: "哪些故障要算在安装头上，而不是机器",
      partsTitle: "这个品牌的零件与保修",
      installTitle: "为什么这里品牌有关",
      faqTitle: "装这个品牌 —— 答疑",
      faqs: (brand, _locale, note) => [
        {
          question: `装 ${brand.name} 会比别的品牌贵吗？`,
          answer: `不会 —— 安装按冷量按台、按要走多远的管来算，不看牌子。${brand.name} 不比同级机重，也不更难挂；改变价格的是走管路线、挂架和加长铜管。`,
        },
        {
          question: `装 ${brand.name}，师傅必须做对什么？`,
          answer: `${note.split("。")[0]}。这就是一台用十年和一台十八个月就回来的区别。`,
        },
        {
          question: `${brand.name} 的保修，跟谁装有关吗？`,
          answer: `有关，而且是车主最后才读到的那一条。厂方保修默认安装符合它的标准 —— 喇叭口扭矩对、抽真空而不是吹一通、排水有坡度。安装发票要留着：没有它，压缩机保修就只是一场对话。`,
        },
      ],
    },
  },
};

export interface BrandServiceCopy {
  h1: string;
  lead: string;
  noteTitle: string;
  note: string;
  faultsTitle: string;
  faults: { title: string; body: string }[];
  partsTitle: string;
  parts: string;
  installTitle: string;
  install: string;
  priceTitle: string;
  priceRows: { label: string; price: string }[];
  priceNote: string;
  includedTitle: string;
  included: string[];
  excludedTitle: string;
  excluded: string[];
  faqTitle: string;
  faqs: Faq[];
  serviceName: string;
  serviceHref: string;
}

export function brandServiceCopy(
  brand: BrandContent,
  key: BrandServiceKey,
  locale: Locale,
): BrandServiceCopy {
  const meta = areaServiceMeta[key];
  const block = MODULES[key][locale];
  const note = NOTES[brand.slug]?.[key]?.[locale] ?? "";

  const priceRows = unitGroups(meta.category)
    .filter((group) => group.unitType === "wall" || group.unitType === "cassette")
    .flatMap((group) =>
      group.rows.map((row) => ({
        label: `${unitTypeLabels[group.unitType][locale]} ${row.hp ?? ""}`.trim(),
        price: priceText(row),
      })),
    );

  const service = services.find((entry) => entry.route === meta.route);
  const wallRow = priceRows[0]?.price ?? "";

  return {
    h1: h1(brand, locale, key),
    lead: lead(brand, locale, key, wallRow),
    noteTitle: block.noteTitle,
    note,
    faultsTitle: block.faultsTitle,
    faults: brand.faults[locale].slice(0, 2),
    partsTitle: block.partsTitle,
    parts: brand.parts[locale],
    installTitle: block.installTitle,
    install: brand.installation[locale],
    priceTitle: block.priceTitle,
    priceRows,
    priceNote: block.priceNote,
    includedTitle: block.includedTitle,
    included: service?.includes[locale] ?? [],
    excludedTitle: block.excludedTitle,
    excluded: service?.excludes[locale] ?? [],
    faqTitle: block.faqTitle,
    faqs: block.faqs(brand, locale, note),
    serviceName: service?.name[locale] ?? "",
    serviceHref: href(locale, meta.route),
  };
}
