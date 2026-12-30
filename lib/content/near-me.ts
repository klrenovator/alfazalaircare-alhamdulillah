import type { Faq } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";

/**
 * "Air-cond service near me" — the hub, not a second guide.
 *
 * The guide (`/blog/aircond-service-near-me-guide`) explains how to choose; this
 * page is the one that answers the literal query: where the crew is based, what
 * the coverage actually is, and a link into every published area page grouped by
 * state. Everything below is either a business fact from `lib/site.ts` or a
 * number that the site already publishes.
 */

export interface NearMeCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  paragraphs: string[];
  baseTitle: string;
  baseBody: string;
  coverageTitle: string;
  coverageLead: string;
  regionLabels: { kualaLumpur: string; selangor: string; putrajaya: string };
  checkTitle: string;
  check: { title: string; body: string }[];
  prepTitle: string;
  prep: string[];
  faqTitle: string;
  faqs: Faq[];
  areaLinkLabel: string;
  allAreas: string;
  guideLink: string;
  pricingLink: string;
}

export const nearMeCopy: Record<Locale, NearMeCopy> = {
  en: {
    title: "Air-cond service near me in the Klang Valley",
    description:
      "One crew based in Mont Kiara, covering Kuala Lumpur, Selangor and Putrajaya. How to tell whether we reach you, by area, and what 'near' actually changes.",
    eyebrow: "Coverage",
    h1: "Air-cond service near me",
    lead:
      "One service base in Mont Kiara, one crew, no branch offices. Ninety-one published areas across Kuala Lumpur, Selangor and Putrajaya — and an honest account of what distance does and does not change.",
    paragraphs: [
      "Searching \"air-cond service near me\" usually returns a map pin, three sponsored listings and no way to tell which of them will actually turn up. The pin is a marketing address; what decides whether a technician reaches you is the route the crew runs that day, and whether your unit is on the way to the next job or an hour past it.",
      "We work from one base, in Mont Kiara on Jalan Kiara, and travel into Kuala Lumpur, Selangor and Putrajaya from there. Because there are no branches, the person who answers your message and the crew that arrives are the same operation — which is why we can tell you a realistic arrival window instead of a range that covers the whole day.",
      "Distance changes two things: the arrival window and whether a second visit is needed. It does not change the price. Every figure on this site comes from one approved price list with no area multiplier, so a chemical wash in Klang is quoted from the same rows as a chemical wash in Bangsar. What the area does change is access — a condo needs the management office's lift booking, a shoplot needs the work done before opening, a high wall needs a ladder and a second pair of hands.",
    ],
    baseTitle: "Where the crew starts",
    baseBody:
      "Mont Kiara, Jalan Kiara, Kuala Lumpur. Visits are booked ahead from that one base; there are no branch offices and no subcontracted crews answering to a different name.",
    coverageTitle: "Every area we publish a page for",
    coverageLead:
      "Each area page is written for that place — its building stock, its access rules and the faults that are genuinely more common there. If your area is on this list, we cover it.",
    regionLabels: {
      kualaLumpur: "Kuala Lumpur",
      selangor: "Selangor",
      putrajaya: "Putrajaya",
    },
    checkTitle: "How to tell whether we reach you",
    check: [
      {
        title: "Find your area in the list",
        body: "Ninety-one areas have their own page. If yours is there, the answer is yes and the page already names the access rules that apply to you.",
      },
      {
        title: "Check the building type",
        body: "Condominiums, shoplots, offices, restaurants and small commercial floors are all normal work. Buildings that need a method statement, insurance certificates and technician IDs take 24–72 hours to clear with the management office — say so when you book.",
      },
      {
        title: "Send the unit and the fault, not just the address",
        body: "The number of units, the capacity from the nameplate and a photograph of the fault decide how long the visit takes and whether it needs a second pair of hands.",
      },
    ],
    prepTitle: "What to send when you book",
    prep: [
      "How many indoor units, and how many outdoor units they share",
      "The capacity in HP or BTU, printed on the indoor unit's nameplate",
      "The service you think you need — or the symptom, if you are not sure",
      "Your area, the building type, and any access rule (lift booking, hours, guardhouse registration)",
      "A photograph of the indoor unit and, if it is leaking, of the wall below it",
    ],
    faqTitle: "Coverage questions",
    faqs: [
      {
        question: "Do you charge extra for travelling to Selangor or Putrajaya?",
        answer:
          "There is no area multiplier in the price list: the servicing, wash, overhaul, installation and repair rows are the same wherever you are. What changes is the arrival window, because the crew's route that day decides it.",
      },
      {
        question: "Which areas are not covered?",
        answer:
          "Anything outside Kuala Lumpur, Selangor and Putrajaya. Within those three, ninety-one areas have a published page; if your place is not on the list but is inside the coverage, message us and we will tell you honestly rather than take the booking and cancel.",
      },
      {
        question: "Can you come the same day?",
        answer:
          "Sometimes, and it depends on the route rather than on the postcode — a slot that opens in Cheras is no use to you in Klang. Message with your area and the fault and we will tell you the earliest realistic window; we do not promise same-day to fill a calendar.",
      },
      {
        question: "I am in a condominium. What does the management office need?",
        answer:
          "Usually a lift and loading-bay booking, the technician's name and ID, proof of insurance, and a method statement for any work on the ledge or outside the unit. We supply them; the building needs 24–72 hours to approve, so the booking is slower than the work.",
      },
    ],
    areaLinkLabel: "Air-cond service in",
    allAreas: "All service areas",
    guideLink: "How to choose a nearby air-cond service",
    pricingLink: "Full price list",
  },
  ms: {
    title: "Servis aircond berdekatan anda",
    description:
      "Satu pasukan berpangkalan di Mont Kiara, meliputi Kuala Lumpur, Selangor dan Putrajaya. Cara mengetahui sama ada kami sampai ke kawasan anda, mengikut daerah.",
    eyebrow: "Liputan",
    h1: "Servis aircond berdekatan saya",
    lead:
      "Satu pangkalan servis di Mont Kiara, satu pasukan, tiada cawangan. Sembilan puluh satu kawasan diterbitkan di Kuala Lumpur, Selangor dan Putrajaya — serta penjelasan jujur apa yang jarak ubah dan apa yang tidak.",
    paragraphs: [
      "Mencari \"servis aircond berdekatan saya\" biasanya memberi satu pin peta, tiga iklan dan tiada cara mengetahui siapa yang benar-benar akan datang. Pin itu alamat pemasaran; yang menentukan sama ada juruteknik sampai ialah laluan pasukan pada hari itu, dan sama ada unit anda dalam perjalanan ke kerja seterusnya atau sejam selepasnya.",
      "Kami bekerja dari satu pangkalan, di Mont Kiara, Jalan Kiara, dan bergerak ke Kuala Lumpur, Selangor dan Putrajaya dari situ. Kerana tiada cawangan, orang yang membalas mesej anda dan pasukan yang tiba ialah operasi yang sama — sebab itu kami boleh beri tetingkap ketibaan yang realistik, bukan julat yang menutup seluruh hari.",
      "Jarak mengubah dua perkara: tetingkap ketibaan dan sama ada lawatan kedua diperlukan. Ia tidak mengubah harga. Setiap angka di laman ini datang dari satu senarai harga yang diluluskan tanpa pengganda kawasan, jadi cuci kimia di Klang disebut dari baris yang sama seperti cuci kimia di Bangsar. Yang berubah mengikut kawasan ialah akses — kondominium perlu tempahan lif pengurusan, kedai perlu kerja siap sebelum dibuka, dinding tinggi perlu tangga dan tangan tambahan.",
    ],
    baseTitle: "Dari mana pasukan bermula",
    baseBody:
      "Mont Kiara, Jalan Kiara, Kuala Lumpur. Lawatan ditempah lebih awal dari pangkalan itu; tiada cawangan dan tiada pasukan subkontrak yang menjawab dengan nama lain.",
    coverageTitle: "Setiap kawasan yang ada halamannya",
    coverageLead:
      "Setiap halaman kawasan ditulis untuk tempat itu — jenis bangunannya, peraturan aksesnya dan kerosakan yang benar-benar lebih kerap di situ. Jika kawasan anda ada dalam senarai ini, kami meliputinya.",
    regionLabels: {
      kualaLumpur: "Kuala Lumpur",
      selangor: "Selangor",
      putrajaya: "Putrajaya",
    },
    checkTitle: "Cara mengetahui sama ada kami sampai ke anda",
    check: [
      {
        title: "Cari kawasan anda dalam senarai",
        body: "Sembilan puluh satu kawasan mempunyai halaman sendiri. Jika kawasan anda ada, jawapannya ya dan halaman itu sudah menyatakan peraturan akses yang terpakai.",
      },
      {
        title: "Periksa jenis bangunan",
        body: "Kondominium, kedai, pejabat, restoran dan tingkat komersial kecil ialah kerja biasa. Bangunan yang memerlukan method statement, sijil insurans dan kad pengenalan juruteknik mengambil masa 24–72 jam untuk diluluskan pihak pengurusan — nyatakan semasa menempah.",
      },
      {
        title: "Hantar jenis unit dan kerosakan, bukan alamat sahaja",
        body: "Bilangan unit, kapasiti pada plat nama dan gambar kerosakan menentukan berapa lama lawatan dan sama ada ia perlukan tangan tambahan.",
      },
    ],
    prepTitle: "Apa yang perlu dihantar semasa menempah",
    prep: [
      "Berapa unit dalam dan berapa unit luar yang dikongsi",
      "Kapasiti dalam HP atau BTU, tercetak pada plat nama unit dalam",
      "Servis yang anda fikirkan — atau simptomnya jika tidak pasti",
      "Kawasan anda, jenis bangunan, dan sebarang peraturan akses (tempahan lif, waktu, pendaftaran pengawal)",
      "Gambar unit dalam dan, jika bocor, gambar dinding di bawahnya",
    ],
    faqTitle: "Soalan liputan",
    faqs: [
      {
        question: "Adakah caj tambahan untuk pergi ke Selangor atau Putrajaya?",
        answer:
          "Tiada pengganda kawasan dalam senarai harga: baris servis, cuci, overhaul, pemasangan dan pembaikan sama di mana-mana anda berada. Yang berubah ialah tetingkap ketibaan, kerana laluan pasukan pada hari itu yang menentukannya.",
      },
      {
        question: "Kawasan mana yang tidak diliputi?",
        answer:
          "Apa-apa di luar Kuala Lumpur, Selangor dan Putrajaya. Dalam ketiga-tiga itu, sembilan puluh satu kawasan mempunyai halaman; jika tempat anda tiada dalam senarai tetapi masih dalam liputan, hubungi kami dan kami akan beritahu dengan jujur daripada mengambil tempahan lalu membatalkannya.",
      },
      {
        question: "Boleh datang pada hari yang sama?",
        answer:
          "Kadang-kadang, dan ia bergantung pada laluan bukan poskod — slot yang terbuka di Cheras tidak berguna kepada anda di Klang. Hantar mesej dengan kawasan dan kerosakan, dan kami beritahu tetingkap paling awal yang realistik; kami tidak menjanjikan hari sama untuk mengisi kalendar.",
      },
      {
        question: "Saya di kondominium. Apa yang pihak pengurusan perlukan?",
        answer:
          "Biasanya tempahan lif dan ruang menurun barang, nama dan kad pengenalan juruteknik, bukti insurans, dan method statement untuk kerja di birai atau di luar unit. Kami menyediakannya; bangunan perlukan 24–72 jam untuk meluluskan, jadi tempahan lebih lambat daripada kerjanya.",
      },
    ],
    areaLinkLabel: "Servis aircond di",
    allAreas: "Semua kawasan servis",
    guideLink: "Cara memilih servis aircond berdekatan",
    pricingLink: "Senarai harga penuh",
  },
  zh: {
    title: "附近空调维修服务范围",
    description:
      "一支队伍，基地在 Mont Kiara，覆盖吉隆坡、雪兰莪与布城。如何确认我们是否到得了您那一区，以及「近」到底改变了什么。",
    eyebrow: "服务范围",
    h1: "附近的空调维修",
    lead:
      "一个服务基地（Mont Kiara）、一支队伍、没有分店。吉隆坡、雪兰莪与布城共 91 个已公布区域 —— 并诚实说明距离改变了什么、没有改变什么。",
    paragraphs: [
      "搜「附近的空调维修」，通常得到一个地图图钉、三个广告，却没有任何办法判断谁会真的上门。图钉是营销地址；真正决定技师能否到您家的是队伍当天的路线，以及您的机器是在下一单的路上，还是多绕一小时。",
      "我们只有一个基地，位于吉隆坡 Mont Kiara 的 Jalan Kiara，从那里前往吉隆坡、雪兰莪与布城。因为没有分店，回您消息的人和上门的人属于同一个运作 —— 所以能给一个现实的到达时段，而不是「全天之内」。",
      "距离改变两件事：到达时段，以及是否需要第二次上门。它不改变价格。本站每一个数字都来自同一份已核准价目表，没有地区系数，所以巴生的一次化学清洗与孟沙的一次化学清洗，用的是同一批价格行。区域真正改变的是进场条件 —— 公寓要管理处预约货梯，店铺要在开门前完工，高墙要梯子和多一双手。",
    ],
    baseTitle: "队伍从哪里出发",
    baseBody:
      "吉隆坡 Mont Kiara，Jalan Kiara。所有上门都从这一个基地预约出发；没有分行，也没有挂着别的名字的外包队伍。",
    coverageTitle: "每一个有专页的区域",
    coverageLead:
      "每个区域页都是为那个地方写的 —— 它的建筑类型、进出规定，以及在当地确实更常见的故障。您的区域在名单里，就代表我们覆盖。",
    regionLabels: {
      kualaLumpur: "吉隆坡",
      selangor: "雪兰莪",
      putrajaya: "布城",
    },
    checkTitle: "如何确认我们到得了您那里",
    check: [
      {
        title: "先在名单里找您的区域",
        body: "91 个区域各有专页。找得到，答案就是可以，而且那一页已经写明适用于您的进出规定。",
      },
      {
        title: "看建筑类型",
        body: "公寓、店铺、办公室、餐厅与小型商业楼层都是日常工程。需要施工方案、保险证明与技师证件的楼宇，管理处通常要 24–72 小时审批 —— 预约时请先说明。",
      },
      {
        title: "发机器型号与故障，而不只是地址",
        body: "几台机器、铭牌上的匹数、一张故障照片，决定这次上门要多久、需不需要多一双手。",
      },
    ],
    prepTitle: "预约时请提供",
    prep: [
      "室内机几台，共用户外机几台",
      "室内机铭牌上的匹数或 BTU",
      "您认为需要的服务 —— 或不确定时的具体症状",
      "所在区域、建筑类型，以及任何进场规定（货梯预约、施工时段、保安登记）",
      "室内机照片；若漏水，再加一张下方墙面的照片",
    ],
    faqTitle: "服务范围问题",
    faqs: [
      {
        question: "去雪兰莪或布城会加收车马费吗？",
        answer:
          "价目表里没有地区系数：保养、清洗、大修、安装与维修各行在所有地区都一样。改变的是到达时段，因为决定它的是队伍当天的路线。",
      },
      {
        question: "哪些区域不覆盖？",
        answer:
          "吉隆坡、雪兰莪与布城以外的地方。在这三地之内，91 个区域有专页；若您的位置不在名单内但仍在范围内，请直接询问，我们会如实回答，而不是先接单再取消。",
      },
      {
        question: "能当天上门吗？",
        answer:
          "有时可以，取决于路线而不是邮编 —— 在 Cheras 空出来的时段，对住在巴生的您没有用。把区域和故障发来，我们会给一个最现实的时段；为了填满行程而承诺「当天」不是我们的做法。",
      },
      {
        question: "住公寓，管理处需要什么？",
        answer:
          "通常是货梯与卸货位预约、技师姓名与证件、保险证明，以及在机位平台或单位外施工的施工方案。这些由我们提供；楼宇审批需要 24–72 小时，所以预约比施工慢。",
      },
    ],
    areaLinkLabel: "空调服务区域：",
    allAreas: "全部服务区域",
    guideLink: "如何挑选附近的空调维修",
    pricingLink: "完整价目表",
  },
};
