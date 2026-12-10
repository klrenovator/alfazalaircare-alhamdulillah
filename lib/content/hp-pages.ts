import type { RouteKey } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";
import type { HpSystem } from "@/lib/pricing/hp-bands";

/**
 * Capacity pages for wall-mounted units: 1.0–1.5, 2.0–2.5 and 3.0–3.5 HP.
 *
 * Each page answers one search — "how much is a 1.5 HP aircond service" — with
 * that band's own approved rows, the room sizes it suits, how long the visit
 * takes, and how often it is actually needed here. No HP × service pages: those
 * intents are anchors inside these pages.
 */
export type HpPageKey = "wall15" | "wall25" | "wall35";

export interface HpPageCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  priceTitle: string;
  priceBody: string;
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

export const hpPageMeta: Record<
  HpPageKey,
  { system: HpSystem; bandId: string; route: RouteKey }
> = {
  wall15: { system: "wall", bandId: "1-0-1-5-hp", route: "wallHp15" },
  wall25: { system: "wall", bandId: "2-0-2-5-hp", route: "wallHp25" },
  wall35: { system: "wall", bandId: "3-0-3-5-hp", route: "wallHp35" },
};

export const hpPageKeys: HpPageKey[] = ["wall15", "wall25", "wall35"];

export const hpPageCopy: Record<HpPageKey, Record<Locale, HpPageCopy>> = {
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
        "The published ladder for 1.0–1.5 HP, per unit. From 20 units the bulk rate replaces the percentage discount entirely; from 100 units the job is quoted in writing after a site check.",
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
        "1.0–1.5 匹的已公布单价阶梯。20 台起批量价完全取代百分比折扣；100 台起在实地勘查后书面报价。",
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
        "The published ladder for 2.0–2.5 HP, per unit. Same tiers as every wall band: 5 per cent at 5–9 units, 10 per cent at 10–19, fixed bulk rates at 20–49 and 50–99, written quotation from 100.",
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
        "Tangga kadar yang diterbitkan untuk 2.0–2.5 HP, seunit. Tahap yang sama seperti setiap kelas dinding: 5 peratus pada 5–9 unit, 10 peratus pada 10–19, kadar pukal tetap pada 20–49 dan 50–99, sebut harga bertulis dari 100.",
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
        "2.0–2.5 匹的已公布单价阶梯。与所有壁挂档相同：5–9 台 5%，10–19 台 10%，20–49 与 50–99 台为固定批量价，100 台起书面报价。",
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
        "The published ladder for 3.0–3.5 HP, per unit. The tiers match every other wall band; from 100 units the job is quoted in writing after a site check.",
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
        "3.0–3.5 匹的已公布单价阶梯，档位与所有壁挂档一致；100 台起在实地勘查后书面报价。",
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
};
