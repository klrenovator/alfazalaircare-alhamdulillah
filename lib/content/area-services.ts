import type { AreaContent, Faq } from "@/lib/content/types";
import { publishedAreas } from "@/lib/content/areas";
import { services } from "@/lib/content";
import { href, routes } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import { categoryLabels, priceText, unitGroups, unitTypeLabels } from "@/lib/pricing";

/**
 * Area × service — the first Wave 1 family.
 *
 * The page is not a template with the town name substituted. It is assembled
 * from three things that already exist and were written by a human for this
 * exact area: the area's own intro paragraphs, its local fault list, and its
 * access rules. The service half contributes what that service is, what it
 * includes and what it costs — the same figures the service page publishes.
 *
 * What makes 91 × 3 pages different from each other, in order of weight:
 *   1. two of the area's intro paragraphs (~200 words, unique per area),
 *   2. two of its local faults (~90 words, chosen by service relevance),
 *   3. its access rules and building mix (~60 words),
 *   4. a service-specific paragraph that names the area and its region.
 *
 * The service paragraph is deliberately the shortest part. A page that is 60 %
 * shared boilerplate with a page in the next town is the failure mode this
 * family is supposed to avoid, and the quality gate measures exactly that.
 */

export type AreaServiceKey = "chemicalWash" | "servicing" | "installation";

/** Cost-first order: the wash is the most searched of the three. */
export const areaServiceKeys: AreaServiceKey[] = ["chemicalWash", "servicing", "installation"];

/** Which price category each page quotes, and which service page it mirrors. */
export const areaServiceMeta: Record<
  AreaServiceKey,
  { route: "chemicalWash" | "servicing" | "installation"; category: string }
> = {
  chemicalWash: { route: "chemicalWash", category: "Chemical Wash" },
  servicing: { route: "servicing", category: "Normal Servicing" },
  installation: { route: "installation", category: "New Installation" },
};

export function isAreaServiceKey(value: string): value is AreaServiceKey {
  return (areaServiceKeys as string[]).includes(value);
}

/**
 * The leaf of the service route: `services/chemical-wash` → `chemical-wash`.
 *
 * `routes.chemicalWash` holds the full path of the service page in each
 * language, because that page sits under `/services`. An area × service page
 * nests the leaf under the area instead, so the parent segment is dropped here
 * rather than being repeated inside the URL.
 */
export function areaServiceSlug(locale: Locale, key: AreaServiceKey): string {
  const parts = routes[key][locale].split("/");
  return parts[parts.length - 1];
}

/** `/<areas-prefix>/<area-slug>/<service-leaf>` in the current language. */
export function areaServiceHref(locale: Locale, areaSlug: string, key: AreaServiceKey): string {
  return `${href(locale, "serviceAreas")}/${areaSlug}/${areaServiceSlug(locale, key)}`;
}

/** Every published combination, for `generateStaticParams` and the sitemap. */
export function areaServicePairs(): { area: AreaContent; key: AreaServiceKey }[] {
  return publishedAreas.flatMap((area) =>
    areaServiceKeys.map((key) => ({ area, key })),
  );
}

