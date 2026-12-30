import type { Locale } from "@/lib/i18n/config";

/**
 * Copy for `/aircond-price-included`.
 *
 * This page exists to answer one objection honestly: "your installation is
 * RM 360, the advert I saw said RM 199." The answer is not that we are cheaper —
 * it is that the free lengths, the bracket, the switch and the casing are named
 * here, with the per-foot rates for everything beyond them, so the reader can
 * compare two quotes line by line instead of comparing two headline numbers.
 *
 * Every figure on the rendered page is read from `lib/pricing`; this file holds
 * only words.
 */
export interface WhatsIncludedCopy {
  eyebrow: string;
  h1: string;
  lead: string;
  paragraphs: string[];
  tableHeading: string;
  tableLead: string;
  includedHeading: string;
  extrasHeading: string;
  extrasLead: string;
  extrasHeads: { item: string; rate: string };
  whyHeading: string;
  why: { title: string; body: string }[];
  quoteHeading: string;
  quotePoints: string[];
  sameDayHeading: string;
  sameDayLead: string;
  sameDayPoints: string[];
  sameDayExceptions: string;
  faqs: { question: string; answer: string }[];
  linksHeading: string;
  linkLabels: { pricing: string; install: string; tools: string; nearMe: string };
}

export const whatsIncludedCopy: Record<Locale, WhatsIncludedCopy> = {
  en: {
    eyebrow: "Price transparency",
    h1: "What is included in the price — and what is charged on top",
    lead: "Every installation and service price on this site is a row from the owner's approved list. This page shows what each row covers in a standard job: the free lengths, the bracket, the switch, the casing, and the per-foot rate for anything beyond them — so two quotes can be compared line by line instead of by the first number.",
    paragraphs: [
      "A low headline is easy to print. RM 199 for a standard installation is a real number on some adverts, and it is almost always a price for the labour alone, with the copper, casing, bracket and switch arriving on the final bill as extras. Nothing about that is illegal — it is simply a different scope, and it is impossible to see from the advert.",
      "Our approach is to publish the scope first and the number second. A wall-mounted 1.0–1.5 HP installation is RM 360, and that RM 360 covers the list below: up to 7 ft of copper, up to 7 ft of wiring with its PVC casing, up to 7 ft of copper casing over the copper and insulation, up to 10 ft of drain pipe (bare — the drain is not insulated or cased), the outdoor bracket, the power switch, vacuum, pressure test and commissioning. What is beyond those lengths has a published rate per foot, quoted before drilling starts.",
      "That is also why we do not price a service as an average. A chemical wash is RM 160 for a 1.0–1.5 HP wall unit because that is the approved row, not because it is the number that wins a comparison — and the same row is what appears on the invoice.",
    ],
    tableHeading: "The standard run, item by item",
    tableLead:
      "These are the lengths and parts included in a standard installation at every published capacity. They do not shrink with the price band.",
    includedHeading: "Included in the price",
    extrasHeading: "Charged only if you need more",
    extrasLead:
      "Every rate below is an approved row, charged per foot, per set or per job — never a lump sum invented at the door.",
    extrasHeads: { item: "Item", rate: "Published rate" },
    whyHeading: "Why the cheaper quote usually ends up dearer",
    why: [
      {
        title: "The \"from\" price is labour only",
        body: "A RM 199 advert typically covers the mounting and the vacuum. The copper beyond a couple of feet, the casing, the bracket and the switch are then added. On a normal bedroom installation those items alone can pass RM 150 — which is the gap between the advert and the invoice.",
      },
      {
        title: "Casing is charged per foot, after the fact",
        body: "There are two casings, and both are charged per foot beyond the free length: the wire casing from the indoor unit to the switch, and the copper casing that covers the copper, the wire and the insulation from the indoor unit to the outdoor unit. On the approved list the small PVC casing is RM 7 per foot and the copper casing is RM 15 per foot, so a 20 ft run down a corridor is RM 140–300 that was never in the headline. Both are free for the first 7 ft here, and the rate beyond is printed.",
      },
      {
        title: "The old unit and the wall are separate work",
        body: "Dismantling starts at RM 120 and wall hacking is RM 30 per foot. Both are real work with real disposal and patching, and both are the first things a cheap quote leaves out — because they are decided after the customer has already said yes.",
      },
      {
        title: "A gas top-up without a leak test",
        body: "Gas is priced per PSI. A \"RM 150 top-up\" that adds pressure to a leaking system buys a few weeks, then the same money is spent again on the repair. We test first and quote the repair on its own row, with the refill included in that job.",
      },
      {
        title: "The price moves on the day",
        body: "When the number quoted is not the number on the invoice, the difference is always discovered after the unit is on the wall and the drilling has started. A written scope with per-foot rates removes the argument, not because we are generous but because the figures were agreed before anyone picked up a drill.",
      },
    ],
    quoteHeading: "How a quotation from us is built",
    quotePoints: [
      "The base rows from the approved list, with the capacity band printed on them",
      "The free lengths stated in feet, so you can measure the run yourself",
      "Every extra as a quantity times a published rate — 15 ft of casing is 8 ft beyond the free 7 ft, at RM 7 per foot",
      "Nothing added on the day without your approval, and nothing removed from the scope to make the total smaller",
      "The total you approve is the total you are billed, and the warranty is one month on workmanship",
    ],
    sameDayHeading: "Same-day slots, and when they are not possible",
    sameDayLead:
      "A same-day visit is a route decision, not a marketing promise. Here is the rule we work to, so you can plan around it.",
    sameDayPoints: [
      "Message before 12:00 and, if a slot is free on today's route, the crew comes today — Kuala Lumpur, Selangor and Putrajaya",
      "After 12:00 the earliest slot is normally the next working day, and we tell you which before you book",
      "Same-day work is for servicing, chemical wash, gas top-up and single-unit installations that fit the standard run",
      "You get the arrival window in writing on WhatsApp, not a range that covers the whole day",
    ],
    sameDayExceptions:
      "Same-day is not offered when a part has to be ordered, when a second visit is needed after a diagnosis, during festive-week peaks, or for installations that need a management-office lift booking. In those cases we say so at the time of booking rather than after the crew is on the way.",
    faqs: [
      {
        question: "Why is your installation RM 360 when another advert says RM 199?",
        answer:
          "Because the two prices cover different scopes. Our RM 360 includes up to 7 ft of copper, wiring and PVC casing, up to 10 ft of bare drain pipe, the outdoor bracket, the power switch, vacuum, pressure test and commissioning. A RM 199 advert usually covers the mounting and the vacuum alone, with copper, casing, bracket and switch added on site. Compare the free lengths and the per-foot rates, not the headline.",
      },
      {
        question: "What is the per-foot rate for copper beyond the free 7 ft?",
        answer:
          "It depends on the capacity band, because the pipe size does: RM 23 per foot for 1.0–1.5 HP, RM 27 for 2.0–2.5 HP, RM 32 for 3.0–3.5 HP, and RM 35–40 for the larger cassette bands. The quotation lists it as a quantity times a rate, so the arithmetic is visible.",
      },
      {
        question: "Is the casing really included, or is it an upsell?",
        answer:
          "Included, in two separate lengths: 7 ft of PVC casing on the wire run from the indoor unit to the switch, and 7 ft of copper casing over the copper, wire and insulation from the indoor unit to the outdoor unit. The drain pipe is bare pipe — no insulation and no casing, clipped or run alongside — so its 10 ft is pipe and nothing else. Beyond 7 ft, the wire casing is RM 7 per foot and the copper casing is RM 15 per foot.",
      },
      {
        question: "Will the price change on the day of the visit?",
        answer:
          "Only if you ask for work that was not in the quotation — and then it is quoted on the approved row and approved by you before it starts. If the technician finds something the quotation could not see, such as a wall that needs hacking, you are told the rate before any drilling, and you can decline it.",
      },
    ],
    linksHeading: "Check the numbers yourself",
    linkLabels: {
      pricing: "Full price list",
      install: "Installation price by capacity",
      tools: "Cost estimators and calculators",
      nearMe: "Areas we cover",
    },
  },

  ms: {
    eyebrow: "Ketelusan harga",
    h1: "Apa yang termasuk dalam harga — dan apa yang dicaj tambahan",
    lead: "Setiap harga pemasangan dan servis di laman ini ialah baris daripada senarai lulusan pemilik. Halaman ini menunjukkan apa yang setiap baris liputi dalam kerja standard: panjang percuma, braket, suis, sarung, dan kadar setiap kaki untuk apa-apa melebihinya — supaya dua sebut harga boleh dibandingkan baris demi baris, bukan angka pertama.",
    paragraphs: [
      "Harga tajuk yang rendah mudah dicetak. RM 199 untuk pemasangan standard ialah angka sebenar pada sesetengah iklan, dan hampir selalu ia harga buruh sahaja, dengan tembaga, sarung, braket dan suis muncul sebagai caj tambahan pada bil akhir. Tiada apa-apa yang haram tentang itu — ia cuma skop yang berbeza, dan mustahil dilihat daripada iklan.",
      "Pendekatan kami ialah terbitkan skop dahulu, angka kemudian. Pemasangan dinding 1.0–1.5 HP ialah RM 360, dan RM 360 itu meliputi senarai di bawah: sehingga 7 kaki tembaga, sehingga 7 kaki pendawaian dengan sarung PVC, sehingga 7 kaki sarung tembaga yang menutup tembaga dan penebat, sehingga 10 kaki paip saliran (kosong — saliran tidak bertebat dan tidak bersarung), braket luar, suis kuasa, vakum, ujian tekanan dan pentauliahan. Yang melebihi panjang itu mempunyai kadar rasmi setiap kaki, disebut sebelum penggerudian bermula.",
      "Sebab itu juga kami tidak meletakkan harga servis sebagai purata. Cuci kimia ialah RM 160 untuk unit dinding 1.0–1.5 HP kerana itulah baris yang diluluskan, bukan kerana ia angka yang menang perbandingan — dan baris yang sama itulah yang muncul pada invois.",
    ],
    tableHeading: "Larian standard, item demi item",
    tableLead:
      "Inilah panjang dan bahagian yang termasuk dalam pemasangan standard pada setiap kapasiti yang diterbitkan. Ia tidak mengecut mengikut kategori harga.",
    includedHeading: "Termasuk dalam harga",
    extrasHeading: "Dicaj hanya jika anda perlukan lebih",
    extrasLead:
      "Setiap kadar di bawah ialah baris yang diluluskan, dicaj setiap kaki, setiap set atau setiap kerja — bukan jumlah pukal yang direka di pintu.",
    extrasHeads: { item: "Item", rate: "Kadar rasmi" },
    whyHeading: "Mengapa sebut harga murah biasanya berakhir lebih mahal",
    why: [
      {
        title: "Harga \"dari\" itu buruh sahaja",
        body: "Iklan RM 199 lazimnya meliputi pemasangan dan vakum. Tembaga melebihi beberapa kaki, sarung, braket dan suis kemudian ditambah. Pada pemasangan bilik biasa, item itu sahaja boleh melebihi RM 150 — itulah jurang antara iklan dan invois.",
      },
      {
        title: "Sarung dicaj setiap kaki, selepas kerja",
        body: "Ada dua sarung, dan kedua-duanya dicaj setiap kaki melebihi panjang percuma: sarung wayar dari unit dalam ke suis, dan sarung tembaga yang menutup tembaga, wayar dan penebat dari unit dalam ke unit luar. Pada senarai lulusan, sarung PVC kecil RM 7 sekaki dan sarung tembaga RM 15 sekaki, jadi larian 20 kaki di sepanjang koridor ialah RM 140–300 yang tidak pernah ada dalam harga tajuk. Kedua-duanya percuma untuk 7 kaki pertama di sini, dan kadar selepas itu dicetak.",
      },
      {
        title: "Unit lama dan dinding ialah kerja berasingan",
        body: "Menanggalkan bermula RM 120 dan pemecahan dinding RM 30 setiap kaki. Kedua-duanya kerja sebenar dengan pelupusan dan tampalan sebenar, dan kedua-duanya perkara pertama yang ditinggalkan sebut harga murah — kerana ia diputuskan selepas pelanggan sudah berkata ya.",
      },
      {
        title: "Tambah gas tanpa ujian kebocoran",
        body: "Gas dihargakan setiap PSI. \"Tambah RM 150\" yang menambah tekanan pada sistem bocor membeli beberapa minggu, kemudian wang yang sama dibelanjakan lagi untuk pembaikan. Kami uji dahulu dan sebut pembaikan pada barisnya sendiri, dengan isian semula termasuk dalam kerja itu.",
      },
      {
        title: "Harga berubah pada hari kejadian",
        body: "Apabila angka yang disebut bukan angka pada invois, perbezaannya selalu ditemui selepas unit tergantung di dinding dan penggerudian bermula. Skop bertulis dengan kadar setiap kaki menghapuskan pertengkaran itu — bukan kerana kami pemurah, tetapi kerana angka sudah dipersetujui sebelum sesiapa mengangkat gerudi.",
      },
    ],
    quoteHeading: "Bagaimana sebut harga kami dibina",
    quotePoints: [
      "Baris asas daripada senarai lulusan, dengan kategori kapasiti tercetak padanya",
      "Panjang percuma dinyatakan dalam kaki, supaya anda boleh mengukur larian itu sendiri",
      "Setiap tambahan sebagai kuantiti kali kadar rasmi — 15 kaki sarung ialah 8 kaki melebihi 7 kaki percuma, pada RM 7 setiap kaki",
      "Tiada tambahan pada hari kejadian tanpa persetujuan anda, dan tiada apa dikeluarkan daripada skop untuk menjadikan jumlah lebih kecil",
      "Jumlah yang anda setujui ialah jumlah yang dibilkan, dan waranti kerja ialah satu bulan",
    ],
    sameDayHeading: "Slot hari sama, dan bila ia tidak mungkin",
    sameDayLead:
      "Lawatan hari sama ialah keputusan laluan, bukan janji pemasaran. Inilah peraturan yang kami pegang, supaya anda boleh merancang.",
    sameDayPoints: [
      "Hantar mesej sebelum 12:00 dan, jika slot kosong dalam laluan hari ini, kru datang hari ini — Kuala Lumpur, Selangor dan Putrajaya",
      "Selepas 12:00, slot terawal biasanya hari bekerja berikutnya, dan kami beritahu yang mana sebelum anda menempah",
      "Kerja hari sama ialah untuk servis, cuci kimia, tambah gas dan pemasangan satu unit yang masuk larian standard",
      "Anda mendapat tetingkap ketibaan secara bertulis di WhatsApp, bukan julat yang meliputi seluruh hari",
    ],
    sameDayExceptions:
      "Hari sama tidak ditawarkan apabila alat ganti perlu ditempah, apabila lawatan kedua diperlukan selepas diagnosis, pada puncak minggu perayaan, atau untuk pemasangan yang memerlukan tempahan lif pejabat pengurusan. Dalam kes itu kami nyatakan semasa tempahan, bukan selepas kru dalam perjalanan.",
    faqs: [
      {
        question: "Mengapa pemasangan kami RM 360 sedangkan iklan lain RM 199?",
        answer:
          "Kerana dua harga itu meliputi skop berbeza. RM 360 kami termasuk sehingga 7 kaki tembaga, sehingga 7 kaki pendawaian dengan sarung PVC, sehingga 7 kaki sarung tembaga yang menutup tembaga dan penebat, sehingga 10 kaki paip saliran (kosong — saliran tidak bertebat dan tidak bersarung), braket luar, suis kuasa, vakum, ujian tekanan dan pentauliahan. Iklan RM 199 lazimnya meliputi pemasangan dan vakum sahaja, dengan tembaga, sarung, braket dan suis ditambah di tapak. Bandingkan panjang percuma dan kadar setiap kaki, bukan harga tajuk.",
      },
      {
        question: "Berapa kadar setiap kaki untuk tembaga melebihi 7 kaki percuma?",
        answer:
          "Bergantung pada kategori kapasiti, kerana saiz paip berbeza: RM 23 setiap kaki untuk 1.0–1.5 HP, RM 27 untuk 2.0–2.5 HP, RM 32 untuk 3.0–3.5 HP, dan RM 35–40 untuk kategori cassette yang lebih besar. Sebut harga menyenaraikannya sebagai kuantiti kali kadar, jadi kiraannya jelas.",
      },
      {
        question: "Adakah sarung benar-benar termasuk, atau ia jualan tambahan?",
        answer:
          "Termasuk, dalam dua panjang berasingan: 7 kaki sarung PVC pada laluan wayar dari unit dalam ke suis, dan 7 kaki sarung tembaga yang menutup tembaga, wayar dan penebat dari unit dalam ke unit luar. Paip saliran ialah paip kosong — tiada penebat, tiada sarung, diklip atau dilalukan di sisinya — jadi 10 kaki itu hanyalah paip. Melebihi 7 kaki, sarung wayar RM 7 sekaki dan sarung tembaga RM 15 sekaki.",
      },
      {
        question: "Adakah harga berubah pada hari lawatan?",
        answer:
          "Hanya jika anda meminta kerja yang tiada dalam sebut harga — dan ia disebut pada baris lulusan serta diluluskan oleh anda sebelum bermula. Jika juruteknik menemui sesuatu yang tidak dapat dilihat semasa sebut harga, seperti dinding yang perlu dipecah, kadar diberitahu sebelum apa-apa penggerudian, dan anda boleh menolaknya.",
      },
    ],
    linksHeading: "Semak angka itu sendiri",
    linkLabels: {
      pricing: "Senarai harga penuh",
      install: "Harga pemasangan mengikut kapasiti",
      tools: "Penganggar kos dan kalkulator",
      nearMe: "Kawasan yang kami liputi",
    },
  },

  zh: {
    eyebrow: "价格透明",
    h1: "价格里包含什么，什么才另外收费",
    lead: "本站每一个安装与服务价格，都是业主核准价目表上的一行。这一页说明每一行在标准作业里到底包含什么：免费长度、挂架、开关、线槽，以及超出部分的每尺费率 —— 让两份报价能逐项对比，而不是只比第一个数字。",
    paragraphs: [
      "低价标题很好印。RM 199 的“标准安装”在某些广告上是真数字，但它几乎总是只算工钱，铜管、线槽、挂架和开关会在最后账单上作为追加出现。这不违法 —— 只是范围不同，而广告上根本看不出来。",
      "我们的做法是先把范围写清楚，再报数字。壁挂 1.0–1.5 匹安装 RM 360，这 RM 360 覆盖下面的清单：铜管 7 英尺、电线连同 PVC 线槽 7 英尺、包覆铜管与保温的铜管线槽 7 英尺，排水管 10 英尺（光管 —— 排水既不包保温也不加线槽），室外挂架、电源开关、抽真空、压力测试与调试。超出这些长度的部分有公开的每尺费率，动工打孔前先报。",
      "这也是我们不用“平均价”报服务的原因。1.0–1.5 匹壁挂机的化学清洗是 RM 160，因为那是核准的一行，不是因为它比较容易赢得比较 —— 而最终出现在发票上的，也是同一行。",
    ],
    tableHeading: "标准走法，逐项列出",
    tableLead: "这些长度与配件，在每一个公开容量档的标准安装里都包含，不会因为价格档变低而缩水。",
    includedHeading: "价格已包含",
    extrasHeading: "需要更多才收费",
    extrasLead: "下面每个费率都是核准价目行，按尺、按套或按项计 —— 绝不是临门编出来的一个总价。",
    extrasHeads: { item: "项目", rate: "公开费率" },
    whyHeading: "为什么便宜的报价，最后通常更贵",
    why: [
      {
        title: "“起价”只是工钱",
        body: "RM 199 的广告通常只含挂机和抽真空。超出几尺的铜管、线槽、挂架和开关，之后另加。一间普通卧室的安装，光这些就能超过 RM 150 —— 这就是广告价与账单之间的差距。",
      },
      {
        title: "线槽按尺，事后才加",
        body: "线槽有两种，超出免费长度都按尺计：从室内机到开关的电线线槽，以及包覆铜管、电线与保温、从室内机到室外机的铜管线槽。核准价目上，小 PVC 线槽每尺 RM 7，铜管线槽每尺 RM 15 —— 沿走廊走 20 尺，就是标题价里从来没有的 RM 140–300。这里两种线槽前 7 尺都免费，超出后的费率写在表上。",
      },
      {
        title: "拆旧机与打墙是另一项工程",
        body: "拆机 RM 120 起，打墙每尺 RM 30。两者都是真工程，有真的清运与修补，也正是便宜报价最先省掉的两项 —— 因为它们是客户点头之后才决定的。",
      },
      {
        title: "不测漏就加冷媒",
        body: "冷媒按 PSI 计价。给漏气的系统加“RM 150 的冷媒”，只买到几周，然后同一笔钱再花在维修上。我们先测漏，维修按自己的价目报，回填的冷媒算在那次维修里。",
      },
      {
        title: "价格在当天变动",
        body: "当报价的数字和账单不一样，差额总是在机器挂上墙、孔也打了之后才发现。写明范围与每尺费率，就没有这场争论 —— 不是因为我们大方，而是因为数字在有人拿起电钻之前就已经谈定。",
      },
    ],
    quoteHeading: "我们的报价是怎么组成的",
    quotePoints: [
      "来自核准价目的基础行，匹数档直接印在上面",
      "免费长度用英尺写明，你可以自己量那段走管",
      "每一项追加都是数量乘公开费率 —— 15 尺线槽等于超出免费 7 尺的 8 尺，按每尺 RM 7",
      "当天不经过你同意不加项，也不为了让总价好看而从范围里删东西",
      "你核准的总额就是开票的总额，工艺保用一个月",
    ],
    sameDayHeading: "当天上门，以及什么时候做不到",
    sameDayLead: "当天上门是路线安排的结果，不是营销口号。这是我们实际执行的规则，方便你安排时间。",
    sameDayPoints: [
      "中午 12:00 前发消息，且当天路线上有空档，师傅当天到 —— 吉隆坡、雪兰莪与布城",
      "12:00 之后，最早的时段通常是下一个工作日，预约前会先告诉你",
      "当天上门适用于保养、化学清洗、加冷媒，以及符合标准走法的单台安装",
      "到达时段用 WhatsApp 文字给你，不是一句笼统的“全天”",
    ],
    sameDayExceptions:
      "需要订零件、诊断后需要第二次上门、节庆高峰周、以及需要管理处预约电梯的安装，都不做当天承诺。这些情况我们在预约时就说清楚，而不是等师傅上路之后才说。",
    faqs: [
      {
        question: "为什么你们安装要 RM 360，别的广告写 RM 199？",
        answer:
          "因为两个价格覆盖的范围不同。我们的 RM 360 包含铜管 7 英尺、电线连同 PVC 线槽 7 英尺、包覆铜管与保温的铜管线槽 7 英尺，排水管 10 英尺（光管 —— 排水既不包保温也不加线槽），室外挂架、电源开关、抽真空、压力测试与调试。RM 199 的广告通常只含挂机与抽真空，铜管、线槽、挂架与开关到现场再加。要比的是免费长度和每尺费率，不是标题价。",
      },
      {
        question: "超出免费 7 英尺的铜管，每尺多少钱？",
        answer:
          "看匹数档，因为管径不同：1.0–1.5 匹每尺 RM 23，2.0–2.5 匹 RM 27，3.0–3.5 匹 RM 32，较大的天花机档 RM 35–40。报价单上写作数量乘费率，算法摆在明面上。",
      },
      {
        question: "线槽真的包含，还是又一项追加？",
        answer:
          "包含，分两段：从室内机到开关的电线线槽 7 英尺，以及包覆铜管、电线与保温、从室内机到室外机的铜管线槽 7 英尺。排水管就是一条光管 —— 不包保温、不加线槽，用管夹固定或与铜管并排走 —— 所以那 10 英尺只有管身。超过 7 英尺后，电线线槽每尺 RM 7，铜管线槽每尺 RM 15。",
      },
      {
        question: "上门当天价格会变吗？",
        answer:
          "只有在你要求增加报价单以外的工程时才会，而且会按核准价目报价、经你同意后才动工。如果师傅发现报价时看不到的情况，例如墙体需要打凿，会在打孔前把费率告诉你，你可以选择不做。",
      },
    ],
    linksHeading: "自己核对这些数字",
    linkLabels: {
      pricing: "完整价目表",
      install: "按匹数的安装价格",
      tools: "费用估算器与计算器",
      nearMe: "我们覆盖的区域",
    },
  },
};
