import type { RouteKey } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

/**
 * Bulk pages for a single service.
 *
 * The wall and cassette bulk pages publish a whole ladder per equipment system.
 * These two pages answer the opposite question — "what does one service cost at
 * volume, whatever the equipment?" — so they read the chemical-wash or the
 * normal-service column out of the same two approved ladders. No new rate is
 * introduced here, and the two systems are still never blended into one figure.
 */
export type BulkServicePageKey = "chemicalWash" | "routine";

export interface BulkServicePageCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  pricingTitle: string;
  pricingNote: string;
  wallTableTitle: string;
  cassetteTableTitle: string;
  tableNote: string;
  scopeTitle: string;
  scopeIntro: string;
  included: { title: string; body: string }[];
  excludedTitle: string;
  excluded: string[];
  stagingTitle: string;
  stagingIntro: string;
  staging: { title: string; body: string }[];
  rhythmTitle: string;
  rhythm: string[];
  stepsTitle: string;
  steps: { title: string; body: string }[];
  quoteTitle: string;
  quoteBody: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  relatedTitle: string;
  related: { label: string; key: RouteKey }[];
  bookCta: string;
  quoteCta: string;
  calculatorTitle: string;
  warranty: string;
}

export const bulkServicePages: Record<
  BulkServicePageKey,
  { route: RouteKey; service: "servicing" | "chemicalWash" }
> = {
  chemicalWash: { route: "bulkChemicalWash", service: "chemicalWash" },
  routine: { route: "bulkRoutineServicing", service: "servicing" },
};

export const bulkServicePageKeys: BulkServicePageKey[] = [
  "chemicalWash",
  "routine",
];

export const bulkServiceCopy: Record<
  BulkServicePageKey,
  Record<Locale, BulkServicePageCopy>
