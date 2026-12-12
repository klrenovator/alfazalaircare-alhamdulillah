import type { RouteKey } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import type { HpSystem } from "@/lib/pricing/hp-bands";
import { hpSingleMeta, hpSingleOverrides, type HpSingleKey } from "@/lib/content/hp-single";

/**
 * Capacity pages for wall-mounted units: 1.0–1.5, 2.0–2.5 and 3.0–3.5 HP.
 *
 * Each page answers one search — "how much is a 1.5 HP aircond service" — with
 * that band's own approved rows, the room sizes it suits, how long the visit
 * takes, and how often it is actually needed here. No HP × service pages: those
 * intents are anchors inside these pages.
 */
export type HpBandKey =
  | "wall15"
  | "wall25"
  | "wall35"
  | "cassette15"
  | "cassette25"
  | "cassette35"
  | "cassette46";

/** A band page, or the page for one horsepower inside a band. */
export type HpPageKey = HpBandKey | HpSingleKey;

export interface HpPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  priceTitle: string;
  priceBody: string;
  /** Set when a row on this page carries a wider range than the band. */
  priceNote?: string;
  columnService: string;
  columnScope: string;
  columnPrice: string;
  useTitle: string;
  useIntro: string;
  uses: { title: string; body: string }[];
  bulkTitle: string;
  bulkBody: string;
  bulkColumnUnits: string;
  bulkColumnService: string;
  bulkColumnWash: string;
  timingTitle: string;
  timing: { label: string; body: string }[];
  rhythmTitle: string;
  rhythm: string[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  relatedTitle: string;
  related: { label: string; key: RouteKey }[];
  quoteBody: string;
  bookCta: string;
  quoteCta: string;
  warranty: string;
}

const hpBandMeta: Record<
  HpBandKey,
  { system: HpSystem; bandId: string; route: RouteKey }
> = {
  wall15: { system: "wall", bandId: "1-0-1-5-hp", route: "wallHp15" },
  wall25: { system: "wall", bandId: "2-0-2-5-hp", route: "wallHp25" },
  wall35: { system: "wall", bandId: "3-0-3-5-hp", route: "wallHp35" },
  cassette15: { system: "cassette", bandId: "1-0-1-5-hp", route: "cassetteHp15" },
  cassette25: { system: "cassette", bandId: "2-0-2-5-hp", route: "cassetteHp25" },
  cassette35: { system: "cassette", bandId: "3-0-3-5-hp", route: "cassetteHp35" },
  cassette46: { system: "cassette", bandId: "4-0-6-0-hp", route: "cassetteHp46" },
};

export const hpBandKeys: HpBandKey[] = [
  "wall15",
  "wall25",
  "wall35",
  "cassette15",
  "cassette25",
  "cassette35",
  "cassette46",
];

export const hpSingleKeys = Object.keys(hpSingleMeta) as HpSingleKey[];

export const hpPageKeys: HpPageKey[] = [...hpBandKeys, ...hpSingleKeys];