function hash(value: string): number {
  let h = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    h ^= value.charCodeAt(index);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/* ── Copy ─────────────────────────────────────────────────────────────────── */

interface ServiceCopy {
  /** Page h1. Names the service and the area. */
  h1: (area: AreaContent, locale: Locale) => string;
  /** One-sentence answer under the h1 and inside the meta description. */
  lead: (area: AreaContent, locale: Locale) => string;
  /** Heading over the service paragraph. */
  angleTitle: string;
  /** Two service paragraphs; the second varies by area so siblings diverge. */
  angle: (area: AreaContent, locale: Locale, pick: number) => string[];
  /** Heading over the area material. */
  areaTitle: string;
  /** Heading over the local faults. */
  issuesTitle: string;
  /** Heading over the access rules. */
  accessTitle: string;
  priceTitle: string;
  priceNote: string;
  includedTitle: string;
  excludedTitle: string;
  faqTitle: string;
  faqs: (area: AreaContent, locale: Locale, pick: number) => Faq[];
}

const COPY: Record<AreaServiceKey, Record<Locale, ServiceCopy>> = {
  chemicalWash: {
    en: {
      h1: (area) => `Chemical wash in ${area.name.en}`,
      lead: (area) =>
        `Chemical wash in ${area.name.en}, ${area.region.en} — coil and blower wheel cleaned with the unit's own drain pan flushed, from the published rate for your unit size. Quoted in writing before the visit.`,
      angleTitle: "What a chemical wash does that a normal service does not",
      angle: (area, _locale, pick) => [
        `A normal service washes the filter and blows through the coil. A chemical wash takes the blower wheel out, cleans the coil with a foaming coil cleaner and flushes the drain pan and drain line, because the loading in ${area.name.en} is not dust — it is a film of oil, skin and mould that has bonded to the aluminium and will not shift with water alone.`,
        pick % 2 === 0
          ? `That matters most where the unit runs long hours. In ${area.name.en} the wash is usually booked because of a smell, a unit that runs but never gets properly cold, or a tenant moving in — three complaints that a rinse cannot fix, and one that a wash fixes in a single visit rather than two.`
          : `Where a unit in ${area.name.en} has been washed on schedule the coil stays silver and the wash is short. Where it has not, expect the blower wheel to be the real problem: a wheel carrying half a millimetre of film moves noticeably less air, and that shows up as a unit that is cold at the vent and warm in the room.`,
      ],
      areaTitle: "The buildings this wash is written for",
      issuesTitle: "Why units here need it sooner than the manual says",
      accessTitle: "Access rules we plan around",
      priceTitle: "Chemical wash price by unit size",
      priceNote:
        "Published rates per unit, before any quantity discount. Bulk washes are quoted separately from five units up.",
      includedTitle: "Included in the price",
      excludedTitle: "Never included",
      faqTitle: "Chemical wash in the area — answered",
      faqs: (area, _locale, pick) => [
        {
          question: `How much is a chemical wash in ${area.name.en}?`,
          answer: `The same figure as anywhere else in ${area.region.en}: it is priced per unit by capacity, not by address. A wall-mounted unit starts at RM 160 and a ceiling cassette at RM 190; the exact row is shown in the table above, and extras such as copper or a bracket are quoted from the published rate before anything is added.`,
        },
        {
          question: `How long does a wash take on a unit in ${area.name.en}?`,
          answer: `Roughly 60–90 minutes per unit once access is sorted. In ${area.name.en} that access is the variable: ${
            area.access?.["en"]?.[0]?.replace(/\.$/, "") ??
            "lift and parking rules at the building decide the start time"
          }. Book the slot around that and the job itself is predictable.`,
        },
        {
          question: pick % 2 === 0
            ? `How often should a unit in ${area.name.en} be washed?`
            : `Why does a unit in ${area.name.en} smell even after a service?`,
          answer: pick % 2 === 0
            ? `Every 9–12 months for a bedroom unit, and every 6–9 months for a unit that runs most of the day in ${area.name.en}. The tell is not the calendar: if the vent smells when it starts, or the airflow has dropped noticeably, the coil is already loaded and waiting costs electricity rather than saving it.`
            : `Because a normal service does not reach the blower wheel or the drain pan. The smell is the film on the wheel and the standing water in the pan, and both are what a chemical wash removes. If a service was done recently and the smell is back, the wash was a rinse.`,
        },
        {
          question: `Do you cover ${area.name.en} and the surrounding areas?`,
          answer: `Yes — ${area.name.en} is inside the published coverage, and the same team works the neighbouring areas on the same rate. Visits are booked ahead from one base, so there is no branch premium and no travel line on the invoice.`,
        },
      ],
    },
    ms: {
      h1: (area) => `Cuci kimia di ${area.name.ms}`,
      lead: (area) =>
        `Cuci kimia di ${area.name.ms}, ${area.region.ms} — gegelung dan roda blower dicuci dan dulang saliran dibilas, pada kadar diterbitkan mengikut saiz unit. Sebut harga bertulis sebelum lawatan.`,
      angleTitle: "Apa yang cuci kimia buat, yang servis biasa tidak",
      angle: (area, _locale, pick) => [
        `Servis biasa membasuh penapis dan menyembur gegelung. Cuci kimia menanggalkan roda blower, mencuci gegelung dengan bahan pencuci berbuih dan membilas dulang serta paip saliran, kerana beban di ${area.name.ms} bukan habuk — ia lapisan minyak, sel kulit dan kulat yang sudah melekat pada aluminium dan tidak tanggal dengan air sahaja.`,
        pick % 2 === 0
          ? `Ia paling ketara pada unit yang berjalan berjam-jam. Di ${area.name.ms}, cucian biasanya ditempah kerana bau, unit yang hidup tetapi tidak betul-betul sejuk, atau penyewa baharu masuk — tiga aduan yang tidak dapat diselesaikan dengan bilasan, dan satu lawatan sudah cukup untuk cucian.`
          : `Di ${area.name.ms}, unit yang dicuci mengikut jadual mengekalkan gegelung berkilat dan cucian menjadi singkat. Unit yang tidak dijaga selalunya bermasalah pada roda blower: filem setengah milimeter sudah cukup mengurangkan aliran udara, dan ia kelihatan sebagai unit yang sejuk di penyembur tetapi hangat di dalam bilik.`,
      ],
      areaTitle: "Bangunan yang menjadi asas cucian ini",
      issuesTitle: "Kenapa unit di sini perlukan lebih awal daripada buku panduan",
      accessTitle: "Peraturan akses yang kami rancang",
      priceTitle: "Harga cuci kimia mengikut saiz unit",
      priceNote:
        "Kadar diterbitkan setiap unit, sebelum sebarang diskaun kuantiti. Cucian pukal disebut berasing pada lima unit ke atas.",
      includedTitle: "Termasuk dalam harga",
      excludedTitle: "Tidak pernah termasuk",
      faqTitle: "Cuci kimia di kawasan ini — soalan lazim",
      faqs: (area, _locale, pick) => [
        {
          question: `Berapa harga cuci kimia di ${area.name.ms}?`,
          answer: `Angka yang sama seperti di seluruh ${area.region.ms}: harga adalah setiap unit mengikut kapasiti, bukan mengikut alamat. Unit dinding bermula RM 160 dan cassette siling RM 190; baris tepatnya ada dalam jadual di atas, dan lebihan seperti tembaga atau braket disebut pada kadar diterbitkan sebelum ditambah.`,
        },
        {
          question: `Berapa lama cucian untuk unit di ${area.name.ms}?`,
          answer: `Kira-kira 60–90 minit setiap unit setelah akses selesai. Di ${area.name.ms} akses itulah pemboleh ubahnya: ${
            area.access?.["ms"]?.[0]?.replace(/\.$/, "") ??
            "peraturan lif dan parkir bangunan menentukan waktu mula"
          }. Tempah slot mengikut itu dan kerja itu sendiri boleh dijangka.`,
        },
        {
          question: pick % 2 === 0
            ? `Berapa kerap unit di ${area.name.ms} perlu dicuci?`
            : `Kenapa unit di ${area.name.ms} masih berbau selepas diservis?`,
          answer: pick % 2 === 0
            ? `Setiap 9–12 bulan untuk unit bilik tidur, dan 6–9 bulan untuk unit yang berjalan hampir sepanjang hari di ${area.name.ms}. Tandanya bukan kalendar: jika penyembur berbau semasa dihidupkan, atau aliran udara jelas menurun, gegelung sudah sarat dan menunggu bermakna membayar elektrik.`
            : `Kerana servis biasa tidak sampai ke roda blower atau dulang saliran. Bau itu ialah filem pada roda dan air bertakung dalam dulang, dan kedua-duanya yang dibuang oleh cuci kimia. Jika servis baru dibuat dan bau kembali, cucian itu hanyalah bilasan.`,
        },
        {
          question: `Adakah anda meliputi ${area.name.ms} dan kawasan sekitarnya?`,
          answer: `Ya — ${area.name.ms} berada dalam liputan yang diterbitkan, dan pasukan yang sama bekerja di kawasan jiran pada kadar yang sama. Lawatan ditempah dari satu pangkalan, jadi tiada caj cawangan dan tiada baris tambang dalam invois.`,
        },
      ],
    },
    zh: {
      h1: (area) => `${area.name.zh}化学清洗`,
      lead: (area) =>
        `${area.name.zh}（${area.region.zh}）化学清洗 —— 清洗盘管与风轮、冲通接水盘与排水管，按公布价依匹数计。上门前给出书面报价。`,
      angleTitle: "化学清洗做的，普通保养做不到的那一部分",
      angle: (area, _locale, pick) => [
        `普通保养洗滤网、冲一冲盘管。化学清洗要把风轮拆下来、用发泡药水洗盘管、把接水盘与排水管冲通 —— 因为在${area.name.zh}，附着在铝片上的不是灰，而是油膜、皮屑与霉，用水冲不掉。`,
        pick % 2 === 0
          ? `开得越久，差别越大。在${area.name.zh}，化学清洗通常是因为有味道、机器会转但不真冷，或新租客入住才约的 —— 这三件事冲一次都解决不了，而真正清洗一次上门就够。`
          : `在${area.name.zh}，按周期洗的机器，盘管一直是银色的，清洗也快。没跟上的机器，问题往往在风轮：半毫米的膜就足以让风量明显下降，表现就是出风口冷、房间里不冷。`,
      ],
      areaTitle: "这份清洗是按哪些楼型写的",
      issuesTitle: "为什么这里的机器比说明书更早需要清洗",
      accessTitle: "我们提前安排好的进出规则",
      priceTitle: "化学清洗价格（按匹数）",
      priceNote: "每台公布价，未计数量折扣。五台起的批量清洗另行报价。",
      includedTitle: "价格已包含",
      excludedTitle: "从不包含",
      faqTitle: "本地化学清洗的常见问题",
      faqs: (area, _locale, pick) => [
        {
          question: `${area.name.zh}洗一次化学清洗多少钱？`,
          answer: `与${area.region.zh}其他地方同价：按匹数按台计价，不按地址。壁挂机 RM 160 起，天花卡式机 RM 190 起；具体价格行在上面的表里，铜管、挂架等超出部分按公布价先报后加。`,
        },
        {
          question: `${area.name.zh}的一台机器清洗要多久？`,
          answer: `进出条件理顺后，每台约 60–90 分钟。在${area.name.zh}，变量就是进出：${
            area.access?.["zh"]?.[0]?.replace(/。$/, "") ?? "大楼的电梯与停车规定决定开工时间"
          }。按这个条件约时段，工程本身是可预期的。`,
        },
        {
          question: pick % 2 === 0
            ? `${area.name.zh}的机器多久该洗一次？`
            : `为什么${area.name.zh}的机器保养过还是有味道？`,
          answer: pick % 2 === 0
            ? `卧室机 9–12 个月一次；在${area.name.zh}几乎整天开着的机器 6–9 个月一次。判断标准不是日历：一开机就有味道，或风量明显变小，就说明盘管已经堵了，再等下去付的是电费。`
            : `因为普通保养碰不到风轮和接水盘。味道来自风轮上的膜和盘里的积水，这两样正是化学清洗去掉的。刚保养过味道又回来，说明那次只是冲了一冲。`,
        },
        {
          question: `你们覆盖${area.name.zh}和周边吗？`,
          answer: `覆盖 —— ${area.name.zh}在公布的服务范围内，同一个班组用同样的价格做邻近地区。上门从同一个基地安排，所以没有分区加价，发票上也没有车马费一项。`,
        },
      ],
    },
  },

  servicing: {
    en: {
      h1: (area) => `Air-cond servicing in ${area.name.en}`,
      lead: (area) =>
        `Air-cond servicing in ${area.name.en}, ${area.region.en} — filter, coil, drain and gas check at the published per-unit rate, with a written report of what was found.`,
      angleTitle: "What a service actually covers",
      angle: (area, _locale, pick) => [
        `A service is a clean and a check: filter washed, coil and blower brushed down, drain pan and line flushed, gas pressure read, and the unit run to confirm it cools. In ${area.name.en} that last step matters, because a unit can look clean and still be a gas top-up away from working properly.`,
        pick % 2 === 0
          ? `What we will not do is call it a service and stop at the filter. If the coil is already carrying film, the honest answer in ${area.name.en} is a chemical wash — and we say so before the visit rather than charging twice for a service that will not fix the complaint.`
          : `The right rhythm depends on the unit, not the calendar. A bedroom split in ${area.name.en} used at night is fine on six months; a unit that runs all day in a home office or a shop downstairs is not, and booking it on the same schedule is how people end up paying twice a year instead of once.`,
      ],
      areaTitle: "The buildings this service is written for",
      issuesTitle: "Faults that come up more often here",
      accessTitle: "Access rules we plan around",
      priceTitle: "Servicing price by unit size",
      priceNote:
        "Published rates per unit. A service that finds a fault worth fixing is quoted separately, in writing, before any part is ordered.",
      includedTitle: "Included in the price",
      excludedTitle: "Never included",
      faqTitle: "Servicing in the area — answered",
      faqs: (area, _locale, pick) => [
        {
          question: `How much is air-cond servicing in ${area.name.en}?`,
          answer: `Per unit by capacity, identical across ${area.region.en}: RM 120 for a 1.0–1.5 HP wall unit, RM 160 for a ceiling cassette. The full table for every approved capacity is above, and nothing is added on the day without a written quote.`,
        },
        {
          question: `How often should a unit in ${area.name.en} be serviced?`,
          answer: pick % 2 === 0
            ? `Every six months for a bedroom unit, every three to four for one running most of the day. The signal to watch in ${area.name.en} is airflow, not temperature: if the vent is cold but the room takes longer to cool than last year, the coil is loading.`
            : `Six months is the honest baseline for a bedroom; a unit in ${area.name.en} that runs through the day should be on three to four. Waiting until it stops cooling usually costs a wash instead of a service.`,
        },
        {
          question: `What does the technician check in ${area.name.en}?`,
          answer: `Filter, coil face, blower, drain pan and drain line, gas pressure at the service port, and the temperature drop across the coil. In ${area.name.en} the drain check is not optional — ${
            area.access?.["en"]?.[0]?.replace(/\.$/, "") ??
            "a blocked drain in a high-rise ends up in someone's ceiling"
          } — so it is done and reported, not assumed.`,
        },
        {
          question: `Can you service several units in one visit in ${area.name.en}?`,
          answer: `Yes, and it is cheaper per unit: the visit is one trip and the units share it. Tell us how many at booking and whether they are in the same block — from five units the bulk servicing rates on the pricing page apply instead of the single-unit rate.`,
        },
      ],
    },
    ms: {
      h1: (area) => `Servis aircond di ${area.name.ms}`,
      lead: (area) =>
        `Servis aircond di ${area.name.ms}, ${area.region.ms} — penapis, gegelung, saliran dan pemeriksaan gas pada kadar diterbitkan setiap unit, dengan laporan bertulis apa yang ditemui.`,
      angleTitle: "Apa yang sebenarnya diliputi oleh servis",
      angle: (area, _locale, pick) => [
        `Servis ialah cucian dan pemeriksaan: penapis dibasuh, gegelung dan blower diberus, dulang serta paip saliran dibilas, tekanan gas dibaca, dan unit dijalankan untuk mengesahkan ia sejuk. Di ${area.name.ms} langkah terakhir itu penting, kerana unit boleh kelihatan bersih tetapi masih perlukan tambahan gas untuk berfungsi betul.`,
        pick % 2 === 0
          ? `Yang kami tidak lakukan ialah memanggilnya servis lalu berhenti di penapis. Jika gegelung sudah berfilem, jawapan jujur di ${area.name.ms} ialah cuci kimia — dan kami beritahu sebelum lawatan, bukan mengenakan dua kali untuk servis yang tidak menyelesaikan aduan.`
          : `Irama yang betul bergantung pada unit, bukan kalendar. Split bilik tidur di ${area.name.ms} yang digunakan pada waktu malam cukup dengan enam bulan; unit yang berjalan sepanjang hari di rumah berpejabat atau kedai di bawah tidak, dan menjadualkannya sama itulah cara orang membayar dua kali setahun.`,
      ],
      areaTitle: "Bangunan yang menjadi asas servis ini",
      issuesTitle: "Kerosakan yang lebih kerap di sini",
      accessTitle: "Peraturan akses yang kami rancang",
      priceTitle: "Harga servis mengikut saiz unit",
      priceNote:
        "Kadar diterbitkan setiap unit. Servis yang menemui kerosakan disebut berasing secara bertulis sebelum apa-apa alat ganti ditempah.",
      includedTitle: "Termasuk dalam harga",
      excludedTitle: "Tidak pernah termasuk",
      faqTitle: "Servis di kawasan ini — soalan lazim",
      faqs: (area, _locale, pick) => [
        {
          question: `Berapa harga servis aircond di ${area.name.ms}?`,
          answer: `Setiap unit mengikut kapasiti, sama di seluruh ${area.region.ms}: RM 120 untuk unit dinding 1.0–1.5 HP, RM 160 untuk cassette siling. Jadual penuh setiap kapasiti yang diluluskan ada di atas, dan tiada tambahan pada hari itu tanpa sebut harga bertulis.`,
        },
        {
          question: `Berapa kerap unit di ${area.name.ms} perlu diservis?`,
          answer: pick % 2 === 0
            ? `Setiap enam bulan untuk unit bilik tidur, setiap tiga hingga empat bulan untuk unit yang berjalan hampir sepanjang hari. Isyarat yang perlu diperhatikan di ${area.name.ms} ialah aliran udara, bukan suhu: jika penyembur sejuk tetapi bilik mengambil masa lebih lama untuk sejuk berbanding tahun lalu, gegelung sedang sarat.`
            : `Enam bulan ialah asas yang jujur untuk bilik tidur; unit di ${area.name.ms} yang berjalan sepanjang hari sepatutnya tiga hingga empat bulan. Menunggu sehingga ia tidak lagi sejuk biasanya menelan kos cucian, bukan servis.`,
        },
        {
          question: `Apa yang diperiksa juruteknik di ${area.name.ms}?`,
          answer: `Penapis, permukaan gegelung, blower, dulang dan paip saliran, tekanan gas di port servis, dan penurunan suhu merentas gegelung. Di ${area.name.ms} pemeriksaan saliran bukan pilihan — ${
            area.access?.["ms"]?.[0]?.replace(/\.$/, "") ??
            "saliran tersumbat di bangunan tinggi berakhir di siling orang lain"
          } — jadi ia dilakukan dan dilaporkan, bukan diandaikan.`,
        },
        {
          question: `Bolehkah beberapa unit diservis dalam satu lawatan di ${area.name.ms}?`,
          answer: `Boleh, dan lebih murah setiap unit: lawatan itu satu perjalanan dan unit berkongsi kosnya. Beritahu jumlahnya semasa menempah dan sama ada dalam blok yang sama — dari lima unit, kadar servis pukal di halaman harga terpakai dan bukan kadar unit tunggal.`,
        },
      ],
    },
    zh: {
      h1: (area) => `${area.name.zh}空调保养`,
      lead: (area) =>
        `${area.name.zh}（${area.region.zh}）空调保养 —— 滤网、盘管、排水与雪种检查，按公布价每台计，并附一份书面检查结果。`,
      angleTitle: "一次保养到底包含什么",
      angle: (area, _locale, pick) => [
        `保养就是清洗加检查：洗滤网、刷盘管与风轮、冲通接水盘与排水管、读雪种压力，再开机确认确实会冷。在${area.name.zh}，最后这一步很重要 —— 机器可以看起来很干净，却仍差一次补雪种才正常。`,
        pick % 2 === 0
          ? `我们不会把它叫保养然后只洗个滤网。盘管已经有膜了，在${area.name.zh}诚实的答案是化学清洗 —— 而且我们在上门前就讲清楚，不会为一个解决不了问题的保养收两次钱。`
          : `该多久一次，看机器不看日历。${area.name.zh}夜里才开的卧室机，半年一次就够；书房或楼下店铺整天开的机器不行，两张一样的排期表，就是一年付两次的原因。`,
      ],
      areaTitle: "这份保养是按哪些楼型写的",
      issuesTitle: "这里更常见的故障",
      accessTitle: "我们提前安排好的进出规则",
      priceTitle: "保养价格（按匹数）",
      priceNote: "每台公布价。保养中发现需要修的故障，另外书面报价，零件订货之前先谈定。",
      includedTitle: "价格已包含",
      excludedTitle: "从不包含",
      faqTitle: "本地保养的常见问题",
      faqs: (area, _locale, pick) => [
        {
          question: `${area.name.zh}空调保养多少钱？`,
          answer: `按匹数按台计，${area.region.zh}全境同价：壁挂机 1.0–1.5 匹 RM 120，天花卡式机 RM 160。所有已核准匹数的完整表格就在上面，当天不加价，加任何东西都要先给书面报价。`,
        },
        {
          question: `${area.name.zh}的机器多久保养一次？`,
          answer: pick % 2 === 0
            ? `卧室机半年一次，整天开的三到四个月一次。在${area.name.zh}要看的信号是风量，不是温度：出风口是冷的，但房间比去年更慢才冷，就说明盘管在积。`
            : `卧室机半年是诚实的底线；${area.name.zh}整天运转的机器应做三到四个月。等到不冷才做，通常就不是保养的价，而是清洗的价。`,
        },
        {
          question: `技师在${area.name.zh}会检查什么？`,
          answer: `滤网、盘管表面、风轮、接水盘与排水管、检修口的雪种压力，以及盘管前后的温差。在${area.name.zh}，排水检查不是可选项 —— ${
            area.access?.["zh"]?.[0]?.replace(/。$/, "") ?? "高层排水一堵，水就落到别人家的天花上"
          } —— 所以一定做并写进报告，而不是假设没问题。`,
        },
        {
          question: `${area.name.zh}一次上门能保养几台？`,
          answer: `可以，而且单价更低：一趟车、几台分摊。预约时报台数、说清是否同一栋 —— 五台起适用价格页上的批量保养价，不再是单台价。`,
        },
      ],
    },
  },

  installation: {
    en: {
      h1: (area) => `Air-cond installation in ${area.name.en}`,
      lead: (area) =>
        `Air-cond installation in ${area.name.en}, ${area.region.en} — bracket, piping, drain, vacuum and commissioning at the published per-unit rate, with the extra copper measured before the work starts.`,
      angleTitle: "Installation is decided by the building, not the box",
      angle: (area, _locale, pick) => [
        `A new unit is the easy part. What decides whether an installation in ${area.name.en} is quiet, dry and still cold in three years is the outdoor position, the drain fall and the pipe length — three things chosen on the day, and three things that are expensive to change afterwards.`,
        pick % 2 === 0
          ? `The standard package covers seven feet of copper, ten feet of drain and the electrical point, and the rate is per unit by capacity. Anything past that is measured and quoted before drilling, so a ${area.name.en} installation does not end with a surprise line for pipe.`
          : `In ${area.name.en} the constraint is usually where the condenser can legally sit. Balcony, ledge or service yard is a management-office decision as much as a technical one; we check it before the day, because a unit installed where it re-breathes its own heat will disappoint every hot afternoon.`,
      ],
      areaTitle: "The buildings this installation is written for",
      issuesTitle: "What goes wrong here, and why",
      accessTitle: "Access rules we plan around",
      priceTitle: "Installation price by unit size",
      priceNote:
        "Published rates per unit including the standard copper, drain and electrical allowance. Extra materials are quoted from the published rate.",
      includedTitle: "Included in the standard installation",
      excludedTitle: "Never included",
      faqTitle: "Installation in the area — answered",
      faqs: (area, _locale, pick) => [
        {
          question: `How much does air-cond installation cost in ${area.name.en}?`,
          answer: `The published rate for the unit size, whichever area you are in: RM 360 for a 1.0–1.5 HP wall unit, RM 390 for a 1.0–1.5 HP cassette. The table above lists every approved row; copper beyond seven feet and any bracket are added at the published rate, quoted first.`,
        },
        {
          question: pick % 2 === 0
            ? `Where can the outdoor unit go in ${area.name.en}?`
            : `Do I need approval before installing in ${area.name.en}?`,
          answer: pick % 2 === 0
            ? `Wherever the building allows and the air can move: a balcony ledge, a service yard, or a bracket on an external wall. In ${area.name.en} the management office has the final say, and ${
                area.access?.["en"]?.[1]?.replace(/\.$/, "") ?? "most towers require a lift booking and a work permit for the crew"
              }. We confirm the position before the installation day rather than on it.`
            : `Usually yes — a work permit, sometimes a deposit, and often a named crew list. In ${area.name.en} that is the management office's call: ${
                area.access?.["en"]?.[0]?.replace(/\.$/, "") ?? "expect lift booking and a registration at the guardhouse"
              }. We tell you what the building will ask for when you book, so the day is not lost at the guardhouse.`,
        },
        {
          question: `How long does an installation in ${area.name.en} take?`,
          answer: `Half a day for one wall unit, a full day for two or a cassette. The pipe run and the drain fall decide it, not the unit: in ${area.name.en} a route through a bulkhead or a long balcony run adds time that we quote as labour, not as a mystery charge.`,
        },
        {
          question: `What warranty comes with an installation in ${area.name.en}?`,
          answer: `The workmanship is covered — one month — and the unit carries the manufacturer's own warranty. If the drain leaks or the flare weeps inside that month, we come back at no charge; that is the part of the job the installer actually controls.`,
        },
      ],
    },
    ms: {
      h1: (area) => `Pemasangan aircond di ${area.name.ms}`,
      lead: (area) =>
        `Pemasangan aircond di ${area.name.ms}, ${area.region.ms} — braket, paip, saliran, vakum dan pentauliahan pada kadar diterbitkan setiap unit, dengan tembaga tambahan diukur sebelum kerja bermula.`,
      angleTitle: "Pemasangan ditentukan oleh bangunan, bukan kotak",
      angle: (area, _locale, pick) => [
        `Unit baharu itu bahagian mudah. Yang menentukan sama ada pemasangan di ${area.name.ms} senyap, kering dan masih sejuk tiga tahun kemudian ialah kedudukan unit luar, kecerunan saliran dan panjang paip — tiga perkara yang dipilih pada hari itu, dan tiga perkara yang mahal untuk diubah kemudian.`,
        pick % 2 === 0
          ? `Pakej standard meliputi tujuh kaki tembaga, sepuluh kaki saliran dan titik elektrik, dan kadarnya setiap unit mengikut kapasiti. Apa-apa melebihi itu diukur dan disebut sebelum menggerudi, jadi pemasangan di ${area.name.ms} tidak berakhir dengan baris paip yang mengejutkan.`
          : `Di ${area.name.ms} kekangannya biasanya tempat kondenser boleh diletakkan secara sah. Balkoni, birai atau ruang servis ialah keputusan pejabat pengurusan sama seperti keputusan teknikal; kami semak sebelum hari itu, kerana unit yang dipasang di tempat ia menyedut semula habanya sendiri akan mengecewakan setiap petang panas.`,
      ],
      areaTitle: "Bangunan yang menjadi asas pemasangan ini",
      issuesTitle: "Apa yang rosak di sini, dan kenapa",
      accessTitle: "Peraturan akses yang kami rancang",
      priceTitle: "Harga pemasangan mengikut saiz unit",
      priceNote:
        "Kadar diterbitkan setiap unit termasuk elaun standard tembaga, saliran dan elektrik. Bahan tambahan disebut pada kadar diterbitkan.",
      includedTitle: "Termasuk dalam pemasangan standard",
      excludedTitle: "Tidak pernah termasuk",
      faqTitle: "Pemasangan di kawasan ini — soalan lazim",
      faqs: (area, _locale, pick) => [
        {
          question: `Berapa kos pemasangan aircond di ${area.name.ms}?`,
          answer: `Kadar diterbitkan mengikut saiz unit, di mana-mana kawasan: RM 360 untuk unit dinding 1.0–1.5 HP, RM 390 untuk cassette 1.0–1.5 HP. Jadual di atas menyenaraikan setiap baris yang diluluskan; tembaga melebihi tujuh kaki dan sebarang braket ditambah pada kadar diterbitkan, disebut dahulu.`,
        },
        {
          question: pick % 2 === 0
            ? `Di mana unit luar boleh diletakkan di ${area.name.ms}?`
            : `Perlukah kebenaran sebelum memasang di ${area.name.ms}?`,
          answer: pick % 2 === 0
            ? `Di mana bangunan membenarkan dan udara boleh bergerak: birai balkoni, ruang servis, atau braket pada dinding luar. Di ${area.name.ms} pejabat pengurusan yang memutuskan, dan ${
                area.access?.["ms"]?.[1]?.replace(/\.$/, "") ?? "kebanyakan menara memerlukan tempahan lif dan permit kerja untuk kru"
              }. Kami sahkan kedudukan sebelum hari pemasangan, bukan pada hari itu.`
            : `Biasanya ya — permit kerja, kadangkala deposit, dan kerap senarai kru bernama. Di ${area.name.ms} itu keputusan pejabat pengurusan: ${
                area.access?.["ms"]?.[0]?.replace(/\.$/, "") ?? "jangka tempahan lif dan pendaftaran di pondok pengawal"
              }. Kami beritahu apa yang bangunan akan minta semasa anda menempah, supaya hari itu tidak hilang di pondok pengawal.`,
        },
        {
          question: `Berapa lama pemasangan di ${area.name.ms} mengambil masa?`,
          answer: `Setengah hari untuk satu unit dinding, sehari penuh untuk dua unit atau cassette. Laluan paip dan kecerunan saliran yang menentukan, bukan unitnya: di ${area.name.ms} laluan melalui bulkhead atau balkoni panjang menambah masa yang kami sebut sebagai kerja, bukan caj misteri.`,
        },
        {
          question: `Apakah jaminan untuk pemasangan di ${area.name.ms}?`,
          answer: `Kerja dijamin sebulan, dan unit membawa jaminan pengeluar sendiri. Jika saliran bocor atau flare meresap dalam bulan itu, kami datang semula tanpa caj; itulah bahagian kerja yang benar-benar dikawal oleh pemasang.`,
        },
      ],
    },
    zh: {
      h1: (area) => `${area.name.zh}空调安装`,
      lead: (area) =>
        `${area.name.zh}（${area.region.zh}）空调安装 —— 挂架、管路、排水、抽真空与调试，按公布价每台计，超出的铜管在开工前量好报价。`,
      angleTitle: "安装由楼决定，不由纸箱决定",
      angle: (area, _locale, pick) => [
        `新机是最容易的部分。决定${area.name.zh}的安装三年后是否还安静、不滴水、照样冷，是室外机的位置、排水的坡度和管线的长度 —— 这三样当天定，事后改都很贵。`,
        pick % 2 === 0
          ? `标准安装含七尺铜管、十尺排水与电源点位，价格按匹数每台计。超出部分在动钻之前量好报价，所以${area.name.zh}的安装不会在结尾多出一行管子钱。`
          : `在${area.name.zh}，限制通常是室外机哪里能合法放。阳台、挑檐或工作阳台既是技术判断也是管理处判断；我们在预约时先查，因为装在自己热气里循环的位置，每个炎热的下午都会让人失望。`,
      ],
      areaTitle: "这份安装是按哪些楼型写的",
      issuesTitle: "这里出问题的地方，以及原因",
      accessTitle: "我们提前安排好的进出规则",
      priceTitle: "安装价格（按匹数）",
      priceNote: "每台公布价，已含标准铜管、排水与电源配额。额外材料按公布价另计。",
      includedTitle: "标准安装已包含",
      excludedTitle: "从不包含",
      faqTitle: "本地安装的常见问题",
      faqs: (area, _locale, pick) => [
        {
          question: `${area.name.zh}安装空调多少钱？`,
          answer: `按匹数的公布价，哪个区都一样：壁挂机 1.0–1.5 匹 RM 360，卡式机 1.0–1.5 匹 RM 390。上表列出所有已核准备的价格行；超过七尺的铜管与挂架按公布价另计，且先报价。`,
        },
        {
          question: pick % 2 === 0
            ? `${area.name.zh}的室外机能装在哪？`
            : `在${area.name.zh}安装前需要申请吗？`,
          answer: pick % 2 === 0
            ? `在楼允许、风能走的地方：阳台挑檐、工作阳台，或外墙挂架。在${area.name.zh}由管理处说了算，而且 ${
                area.access?.["zh"]?.[1]?.replace(/。$/, "") ?? "多数大楼要求预约电梯、为班组办工作许可证"
              }。位置在安装日之前确认，而不是当天。`
            : `通常需要 —— 工作许可证，有时要押金，常常还要列名班组名单。在${area.name.zh}这是管理处的规定：${
                area.access?.["zh"]?.[0]?.replace(/。$/, "") ?? "预期要预约电梯、在门岗登记"
              }。预约时我们就告诉您大楼会要什么，免得到了门岗才发现进不去。`,
        },
        {
          question: `${area.name.zh}装一台要多久？`,
          answer: `一台壁挂机半天，两台或一台卡式机一整天。决定时间的是管线路由与排水坡度，不是机器：在${area.name.zh}，穿梁盒或走长阳台会增加工时，这一项按工时报，不会变成一笔说不清的收费。`,
        },
        {
          question: `${area.name.zh}的安装有什么保修？`,
          answer: `施工保修一个月，机器另有厂家保修。这一个月里排水漏水或喇叭口渗漏，我们免费回头处理 —— 那是安装方能控制的部分。`,
        },
      ],
    },
  },
};

export interface AreaServicePageCopy {
  h1: string;
  lead: string;
  angleTitle: string;
  angle: string[];
  areaTitle: string;
  areaParagraphs: string[];
  issuesTitle: string;
  issues: { title: string; body: string }[];
  accessTitle: string;
  access: string[];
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

/**
 * Assemble one page.
 *
 * The area supplies the paragraphs, the faults and the access rules; the
 * service supplies the job, the price rows and the boundaries. Paragraph choice
 * is deterministic per area so a rebuild produces the same page, and different
 * per service so the three services in one area are not the same page.
 */
export function areaServiceCopy(
  area: AreaContent,
  key: AreaServiceKey,
  locale: Locale,
): AreaServicePageCopy {
  const copy = COPY[key][locale];
  const meta = areaServiceMeta[key];
  const seed = hash(`${area.slug}:${key}`);
  const pick = seed % 2;

  const intro = area.intro?.[locale] ?? [];
  const count = intro.length;
  /* Offset per service so the wash, the service and the install page inside one
     area pick different paragraphs from the same five. */
  const offsets: Record<AreaServiceKey, number> = {
    chemicalWash: 1,
    servicing: 2,
    installation: 0,
  };
  const wanted = Math.min(2, count);
  const chosen: string[] = [];
  for (let step = 0; step < wanted; step += 1) {
    const index = (offsets[key] + step * 2 + (seed % 2)) % count;
    const paragraph = intro[index];
    if (paragraph && !chosen.includes(paragraph)) chosen.push(paragraph);
  }
  if (chosen.length === 0 && intro[0]) chosen.push(intro[0]);

  const issues = (area.localIssues?.[locale] ?? []).slice(0, 2);
  const access = (area.access?.[locale] ?? []).slice(0, 3);

  /* Price rows are the same approved rows the service and pricing pages render. */
  const priceRows = unitGroups(meta.category)
    .filter((group) => group.unitType === "wall" || group.unitType === "cassette")
    .flatMap((group) =>
      group.rows.map((row) => ({
        label: `${unitTypeLabels[group.unitType][locale]} ${row.hp ?? ""}`.trim(),
        price: priceText(row),
      })),
    );

  const service = services.find((entry) => entry.route === meta.route);

  return {
    h1: copy.h1(area, locale),
    lead: copy.lead(area, locale),
    angleTitle: copy.angleTitle,
    angle: copy.angle(area, locale, pick),
    areaTitle: copy.areaTitle,
    areaParagraphs: chosen,
    issuesTitle: copy.issuesTitle,
    issues,
    accessTitle: copy.accessTitle,
    access,
    priceTitle: copy.priceTitle,
    priceRows,
    priceNote: copy.priceNote,
    includedTitle: copy.includedTitle,
    included: service?.includes[locale] ?? [],
    excludedTitle: copy.excludedTitle,
    excluded: service?.excludes[locale] ?? [],
    faqTitle: copy.faqTitle,
    faqs: copy.faqs(area, locale, pick),
    serviceName: service?.name[locale] ?? categoryLabels[meta.category][locale],
    serviceHref: href(locale, meta.route),
  };
}