> = {
  chemicalWash: {
    en: {
      title: "Bulk Chemical Wash, 20+ Units",
      description:
        "Chemical wash at volume for wall-mounted and ceiling cassette fleets: the approved per-unit wash rates at 20–49 and 50–99 units, staged over nights so the floor keeps running.",
      eyebrow: "Bulk · chemical wash",
      h1: "Bulk chemical wash for offices, clinics and shops",
      lead: "A wash is the step between a routine service and a full overhaul. Doing forty of them is a scheduling problem before it is a cleaning problem: which floors, which nights, and what keeps cooling while a unit is off the ceiling.",
      intro: [
        "This page prices the wash on its own, for both unit types, from the same approved rows that appear on the wall and cassette bulk pages. Nothing here is a new rate — it is the chemical-wash column, published per band, at the quantities where it actually applies.",
        "It is split out because most buildings do not want a service and a wash on the same visit. Coils serviced last quarter usually come due for a wash on a different cycle, and mixing the two orders makes the invoice impossible to defend at budget time.",
      ],
      pricingTitle: "The wash ladder, wall and cassette",
      pricingNote:
        "Chemical wash only — normal service and overhaul have their own pages. Each band keeps its own wash rate; 100 units and above take 25% off and are confirmed in writing after a site check.",
      wallTableTitle: "Wall-mounted · chemical wash",
      cassetteTableTitle: "Ceiling cassette · chemical wash",
      tableNote:
        "Each cell is the per-unit wash rate for one visit. Every column applies the tier's percentage to the band's own rate — 15% at 20–49, 20% at 50–99 and 25% from 100 units, with a written quotation confirming the job.",
      scopeTitle: "What a bulk wash actually does",
      scopeIntro:
        "A chemical wash dissolves the film a water rinse leaves behind: the oily layer on the coil fins that stops air from touching metal. It is not an overhaul, and the difference matters when you are buying forty of them.",
      included: [
        {
          title: "Coil treated and rinsed",
          body: "Evaporator sprayed with a coil-safe chemical, held, then flushed until the runoff runs clear — not a wipe-over with a spray bottle.",
        },
        {
          title: "Blower and drain cleaned",
          body: "Blower wheel washed, drain pan cleared and the drain line blown through. A wash that leaves sludge in the pan has moved the problem, not solved it.",
        },
        {
          title: "Water contained",
          body: "Sheeting under every unit, waste water captured and removed. Ceiling tiles go back dry — a wet tile is a leak report nobody needed.",
        },
      ],
      excludedTitle: "Not included in a bulk wash",
      excluded: [
        "Chemical overhaul — dismantling the coil of a blocked or corroded unit. Separate category, separate price.",
        "Refrigerant, parts and pump replacement — tested and quoted before anything is changed.",
        "Ceiling works, tile replacement, grid repair or scaffolding.",
        "Repainting, duct cleaning, or works in the ceiling void beyond the unit.",
      ],
      stagingTitle: "Staged over nights, floor by floor",
      stagingIntro:
        "A wash takes a unit out of service for two to three hours. At volume that becomes a rota, and the rota is written before the first night.",
      staging: [
        {
          title: "Night one: survey and set-up",
          body: "We walk the floors, mark unit positions on a plan, confirm water and power points, and agree which areas stay cool overnight.",
        },
        {
          title: "Nights two onward: bay by bay",
          body: "Each bay is washed, tested and returned to service before we move on. Nothing is left open overnight without a cover.",
        },
        {
          title: "Final night: re-test and report",
          body: "Every unit run, drain re-proved, readings compared with the first night, and a per-unit record handed over.",
        },
      ],
      rhythmTitle: "How often a fleet needs washing",
      rhythm: [
        "In an office running normal hours, six to twelve months between washes is honest. Restaurants, clinics and any space with grease or lint in the air need the shorter end, sometimes quarterly.",
        "Judge it by the coil, not the calendar. If the fins are dull and the room takes longer to pull down, the wash is due; if the coil is clean and airflow is fine, a wash is money spent for nothing.",
        "A unit still restricted after a proper wash needs an overhaul, not a second wash.",
      ],
      stepsTitle: "How a bulk wash is arranged",
      steps: [
        {
          title: "Send the count and the mix",
          body: "Units by type and horsepower band, the number of floors, and whether the building can give us nights or weekends.",
        },
        {
          title: "Plan and confirm the rota",
          body: "You get a written price per band, a night-by-night schedule, and the access conditions we need to keep it.",
        },
        {
          title: "Wash, test, report",
          body: "Each unit washed, drained, re-tested and recorded; the invoice states the band and tier applied to every line.",
        },
      ],
      quoteTitle: "Send the unit count and the nights you can spare",
      quoteBody:
        "Tell us how many units, which bands and which floors. We come back with a written per-unit price, a staged schedule, and the number of nights it will take.",
      faqTitle: "Bulk chemical wash questions",
      faqs: [
        {
          question: "How much is a bulk chemical wash?",
          answer:
            "At 20–49 units the wash is RM 140 for a 1.0–1.5 HP wall unit and RM 175 for a cassette of the same band; larger bands carry their own rows, and 50–99 is lower again. From 100 units we quote after a site check.",
        },
        {
          question: "Is a wash the same as an overhaul?",
          answer:
            "No. A wash treats the coil in place. An overhaul takes the coil and blower out of the casing to clear a blockage or corrosion washing cannot reach — RM 640 for a wall unit and RM 780 for a cassette at the smallest band.",
        },
        {
          question: "Can you wash without taking the unit down?",
          answer:
            "A wall unit is washed in place with sheeting and a catchment bag. A cassette needs its drop panel off and the void protected, which is why it takes longer and costs more.",
        },
        {
          question: "Do you work at night?",
          answer:
            "Yes, and for occupied offices it is the normal arrangement. Nights and weekends are charged the same as weekdays on the published rows.",
        },
        {
          question: "What if a drain leaks after the wash?",
          answer:
            "Every drain is proved before we leave and the workmanship is covered for one month. If a line we cleared blocks again inside that window, we return without charge.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "All bulk servicing", key: "bulkServicing" },
        { label: "Wall-mounted bulk rates", key: "bulkWall" },
        { label: "Cassette bulk rates", key: "bulkCassette" },
        { label: "Chemical wash, single unit", key: "chemicalWash" },
        { label: "Price list", key: "pricing" },
        { label: "Commercial bulk programme", key: "commercialBulk" },
        { label: "Corporate maintenance", key: "corporateMaintenance" },
        { label: "Maintenance contract packages", key: "maintenanceContract" },
      ],
      bookCta: "Book a bulk wash",
      quoteCta: "Request a bulk quotation",
      calculatorTitle: "Bulk wash estimate",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Cuci Kimia Pukal, 20 Unit ke Atas",
      description:
        "Cuci kimia secara pukal untuk unit dinding dan cassette siling: kadar seunit yang diluluskan pada 20–49 dan 50–99 unit, dijalankan malam demi malam supaya operasi tidak terhenti.",
      eyebrow: "Pukal · cuci kimia",
      h1: "Cuci kimia pukal untuk pejabat, klinik dan kedai",
      lead: "Cuci kimia ialah langkah antara servis biasa dan overhaul penuh. Melakukannya untuk empat puluh unit ialah soal jadual sebelum soal mencuci: tingkat mana, malam apa, dan apa yang terus sejuk sementara unit dibuka.",
      intro: [
        "Halaman ini menilai cuci kimia secara berasingan, untuk kedua-dua jenis unit, menggunakan baris yang sama seperti halaman pukal dinding dan cassette. Tiada kadar baharu di sini — ini lajur cuci kimia, diterbitkan mengikut kelas, pada kuantiti yang benar-benar terpakai.",
        "Ia dipisahkan kerana kebanyakan bangunan tidak mahu servis dan cuci pada lawatan yang sama. Gegelung yang diservis suku lalu biasanya perlu dicuci pada kitaran berbeza, dan mencampurkan kedua-dua pesanan membuat invois sukar dipertahankan semasa pembentangan bajet.",
      ],
      pricingTitle: "Tangga cuci kimia, dinding dan cassette",
      pricingNote:
        "Cuci kimia sahaja — servis biasa dan overhaul ada halaman sendiri. Setiap kelas mengekalkan kadar cuci sendiri; 100 unit ke atas mendapat diskaun 25% dan disahkan secara bertulis selepas pemeriksaan tapak.",
      wallTableTitle: "Unit dinding · cuci kimia",
      cassetteTableTitle: "Cassette siling · cuci kimia",
      tableNote:
        "Setiap sel ialah kadar cuci kimia seunit untuk satu lawatan. 20–49 dan 50–99 ialah kadar tetap yang diluluskan; dari 100 unit kerja disebut harga secara bertulis.",
      scopeTitle: "Apa yang sebenarnya dilakukan oleh cuci kimia",
      scopeIntro:
        "Cuci kimia melarutkan lapisan yang ditinggalkan oleh bilasan air: lapisan berminyak pada sirip gegelung yang menghalang udara menyentuh logam. Ia bukan overhaul, dan perbezaan itu penting apabila anda membeli empat puluh daripadanya.",
      included: [
        {
          title: "Gegelung dirawat dan dibilas",
          body: "Penyejat disembur dengan bahan kimia selamat untuk gegelung, dibiarkan sebentar, kemudian dibilas sehingga air keluar jernih — bukan sekadar dilap dengan botol semburan.",
        },
        {
          title: "Blower dan saliran dibersihkan",
          body: "Roda blower dicuci, dulang dibersihkan dan paip saliran ditiup. Cucian yang meninggalkan enapcemar dalam dulang hanya memindahkan masalah.",
        },
        {
          title: "Air dikawal",
          body: "Helaian pelindung di bawah setiap unit, air kumbahan ditakung dan dibuang. Panel siling dipasang kembali kering — panel basah ialah laporan bocor yang tidak perlu.",
        },
      ],
      excludedTitle: "Tidak termasuk dalam cuci kimia pukal",
      excluded: [
        "Overhaul kimia — membuka gegelung bagi unit tersumbat atau berkarat. Kategori dan harga berasingan.",
        "Gas, alat ganti dan penggantian pam — diuji dan disebut harga sebelum apa-apa diganti.",
        "Kerja siling, penggantian panel, pembaikan grid atau perancah.",
        "Pengecatan semula, cucian duct, atau kerja dalam ruang siling di luar unit.",
      ],
      stagingTitle: "Dijalankan malam demi malam, tingkat demi tingkat",
      stagingIntro:
        "Cuci kimia mengeluarkan satu unit daripada perkhidmatan selama dua hingga tiga jam. Secara pukal ia menjadi jadual giliran, dan jadual itu ditulis sebelum malam pertama.",
      staging: [
        {
          title: "Malam pertama: tinjauan dan persediaan",
          body: "Kami meninjau tingkat, menanda kedudukan unit pada pelan, mengesahkan titik air dan kuasa, serta bersetuju kawasan mana yang dikekalkan sejuk.",
        },
        {
          title: "Malam seterusnya: satu demi satu",
          body: "Setiap unit dicuci, diuji dan dikembalikan sebelum kami beralih. Tiada unit dibiarkan terbuka sepanjang malam tanpa penutup.",
        },
        {
          title: "Malam terakhir: uji semula dan laporan",
          body: "Setiap unit dijalankan, saliran diuji semula, bacaan dibandingkan dengan malam pertama, dan rekod seunit diserahkan.",
        },
      ],
      rhythmTitle: "Berapa kerap armada perlu dicuci",
      rhythm: [
        "Di pejabat waktu biasa, enam hingga dua belas bulan antara cucian adalah jujur. Restoran, klinik dan ruang berminyak atau berhabuk memerlukan hujung yang lebih pendek, kadang-kadang setiap suku tahun.",
        "Nilai melalui gegelung, bukan kalendar. Jika sirip kusam dan bilik mengambil masa lebih lama untuk sejuk, cucian sudah tiba masanya; jika gegelung bersih dan aliran udara baik, cucian membazir wang.",
        "Unit yang masih terhad selepas cucian betul memerlukan overhaul, bukan cucian kedua.",
      ],
      stepsTitle: "Cara cuci kimia pukal diatur",
      steps: [
        {
          title: "Hantar kiraan dan campuran",
          body: "Bilangan unit mengikut jenis dan kelas HP, bilangan tingkat, dan sama ada bangunan boleh memberi waktu malam atau hujung minggu.",
        },
        {
          title: "Pelan dan pengesahan jadual",
          body: "Anda terima harga bertulis setiap kelas, jadual malam demi malam, dan syarat akses yang kami perlukan.",
        },
        {
          title: "Cuci, uji, lapor",
          body: "Setiap unit dicuci, disalirkan, diuji semula dan direkodkan; invois menyatakan kelas dan peringkat bagi setiap baris.",
        },
      ],
      quoteTitle: "Hantar bilangan unit dan malam yang boleh diberi",
      quoteBody:
        "Beritahu berapa unit, kelas mana dan tingkat mana. Kami balas dengan harga seunit bertulis, jadual berperingkat, dan berapa malam ia akan ambil.",
      faqTitle: "Soalan cuci kimia pukal",
      faqs: [
        {
          question: "Berapa kos cuci kimia pukal?",
          answer:
            "Pada 20–49 unit, cuci kimia ialah RM 140 untuk unit dinding 1.0–1.5 HP dan RM 175 untuk cassette kelas sama; kelas lebih besar ada baris sendiri, dan 50–99 lebih rendah lagi. Dari 100 unit kami sebut harga selepas pemeriksaan tapak.",
        },
        {
          question: "Adakah cuci kimia sama dengan overhaul?",
          answer:
            "Tidak. Cuci kimia merawat gegelung di tempatnya. Overhaul mengeluarkan gegelung dan blower dari selongsong untuk membersihkan sumbatan atau karat yang tidak dicapai cucian — RM 640 untuk unit dinding dan RM 780 untuk cassette pada kelas terkecil.",
        },
        {
          question: "Boleh cuci tanpa menanggalkan unit?",
          answer:
            "Unit dinding dicuci di tempatnya dengan helaian pelindung dan beg takungan. Cassette perlu panel turun dibuka dan ruang siling dilindungi, sebab itu ia lebih lama dan lebih mahal.",
        },
        {
          question: "Adakah anda bekerja pada waktu malam?",
          answer:
            "Ya, dan untuk pejabat yang beroperasi itulah susunan biasa. Malam dan hujung minggu dicaj sama seperti hari bekerja pada baris yang diterbitkan.",
        },
        {
          question: "Bagaimana jika saliran bocor selepas cucian?",
          answer:
            "Setiap saliran diuji sebelum kami balik dan kerja dijamin sebulan. Jika paip yang kami bersihkan tersumbat semula dalam tempoh itu, kami datang semula tanpa caj.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Semua servis pukal", key: "bulkServicing" },
        { label: "Kadar pukal unit dinding", key: "bulkWall" },
        { label: "Kadar pukal cassette", key: "bulkCassette" },
        { label: "Cuci kimia satu unit", key: "chemicalWash" },
        { label: "Senarai harga", key: "pricing" },
        { label: "Program servis pukal komersial", key: "commercialBulk" },
        { label: "Penyelenggaraan korporat", key: "corporateMaintenance" },
        { label: "Pakej kontrak penyelenggaraan", key: "maintenanceContract" },
      ],
      bookCta: "Tempah cuci kimia pukal",
      quoteCta: "Minta sebut harga pukal",
      calculatorTitle: "Anggaran cuci kimia pukal",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; kerja dijamin sebulan.",
    },
    zh: {
      title: "批量化学清洗，20 台起",
      description:
        "为壁挂机与卡式机机队提供的批量化学清洗：20–49 台与 50–99 台的已核准单价，分夜间施工，营业不受影响。",
      eyebrow: "批量 · 化学清洗",
      h1: "办公室、诊所与店铺的批量化学清洗",
      lead: "化学清洗是常规保养与化学大修之间的一步。做四十台时，它先是一个排期问题，然后才是清洗问题：哪几层、哪几个晚上，以及某台机器拆下来时其余区域怎么继续制冷。",
      intro: [
        "本页单独列出化学清洗的价格，涵盖两种机型，用的就是壁挂机与卡式机批量页上同一份已核准价格行。这里没有新价格——只是把「化学清洗」这一列按匹数段、按真正适用的台数公开出来。",
        "之所以分开，是因为多数楼宇并不希望保养和清洗挤在同一次上门。上季度刚保养过的盘管，清洗周期其实不同；把两张单子混在一起，预算会上就很难解释。",
      ],
      pricingTitle: "化学清洗阶梯：壁挂机与卡式机",
      pricingNote:
        "只含化学清洗——常规保养与化学大修各有专页。每个匹数段保留自己的清洗价；100 台起按 25% 计算并在现场查看后以书面报价确认。",
      wallTableTitle: "壁挂机 · 化学清洗",
      cassetteTableTitle: "天花卡式机 · 化学清洗",
      tableNote:
        "每格为每台、每次上门的化学清洗价。每一栏为该匹数段自身价格减去该档百分比——20–49 台 15%、50–99 台 20%、100 台起 25%，并以书面报价确认。",
      scopeTitle: "批量化学清洗实际做了什么",
      scopeIntro:
        "化学清洗溶解水冲不掉的那层膜：附着在盘管翅片上的油膜，它让空气无法接触金属。它不是化学大修——一次买四十台清洗时，这个区别很重要。",
      included: [
        {
          title: "盘管上药并冲洗",
          body: "蒸发器喷上不伤盘管的药剂，静置后用清水冲至出水清澈——不是拿喷壶随手抹一遍。",
        },
        {
          title: "风轮与排水清理",
          body: "清洗风轮，清理水盘，吹通排水管；洗完却把污泥留在水盘里，只是把问题挪了个位置。",
        },
        {
          title: "控制用水",
          body: "每台下方铺防水布，废水收集带走。天花面板装回时是干的——湿面板就是一份不需要的漏水报告。",
        },
      ],
      excludedTitle: "批量化学清洗不包含",
      excluded: [
        "化学大修——堵塞或锈蚀的盘管需拆解处理，属另一类别、另一价格。",
        "冷媒、零件与更换水泵——先检测，报价后才动手。",
        "天花工程、换板、龙骨修复或搭架。",
        "重新油漆、风管清洗，以及机器以外的天花内部工程。",
      ],
      stagingTitle: "分夜施工，逐层推进",
      stagingIntro:
        "一台清洗会让机器停用两到三小时。批量做就变成排班表，而排班表在第一晚之前就写好。",
      staging: [
        {
          title: "第一晚：勘查与布置",
          body: "走一遍楼层，在平面图上标出机位，确认水源电源，并商定哪些区域整夜保持制冷。",
        },
        {
          title: "第二晚起：分区推进",
          body: "每一区洗完、测完再移往下一区；过夜拆开的机器一定加盖，不敞着。",
        },
        {
          title: "最后一晚：复测与报告",
          body: "逐台试机、复测排水，与第一晚读数对比，交付逐台记录。",
        },
      ],
      rhythmTitle: "机队多久清洗一次",
      rhythm: [
        "正常工时的办公室，六到十二个月洗一次是诚实的。餐厅、诊所与空气中有油或棉絮的空间要取较短的一端，有时每季度一次。",
        "看盘管，不看日历。翅片发暗、房间降温变慢，就该洗；盘管干净、风量正常，再洗就是白花钱。",
        "正确清洗后仍不顺畅的机器，要做化学大修，而不是再洗一次。",
      ],
      stepsTitle: "批量清洗怎么安排",
      steps: [
        {
          title: "发来台数与组合",
          body: "按机型与匹数段的台数、楼层数，以及大楼能给夜间还是周末时段。",
        },
        {
          title: "排期与确认",
          body: "我们回复按匹数段的书面价格、逐夜时间表，以及需要的进出条件。",
        },
        {
          title: "清洗、检测、报告",
          body: "每台清洗、排水、复测并记录；发票逐行写明所用匹数段与档位。",
        },
      ],
      quoteTitle: "发来台数，以及能给我们的夜晚",
      quoteBody:
        "告诉我们多少台、哪些匹数段、哪几层。我们会给出按台的书面价格、分段施工时间表，以及需要几个晚上。",
      faqTitle: "批量化学清洗常见问题",
      faqs: [
        {
          question: "批量化学清洗多少钱？",
          answer:
            "20–49 台减 15%：1.0–1.5 HP 壁挂机 RM 136、同匹数段卡式机 RM 170；更大匹数段按自身价格减同样的 15%，50–99 台为 20%、100 台起 25%。",
        },
        {
          question: "化学清洗与化学大修一样吗？",
          answer:
            "不一样。清洗是在原位处理盘管；大修要把盘管与风轮从机壳取出，处理清洗到不了的堵塞或锈蚀——最小匹数段壁挂机 RM 640、卡式机 RM 780。",
        },
        {
          question: "可以不清洗到拆机吗？",
          answer:
            "壁挂机在机上清洗，用防水布与集水袋；卡式机必须拆下天花面板并保护天花内部，所以更久、更贵。",
        },
        {
          question: "你们做夜间吗？",
          answer:
            "做，而且对在营业的办公室来说是常态。已公开的价格行上，夜间与周末和白天同价。",
        },
        {
          question: "洗完排水管漏水怎么办？",
          answer:
            "离开前每一条排水都会实测，并提供一个月工艺保修。保修期内我们清通的管路再次堵塞，免费回访。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "全部批量服务", key: "bulkServicing" },
        { label: "壁挂机批量价", key: "bulkWall" },
        { label: "卡式机批量价", key: "bulkCassette" },
        { label: "单台化学清洗", key: "chemicalWash" },
        { label: "价目表", key: "pricing" },
        { label: "商业批量服务方案", key: "commercialBulk" },
        { label: "企业保养", key: "corporateMaintenance" },
        { label: "保养合约套餐", key: "maintenanceContract" },
      ],
      bookCta: "预约批量清洗",
      quoteCta: "索取批量报价",
      calculatorTitle: "批量清洗估算",
      warranty: "价格动工前书面确认，工艺保修一个月。",
    },
  },

  routine: {
    en: {
      title: "Bulk Routine Servicing, 20+ Units",
      description:
        "Routine servicing at volume for wall-mounted and cassette fleets: the approved per-unit rates at 20–49 and 50–99 units, a visit rhythm you can plan around, and a per-unit record every time.",
      eyebrow: "Bulk · routine servicing",
      h1: "Bulk routine servicing on a rhythm that holds",
      lead: "Routine servicing is the cheap visit that prevents the expensive one. At volume the work is identical to a single service — filters, blower, coils rinsed, drain proved, readings taken — but the plan, the record sheet and the invoice are built for a fleet.",
      intro: [
        "This page publishes the routine-servicing column on its own: the approved per-unit rate for every wall and cassette band, at the quantities where a quantity discount applies. It is the same data the wall and cassette bulk pages show, filtered to the one service a schedule actually repeats.",
        "What changes at volume is not the cleaning, it is the discipline: which units on which week, who signs the sheet, and what gets reported when a unit is failing rather than just dirty.",
      ],
      pricingTitle: "The routine ladder, wall and cassette",
      pricingNote:
        "Normal service only. Chemical wash and overhaul are separate categories with their own rows; 100 units and above take 25% off and are confirmed in writing after a site check.",
      wallTableTitle: "Wall-mounted · normal service",
      cassetteTableTitle: "Ceiling cassette · normal service",
      tableNote:
        "Each cell is the per-unit rate for one visit. Every column applies the tier's percentage to the band's own rate — 15% at 20–49, 20% at 50–99 and 25% from 100 units, with a written quotation confirming the job.",
      scopeTitle: "What a routine visit does, and does not",
      scopeIntro:
        "A routine service keeps a working unit working. It is not a repair visit and it is not a wash; knowing the difference is what stops a schedule from quietly turning into emergency call-outs.",
      included: [
        {
          title: "Filters, blower and airflow",
          body: "Filters washed, blower wheel cleaned, airflow compared with the previous visit so a slow decline is caught before it becomes a complaint.",
        },
        {
          title: "Coils rinsed, drain proved",
          body: "Both coils rinsed, drain pan cleared and the line tested with water — never assumed clear because it was last time.",
        },
        {
          title: "Readings, unit by unit",
          body: "Supply and return temperatures, running current, and any noise or vibration noted, recorded against the unit's position on the plan.",
        },
      ],
      excludedTitle: "Not included in a routine visit",
      excluded: [
        "Chemical wash or overhaul — separate categories, quoted before the work.",
        "Refrigerant, parts and pump replacement — diagnosed and priced, never fitted silently.",
        "Repairs found during the visit — reported with a price, not done on the day.",
        "Ceiling works, scaffolding, lift charges and conditions imposed by the building.",
      ],
      stagingTitle: "How the rota is built",
      stagingIntro:
        "A fleet is serviced in bays, not in one sweep. The rota is agreed before the first visit so nobody has to guess which floor is off this week.",
      staging: [
        {
          title: "Count, bands and access",
          body: "Units by type and horsepower band, floors, lift availability, and whether visits happen in hours or after closing.",
        },
        {
          title: "Rhythm agreed in writing",
          body: "Two, four or twelve visits a year, with the months named. A schedule that slips is re-planned, not quietly skipped.",
        },
        {
          title: "First visit sets the baseline",
          body: "Readings from the first pass become the reference; every later visit is compared with them, not with a generic expectation.",
        },
      ],
      rhythmTitle: "Twice a year, quarterly, or monthly",
      rhythm: [
        "Twice a year suits a home or a low-use office. Quarterly is the normal rhythm for an office running eight hours a day; monthly only makes sense where grease, dust or a clean-room standard demands it.",
        "A schedule that promises monthly visits to a building that needs two a year is selling labour, not maintenance. We say which one your equipment needs before quoting.",
        "Between visits the filter is the owner's job. A unit serviced quarterly with a blocked filter behaves like one that was never serviced.",
      ],
      stepsTitle: "How a bulk servicing plan is arranged",
      steps: [
        {
          title: "Send the count and the mix",
          body: "Units by type and band, the number of floors, and the window the building can give us.",
        },
        {
          title: "Agree the rhythm and the price",
          body: "A written per-unit rate per band, the visit months, and what the record sheet will contain.",
        },
        {
          title: "Visit, record, report",
          body: "Every unit serviced and recorded; anything failing is reported with a price rather than fixed on the spot.",
        },
      ],
      quoteTitle: "Send the count and the rhythm you need",
      quoteBody:
        "Tell us the units, the bands and how often you want them visited. You get a written per-unit price, the visit months and a sample of the record sheet.",
      faqTitle: "Bulk routine servicing questions",
      faqs: [
        {
          question: "How much is bulk routine servicing?",
          answer:
            "At 20–49 units the discount is 15%: RM 102 for a 1.0–1.5 HP wall unit and RM 136 for a cassette of the same band. At 50–99 it is 20% off — RM 96 and RM 128. Larger bands carry their own figures; from 100 units the tier is 25% and the job is confirmed by written quotation.",
        },
        {
          question: "Is this the same as a maintenance contract?",
          answer:
            "No. This is the per-visit price at volume. A contract adds a named schedule, the paperwork and an annual commitment — the packages are set out on the maintenance page.",
        },
        {
          question: "How long does one unit take?",
          answer:
            "45 to 90 minutes for a wall unit and 60 to 90 for a cassette, depending on access and how long it has been since the last visit.",
        },
        {
          question: "Do you provide the record sheet?",
          answer:
            "Yes, unit by unit, with readings and any recommendation. Photographs on request, per visit.",
        },
        {
          question: "Can we start mid-year?",
          answer:
            "Yes. The first visit sets the baseline and the schedule runs from there; the per-visit price carries no minimum term.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "All bulk servicing", key: "bulkServicing" },
        { label: "Wall-mounted bulk rates", key: "bulkWall" },
        { label: "Cassette bulk rates", key: "bulkCassette" },
        { label: "Servicing, single unit", key: "servicing" },
        { label: "Maintenance and contracts", key: "maintenance" },
        { label: "Commercial bulk programme", key: "commercialBulk" },
        { label: "Corporate maintenance", key: "corporateMaintenance" },
        { label: "Maintenance contract packages", key: "maintenanceContract" },
      ],
      bookCta: "Book a bulk service",
      quoteCta: "Request a bulk quotation",
      calculatorTitle: "Bulk servicing estimate",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Servis Rutin Pukal, 20 Unit ke Atas",
      description:
        "Servis rutin secara pukal untuk unit dinding dan cassette: kadar seunit yang diluluskan pada 20–49 dan 50–99 unit, irama lawatan yang boleh dirancang, dan rekod seunit setiap kali.",
      eyebrow: "Pukal · servis rutin",
      h1: "Servis rutin pukal mengikut irama yang konsisten",
      lead: "Servis rutin ialah lawatan murah yang menghalang lawatan mahal. Secara pukal kerjanya sama seperti servis tunggal — penapis, blower, gegelung dibilas, saliran diuji, bacaan diambil — tetapi pelan, helaian rekod dan invois dibina untuk armada.",
      intro: [
        "Halaman ini menerbitkan lajur servis rutin secara berasingan: kadar seunit yang diluluskan bagi setiap kelas dinding dan cassette, pada kuantiti yang layak diskaun kuantiti. Datanya sama seperti halaman pukal dinding dan cassette, ditapis kepada satu perkhidmatan yang benar-benar diulang oleh jadual.",
        "Yang berubah secara pukal bukan cuciannya, tetapi disiplinnya: unit mana pada minggu mana, siapa menandatangani helaian, dan apa dilaporkan apabila unit gagal, bukan sekadar kotor.",
      ],
      pricingTitle: "Tangga servis rutin, dinding dan cassette",
      pricingNote:
        "Servis biasa sahaja. Cuci kimia dan overhaul ialah kategori berasingan dengan baris sendiri; 100 unit ke atas mendapat diskaun 25% dan disahkan secara bertulis selepas pemeriksaan tapak.",
      wallTableTitle: "Unit dinding · servis biasa",
      cassetteTableTitle: "Cassette siling · servis biasa",
      tableNote:
        "Setiap sel ialah kadar seunit untuk satu lawatan. 20–49 dan 50–99 ialah kadar tetap yang diluluskan; dari 100 unit kerja disebut harga secara bertulis.",
      scopeTitle: "Apa yang dilakukan lawatan rutin, dan apa yang tidak",
      scopeIntro:
        "Servis rutin memastikan unit yang berfungsi terus berfungsi. Ia bukan lawatan pembaikan dan bukan cucian; memahami beza inilah yang menghalang jadual bertukar menjadi panggilan kecemasan.",
      included: [
        {
          title: "Penapis, blower dan aliran udara",
          body: "Penapis dicuci, roda blower dibersihkan, aliran udara dibandingkan dengan lawatan sebelumnya supaya kemerosotan perlahan dikesan lebih awal.",
        },
        {
          title: "Gegelung dibilas, saliran dibuktikan",
          body: "Kedua-dua gegelung dibilas, dulang dibersihkan dan paip diuji dengan air — tidak diandaikan lancar kerana kali lalu lancar.",
        },
        {
          title: "Bacaan, unit demi unit",
          body: "Suhu bekalan dan pulangan, arus berjalan serta bunyi atau getaran dicatat mengikut kedudukan unit pada pelan.",
        },
      ],
      excludedTitle: "Tidak termasuk dalam lawatan rutin",
      excluded: [
        "Cuci kimia atau overhaul — kategori berasingan, disebut harga sebelum kerja.",
        "Gas, alat ganti dan penggantian pam — didiagnosis dan dinilai, tidak dipasang senyap.",
        "Pembaikan yang ditemui semasa lawatan — dilaporkan dengan harga, tidak dilakukan pada hari itu.",
        "Kerja siling, perancah, caj lif dan syarat yang dikenakan bangunan.",
      ],
      stagingTitle: "Bagaimana jadual giliran dibina",
      stagingIntro:
        "Armada diservis mengikut seksyen, bukan sekali sapu. Jadual dipersetujui sebelum lawatan pertama supaya tiada yang perlu meneka tingkat mana yang berehat minggu ini.",
      staging: [
        {
          title: "Kiraan, kelas dan akses",
          body: "Bilangan unit mengikut jenis dan kelas HP, bilangan tingkat, ketersediaan lif, dan sama ada lawatan dalam waktu kerja atau selepas tutup.",
        },
        {
          title: "Irama dipersetujui secara bertulis",
          body: "Dua, empat atau dua belas lawatan setahun, dengan bulan dinyatakan. Jadual yang tergelincir dirancang semula, bukan dilangkau senyap.",
        },
        {
          title: "Lawatan pertama jadi garis asas",
          body: "Bacaan lawatan pertama menjadi rujukan; setiap lawatan berikutnya dibandingkan dengannya, bukan dengan andaian umum.",
        },
      ],
      rhythmTitle: "Dua kali setahun, suku tahunan, atau bulanan",
      rhythm: [
        "Dua kali setahun sesuai untuk rumah atau pejabat jarang guna. Suku tahunan ialah irama biasa pejabat lapan jam sehari; bulanan hanya wajar jika minyak, habuk atau standard bilik bersih menuntutnya.",
        "Jadual yang menjanjikan lawatan bulanan untuk bangunan yang perlu dua kali setahun menjual tenaga kerja, bukan penyelenggaraan. Kami nyatakan yang mana peralatan anda perlukan sebelum sebut harga.",
        "Antara lawatan, penapis ialah tanggungjawab pemilik. Unit yang diservis suku tahunan tetapi penapisnya tersumbat berkelakuan seperti tidak pernah diservis.",
      ],
      stepsTitle: "Cara pelan servis pukal diatur",
      steps: [
        {
          title: "Hantar kiraan dan campuran",
          body: "Bilangan unit mengikut jenis dan kelas, bilangan tingkat, dan tetingkap masa yang boleh diberi bangunan.",
        },
        {
          title: "Setuju irama dan harga",
          body: "Kadar seunit bertulis bagi setiap kelas, bulan lawatan, dan kandungan helaian rekod.",
        },
        {
          title: "Lawat, rekod, lapor",
          body: "Setiap unit diservis dan direkodkan; apa-apa yang gagal dilaporkan dengan harga, bukan dibaiki secara mengejut.",
        },
      ],
      quoteTitle: "Hantar kiraan dan irama yang anda perlukan",
      quoteBody:
        "Beritahu unit, kelas dan berapa kerap anda mahu ia dilawati. Anda terima harga seunit bertulis, bulan lawatan dan contoh helaian rekod.",
      faqTitle: "Soalan servis rutin pukal",
      faqs: [
        {
          question: "Berapa kos servis rutin pukal?",
          answer:
            "Pada 20–49 unit diskaun ialah 15%: RM 102 untuk unit dinding 1.0–1.5 HP dan RM 136 untuk cassette kelas sama. Pada 50–99 pula 20% — RM 96 dan RM 128. Kelas lebih besar ada angka sendiri; dari 100 unit lapisan ialah 25% dan kerja disahkan melalui sebut harga bertulis.",
        },
        {
          question: "Adakah ini sama dengan kontrak penyelenggaraan?",
          answer:
            "Tidak. Ini harga setiap lawatan secara pukal. Kontrak menambah jadual bernama, dokumen dan komitmen tahunan — pakejnya dijelaskan di halaman penyelenggaraan.",
        },
        {
          question: "Berapa lama satu unit?",
          answer:
            "45 hingga 90 minit untuk unit dinding dan 60 hingga 90 untuk cassette, bergantung pada akses dan tempoh sejak lawatan lalu.",
        },
        {
          question: "Adakah anda menyediakan helaian rekod?",
          answer:
            "Ya, unit demi unit, dengan bacaan dan sebarang cadangan. Gambar atas permintaan, setiap lawatan.",
        },
        {
          question: "Boleh mula pertengahan tahun?",
          answer:
            "Boleh. Lawatan pertama menetapkan garis asas dan jadual berjalan dari situ; harga setiap lawatan tiada tempoh minimum.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Semua servis pukal", key: "bulkServicing" },
        { label: "Kadar pukal unit dinding", key: "bulkWall" },
        { label: "Kadar pukal cassette", key: "bulkCassette" },
        { label: "Servis satu unit", key: "servicing" },
        { label: "Penyelenggaraan dan kontrak", key: "maintenance" },
        { label: "Program servis pukal komersial", key: "commercialBulk" },
        { label: "Penyelenggaraan korporat", key: "corporateMaintenance" },
        { label: "Pakej kontrak penyelenggaraan", key: "maintenanceContract" },
      ],
      bookCta: "Tempah servis pukal",
      quoteCta: "Minta sebut harga pukal",
      calculatorTitle: "Anggaran servis pukal",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; kerja dijamin sebulan.",
    },
    zh: {
      title: "批量常规保养，20 台起",
      description:
        "面向壁挂机与卡式机机队的批量常规保养：20–49 台与 50–99 台的已核准单价、可排定的上门节奏，以及每次的逐台记录。",
      eyebrow: "批量 · 常规保养",
      h1: "按节奏执行的批量常规保养",
      lead: "常规保养是便宜的那次上门，用来挡掉昂贵的那次。批量做时，工序和单台保养完全一样——滤网、风轮、盘管冲洗、排水实测、读数记录——但计划、记录表与发票是按机队设计的。",
      intro: [
        "本页单独公开「常规保养」这一列：壁挂机与卡式机每个匹数段已核准的每台单价，以及真正适用数量折扣的台数区间。数据与壁挂机、卡式机批量页相同，只是筛成保养计划里真正重复的那一项服务。",
        "批量之后改变的不是清洁方式，而是纪律：哪一周做哪几台、记录表谁签，以及机器是「坏了」而不只是「脏了」时怎么上报。",
      ],
      pricingTitle: "常规保养阶梯：壁挂机与卡式机",
      pricingNote:
        "只含常规保养。化学清洗与化学大修是独立类别，各有价格行；100 台起按 25% 计算并在现场查看后以书面报价确认。",
      wallTableTitle: "壁挂机 · 常规保养",
      cassetteTableTitle: "天花卡式机 · 常规保养",
      tableNote:
        "每格为每台、每次上门的单价。每一栏为该匹数段自身价格减去该档百分比——20–49 台 15%、50–99 台 20%、100 台起 25%，并以书面报价确认。",
      scopeTitle: "一次常规上门做什么，不做什么",
      scopeIntro:
        "常规保养让正常运转的机器继续正常运转。它不是维修上门，也不是清洗；分清这一点，排期才不会悄悄变成紧急抢修。",
      included: [
        {
          title: "滤网、风轮与风量",
          body: "清洗滤网、清理风轮，并把风量与上次上门对比，让缓慢的衰退在变成投诉之前被发现。",
        },
        {
          title: "盘管冲洗、排水实测",
          body: "两组盘管冲洗，水盘清理，并用清水实测排水——不因为上次通畅就当作这次也通。",
        },
        {
          title: "逐台读数",
          body: "进出风温度、运行电流，以及异响或振动，按平面图上的机位逐一记录。",
        },
      ],
      excludedTitle: "常规上门不包含",
      excluded: [
        "化学清洗或化学大修——独立类别，动工前报价。",
        "冷媒、零件与更换水泵——先诊断再报价，绝不悄悄装上。",
        "上门中发现的维修——带价格上报，不在当天擅自施工。",
        "天花工程、搭架、电梯费用，以及大楼附加的条件。",
      ],
      stagingTitle: "排班表是怎么排的",
      stagingIntro:
        "机队按分区保养，而不是一次扫完。第一次上门之前就商定排班，避免每周都在猜这一层停哪几台。",
      staging: [
        {
          title: "台数、匹数与进出条件",
          body: "按机型与匹数段的台数、楼层数、电梯安排，以及上门安排在营业时间内还是打烊后。",
        },
        {
          title: "节奏写进书面",
          body: "每年两次、四次或十二次，月份写明。排期如果延后，会重新规划，不会悄悄跳过。",
        },
        {
          title: "第一次上门建立基线",
          body: "首轮读数成为基准，之后每次都与它比较，而不是与泛泛的「正常值」比较。",
        },
      ],
      rhythmTitle: "每年两次、每季一次，还是每月一次",
      rhythm: [
        "每年两次适合住宅或低频使用的办公室。每天运转八小时的办公室，每季一次是常态；每月一次只适合有油污、粉尘或洁净度要求的场所。",
        "对一个每年只需两次的楼宇承诺每月上门，卖的是工时，不是保养。报价之前，我们会说清楚你的设备属于哪一种。",
        "两次上门之间，滤网是业主的责任。按季保养但滤网堵死的机器，表现就像从未保养过。",
      ],
      stepsTitle: "批量保养计划怎么安排",
      steps: [
        {
          title: "发来台数与组合",
          body: "按机型与匹数段的台数、楼层数，以及大楼能给的时段。",
        },
        {
          title: "确定节奏与价格",
          body: "按匹数段的书面单价、上门月份，以及记录表包含什么。",
        },
        {
          title: "上门、记录、上报",
          body: "每台保养并记录；发现故障带价格上报，而不是当场草率处理。",
        },
      ],
      quoteTitle: "发来台数，以及你要的节奏",
      quoteBody:
        "告诉我们机型、台数与希望多久上门一次。你会收到按台的书面价格、上门月份，以及记录表样本。",
      faqTitle: "批量常规保养常见问题",
      faqs: [
        {
          question: "批量常规保养多少钱？",
          answer:
            "20–49 台折扣 15%：1.0–1.5 HP 壁挂机 RM 102、同匹数段卡式机 RM 136。50–99 台为 20%——RM 96 与 RM 128。更大匹数段各有对应单价；100 台起为 25%，最终以书面报价确认。",
        },
        {
          question: "这和保养合约一样吗？",
          answer:
            "不一样。这里说的是批量下的每次上门单价；合约另外包含写明的排期、文件与年度承诺——各套餐说明在保养页上。",
        },
        {
          question: "一台要做多久？",
          answer:
            "壁挂机 45 至 90 分钟，卡式机 60 至 90 分钟，视进出条件与距离上次上门多久而定。",
        },
        {
          question: "你们提供记录表吗？",
          answer: "提供，逐台记录读数与建议；需要照片可每次附上。",
        },
        {
          question: "可以年中开始吗？",
          answer:
            "可以。第一次上门建立基线，排期从那里开始；每次上门的价格没有最短期限。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "全部批量服务", key: "bulkServicing" },
        { label: "壁挂机批量价", key: "bulkWall" },
        { label: "卡式机批量价", key: "bulkCassette" },
        { label: "单台常规保养", key: "servicing" },
        { label: "保养与合约", key: "maintenance" },
        { label: "商业批量服务方案", key: "commercialBulk" },
        { label: "企业保养", key: "corporateMaintenance" },
        { label: "保养合约套餐", key: "maintenanceContract" },
      ],
      bookCta: "预约批量保养",
      quoteCta: "索取批量报价",
      calculatorTitle: "批量保养估算",
      warranty: "价格动工前书面确认，工艺保修一个月。",
    },
  },
};