const hpBandCopy: Record<HpBandKey, Record<Locale, HpPageCopy>> = {
  wall15: {
    en: {
      title: "1.0–1.5 HP Wall Aircond Service Price",
      description:
        "Wall-mounted 1.0–1.5 HP servicing from RM 120 and chemical wash from RM 160: what the visit covers, how long it takes, and the bulk rate from 20 units.",
      eyebrow: "Capacity · wall-mounted 1.0–1.5 HP",
      h1: "1.0–1.5 HP wall-mounted aircond servicing",
      lead: "This is the bedroom band: roughly 9,000–12,000 BTU/hr, one room, one unit, running all night. Servicing is RM 120, a chemical wash RM 160, and the price does not change inside the band — a 1.0 HP unit and a 1.5 HP unit get the same visit.",
      intro: [
        "The 1.0–1.5 HP wall unit is the most common aircond in Malaysia and the cheapest to look after. It is also the one serviced too late most often, because a bedroom unit fails quietly: airflow drops first, then the drain starts to smell, and by the time the room stops cooling the coil has been running wet for months.",
        "Every figure on this page is the approved rate for this band only. A 1.0 HP unit is never quoted the 2.0 HP price, and a 1.5 HP unit is never charged more than the band's published rate — the band is the price.",
      ],
      priceTitle: "Approved prices for this band",
      priceBody:
        "Fixed prices per unit, wall-mounted 1.0–1.5 HP. Extra pipe, brackets, gas and anything beyond the standard installation run are quoted separately and approved before work starts.",
      columnService: "Work",
      columnScope: "Applies to",
      columnPrice: "Price",
      useTitle: "What this band is sized for",
      useIntro:
        "Three situations where 1.0–1.5 HP is the right machine — and one where the honest answer is a bigger one.",
      uses: [
        {
          title: "One bedroom, up to about 20 m²",
          body: "A standard bedroom with a normal ceiling and one window sits comfortably here. Add 10 per cent for a west-facing wall and more for a top-floor room under a hot roof — the BTU calculator does that arithmetic before you consider buying a bigger unit.",
        },
        {
          title: "A study or small office",
          body: "One or two people, a door that stays shut, no heat-producing equipment. A 1.5 HP unit holds the temperature without short-cycling, which is easier on the compressor than a larger unit switching on and off all evening.",
        },
        {
          title: "The band to check before upsizing",
          body: "If a 1.0–1.5 HP unit no longer cools the room after a proper chemical wash, the room usually needs 2.0–2.5 HP. Buying a bigger machine is a load decision, not a servicing decision — and the 2.0–2.5 HP page shows what that costs.",
        },
      ],
      bulkTitle: "Bulk rates for this band",
      bulkBody:
        "The published ladder for 1.0–1.5 HP, per unit. From 20 units the percentage deepens to 15%, then 20% at 50–99 and 25% from 100 units, where a written quotation after a site check confirms the job.",
      bulkColumnUnits: "Units",
      bulkColumnService: "Normal servicing",
      bulkColumnWash: "Chemical wash",
      timingTitle: "How long the visit takes",
      timing: [
        {
          label: "Normal service",
          body: "About an hour per unit: filters washed, coil rinsed, drain flushed, blower and outdoor coil checked, gas pressure read and recorded.",
        },
        {
          label: "Chemical wash",
          body: "Ninety minutes to two hours: the coil is treated and flushed with the unit still on the wall, and the drain is proved before the casing goes back.",
        },
        {
          label: "Chemical overhaul",
          body: "Two to three hours, because the indoor unit comes off the wall and the coil comes out of the casing. Anything claiming a full overhaul in forty minutes removed nothing.",
        },
      ],
      rhythmTitle: "How often a bedroom unit needs it",
      rhythm: [
        "A bedroom unit running eight hours a night wants a visit every three to four months. That is the honest interval in Malaysian humidity — not once a year, and not every month.",
        "Washing the filter in between is a ten-minute job for whoever lives there. If the filter has not been touched since the last visit, no service interval will hold.",
      ],
      faqTitle: "1.0–1.5 HP questions",
      faqs: [
        {
          question: "How much is servicing a 1.5 HP aircond?",
          answer:
            "RM 120 for normal servicing and RM 160 for a chemical wash — the same as a 1.0 HP unit, because this band is priced as one. An overhaul is RM 640 and installation RM 360.",
        },
        {
          question: "Is a 1.0 HP unit cheaper to service than a 1.5 HP unit?",
          answer:
            "No. Both sit in the same band and the visit is the same work. What changes the price is the job — service, wash, overhaul, installation — not half a horsepower.",
        },
        {
          question: "My 1.5 HP unit is not cold after a wash. What next?",
          answer:
            "Check gas pressure and airflow before assuming the unit is too small. If both are right and the room is still warm, the load is above this band, and 2.0–2.5 HP is the honest answer rather than another wash.",
        },
        {
          question: "Can you service a unit in a rented room?",
          answer:
            "Yes, and the written findings go to whoever pays. Tenants often book it because a landlord approves a repair more easily once the fault is on paper.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Wall-mounted servicing hub", key: "wallMountServicing" },
        { label: "2.0–2.5 HP servicing", key: "wallHp25" },
        { label: "3.0–3.5 HP servicing", key: "wallHp35" },
        { label: "Wall chemical wash", key: "wallWash" },
        { label: "Bulk wall rates, 20+ units", key: "bulkWall" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteBody:
        "Tell us how many units, which rooms and how big they are. You get the band confirmed, the price in writing and a visit window.",
      bookCta: "Book a 1.0–1.5 HP service",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Harga Servis Aircond Dinding 1.0–1.5 HP",
      description:
        "Servis unit dinding 1.0–1.5 HP dari RM 120 dan cuci kimia dari RM 160: apa yang dibuat, berapa lama, dan kadar pukal dari 20 unit.",
      eyebrow: "Kapasiti · dinding 1.0–1.5 HP",
      h1: "Servis aircond dinding 1.0–1.5 HP",
      lead: "Ini kelas bilik tidur: kira-kira 9,000–12,000 BTU/j, satu bilik, satu unit, berjalan sepanjang malam. Servis RM 120, cuci kimia RM 160, dan harga tidak berubah dalam kelas ini — unit 1.0 HP dan 1.5 HP menerima lawatan yang sama.",
      intro: [
        "Unit dinding 1.0–1.5 HP ialah aircond paling biasa di Malaysia dan paling murah dijaga. Ia juga yang paling kerap diservis terlambat, kerana unit bilik tidur rosak secara senyap: aliran udara menurun dahulu, kemudian saliran mula berbau, dan apabila bilik tidak lagi sejuk gegelung sudah berbulan-bulan basah.",
        "Setiap angka di halaman ini ialah kadar yang diluluskan untuk kelas ini sahaja. Unit 1.0 HP tidak sekali-kali disebut harga 2.0 HP, dan unit 1.5 HP tidak dikenakan lebih daripada kadar kelasnya — kelas itulah harganya.",
      ],
      priceTitle: "Harga yang diluluskan untuk kelas ini",
      priceBody:
        "Harga tetap seunit, unit dinding 1.0–1.5 HP. Paip tambahan, braket, gas dan apa-apa melebihi pemasangan standard disebut harga berasingan dan diluluskan sebelum kerja bermula.",
      columnService: "Kerja",
      columnScope: "Untuk",
      columnPrice: "Harga",
      useTitle: "Untuk apa kelas ini sesuai",
      useIntro:
        "Tiga keadaan di mana 1.0–1.5 HP ialah mesin yang betul — dan satu di mana jawapan jujurnya ialah mesin yang lebih besar.",
      uses: [
        {
          title: "Satu bilik tidur, sehingga kira-kira 20 m²",
          body: "Bilik tidur biasa dengan siling normal dan satu tingkap selesa di sini. Tambah 10 peratus untuk dinding menghadap barat dan lebih lagi untuk bilik tingkat atas di bawah bumbung panas — kalkulator BTU membuat kiraan itu sebelum anda mempertimbangkan unit lebih besar.",
        },
        {
          title: "Bilik belajar atau pejabat kecil",
          body: "Satu atau dua orang, pintu yang kekal tertutup, tiada peralatan penghasil haba. Unit 1.5 HP mengekalkan suhu tanpa kitaran pendek, yang lebih ringan pada kompresor berbanding unit lebih besar yang hidup-mati sepanjang petang.",
        },
        {
          title: "Kelas yang perlu disemak sebelum menaik taraf",
          body: "Jika unit 1.0–1.5 HP tidak lagi menyejukkan bilik selepas cuci kimia yang betul, bilik itu biasanya memerlukan 2.0–2.5 HP. Membeli mesin lebih besar ialah keputusan beban, bukan keputusan servis — dan halaman 2.0–2.5 HP menunjukkan kosnya.",
        },
      ],
      bulkTitle: "Kadar pukal untuk kelas ini",
      bulkBody:
        "Tangga kadar yang diterbitkan untuk 1.0–1.5 HP, seunit. Dari 20 unit, kadar pukal menggantikan diskaun peratus sepenuhnya; dari 100 unit, kerja disebut harga secara bertulis selepas pemeriksaan tapak.",
      bulkColumnUnits: "Unit",
      bulkColumnService: "Servis biasa",
      bulkColumnWash: "Cuci kimia",
      timingTitle: "Berapa lama lawatan",
      timing: [
        {
          label: "Servis biasa",
          body: "Sekitar sejam seunit: penapis dibasuh, gegelung dibilas, saliran digenangi dan dialirkan, blower dan gegelung luar diperiksa, tekanan gas dibaca dan direkod.",
        },
        {
          label: "Cuci kimia",
          body: "Sembilan puluh minit hingga dua jam: gegelung dirawat dan dibilas dengan unit masih di dinding, dan saliran dibuktikan sebelum selongsong dipasang kembali.",
        },
        {
          label: "Overhaul kimia",
          body: "Dua hingga tiga jam, kerana unit dalaman ditanggalkan daripada dinding dan gegelung dikeluarkan daripada selongsong. Apa-apa yang mendakwa overhaul penuh dalam empat puluh minit tidak menanggalkan apa-apa.",
        },
      ],
      rhythmTitle: "Berapa kerap unit bilik tidur memerlukannya",
      rhythm: [
        "Unit bilik tidur yang berjalan lapan jam semalam memerlukan lawatan setiap tiga hingga empat bulan. Itulah sela yang jujur dalam kelembapan Malaysia — bukan sekali setahun, dan bukan setiap bulan.",
        "Membasuh penapis di antara lawatan ialah kerja sepuluh minit untuk sesiapa yang tinggal di situ. Jika penapis tidak disentuh sejak lawatan lalu, tiada sela servis akan bertahan.",
      ],
      faqTitle: "Soalan 1.0–1.5 HP",
      faqs: [
        {
          question: "Berapa kos servis aircond 1.5 HP?",
          answer:
            "RM 120 untuk servis biasa dan RM 160 untuk cuci kimia — sama seperti unit 1.0 HP, kerana kelas ini berharga sebagai satu. Overhaul RM 640 dan pemasangan RM 360.",
        },
        {
          question: "Adakah unit 1.0 HP lebih murah diservis daripada 1.5 HP?",
          answer:
            "Tidak. Kedua-duanya dalam kelas yang sama dan lawatannya kerja yang sama. Yang mengubah harga ialah jenis kerja — servis, cuci, overhaul, pemasangan — bukan separuh kuasa kuda.",
        },
        {
          question: "Unit 1.5 HP saya tidak sejuk selepas cuci. Apa seterusnya?",
          answer:
            "Periksa tekanan gas dan aliran udara sebelum menganggap unit terlalu kecil. Jika kedua-duanya betul dan bilik masih panas, beban melebihi kelas ini, dan 2.0–2.5 HP ialah jawapan yang jujur, bukan cucian lagi.",
        },
        {
          question: "Bolehkah servis unit di bilik sewa?",
          answer:
            "Boleh, dan penemuan bertulis diberikan kepada pihak yang membayar. Penyewa sering menempah kerana tuan rumah lebih mudah meluluskan pembaikan apabila kerosakan sudah ditulis.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab servis unit dinding", key: "wallMountServicing" },
        { label: "Servis 2.0–2.5 HP", key: "wallHp25" },
        { label: "Servis 3.0–3.5 HP", key: "wallHp35" },
        { label: "Cuci kimia unit dinding", key: "wallWash" },
        { label: "Kadar pukal dinding, 20+ unit", key: "bulkWall" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteBody:
        "Beritahu bilangan unit, bilik dan saiznya. Anda akan menerima pengesahan kelas, harga bertulis dan tetingkap lawatan.",
      bookCta: "Tempah servis 1.0–1.5 HP",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "1.0–1.5 匹壁挂空调保养：价格与范围",
      description:
        "壁挂式 1.0–1.5 匹常规保养 RM 120 起、化学清洗 RM 160 起：上门做什么、要多久，以及 20 台以上的批量价。",
      eyebrow: "匹数 · 壁挂 1.0–1.5 匹",
      h1: "1.0–1.5 匹壁挂式空调保养",
      lead: "这是卧室档：约 9,000–12,000 BTU/小时，一个房间、一台机器、整夜运转。常规保养 RM 120，化学清洗 RM 160，档内价格不变 —— 1.0 匹和 1.5 匹享受同一次上门。",
      intro: [
        "1.0–1.5 匹壁挂机是马来西亚最常见的空调，也是最好养的一档。它偏偏最常被拖到最后才保养，因为卧室机是「安静地坏」的：先是风量变小，接着排水开始有味道，等到房间不冷时，蒸发器已经潮了好几个月。",
        "本页每个数字都只属于这一档的已核准价格。1.0 匹不会被报 2.0 匹的价，1.5 匹也不会比本档公布价多收一分 —— 档就是价。",
      ],
      priceTitle: "本档已核准价格",
      priceBody:
        "壁挂 1.0–1.5 匹，每台固定价。加长铜管、支架、冷媒，以及标准安装范围以外的任何工程，都另行报价并在开工前确认。",
      columnService: "项目",
      columnScope: "适用",
      columnPrice: "价格",
      useTitle: "这一档适合什么空间",
      useIntro: "三种情况 1.0–1.5 匹就是对的机器 —— 以及一种情况，诚实的答案是更大的机器。",
      uses: [
        {
          title: "一间卧室，约 20 m² 以内",
          body: "普通层高、一扇窗的卧室在这一档很舒服。西晒墙加 10%，顶层热屋顶下再加更多 —— BTU 计算器会先把这笔账算清，再决定要不要买更大的机器。",
        },
        {
          title: "书房或小办公室",
          body: "一两个人、门常关、没有发热设备。1.5 匹能稳住温度而不频繁启停，这对压缩机比一台更大机器整晚开关更温和。",
        },
        {
          title: "升级前先确认的一档",
          body: "如果 1.0–1.5 匹在做过正式化学清洗之后仍不冷，房间通常需要 2.0–2.5 匹。换更大的机器是负荷判断，不是保养判断 —— 2.0–2.5 匹那一页写着它的价钱。",
        },
      ],
      bulkTitle: "本档批量价",
      bulkBody:
        "1.0–1.5 匹的已公布单价阶梯。20 台起百分比逐档加深：20–49 台 15%、50–99 台 20%、100 台起 25%，并在实地勘查后以书面报价确认。",
      bulkColumnUnits: "台数",
      bulkColumnService: "常规保养",
      bulkColumnWash: "化学清洗",
      timingTitle: "上门要多久",
      timing: [
        {
          label: "常规保养",
          body: "每台约一小时：洗滤网、冲蒸发器、通排水、检查风轮与室外机、读取并记录冷媒压力。",
        },
        {
          label: "化学清洗",
          body: "一个半到两小时：机器留在墙上，药水处理蒸发器后冲净，装回外壳之前先验证排水。",
        },
        {
          label: "化学大修",
          body: "两到三小时，因为室内机要拆下墙、蒸发器要从外壳里取出。宣称四十分钟做完大修的，什么都没拆。",
        },
      ],
      rhythmTitle: "卧室机多久需要一次",
      rhythm: [
        "每晚运转八小时的卧室机，每三到四个月需要一次上门。这是在马来西亚湿度下诚实的间隔 —— 不是一年一次，也不是每个月。",
        "中间自己洗滤网是十分钟的事，住的人就能做。如果上次上门之后滤网没动过，任何保养间隔都撑不住。",
      ],
      faqTitle: "1.0–1.5 匹常见问题",
      faqs: [
        {
          question: "1.5 匹空调保养多少钱？",
          answer:
            "常规保养 RM 120，化学清洗 RM 160 —— 与 1.0 匹相同，因为这一档按一个价。化学大修 RM 640，标准安装 RM 360。",
        },
        {
          question: "1.0 匹比 1.5 匹保养便宜吗？",
          answer:
            "不会。两者同属一档，上门是同一份工。改变价格的是项目 —— 保养、清洗、大修、安装 —— 而不是半匹马力。",
        },
        {
          question: "1.5 匹清洗后还是不冷，下一步怎么办？",
          answer:
            "先查冷媒压力和风量，不要马上认定机器太小。两者都正常而房间仍热，说明负荷超出本档，诚实的答案是 2.0–2.5 匹，而不是再洗一次。",
        },
        {
          question: "租来的房间也能上门保养吗？",
          answer:
            "可以，书面检查结果交给付钱的一方。租客常这样预约，因为故障写在纸上之后，房东更容易同意维修。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "壁挂机保养总览", key: "wallMountServicing" },
        { label: "2.0–2.5 匹保养", key: "wallHp25" },
        { label: "3.0–3.5 匹保养", key: "wallHp35" },
        { label: "壁挂化学清洗", key: "wallWash" },
        { label: "壁挂批量价，20 台以上", key: "bulkWall" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteBody:
        "告诉我们台数、房间与面积，我们会确认匹数档、书面价格与上门时段。",
      bookCta: "预约 1.0–1.5 匹保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },

  wall25: {
    en: {
      title: "2.0–2.5 HP Wall Aircond Service Price",
      description:
        "Wall-mounted 2.0–2.5 HP servicing from RM 140 and chemical wash from RM 210: living-room loads, how long the visit takes, and bulk rates from 20 units.",
      eyebrow: "Capacity · wall-mounted 2.0–2.5 HP",
      h1: "2.0–2.5 HP wall-mounted aircond servicing",
      lead: "The living-room band: roughly 18,000–24,000 BTU/hr, bigger coils, longer washes. Servicing is RM 140, a chemical wash RM 210, an overhaul RM 780 — and the visit runs longer than a bedroom unit's, because there is more coil to clean and more condensate to clear.",
      intro: [
        "A 2.0–2.5 HP wall unit is usually bought for the room the household actually lives in: a living hall, a small office, the back room of a shop. It runs longer than a bedroom unit in many homes and moves roughly twice the air, which means twice the dust loading on a filter that is only slightly larger.",
        "That is why the price steps up at 2.0 HP and then stays flat to 2.5 HP. The band shares a coil class, the labour is the same, and the figures below are the approved rows for this band and nothing else.",
      ],
      priceTitle: "Approved prices for this band",
      priceBody:
        "Fixed prices per unit, wall-mounted 2.0–2.5 HP. Copper runs, brackets and gas are priced separately from the approved materials rows and approved before work.",
      columnService: "Work",
      columnScope: "Applies to",
      columnPrice: "Price",
      useTitle: "What this band is sized for",
      useIntro:
        "Where 2.0–2.5 HP earns its extra cost, and the cases where a smaller unit plus a proper service would have done.",
      uses: [
        {
          title: "A living hall or open-plan area, 25–35 m²",
          body: "One unit holding a shared space that opens onto a kitchen or a corridor needs the load calculated, not guessed. West-facing glass, four occupants and a hot ceiling push a room this size towards 2.5 HP.",
        },
        {
          title: "A small office or consultation room",
          body: "Two to four people, a door that opens all day and equipment that gives off heat. 2.0 HP covers most rooms this size; the rating plate and the load decide which end of the band is right.",
        },
        {
          title: "The point where a bedroom unit stops coping",
          body: "If a 1.5 HP unit ran fine for years and now does not, check airflow and gas first. If both are right, this is the band that replaces it — and replacing the unit is cheaper than a compressor that fails from running flat out.",
        },
      ],
      bulkTitle: "Bulk rates for this band",
      bulkBody:
        "The published ladder for 2.0–2.5 HP, per unit. Same tiers as every wall band: 5% at 5–9 units, 10% at 10–19, 15% at 20–49, 20% at 50–99 and 25% from 100 units, confirmed in writing.",
      bulkColumnUnits: "Units",
      bulkColumnService: "Normal servicing",
      bulkColumnWash: "Chemical wash",
      timingTitle: "How long the visit takes",
      timing: [
        {
          label: "Normal service",
          body: "About an hour per unit — a little longer than the 1.0–1.5 HP band, because the coil face is bigger and the drain run is usually longer.",
        },
        {
          label: "Chemical wash",
          body: "Around two hours: the same procedure as the smaller band with more surface to treat, flush and prove before the casing goes back.",
        },
        {
          label: "Chemical overhaul",
          body: "Two to three hours. The coil comes out of the casing, so this is bench work rather than a bag on the wall — and for a 2.5 HP unit it is usually two people.",
        },
      ],
      rhythmTitle: "How often this band needs it",
      rhythm: [
        "A living-room unit that runs every evening wants a visit every four months; one that runs all day, every three. Judge by hours of use, not by the calendar.",
        "A serviced 2.0–2.5 HP unit lasts longer than a smaller unit pushed to cover the same room, because it short-cycles less. That saving lands in the compressor, not on the invoice.",
      ],
      faqTitle: "2.0–2.5 HP questions",
      faqs: [
        {
          question: "How much is a chemical wash for a 2.5 HP aircond?",
          answer:
            "RM 210 for the 2.0–2.5 HP band, the same as 2.0 HP. Normal servicing is RM 140, an overhaul RM 780 and standard installation RM 420.",
        },
        {
          question: "Why is a 2.0 HP service dearer than a 1.5 HP service?",
          answer:
            "A larger coil and a longer drain take more time and more chemical. The band prices that work — and 2.0 and 2.5 HP share the band because the work is identical.",
        },
        {
          question: "Do I need two technicians for a 2.5 HP unit?",
          answer:
            "Not for a service or a wash. For an overhaul, usually yes: the indoor unit is heavier, it comes off the wall, and one person cannot hold it and work on it safely.",
        },
        {
          question: "Wash or service — which does my unit need?",
          answer:
            "If airflow is down and the drain smells, wash it: a service cleans filters and surfaces, a wash cleans the coil itself. If the unit still cools normally, a service is enough.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Wall-mounted servicing hub", key: "wallMountServicing" },
        { label: "1.0–1.5 HP servicing", key: "wallHp15" },
        { label: "3.0–3.5 HP servicing", key: "wallHp35" },
        { label: "Wall chemical wash", key: "wallWash" },
        { label: "Wall chemical overhaul", key: "wallOverhaul" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteBody:
        "Tell us how many units, which rooms and how big they are. You get the band confirmed, the price in writing and a visit window.",
      bookCta: "Book a 2.0–2.5 HP service",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Harga Servis Aircond Dinding 2.0–2.5 HP",
      description:
        "Servis unit dinding 2.0–2.5 HP dari RM 140 dan cuci kimia dari RM 210: beban ruang tamu, berapa lama lawatan, dan kadar pukal dari 20 unit.",
      eyebrow: "Kapasiti · dinding 2.0–2.5 HP",
      h1: "Servis aircond dinding 2.0–2.5 HP",
      lead: "Ini kelas ruang tamu: kira-kira 18,000–24,000 BTU/j, gegelung lebih besar, cucian lebih lama. Servis RM 140, cuci kimia RM 210, overhaul RM 780 — dan lawatannya lebih lama daripada unit bilik tidur, kerana lebih banyak gegelung dibersihkan dan lebih banyak kondensat dialirkan.",
      intro: [
        "Unit dinding 2.0–2.5 HP biasanya dibeli untuk ruang yang benar-benar didiami: ruang tamu, pejabat kecil, bilik belakang kedai. Ia berjalan lebih lama daripada unit bilik tidur di banyak rumah dan mengalirkan udara kira-kira dua kali ganda, bermakna dua kali ganda habuk pada penapis yang hanya sedikit lebih besar.",
        "Sebab itu harga naik pada 2.0 HP kemudian kekal rata hingga 2.5 HP. Kelas ini berkongsi kelas gegelung, kerjanya sama, dan angka di bawah ialah baris yang diluluskan untuk kelas ini sahaja.",
      ],
      priceTitle: "Harga yang diluluskan untuk kelas ini",
      priceBody:
        "Harga tetap seunit, unit dinding 2.0–2.5 HP. Paip tembaga, braket dan gas berharga berasingan daripada baris bahan yang diluluskan, dan diluluskan sebelum kerja.",
      columnService: "Kerja",
      columnScope: "Untuk",
      columnPrice: "Harga",
      useTitle: "Untuk apa kelas ini sesuai",
      useIntro:
        "Di mana 2.0–2.5 HP berbaloi dengan kos tambahan, dan keadaan di mana unit lebih kecil bersama servis yang betul sudah memadai.",
      uses: [
        {
          title: "Ruang tamu atau ruang terbuka, 25–35 m²",
          body: "Satu unit menampung ruang kongsi yang terbuka ke dapur atau koridor memerlukan beban dikira, bukan diagak. Kaca menghadap barat, empat penghuni dan siling panas mendorong bilik sebesar ini ke arah 2.5 HP.",
        },
        {
          title: "Pejabat kecil atau bilik konsultasi",
          body: "Dua hingga empat orang, pintu yang terbuka sepanjang hari dan peralatan yang mengeluarkan haba. 2.0 HP meliputi kebanyakan bilik sebesar ini; plat kadar dan beban menentukan hujung kelas yang betul.",
        },
        {
          title: "Titik di mana unit bilik tidur tidak lagi mampu",
          body: "Jika unit 1.5 HP berfungsi baik bertahun-tahun dan kini tidak, periksa aliran udara dan gas dahulu. Jika kedua-duanya betul, inilah kelas penggantinya — dan menggantikan unit lebih murah daripada kompresor yang gagal kerana berjalan pada hadnya.",
        },
      ],
      bulkTitle: "Kadar pukal untuk kelas ini",
      bulkBody:
        "Tangga kadar yang diterbitkan untuk 2.0–2.5 HP, seunit. Tahap yang sama seperti setiap kelas dinding: 5% pada 5–9 unit, 10% pada 10–19, 15% pada 20–49, 20% pada 50–99 dan 25% dari 100 unit, disahkan secara bertulis.",
      bulkColumnUnits: "Unit",
      bulkColumnService: "Servis biasa",
      bulkColumnWash: "Cuci kimia",
      timingTitle: "Berapa lama lawatan",
      timing: [
        {
          label: "Servis biasa",
          body: "Sekitar sejam seunit — sedikit lebih lama daripada kelas 1.0–1.5 HP, kerana permukaan gegelung lebih besar dan laluan saliran biasanya lebih panjang.",
        },
        {
          label: "Cuci kimia",
          body: "Sekitar dua jam: prosedur yang sama seperti kelas lebih kecil dengan lebih banyak permukaan untuk dirawat, dibilas dan dibuktikan sebelum selongsong dipasang kembali.",
        },
        {
          label: "Overhaul kimia",
          body: "Dua hingga tiga jam. Gegelung dikeluarkan daripada selongsong, jadi ini kerja atas meja, bukan beg di dinding — dan untuk unit 2.5 HP biasanya dua orang.",
        },
      ],
      rhythmTitle: "Berapa kerap kelas ini memerlukannya",
      rhythm: [
        "Unit ruang tamu yang berjalan setiap petang memerlukan lawatan setiap empat bulan; yang berjalan sepanjang hari, setiap tiga bulan. Nilailah mengikut jam penggunaan, bukan kalendar.",
        "Unit 2.0–2.5 HP yang diservis tepat masa bertahan lebih lama daripada unit lebih kecil yang dipaksa menampung bilik yang sama, kerana ia kurang kitaran pendek. Penjimatan itu masuk ke kompresor, bukan ke invois.",
      ],
      faqTitle: "Soalan 2.0–2.5 HP",
      faqs: [
        {
          question: "Berapa kos cuci kimia aircond 2.5 HP?",
          answer:
            "RM 210 untuk kelas 2.0–2.5 HP, sama seperti 2.0 HP. Servis biasa RM 140, overhaul RM 780 dan pemasangan standard RM 420.",
        },
        {
          question: "Mengapa servis 2.0 HP lebih mahal daripada 1.5 HP?",
          answer:
            "Gegelung lebih besar dan saliran lebih panjang mengambil lebih banyak masa dan bahan kimia. Kelas ini menghargai kerja itu — dan 2.0 serta 2.5 HP berkongsi kelas kerana kerjanya serupa.",
        },
        {
          question: "Perlukah dua juruteknik untuk unit 2.5 HP?",
          answer:
            "Tidak untuk servis atau cucian. Untuk overhaul, biasanya ya: unit dalaman lebih berat, ia ditanggalkan daripada dinding, dan seorang tidak dapat memegangnya sambil bekerja dengan selamat.",
        },
        {
          question: "Cuci atau servis — mana yang unit saya perlukan?",
          answer:
            "Jika aliran udara menurun dan saliran berbau, cucilah: servis membersihkan penapis dan permukaan, cucian membersihkan gegelung itu sendiri. Jika unit masih menyejuk seperti biasa, servis sudah memadai.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab servis unit dinding", key: "wallMountServicing" },
        { label: "Servis 1.0–1.5 HP", key: "wallHp15" },
        { label: "Servis 3.0–3.5 HP", key: "wallHp35" },
        { label: "Cuci kimia unit dinding", key: "wallWash" },
        { label: "Overhaul kimia unit dinding", key: "wallOverhaul" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteBody:
        "Beritahu bilangan unit, bilik dan saiznya. Anda akan menerima pengesahan kelas, harga bertulis dan tetingkap lawatan.",
      bookCta: "Tempah servis 2.0–2.5 HP",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "2.0–2.5 匹壁挂空调保养：价格与范围",
      description:
        "壁挂式 2.0–2.5 匹常规保养 RM 140 起、化学清洗 RM 210 起：客厅负荷、上门时长，以及 20 台以上的批量价。",
      eyebrow: "匹数 · 壁挂 2.0–2.5 匹",
      h1: "2.0–2.5 匹壁挂式空调保养",
      lead: "这是客厅档：约 18,000–24,000 BTU/小时，蒸发器更大、清洗更久。常规保养 RM 140，化学清洗 RM 210，化学大修 RM 780 —— 上门时间也比卧室机长，因为要洗的蒸发器面积更大，要排走的冷凝水更多。",
      intro: [
        "2.0–2.5 匹壁挂机通常买给一家人真正活动的那间房：客厅、小办公室、店面的后间。在很多家里，它比卧室机开得更久，送风量约是两倍，而滤网只大了一点，于是积灰速度也是两倍。",
        "这就是为什么价格在 2.0 匹上一个台阶，到 2.5 匹就不再涨。两者同属一个蒸发器等级，工时相同；下面的数字只属于这一档的已核准价格。",
      ],
      priceTitle: "本档已核准价格",
      priceBody:
        "壁挂 2.0–2.5 匹，每台固定价。铜管、支架和冷媒按已核准的材料价另行计算，开工前确认。",
      columnService: "项目",
      columnScope: "适用",
      columnPrice: "价格",
      useTitle: "这一档适合什么空间",
      useIntro: "2.0–2.5 匹多花的钱在哪里值得 —— 以及哪些情况其实小机配一次正经保养就够了。",
      uses: [
        {
          title: "客厅或开放式空间，25–35 m²",
          body: "一台机器守住连着厨房或走廊的公共空间，负荷要算，不能猜。西晒玻璃、四个人、热屋顶，会把这种面积推向 2.5 匹。",
        },
        {
          title: "小办公室或诊室",
          body: "二到四个人、门整天开、设备在发热。2.0 匹能覆盖这种面积的多数房间；铭牌上的额定制冷量和实际负荷，决定该落在这一档的哪一端。",
        },
        {
          title: "卧室机开始撑不住的时候",
          body: "1.5 匹用了多年一直没问题，现在不行了，先查风量和冷媒。两者都正常，这一档就是它的替代 —— 换机器，比让压缩机长期满负荷跑到坏掉便宜。",
        },
      ],
      bulkTitle: "本档批量价",
      bulkBody:
        "2.0–2.5 匹的已公布单价阶梯。与所有壁挂档相同：5–9 台 5%，10–19 台 10%，20–49 台 15%，50–99 台 20%，100 台起 25%，并附书面确认。",
      bulkColumnUnits: "台数",
      bulkColumnService: "常规保养",
      bulkColumnWash: "化学清洗",
      timingTitle: "上门要多久",
      timing: [
        {
          label: "常规保养",
          body: "每台约一小时 —— 比 1.0–1.5 匹稍长，因为蒸发器受风面更大，排水走线通常更长。",
        },
        {
          label: "化学清洗",
          body: "约两小时：流程与小档相同，只是要处理的面积更多，冲洗更久，装回外壳前还要验证排水。",
        },
        {
          label: "化学大修",
          body: "两到三小时。蒸发器要从外壳里取出，属于台面作业而不是挂个清洗袋 —— 2.5 匹通常要两个人。",
        },
      ],
      rhythmTitle: "这一档多久需要一次",
      rhythm: [
        "每晚都开的客厅机，每四个月一次；整天开的，每三个月。按使用小时判断，不要按日历。",
        "按时保养的 2.0–2.5 匹，比一台被硬撑去覆盖同一个房间的小机器更耐久，因为它启停更少。省下的是压缩机的钱，不是账单上的钱。",
      ],
      faqTitle: "2.0–2.5 匹常见问题",
      faqs: [
        {
          question: "2.5 匹空调化学清洗多少钱？",
          answer:
            "2.0–2.5 匹一档为 RM 210，与 2.0 匹相同。常规保养 RM 140，化学大修 RM 780，标准安装 RM 420。",
        },
        {
          question: "2.0 匹为什么比 1.5 匹贵？",
          answer:
            "蒸发器更大、排水更长，花的时间和药水都更多。这一档的价格反映的是这份工 —— 2.0 与 2.5 匹共用一档，因为工作完全相同。",
        },
        {
          question: "2.5 匹需要两个师傅吗？",
          answer:
            "保养和清洗不用。化学大修通常要：室内机更重，要从墙上拆下，一个人没法既托住它又安全作业。",
        },
        {
          question: "我的机器该清洗还是保养？",
          answer:
            "风量变小、排水有味道，就该清洗：常规保养清的是滤网和表面，化学清洗清的是蒸发器本身。如果制冷仍正常，一次保养足够。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "壁挂机保养总览", key: "wallMountServicing" },
        { label: "1.0–1.5 匹保养", key: "wallHp15" },
        { label: "3.0–3.5 匹保养", key: "wallHp35" },
        { label: "壁挂化学清洗", key: "wallWash" },
        { label: "壁挂化学大修", key: "wallOverhaul" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteBody:
        "告诉我们台数、房间与面积，我们会确认匹数档、书面价格与上门时段。",
      bookCta: "预约 2.0–2.5 匹保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },

  wall35: {
    en: {
      title: "3.0–3.5 HP Wall Aircond Service Price",
      description:
        "Wall-mounted 3.0–3.5 HP servicing from RM 170 and chemical wash from RM 250: the top of the wall range, two-person overhauls, and bulk rates from 20 units.",
      eyebrow: "Capacity · wall-mounted 3.0–3.5 HP",
      h1: "3.0–3.5 HP wall-mounted aircond servicing",
      lead: "The largest wall split sold in Malaysia. Servicing is RM 170, a chemical wash RM 250, an overhaul RM 890 — and above 3.5 HP there is no wall-mounted unit at all, which is why this page ends the wall range.",
      intro: [
        "A 3.0–3.5 HP wall unit is a big machine on a bracket: a large coil, a heavy indoor unit and a copper run sized for it. It gets bought for shop floors, halls and large living areas where a cassette cannot be recessed, and it gets serviced less often than it should because reaching it is awkward.",
        "This band is the ceiling of the wall range. Wall-mounted splits are not manufactured above 3.5 HP, so a quotation for a 4.0 or 5.0 HP wall unit is a quotation for something nobody makes — and no such row is published here.",
      ],
      priceTitle: "Approved prices for this band",
      priceBody:
        "Fixed prices per unit, wall-mounted 3.0–3.5 HP. Copper pipe in this band is RM 32 per foot; brackets, gas and anything beyond the standard installation run are quoted and approved before work.",
      columnService: "Work",
      columnScope: "Applies to",
      columnPrice: "Price",
      useTitle: "What this band is sized for",
      useIntro:
        "Three places a 3.0–3.5 HP wall unit earns its keep — and the moment it is the wrong machine entirely.",
      uses: [
        {
          title: "Shop floors and halls, 40–55 m²",
          body: "One unit over a trading floor or a hall. The load is rarely just the floor area: doors that open, people moving through and equipment all add to it, so size on the calculation rather than on the room's length and width.",
        },
        {
          title: "Large living areas without a ceiling void",
          body: "Where a cassette cannot be recessed, this is the last wall band that will hold the room. The indoor unit is heavy enough that the bracket and the wall fixing matter as much as the gas charge.",
        },
        {
          title: "The end of the wall range",
          body: "There is no 4.0 HP wall split. If a job wants more than about 3.5 HP of wall unit, the honest answers are two smaller units, a ceiling cassette, or a floor-standing machine — each priced on its own page.",
        },
      ],
      bulkTitle: "Bulk rates for this band",
      bulkBody:
        "The published ladder for 3.0–3.5 HP, per unit. The tiers match every other wall band — 5%, 10%, 15%, 20% and 25% from 100 units — and a written quotation after a site check confirms the job.",
      bulkColumnUnits: "Units",
      bulkColumnService: "Normal servicing",
      bulkColumnWash: "Chemical wash",
      timingTitle: "How long the visit takes",
      timing: [
        {
          label: "Normal service",
          body: "About an hour to ninety minutes: the coil face is large, the drain run is long, and the unit sits high enough to need a proper ladder.",
        },
        {
          label: "Chemical wash",
          body: "Two to two and a half hours. More coil surface, more rinse water, and a drain that has to be proved before the casing goes back on.",
        },
        {
          label: "Chemical overhaul",
          body: "Three hours or more, usually two technicians: the indoor unit is heavy and comes off the wall for bench work, so one person cannot hold it and clean it.",
        },
      ],
      rhythmTitle: "How often this band needs it",
      rhythm: [
        "A shop-floor unit running ten to twelve hours a day wants a wash every six months with a service in between; a large living-room unit running evenings can stretch to four to six months between visits.",
        "Because this band is hard to reach, visits get postponed — which is exactly how a coil ends up needing an overhaul instead of a wash. The interval matters more here than on a bedroom unit.",
      ],
      faqTitle: "3.0–3.5 HP questions",
      faqs: [
        {
          question: "How much is servicing a 3.5 HP aircond?",
          answer:
            "RM 170 for normal servicing and RM 250 for a chemical wash in the 3.0–3.5 HP band. A chemical overhaul is RM 890, dismantling RM 180 and standard installation RM 460.",
        },
        {
          question: "Is there a 4 HP or 5 HP wall-mounted unit?",
          answer:
            "No. Wall splits stop at 3.5 HP; 4.0 and 5.0 HP exist as ceiling cassettes and floor-standing units. A quotation for a 4 HP wall unit is a quotation for a machine nobody manufactures.",
        },
        {
          question: "Why does a 3.0 HP unit cost more to wash than a 2.5 HP one?",
          answer:
            "Bigger coil, longer drain, more chemical and more time — and at this size the indoor unit often needs two people to handle safely, which the band price reflects.",
        },
        {
          question: "Can you service a unit mounted high on a wall?",
          answer:
            "Yes, with the right ladder and a second person for the casing. Tell us at booking if the unit is above a stairwell, a fixed fitting or a shop counter so the visit is planned for it.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Wall-mounted servicing hub", key: "wallMountServicing" },
        { label: "1.0–1.5 HP servicing", key: "wallHp15" },
        { label: "2.0–2.5 HP servicing", key: "wallHp25" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Bulk wall rates, 20+ units", key: "bulkWall" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteBody:
        "Tell us how many units, which rooms and how big they are. You get the band confirmed, the price in writing and a visit window.",
      bookCta: "Book a 3.0–3.5 HP service",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Harga Servis Aircond Dinding 3.0–3.5 HP",
      description:
        "Servis unit dinding 3.0–3.5 HP dari RM 170 dan cuci kimia dari RM 250: had atas julat dinding, overhaul dua orang, dan kadar pukal dari 20 unit.",
      eyebrow: "Kapasiti · dinding 3.0–3.5 HP",
      h1: "Servis aircond dinding 3.0–3.5 HP",
      lead: "Unit dinding terbesar yang dijual di Malaysia. Servis RM 170, cuci kimia RM 250, overhaul RM 890 — dan melebihi 3.5 HP tiada unit dinding langsung, sebab itu halaman ini menamatkan julat dinding.",
      intro: [
        "Unit dinding 3.0–3.5 HP ialah mesin besar di atas braket: gegelung besar, unit dalaman berat dan laluan tembaga yang disaiz untuknya. Ia dibeli untuk lantai kedai, dewan dan ruang tamu besar yang tidak boleh menerima cassette, dan ia diservis lebih jarang daripada sepatutnya kerana aksesnya menyusahkan.",
        "Kelas ini ialah siling julat dinding. Unit dinding tidak dikilangkan melebihi 3.5 HP, jadi sebut harga untuk unit dinding 4.0 atau 5.0 HP ialah sebut harga untuk sesuatu yang tiada pengeluar — dan tiada baris sebegitu diterbitkan di sini.",
      ],
      priceTitle: "Harga yang diluluskan untuk kelas ini",
      priceBody:
        "Harga tetap seunit, unit dinding 3.0–3.5 HP. Paip tembaga dalam kelas ini RM 32 sekaki; braket, gas dan apa-apa melebihi pemasangan standard disebut harga dan diluluskan sebelum kerja.",
      columnService: "Kerja",
      columnScope: "Untuk",
      columnPrice: "Harga",
      useTitle: "Untuk apa kelas ini sesuai",
      useIntro:
        "Tiga tempat unit dinding 3.0–3.5 HP berbaloi — dan saat ia sama sekali mesin yang salah.",
      uses: [
        {
          title: "Lantai kedai dan dewan, 40–55 m²",
          body: "Satu unit di atas lantai perniagaan atau dewan. Bebannya jarang hanya keluasan lantai: pintu yang terbuka, orang lalu-lalang dan peralatan semuanya menambah, jadi saizkan mengikut kiraan, bukan panjang dan lebar bilik.",
        },
        {
          title: "Ruang tamu besar tanpa ruang siling",
          body: "Di tempat cassette tidak boleh ditenggelamkan, inilah kelas dinding terakhir yang mampu menampung ruang itu. Unit dalamannya cukup berat sehingga braket dan pengikat dinding sama pentingnya dengan cas gas.",
        },
        {
          title: "Penghujung julat dinding",
          body: "Tiada unit dinding 4.0 HP. Jika kerja memerlukan lebih daripada kira-kira 3.5 HP unit dinding, jawapan jujurnya ialah dua unit lebih kecil, cassette siling, atau unit berdiri lantai — setiap satu berharga di halamannya sendiri.",
        },
      ],
      bulkTitle: "Kadar pukal untuk kelas ini",
      bulkBody:
        "Tangga kadar yang diterbitkan untuk 3.0–3.5 HP, seunit. Tahapnya sama dengan setiap kelas dinding lain; dari 100 unit kerja disebut harga secara bertulis selepas pemeriksaan tapak.",
      bulkColumnUnits: "Unit",
      bulkColumnService: "Servis biasa",
      bulkColumnWash: "Cuci kimia",
      timingTitle: "Berapa lama lawatan",
      timing: [
        {
          label: "Servis biasa",
          body: "Sekitar sejam hingga sembilan puluh minit: permukaan gegelung besar, laluan saliran panjang, dan unit diletakkan cukup tinggi sehingga memerlukan tangga yang betul.",
        },
        {
          label: "Cuci kimia",
          body: "Dua hingga dua setengah jam. Lebih banyak permukaan gegelung, lebih banyak air bilasan, dan saliran yang mesti dibuktikan sebelum selongsong dipasang kembali.",
        },
        {
          label: "Overhaul kimia",
          body: "Tiga jam atau lebih, biasanya dua juruteknik: unit dalaman berat dan ditanggalkan daripada dinding untuk kerja atas meja, jadi seorang tidak dapat memegangnya sambil mencuci.",
        },
      ],
      rhythmTitle: "Berapa kerap kelas ini memerlukannya",
      rhythm: [
        "Unit lantai kedai yang berjalan sepuluh hingga dua belas jam sehari memerlukan cucian setiap enam bulan dengan servis di antaranya; unit ruang tamu besar yang berjalan waktu petang boleh bertahan empat hingga enam bulan antara lawatan.",
        "Kerana kelas ini susah dicapai, lawatan sering ditangguhkan — dan begitulah gegelung akhirnya memerlukan overhaul dan bukan cucian. Sela masa lebih penting di sini berbanding unit bilik tidur.",
      ],
      faqTitle: "Soalan 3.0–3.5 HP",
      faqs: [
        {
          question: "Berapa kos servis aircond 3.5 HP?",
          answer:
            "RM 170 untuk servis biasa dan RM 250 untuk cuci kimia dalam kelas 3.0–3.5 HP. Overhaul kimia RM 890, tanggal unit RM 180 dan pemasangan standard RM 460.",
        },
        {
          question: "Adakah unit dinding 4 HP atau 5 HP?",
          answer:
            "Tiada. Unit dinding berhenti pada 3.5 HP; 4.0 dan 5.0 HP wujud sebagai cassette siling dan unit berdiri lantai. Sebut harga untuk unit dinding 4 HP ialah sebut harga untuk mesin yang tiada siapa mengeluarkannya.",
        },
        {
          question: "Mengapa cucian unit 3.0 HP lebih mahal daripada 2.5 HP?",
          answer:
            "Gegelung lebih besar, saliran lebih panjang, lebih banyak bahan kimia dan lebih banyak masa — dan pada saiz ini unit dalaman sering memerlukan dua orang untuk dikendalikan dengan selamat, yang tercermin dalam harga kelas.",
        },
        {
          question: "Bolehkah servis unit yang dipasang tinggi di dinding?",
          answer:
            "Boleh, dengan tangga yang betul dan orang kedua untuk selongsong. Beritahu kami semasa tempahan jika unit berada di atas tangga, lekapan tetap atau kaunter kedai supaya lawatan dirancang untuknya.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab servis unit dinding", key: "wallMountServicing" },
        { label: "Servis 1.0–1.5 HP", key: "wallHp15" },
        { label: "Servis 2.0–2.5 HP", key: "wallHp25" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Kadar pukal dinding, 20+ unit", key: "bulkWall" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteBody:
        "Beritahu bilangan unit, bilik dan saiznya. Anda akan menerima pengesahan kelas, harga bertulis dan tetingkap lawatan.",
      bookCta: "Tempah servis 3.0–3.5 HP",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "3.0–3.5 匹壁挂空调保养：价格与范围",
      description:
        "壁挂式 3.0–3.5 匹常规保养 RM 170 起、化学清洗 RM 250 起：壁挂机的顶档、需两人配合的大修，以及 20 台以上的批量价。",
      eyebrow: "匹数 · 壁挂 3.0–3.5 匹",
      h1: "3.0–3.5 匹壁挂式空调保养",
      lead: "这是马来西亚在售的最大壁挂机。常规保养 RM 170，化学清洗 RM 250，化学大修 RM 890 —— 而 3.5 匹以上就是没有壁挂机，所以这一页是壁挂范围的终点。",
      intro: [
        "3.0–3.5 匹壁挂机是挂在支架上的大家伙：大蒸发器、沉重的室内机，以及为它配的铜管线路。它多用在吊顶做不了嵌入机的店面、礼堂和大客厅，也正因为不好够到，最常被推迟保养。",
        "这一档是壁挂范围的天花板。3.5 匹以上厂商不生产壁挂机，所以任何 4.0 或 5.0 匹壁挂机的报价，报的都是不存在的东西 —— 本站也不存在这样的价格行。",
      ],
      priceTitle: "本档已核准价格",
      priceBody:
        "壁挂 3.0–3.5 匹，每台固定价。本档铜管每英尺 RM 32；支架、冷媒以及标准安装范围以外的工程，另行报价并在开工前确认。",
      columnService: "项目",
      columnScope: "适用",
      columnPrice: "价格",
      useTitle: "这一档适合什么空间",
      useIntro: "3.0–3.5 匹壁挂机真正划算的三种场合 —— 以及它彻底不对的那一刻。",
      uses: [
        {
          title: "店面与礼堂，40–55 m²",
          body: "一台机器管一层营业面积或一个礼堂。负荷很少只是地面面积：门开开合合、人流走动、设备发热都在加码，所以要按计算结果定档，而不是按房间的长宽。",
        },
        {
          title: "没有吊顶的大客厅",
          body: "嵌入式卡式机装不进去的地方，这是最后一个撑得住房间的壁挂档。室内机够重，支架与墙体固定和冷媒充注一样重要。",
        },
        {
          title: "壁挂范围的尽头",
          body: "没有 4.0 匹壁挂机。如果工程需要超过约 3.5 匹的壁挂能力，诚实的答案是两台小机、一台天花卡式机，或一台座地机 —— 各自有自己的价格页面。",
        },
      ],
      bulkTitle: "本档批量价",
      bulkBody:
        "3.0–3.5 匹的已公布单价阶梯，档位与所有壁挂档一致：5%、10%、15%、20%、100 台起 25%，并在实地勘查后以书面报价确认。",
      bulkColumnUnits: "台数",
      bulkColumnService: "常规保养",
      bulkColumnWash: "化学清洗",
      timingTitle: "上门要多久",
      timing: [
        {
          label: "常规保养",
          body: "一小时到一小时半：蒸发器受风面大、排水路线长，而且机器装得够高，需要正规梯子。",
        },
        {
          label: "化学清洗",
          body: "两到两个半小时。要处理的蒸发器面积更大、冲洗用水更多，装回外壳之前还要验证排水。",
        },
        {
          label: "化学大修",
          body: "三小时以上，通常两人：室内机很重，要拆下墙做台面作业，一个人无法既托住它又清洗。",
        },
      ],
      rhythmTitle: "这一档多久需要一次",
      rhythm: [
        "店面机每天开十到十二小时，每六个月清洗一次、中间穿插常规保养；大客厅只在晚上开的，可以四到六个月一次。",
        "因为这一档不好够到，上门总被推后 —— 蒸发器最后需要大修而不是清洗，正是这样来的。这里的间隔比卧室机更要紧。",
      ],
      faqTitle: "3.0–3.5 匹常见问题",
      faqs: [
        {
          question: "3.5 匹空调保养多少钱？",
          answer:
            "3.0–3.5 匹一档，常规保养 RM 170，化学清洗 RM 250。化学大修 RM 890，拆机 RM 180，标准安装 RM 460。",
        },
        {
          question: "有 4 匹或 5 匹的壁挂机吗？",
          answer:
            "没有。壁挂机止于 3.5 匹；4.0 与 5.0 匹只有天花卡式机和座地机。给 4 匹壁挂机报价，等于给一台没人生产的机器报价。",
        },
        {
          question: "3.0 匹为什么比 2.5 匹清洗贵？",
          answer:
            "蒸发器更大、排水更长、药水与工时都更多 —— 而且到了这个尺寸，室内机常常要两个人才能安全搬动，档价反映的正是这些。",
        },
        {
          question: "装在墙高处的机器也能保养吗？",
          answer:
            "可以，但需要合适的梯子，外壳要第二个人扶。如果机器在楼梯井上方、固定装修旁或店面上方，预约时告诉我们，好按这个条件安排上门。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "壁挂机保养总览", key: "wallMountServicing" },
        { label: "1.0–1.5 匹保养", key: "wallHp15" },
        { label: "2.0–2.5 匹保养", key: "wallHp25" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "壁挂批量价，20 台以上", key: "bulkWall" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteBody:
        "告诉我们台数、房间与面积，我们会确认匹数档、书面价格与上门时段。",
      bookCta: "预约 3.0–3.5 匹保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  cassette15: {
    en: {
      title: "1.0–1.5 HP Cassette Aircond Service Price",
      description:
        "Ceiling cassette 1.0–1.5 HP servicing from RM 160 and chemical wash from RM 190: panel access, pump checks, how long it takes, and bulk rates from 20 units.",
      eyebrow: "Capacity · ceiling cassette 1.0–1.5 HP",
      h1: "1.0–1.5 HP ceiling cassette aircond servicing",
      lead: "A cassette in a small room: 1.0–1.5 HP, one ceiling panel, one condensate pump. Servicing is RM 160, a chemical wash RM 190, an overhaul RM 780 — prices set by the panel and the pump, not by the size of the room.",
      intro: [
        "The smallest cassette in the range is usually bought where a wall unit would look wrong or would blow straight onto a desk: a clinic room, a small office, a consultation space, a back room with a false ceiling already in place. The work is the same as any cassette — panel off, pump proved, coil cleaned — and that work is what the price measures.",
        "Every figure on this page is the approved row for this band. Where a price is sold across a wider range — dismantling and relocation are listed for 1.0–2.5 HP — the row is printed with its own range beside it, because that is the figure you will actually be quoted.",
      ],
      priceTitle: "Approved prices for this band",
      priceBody:
        "Fixed prices per unit, ceiling cassette 1.0–1.5 HP. Dismantling and relocation are approved across 1.0–2.5 HP, so their rows cover this band and the next one.",
      priceNote:
        "Two rows carry a wider range than this page: dismantling and relocation are approved for 1.0–2.5 HP. Nothing is split or averaged to look like a 1.0–1.5 HP figure.",
      columnService: "Work",
      columnScope: "Applies to",
      columnPrice: "Price",
      useTitle: "What this band is sized for",
      useIntro:
        "Where a small cassette makes sense — and where a wall unit would have done the same job for less.",
      uses: [
        {
          title: "A clinic room or consultation space",
          body: "One panel in a ceiling where a wall unit would blow across a desk or a treatment chair. A cassette spreads air four ways, which is why clinics choose them even at this size.",
        },
        {
          title: "A small office with a false ceiling",
          body: "One or two people and a suspended ceiling already in place. The pump and the drain fall decide whether the cassette is the right choice; a wall unit needs far less ceiling work.",
        },
        {
          title: "The band where access costs most",
          body: "At 1.0–1.5 HP the cassette price is dominated by panel access and the pump test rather than the coil. In a tight ceiling void, expect the same time as a much larger unit.",
        },
      ],
      bulkTitle: "Bulk rates for this band",
      bulkBody:
        "The published cassette ladder for 1.0–1.5 HP, per unit. 20–49 takes 15% off, 50–99 takes 20% and 100 units and above take 25%, with the job confirmed in writing after a site check.",
      bulkColumnUnits: "Units",
      bulkColumnService: "Normal servicing",
      bulkColumnWash: "Chemical wash",
      timingTitle: "How long the visit takes",
      timing: [
        {
          label: "Normal service",
          body: "60–90 minutes per cassette: panel off, filters and blower cleaned, drain pan and condensate pump tested, ceiling tiles refitted.",
        },
        {
          label: "Chemical wash",
          body: "Two to three hours: the coil is treated and flushed through the panel opening, the blower assembly is cleaned, the pump line is washed through, and the panel goes back clean.",
        },
        {
          label: "Chemical overhaul",
          body: "A booked day rather than a stopgap visit: the unit comes down, the ceiling void is opened, and the coil work happens off the ladder. Two technicians on the larger panels.",
        },
      ],
      rhythmTitle: "How often a cassette like this needs it",
      rhythm: [
        "An office running normal hours: every four to six months. A clinic or a shop with the doors open all day: every six months, with filter washing in between.",
        "The pump is the part that fails quietly. A service proves it, which is why a cassette visit is not the same job as a wall-unit service even at the same horsepower.",
      ],
      faqTitle: "1.0–1.5 HP cassette questions",
      faqs: [
        {
          question: "How much is a chemical wash for a 1.5 HP cassette?",
          answer:
            "RM 190 for the 1.0–1.5 HP band. Normal servicing is RM 160, a chemical overhaul RM 780 and standard installation RM 390.",
        },
        {
          question: "Why is a cassette dearer than a wall unit at the same HP?",
          answer:
            "Panel access and the condensate pump. A wall unit is serviced from a step ladder with the casing left on; a cassette is serviced through a ceiling panel and its drain has to be proved, which takes longer.",
        },
        {
          question: "Do you have to open the ceiling?",
          answer:
            "No. A service and a wash both happen through the panel opening. The void is only opened for an installation, an overhaul or a pump change, and that is priced and agreed separately.",
        },
        {
          question: "Can it be done outside office hours?",
          answer:
            "Yes, and for most offices it is. Tell us the access rules when booking — lift bookings and after-hours permission are easier to arrange before the day than on it.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Ceiling cassette servicing hub", key: "cassetteServicing" },
        { label: "2.0–2.5 HP cassette servicing", key: "cassetteHp25" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Cassette chemical overhaul", key: "cassetteOverhaul" },
        { label: "Bulk cassette rates, 20+ units", key: "bulkCassette" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteBody:
        "Tell us how many cassettes, the rooms they serve and whether the ceiling void is accessible. You get the band confirmed, the price in writing and a visit window.",
      bookCta: "Book a 1.0–1.5 HP cassette service",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Harga Servis Aircond Cassette 1.0–1.5 HP",
      description:
        "Servis cassette siling 1.0–1.5 HP dari RM 160 dan cuci kimia dari RM 190: akses panel, pemeriksaan pam, berapa lama, dan kadar pukal dari 20 unit.",
      eyebrow: "Kapasiti · cassette siling 1.0–1.5 HP",
      h1: "Servis aircond cassette siling 1.0–1.5 HP",
      lead: "Cassette di ruang kecil: 1.0–1.5 HP, satu panel siling, satu pam kondensat. Servis RM 160, cuci kimia RM 190, overhaul RM 780 — harga ditentukan oleh panel dan pam, bukan keluasan bilik.",
      intro: [
        "Cassette terkecil dalam julat ini biasanya dibeli di tempat unit dinding tidak sesuai atau akan meniup terus ke meja: bilik klinik, pejabat kecil, ruang konsultasi, bilik belakang yang sudah ada siling gantung. Kerjanya sama seperti cassette lain — panel dibuka, pam dibuktikan, gegelung dibersihkan — dan kerja itulah yang diukur oleh harga.",
        "Setiap angka di halaman ini ialah baris yang diluluskan untuk kelas ini. Di mana harga dijual merentas julat lebih luas — tanggal unit dan pindah unit disenaraikan untuk 1.0–2.5 HP — baris itu dicetak dengan julatnya sendiri, kerana itulah angka yang akan disebut kepada anda.",
      ],
      priceTitle: "Harga yang diluluskan untuk kelas ini",
      priceBody:
        "Harga tetap seunit, cassette siling 1.0–1.5 HP. Tanggal unit dan pindah unit diluluskan merentas 1.0–2.5 HP, jadi barisnya meliputi kelas ini dan kelas seterusnya.",
      priceNote:
        "Dua baris membawa julat lebih luas daripada halaman ini: tanggal unit dan pindah unit diluluskan untuk 1.0–2.5 HP. Tiada apa dipecahkan atau dipuratakan supaya kelihatan seperti harga 1.0–1.5 HP.",
      columnService: "Kerja",
      columnScope: "Untuk",
      columnPrice: "Harga",
      useTitle: "Untuk apa kelas ini sesuai",
      useIntro:
        "Di mana cassette kecil masuk akal — dan di mana unit dinding sudah cukup dengan kos lebih rendah.",
      uses: [
        {
          title: "Bilik klinik atau ruang konsultasi",
          body: "Satu panel di siling di tempat unit dinding akan meniup melintang meja atau kerusi rawatan. Cassette menyebarkan udara ke empat arah, sebab itu klinik memilihnya walaupun pada saiz ini.",
        },
        {
          title: "Pejabat kecil dengan siling gantung",
          body: "Satu atau dua orang dan siling gantung sudah sedia ada. Pam dan kejatuhan saliran menentukan sama ada cassette pilihan yang betul; unit dinding memerlukan jauh lebih sedikit kerja siling.",
        },
        {
          title: "Kelas di mana akses paling mahal",
          body: "Pada 1.0–1.5 HP, harga cassette didominasi oleh akses panel dan ujian pam, bukan gegelung. Dalam ruang siling yang sempit, jangkakan masa yang sama seperti unit jauh lebih besar.",
        },
      ],
      bulkTitle: "Kadar pukal untuk kelas ini",
      bulkBody:
        "Tangga kadar cassette yang diterbitkan untuk 1.0–1.5 HP, seunit. 20–49 memberi diskaun 15%, 50–99 20% dan 100 unit ke atas 25%, dengan kerja disahkan secara bertulis selepas pemeriksaan tapak.",
      bulkColumnUnits: "Unit",
      bulkColumnService: "Servis biasa",
      bulkColumnWash: "Cuci kimia",
      timingTitle: "Berapa lama lawatan",
      timing: [
        {
          label: "Servis biasa",
          body: "60–90 minit setiap cassette: panel dibuka, penapis dan blower dibersihkan, dulang saliran dan pam kondensat diuji, jubin siling dipasang kembali.",
        },
        {
          label: "Cuci kimia",
          body: "Dua hingga tiga jam: gegelung dirawat dan dibilas melalui bukaan panel, pemasangan blower dibersihkan, laluan pam dibasuh, panel dipasang kembali bersih.",
        },
        {
          label: "Overhaul kimia",
          body: "Satu hari yang ditempah, bukan lawatan sementara: unit diturunkan, ruang siling dibuka, dan kerja gegelung dilakukan bukan dari tangga. Dua juruteknik untuk panel lebih besar.",
        },
      ],
      rhythmTitle: "Berapa kerap cassette sebegini memerlukannya",
      rhythm: [
        "Pejabat yang beroperasi waktu biasa: setiap empat hingga enam bulan. Klinik atau kedai yang pintunya terbuka sepanjang hari: setiap enam bulan, dengan penapis dibasuh di antaranya.",
        "Pam ialah komponen yang rosak secara senyap. Servis membuktikannya, sebab itu lawatan cassette bukan kerja yang sama dengan servis unit dinding walaupun kuasa kudanya sama.",
      ],
      faqTitle: "Soalan cassette 1.0–1.5 HP",
      faqs: [
        {
          question: "Berapa kos cuci kimia cassette 1.5 HP?",
          answer:
            "RM 190 untuk kelas 1.0–1.5 HP. Servis biasa RM 160, overhaul kimia RM 780 dan pemasangan standard RM 390.",
        },
        {
          question: "Mengapa cassette lebih mahal daripada unit dinding pada HP yang sama?",
          answer:
            "Akses panel dan pam kondensat. Unit dinding diservis dari tangga lipat dengan selongsong masih terpasang; cassette diservis melalui panel siling dan salirannya mesti dibuktikan, yang mengambil masa lebih lama.",
        },
        {
          question: "Perlukah siling dibuka?",
          answer:
            "Tidak. Servis dan cucian kedua-duanya berlaku melalui bukaan panel. Ruang siling hanya dibuka untuk pemasangan, overhaul atau penggantian pam, dan ia disebut harga serta dipersetujui secara berasingan.",
        },
        {
          question: "Boleh dibuat di luar waktu pejabat?",
          answer:
            "Boleh, dan bagi kebanyakan pejabat memang begitu. Beritahu kami peraturan akses semasa tempahan — tempahan lif dan kebenaran selepas waktu kerja lebih mudah diurus sebelum hari tersebut.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab servis cassette siling", key: "cassetteServicing" },
        { label: "Servis cassette 2.0–2.5 HP", key: "cassetteHp25" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Overhaul kimia cassette", key: "cassetteOverhaul" },
        { label: "Kadar pukal cassette, 20+ unit", key: "bulkCassette" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteBody:
        "Beritahu bilangan cassette, bilik yang dilayani dan sama ada ruang siling boleh diakses. Anda akan menerima pengesahan kelas, harga bertulis dan tetingkap lawatan.",
      bookCta: "Tempah servis cassette 1.0–1.5 HP",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "1.0–1.5 匹天花卡式空调保养价格",
      description:
        "天花卡式 1.0–1.5 匹常规保养 RM 160 起、化学清洗 RM 190 起：面板拆装、水泵检查、上门时长，以及 20 台以上的批量价。",
      eyebrow: "匹数 · 天花卡式 1.0–1.5 匹",
      h1: "1.0–1.5 匹天花卡式空调保养",
      lead: "小房间里的卡式机：1.0–1.5 匹、一块天花板面板、一个冷凝水泵。常规保养 RM 160，化学清洗 RM 190，化学大修 RM 780 —— 决定价格的是面板和水泵，不是房间面积。",
      intro: [
        "这一档最小的卡式机，通常装在壁挂机不好看、或会直接吹到桌子的地方：诊室、小办公室、咨询室，以及已经有吊顶的后间。活儿和其他卡式机一样 —— 拆面板、验证水泵、清洗蒸发器 —— 价格衡量的正是这份工。",
        "本页每个数字都是这一档的已核准价格行。有些价格是按更宽的范围批的 —— 拆机与移机就写在 1.0–2.5 匹 —— 这些行会连同自己的范围一起呈现，因为那才是实际会报给你的数字。",
      ],
      priceTitle: "本档已核准价格",
      priceBody:
        "天花卡式 1.0–1.5 匹，每台固定价。拆机与移机的核准范围是 1.0–2.5 匹，因此这两行同时覆盖本档与上一档。",
      priceNote:
        "有两行覆盖范围比本页更宽：拆机与移机按 1.0–2.5 匹核准。我们没有拆分或平均成「1.0–1.5 匹」的样子。",
      columnService: "项目",
      columnScope: "适用",
      columnPrice: "价格",
      useTitle: "这一档适合什么空间",
      useIntro: "小型卡式机划算的场合 —— 以及其实用壁挂机更省的地方。",
      uses: [
        {
          title: "诊室或咨询室",
          body: "壁挂机会横着吹过桌面或治疗椅的地方，就在吊顶上装一块面板。卡式机四面出风，这也是诊所在这一档也选它的原因。",
        },
        {
          title: "已有吊顶的小办公室",
          body: "一两个人、吊顶已经做好了。泵和排水坡度决定卡式机是不是对的选择；壁挂机需要的吊顶工程少得多。",
        },
        {
          title: "工时最受进出限制的一档",
          body: "1.0–1.5 匹的卡式机，价格主要由拆装面板和测水泵决定，而不是蒸发器。吊顶空间狭窄时，花的时间可能和更大的机器一样。",
        },
      ],
      bulkTitle: "本档批量价",
      bulkBody:
        "1.0–1.5 匹的已公布卡式阶梯，每台单价。20–49 台减 15%、50–99 台减 20%、100 台起减 25%，并在实地勘查后以书面报价确认。",
      bulkColumnUnits: "台数",
      bulkColumnService: "常规保养",
      bulkColumnWash: "化学清洗",
      timingTitle: "上门要多久",
      timing: [
        {
          label: "常规保养",
          body: "每台 60–90 分钟：拆面板、洗滤网与风轮、测试接水盘与冷凝水泵、装回天花板板。",
        },
        {
          label: "化学清洗",
          body: "两到三小时：药水处理蒸发器并从面板开口冲净，清洗风轮组件，疏通并冲洗水泵管路，面板洗净装回。",
        },
        {
          label: "化学大修",
          body: "这是要预约的一整天，不是顺手一趟：机器要拆下、吊顶要打开，蒸发器在梯子以外处理。大面板要两个人。",
        },
      ],
      rhythmTitle: "这种卡式机多久需要一次",
      rhythm: [
        "正常办公时间的办公室：每四到六个月一次。诊所或整天开门的店铺：每六个月一次，中间自己洗滤网。",
        "水泵是会安静坏掉的那个零件。保养会验证它 —— 所以同样匹数下，卡式机上门和壁挂机上门不是同一件事。",
      ],
      faqTitle: "1.0–1.5 匹卡式机常见问题",
      faqs: [
        {
          question: "1.5 匹卡式机化学清洗多少钱？",
          answer:
            "1.0–1.5 匹一档为 RM 190。常规保养 RM 160，化学大修 RM 780，标准安装 RM 390。",
        },
        {
          question: "同样匹数，为什么卡式机比壁挂机贵？",
          answer:
            "拆装面板和冷凝水泵。壁挂机站在人字梯上、外壳不用拆就能做完；卡式机要穿过天花板面板作业，排水还必须验证，时间自然更长。",
        },
        {
          question: "需要打开天花板吗？",
          answer:
            "不需要。常规保养和化学清洗都从面板开口进行。只有安装、大修或换水泵才打开吊顶，而那是单独报价、单独确认的。",
        },
        {
          question: "可以在下班后做吗？",
          answer:
            "可以，多数办公室也是这么安排的。预约时把进出规定告诉我们 —— 电梯预约和下班后许可，提前安排比当天再谈容易得多。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "天花卡式机保养总览", key: "cassetteServicing" },
        { label: "2.0–2.5 匹卡式机保养", key: "cassetteHp25" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "卡式机化学大修", key: "cassetteOverhaul" },
        { label: "卡式机批量价，20 台以上", key: "bulkCassette" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteBody:
        "告诉我们台数、服务的房间，以及吊顶是否方便进出，我们会确认匹数档、给出书面价格和上门时段。",
      bookCta: "预约 1.0–1.5 匹卡式机保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  cassette25: {
    en: {
      title: "2.0–2.5 HP Cassette Aircond Service Price",
      description:
        "Ceiling cassette 2.0–2.5 HP servicing from RM 200 and chemical wash from RM 230: meeting rooms and retail floors, panel access, and bulk rates from 20 units.",
      eyebrow: "Capacity · ceiling cassette 2.0–2.5 HP",
      h1: "2.0–2.5 HP ceiling cassette aircond servicing",
      lead: "The middle of the cassette range: 2.0–2.5 HP, meeting rooms and small retail floors. Servicing is RM 200, a chemical wash RM 230, an overhaul RM 880 — a step up from the smallest band because there is more coil to treat and more condensate to carry.",
      intro: [
        "2.0–2.5 HP is where cassette installations become the default in Malaysian offices: a meeting room for six to eight people, a small retail floor, a reception area. The coil is larger than the smallest band and the drain run is usually longer, and the price steps up for exactly that.",
        "The rows below are the approved figures for this band. Dismantling and relocation are approved across 1.0–2.5 HP, so they are printed with their own range rather than cut to fit the page.",
      ],
      priceTitle: "Approved prices for this band",
      priceBody:
        "Fixed prices per unit, ceiling cassette 2.0–2.5 HP. Dismantling and relocation are approved across 1.0–2.5 HP; copper runs, brackets and gas are quoted from the approved materials rows.",
      priceNote:
        "Dismantling and relocation carry the 1.0–2.5 HP range, not a 2.0–2.5 HP one. The row is shown as approved rather than narrowed to look tidier.",
      columnService: "Work",
      columnScope: "Applies to",
      columnPrice: "Price",
      useTitle: "What this band is sized for",
      useIntro:
        "Where 2.0–2.5 HP is the right cassette — and where it is being asked to do a 3.0–3.5 HP job.",
      uses: [
        {
          title: "A meeting room for six to eight people",
          body: "One cassette over a table where a wall unit would blow across the seats. At this size the unit holds a room with changing occupancy without short-cycling between meetings.",
        },
        {
          title: "A small retail floor or reception",
          body: "Doors that open all day, a ceiling void that already exists and a pump with somewhere to drain. Check the drain fall before the panel goes up — retrofitting one later costs more than the cassette.",
        },
        {
          title: "The band that covers most office rooms",
          body: "For a room of 25–35 m² with normal occupancy, this is usually the honest answer. 3.0–3.5 HP is right only where the room is taller, glassier or busier than that.",
        },
      ],
      bulkTitle: "Bulk rates for this band",
      bulkBody:
        "The published cassette ladder for 2.0–2.5 HP, per unit. 20–49 takes 15% off, 50–99 takes 20% and 100 units and above take 25%, with the job confirmed in writing after a site check.",
      bulkColumnUnits: "Units",
      bulkColumnService: "Normal servicing",
      bulkColumnWash: "Chemical wash",
      timingTitle: "How long the visit takes",
      timing: [
        {
          label: "Normal service",
          body: "60–90 minutes per cassette: panel off, filters and blower cleaned, drain pan and pump tested, ceiling tiles refitted.",
        },
        {
          label: "Chemical wash",
          body: "Two to three hours: the coil is treated and flushed through the panel opening, the blower assembly cleaned, the pump line washed through and the panel refitted clean.",
        },
        {
          label: "Chemical overhaul",
          body: "A booked day with two technicians: the unit comes down, the ceiling void is opened, and the coil work is done off the ladder rather than overhead.",
        },
      ],
      rhythmTitle: "How often this band needs it",
      rhythm: [
        "A meeting room used a few hours a day: every six months. A retail floor with doors open: every four to six months, with filters washed in between.",
        "Pump failures and slow drains are what turn a cheap wash into a ceiling repair. The visit exists to catch both before they do.",
      ],
      faqTitle: "2.0–2.5 HP cassette questions",
      faqs: [
        {
          question: "How much is servicing a 2.5 HP cassette?",
          answer:
            "RM 200 for normal servicing and RM 230 for a chemical wash in the 2.0–2.5 HP band. A chemical overhaul is RM 880 and standard installation RM 450.",
        },
        {
          question: "Is 2.5 HP worth it over 2.0 HP?",
          answer:
            "Only if the load needs it. Both sit in the same price band here, so servicing costs the same — the difference is what the machine does for the room, and the BTU calculator settles that before you buy.",
        },
        {
          question: "Do I have to empty the room?",
          answer:
            "Not for the visit itself: the panel comes off, the work happens above head height and the tiles go back. A wash does leave the room unusable while it runs, which is why most offices book it before opening.",
        },
        {
          question: "Can you service several cassettes in one visit?",
          answer:
            "Yes — that is what the bulk page is for. From 20 units the published cassette rates apply per unit, and a single visit can cover a floor if access is planned.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Ceiling cassette servicing hub", key: "cassetteServicing" },
        { label: "1.0–1.5 HP cassette servicing", key: "cassetteHp15" },
        { label: "3.0–3.5 HP cassette servicing", key: "cassetteHp35" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Bulk cassette rates, 20+ units", key: "bulkCassette" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteBody:
        "Tell us how many cassettes, the rooms they serve and whether the ceiling void is accessible. You get the band confirmed, the price in writing and a visit window.",
      bookCta: "Book a 2.0–2.5 HP cassette service",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Harga Servis Aircond Cassette 2.0–2.5 HP",
      description:
        "Servis cassette siling 2.0–2.5 HP dari RM 200 dan cuci kimia dari RM 230: bilik mesyuarat dan ruang runcit, akses panel, dan kadar pukal dari 20 unit.",
      eyebrow: "Kapasiti · cassette siling 2.0–2.5 HP",
      h1: "Servis aircond cassette siling 2.0–2.5 HP",
      lead: "Pertengahan julat cassette: 2.0–2.5 HP, bilik mesyuarat dan ruang runcit kecil. Servis RM 200, cuci kimia RM 230, overhaul RM 880 — lebih tinggi daripada kelas terkecil kerana lebih banyak gegelung dirawat dan lebih banyak kondensat dialirkan.",
      intro: [
        "2.0–2.5 HP ialah saiz di mana pemasangan cassette menjadi pilihan lalai di pejabat Malaysia: bilik mesyuarat untuk enam hingga lapan orang, ruang runcit kecil, ruang penerimaan. Gegelungnya lebih besar daripada kelas terkecil dan laluan saliran biasanya lebih panjang, dan harga naik kerana itu.",
        "Baris di bawah ialah angka yang diluluskan untuk kelas ini. Tanggal unit dan pindah unit diluluskan merentas 1.0–2.5 HP, jadi ia dicetak dengan julatnya sendiri dan bukan dipotong supaya sesuai dengan halaman.",
      ],
      priceTitle: "Harga yang diluluskan untuk kelas ini",
      priceBody:
        "Harga tetap seunit, cassette siling 2.0–2.5 HP. Tanggal unit dan pindah unit diluluskan merentas 1.0–2.5 HP; laluan tembaga, braket dan gas disebut harga daripada baris bahan yang diluluskan.",
      priceNote:
        "Tanggal unit dan pindah unit membawa julat 1.0–2.5 HP, bukan 2.0–2.5 HP. Barisnya dipaparkan seperti diluluskan, bukan disempitkan supaya kelihatan lebih kemas.",
      columnService: "Kerja",
      columnScope: "Untuk",
      columnPrice: "Harga",
      useTitle: "Untuk apa kelas ini sesuai",
      useIntro:
        "Di mana 2.0–2.5 HP ialah cassette yang betul — dan di mana ia diminta melakukan kerja 3.0–3.5 HP.",
      uses: [
        {
          title: "Bilik mesyuarat untuk enam hingga lapan orang",
          body: "Satu cassette di atas meja di tempat unit dinding akan meniup melintang kerusi. Pada saiz ini unit mengekalkan bilik dengan penghuni yang berubah-ubah tanpa kitaran pendek antara mesyuarat.",
        },
        {
          title: "Ruang runcit kecil atau ruang penerimaan",
          body: "Pintu yang terbuka sepanjang hari, ruang siling yang sudah ada dan pam yang ada tempat untuk mengalirkan air. Periksa kejatuhan saliran sebelum panel dipasang — menambah kemudian lebih mahal daripada cassette itu sendiri.",
        },
        {
          title: "Kelas yang meliputi kebanyakan bilik pejabat",
          body: "Untuk bilik 25–35 m² dengan hunian biasa, inilah jawapan yang jujur. 3.0–3.5 HP hanya betul jika bilik lebih tinggi, lebih berkaca atau lebih sibuk daripada itu.",
        },
      ],
      bulkTitle: "Kadar pukal untuk kelas ini",
      bulkBody:
        "Tangga kadar cassette yang diterbitkan untuk 2.0–2.5 HP, seunit. 20–49 memberi diskaun 15%, 50–99 20% dan 100 unit ke atas 25%, dengan kerja disahkan secara bertulis selepas pemeriksaan tapak.",
      bulkColumnUnits: "Unit",
      bulkColumnService: "Servis biasa",
      bulkColumnWash: "Cuci kimia",
      timingTitle: "Berapa lama lawatan",
      timing: [
        {
          label: "Servis biasa",
          body: "60–90 minit setiap cassette: panel dibuka, penapis dan blower dibersihkan, dulang saliran dan pam diuji, jubin siling dipasang kembali.",
        },
        {
          label: "Cuci kimia",
          body: "Dua hingga tiga jam: gegelung dirawat dan dibilas melalui bukaan panel, pemasangan blower dibersihkan, laluan pam dibasuh dan panel dipasang kembali bersih.",
        },
        {
          label: "Overhaul kimia",
          body: "Satu hari yang ditempah dengan dua juruteknik: unit diturunkan, ruang siling dibuka, dan kerja gegelung dilakukan bukan di atas kepala.",
        },
      ],
      rhythmTitle: "Berapa kerap kelas ini memerlukannya",
      rhythm: [
        "Bilik mesyuarat yang digunakan beberapa jam sehari: setiap enam bulan. Ruang runcit dengan pintu terbuka: setiap empat hingga enam bulan, dengan penapis dibasuh di antaranya.",
        "Kegagalan pam dan saliran perlahan ialah apa yang menukar cucian murah menjadi pembaikan siling. Lawatan ini ada untuk menangkap kedua-duanya sebelum berlaku.",
      ],
      faqTitle: "Soalan cassette 2.0–2.5 HP",
      faqs: [
        {
          question: "Berapa kos servis cassette 2.5 HP?",
          answer:
            "RM 200 untuk servis biasa dan RM 230 untuk cuci kimia dalam kelas 2.0–2.5 HP. Overhaul kimia RM 880 dan pemasangan standard RM 450.",
        },
        {
          question: "Adakah 2.5 HP lebih berbaloi daripada 2.0 HP?",
          answer:
            "Hanya jika beban memerlukannya. Kedua-duanya dalam kelas harga yang sama di sini, jadi kos servis sama — bezanya ialah apa yang mesin itu lakukan untuk bilik, dan kalkulator BTU menyelesaikannya sebelum anda membeli.",
        },
        {
          question: "Perlukah bilik dikosongkan?",
          answer:
            "Bukan untuk lawatan itu sendiri: panel dibuka, kerja dijalankan di atas paras kepala dan jubin dipasang kembali. Cucian memang membuat bilik tidak boleh digunakan sepanjang ia berjalan, sebab itu kebanyakan pejabat menempah sebelum dibuka.",
        },
        {
          question: "Boleh servis beberapa cassette dalam satu lawatan?",
          answer:
            "Boleh — itulah gunanya halaman pukal. Dari 20 unit, kadar cassette yang diterbitkan dikenakan seunit, dan satu lawatan boleh meliputi satu tingkat jika akses dirancang.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab servis cassette siling", key: "cassetteServicing" },
        { label: "Servis cassette 1.0–1.5 HP", key: "cassetteHp15" },
        { label: "Servis cassette 3.0–3.5 HP", key: "cassetteHp35" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Kadar pukal cassette, 20+ unit", key: "bulkCassette" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteBody:
        "Beritahu bilangan cassette, bilik yang dilayani dan sama ada ruang siling boleh diakses. Anda akan menerima pengesahan kelas, harga bertulis dan tetingkap lawatan.",
      bookCta: "Tempah servis cassette 2.0–2.5 HP",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "2.0–2.5 匹天花卡式空调保养价格",
      description:
        "天花卡式 2.0–2.5 匹常规保养 RM 200 起、化学清洗 RM 230 起：会议室与零售空间、面板拆装，以及 20 台以上的批量价。",
      eyebrow: "匹数 · 天花卡式 2.0–2.5 匹",
      h1: "2.0–2.5 匹天花卡式空调保养",
      lead: "卡式机的中段：2.0–2.5 匹，会议室和小型零售空间。常规保养 RM 200，化学清洗 RM 230，化学大修 RM 880 —— 比最小档高一阶，因为要处理更大的蒸发器、排走更多冷凝水。",
      intro: [
        "2.0–2.5 匹是马来西亚办公室最常见的卡式机档位：六到八人的会议室、小型零售店面、前台区。蒸发器比最小档更大，排水走线通常更长，价格升一阶正为此。",
        "下面每一行都是本档已核准的数字。拆机与移机按 1.0–2.5 匹核准，所以它们带着自己的范围呈现，而不是被裁成这一页的尺寸。",
      ],
      priceTitle: "本档已核准价格",
      priceBody:
        "天花卡式 2.0–2.5 匹，每台固定价。拆机与移机按 1.0–2.5 匹核准；铜管、支架和冷媒按已核准的材料价格行另计。",
      priceNote:
        "拆机与移机带的是 1.0–2.5 匹范围，而不是 2.0–2.5 匹。这一行按核准原样呈现，没有为了整齐而缩窄。",
      columnService: "项目",
      columnScope: "适用",
      columnPrice: "价格",
      useTitle: "这一档适合什么空间",
      useIntro: "2.0–2.5 匹正好的场合 —— 以及它被要求去干 3.0–3.5 匹的活的时候。",
      uses: [
        {
          title: "六到八人的会议室",
          body: "壁挂机会横吹过座位的地方，用一块吊顶面板解决。这个尺寸能稳住人员不断变动的房间，而不会在会议之间反复启停。",
        },
        {
          title: "小型零售店面或前台",
          body: "门整天开、吊顶已经存在、水泵有地方排水。装面板之前先确认排水坡度 —— 事后再补，比卡式机本身还贵。",
        },
        {
          title: "覆盖多数办公室房间的一档",
          body: "25–35 m²、正常使用强度的房间，通常这是诚实的答案。只有更高、更多玻璃或更繁忙的空间，3.0–3.5 匹才是对的。",
        },
      ],
      bulkTitle: "本档批量价",
      bulkBody:
        "2.0–2.5 匹的已公布卡式阶梯，每台单价。20–49 台减 15%、50–99 台减 20%、100 台起减 25%，并在实地勘查后以书面报价确认。",
      bulkColumnUnits: "台数",
      bulkColumnService: "常规保养",
      bulkColumnWash: "化学清洗",
      timingTitle: "上门要多久",
      timing: [
        {
          label: "常规保养",
          body: "每台 60–90 分钟：拆面板、洗滤网与风轮、测试接水盘与水泵、装回天花板板。",
        },
        {
          label: "化学清洗",
          body: "两到三小时：从面板开口处理并冲净蒸发器，清洗风轮组件，冲洗水泵管路，面板洗净装回。",
        },
        {
          label: "化学大修",
          body: "要预约的一整天，两位师傅：机器拆下、吊顶打开，蒸发器在梯子以外处理，而不是在头顶上干。",
        },
      ],
      rhythmTitle: "这一档多久需要一次",
      rhythm: [
        "每天只用几个小时的会议室：每六个月一次。整天开门的零售空间：每四到六个月一次，中间自己洗滤网。",
        "水泵失效和排水变慢，就是把一次便宜的清洗变成吊顶维修的原因。上门的目的，就是在它们发生之前抓住。",
      ],
      faqTitle: "2.0–2.5 匹卡式机常见问题",
      faqs: [
        {
          question: "2.5 匹卡式机保养多少钱？",
          answer:
            "2.0–2.5 匹一档，常规保养 RM 200，化学清洗 RM 230。化学大修 RM 880，标准安装 RM 450。",
        },
        {
          question: "2.5 匹比 2.0 匹更值得吗？",
          answer:
            "只有负荷需要才值得。这里两者同属一个价格档，保养费完全一样 —— 差别在机器为房间做了什么，而 BTU 计算器在购买之前就能定下来。",
        },
        {
          question: "需要清空房间吗？",
          answer:
            "上门本身不需要：面板拆下、作业在头顶以上、板再装回。但清洗进行期间房间确实不能用，所以多数办公室都约在开门前。",
        },
        {
          question: "一次上门能保养几台卡式机？",
          answer:
            "可以 —— 这正是批量页的用途。20 台起按已公布的卡式单价计价，进出安排妥当的话，一趟可以覆盖一整层。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "天花卡式机保养总览", key: "cassetteServicing" },
        { label: "1.0–1.5 匹卡式机保养", key: "cassetteHp15" },
        { label: "3.0–3.5 匹卡式机保养", key: "cassetteHp35" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "卡式机批量价，20 台以上", key: "bulkCassette" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteBody:
        "告诉我们台数、服务的房间，以及吊顶是否方便进出，我们会确认匹数档、给出书面价格和上门时段。",
      bookCta: "预约 2.0–2.5 匹卡式机保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  cassette35: {
    en: {
      title: "3.0–3.5 HP Cassette Aircond Service Price",
      description:
        "Ceiling cassette 3.0–3.5 HP servicing from RM 230 and chemical wash from RM 270: open office floors and halls, two-person overhauls, and bulk rates from 20 units.",
      eyebrow: "Capacity · ceiling cassette 3.0–3.5 HP",
      h1: "3.0–3.5 HP ceiling cassette aircond servicing",
      lead: "Open office floors, halls and clinic waiting areas: 3.0–3.5 HP, bigger panels, more coil. Servicing is RM 230, a chemical wash RM 270, an overhaul RM 1,070 — and from this size the work is routinely two people.",
      intro: [
        "At 3.0–3.5 HP a cassette is moving enough air to hold an open floor, and the work grows with it: a larger panel, a heavier indoor assembly, more coil surface and a drain that has to carry more condensate.",
        "The figures below are approved for this band. Dismantling and relocation are approved across 3.0–4.5 HP, so their rows are printed with that range instead of being narrowed to fit the page.",
      ],
      priceTitle: "Approved prices for this band",
      priceBody:
        "Fixed prices per unit, ceiling cassette 3.0–3.5 HP. Dismantling and relocation are approved across 3.0–4.5 HP, which covers this band and the 4.0 HP size above it.",
      priceNote:
        "Dismantling and relocation carry the 3.0–4.5 HP range, not a 3.0–3.5 HP one. The approved row is shown as written.",
      columnService: "Work",
      columnScope: "Applies to",
      columnPrice: "Price",
      useTitle: "What this band is sized for",
      useIntro:
        "Where 3.0–3.5 HP earns its extra cost — and where two smaller cassettes would hold the room better.",
      uses: [
        {
          title: "An open office floor",
          body: "One cassette over a cluster of desks, with a ceiling void deep enough for the unit and its drain. Where the floor is larger than about 35 m², plan two units rather than one working flat out.",
        },
        {
          title: "A hall or a clinic waiting area",
          body: "High occupancy that changes through the day. The unit has to recover quickly after doors open, which is a load question rather than a servicing one — size it on the calculation.",
        },
        {
          title: "The band where two technicians matter",
          body: "Larger panels are awkward to hold and clean at once. Book the visit as two-person work; a one-person wash at this size cleans only the parts that can be reached.",
        },
      ],
      bulkTitle: "Bulk rates for this band",
      bulkBody:
        "The published cassette ladder for 3.0–3.5 HP, per unit. 20–49 takes 15% off, 50–99 takes 20% and 100 units and above take 25%, with the job confirmed in writing after a site check.",
      bulkColumnUnits: "Units",
      bulkColumnService: "Normal servicing",
      bulkColumnWash: "Chemical wash",
      timingTitle: "How long the visit takes",
      timing: [
        {
          label: "Normal service",
          body: "60–90 minutes per cassette, longer where the ceiling is high or the plenum is deep enough to slow access.",
        },
        {
          label: "Chemical wash",
          body: "Two to three hours: more coil to treat, more rinse water, and a pump line that has to be cleared and proved before the panel goes back.",
        },
        {
          label: "Chemical overhaul",
          body: "A booked day with two technicians: the unit comes down, the ceiling void is opened, and the coil is worked on off the ladder.",
        },
      ],
      rhythmTitle: "How often this band needs it",
      rhythm: [
        "An open floor running ten hours a day: a wash every four to six months with services in between. A hall used in bursts: every six months is usually enough.",
        "Because the panel is heavy, visits get postponed at this size — and a postponed wash is how a coil ends up needing an overhaul. Book it before the busy season, not after it.",
      ],
      faqTitle: "3.0–3.5 HP cassette questions",
      faqs: [
        {
          question: "How much is a chemical wash for a 3.5 HP cassette?",
          answer:
            "RM 270 for the 3.0–3.5 HP band. Normal servicing is RM 230, a chemical overhaul RM 1,070 and standard installation RM 520.",
        },
        {
          question: "Why does this band cost more than 2.5 HP?",
          answer:
            "More coil, a bigger panel and a drain carrying more water. From this size the work is also routinely two people, and the band price covers that rather than pretending one person can do it.",
        },
        {
          question: "Can one visit cover a whole floor?",
          answer:
            "Yes. A floor of cassettes is a bulk job once it reaches 20 units, and the published cassette rates apply per unit — what needs planning is the schedule, not the price.",
        },
        {
          question: "Does the ceiling need strengthening?",
          answer:
            "Not for a standard cassette on existing hangers, but the void has to be checked for depth, hanger points and drain fall. We look at all three before quoting an installation.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Ceiling cassette servicing hub", key: "cassetteServicing" },
        { label: "2.0–2.5 HP cassette servicing", key: "cassetteHp25" },
        { label: "4.0–6.0 HP cassette servicing", key: "cassetteHp46" },
        { label: "Cassette chemical overhaul", key: "cassetteOverhaul" },
        { label: "Bulk cassette rates, 20+ units", key: "bulkCassette" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteBody:
        "Tell us how many cassettes, the ceiling height and whether access is by ladder or platform. You get the band confirmed, the price in writing and a visit window.",
      bookCta: "Book a 3.0–3.5 HP cassette service",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Harga Servis Aircond Cassette 3.0–3.5 HP",
      description:
        "Servis cassette siling 3.0–3.5 HP dari RM 230 dan cuci kimia dari RM 270: lantai pejabat terbuka dan dewan, overhaul dua orang, dan kadar pukal dari 20 unit.",
      eyebrow: "Kapasiti · cassette siling 3.0–3.5 HP",
      h1: "Servis aircond cassette siling 3.0–3.5 HP",
      lead: "Lantai pejabat terbuka, dewan dan ruang menunggu klinik: 3.0–3.5 HP, panel lebih besar, gegelung lebih banyak. Servis RM 230, cuci kimia RM 270, overhaul RM 1,070 — dan dari saiz ini kerjanya lazimnya dua orang.",
      intro: [
        "Pada 3.0–3.5 HP, cassette mengalirkan udara cukup untuk menampung satu lantai terbuka, dan kerjanya bertambah: panel lebih besar, pemasangan dalaman lebih berat, permukaan gegelung lebih luas dan saliran yang menampung lebih banyak kondensat.",
        "Angka di bawah diluluskan untuk kelas ini. Tanggal unit dan pindah unit diluluskan merentas 3.0–4.5 HP, jadi barisnya dicetak dengan julat itu dan bukan disempitkan untuk memenuhi halaman.",
      ],
      priceTitle: "Harga yang diluluskan untuk kelas ini",
      priceBody:
        "Harga tetap seunit, cassette siling 3.0–3.5 HP. Tanggal unit dan pindah unit diluluskan merentas 3.0–4.5 HP, meliputi kelas ini dan saiz 4.0 HP di atasnya.",
      priceNote:
        "Tanggal unit dan pindah unit membawa julat 3.0–4.5 HP, bukan 3.0–3.5 HP. Baris yang diluluskan dipaparkan seperti tertulis.",
      columnService: "Kerja",
      columnScope: "Untuk",
      columnPrice: "Harga",
      useTitle: "Untuk apa kelas ini sesuai",
      useIntro:
        "Di mana 3.0–3.5 HP berbaloi dengan kos tambahan — dan di mana dua cassette lebih kecil menampung bilik dengan lebih baik.",
      uses: [
        {
          title: "Lantai pejabat terbuka",
          body: "Satu cassette di atas sekumpulan meja, dengan ruang siling cukup dalam untuk unit dan salirannya. Jika lantai melebihi kira-kira 35 m², rancang dua unit dan bukan satu yang bekerja pada had.",
        },
        {
          title: "Dewan atau ruang menunggu klinik",
          body: "Hunian tinggi yang berubah sepanjang hari. Unit perlu pulih cepat selepas pintu dibuka, dan itu soal beban, bukan soal servis — saizkan mengikut kiraan.",
        },
        {
          title: "Kelas di mana dua juruteknik penting",
          body: "Panel lebih besar susah dipegang dan dicuci serentak. Tempah lawatan sebagai kerja dua orang; cucian seorang pada saiz ini hanya membersihkan bahagian yang dapat dicapai.",
        },
      ],
      bulkTitle: "Kadar pukal untuk kelas ini",
      bulkBody:
        "Tangga kadar cassette yang diterbitkan untuk 3.0–3.5 HP, seunit. 20–49 memberi diskaun 15%, 50–99 20% dan 100 unit ke atas 25%, dengan kerja disahkan secara bertulis selepas pemeriksaan tapak.",
      bulkColumnUnits: "Unit",
      bulkColumnService: "Servis biasa",
      bulkColumnWash: "Cuci kimia",
      timingTitle: "Berapa lama lawatan",
      timing: [
        {
          label: "Servis biasa",
          body: "60–90 minit setiap cassette, lebih lama jika siling tinggi atau ruang siling cukup dalam untuk melambatkan akses.",
        },
        {
          label: "Cuci kimia",
          body: "Dua hingga tiga jam: lebih banyak gegelung dirawat, lebih banyak air bilasan, dan laluan pam yang mesti dibersihkan dan dibuktikan sebelum panel dipasang kembali.",
        },
        {
          label: "Overhaul kimia",
          body: "Satu hari yang ditempah dengan dua juruteknik: unit diturunkan, ruang siling dibuka, dan gegelung dikerjakan bukan dari tangga.",
        },
      ],
      rhythmTitle: "Berapa kerap kelas ini memerlukannya",
      rhythm: [
        "Lantai terbuka yang berjalan sepuluh jam sehari: cucian setiap empat hingga enam bulan dengan servis di antaranya. Dewan yang digunakan secara berkala: setiap enam bulan biasanya memadai.",
        "Kerana panelnya berat, lawatan sering ditangguhkan pada saiz ini — dan cucian yang ditangguhkan itulah yang menyebabkan gegelung perlu di-overhaul. Tempah sebelum musim sibuk, bukan selepasnya.",
      ],
      faqTitle: "Soalan cassette 3.0–3.5 HP",
      faqs: [
        {
          question: "Berapa kos cuci kimia cassette 3.5 HP?",
          answer:
            "RM 270 untuk kelas 3.0–3.5 HP. Servis biasa RM 230, overhaul kimia RM 1,070 dan pemasangan standard RM 520.",
        },
        {
          question: "Mengapa kelas ini lebih mahal daripada 2.5 HP?",
          answer:
            "Lebih banyak gegelung, panel lebih besar dan saliran yang membawa lebih banyak air. Dari saiz ini kerja juga lazimnya dua orang, dan harga kelas menampung itu dan bukan berpura-pura seorang boleh melakukannya.",
        },
        {
          question: "Boleh satu lawatan meliputi seluruh lantai?",
          answer:
            "Boleh. Satu lantai cassette ialah kerja pukal apabila mencapai 20 unit, dan kadar cassette yang diterbitkan dikenakan seunit — yang perlu dirancang ialah jadual, bukan harga.",
        },
        {
          question: "Perlukah siling diperkukuh?",
          answer:
            "Tidak untuk cassette standard pada penyangkut sedia ada, tetapi ruang siling mesti diperiksa dari segi kedalaman, titik penyangkut dan kejatuhan saliran. Kami menilai ketiga-tiganya sebelum menyebut harga pemasangan.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab servis cassette siling", key: "cassetteServicing" },
        { label: "Servis cassette 2.0–2.5 HP", key: "cassetteHp25" },
        { label: "Servis cassette 4.0–6.0 HP", key: "cassetteHp46" },
        { label: "Overhaul kimia cassette", key: "cassetteOverhaul" },
        { label: "Kadar pukal cassette, 20+ unit", key: "bulkCassette" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteBody:
        "Beritahu bilangan cassette, ketinggian siling dan sama ada akses melalui tangga atau platform. Anda akan menerima pengesahan kelas, harga bertulis dan tetingkap lawatan.",
      bookCta: "Tempah servis cassette 3.0–3.5 HP",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "3.0–3.5 匹天花卡式空调保养价格",
      description:
        "天花卡式 3.0–3.5 匹常规保养 RM 230 起、化学清洗 RM 270 起：开放式办公楼层与礼堂、需两人配合的大修，以及 20 台以上的批量价。",
      eyebrow: "匹数 · 天花卡式 3.0–3.5 匹",
      h1: "3.0–3.5 匹天花卡式空调保养",
      lead: "开放式办公楼层、礼堂和诊所候诊区：3.0–3.5 匹、面板更大、蒸发器更多。常规保养 RM 230，化学清洗 RM 270，化学大修 RM 1,070 —— 到了这个尺寸，活儿基本都要两个人。",
      intro: [
        "3.0–3.5 匹的卡式机送风量足以撑起一整层开放空间，工作量也随之变大：面板更大、室内机组更重、蒸发器面积更多，排水还要带走更多冷凝水。",
        "下面的数字是本档的已核准价格。拆机与移机按 3.0–4.5 匹核准，所以这两行带着那个范围出现，而不是被裁成与页面一致。",
      ],
      priceTitle: "本档已核准价格",
      priceBody:
        "天花卡式 3.0–3.5 匹，每台固定价。拆机与移机按 3.0–4.5 匹核准，因此同时覆盖本档与上一档的 4.0 匹机型。",
      priceNote:
        "拆机与移机带的是 3.0–4.5 匹范围，不是 3.0–3.5 匹。已核准的那一行按原样呈现。",
      columnService: "项目",
      columnScope: "适用",
      columnPrice: "价格",
      useTitle: "这一档适合什么空间",
      useIntro: "3.0–3.5 匹值得多花钱的场合 —— 以及两台小机更撑得住房间的时候。",
      uses: [
        {
          title: "开放式办公楼层",
          body: "一台卡式机照看一组工位，吊顶要有足够深度容纳机组和排水。面积超过约 35 m² 时，应该规划两台，而不是让一台长期满负荷。",
        },
        {
          title: "礼堂或诊所候诊区",
          body: "人流整天在变。门一开，机器要能迅速恢复 —— 那是负荷问题，不是保养问题，按计算结果定档。",
        },
        {
          title: "必须两个人的一档",
          body: "大面板要同时托住又要清洗，一个人做不到。按两人作业预约；这个尺寸的单人清洗，只能洗到手够得着的部分。",
        },
      ],
      bulkTitle: "本档批量价",
      bulkBody:
        "3.0–3.5 匹的已公布卡式阶梯，每台单价。20–49 台减 15%、50–99 台减 20%、100 台起减 25%，并在实地勘查后以书面报价确认。",
      bulkColumnUnits: "台数",
      bulkColumnService: "常规保养",
      bulkColumnWash: "化学清洗",
      timingTitle: "上门要多久",
      timing: [
        {
          label: "常规保养",
          body: "每台 60–90 分钟；层高较高或吊顶空间较深、进出变慢时会更久。",
        },
        {
          label: "化学清洗",
          body: "两到三小时：蒸发器面积更大、冲洗用水更多，水泵管路要疏通验证之后才装回面板。",
        },
        {
          label: "化学大修",
          body: "要预约的一整天，两位师傅：机器拆下、吊顶打开，蒸发器在梯子以外处理。",
        },
      ],
      rhythmTitle: "这一档多久需要一次",
      rhythm: [
        "每天开十小时的开放楼层：每四到六个月清洗一次，中间穿插常规保养。间歇使用的礼堂：每六个月通常足够。",
        "面板重，所以这个尺寸最常被推迟 —— 而清洗被推迟，正是蒸发器最后要大修的原因。旺季之前约，不要等旺季之后。",
      ],
      faqTitle: "3.0–3.5 匹卡式机常见问题",
      faqs: [
        {
          question: "3.5 匹卡式机化学清洗多少钱？",
          answer:
            "3.0–3.5 匹一档为 RM 270。常规保养 RM 230，化学大修 RM 1,070，标准安装 RM 520。",
        },
        {
          question: "为什么这一档比 2.5 匹贵？",
          answer:
            "蒸发器更多、面板更大、排水量更多。从这个尺寸起，工作常态是两个人，档价反映的是这一点，而不是假装一个人也能做。",
        },
        {
          question: "一次上门能覆盖一整层吗？",
          answer:
            "可以。整层卡式机达到 20 台就是批量活，按已公布的卡式单价逐台计价 —— 需要规划的是排期，不是价格。",
        },
        {
          question: "吊顶需要加固吗？",
          answer:
            "标准卡式机沿用既有吊杆不需要，但吊顶空间要检查深度、吊点和排水坡度。三项都看过之后我们才报安装价。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "天花卡式机保养总览", key: "cassetteServicing" },
        { label: "2.0–2.5 匹卡式机保养", key: "cassetteHp25" },
        { label: "4.0–6.0 匹卡式机保养", key: "cassetteHp46" },
        { label: "卡式机化学大修", key: "cassetteOverhaul" },
        { label: "卡式机批量价，20 台以上", key: "bulkCassette" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteBody:
        "告诉我们台数、层高，以及进出靠梯子还是平台，我们会确认匹数档、给出书面价格和上门时段。",
      bookCta: "预约 3.0–3.5 匹卡式机保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  cassette46: {
    en: {
      title: "4.0–6.0 HP Cassette Aircond Service Price",
      description:
        "Ceiling cassette 4.0–6.0 HP servicing from RM 290 and chemical wash from RM 320: restaurants, showrooms and malls, and why installation has two prices in this band.",
      eyebrow: "Capacity · ceiling cassette 4.0–6.0 HP",
      h1: "4.0–6.0 HP ceiling cassette aircond servicing",
      lead: "The big cassettes: restaurants, mall units, showrooms and halls. Servicing is RM 290, a chemical wash RM 320, an overhaul RM 1,250 — and this is the one band where installation splits into two prices, 4.0–4.5 and 5.0–6.0 HP.",
      intro: [
        "This band covers everything from a 4.0 HP cassette in a restaurant to a 6.0 HP unit over a showroom floor. The servicing and overhaul rows are approved for the whole band; the installation, dismantling and relocation rows are not, and the table says so rather than averaging them into one figure.",
        "That is not a pricing trick, it is how the sheet is written: a 6.0 HP cassette is a heavier machine that needs different handling, so its installation has its own row — RM 650 for 5.0–6.0 HP against RM 580 for 4.0–4.5 HP. Both are published; neither is an average.",
      ],
      priceTitle: "Approved prices for this band",
      priceBody:
        "Fixed prices per unit, ceiling cassette 4.0–6.0 HP. Servicing, wash and overhaul apply across the band; installation, dismantling and relocation carry their own narrower ranges, shown in the table.",
      priceNote:
        "Installation has two rows here (4.0–4.5 HP and 5.0–6.0 HP), and dismantling and relocation use their own band (3.0–4.5 HP for the smaller machines and 5.0–6.0 HP for the larger ones). The row that matches your unit is the figure you will be quoted.",
      columnService: "Work",
      columnScope: "Applies to",
      columnPrice: "Price",
      useTitle: "What this band is sized for",
      useIntro:
        "Where the big cassettes belong — and why handling, not floor area, sets part of the price.",
      uses: [
        {
          title: "A restaurant floor",
          body: "Grease and constant occupancy load the coil faster than an office ever will. A wash every six months is the honest starting point, and the filters need washing far more often than that.",
        },
        {
          title: "A mall unit or a showroom",
          body: "Tall ceilings, large glass and doors that never close. The load is dominated by the envelope, so the cassette size follows the calculation rather than the floor area alone.",
        },
        {
          title: "The band where handling sets the price",
          body: "Above 5.0 HP the machine is heavy enough that installation and dismantling are priced on their own rows. Two technicians and planned access are part of the day, not an extra.",
        },
      ],
      bulkTitle: "Bulk rates for this band",
      bulkBody:
        "The published cassette ladder for 4.0–6.0 HP, per unit. 20–49 takes 15% off, 50–99 takes 20% and 100 units and above take 25%, with the job confirmed in writing after a site check.",
      bulkColumnUnits: "Units",
      bulkColumnService: "Normal servicing",
      bulkColumnWash: "Chemical wash",
      timingTitle: "How long the visit takes",
      timing: [
        {
          label: "Normal service",
          body: "60–90 minutes per cassette, longer where the ceiling is high or the panel is large enough to need two people to refit.",
        },
        {
          label: "Chemical wash",
          body: "Two to three hours: the largest coil face on the site, more rinse water, and a pump line that has to be cleared and proved.",
        },
        {
          label: "Chemical overhaul",
          body: "A booked day with two technicians, and usually a second visit if the coil is soaked off site before it is refitted.",
        },
      ],
      rhythmTitle: "How often this band needs it",
      rhythm: [
        "Restaurants: every six months, with filters washed between visits. Showrooms and mall units: every six months, and more often where the doors stay open.",
        "At this size a missed wash shows up as a warm dining room during service — the most expensive time of day to discover it.",
      ],
      faqTitle: "4.0–6.0 HP cassette questions",
      faqs: [
        {
          question: "How much is servicing a 5 HP cassette?",
          answer:
            "RM 290 for normal servicing and RM 320 for a chemical wash at 4.0–6.0 HP. A chemical overhaul is RM 1,250.",
        },
        {
          question: "Why are there two installation prices?",
          answer:
            "Because the sheet has two rows: RM 580 for 4.0–4.5 HP and RM 650 for 5.0–6.0 HP. The machine from 5.0 HP up is heavier and priced as its own job rather than averaged across the band.",
        },
        {
          question: "What about dismantling a 4 HP unit?",
          answer:
            "Dismantling is approved at RM 280 for 3.0–4.5 HP, which covers a 4.0 HP unit, and RM 350 for 5.0–6.0 HP. Relocation follows the same split.",
        },
        {
          question: "Can a 6 HP cassette be serviced without scaffolding?",
          answer:
            "Normally yes, from a platform placed under the panel. If the ceiling is very high or the unit sits over a stairwell, say so when booking so the access is planned rather than improvised.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Ceiling cassette servicing hub", key: "cassetteServicing" },
        { label: "3.0–3.5 HP cassette servicing", key: "cassetteHp35" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Cassette chemical overhaul", key: "cassetteOverhaul" },
        { label: "Bulk cassette rates, 20+ units", key: "bulkCassette" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteBody:
        "Tell us the unit sizes, the ceiling height and how the space is used. You get the matching rows confirmed, the price in writing and a visit window.",
      bookCta: "Book a 4.0–6.0 HP cassette service",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Harga Servis Aircond Cassette 4.0–6.0 HP",
      description:
        "Servis cassette siling 4.0–6.0 HP dari RM 290 dan cuci kimia dari RM 320: restoran, bilik pameran dan pusat beli-belah, serta sebab pemasangan ada dua harga.",
      eyebrow: "Kapasiti · cassette siling 4.0–6.0 HP",
      h1: "Servis aircond cassette siling 4.0–6.0 HP",
      lead: "Cassette besar: restoran, unit pusat beli-belah, bilik pameran dan dewan. Servis RM 290, cuci kimia RM 320, overhaul RM 1,250 — dan inilah satu-satunya kelas di mana pemasangan terbahagi kepada dua harga, 4.0–4.5 dan 5.0–6.0 HP.",
      intro: [
        "Kelas ini meliputi segala-galanya daripada cassette 4.0 HP di restoran hingga unit 6.0 HP di atas lantai bilik pameran. Baris servis dan overhaul diluluskan untuk seluruh kelas; baris pemasangan, tanggal unit dan pindah unit tidak, dan jadual menyatakannya dan bukan memuratakan semuanya menjadi satu angka.",
        "Itu bukan helah harga, itu cara helaian ditulis: cassette 6.0 HP ialah mesin lebih berat yang memerlukan pengendalian berbeza, jadi pemasangannya ada baris sendiri — RM 650 untuk 5.0–6.0 HP berbanding RM 580 untuk 4.0–4.5 HP. Kedua-duanya diterbitkan; tiada satu pun purata.",
      ],
      priceTitle: "Harga yang diluluskan untuk kelas ini",
      priceBody:
        "Harga tetap seunit, cassette siling 4.0–6.0 HP. Servis, cucian dan overhaul meliputi seluruh kelas; pemasangan, tanggal unit dan pindah unit membawa julat lebih sempit masing-masing seperti dalam jadual.",
      priceNote:
        "Pemasangan ada dua baris di sini (4.0–4.5 HP dan 5.0–6.0 HP), manakala tanggal unit dan pindah unit menggunakan kelasnya sendiri (3.0–4.5 HP untuk mesin lebih kecil dan 5.0–6.0 HP untuk yang lebih besar). Baris yang sepadan dengan unit anda ialah angka yang akan disebut.",
      columnService: "Kerja",
      columnScope: "Untuk",
      columnPrice: "Harga",
      useTitle: "Untuk apa kelas ini sesuai",
      useIntro:
        "Di mana cassette besar wajar — dan mengapa pengendalian, bukan keluasan lantai, menentukan sebahagian harganya.",
      uses: [
        {
          title: "Lantai restoran",
          body: "Gris dan hunian berterusan membebankan gegelung lebih cepat daripada pejabat. Cucian setiap enam bulan ialah titik permulaan yang jujur, dan penapis perlu dibasuh jauh lebih kerap daripada itu.",
        },
        {
          title: "Unit pusat beli-belah atau bilik pameran",
          body: "Siling tinggi, kaca besar dan pintu yang tidak pernah tutup. Beban didominasi oleh selubung bangunan, jadi saiz cassette mengikut kiraan dan bukan keluasan lantai semata-mata.",
        },
        {
          title: "Kelas di mana pengendalian menentukan harga",
          body: "Melebihi 5.0 HP mesin cukup berat sehingga pemasangan dan tanggal unit disebut harga pada barisnya sendiri. Dua juruteknik dan akses terancang ialah sebahagian daripada hari itu, bukan tambahan.",
        },
      ],
      bulkTitle: "Kadar pukal untuk kelas ini",
      bulkBody:
        "Tangga kadar cassette yang diterbitkan untuk 4.0–6.0 HP, seunit. 20–49 memberi diskaun 15%, 50–99 20% dan 100 unit ke atas 25%, dengan kerja disahkan secara bertulis selepas pemeriksaan tapak.",
      bulkColumnUnits: "Unit",
      bulkColumnService: "Servis biasa",
      bulkColumnWash: "Cuci kimia",
      timingTitle: "Berapa lama lawatan",
      timing: [
        {
          label: "Servis biasa",
          body: "60–90 minit setiap cassette, lebih lama jika siling tinggi atau panel cukup besar sehingga memerlukan dua orang untuk dipasang kembali.",
        },
        {
          label: "Cuci kimia",
          body: "Dua hingga tiga jam: permukaan gegelung terbesar di tapak, lebih banyak air bilasan, dan laluan pam yang mesti dibersihkan dan dibuktikan.",
        },
        {
          label: "Overhaul kimia",
          body: "Satu hari yang ditempah dengan dua juruteknik, dan biasanya lawatan kedua jika gegelung direndam di luar tapak sebelum dipasang kembali.",
        },
      ],
      rhythmTitle: "Berapa kerap kelas ini memerlukannya",
      rhythm: [
        "Restoran: setiap enam bulan, dengan penapis dibasuh antara lawatan. Bilik pameran dan unit pusat beli-belah: setiap enam bulan, dan lebih kerap jika pintu sentiasa terbuka.",
        "Pada saiz ini, cucian yang terlepas muncul sebagai ruang makan yang panas waktu puncak — waktu paling mahal untuk menyedarinya.",
      ],
      faqTitle: "Soalan cassette 4.0–6.0 HP",
      faqs: [
        {
          question: "Berapa kos servis cassette 5 HP?",
          answer:
            "RM 290 untuk servis biasa dan RM 320 untuk cuci kimia pada 4.0–6.0 HP. Overhaul kimia RM 1,250.",
        },
        {
          question: "Mengapa ada dua harga pemasangan?",
          answer:
            "Kerana helaian mempunyai dua baris: RM 580 untuk 4.0–4.5 HP dan RM 650 untuk 5.0–6.0 HP. Mesin dari 5.0 HP ke atas lebih berat dan disebut harga sebagai kerja tersendiri, bukan dipuratakan seluruh kelas.",
        },
        {
          question: "Bagaimana pula tanggal unit 4 HP?",
          answer:
            "Tanggal unit diluluskan pada RM 280 untuk 3.0–4.5 HP, yang meliputi unit 4.0 HP, dan RM 350 untuk 5.0–6.0 HP. Pindah unit mengikut pembahagian yang sama.",
        },
        {
          question: "Boleh cassette 6 HP diservis tanpa perancah?",
          answer:
            "Biasanya boleh, dari platform di bawah panel. Jika siling sangat tinggi atau unit berada di atas ruang tangga, beritahu semasa tempahan supaya akses dirancang dan bukan diimprovisasi.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab servis cassette siling", key: "cassetteServicing" },
        { label: "Servis cassette 3.0–3.5 HP", key: "cassetteHp35" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Overhaul kimia cassette", key: "cassetteOverhaul" },
        { label: "Kadar pukal cassette, 20+ unit", key: "bulkCassette" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteBody:
        "Beritahu saiz unit, ketinggian siling dan cara ruang itu digunakan. Anda akan menerima baris yang sepadan, harga bertulis dan tetingkap lawatan.",
      bookCta: "Tempah servis cassette 4.0–6.0 HP",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "4.0–6.0 匹天花卡式空调保养价格",
      description:
        "天花卡式 4.0–6.0 匹常规保养 RM 290 起、化学清洗 RM 320 起：餐厅、展厅与商场，以及为什么这一档的安装有两个价格。",
      eyebrow: "匹数 · 天花卡式 4.0–6.0 匹",
      h1: "4.0–6.0 匹天花卡式空调保养",
      lead: "大型卡式机：餐厅、商场铺位、展厅和礼堂。常规保养 RM 290，化学清洗 RM 320，化学大修 RM 1,250 —— 也是唯一一档，安装分成两个价格：4.0–4.5 与 5.0–6.0 匹。",
      intro: [
        "这一档从餐厅里的 4.0 匹，一路覆盖到展厅上方的 6.0 匹。常规保养与化学大修按整档核准；安装、拆机和移机则不是，表格如实分开列出，而不是平均成一个数字。",
        "这不是定价花招，而是表就是这么写的：6.0 匹卡式机更重、搬运方式不同，所以安装有自己的一行 —— 5.0–6.0 匹为 RM 650，而 4.0–4.5 匹是 RM 580。两个都是公布价，都不是平均值。",
      ],
      priceTitle: "本档已核准价格",
      priceBody:
        "天花卡式 4.0–6.0 匹，每台固定价。保养、清洗与大修覆盖整档；安装、拆机和移机各带自己的较窄范围，见表格。",
      priceNote:
        "本页安装有两行（4.0–4.5 匹与 5.0–6.0 匹），拆机与移机按自己的分段（较小的机器为 3.0–4.5 匹，较大的为 5.0–6.0 匹）。与你机器对应的那一行，才是会报给你的数字。",
      columnService: "项目",
      columnScope: "适用",
      columnPrice: "价格",
      useTitle: "这一档适合什么空间",
      useIntro: "大型卡式机该出现的地方 —— 以及为什么价格有一部分由搬运决定，而不是面积。",
      uses: [
        {
          title: "餐厅大厅",
          body: "油烟加上持续的人流，让蒸发器积灰比办公室快得多。每六个月清洗一次是诚实的起点，而滤网要比这洗得勤得多。",
        },
        {
          title: "商场铺位或展厅",
          body: "层高、落地玻璃、门永远关不上。负荷主要由围护结构决定，所以匹数跟着计算走，而不是只看地面面积。",
        },
        {
          title: "由搬运决定价格的一档",
          body: "超过 5.0 匹，机器重到安装与拆机必须各按自己的价格行计价。两位师傅和事先规划的进出，是这一天的一部分，不是加项。",
        },
      ],
      bulkTitle: "本档批量价",
      bulkBody:
        "4.0–6.0 匹的已公布卡式阶梯，每台单价。20–49 台减 15%、50–99 台减 20%、100 台起减 25%，并在实地勘查后以书面报价确认。",
      bulkColumnUnits: "台数",
      bulkColumnService: "常规保养",
      bulkColumnWash: "化学清洗",
      timingTitle: "上门要多久",
      timing: [
        {
          label: "常规保养",
          body: "每台 60–90 分钟；层高较高，或面板大到需要两个人才能装回时，会更久。",
        },
        {
          label: "化学清洗",
          body: "两到三小时：现场最大的蒸发器受风面、更多冲洗用水，水泵管路必须疏通并验证。",
        },
        {
          label: "化学大修",
          body: "要预约的一整天，两位师傅；若蒸发器要带回工场浸泡，通常还要第二次上门装回。",
        },
      ],
      rhythmTitle: "这一档多久需要一次",
      rhythm: [
        "餐厅：每六个月一次，中间自己洗滤网。展厅与商场铺位：每六个月一次，门一直开的地方更勤。",
        "这个尺寸一旦漏掉一次清洗，就会在营业高峰表现为「餐厅不凉」——那是一天里最贵的时候才发现。",
      ],
      faqTitle: "4.0–6.0 匹卡式机常见问题",
      faqs: [
        {
          question: "5 匹卡式机保养多少钱？",
          answer:
            "4.0–6.0 匹一档，常规保养 RM 290，化学清洗 RM 320。化学大修 RM 1,250。",
        },
        {
          question: "为什么安装有两个价格？",
          answer:
            "因为表里有两行：4.0–4.5 匹 RM 580，5.0–6.0 匹 RM 650。5.0 匹及以上的机器更重，按独立工程计价，而不是用整档平均。",
        },
        {
          question: "4 匹机的拆机怎么算？",
          answer:
            "拆机按 3.0–4.5 匹为 RM 280，覆盖 4.0 匹机型；5.0–6.0 匹为 RM 350。移机同样按这个分界。",
        },
        {
          question: "6 匹卡式机不用搭棚也能保养吗？",
          answer:
            "通常可以，在面板下方搭工作平台。如果层高特别高，或机器在楼梯井上方，预约时说明，让进出方案提前规划，而不是现场临时凑。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "天花卡式机保养总览", key: "cassetteServicing" },
        { label: "3.0–3.5 匹卡式机保养", key: "cassetteHp35" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "卡式机化学大修", key: "cassetteOverhaul" },
        { label: "卡式机批量价，20 台以上", key: "bulkCassette" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteBody:
        "告诉我们机器匹数、层高与空间用途，我们会确认对应的价格行、给出书面价格和上门时段。",
      bookCta: "预约 4.0–6.0 匹卡式机保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
};

/* ── Single-HP pages, derived from their band ────────────────────────────────
 *
 * A 1.0 HP page and its 1.0–1.5 HP band page must quote the same figure, so the
 * single page is built by spreading the band's copy and overlaying the parts
 * that are about that one size. The price table, bulk ladder, timing blocks and
 * related links come from the band untouched.
 */
const hpSingleCopy = Object.fromEntries(
  hpSingleKeys.map((key) => {
    const band = hpBandCopy[hpSingleMeta[key].band];
    const over = hpSingleOverrides[key];
    return [
      key,
      {
        en: { ...band.en, ...over.en },
        ms: { ...band.ms, ...over.ms },
        zh: { ...band.zh, ...over.zh },
      },
    ];
  }),
) as Record<HpSingleKey, Record<Locale, HpPageCopy>>;

export const hpPageCopy: Record<HpPageKey, Record<Locale, HpPageCopy>> = {
  ...hpBandCopy,
  ...hpSingleCopy,
};

export const hpPageMeta: Record<
  HpPageKey,
  { system: HpSystem; bandId: string; route: RouteKey; label?: string }
> = {
  ...hpBandMeta,
  ...(Object.fromEntries(
    hpSingleKeys.map((key) => {
      const def = hpSingleMeta[key];
      return [
        key,
        {
          system: def.system,
          bandId: hpBandMeta[def.band].bandId,
          route: def.route,
          label: def.label,
        },
      ];
    }),
  ) as Record<HpSingleKey, { system: HpSystem; bandId: string; route: RouteKey; label: string }>),
};
