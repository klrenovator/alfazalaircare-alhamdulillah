import type { RouteKey } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

/**
 * Segment pages: one page per kind of premises, written from what that site
 * actually runs and what constrains the visit. Distinct from the programme
 * pages, which sell the structure around a bulk order, and from the HP pages,
 * which own the capacity intent.
 *
 * No client names, no invented SLAs, no certifications. Figures appear only as
 * links into the pages that publish them, so a segment page can never drift
 * ahead of the master price list.
 */
export type SegmentKey =
  | "office"
  | "commercialBuilding"
  | "condominium"
  | "hotel"
  | "restaurant"
  | "shoppingMall"
  | "retailShop"
  | "factory"
  | "warehouse"
  | "school"
  | "clinic"
  | "propertyManagement"
  | "facilityManagement";

export interface SegmentCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  stockTitle: string;
  stockIntro: string;
  stock: { title: string; body: string }[];
  workTitle: string;
  workIntro: string;
  work: { title: string; body: string }[];
  scopeTitle: string;
  scopeIntro: string;
  scope: string[];
  excludedTitle: string;
  excluded: string[];
  priceTitle: string;
  priceBody: string;
  priceLinks: { label: string; body: string; key: RouteKey }[];
  rhythmTitle: string;
  rhythm: string[];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  relatedTitle: string;
  related: { label: string; key: RouteKey }[];
  quoteTitle: string;
  quoteBody: string;
  bookCta: string;
  quoteCta: string;
  warranty: string;
}

export const segments: Record<SegmentKey, { route: RouteKey }> = {
  office: { route: "officeServicing" },
  commercialBuilding: { route: "commercialBuildingServicing" },
  condominium: { route: "condominiumMaintenance" },
  hotel: { route: "hotelMaintenance" },
  restaurant: { route: "restaurantServicing" },
  shoppingMall: { route: "shoppingMallMaintenance" },
  retailShop: { route: "retailShopServicing" },
  factory: { route: "factoryMaintenance" },
  warehouse: { route: "warehouseMaintenance" },
  school: { route: "schoolServicing" },
  clinic: { route: "clinicMaintenance" },
  propertyManagement: { route: "propertyManagementServices" },
  facilityManagement: { route: "facilityManagementServices" },
};

export const segmentKeys: SegmentKey[] = [
  "office",
  "commercialBuilding",
  "condominium",
  "hotel",
  "restaurant",
  "shoppingMall",
  "retailShop",
  "factory",
  "warehouse",
  "school",
  "clinic",
  "propertyManagement",
  "facilityManagement",
];

export const segmentCopy: Record<SegmentKey, Record<Locale, SegmentCopy>> = {
  office: {
    en: {
      title: "Office Aircond Servicing, KL & Selangor",
      description:
        "Office air-cond servicing planned around working hours: staggered bays, cassette and wall units on one schedule, a per-unit record and one invoice.",
      eyebrow: "Segment · offices",
      h1: "Office air-cond servicing, planned around the working day",
      lead: "An office does not need its air-conditioning cleaned faster than anyone else. It needs it done without emptying the floor, without a queue of separate invoices, and with a record of which unit was which when something fails in month eight.",
      intro: [
        "Most offices in the Klang Valley run a mix: ceiling cassettes over the open floor and meeting rooms, wall units in the server room, the back office and the suites. Two systems, two price bands, and a schedule that has to fit between the morning stand-up and the six o'clock exodus.",
        "This page is about that schedule and those records. The prices themselves are the same approved figures as everywhere else on the site — there is no office surcharge, and nothing here is added to the rate because the job is commercial.",
      ],
      stockTitle: "What an office usually runs",
      stockIntro:
        "Three things decide how an office visit is priced and how long it takes. None of them is the size of the floor plate.",
      stock: [
        {
          title: "Cassettes over the open floor",
          body: "Open floors are cassette country: one panel serves a cluster of desks, the ceiling void hides the pipework and the drain pump. Cassette servicing is priced per unit by capacity, from RM 160 at 1.0–1.5 HP to RM 340 at 5.0–6.0 HP, and the visit runs longer than a wall unit because the panel comes down and the pump is proved.",
        },
        {
          title: "Wall units in the rooms nobody plans for",
          body: "Server room, pantry, print room, a director's office, the store. These are wall splits, often older, often the units that fail first — and they are also the ones missing from the asset list when a new manager takes over.",
        },
        {
          title: "The rooms that get skipped",
          body: "Meeting rooms booked back-to-back, the interview room, the room used twice a week. Skipping them is how an office ends up with four clean units and one that smells when the door opens.",
        },
      ],
      workTitle: "How the work fits the working day",
      workIntro:
        "The cleaning is the easy part. These are the three things that decide whether the visit is an inconvenience or a non-event.",
      work: [
        {
          title: "Staggered bays, not a shutdown",
          body: "A floor is split into bays and the bays are taken one at a time, so the desks around each cassette move for an hour rather than a day. Where a full wash is booked, it starts before opening or runs after hours — the room is unusable while the coil is being flushed, and pretending otherwise is how a wash becomes a complaint.",
        },
        {
          title: "Access written down once",
          body: "Lift bookings, visitor passes, security clearance, parking for the van, who signs the job sheet at the end. All of it is settled before the first visit and reused for every visit after, which is what makes a six-month rhythm survivable.",
        },
        {
          title: "A record that outlasts the facilities person",
          body: 'Each unit is labelled by floor and position, and the report says what was found, not just what was cleaned. When a unit fails, the question "when was it last serviced and what did it look like?" has an answer that is not somebody\'s memory.',
        },
      ],
      scopeTitle: "What an office visit covers",
      scopeIntro:
        "The same checklist as any service on this site, done where the unit actually is — above a desk, behind a partition, in a room with a door that stays locked.",
      scope: [
        "Filters removed, washed and refitted; blower and casing wiped down.",
        "Indoor coil cleaned — dry on a normal service, chemically treated and flushed on a wash.",
        "Drain pan cleared and the drain line proved with water, so a slow leak is found in the ceiling void rather than on a desk.",
        "Cassette condensate pump tested and the float switch checked.",
        "Outdoor condenser coil cleaned where access allows, with the unit switched off at the isolator first.",
        "Gas pressure and running current checked, with readings written into the report.",
      ],
      excludedTitle: "What this page does not cover",
      excluded: [
        "Kitchen exhaust hoods and ductwork — a different trade, and not something we clean.",
        "Ducted, VRV and central chilled-water systems — not work we take, so there is no rate and no survey; we say no on the phone.",
        "Electrical rewiring, DB upgrades and ceiling structural work — reported when found, not carried out by us.",
      ],
      priceTitle: "Where the figures come from",
      priceBody:
        "There is one price list and every page on this site reads from it. An office pays the same per unit as a house; what changes with an office is the volume, the access and how the work is scheduled — and volume is the only one of the three that moves the price.",
      priceLinks: [
        {
          label: "Wall-mounted capacity prices",
          body: "Normal servicing RM 120–170 and chemical wash RM 160–250 by capacity, for the wall units in back rooms and server rooms.",
          key: "wallMountServicing",
        },
        {
          label: "Ceiling cassette capacity prices",
          body: "Normal servicing RM 160–340 and chemical wash RM 190–370 by capacity, for the cassettes on the open floor.",
          key: "cassetteServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "The published 20–49 and 50–99 rates, per unit, once an office passes twenty units in one site.",
          key: "bulkServicing",
        },
        {
          label: "Annual maintenance packages",
          body: "Seven fixed packages from RM 399 to RM 3,999 a year, if the office would rather have one figure than forty invoices.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "How often an office needs it",
      rhythm: [
        "A serviced office on normal hours: a normal service every four to six months, with filters washed in between by whoever is on site. A floor that runs ten hours a day with the doors opening constantly: a chemical wash every six months rather than once a year.",
        "Two dates matter more than the rest: before the audit or the landlord's inspection, and before the year-end when nobody can get a contractor onto the floor. Book those first and let the rest of the rota follow.",
      ],
      faqTitle: "Office air-cond questions",
      faqs: [
        {
          question: "Can you service outside office hours?",
          answer:
            "Yes. Evening and Saturday slots are normal for offices, and for a floor that cannot lose a bay during the day they are the only sensible option. Tell us the access rules when booking — lift and security arrangements are easier to fix in advance.",
        },
        {
          question: "Do you charge more for commercial premises?",
          answer:
            "No. The price is per unit by system and capacity, the same as a house. Volume changes the rate once a site passes twenty units, because that is when the published bulk ladder applies.",
        },
        {
          question: "Can you work around our staff without moving them?",
          answer:
            "For a normal service, usually yes: the panel comes off, the work happens above head height and the tiles go back. A chemical wash needs the area clear while the coil is flushed, so those are scheduled before opening or after hours.",
        },
        {
          question: "Do you provide documentation for the landlord?",
          answer:
            "Yes — a per-unit report with readings and findings, and a single invoice for the visit. If the tenancy requires evidence of a maintenance regime, that report is the evidence.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Wall-mounted servicing", key: "wallMountServicing" },
        {
          label: "Corporate air-cond maintenance",
          key: "corporateMaintenance",
        },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the floor plan and the unit count",
      quoteBody:
        "Tell us how many units, what type they are and when the floor can spare them. You get the bands confirmed, the price in writing and a schedule that survives contact with a working week.",
      bookCta: "Book an office servicing visit",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Servis Aircond Pejabat di KL dan Selangor",
      description:
        "Servis aircond pejabat yang dirancang mengikut waktu kerja: bay bergilir, cassette dan unit dinding dalam satu jadual, rekod seunit dan satu invois.",
      eyebrow: "Segmen · pejabat",
      h1: "Servis aircond pejabat, dirancang mengikut hari bekerja",
      lead: "Pejabat tidak perlukan aircond dibersihkan lebih cepat daripada premis lain. Ia perlukan kerja itu dilakukan tanpa mengosongkan lantai, tanpa timbunan invois berasingan, dan dengan rekod unit mana yang mana apabila sesuatu rosak pada bulan kelapan.",
      intro: [
        "Kebanyakan pejabat di Lembah Klang menjalankan campuran: cassette siling di ruang terbuka dan bilik mesyuarat, unit dinding di bilik pelayan, pejabat belakang dan suite. Dua sistem, dua kelas harga, dan jadual yang mesti muat antara taklimat pagi dan waktu orang balik pukul enam.",
        "Halaman ini tentang jadual dan rekod itu. Harganya sendiri ialah angka yang sama seperti di seluruh laman ini — tiada caj tambahan untuk pejabat, dan tiada apa ditambah pada kadar semata-mata kerana kerjanya komersial.",
      ],
      stockTitle: "Apa yang biasanya ada di pejabat",
      stockIntro:
        "Tiga perkara menentukan harga dan tempoh lawatan pejabat. Tiada satu pun daripadanya ialah keluasan lantai.",
      stock: [
        {
          title: "Cassette di ruang terbuka",
          body: "Lantai terbuka ialah wilayah cassette: satu panel melayani sekumpulan meja, ruang siling menyembunyikan paip dan pam saliran. Servis cassette dikenakan seunit mengikut kapasiti, dari RM 160 pada 1.0–1.5 HP hingga RM 340 pada 5.0–6.0 HP, dan lawatannya lebih lama daripada unit dinding kerana panel dibuka dan pam dibuktikan.",
        },
        {
          title: "Unit dinding di bilik yang tiada dalam perancangan",
          body: "Bilik pelayan, pantri, bilik cetak, pejabat pengarah, stor. Ini unit dinding, selalunya lebih tua, selalunya yang rosak dahulu — dan juga yang tercicir daripada senarai aset apabila pengurus baharu mengambil alih.",
        },
        {
          title: "Bilik yang selalu dilangkau",
          body: "Bilik mesyuarat yang ditempah tanpa henti, bilik temuduga, bilik yang digunakan dua kali seminggu. Melangkaunya ialah cara pejabat berakhir dengan empat unit bersih dan satu yang berbau apabila pintunya dibuka.",
        },
      ],
      workTitle: "Bagaimana kerja itu dimuatkan dalam hari bekerja",
      workIntro:
        "Kerja mencuci ialah bahagian mudah. Tiga perkara ini yang menentukan sama ada lawatan itu satu gangguan atau satu urusan biasa.",
      work: [
        {
          title: "Bay bergilir, bukan penutupan",
          body: "Satu lantai dibahagikan kepada beberapa bay dan diambil satu demi satu, jadi meja di sekeliling setiap cassette berpindah selama sejam, bukan sehari. Jika cucian penuh ditempah, ia bermula sebelum waktu buka atau berjalan selepas waktu kerja — bilik tidak boleh digunakan semasa gegelung dibilas, dan berpura-pura sebaliknya ialah cara cucian menjadi aduan.",
        },
        {
          title: "Akses ditulis sekali sahaja",
          body: "Tempahan lif, pas pelawat, kebenaran keselamatan, tempat letak kereta untuk van, siapa yang menandatangani helaian kerja di akhir. Semuanya diselesaikan sebelum lawatan pertama dan digunakan semula untuk setiap lawatan berikutnya — itulah yang menjadikan rentak enam bulan mampu bertahan.",
        },
        {
          title: "Rekod yang kekal melebihi orang fasiliti",
          body: 'Setiap unit dilabel mengikut tingkat dan kedudukan, dan laporan menyatakan apa yang ditemui, bukan sekadar apa yang dicuci. Apabila satu unit rosak, soalan "bila kali terakhir ia diservis dan bagaimana rupanya?" ada jawapan yang bukan ingatan seseorang.',
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan pejabat",
      scopeIntro:
        "Senarai semak yang sama seperti servis lain di laman ini, dilakukan di tempat unit itu sebenarnya berada — di atas meja, di belakang sekatan, di dalam bilik yang pintunya sentiasa berkunci.",
      scope: [
        "Penapis ditanggalkan, dibasuh dan dipasang semula; blower dan selongsong dilap.",
        "Gegelung dalam dibersihkan — kering pada servis biasa, dirawat kimia dan dibilas pada cucian.",
        "Dulang takungan dibersihkan dan saluran air dibuktikan dengan air, supaya kebocoran perlahan ditemui di ruang siling dan bukan di atas meja.",
        "Pam kondensat cassette diuji dan suis apungan diperiksa.",
        "Gegelung kondenser luar dibersihkan jika akses mengizinkan, dengan unit dimatikan pada isolator terlebih dahulu.",
        "Tekanan gas dan arus berjalan diperiksa, dengan bacaan dicatat dalam laporan.",
      ],
      excludedTitle: "Apa yang tidak diliputi halaman ini",
      excluded: [
        "Hood dan saluran ekzos dapur — kerja tukang lain, dan bukan sesuatu yang kami cuci.",
        "Sistem ducted, VRV dan air sejuk berpusat — bukan kerja yang kami ambil, jadi tiada kadar dan tiada tinjauan; kami berkata tidak di telefon.",
        "Pendawaian elektrik, naik taraf DB dan kerja struktur siling — dilaporkan apabila ditemui, tidak dilakukan oleh kami.",
      ],
      priceTitle: "Dari mana angka ini datang",
      priceBody:
        "Hanya ada satu senarai harga dan setiap halaman di laman ini membacanya. Pejabat membayar kadar yang sama seunit seperti rumah; yang berubah dengan pejabat ialah jumlah unit, akses dan cara kerja dijadualkan — dan hanya jumlah unit yang mengubah harga.",
      priceLinks: [
        {
          label: "Harga kapasiti unit dinding",
          body: "Servis biasa RM 120–170 dan cuci kimia RM 160–250 mengikut kapasiti, untuk unit dinding di bilik belakang dan bilik pelayan.",
          key: "wallMountServicing",
        },
        {
          label: "Harga kapasiti cassette siling",
          body: "Servis biasa RM 160–340 dan cuci kimia RM 190–370 mengikut kapasiti, untuk cassette di ruang terbuka.",
          key: "cassetteServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Kadar 20–49 dan 50–99 yang diterbitkan, seunit, sebaik sesebuah pejabat melepasi dua puluh unit di satu tapak.",
          key: "bulkServicing",
        },
        {
          label: "Pakej penyelenggaraan tahunan",
          body: "Tujuh pakej tetap dari RM 399 hingga RM 3,999 setahun, jika pejabat lebih suka satu angka daripada empat puluh invois.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "Berapa kerap pejabat memerlukannya",
      rhythm: [
        "Pejabat yang beroperasi waktu biasa: servis biasa setiap empat hingga enam bulan, dengan penapis dibasuh di antaranya oleh orang di tapak. Lantai yang berjalan sepuluh jam sehari dengan pintu sentiasa dibuka: cuci kimia setiap enam bulan, bukan setahun sekali.",
        "Dua tarikh lebih penting daripada yang lain: sebelum audit atau pemeriksaan tuan tanah, dan sebelum hujung tahun apabila tiada siapa dapat membawa kontraktor masuk ke lantai. Tempah kedua-duanya dahulu dan biarkan rentak selebihnya mengikut.",
      ],
      faqTitle: "Soalan aircond pejabat",
      faqs: [
        {
          question: "Boleh servis di luar waktu pejabat?",
          answer:
            "Boleh. Slot petang dan Sabtu biasa bagi pejabat, dan bagi lantai yang tidak boleh kehilangan bay pada waktu siang, itulah satu-satunya pilihan yang masuk akal. Beritahu peraturan akses semasa tempahan — urusan lif dan keselamatan lebih mudah diselesaikan lebih awal.",
        },
        {
          question: "Adakah caj lebih tinggi untuk premis komersial?",
          answer:
            "Tidak. Harga ialah seunit mengikut sistem dan kapasiti, sama seperti rumah. Jumlah unit mengubah kadar apabila tapak melepasi dua puluh unit, kerana di situlah tangga kadar pukal yang diterbitkan terpakai.",
        },
        {
          question: "Boleh kerja tanpa mengalihkan kakitangan?",
          answer:
            "Untuk servis biasa, biasanya boleh: panel dibuka, kerja dijalankan di atas paras kepala dan jubin dipasang kembali. Cuci kimia memerlukan kawasan itu lapang semasa gegelung dibilas, jadi ia dijadualkan sebelum waktu buka atau selepas waktu kerja.",
        },
        {
          question: "Adakah dokumentasi disediakan untuk tuan tanah?",
          answer:
            "Ada — laporan seunit dengan bacaan dan penemuan, serta satu invois untuk lawatan itu. Jika perjanjian sewa memerlukan bukti rejim penyelenggaraan, laporan itulah buktinya.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Servis unit dinding", key: "wallMountServicing" },
        {
          label: "Penyelenggaraan aircond korporat",
          key: "corporateMaintenance",
        },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar pelan lantai dan bilangan unit",
      quoteBody:
        "Beritahu bilangan unit, jenisnya dan bila lantai boleh melepaskannya. Anda akan menerima pengesahan kelas, harga bertulis dan jadual yang bertahan sepanjang minggu bekerja.",
      bookCta: "Tempah lawatan servis pejabat",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "吉隆坡与雪兰莪办公室空调保养",
      description:
        "按办公时间安排的办公室空调保养：分区轮做、卡式机与壁挂机写在同一张表上、逐台记录，最后是一张发票，不停工。",
      eyebrow: "场景 · 办公室",
      h1: "按工作日节奏安排的办公室空调保养",
      lead: "办公室并不需要空调洗得比别人快。它需要的是：不把整层清空、不摊开一叠各开各的发票，并且在第八个月某台机器坏掉时，能查到当时是哪一台。",
      intro: [
        "巴生谷大多数办公室都跑着混合机队：开放区与会议室的卡式机，机房、后场办公区和套间的壁挂机。两套系统、两个价格档，还得把排期塞在早会与六点下班之间。",
        "这一页讲的就是排期和记录。价格本身与其他页面完全一样 —— 办公室没有加价，也不会因为「商用」两个字在单价上加钱。",
      ],
      stockTitle: "办公室通常装的是什么",
      stockIntro:
        "决定一次上门多少钱、要多久的，是三件事；没有一件是楼层面积。",
      stock: [
        {
          title: "开放区的卡式机",
          body: "开放办公区是卡式机的地盘：一块面板照顾一组工位，吊顶里藏着管道和排水泵。卡式机按匹数逐台计价，1.0–1.5 匹 RM 160 起，5.0–6.0 匹 RM 340，上门时间比壁挂机长，因为要拆面板、要验证水泵。",
        },
        {
          title: "没人规划过的房间里的壁挂机",
          body: "机房、茶水间、打印室、总监办公室、储藏室。这些多是壁挂机，往往更旧，也往往最先坏 —— 而新主管接手时，它们同样是最容易从资产清单上消失的那几台。",
        },
        {
          title: "总被跳过的房间",
          body: "连场预订的会议室、面试室、一周只用两次的房间。跳过一次，办公室就会变成四台干净、一台开门就有味道。",
        },
      ],
      workTitle: "工作怎么塞进工作日",
      workIntro:
        "清洗本身是最容易的部分。真正决定这次上门是「打扰」还是「没感觉」的，是下面三件事。",
      work: [
        {
          title: "分区轮做，而不是停业",
          body: "把一层分成几个区，一个区一个区地做，每台卡式机周边的工位只让出一小时，而不是一整天。如果约的是完整化学清洗，就排在开门前或下班后 —— 冲蒸发器时房间确实不能用，假装不是这样，清洗就会变成投诉。",
        },
        {
          title: "进出规则只谈一次",
          body: "电梯预约、访客证、保安放行、货车停车位、最后谁在工单上签字。全部在第一次上门前定好，之后每次沿用 —— 这才是半年一次的节奏能长期跑下去的原因。",
        },
        {
          title: "比行政人员待得更久的记录",
          body: "每台机器按楼层和位置编号，报告写「发现了什么」，而不只是「洗了什么」。机器坏掉时，「上次保养是什么时候、当时什么情况」有一个不是靠记忆的答案。",
        },
      ],
      scopeTitle: "办公室一次上门包含什么",
      scopeIntro:
        "与全站其他保养同一份清单，只是在机器真正所在的位置做 —— 工位上方、隔断后面、一间常年上锁的房间里。",
      scope: [
        "拆洗滤网并装回；擦净风轮与外壳。",
        "清洗室内蒸发器 —— 常规保养为干洗，化学清洗为药剂处理后冲净。",
        "清理接水盘并用通水验证排水，让慢漏在吊顶里被发现，而不是在桌上。",
        "测试卡式机冷凝水泵，检查浮子开关。",
        "在可及处清洗室外冷凝器，作业前先在隔离开关断电。",
        "检查冷媒压力与运行电流，读数写入报告。",
      ],
      excludedTitle: "这一页不包含什么",
      excluded: [
        "厨房抽油烟罩与风管 —— 属于另一个工种，我们不做。",
        "风管机、VRV 与中央冷冻水系统 —— 不是我们接的工程，所以既没有单价，也不做勘查；电话里就直接说不做。",
        "电气重新布线、配电箱升级、吊顶结构工程 —— 发现后记录报告，不由我们施工。",
      ],
      priceTitle: "这些数字出自哪里",
      priceBody:
        "全站只有一份价目表，每一页都从它读。办公室每台的价钱和住家一样；办公室改变的是台数、进出方式和排期 —— 三者之中只有台数会影响价格。",
      priceLinks: [
        {
          label: "壁挂机匹数价格",
          body: "后场与机房壁挂机：常规保养按匹数 RM 120–170，化学清洗 RM 160–250。",
          key: "wallMountServicing",
        },
        {
          label: "天花卡式机匹数价格",
          body: "开放区卡式机：常规保养按匹数 RM 160–340，化学清洗 RM 190–370。",
          key: "cassetteServicing",
        },
        {
          label: "20 台起的批量价",
          body: "同一场地超过二十台后，按已公布的 20–49、50–99 每台单价计。",
          key: "bulkServicing",
        },
        {
          label: "年度保养套餐",
          body: "七个固定套餐，每年 RM 399 至 RM 3,999，适合不想收四十张发票的办公室。",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "办公室多久需要一次",
      rhythm: [
        "正常工时的办公室：每四到六个月一次常规保养，中间由现场人员自己洗滤网。每天十小时、门一直开的楼层：每六个月做一次化学清洗，而不是一年一次。",
        "有两个时间点比别的都重要：审计或业主检查之前，以及年底没人能把承包商带进楼层之前。先把这两个约下来，其余排期跟着走。",
      ],
      faqTitle: "办公室空调常见问题",
      faqs: [
        {
          question: "可以下班后上门吗？",
          answer:
            "可以。傍晚和周六时段对办公室很常见；对于白天不能少一个区的楼层，那几乎是唯一合理的选择。预约时把进出规定告诉我们 —— 电梯和保安安排提前谈容易得多。",
        },
        {
          question: "商业场所会加价吗？",
          answer:
            "不会。按系统与匹数逐台计价，和住家一样。单一场地超过二十台之后才有批量价，因为那时才适用已公布的批量阶梯。",
        },
        {
          question: "能在不挪走员工的情况下施工吗？",
          answer:
            "常规保养通常可以：拆面板、在头顶以上作业、板再装回。化学清洗需要冲蒸发器时清场，所以排在开门前或下班后。",
        },
        {
          question: "能提供给业主看的文件吗？",
          answer:
            "可以 —— 带读数与发现的逐台报告，加一张本次上门的发票。如果租约要求证明有保养制度，那份报告就是证明。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "壁挂机保养", key: "wallMountServicing" },
        { label: "企业空调维护", key: "corporateMaintenance" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把平面图和台数发给我们",
      quoteBody:
        "告诉我们台数、机型，以及楼层什么时候能腾出来。我们会确认匹数档、给出书面价格，以及一份真的能在工作周里跑下去的排期。",
      bookCta: "预约办公室保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  commercialBuilding: {
    en: {
      title: "Commercial Building Aircond Servicing",
      description:
        "Multi-floor air-cond servicing for building owners and managers: riser and lift access, common areas against tenanted floors, an asset register and one report.",
      eyebrow: "Segment · commercial buildings",
      h1: "Commercial building air-cond servicing, floor by floor",
      lead: "A building is not one air-cond job repeated forty times. It is a common area that has to stay comfortable, floors that belong to somebody else, and a riser that decides whether a unit can be reached at all.",
      intro: [
        "Buildings of six floors and up stop being a single site and become a schedule: loading bay, lift, service riser, floor by floor, tenant by tenant. The units are ordinary wall splits and ceiling cassettes, serviced to the same approved prices — what a building adds is coordination.",
        "This page is for owners, building managers and the contractors working for them. It covers how a multi-floor job is planned and what the report looks like afterwards. It does not quote a building-wide figure without a survey, because the unit count alone never tells the story.",
      ],
      stockTitle: "What a commercial building usually runs",
      stockIntro:
        "Three patterns repeat in almost every building we look at, whatever the age or the address.",
      stock: [
        {
          title: "Cassettes in lobbies and corridors",
          body: "Common areas run ceiling cassettes, often the largest ones in the building: 3.0–3.5 HP over a lift lobby, 4.0–4.5 and 5.0–6.0 HP over a reception hall. Those are the units that are seen by everybody and serviced by nobody until a tenant complains about the smell near the lifts.",
        },
        {
          title: "Wall splits in tenanted floors",
          body: "Individual offices inside a tenanted floor are usually wall splits, fitted by the tenant's own contractor and inherited by the building. There is rarely a list of them, and they vary in age from new to older than the tenancy itself.",
        },
        {
          title: "Units in places that need a plan",
          body: "Above a staircase, inside a riser, over a loading bay, behind a service door with no ladder access. These are priced normally but reached differently, and a survey exists to find them before the crew does.",
        },
      ],
      workTitle: "How a multi-floor job is planned",
      workIntro:
        "The difference between a building that gets serviced and one that keeps postponing is rarely the price. It is these three.",
      work: [
        {
          title: "Access obtained once, for the whole job",
          body: "Lift booking, loading bay slot, building pass, working-at-height arrangements, and the name of the person who signs off each floor. A building that hands all of that over on day one gets four floors done in the time another spends on the first.",
        },
        {
          title: "Common areas and tenanted floors kept separate",
          body: "Common areas are the building's own responsibility and can be scheduled in working hours. Tenanted floors need the tenant's consent and usually out-of-hours work. Keeping the two apart on paper means a tenant who postpones does not stall the lobby.",
        },
        {
          title: "An asset register that matches the riser",
          body: "Every unit labelled by floor, bay and system, so the report, the invoice and next year's rota all refer to the same thing. Without it, a building has forty air-cond units and no way to prove any of them was serviced.",
        },
      ],
      scopeTitle: "What a building visit covers",
      scopeIntro:
        "The same checklist as any service on this site, repeated per unit, with the readings recorded against the unit's label rather than the floor's description.",
      scope: [
        "Filters removed, washed and refitted; blower, casing and panel wiped down.",
        "Indoor coil cleaned — dry on a normal service, chemically treated and flushed on a wash.",
        "Drain pan cleared and the drain line proved, including the shared runs that serve several units.",
        "Cassette condensate pumps tested and float switches checked.",
        "Outdoor condensers cleaned where they sit — on a ledge, in a plant room, behind a louvre.",
        "Gas pressure and running current recorded per unit, and repeated faults flagged rather than re-cleaned silently.",
      ],
      excludedTitle: "Outside this page",
      excluded: [
        "Chilled-water systems, cooling towers, VRV and ducted plant — not work we take, so there is no published rate to quote from.",
        "Lift, fire and electrical services — reported when we see something, never touched by us.",
        "Structural work, ceiling replacement and re-grouting around a leak that turns out to be building fabric.",
      ],
      priceTitle: "Where a building's figures come from",
      priceBody:
        "Every unit is priced by system and capacity, from the same list as a house. A building's invoice is those unit prices, with the published bulk ladder applied once the site passes twenty units — and with the access and scheduling built into the plan rather than the rate.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Common-area cassettes, from RM 160 for 1.0–1.5 HP to RM 340 for 5.0–6.0 HP on a normal service.",
          key: "cassetteServicing",
        },
        {
          label: "Wall-mounted capacity prices",
          body: "Tenanted-floor wall splits, from RM 120 to RM 170 on a normal service, by capacity band.",
          key: "wallMountServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "The published 20–49 and 50–99 rates per unit, which is where most buildings start.",
          key: "bulkServicing",
        },
        {
          label: "Corporate maintenance accounts",
          body: "Multi-site and multi-floor accounts with a named contact and one monthly invoice.",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "How often a building needs it",
      rhythm: [
        "Common areas carry the load: a lift lobby or reception running twelve hours a day wants a service every four months and a wash every six. Tenanted floors follow the tenancy — often once a year, often booked by whoever is renewing.",
        "The useful habit is a calendar rather than a repair list: floors assigned to months, common areas fixed, and the odd unit that fails between visits treated as an exception instead of the way the year is run.",
      ],
      faqTitle: "Commercial building questions",
      faqs: [
        {
          question: "Can you work a whole building in one night?",
          answer:
            "Only if the unit count is small. A normal night covers a floor of ten to fifteen units with two technicians; a forty-unit building is planned across several nights or floors, and the schedule is agreed before the first one.",
        },
        {
          question: "How do you handle tenant consent?",
          answer:
            "The building passes us the access rules and the tenant contact, and we work to those. Where a tenant wants their own time slot, that floor moves; the common areas and the other floors carry on.",
        },
        {
          question: "Do you service units we do not know the capacity of?",
          answer:
            "Yes. The capacity is read from the unit's nameplate on the first visit and recorded in the register. That is one of the reasons the first sweep takes longer than the second.",
        },
        {
          question: "What does the report contain?",
          answer:
            "One line per unit: label, system, capacity band, work done, gas pressure and current readings, and anything found that needs attention. It is written to be filed, not read once.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        {
          label: "Corporate air-cond maintenance",
          key: "corporateMaintenance",
        },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Bulk air-cond servicing", key: "bulkServicing" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Survey first, then a building figure",
      quoteBody:
        "Send the floor count, the unit count if you have it, and how access works. We survey, label the units and quote floor by floor — or per unit, if that is what the budget needs.",
      bookCta: "Book a building survey",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Servis Aircond Bangunan Komersial",
      description:
        "Servis aircond berbilang tingkat untuk pemilik dan pengurus bangunan: akses riser dan lif, kawasan bersama berbanding tingkat penyewa, daftar aset dan satu laporan.",
      eyebrow: "Segmen · bangunan komersial",
      h1: "Servis aircond bangunan komersial, tingkat demi tingkat",
      lead: "Bangunan bukan satu kerja aircond yang diulang empat puluh kali. Ia kawasan bersama yang mesti kekal selesa, tingkat yang dimiliki orang lain, dan riser yang menentukan sama ada sesuatu unit boleh dicapai langsung.",
      intro: [
        "Bangunan enam tingkat ke atas bukan lagi satu tapak, tetapi satu jadual: tempat punggah, lif, riser servis, tingkat demi tingkat, penyewa demi penyewa. Unitnya ialah unit dinding dan cassette siling biasa, diservis pada harga yang sama — yang ditambah oleh bangunan ialah penyelarasan.",
        "Halaman ini untuk pemilik, pengurus bangunan dan kontraktor yang bekerja untuk mereka. Ia merangkumi cara kerja berbilang tingkat dirancang dan rupa laporan selepasnya. Ia tidak menyebut harga seluruh bangunan tanpa tinjauan, kerana bilangan unit sahaja tidak pernah menceritakan semuanya.",
      ],
      stockTitle: "Apa yang biasanya ada di bangunan komersial",
      stockIntro:
        "Tiga corak berulang di hampir setiap bangunan yang kami lihat, apa pun usianya atau alamatnya.",
      stock: [
        {
          title: "Cassette di lobi dan koridor",
          body: "Kawasan bersama menggunakan cassette siling, selalunya yang terbesar dalam bangunan: 3.0–3.5 HP di lobi lif, 4.0–4.5 dan 5.0–6.0 HP di dewan penerimaan. Itulah unit yang dilihat semua orang dan tidak diservis sesiapa sehingga penyewa mengadu tentang bau berhampiran lif.",
        },
        {
          title: "Unit dinding di tingkat penyewa",
          body: "Pejabat individu dalam tingkat penyewa biasanya unit dinding, dipasang oleh kontraktor penyewa sendiri dan diwarisi oleh bangunan. Jarang ada senarainya, dan usianya berbeza dari baharu hingga lebih tua daripada perjanjian sewa itu sendiri.",
        },
        {
          title: "Unit di tempat yang perlukan perancangan",
          body: "Di atas tangga, di dalam riser, di atas tempat punggah, di belakang pintu servis tanpa akses tangga. Harganya biasa tetapi caranya berbeza, dan tinjauan wujud untuk menemuinya sebelum kru menemuinya.",
        },
      ],
      workTitle: "Bagaimana kerja berbilang tingkat dirancang",
      workIntro:
        "Perbezaan antara bangunan yang benar-benar diservis dan yang terus menangguhkan jarang sekali harganya. Ia tiga perkara ini.",
      work: [
        {
          title: "Akses diperoleh sekali, untuk seluruh kerja",
          body: "Tempahan lif, slot tempat punggah, pas bangunan, urusan bekerja pada ketinggian, dan nama orang yang menandatangani setiap tingkat. Bangunan yang menyerahkan semuanya pada hari pertama menyiapkan empat tingkat dalam masa yang dihabiskan bangunan lain untuk tingkat pertama.",
        },
        {
          title: "Kawasan bersama dan tingkat penyewa diasingkan",
          body: "Kawasan bersama tanggungjawab bangunan sendiri dan boleh dijadualkan dalam waktu kerja. Tingkat penyewa memerlukan persetujuan penyewa dan biasanya kerja di luar waktu. Mengasingkan kedua-duanya di atas kertas bermakna penyewa yang menangguhkan tidak menyekat lobi.",
        },
        {
          title: "Daftar aset yang sepadan dengan riser",
          body: "Setiap unit dilabel mengikut tingkat, bay dan sistem, supaya laporan, invois dan rota tahun depan merujuk perkara yang sama. Tanpanya, bangunan mempunyai empat puluh unit aircond dan tiada cara membuktikan satu pun daripadanya pernah diservis.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan bangunan",
      scopeIntro:
        "Senarai semak yang sama seperti servis lain di laman ini, diulang bagi setiap unit, dengan bacaan dicatat pada label unit dan bukan pada keterangan tingkat.",
      scope: [
        "Penapis ditanggalkan, dibasuh dan dipasang semula; blower, selongsong dan panel dilap.",
        "Gegelung dalam dibersihkan — kering pada servis biasa, dirawat kimia dan dibilas pada cucian.",
        "Dulang takungan dibersihkan dan saluran air dibuktikan, termasuk laluan kongsi yang melayani beberapa unit.",
        "Pam kondensat cassette diuji dan suis apungan diperiksa.",
        "Kondenser luar dibersihkan di tempatnya — di birai, di bilik loji, di belakang louver.",
        "Tekanan gas dan arus berjalan dicatat seunit, dan kerosakan berulang ditandakan dan bukan dicuci semula secara senyap.",
      ],
      excludedTitle: "Di luar halaman ini",
      excluded: [
        "Sistem air sejuk, menara penyejuk, VRV dan loji ducted — bukan kerja yang kami ambil, jadi tiada kadar diterbitkan untuk disebut.",
        "Perkhidmatan lif, kebakaran dan elektrik — dilaporkan apabila kami nampak, tidak pernah disentuh oleh kami.",
        "Kerja struktur, penggantian siling dan penggilingan semula di sekeliling kebocoran yang ternyata masalah fabrik bangunan.",
      ],
      priceTitle: "Dari mana angka sesebuah bangunan datang",
      priceBody:
        "Setiap unit dinilai mengikut sistem dan kapasiti, daripada senarai yang sama seperti rumah. Invois bangunan ialah harga unit itu, dengan tangga kadar pukal yang diterbitkan dikenakan sebaik tapak melepasi dua puluh unit — dan dengan akses serta penjadualan dibina dalam pelan, bukan pada kadar.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette kawasan bersama, dari RM 160 untuk 1.0–1.5 HP hingga RM 340 untuk 5.0–6.0 HP pada servis biasa.",
          key: "cassetteServicing",
        },
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding tingkat penyewa, dari RM 120 hingga RM 170 pada servis biasa, mengikut kelas kapasiti.",
          key: "wallMountServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Kadar 20–49 dan 50–99 yang diterbitkan seunit, dan di situlah kebanyakan bangunan bermula.",
          key: "bulkServicing",
        },
        {
          label: "Akaun penyelenggaraan korporat",
          body: "Akaun berbilang tapak dan berbilang tingkat dengan pegawai hubungan dan satu invois bulanan.",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "Berapa kerap bangunan memerlukannya",
      rhythm: [
        "Kawasan bersama menanggung beban: lobi lif atau penerimaan yang berjalan dua belas jam sehari mahukan servis setiap empat bulan dan cucian setiap enam. Tingkat penyewa mengikut penyewaan — selalunya sekali setahun, selalunya ditempah oleh pihak yang memperbaharui.",
        "Tabiat yang berguna ialah kalendar, bukan senarai pembaikan: tingkat diagihkan kepada bulan, kawasan bersama tetap, dan unit ganjil yang rosak antara lawatan dianggap pengecualian, bukan cara setahun itu dijalankan.",
      ],
      faqTitle: "Soalan bangunan komersial",
      faqs: [
        {
          question: "Boleh siapkan seluruh bangunan dalam satu malam?",
          answer:
            "Hanya jika bilangan unit kecil. Satu malam biasa meliputi satu tingkat sepuluh hingga lima belas unit dengan dua juruteknik; bangunan empat puluh unit dirancang merentas beberapa malam atau tingkat, dan jadualnya dipersetujui sebelum yang pertama.",
        },
        {
          question: "Bagaimana persetujuan penyewa diurus?",
          answer:
            "Bangunan menyerahkan peraturan akses dan kenalan penyewa kepada kami, dan kami bekerja mengikutnya. Jika penyewa mahukan slot sendiri, tingkat itu bergerak; kawasan bersama dan tingkat lain diteruskan.",
        },
        {
          question: "Boleh servis unit yang kami tidak tahu kapasitinya?",
          answer:
            "Boleh. Kapasiti dibaca daripada papan nama unit pada lawatan pertama dan direkodkan dalam daftar. Itulah salah satu sebab sapuan pertama mengambil masa lebih lama daripada yang kedua.",
        },
        {
          question: "Apa kandungan laporan?",
          answer:
            "Satu baris bagi setiap unit: label, sistem, kelas kapasiti, kerja dilakukan, bacaan tekanan gas dan arus, serta apa-apa yang ditemui dan perlu tindakan. Ia ditulis untuk difailkan, bukan dibaca sekali.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        {
          label: "Penyelenggaraan aircond korporat",
          key: "corporateMaintenance",
        },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Servis aircond pukal", key: "bulkServicing" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Tinjauan dahulu, kemudian angka bangunan",
      quoteBody:
        "Hantar bilangan tingkat, bilangan unit jika ada, dan cara akses berjalan. Kami membuat tinjauan, melabel unit dan menyebut harga tingkat demi tingkat — atau seunit, jika itu yang diperlukan bajet.",
      bookCta: "Tempah tinjauan bangunan",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "商业大楼空调保养服务",
      description:
        "面向业主与楼管的多层空调保养：竖井与电梯进出、公共区与租户楼层分开安排、逐台资产台账，以及一份可提交的报告。",
      eyebrow: "场景 · 商业大楼",
      h1: "商业大楼空调保养，一层一层做",
      lead: "一栋楼不是把一次空调活儿重复四十遍。它是一个必须保持舒适的公共区、一些属于别人的楼层，以及一条决定机器能否够得着的竖井。",
      intro: [
        "六层以上的建筑不再是单一场地，而是一张排期表：卸货位、电梯、检修竖井、逐层、逐租户。机器仍是普通的壁挂机和天花卡式机，按同样的已核准价格保养 —— 大楼额外增加的，是协调。",
        "这一页写给业主、楼管以及为他们工作的承包商。讲多层作业怎么排、事后报告长什么样。它在没有勘查之前不会报一个「整栋价」，因为只看台数从来讲不清情况。",
      ],
      stockTitle: "商业大楼通常装的是什么",
      stockIntro: "不论楼龄与地址，我们看到的几乎每栋楼都重复这三种情况。",
      stock: [
        {
          title: "大堂与走廊的卡式机",
          body: "公共区用天花卡式机，往往是全楼最大的：电梯厅 3.0–3.5 匹，接待大厅 4.0–4.5、5.0–6.0 匹。这些机器人人看得见、却没人保养，直到有租户抱怨电梯口有味道。",
        },
        {
          title: "租户楼层的壁挂机",
          body: "租户楼层里的独立办公室多用壁挂机，由租户自己的承包商安装，最后留给大楼。极少有清单，新旧跨度从全新到比租约还老。",
        },
        {
          title: "需要事先规划的机器",
          body: "楼梯井上方、竖井里、卸货区上方、没有梯子通道的检修门后面。价格照常计，但到达方式不同 —— 勘查就是为了让班组不必现场才发现它们。",
        },
      ],
      workTitle: "多层作业怎么排",
      workIntro:
        "一栋楼能长期保养下去和一拖再拖的区别，很少在价格上。在这三件事上。",
      work: [
        {
          title: "一次谈妥全部进出",
          body: "电梯预约、卸货位时段、大楼通行证、高处作业安排，以及每层由谁签收。第一天就把这些交齐的大楼，做完四层的时间够另一栋楼做完第一层。",
        },
        {
          title: "公共区与租户楼层分开排",
          body: "公共区是大楼自己的责任，可以在工作时间做。租户楼层需要租户同意，通常得下班后。纸面上把两者分开，意味着某个租户延期不会拖住大堂。",
        },
        {
          title: "与竖井对得上的资产台账",
          body: "每台机器按楼层、区域与系统编号，让报告、发票和明年的排期都指向同一件事。没有它，一栋楼有四十台空调，却拿不出任何一台做过保养的证据。",
        },
      ],
      scopeTitle: "大楼一次上门包含什么",
      scopeIntro:
        "与全站其他保养同一份清单，逐台重复，读数记在机器编号上，而不是记在某层的描述上。",
      scope: [
        "拆洗滤网并装回；擦净风轮、外壳与面板。",
        "清洗室内蒸发器 —— 常规保养干洗，化学清洗处理并冲净。",
        "清理接水盘并验证排水，包括多台共用的排水路径。",
        "测试卡式机冷凝水泵，检查浮子开关。",
        "在机器原位清洗室外冷凝器 —— 窗台、机房、百叶后面。",
        "逐台记录冷媒压力与运行电流；反复出现的故障标注出来，而不是默默再洗一遍。",
      ],
      excludedTitle: "本页不涉及",
      excluded: [
        "冷冻水系统、冷却塔、VRV 与风管机组 —— 不是我们接的工程，所以没有可报的公布单价。",
        "电梯、消防与电气服务 —— 看到了会记录，但绝不由我们动手。",
        "结构工程、更换吊顶，以及查出来其实是建筑本体问题的漏水修补。",
      ],
      priceTitle: "一栋楼的数字从哪里来",
      priceBody:
        "每台按系统与匹数计价，用的和住家是同一份价目表。大楼的发票就是这些单价之和，场地超过二十台后适用已公布的批量阶梯 —— 进出与排期写进方案，而不是加进单价。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "公共区卡式机，常规保养 1.0–1.5 匹 RM 160 起，5.0–6.0 匹 RM 340。",
          key: "cassetteServicing",
        },
        {
          label: "壁挂机匹数价格",
          body: "租户楼层壁挂机，常规保养按匹数从 RM 120 到 RM 170。",
          key: "wallMountServicing",
        },
        {
          label: "20 台起的批量价",
          body: "已公布的 20–49、50–99 每台单价 —— 多数大楼正是从这里开始。",
          key: "bulkServicing",
        },
        {
          label: "企业维护账户",
          body: "多场地、多楼层账户，一位固定联系人，一张月度发票。",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "大楼多久需要一次",
      rhythm: [
        "公共区承担负荷：每天运行十二小时的电梯厅或接待厅，每四个月一次保养、每六个月一次清洗。租户楼层跟着租约走 —— 常常一年一次，常常由续约的一方去约。",
        "有用的习惯是一本日历，而不是一张维修清单：把楼层分配到月份、公共区固定下来，把两次上门之间坏掉的零星机器当作例外，而不是一年就这么过。",
      ],
      faqTitle: "商业大楼常见问题",
      faqs: [
        {
          question: "能一夜做完整栋楼吗？",
          answer:
            "只有台数很少才可以。正常一个夜班、两位师傅，能做完十到十五台的一层；四十台的大楼会分几个夜晚或几层来排，而且第一晚之前就把计划谈定。",
        },
        {
          question: "租户同意怎么处理？",
          answer:
            "大楼把进出规则和租户联系人交给我们，我们照此执行。某个租户要自己的时段，那一层就往后挪；公共区与其他楼层照常推进。",
        },
        {
          question: "不知道匹数的机器也能做吗？",
          answer:
            "可以。第一次上门从铭牌读出匹数并记入台账 —— 这也是第一轮总比第二轮慢的原因之一。",
        },
        {
          question: "报告里有什么？",
          answer:
            "每台一行：编号、系统、匹数档、所做工作、冷媒压力与电流读数，以及发现需处理的问题。写它是为了归档，不是为了看一遍。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "企业空调维护", key: "corporateMaintenance" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "空调批量服务", key: "bulkServicing" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "先勘查，再报整栋价",
      quoteBody:
        "把层数、台数和进出方式发给我们。我们勘查、编号，然后按层报价 —— 如果预算需要，也可以按台报价。",
      bookCta: "预约大楼勘查",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  condominium: {
    en: {
      title: "Condominium Aircond Maintenance",
      description:
        "Condominium and apartment air-cond maintenance for JMBs, MCs and unit owners: unit access, guardhouse rules, lift and parking, and per-unit or block invoicing.",
      eyebrow: "Segment · condominiums",
      h1: "Condominium air-cond maintenance, unit by unit",
      lead: "In a condominium the air-cond is inside somebody's home, behind a guardhouse, up a lift that has to be booked. The work is the same as a landed house; getting to it is not.",
      intro: [
        "A condominium job is a sequence of permissions: the guardhouse registers the van, the lift needs padding, the unit owner has to be home or leave a key, and the block's rules usually say when drilling and washing can happen. None of that changes the price — it changes the plan.",
        "This page is for JMBs and management corporations arranging maintenance for a block, and for owners who simply want their own unit done properly. Both get the same published rate per unit; what differs is who is invoiced and how the visits are batched.",
      ],
      stockTitle: "What a condominium usually runs",
      stockIntro:
        "Three things shape a block's maintenance, and the first one is the reason most JMBs end up with a schedule rather than a contractor on call.",
      stock: [
        {
          title: "Wall splits in almost every unit",
          body: "A typical apartment has one to three wall units, usually 1.0–1.5 HP in bedrooms and 2.0–2.5 HP in the living room. Servicing is RM 120 and RM 140 respectively; a chemical wash RM 160 and RM 210. Same figures as a terrace house, because it is the same machine.",
        },
        {
          title: "Cassettes in the common areas",
          body: "Corridor cassettes, a lift lobby unit, the management office, the gym and the function room. These belong to the JMB, run long hours, and are the units most often missed because nobody's apartment door is open to them.",
        },
        {
          title: "The units behind a locked door",
          body: "Tenanted units, units whose owners live overseas, units that only open at weekends. These decide whether a block booking is worth arranging at all — and whether the common areas get done while the rest waits.",
        },
      ],
      workTitle: "How access is arranged",
      workIntro:
        "Three practicalities decide whether a block booking runs smoothly. All of them are settled before the first visit, not on the day.",
      work: [
        {
          title: "Guardhouse, lift and parking, agreed once",
          body: "The van needs a registration list, the lift needs protection and a booking, and the crew needs somewhere legal to park. A JMB that settles those three once can run a maintenance week every year without repeating the conversation.",
        },
        {
          title: "A slot per unit, not a free-for-all",
          body: "Where owners are home, the visit is booked in a two-hour window. Where a key is left, the management office holds it and signs the job sheet. Both work; a crew arriving at a locked door with no arrangement does not.",
        },
        {
          title: "Common areas kept on their own list",
          body: "Corridor and lobby cassettes can be done in working hours, when the block is quiet and no owner needs to be present. Separating them from the apartment list means the common areas are never the thing that gets postponed.",
        },
      ],
      scopeTitle: "What a unit visit covers",
      scopeIntro:
        "The standard service checklist, done inside a home — which means sheets down, water contained and the unit put back before the crew leaves.",
      scope: [
        "Filters removed, washed and refitted; casing and blower wiped down.",
        "Indoor coil cleaned, dry on a normal service and chemically flushed on a wash.",
        "Drain pan cleared and the drain line proved with water — the common cause of a stained ceiling in the unit below.",
        "Outdoor condenser cleaned where it sits on the ledge or in the AC yard.",
        "Gas pressure and running current checked and recorded.",
        "Floor protected, water collected, and the panel or casing refitted clean.",
      ],
      excludedTitle: "Outside a standard visit",
      excluded: [
        "Drilling, bracket changes and relocation — approved separately, and often restricted by the block's by-laws.",
        "Ceiling or wall repairs after a leak that turns out to be building fabric rather than the drain line.",
        "Ducted and VRV systems in newer high-end blocks — outside what we take, and quoted by nobody here.",
      ],
      priceTitle: "Where a block's figures come from",
      priceBody:
        "Per unit, by system and capacity, exactly as for a house. A JMB booking twenty units across a block moves onto the published bulk ladder; an owner booking one unit pays the single-unit rate. There is no condominium surcharge in either case.",
      priceLinks: [
        {
          label: "Wall-mounted capacity prices",
          body: "Bedroom and living-room splits, RM 120–170 for a normal service and RM 160–250 for a chemical wash, by capacity.",
          key: "wallMountServicing",
        },
        {
          label: "Ceiling cassette capacity prices",
          body: "Common-area cassettes, RM 160–340 for a normal service depending on the band.",
          key: "cassetteServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "Where a JMB books across a block, the published 20–49 and 50–99 per-unit rates apply.",
          key: "bulkServicing",
        },
        {
          label: "Annual maintenance packages",
          body: "Fixed annual packages from RM 399, useful when a committee wants one figure for the year's budget.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "How often a condominium unit needs it",
      rhythm: [
        "A unit occupied all year: a normal service every four to six months, with a chemical wash once a year or when the unit starts smelling musty on startup. A unit used at weekends: once a year is usually honest, and twice is generous.",
        "The best time to book a block is before a long weekend or a festive period, when owners are more willing to be home, and before a change of tenancy, when the unit is empty anyway.",
      ],
      faqTitle: "Condominium questions",
      faqs: [
        {
          question: "Can you deal directly with individual owners?",
          answer:
            "Yes. An owner can book their own unit and pay for it, or the JMB can collect the bookings and be invoiced once. Both are the same price per unit.",
        },
        {
          question: "Do you need the unit owner present?",
          answer:
            "Not necessarily. If the management office holds the key and the owner has agreed, we sign the job sheet with the office. It is the arrangement that matters, not the presence.",
        },
        {
          question: "Is water a problem in an apartment?",
          answer:
            "It is the first thing we plan for. Sheets go down, the wash water is collected rather than drained onto the floor, and the drain line is proved with water before anything is put back.",
        },
        {
          question: "Can the JMB pay for common areas only?",
          answer:
            "Yes. Corridor, lobby, gym and office cassettes can be serviced on the building's own account while owners arrange their own units separately.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Wall-mounted servicing", key: "wallMountServicing" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Maintenance contracts", key: "maintenanceContract" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the unit list and the block's rules",
      quoteBody:
        "Tell us how many units, whether keys can be left with the management office, and what the block requires for access. You get a per-unit figure and a schedule the guardhouse can work with.",
      bookCta: "Book a condominium servicing day",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Penyelenggaraan Aircond Kondominium",
      description:
        "Penyelenggaraan aircond kondominium dan apartmen untuk JMB, MC dan pemilik unit: akses unit, peraturan pengawal, lif dan parkir, serta invois seunit atau blok.",
      eyebrow: "Segmen · kondominium",
      h1: "Penyelenggaraan aircond kondominium, unit demi unit",
      lead: "Di kondominium, aircond berada di dalam rumah orang, di sebalik pondok pengawal, di tingkat atas lif yang perlu ditempah. Kerjanya sama seperti rumah teres; cara sampai ke situ tidak.",
      intro: [
        "Kerja kondominium ialah urutan kebenaran: pengawal mendaftar van, lif perlu dialas, pemilik unit mesti ada di rumah atau meninggalkan kunci, dan peraturan blok biasanya menetapkan bila kerja menebuk dan mencuci boleh dibuat. Tiada satu pun daripada itu mengubah harga — ia mengubah pelan.",
        "Halaman ini untuk JMB dan perbadanan pengurusan yang mengatur penyelenggaraan untuk sesuatu blok, dan untuk pemilik yang hanya mahu unitnya dibuat dengan betul. Kedua-duanya mendapat kadar seunit yang sama; yang berbeza ialah siapa yang diinvois dan bagaimana lawatan dikumpulkan.",
      ],
      stockTitle: "Apa yang biasanya ada di kondominium",
      stockIntro:
        "Tiga perkara membentuk penyelenggaraan sesebuah blok, dan yang pertama itulah sebab kebanyakan JMB akhirnya memilih jadual, bukan kontraktor atas panggilan.",
      stock: [
        {
          title: "Unit dinding di hampir setiap unit",
          body: "Apartmen biasa mempunyai satu hingga tiga unit dinding, selalunya 1.0–1.5 HP di bilik tidur dan 2.0–2.5 HP di ruang tamu. Servis masing-masing RM 120 dan RM 140; cuci kimia RM 160 dan RM 210. Angka yang sama seperti rumah teres, kerana mesinnya sama.",
        },
        {
          title: "Cassette di kawasan bersama",
          body: "Cassette koridor, unit lobi lif, pejabat pengurusan, gim dan bilik fungsi. Ini milik JMB, berjalan berjam-jam, dan merupakan unit yang paling kerap terlepas kerana tiada pintu apartmen terbuka untuknya.",
        },
        {
          title: "Unit di sebalik pintu berkunci",
          body: "Unit disewa, unit yang pemiliknya tinggal di luar negara, unit yang hanya dibuka hujung minggu. Inilah yang menentukan sama ada tempahan blok berbaloi diatur — dan sama ada kawasan bersama disiapkan sementara yang lain menunggu.",
        },
      ],
      workTitle: "Bagaimana akses diatur",
      workIntro:
        "Tiga perkara praktikal menentukan sama ada tempahan blok berjalan lancar. Semuanya diselesaikan sebelum lawatan pertama, bukan pada hari itu.",
      work: [
        {
          title: "Pondok pengawal, lif dan parkir, dipersetujui sekali",
          body: "Van memerlukan senarai pendaftaran, lif memerlukan alas dan tempahan, dan kru memerlukan tempat letak yang sah. JMB yang menyelesaikan ketiga-tiganya sekali boleh menjalankan minggu penyelenggaraan setiap tahun tanpa mengulang perbualan yang sama.",
        },
        {
          title: "Satu slot bagi setiap unit, bukan bebas",
          body: "Jika pemilik ada di rumah, lawatan ditempah dalam tetingkap dua jam. Jika kunci ditinggalkan, pejabat pengurusan menyimpannya dan menandatangani helaian kerja. Kedua-duanya berkesan; kru yang tiba di pintu berkunci tanpa sebarang aturan tidak.",
        },
        {
          title: "Kawasan bersama dikekalkan dalam senarai sendiri",
          body: "Cassette koridor dan lobi boleh dibuat dalam waktu kerja, ketika blok tenang dan tiada pemilik perlu hadir. Mengasingkannya daripada senarai apartmen bermakna kawasan bersama tidak pernah menjadi perkara yang ditangguhkan.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan unit",
      scopeIntro:
        "Senarai semak servis biasa, dilakukan di dalam rumah — bermakna cadar dilapik, air ditakung dan unit dipasang semula sebelum kru beredar.",
      scope: [
        "Penapis ditanggalkan, dibasuh dan dipasang semula; selongsong dan blower dilap.",
        "Gegelung dalam dibersihkan, kering pada servis biasa dan dibilas kimia pada cucian.",
        "Dulang takungan dibersihkan dan saluran air dibuktikan dengan air — punca lazim siling berbekas di unit bawah.",
        "Kondenser luar dibersihkan di tempatnya di birai atau di ruang pendingin.",
        "Tekanan gas dan arus berjalan diperiksa dan dicatat.",
        "Lantai dilindungi, air ditakung, dan panel atau selongsong dipasang semula bersih.",
      ],
      excludedTitle: "Di luar lawatan standard",
      excluded: [
        "Menebuk, menukar braket dan memindahkan unit — diluluskan berasingan, dan sering dihadkan oleh undang-undang kecil blok.",
        "Pembaikan siling atau dinding selepas kebocoran yang ternyata fabrik bangunan dan bukan saluran air.",
        "Sistem ducted dan VRV di blok mewah baharu — di luar apa yang kami ambil, dan tiada sesiapa di sini menyebutnya.",
      ],
      priceTitle: "Dari mana angka sesebuah blok datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, sama seperti rumah. JMB yang menempah dua puluh unit dalam satu blok beralih ke tangga kadar pukal yang diterbitkan; pemilik yang menempah satu unit membayar kadar unit tunggal. Tiada caj tambahan kondominium dalam kedua-dua keadaan.",
      priceLinks: [
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding bilik tidur dan ruang tamu, RM 120–170 untuk servis biasa dan RM 160–250 untuk cuci kimia, mengikut kapasiti.",
          key: "wallMountServicing",
        },
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette kawasan bersama, RM 160–340 untuk servis biasa mengikut kelas.",
          key: "cassetteServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Apabila JMB menempah merentas satu blok, kadar seunit 20–49 dan 50–99 yang diterbitkan terpakai.",
          key: "bulkServicing",
        },
        {
          label: "Pakej penyelenggaraan tahunan",
          body: "Pakej tahunan tetap dari RM 399, berguna apabila jawatankuasa mahukan satu angka untuk bajet tahun itu.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "Berapa kerap unit kondominium memerlukannya",
      rhythm: [
        "Unit yang didiami sepanjang tahun: servis biasa setiap empat hingga enam bulan, dengan cuci kimia sekali setahun atau apabila unit mula berbau hapak ketika dihidupkan. Unit yang digunakan hujung minggu: sekali setahun biasanya jujur, dan dua kali sudah bermurah hati.",
        "Masa terbaik menempah blok ialah sebelum hujung minggu panjang atau musim perayaan, ketika pemilik lebih bersedia berada di rumah, dan sebelum pertukaran penyewa, ketika unit memang kosong.",
      ],
      faqTitle: "Soalan kondominium",
      faqs: [
        {
          question: "Boleh urus terus dengan pemilik individu?",
          answer:
            "Boleh. Pemilik boleh menempah unitnya sendiri dan membayarnya, atau JMB mengumpulkan tempahan dan diinvois sekali. Kedua-duanya pada harga yang sama seunit.",
        },
        {
          question: "Perlukah pemilik unit hadir?",
          answer:
            "Tidak semestinya. Jika pejabat pengurusan memegang kunci dan pemilik bersetuju, kami menandatangani helaian kerja dengan pejabat. Yang penting ialah aturannya, bukan kehadirannya.",
        },
        {
          question: "Adakah air menjadi masalah di apartmen?",
          answer:
            "Itulah perkara pertama yang kami rancang. Cadar dilapik, air cucian ditakung dan bukan dialirkan ke lantai, dan saluran air dibuktikan dengan air sebelum apa-apa dipasang semula.",
        },
        {
          question: "Boleh JMB membayar kawasan bersama sahaja?",
          answer:
            "Boleh. Cassette koridor, lobi, gim dan pejabat boleh diservis atas akaun bangunan sementara pemilik menguruskan unit masing-masing secara berasingan.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Servis unit dinding", key: "wallMountServicing" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Kontrak penyelenggaraan", key: "maintenanceContract" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar senarai unit dan peraturan blok",
      quoteBody:
        "Beritahu bilangan unit, sama ada kunci boleh ditinggalkan di pejabat pengurusan, dan apa yang blok perlukan untuk akses. Anda akan menerima angka seunit dan jadual yang boleh dijalankan oleh pondok pengawal.",
      bookCta: "Tempah hari servis kondominium",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "公寓空调保养服务",
      description:
        "面向 JMB、MC 与业主的公寓空调保养：单位进出、保安登记、电梯与停车安排，以及逐台或整栋开票，报告可存档。",
      eyebrow: "场景 · 公寓",
      h1: "公寓空调保养，一台一台做",
      lead: "在公寓里，空调装在别人家里，在保安亭后面，要坐一部需要预约的电梯上去。活儿和排屋一样，上去的方式不一样。",
      intro: [
        "公寓的活儿是一串许可：保安登记货车、电梯要铺保护、业主得在家或留钥匙，而大楼规约通常还规定了什么时候可以钻孔、什么时候可以冲水。这些都不改变价格 —— 改变的是方案。",
        "这一页写给替整栋楼安排保养的 JMB 与管理机构，也写给只想把自己家那台做好的业主。两者每台都是同一份已公布单价；不同的是谁来开票、上门怎么合并。",
      ],
      stockTitle: "公寓通常装的是什么",
      stockIntro:
        "三件事决定一栋楼的保养节奏；第一件正是多数 JMB 最后选择「排期」而不是「随叫随到」的原因。",
      stock: [
        {
          title: "几乎每户都有壁挂机",
          body: "典型公寓有一到三台壁挂机：卧室多为 1.0–1.5 匹，客厅 2.0–2.5 匹。常规保养分别 RM 120 与 RM 140，化学清洗 RM 160 与 RM 210。和排屋同一个价，因为是同一台机器。",
        },
        {
          title: "公共区的卡式机",
          body: "走廊卡式机、电梯厅一台、管理处、健身房与多功能室。这些属于 JMB，运行时间长，却最常被漏掉 —— 因为没有哪一扇公寓门会为它们打开。",
        },
        {
          title: "锁在门后的那些单位",
          body: "出租的单位、业主住在国外的单位、只在周末开的单位。它们决定整栋团购到底值不值得排 —— 以及公共区能不能先做完，其余再等。",
        },
      ],
      workTitle: "进出怎么安排",
      workIntro:
        "三件实务决定整栋预约能不能顺利跑完，而且都在第一次上门之前谈定，不是当天再议。",
      work: [
        {
          title: "保安、电梯、停车，一次谈妥",
          body: "货车要有登记名单，电梯要保护和预约，班组要有合法停车位。JMB 只要把这三件谈一次，之后每年安排一个保养周都不用重谈。",
        },
        {
          title: "每户一个时段，不是混着来",
          body: "业主在家的，约在两小时窗口内。留钥匙的，由管理处保管并签收工单。两种都可行；没安排就撞上锁门的班组不行。",
        },
        {
          title: "公共区单独一张清单",
          body: "走廊和大堂的卡式机可以在工作时间做，那时候楼里安静、也不用业主在场。把它们与住户清单分开，公共区就永远不会变成被推迟的那部分。",
        },
      ],
      scopeTitle: "每户一次上门包含什么",
      scopeIntro:
        "标准保养清单，在住家里执行 —— 也就是铺好布、把水接住、走之前把机器装回去。",
      scope: [
        "拆洗滤网并装回；擦净外壳与风轮。",
        "清洗室内蒸发器：常规保养干洗，化学清洗冲净。",
        "清理接水盘并用通水验证排水 —— 楼下天花板的水渍，多半出在这里。",
        "在窗台或空调位原位清洗室外冷凝器。",
        "检查并记录冷媒压力与运行电流。",
        "保护地面、收集废水，面板或外壳洗净装回。",
      ],
      excludedTitle: "标准上门之外",
      excluded: [
        "钻孔、换支架与移机 —— 另行核准，且常受大楼规约限制。",
        "查出来是建筑本体而非排水管造成的漏水，其后的天花板或墙面修补。",
        "新式高端公寓的风管机与 VRV —— 不在我们承接的范围内，这里没有人报这类价。",
      ],
      priceTitle: "一栋楼的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，和住家完全相同。JMB 一次订满二十台的，进入已公布的批量阶梯；只订一台的业主，付单台价。两种都没有「公寓附加费」。",
      priceLinks: [
        {
          label: "壁挂机匹数价格",
          body: "卧室与客厅壁挂机：常规保养按匹数 RM 120–170，化学清洗 RM 160–250。",
          key: "wallMountServicing",
        },
        {
          label: "天花卡式机匹数价格",
          body: "公共区卡式机：常规保养按匹数 RM 160–340。",
          key: "cassetteServicing",
        },
        {
          label: "20 台起的批量价",
          body: "JMB 在整栋内凑满台数后，适用已公布的 20–49、50–99 每台单价。",
          key: "bulkServicing",
        },
        {
          label: "年度保养套餐",
          body: "每年 RM 399 起的固定套餐，适合管委会想用「一个数字」做年度预算。",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "公寓单位多久需要一次",
      rhythm: [
        "常年自住的单位：每四到六个月一次常规保养，一年一次化学清洗，或者一开机就有霉味的时候做。周末才用的单位：一年一次算是诚实，两次算宽裕。",
        "替整栋约的最好时机，是长假或节庆之前 —— 业主更愿意在家；以及换租客之前 —— 房子本来就空着。",
      ],
      faqTitle: "公寓常见问题",
      faqs: [
        {
          question: "可以直接和个别业主对接吗？",
          answer:
            "可以。业主可以自己约自己那台并自己付，也可以由 JMB 收集预约、统一开一张票。每台价格完全一样。",
        },
        {
          question: "需要业主在场吗？",
          answer:
            "不一定。管理处保管钥匙、业主已同意的，我们与管理处一起签收工单。关键是有安排，而不是有人在。",
        },
        {
          question: "公寓里用水会不会有问题？",
          answer:
            "这是我们第一个要规划的事。铺布、把清洗用水接住而不是往地上排，并且装回之前先通水验证排水。",
        },
        {
          question: "JMB 可以只付公共区吗？",
          answer:
            "可以。走廊、大堂、健身房与管理处的卡式机走大楼自己的账，业主各自安排自己那几台。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "壁挂机保养", key: "wallMountServicing" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "保养合约", key: "maintenanceContract" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把单位清单和楼规发给我们",
      quoteBody:
        "告诉我们台数、钥匙能否留在管理处，以及大楼对进出的要求。你会拿到每台的价格，还有一份保安亭能执行的排期。",
      bookCta: "预约公寓保养日",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  hotel: {
    en: {
      title: "Hotel Aircond Maintenance",
      description:
        "Hotel air-cond maintenance around room windows: guest-room splits and public-area cassettes, drain and odour priority, night works and a per-room record.",
      eyebrow: "Segment · hotels and homestays",
      h1: "Hotel air-cond maintenance, room by room",
      lead: "A hotel has one window per room, and the window is between the guest who just left and the guest who is about to arrive. Everything about hotel maintenance follows from that.",
      intro: [
        "Guest rooms carry wall splits, usually 1.0–1.5 HP and usually noisy when the bearings are dry. Function rooms, the lobby and the corridor ends carry ceiling cassettes. Both are ordinary units at ordinary rates — what is not ordinary is that a room out of service costs a night's revenue.",
        "This page is for hotel and homestay operators planning the work across a year. It is deliberately blunt about what we do and do not service, because a hotel is the one segment where a contractor's limits matter more than their enthusiasm.",
      ],
      stockTitle: "What a hotel usually runs",
      stockIntro:
        "Three patterns decide how hotel maintenance is planned, and the first is the one that sets the calendar.",
      stock: [
        {
          title: "Wall splits in every guest room",
          body: "1.0–1.5 HP in a standard room, 2.0–2.5 HP in a suite. Normal servicing is RM 120 and RM 140; a chemical wash RM 160 and RM 210. The room is the unit of work, and the room's occupancy is the constraint.",
        },
        {
          title: "Cassettes in the public areas",
          body: "Lobby, function rooms, restaurant floor, meeting rooms. Larger cassettes, 3.0–3.5 HP, 4.0–4.5 HP and 5.0–6.0 HP, running long hours with heavy footfall — and the first thing a guest notices if the air smells of damp.",
        },
        {
          title: "The plant we do not touch",
          body: "Larger hotels run chilled water, ducted or VRV systems. Those are outside what we take: no per-unit rate, no survey, and better said at the start than discovered at the invoice.",
        },
      ],
      workTitle: "How the work fits the rooms",
      workIntro:
        "Housekeeping hands the room over at checkout and needs it back before check-in. Three things make that window enough.",
      work: [
        {
          title: "A room list, not a rota guess",
          body: "The front desk knows which rooms are vacant tomorrow. The crew works from that list, ten to fifteen rooms a day with two technicians, and the list is confirmed the evening before rather than shouted across a corridor at nine in the morning.",
        },
        {
          title: "Odour and drain before anything else",
          body: "In a hotel, a musty room is a complaint and a stained ceiling is a refund. The drain pan, the drain line and the coil face are checked and proved first; the cosmetic wipe-down is the last five minutes of the job, not the job.",
        },
        {
          title: "Public areas at night, guest rooms by day",
          body: "Lobby and function-room cassettes are done between midnight and six, when the space is empty and floors can be closed off. Guest rooms are done in the daytime window. Mixing the two is how both end up half-done.",
        },
      ],
      scopeTitle: "What a guest-room visit covers",
      scopeIntro:
        "The standard checklist, inside a room that has to look untouched when it is handed back.",
      scope: [
        "Filters removed, washed and refitted; casing wiped, and any scuff marks on the panel noted rather than hidden.",
        "Indoor coil cleaned — dry on a service, chemically flushed on a wash, with the water contained.",
        "Drain pan cleared and the drain line proved, which is what stops the ceiling stain appearing two floors down.",
        "Outdoor condenser cleaned at the ledge or in the service yard.",
        "Gas pressure and running current recorded per room, so a room that keeps being reported as not cold has a history.",
        "Room left as found: furniture back, curtains closed, air-cond running on a test cycle for the housekeeping check.",
      ],
      excludedTitle: "Outside a standard visit",
      excluded: [
        "Chilled-water fan coil units, ducted systems and VRV — outside what we take, not a published rate.",
        "Kitchen exhaust and grease duct cleaning — a different trade entirely.",
        "Electrical faults inside the wall, DB work and ceiling repairs after a leak.",
      ],
      priceTitle: "Where a hotel's figures come from",
      priceBody:
        "Per room, per unit, by system and capacity — the same list a house uses. A hotel's saving comes from volume: once a property books twenty units or more, the published bulk ladder applies, and a whole floor of rooms can be washed at the 20–49 rate.",
      priceLinks: [
        {
          label: "Wall-mounted capacity prices",
          body: "Guest-room splits: RM 120 for 1.0–1.5 HP and RM 140 for 2.0–2.5 HP on a normal service; RM 160 and RM 210 for a chemical wash.",
          key: "wallMountServicing",
        },
        {
          label: "Ceiling cassette capacity prices",
          body: "Lobby and function-room cassettes, RM 230–340 on a normal service depending on whether they are 3.0–3.5 HP or one of the two large bands.",
          key: "cassetteServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "Where a property books by the floor, the published 20–49 and 50–99 per-unit rates apply.",
          key: "bulkServicing",
        },
        {
          label: "Corporate maintenance accounts",
          body: "For groups running more than one property, with a named contact and one monthly invoice.",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "How often a hotel needs it",
      rhythm: [
        "Guest rooms: a normal service every four months, with a chemical wash on a rolling programme so no room is out twice in the same quarter. Public areas: a wash every four to six months, more often where the doors stay open.",
        "Two dates anchor the year: before the peak season, when every room must be sellable, and after it, when the coil has taken a full season of dust and the carpets have been cleaned anyway.",
      ],
      faqTitle: "Hotel air-cond questions",
      faqs: [
        {
          question: "How many rooms can you do in a day?",
          answer:
            "Ten to fifteen rooms with two technicians for a normal service, fewer for a chemical wash because each room takes two to three hours including the protection and the clear-up.",
        },
        {
          question: "Can you work while the hotel is full?",
          answer:
            "Yes, using vacant rooms only — the front desk confirms the list the evening before. Public-area cassettes are done overnight so the lobby is never closed during service hours.",
        },
        {
          question: "Do you handle ducted or VRV systems?",
          answer:
            "No. Ducted, VRV and central chilled-water systems are outside what we do, and there is no published rate because we do not quote that work. A hotel is better served by an honest no than a cheap first visit.",
        },
        {
          question: "What paperwork does a hotel get?",
          answer:
            "A room-by-room record: which unit, capacity, work done, readings, and anything flagged for the next budget — the document an engineering manager needs when the owner asks why the air-cond line is what it is.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Wall-mounted servicing", key: "wallMountServicing" },
        { label: "Bulk chemical wash", key: "bulkChemicalWash" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the room count and the check-out window",
      quoteBody:
        "Tell us how many keys, which floors are quiet this month, and whether public areas need overnight work. You get a room rate, a floor plan of visits and a record per room.",
      bookCta: "Book a hotel servicing programme",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Penyelenggaraan Aircond Hotel",
      description:
        "Penyelenggaraan aircond hotel mengikut tetingkap bilik: unit dinding bilik tetamu dan cassette kawasan awam, keutamaan saliran dan bau, kerja malam serta rekod setiap bilik.",
      eyebrow: "Segmen · hotel dan homestay",
      h1: "Penyelenggaraan aircond hotel, bilik demi bilik",
      lead: "Hotel mempunyai satu tetingkap bagi setiap bilik, dan tetingkap itu terletak antara tetamu yang baru keluar dan tetamu yang akan masuk. Segala-galanya tentang penyelenggaraan hotel berpunca daripada itu.",
      intro: [
        "Bilik tetamu menggunakan unit dinding, biasanya 1.0–1.5 HP dan biasanya bising apabila bearing kering. Bilik fungsi, lobi dan hujung koridor menggunakan cassette siling. Kedua-duanya unit biasa pada kadar biasa — yang tidak biasa ialah bilik yang tidak boleh dijual menelan pendapatan satu malam.",
        "Halaman ini untuk pengusaha hotel dan homestay yang merancang kerja sepanjang tahun. Ia sengaja berterus terang tentang apa yang kami servis dan apa yang tidak, kerana hotel ialah segmen yang paling memerlukan kontraktor tahu batasnya.",
      ],
      stockTitle: "Apa yang biasanya ada di hotel",
      stockIntro:
        "Tiga corak menentukan cara penyelenggaraan hotel dirancang, dan yang pertama itulah yang menetapkan kalendar.",
      stock: [
        {
          title: "Unit dinding di setiap bilik tetamu",
          body: "1.0–1.5 HP di bilik standard, 2.0–2.5 HP di suite. Servis biasa RM 120 dan RM 140; cuci kimia RM 160 dan RM 210. Bilik ialah unit kerja, dan penghunian bilik itulah kekangannya.",
        },
        {
          title: "Cassette di kawasan awam",
          body: "Lobi, bilik fungsi, lantai restoran, bilik mesyuarat. Cassette lebih besar, 3.0–3.5 HP dan 4.0–4.5 dan 5.0–6.0 HP, berjalan berjam-jam dengan lalu lintas tinggi — dan perkara pertama yang tetamu perhatikan jika udaranya berbau lembap.",
        },
        {
          title: "Loji yang tidak kami sentuh",
          body: "Hotel lebih besar menggunakan sistem air sejuk, ducted atau VRV. Itu di luar apa yang kami ambil: tiada kadar seunit, tiada tinjauan, dan lebih baik dinyatakan di awal daripada ditemui pada invois.",
        },
      ],
      workTitle: "Bagaimana kerja dimuatkan ke dalam bilik",
      workIntro:
        "Housekeeping menyerahkan bilik pada waktu daftar keluar dan memerlukannya kembali sebelum daftar masuk. Tiga perkara menjadikan tetingkap itu mencukupi.",
      work: [
        {
          title: "Senarai bilik, bukan tekaan rota",
          body: "Kaunter hadapan tahu bilik mana yang kosong esok. Kru bekerja daripada senarai itu, sepuluh hingga lima belas bilik sehari dengan dua juruteknik, dan senarai itu disahkan pada malam sebelumnya dan bukan dijerit merentas koridor pada pukul sembilan pagi.",
        },
        {
          title: "Bau dan saliran dahulu",
          body: "Di hotel, bilik berbau hapak ialah aduan dan siling berbekas ialah bayaran balik. Dulang takungan, saluran air dan permukaan gegelung diperiksa dan dibuktikan dahulu; lap mengemas ialah lima minit terakhir kerja, bukan kerjanya.",
        },
        {
          title: "Kawasan awam pada malam, bilik tetamu pada siang",
          body: "Cassette lobi dan bilik fungsi dibuat antara tengah malam dan enam pagi, ketika ruang kosong dan lantai boleh ditutup. Bilik tetamu dibuat dalam tetingkap siang. Mencampurkan kedua-duanya ialah cara kedua-duanya menjadi separuh siap.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan bilik tetamu",
      scopeIntro:
        "Senarai semak biasa, di dalam bilik yang mesti kelihatan tidak terusik apabila diserahkan kembali.",
      scope: [
        "Penapis ditanggalkan, dibasuh dan dipasang semula; selongsong dilap, dan kesan calar pada panel dicatat dan bukan disembunyikan.",
        "Gegelung dalam dibersihkan — kering pada servis, dibilas kimia pada cucian, dengan air ditakung.",
        "Dulang takungan dibersihkan dan saluran air dibuktikan, dan itulah yang menghalang bekas siling muncul dua tingkat di bawah.",
        "Kondenser luar dibersihkan di birai atau di ruang servis.",
        "Tekanan gas dan arus berjalan dicatat setiap bilik, supaya bilik yang kerap diadukan tidak sejuk ada sejarahnya.",
        "Bilik ditinggalkan seperti asal: perabot dikembalikan, langsir ditutup, aircond diuji untuk pemeriksaan housekeeping.",
      ],
      excludedTitle: "Di luar lawatan standard",
      excluded: [
        "Unit gegelung kipas air sejuk, sistem ducted dan VRV — di luar apa yang kami ambil, bukan kadar yang diterbitkan.",
        "Pembersihan ekzos dapur dan saluran gris — kerja tukang lain sepenuhnya.",
        "Kerosakan elektrik di dalam dinding, kerja DB dan pembaikan siling selepas kebocoran.",
      ],
      priceTitle: "Dari mana angka hotel datang",
      priceBody:
        "Sebilik, seunit, mengikut sistem dan kapasiti — senarai yang sama seperti rumah. Penjimatan hotel datang daripada jumlah: sebaik sesebuah premis menempah dua puluh unit atau lebih, tangga kadar pukal yang diterbitkan terpakai, dan satu tingkat penuh bilik boleh dicuci pada kadar 20–49.",
      priceLinks: [
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding bilik tetamu: RM 120 untuk 1.0–1.5 HP dan RM 140 untuk 2.0–2.5 HP pada servis biasa; RM 160 dan RM 210 untuk cuci kimia.",
          key: "wallMountServicing",
        },
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette lobi dan bilik fungsi, RM 230–340 pada servis biasa bergantung sama ada 3.0–3.5 atau 4.0–4.5 dan 5.0–6.0 HP.",
          key: "cassetteServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Apabila premis menempah mengikut tingkat, kadar seunit 20–49 dan 50–99 yang diterbitkan terpakai.",
          key: "bulkServicing",
        },
        {
          label: "Akaun penyelenggaraan korporat",
          body: "Untuk kumpulan yang mengendalikan lebih daripada satu premis, dengan pegawai hubungan dan satu invois bulanan.",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "Berapa kerap hotel memerlukannya",
      rhythm: [
        "Bilik tetamu: servis biasa setiap empat bulan, dengan cuci kimia secara bergilir supaya tiada bilik dikosongkan dua kali dalam suku yang sama. Kawasan awam: cucian setiap empat hingga enam bulan, lebih kerap jika pintu sentiasa terbuka.",
        "Dua tarikh menjadi tunjang tahun: sebelum musim puncak, ketika setiap bilik mesti boleh dijual, dan selepasnya, ketika gegelung telah menelan habuk satu musim penuh dan permaidani pun sudah dicuci.",
      ],
      faqTitle: "Soalan aircond hotel",
      faqs: [
        {
          question: "Berapa bilik boleh disiapkan sehari?",
          answer:
            "Sepuluh hingga lima belas bilik dengan dua juruteknik untuk servis biasa, lebih sedikit untuk cuci kimia kerana setiap bilik mengambil dua hingga tiga jam termasuk perlindungan dan pembersihan.",
        },
        {
          question: "Boleh kerja semasa hotel penuh?",
          answer:
            "Boleh, menggunakan bilik kosong sahaja — kaunter hadapan mengesahkan senarai pada malam sebelumnya. Cassette kawasan awam dibuat sepanjang malam supaya lobi tidak pernah ditutup pada waktu operasi.",
        },
        {
          question: "Adakah sistem ducted atau VRV diambil?",
          answer:
            "Tidak. Sistem ducted, VRV dan air sejuk berpusat di luar bidang kami, dan tiada kadar diterbitkan kerana kami tidak menyebut kerja itu. Hotel lebih baik diberi 'tidak' yang jujur daripada lawatan pertama yang murah.",
        },
        {
          question: "Dokumen apa yang diterima hotel?",
          answer:
            "Rekod bilik demi bilik: unit mana, kapasiti, kerja dilakukan, bacaan, dan apa-apa yang ditandakan untuk bajet akan datang — dokumen yang diperlukan pengurus kejuruteraan apabila pemilik bertanya kenapa kos aircond sebegitu.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Servis unit dinding", key: "wallMountServicing" },
        { label: "Cuci kimia pukal", key: "bulkChemicalWash" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar bilangan bilik dan tetingkap daftar keluar",
      quoteBody:
        "Beritahu bilangan kunci, tingkat mana yang sunyi bulan ini, dan sama ada kawasan awam memerlukan kerja malam. Anda akan menerima kadar bilik, pelan lawatan dan rekod setiap bilik.",
      bookCta: "Tempah program servis hotel",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "酒店空调保养服务",
      description:
        "按客房窗口安排的酒店空调保养：客房壁挂机与公共区卡式机、排水与异味优先、夜间作业，以及逐房记录。",
      eyebrow: "场景 · 酒店与民宿",
      h1: "酒店空调保养，一间一间做",
      lead: "酒店的每一间房只有一个窗口，夹在刚退房的客人下一位入住的客人之间。酒店保养的所有安排，都是从这一点推出来的。",
      intro: [
        "客房用壁挂机，多是 1.0–1.5 匹，轴承一干就吵。多功能厅、大堂和走廊尽头用天花卡式机。两类都是普通机器、普通价格 —— 不普通的是：一间房卖不出去，等于少一晚收入。",
        "这一页写给安排全年工作的酒店与民宿经营者。它坦白说明我们做什么、不做什么，因为酒店是最需要承包商知道自己边界的场景。",
      ],
      stockTitle: "酒店通常装的是什么",
      stockIntro: "三种情况决定酒店保养怎么排，第一种直接定下全年日历。",
      stock: [
        {
          title: "每间客房一台壁挂机",
          body: "标准房 1.0–1.5 匹，套房 2.0–2.5 匹。常规保养 RM 120 与 RM 140，化学清洗 RM 160 与 RM 210。房间是作业单位，房间住没住人就是限制条件。",
        },
        {
          title: "公共区的卡式机",
          body: "大堂、多功能厅、餐厅楼层、会议室。更大匹数的卡式机，3.0–3.5 匹与 4.0–4.5、5.0–6.0 匹，长时间运行、人流大 —— 空气一旦有霉味，客人第一个察觉的就是这里。",
        },
        {
          title: "我们不碰的机房",
          body: "较大的酒店跑冷冻水、风管或 VRV。这些不在我们承接的范围内：没有单台价，也不做勘查 —— 一开始就说清楚，总比在发票上才发现好。",
        },
      ],
      workTitle: "工作怎么塞进房间窗口",
      workIntro:
        "客房部在退房时交出房间，要在入住前拿回来。让这个窗口够用的，是三件事。",
      work: [
        {
          title: "用房表，不靠排班猜",
          body: "前台知道明天哪些房是空的。班组按那张表做，两位师傅一天十到十五间，而且表在前一晚确认，不是早上九点在走廊里喊。",
        },
        {
          title: "异味和排水排在最前",
          body: "在酒店，霉味是投诉，天花板水渍是退款。接水盘、排水管和蒸发器受风面先查先验；擦外壳是最后五分钟的收尾，不是主要的活。",
        },
        {
          title: "公共区夜里做，客房白天做",
          body: "大堂与多功能厅的卡式机安排在午夜到六点，那时场地空、可以封起来。客房在白天窗口做。混在一起，两边都会做一半。",
        },
      ],
      scopeTitle: "客房一次上门包含什么",
      scopeIntro: "标准清单，在一间交回去时必须看起来没被动过的房间里执行。",
      scope: [
        "拆洗滤网并装回；擦净外壳，面板上的刮痕记录在案而不是藏起来。",
        "清洗室内蒸发器：常规保养干洗，化学清洗冲净，废水全程接住。",
        "清理接水盘并验证排水 —— 就是这一步，让楼下两层的天花板不再出现水渍。",
        "在窗台或设备位清洗室外冷凝器。",
        "逐房记录冷媒压力与运行电流，让「老被投诉不冷」的那间房有历史可查。",
        "房间恢复原样：家具归位、窗帘拉好、空调开机试运行，交给客房部复查。",
      ],
      excludedTitle: "标准上门之外",
      excluded: [
        "冷冻水风机盘管、风管系统与 VRV —— 不在我们承接的范围内，也没有公布单价。",
        "厨房排烟罩与油污风管清洗 —— 完全是另一个工种。",
        "墙内电气故障、配电箱作业，以及漏水之后的天花板修补。",
      ],
      priceTitle: "酒店的数字从哪里来",
      priceBody:
        "按房、按台、按系统与匹数 —— 和住家用同一份价目表。酒店的省钱来自数量：一旦超过二十台，就适用已公布的批量阶梯，整层客房可以按 20–49 档清洗。",
      priceLinks: [
        {
          label: "壁挂机匹数价格",
          body: "客房壁挂机：常规保养 1.0–1.5 匹 RM 120、2.0–2.5 匹 RM 140；化学清洗 RM 160 与 RM 210。",
          key: "wallMountServicing",
        },
        {
          label: "天花卡式机匹数价格",
          body: "大堂与多功能厅卡式机，常规保养按 3.0–3.5 匹或 4.0–4.5、5.0–6.0 匹，RM 230–340。",
          key: "cassetteServicing",
        },
        {
          label: "20 台起的批量价",
          body: "按楼层下单的物业，适用已公布的 20–49、50–99 每台单价。",
          key: "bulkServicing",
        },
        {
          label: "企业维护账户",
          body: "旗下不止一家物业的集团，一位固定联系人，一张月度发票。",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "酒店多久需要一次",
      rhythm: [
        "客房：每四个月一次常规保养，化学清洗排成滚动计划，让同一间房不会在一个季度里被腾空两次。公共区：每四到六个月清洗一次，门一直开的地方更勤。",
        "一年里有两个节点最重要：旺季之前 —— 每一间房都得能卖；以及旺季之后 —— 蒸发器吃了一整季的灰，地毯本来也要洗。",
      ],
      faqTitle: "酒店空调常见问题",
      faqs: [
        {
          question: "一天能做多少间房？",
          answer:
            "常规保养两位师傅一天十到十五间；化学清洗会少一些，因为每间要两到三小时，含铺保护和收尾清理。",
        },
        {
          question: "满房时能施工吗？",
          answer:
            "可以，只做空房 —— 前台在前一晚确认房表。公共区卡式机安排在通宵，大堂在营业时段不会被关起来。",
        },
        {
          question: "风管机或 VRV 你们做吗？",
          answer:
            "不做。风管机、VRV 与中央冷冻水系统不在我们范围内，也没有公布单价，因为我们不报这类工作。对酒店来说，诚实的「不做」比一次便宜的初访更有价值。",
        },
        {
          question: "酒店会拿到什么文件？",
          answer:
            "逐房记录：哪台、匹数、做了什么、读数，以及需要列入下一年预算的问题 —— 业主问起空调费用时，工程主管需要的就是这份东西。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "壁挂机保养", key: "wallMountServicing" },
        { label: "批量化学清洗", key: "bulkChemicalWash" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把房量与退房窗口发给我们",
      quoteBody:
        "告诉我们有多少把钥匙、这个月哪些楼层安静、公共区是否需要通宵作业。你会拿到每房价格、上门计划和逐房记录。",
      bookCta: "预约酒店保养计划",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  restaurant: {
    en: {
      title: "Restaurant Aircond Servicing",
      description:
        "Restaurant and cafe air-cond servicing: grease load, cassette and wall units, work before opening hours, drain smell and a wash rhythm that keeps a dining room cold.",
      eyebrow: "Segment · restaurants and cafes",
      h1: "Restaurant air-cond servicing, before the doors open",
      lead: "A restaurant does not have a dust problem. It has a grease problem — and grease does not sit on a coil, it sets on it. That single fact decides the price, the rhythm and the hour we work.",
      intro: [
        "Frying oil goes into the air, the air goes through the coil, and the coil becomes a sticky surface that traps dust and holds smell. A restaurant unit that is serviced twice a year like an office will be twice as far gone, and a dining room that smells of old oil is the complaint nobody says out loud.",
        "So restaurant work is scheduled before opening, priced on the same approved rates as everywhere else, and washed more often. This page is also clear about the one thing we do not clean: the kitchen exhaust.",
      ],
      stockTitle: "What a restaurant usually runs",
      stockIntro:
        "Three patterns, and the grease one is the reason a cafe and an office with the same number of units do not need the same schedule.",
      stock: [
        {
          title: "Cassettes over the dining floor",
          body: "3.0–3.5 HP over a normal dining room, 4.0–4.5 and 5.0–6.0 HP over a bigger one. Normal servicing RM 230 at 3.0–3.5 HP and RM 290–340 on the two large bands; chemical wash RM 270 and RM 320–370. The coil face is where the grease lands, so the wash is the visit that matters.",
        },
        {
          title: "Wall splits in the back of house",
          body: "The office, the staff room, a small kitchen that is not under the hood. These are cheaper to service but they sit closest to the grease, and they are usually the units nobody looks at until they drip.",
        },
        {
          title: "The kitchen exhaust we do not touch",
          body: "Hoods, grease filters and exhaust ductwork are a separate trade with its own fire-safety requirements. We service the air-conditioning; saying so plainly is more useful than pretending the two are the same job.",
        },
      ],
      workTitle: "How the work fits a trading day",
      workIntro:
        "A restaurant cannot lose its dining room at seven in the evening. These three habits are why the visit does not cost a cover.",
      work: [
        {
          title: "Before opening, every time",
          body: "Prep starts early and the room is empty until eleven. A wash takes two to three hours per cassette, so a two-unit dining room is a morning's work done by the time the first table is set — and the room has aired by then.",
        },
        {
          title: "Drain and smell first",
          body: "A restaurant drain pan collects grease and food debris, and a blocked drain line is how a ceiling stains above a table. The pan is cleared, the line is proved with water and the smell is treated at the source rather than masked.",
        },
        {
          title: "A written rhythm, not a reminder",
          body: "The wash dates are set for the year and booked ahead of the busy periods. A restaurant that waits until the room stops holding temperature pays for an overhaul instead of a wash.",
        },
      ],
      scopeTitle: "What a restaurant visit covers",
      scopeIntro:
        "The standard checklist, with the grease dealt with rather than wiped around.",
      scope: [
        "Filters degreased and washed, then refitted — not just rinsed.",
        "Indoor coil chemically treated and flushed on a wash; the panel and blower cleaned while it is open.",
        "Drain pan cleared of grease and debris, and the drain line proved with water.",
        "Cassette condensate pump tested and the float switch checked.",
        "Outdoor condenser cleaned where it sits — usually a back lane with limited access.",
        "Gas pressure and running current recorded, and the coil condition noted so the next wash date is a decision rather than a guess.",
      ],
      excludedTitle: "Outside this page",
      excluded: [
        "Kitchen exhaust hoods, grease filters and duct cleaning — a different trade, and a fire-safety one.",
        "Ducted and VRV systems over a large dining floor — not work we take.",
        "Repairs to ceiling boards or paint after a drain leak that has already stained them.",
      ],
      priceTitle: "Where a restaurant's figures come from",
      priceBody:
        "Per unit, by system and capacity, from the same list a house uses — with one honest difference: a restaurant usually needs the chemical wash rather than the dry service, and that is the higher column on every row.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Dining-room cassettes: RM 270 for a wash at 3.0–3.5 HP and RM 320–370 at 4.0–4.5 and 5.0–6.0 HP; servicing RM 230 and RM 290–340.",
          key: "cassetteServicing",
        },
        {
          label: "Wall-mounted capacity prices",
          body: "Back-of-house splits: RM 160–250 for a wash by capacity, for the office and staff room units.",
          key: "wallMountServicing",
        },
        {
          label: "Bulk chemical wash",
          body: "The wash column on its own, staged over nights, once a group runs several outlets.",
          key: "bulkChemicalWash",
        },
        {
          label: "Full price list",
          body: "Every approved row on one page, including overhaul and installation, if the unit is past washing.",
          key: "pricing",
        },
      ],
      rhythmTitle: "How often a restaurant needs it",
      rhythm: [
        "A dining room in daily use: a chemical wash every four to six months, with a normal service in between to keep the filters from loading. A cafe doing light food: every six months is usually enough, because the fryer is not running all day.",
        "Book before the festive season and before Ramadan, not during. Those are the weeks a restaurant cannot afford a closed section, and the weeks a contractor's calendar is already full.",
      ],
      faqTitle: "Restaurant air-cond questions",
      faqs: [
        {
          question: "Can you work while we are closed in the morning?",
          answer:
            "Yes — that is the standard arrangement. Prep finishes mid-morning, so a two-cassette dining room wash is done between seven and eleven and the room is aired before service.",
        },
        {
          question:
            "Why does a restaurant need washing more often than an office?",
          answer:
            "Grease. Cooking oil vapour passes through the coil and sets on it, then traps dust. The coil loses heat transfer and starts holding smell, which a dry service will not remove.",
        },
        {
          question: "Do you clean the kitchen hood?",
          answer:
            "No. Hoods, grease filters and exhaust ducts are a separate trade with their own fire-safety rules, and we would rather say so than take the job and do it badly.",
        },
        {
          question: "Will the smell come back?",
          answer:
            "Not from the coil if the wash is done properly and the drain is cleared. Smell that returns within weeks is usually the drain or the drain pan, and that is checked on every visit.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Bulk chemical wash", key: "bulkChemicalWash" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the unit count and your opening time",
      quoteBody:
        "Tell us how many units, what type, and when the room is empty. You get the wash dates for the year and a price that does not change because the work happens at dawn.",
      bookCta: "Book a restaurant wash",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Servis Aircond Restoran",
      description:
        "Servis aircond restoran dan kafe: beban gris, cassette dan unit dinding, kerja sebelum waktu buka, bau saliran dan rentak cucian yang mengekalkan ruang makan sejuk.",
      eyebrow: "Segmen · restoran dan kafe",
      h1: "Servis aircond restoran, sebelum pintu dibuka",
      lead: "Restoran bukan menghadapi masalah habuk. Ia menghadapi masalah gris — dan gris bukan duduk di atas gegelung, ia mengeras di atasnya. Fakta tunggal itu menentukan harga, rentak dan waktu kami bekerja.",
      intro: [
        "Minyak masak masuk ke udara, udara melalui gegelung, dan gegelung menjadi permukaan melekit yang memerangkap habuk dan menyimpan bau. Unit restoran yang diservis dua kali setahun seperti pejabat akan dua kali lebih teruk, dan ruang makan yang berbau minyak lama ialah aduan yang tiada siapa berani sebut.",
        "Jadi kerja restoran dijadualkan sebelum waktu buka, dinilai pada kadar yang sama seperti di tempat lain, dan dicuci lebih kerap. Halaman ini juga jelas tentang satu perkara yang kami tidak cuci: ekzos dapur.",
      ],
      stockTitle: "Apa yang biasanya ada di restoran",
      stockIntro:
        "Tiga corak, dan yang berkaitan gris itulah sebab kafe dan pejabat dengan bilangan unit sama tidak memerlukan jadual yang sama.",
      stock: [
        {
          title: "Cassette di ruang makan",
          body: "3.0–3.5 HP untuk ruang makan biasa, 4.0–4.5 dan 5.0–6.0 HP untuk yang lebih besar. Servis biasa RM 230 pada 3.0–3.5 HP dan RM 290–340 pada dua kelas besar; cuci kimia RM 270 dan RM 320–370. Permukaan gegelung itulah tempat gris mendarat, jadi cucian ialah lawatan yang paling penting.",
        },
        {
          title: "Unit dinding di bahagian belakang",
          body: "Pejabat, bilik kakitangan, dapur kecil yang tidak di bawah hood. Lebih murah untuk diservis tetapi paling hampir dengan gris, dan biasanya unit yang tiada siapa pandang sehingga ia menitik.",
        },
        {
          title: "Ekzos dapur yang tidak kami sentuh",
          body: "Hood, penapis gris dan saluran ekzos ialah bidang lain dengan keperluan keselamatan kebakaran sendiri. Kami menservis penghawa dingin; menyatakannya terus terang lebih berguna daripada berpura-pura kedua-duanya kerja yang sama.",
        },
      ],
      workTitle: "Bagaimana kerja dimuatkan dalam hari perniagaan",
      workIntro:
        "Restoran tidak boleh kehilangan ruang makannya pada pukul tujuh malam. Tiga tabiat ini yang menjadikan lawatan tidak merugikan satu tempahan.",
      work: [
        {
          title: "Sebelum waktu buka, setiap kali",
          body: "Persiapan bermula awal dan ruang kosong sehingga pukul sebelas. Cucian mengambil dua hingga tiga jam setiap cassette, jadi ruang makan dua unit ialah kerja separuh hari yang siap sebelum meja pertama ditata — dan ruang sudah berangin ketika itu.",
        },
        {
          title: "Saliran dan bau dahulu",
          body: "Dulang takungan restoran mengumpul gris dan sisa makanan, dan saluran tersumbat itulah cara siling berbalam di atas meja. Dulang dibersihkan, saluran dibuktikan dengan air dan bau dirawat pada puncanya, bukan disamarkan.",
        },
        {
          title: "Rentak bertulis, bukan peringatan",
          body: "Tarikh cucian ditetapkan untuk setahun dan ditempah sebelum musim sibuk. Restoran yang menunggu sehingga ruang tidak lagi mengekalkan suhu membayar overhaul, bukan cucian.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan restoran",
      scopeIntro:
        "Senarai semak biasa, dengan gris diuruskan dan bukan sekadar dilap keliling.",
      scope: [
        "Penapis dinyahgris dan dibasuh, kemudian dipasang semula — bukan sekadar dibilas.",
        "Gegelung dalam dirawat kimia dan dibilas pada cucian; panel dan blower dibersihkan semasa terbuka.",
        "Dulang takungan dibersihkan daripada gris dan sisa, dan saluran dibuktikan dengan air.",
        "Pam kondensat cassette diuji dan suis apungan diperiksa.",
        "Kondenser luar dibersihkan di tempatnya — biasanya lorong belakang dengan akses terhad.",
        "Tekanan gas dan arus berjalan dicatat, dan keadaan gegelung dinyatakan supaya tarikh cucian seterusnya ialah keputusan, bukan tekaan.",
      ],
      excludedTitle: "Di luar halaman ini",
      excluded: [
        "Hood ekzos dapur, penapis gris dan pembersihan saluran — bidang lain, dan berkaitan keselamatan kebakaran.",
        "Sistem ducted dan VRV di ruang makan besar — bukan kerja yang kami ambil.",
        "Pembaikan papan siling atau cat selepas kebocoran saliran yang sudah membekas.",
      ],
      priceTitle: "Dari mana angka restoran datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, daripada senarai yang sama seperti rumah — dengan satu perbezaan jujur: restoran biasanya memerlukan cuci kimia dan bukan servis kering, dan itulah lajur yang lebih tinggi pada setiap baris.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette ruang makan: RM 270 untuk cucian pada 3.0–3.5 HP dan RM 320–370 pada 4.0–4.5 dan 5.0–6.0 HP; servis RM 230 dan RM 290–340.",
          key: "cassetteServicing",
        },
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding bahagian belakang: RM 160–250 untuk cucian mengikut kapasiti, bagi unit pejabat dan bilik kakitangan.",
          key: "wallMountServicing",
        },
        {
          label: "Cuci kimia pukal",
          body: "Lajur cucian sahaja, distrukturkan sepanjang malam, apabila kumpulan mengendalikan beberapa cawangan.",
          key: "bulkChemicalWash",
        },
        {
          label: "Senarai harga penuh",
          body: "Setiap baris yang diluluskan di satu halaman, termasuk overhaul dan pemasangan, jika unit sudah melepasi peringkat cucian.",
          key: "pricing",
        },
      ],
      rhythmTitle: "Berapa kerap restoran memerlukannya",
      rhythm: [
        "Ruang makan yang digunakan setiap hari: cuci kimia setiap empat hingga enam bulan, dengan servis biasa di antaranya supaya penapis tidak terlalu sarat. Kafe yang memasak ringan: setiap enam bulan biasanya memadai, kerana penggoreng tidak berjalan sepanjang hari.",
        "Tempah sebelum musim perayaan dan sebelum Ramadan, bukan semasa. Itulah minggu restoran tidak mampu menutup satu seksyen, dan minggu kalendar kontraktor sudah penuh.",
      ],
      faqTitle: "Soalan aircond restoran",
      faqs: [
        {
          question: "Boleh kerja semasa kami tutup waktu pagi?",
          answer:
            "Boleh — itulah aturan biasa. Persiapan selesai menjelang tengah pagi, jadi cucian ruang makan dua cassette siap antara pukul tujuh dan sebelas, dan ruang berangin sebelum servis bermula.",
        },
        {
          question:
            "Mengapa restoran perlu dicuci lebih kerap daripada pejabat?",
          answer:
            "Gris. Wap minyak masak melalui gegelung dan mengeras di atasnya, kemudian memerangkap habuk. Gegelung hilang pemindahan haba dan mula menyimpan bau, yang tidak dapat dibuang oleh servis kering.",
        },
        {
          question: "Adakah hood dapur dicuci?",
          answer:
            "Tidak. Hood, penapis gris dan saluran ekzos ialah bidang lain dengan peraturan keselamatan kebakaran sendiri, dan kami lebih suka berkata begitu daripada mengambil kerja dan melakukannya separuh.",
        },
        {
          question: "Adakah bau akan kembali?",
          answer:
            "Tidak dari gegelung jika cucian dibuat dengan betul dan saliran dibersihkan. Bau yang kembali dalam beberapa minggu biasanya daripada saliran atau dulang takungan, dan itu diperiksa setiap lawatan.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Cuci kimia pukal", key: "bulkChemicalWash" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar bilangan unit dan waktu buka anda",
      quoteBody:
        "Beritahu bilangan unit, jenisnya dan bila ruang kosong. Anda akan menerima tarikh cucian untuk setahun dan harga yang tidak berubah hanya kerana kerja dilakukan awal pagi.",
      bookCta: "Tempah cucian restoran",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "餐厅空调保养服务",
      description:
        "餐厅与咖啡店空调保养：油污负荷、卡式机与壁挂机、开门前作业、排水异味，以及让餐厅持续凉爽的清洗节奏。",
      eyebrow: "场景 · 餐厅与咖啡店",
      h1: "餐厅空调保养，在开门之前做完",
      lead: "餐厅的问题不是灰，是油 —— 而油不是落在蒸发器上，是结在上面。就这一件事，决定了价格、节奏，还有我们几点上门。",
      intro: [
        "油烟进到空气里，空气穿过蒸发器，蒸发器就成了一张黏面，粘住灰尘、留着味道。像办公室那样一年保养两次的餐厅机器，老化程度会是两倍；而一间有老油味的餐厅，是没人愿意说出口的投诉。",
        "所以餐厅的活儿排在开门前，按全站同一份已核准价格计价，而且洗得更勤。这一页也把唯一一件我们不做的事说清楚：厨房排烟。",
      ],
      stockTitle: "餐厅通常装的是什么",
      stockIntro:
        "三种情况。油污这一条，就是同样台数的咖啡店与办公室不能用同一份排期的原因。",
      stock: [
        {
          title: "餐厅上方的卡式机",
          body: "普通餐厅 3.0–3.5 匹，大一点的 4.0–4.5、5.0–6.0 匹。常规保养 3.0–3.5 匹 RM 230、两个大匹数档 RM 290–340，化学清洗 RM 270 与 RM 320–370。油落在蒸发器受风面上，所以化学清洗才是关键的那一次。",
        },
        {
          title: "后场的壁挂机",
          body: "办公室、员工休息室、不设烟罩的小厨房。保养更便宜，但它们离油最近，通常也是滴到水才有人看一眼的那几台。",
        },
        {
          title: "我们不碰的厨房排烟",
          body: "烟罩、隔油网与排风管属于另一个工种，有自己的防火要求。我们做空调；把这句话讲清楚，比假装两者是同一件事有用。",
        },
      ],
      workTitle: "活儿怎么塞进一个营业日",
      workIntro:
        "餐厅不能在晚上七点失去餐厅区。下面三个习惯，让这次上门不用牺牲任何一桌。",
      work: [
        {
          title: "每一次都在开门前",
          body: "备料很早开始，餐区十一点前是空的。一台卡式机清洗要两到三小时，因此两台的餐厅就是半个上午的活，摆第一张桌子前已经做完，房间也通好风。",
        },
        {
          title: "先处理排水和味道",
          body: "餐厅的接水盘会积油和食物残渣，排水一堵，桌上方的天花板就会出水渍。清理接水盘、通水验证排水，味道在源头处理，而不是掩盖。",
        },
        {
          title: "写下来的节奏，不是提醒",
          body: "清洗日期排满一年，并且在旺季之前订好。等到房间不再保冷才动手的餐厅，付的是大修的钱，不是清洗的钱。",
        },
      ],
      scopeTitle: "餐厅一次上门包含什么",
      scopeIntro: "标准清单，把油真正处理掉，而不是绕着擦一圈。",
      scope: [
        "滤网除油清洗后装回 —— 不只是冲一冲。",
        "化学清洗时处理并冲净室内蒸发器；打开期间同时清理面板与风轮。",
        "清理接水盘的油与残渣，并用通水验证排水。",
        "测试卡式机冷凝水泵，检查浮子开关。",
        "在机器原位清洗室外冷凝器 —— 通常在后巷，空间有限。",
        "记录冷媒压力与运行电流，并写明蒸发器状况，让下一次清洗日期是个决定，而不是猜测。",
      ],
      excludedTitle: "本页不涉及",
      excluded: [
        "厨房烟罩、隔油网与风管清洗 —— 另一个工种，而且涉及防火。",
        "大面积餐区的风管机与 VRV —— 不是我们接的工程。",
        "排水漏过之后已经留下水渍的天花板或油漆修补。",
      ],
      priceTitle: "餐厅的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，用住家那份价目表 —— 只有一个诚实的差别：餐厅通常需要化学清洗而不是干洗，而那是每一行里较高的一栏。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "餐厅区卡式机：3.0–3.5 匹清洗 RM 270，4.0–4.5、5.0–6.0 匹 RM 320–370；常规保养 RM 230 与 RM 290–340。",
          key: "cassetteServicing",
        },
        {
          label: "壁挂机匹数价格",
          body: "后场壁挂机：按匹数清洗 RM 160–250，适用于办公室与员工室那几台。",
          key: "wallMountServicing",
        },
        {
          label: "批量化学清洗",
          body: "只做清洗那一栏，通宵分段执行，适合有多家分店的业者。",
          key: "bulkChemicalWash",
        },
        {
          label: "完整价目表",
          body: "每一条已核准价格都在一页上，包括大修与安装 —— 如果机器已经过了「洗一洗」的阶段。",
          key: "pricing",
        },
      ],
      rhythmTitle: "餐厅多久需要一次",
      rhythm: [
        "天天满座的餐厅区：每四到六个月一次化学清洗，中间穿插常规保养，免得滤网吃得太满。轻食咖啡店：每六个月通常够，因为炸炉不是整天在跑。",
        "约在节庆与斋戒月之前，不是期间。那是餐厅最不能封掉一块区域的几周，也是承包商日历最满的几周。",
      ],
      faqTitle: "餐厅空调常见问题",
      faqs: [
        {
          question: "可以在早上打烊时段施工吗？",
          answer:
            "可以 —— 这就是标准做法。备料在上午过半时结束，两台卡式机的餐厅区清洗安排在七点到十一点之间，营业前房间已经通气。",
        },
        {
          question: "为什么餐厅要比办公室洗得勤？",
          answer:
            "因为油。油烟穿过蒸发器后结在上面，再粘住灰尘。蒸发器换热变差，开始留味，这些干洗是去不掉的。",
        },
        {
          question: "厨房烟罩你们洗吗？",
          answer:
            "不洗。烟罩、隔油网与排风管属于另一个工种，有独立的防火规范；我们宁愿直说，也不接下了却做得马虎。",
        },
        {
          question: "味道会再回来吗？",
          answer:
            "如果洗得彻底、排水也通了，就不会从蒸发器回来。几周内又出现的味道通常来自排水管或接水盘，而这两处每次上门都会检查。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "批量化学清洗", key: "bulkChemicalWash" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把台数和开门时间发给我们",
      quoteBody:
        "告诉我们台数、机型，以及房间什么时候是空的。你会拿到全年清洗日期，以及一个不会因为「要摸黑起早」而变的价钱。",
      bookCta: "预约餐厅清洗",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  shoppingMall: {
    en: {
      title: "Shopping Mall Aircond Maintenance",
      description:
        "Mall air-cond maintenance across tenant lots and common areas: after-hours works, large cassettes, access passes and centre-management coordination.",
      eyebrow: "Segment · shopping malls",
      h1: "Shopping mall air-cond maintenance, tenant by tenant",
      lead: "A mall is not one building with one air-cond system. It is a hundred small shops, each with its own tenancy agreement, its own opening hours and its own idea of when a technician may come in.",
      intro: [
        "Centre management looks after the common areas — the concourse, the corridors, the toilets, the lifts. Every tenant looks after the units inside their lot, or asks somebody to. The two lists rarely meet, which is why a mall can have a perfectly maintained concourse and a food court nobody has washed since opening.",
        "This page is for centre managers, mall operations and the contractors coordinating both. It is explicit about the systems we take and the ones we quote separately, because a mall usually has all of them.",
      ],
      stockTitle: "What a mall usually runs",
      stockIntro:
        "Three patterns, and the split between the first two is the whole job.",
      stock: [
        {
          title: "Large cassettes over the common areas",
          body: "Concourse and atrium cassettes at 5.0–6.0 HP, corridor units at 3.0–3.5 HP. Normal servicing RM 340 and RM 230; chemical wash RM 370 and RM 270. These run from opening to closing, seven days, with the doors never shut.",
        },
        {
          title: "Small units inside tenant lots",
          body: "Shops run wall splits and small cassettes, often one or two per lot. Those are priced per unit like any other unit — the tenancy decides who pays, not what it costs.",
        },
        {
          title: "The plant we hand back",
          body: "Chilled water, ducted distribution and VRV are common in malls — and they are not work we take. There is no published rate and no survey: we say no, and if a mall's cooling is central, this page is about the split units and cassettes around it.",
        },
      ],
      workTitle: "How mall works are coordinated",
      workIntro:
        "The cleaning is not the hard part of a mall. Access, hours and signature are.",
      work: [
        {
          title: "After hours, by default",
          body: "Mall work starts after closing and finishes before the cleaners come in. That means a night pass, a loading bay slot, lift access with protection, and a person from operations reachable at two in the morning — all arranged before the first night.",
        },
        {
          title: "Common area and tenant lots on separate schedules",
          body: "Centre management authorises the concourse and corridors; each tenant authorises their own lot. Running two schedules means a tenant who cannot decide does not stop the concourse being washed.",
        },
        {
          title: "Work permits and inductions, done once",
          body: "Safety induction, permit-to-work and insurance documents are submitted once and kept on file, so a crew does not spend the first night of every month on paperwork.",
        },
      ],
      scopeTitle: "What a mall visit covers",
      scopeIntro:
        "The standard checklist, executed at night, with the unit put back before the mall opens.",
      scope: [
        "Filters removed, washed and refitted; panel and casing cleaned.",
        "Indoor coil cleaned — dry on a service, chemically washed and flushed on a wash, with the water contained and removed.",
        "Drain pan cleared and the drain line proved.",
        "Cassette condensate pumps tested and float switches checked.",
        "Outdoor condensers cleaned where they are, often on a roof or in a plant room with restricted access.",
        "Readings recorded per unit against its label, and the night's work signed off by the duty manager.",
      ],
      excludedTitle: "Outside this page",
      excluded: [
        "Chilled-water plant, cooling towers, ducted distribution and VRV — not our work, and not quoted at all.",
        "Escalators, lifts, fire systems and electrical infrastructure — not our trades.",
        "Shopfront joinery, ceiling tiles and repairs to the lot itself, which stay with the tenant's fit-out contractor.",
      ],
      priceTitle: "Where a mall's figures come from",
      priceBody:
        "Per unit, by system and capacity, from the published list. A mall reaches the bulk ladder quickly: twenty units is two or three lots, and the 20–49 and 50–99 rates are published per unit rather than negotiated per mall.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Concourse and corridor cassettes: RM 230–340 on a normal service, RM 270–370 for a wash, by capacity.",
          key: "cassetteServicing",
        },
        {
          label: "Wall-mounted capacity prices",
          body: "Tenant-lot splits: RM 120–170 for a service and RM 160–250 for a wash, by capacity band.",
          key: "wallMountServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "The published 20–49 and 50–99 per-unit rates, which a mall reaches in two or three lots.",
          key: "bulkServicing",
        },
        {
          label: "Facility and corporate accounts",
          body: "Multi-site and multi-lot accounts, with a named contact and one monthly invoice for centre management.",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "How often a mall needs it",
      rhythm: [
        "Concourse and corridor cassettes: a normal service every four months and a wash every six, because the doors never close and the footfall never stops. Tenant lots: usually twice a year, unless the tenant is a food operator, where it is a wash every four to six months.",
        "Mall calendars are set by events: the festive season and the school holidays are the two periods a mall cannot have a unit down. Everything else is planned around them.",
      ],
      faqTitle: "Shopping mall questions",
      faqs: [
        {
          question: "Can you work while the mall is trading?",
          answer:
            "For anything above head height in a public area, no. Mall work is scheduled after closing, which is also when the loading bay and lifts are available without disrupting trading.",
        },
        {
          question: "Do you deal with individual tenants or only management?",
          answer:
            "Both. Centre management can hold the common-area account, and tenants can book their own lots and be invoiced separately, at the same per-unit price.",
        },
        {
          question: "What about the central plant?",
          answer:
            "Chilled water, ducted and VRV systems are outside what we take, so there is no per-unit price and no survey. If a mall's cooling is central, we say so and quote only the split units around it.",
        },
        {
          question: "What documents do you provide for permits?",
          answer:
            "Insurance, safety documentation and the crew list are sent once for the file, then referenced for each work permit. The night's sign-off sheet goes to the duty manager at the end of each visit.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        {
          label: "Corporate air-cond maintenance",
          key: "corporateMaintenance",
        },
        { label: "Bulk air-cond servicing", key: "bulkServicing" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the lot schedule and the night rules",
      quoteBody:
        "Tell us how many lots, which units are the centre's and which are tenants', and what a night pass requires. You get a per-unit figure and a schedule that survives a mall calendar.",
      bookCta: "Book a mall servicing programme",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Penyelenggaraan Aircond Pusat Beli-Belah",
      description:
        "Penyelenggaraan aircond pusat beli-belah merentas lot penyewa dan kawasan bersama: kerja selepas waktu operasi, cassette besar, pas akses dan penyelarasan pengurusan pusat.",
      eyebrow: "Segmen · pusat beli-belah",
      h1: "Penyelenggaraan aircond pusat beli-belah, penyewa demi penyewa",
      lead: "Pusat beli-belah bukan satu bangunan dengan satu sistem aircond. Ia seratus kedai kecil, masing-masing dengan perjanjian sewa, waktu operasi dan pendapat sendiri tentang bila juruteknik boleh masuk.",
      intro: [
        "Pengurusan pusat menjaga kawasan bersama — concourse, koridor, tandas, lif. Setiap penyewa menjaga unit di dalam lot mereka, atau meminta orang lain menjaganya. Dua senarai itu jarang bertemu, dan itulah sebab sesebuah pusat boleh mempunyai concourse yang terjaga rapi dan medan selera yang tidak pernah dicuci sejak dibuka.",
        "Halaman ini untuk pengurus pusat, operasi pusat dan kontraktor yang menyelaraskan kedua-duanya. Ia menyatakan dengan jelas sistem yang kami ambil dan yang kami sebut harga secara berasingan, kerana pusat beli-belah biasanya mempunyai semua jenis.",
      ],
      stockTitle: "Apa yang biasanya ada di pusat beli-belah",
      stockIntro:
        "Tiga corak, dan pemisahan antara dua yang pertama itulah keseluruhan kerjanya.",
      stock: [
        {
          title: "Cassette besar di kawasan bersama",
          body: "Cassette concourse dan atrium pada 5.0–6.0 HP, unit koridor pada 3.0–3.5 HP. Servis biasa RM 340 dan RM 230; cuci kimia RM 370 dan RM 270. Ia berjalan dari buka hingga tutup, tujuh hari, dengan pintu tidak pernah tertutup.",
        },
        {
          title: "Unit kecil di dalam lot penyewa",
          body: "Kedai menggunakan unit dinding dan cassette kecil, selalunya satu atau dua setiap lot. Itu dinilai seunit seperti unit lain — perjanjian sewa menentukan siapa membayar, bukan berapa kosnya.",
        },
        {
          title: "Loji yang kami pulangkan kepada orang lain",
          body: "Air sejuk, pengagihan ducted dan VRV lazim di pusat beli-belah — dan ia bukan kerja yang kami ambil. Tiada kadar diterbitkan dan tiada tinjauan: kami berkata tidak, dan jika penyejukan pusat berpusat, halaman ini tentang unit pisah serta cassette di sekelilingnya.",
        },
      ],
      workTitle: "Bagaimana kerja pusat diselaraskan",
      workIntro:
        "Pencucian bukan bahagian sukar di pusat beli-belah. Akses, waktu dan tandatangan.",
      work: [
        {
          title: "Selepas waktu operasi, secara lalai",
          body: "Kerja pusat bermula selepas tutup dan selesai sebelum pencuci masuk. Itu bermakna pas malam, slot tempat punggah, akses lif dengan alas, dan seorang dari operasi yang boleh dihubungi pada pukul dua pagi — semuanya diatur sebelum malam pertama.",
        },
        {
          title: "Kawasan bersama dan lot penyewa pada jadual berasingan",
          body: "Pengurusan pusat memberi kebenaran untuk concourse dan koridor; setiap penyewa membenarkan lot mereka sendiri. Menjalankan dua jadual bermakna penyewa yang tidak dapat membuat keputusan tidak menghalang concourse dicuci.",
        },
        {
          title: "Permit kerja dan induksi, dibuat sekali",
          body: "Induksi keselamatan, permit kerja dan dokumen insurans dikemukakan sekali dan disimpan dalam fail, supaya kru tidak menghabiskan malam pertama setiap bulan dengan kertas kerja.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan pusat beli-belah",
      scopeIntro:
        "Senarai semak biasa, dilaksanakan pada malam, dengan unit dipasang semula sebelum pusat dibuka.",
      scope: [
        "Penapis ditanggalkan, dibasuh dan dipasang semula; panel dan selongsong dibersihkan.",
        "Gegelung dalam dibersihkan — kering pada servis, dicuci kimia dan dibilas pada cucian, dengan air ditakung dan dibuang.",
        "Dulang takungan dibersihkan dan saluran air dibuktikan.",
        "Pam kondensat cassette diuji dan suis apungan diperiksa.",
        "Kondenser luar dibersihkan di tempatnya, selalunya di bumbung atau bilik loji dengan akses terhad.",
        "Bacaan dicatat seunit pada labelnya, dan kerja malam ditandatangani oleh pengurus bertugas.",
      ],
      excludedTitle: "Di luar halaman ini",
      excluded: [
        "Loji air sejuk, menara penyejuk, pengagihan ducted dan VRV — bukan kerja kami, dan tidak disebut langsung.",
        "Eskalator, lif, sistem kebakaran dan infrastruktur elektrik — bukan bidang kami.",
        "Pertukangan hadapan kedai, jubin siling dan pembaikan lot itu sendiri, yang kekal dengan kontraktor fit-out penyewa.",
      ],
      priceTitle: "Dari mana angka pusat beli-belah datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, daripada senarai yang diterbitkan. Pusat beli-belah cepat mencapai tangga pukal: dua puluh unit ialah dua atau tiga lot, dan kadar 20–49 serta 50–99 diterbitkan seunit, bukan dirunding mengikut pusat.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette concourse dan koridor: RM 230–340 pada servis biasa, RM 270–370 untuk cucian, mengikut kapasiti.",
          key: "cassetteServicing",
        },
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding lot penyewa: RM 120–170 untuk servis dan RM 160–250 untuk cucian, mengikut kelas kapasiti.",
          key: "wallMountServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Kadar seunit 20–49 dan 50–99 yang diterbitkan, yang dicapai pusat beli-belah dalam dua atau tiga lot.",
          key: "bulkServicing",
        },
        {
          label: "Akaun fasiliti dan korporat",
          body: "Akaun berbilang tapak dan berbilang lot, dengan pegawai hubungan dan satu invois bulanan untuk pengurusan pusat.",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "Berapa kerap pusat beli-belah memerlukannya",
      rhythm: [
        "Cassette concourse dan koridor: servis biasa setiap empat bulan dan cucian setiap enam, kerana pintu tidak pernah tutup dan lalu lintas tidak pernah berhenti. Lot penyewa: biasanya dua kali setahun, kecuali penyewa makanan, yang dicuci setiap empat hingga enam bulan.",
        "Kalendar pusat ditentukan oleh acara: musim perayaan dan cuti sekolah ialah dua tempoh pusat beli-belah tidak boleh mempunyai unit yang rosak. Selebihnya dirancang di sekelilingnya.",
      ],
      faqTitle: "Soalan pusat beli-belah",
      faqs: [
        {
          question: "Boleh kerja semasa pusat beroperasi?",
          answer:
            "Untuk apa-apa di atas paras kepala di kawasan awam, tidak. Kerja pusat dijadualkan selepas tutup, iaitu juga waktu tempat punggah dan lif tersedia tanpa mengganggu perniagaan.",
        },
        {
          question:
            "Adakah urusan dengan penyewa individu atau hanya pengurusan?",
          answer:
            "Kedua-duanya. Pengurusan pusat boleh memegang akaun kawasan bersama, dan penyewa boleh menempah lot mereka sendiri dan diinvois berasingan, pada harga seunit yang sama.",
        },
        {
          question: "Bagaimana dengan loji pusat?",
          answer:
            "Sistem air sejuk, ducted dan VRV di luar apa yang kami ambil, jadi tiada harga seunit dan tiada tinjauan. Jika penyejukan pusat berpusat, kami nyatakan dan sebut harga hanya untuk unit pisah di sekelilingnya.",
        },
        {
          question: "Dokumen apa yang disediakan untuk permit?",
          answer:
            "Insurans, dokumentasi keselamatan dan senarai kru dihantar sekali untuk fail, kemudian dirujuk bagi setiap permit kerja. Helaian tandatangan malam diserahkan kepada pengurus bertugas pada akhir setiap lawatan.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        {
          label: "Penyelenggaraan aircond korporat",
          key: "corporateMaintenance",
        },
        { label: "Servis aircond pukal", key: "bulkServicing" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar jadual lot dan peraturan malam",
      quoteBody:
        "Beritahu bilangan lot, unit mana milik pusat dan mana milik penyewa, serta apa yang diperlukan untuk pas malam. Anda akan menerima angka seunit dan jadual yang bertahan menghadapi kalendar pusat.",
      bookCta: "Tempah program servis pusat beli-belah",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "购物中心空调保养服务",
      description:
        "覆盖租户店铺与公共区的商场空调保养：打烊后作业、大型卡式机、通行证与商场管理处协调，范围与价格先写清楚。",
      eyebrow: "场景 · 购物中心",
      h1: "购物中心空调保养，一个租户一个租户做",
      lead: "商场不是一栋楼配一套空调系统。它是一百家小店，各有各的租约、各有各的营业时间、各有各的「师傅几点能进来」。",
      intro: [
        "管理处负责公共区：中庭、走廊、洗手间、电梯。每一台租户店铺里的机器由租户自己负责，或者找人来负责。两份清单很少碰头 —— 所以一个商场可以有大堂保养得体，也有一片美食广场从开业起没洗过。",
        "这一页写给商场经理、营运与居中协调的承包商。它把我们承接的系统、和需要单独勘查报价的系统分开写清楚，因为商场通常什么都有。",
      ],
      stockTitle: "商场通常装的是什么",
      stockIntro: "三种情况，而前两种之间的分界，就是这份工作的全部。",
      stock: [
        {
          title: "公共区的大型卡式机",
          body: "中庭与主通道 5.0–6.0 匹，走廊 3.0–3.5 匹。常规保养 RM 340 与 RM 230，化学清洗 RM 370 与 RM 270。从开门跑到打烊，一周七天，门从不关。",
        },
        {
          title: "租户店铺里的小机器",
          body: "店铺用壁挂机与小卡式机，大多一户一两台。按台计价，和其他机器一样 —— 租约决定谁付钱，不决定多少钱。",
        },
        {
          title: "交给别人做的机房",
          body: "冷冻水、风管送风与 VRV 在商场很常见 —— 而这些不是我们接的工程。没有公布单价，也不做勘查：我们直接说不；如果商场的冷源是集中式的，这一页讲的是它周围的分体机与天花机。",
        },
      ],
      workTitle: "商场作业怎么协调",
      workIntro: "商场里难的从来不是清洗，是进出、时间和签字。",
      work: [
        {
          title: "默认打烊后",
          body: "商场作业在打烊后开始、清洁工进来之前结束。这意味着夜间通行证、卸货位时段、铺了保护的电梯，以及一位凌晨两点能联系上的营运人员 —— 全部在第一晚之前安排好。",
        },
        {
          title: "公共区与租户店铺各走各的表",
          body: "管理处授权中庭和走廊，每个租户授权自己那一户。两张表并行，某个租户迟迟不决定，也不会拖住中庭的清洗。",
        },
        {
          title: "工作许可与入场培训，办一次",
          body: "安全培训、作业许可与保险文件一次提交、存档，之后每月第一晚不用再耗在纸面上。",
        },
      ],
      scopeTitle: "商场一次上门包含什么",
      scopeIntro: "标准清单，夜里执行，商场开门前把机器装回去。",
      scope: [
        "拆洗滤网并装回；清理面板与外壳。",
        "清洗室内蒸发器 —— 常规保养干洗；化学清洗处理并冲净，废水接住带走。",
        "清理接水盘，验证排水。",
        "测试卡式机冷凝水泵，检查浮子开关。",
        "在机器原位清洗室外冷凝器，常在屋顶或进出受限的机房。",
        "读数按机器编号逐台记录，当晚的工作由值班经理签收。",
      ],
      excludedTitle: "本页不涉及",
      excluded: [
        "冷冻水机房、冷却塔、风管送风与 VRV —— 不是我们的活，完全不报价。",
        "扶梯、电梯、消防与电气基础设施 —— 不是我们的工种。",
        "店面木作、吊顶板与店铺本身的修补，仍归租户的装修承包商。",
      ],
      priceTitle: "商场的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，来自已公布的价目表。商场很快就能进批量阶梯：二十台也就是两三个铺位，而 20–49 与 50–99 是按台公布，不是按商场议价。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "中庭与走廊卡式机：常规保养 RM 230–340，清洗 RM 270–370，按匹数计。",
          key: "cassetteServicing",
        },
        {
          label: "壁挂机匹数价格",
          body: "租户店铺壁挂机：保养 RM 120–170，清洗 RM 160–250，按匹数档计。",
          key: "wallMountServicing",
        },
        {
          label: "20 台起的批量价",
          body: "已公布的 20–49、50–99 每台单价 —— 两三个铺位就到了。",
          key: "bulkServicing",
        },
        {
          label: "物业与企业账户",
          body: "多场地、多铺位账户，一位固定联系人，管理处只收一张月度发票。",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "商场多久需要一次",
      rhythm: [
        "中庭与走廊卡式机：每四个月一次常规保养、每六个月一次清洗，因为门不关、人流不停。租户店铺：通常一年两次；餐饮租户例外，每四到六个月清洗一次。",
        "商场的日历由档期决定：节庆与学校假期是两个「不能有一台机器停着」的时段，其余安排都绕着它们排。",
      ],
      faqTitle: "商场常见问题",
      faqs: [
        {
          question: "商场营业时能施工吗？",
          answer:
            "公共区任何头顶以上的作业都不行。商场作业排在打烊后，那也是卸货位和电梯可用、又不影响营业的时段。",
        },
        {
          question: "是跟租户谈还是只对管理处？",
          answer:
            "都可以。管理处可以持有公共区账户，租户也可以自己约自己那一户、单独开票，每台价格相同。",
        },
        {
          question: "中央机房怎么算？",
          answer:
            "冷冻水、风管与 VRV 系统不在我们承接的范围内，所以既没有单台价，也不做勘查。如果商场是集中冷源，我们会说明，并只报周围分体机的价。",
        },
        {
          question: "办证需要什么文件？",
          answer:
            "保险、安全文件与作业人员名单一次交齐存档，之后每次申办作业许可证时引用。每晚的签收单交给值班经理。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "企业空调维护", key: "corporateMaintenance" },
        { label: "空调批量服务", key: "bulkServicing" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把铺位表与夜间规定发给我们",
      quoteBody:
        "告诉我们有多少铺位、哪些机器归商场、哪些归租户，以及夜间通行证需要什么。你会拿到每台价格，和一份能扛住商场日历的排期。",
      bookCta: "预约商场保养计划",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },

  retailShop: {
    en: {
      title: "Retail Shop Aircond Servicing",
      description:
        "Shop and boutique air-cond servicing for one to five units: before-opening visits, cassette shopfronts, fashion and hair stock, and prices by capacity.",
      eyebrow: "Segment · shops and boutiques",
      h1: "Retail shop air-cond servicing, one to five units",
      lead: "A shop is the smallest commercial job there is and one of the least forgiving: the door opens all day, the room is small, and a warm shop loses a sale without anyone saying a word.",
      intro: [
        "Most shops run one cassette over the floor and one or two wall units in the back, or nothing at all. That is two to five units — well below the twenty where bulk rates start, so a shop pays the single-unit rate and should: it is a small job, and the published rate is what a small job costs.",
        "What makes shops different is the schedule. Work happens before opening or on a Monday when trade is slow; the unit has to go back clean because customers will look up at the panel while they queue.",
      ],
      stockTitle: "What a shop usually runs",
      stockIntro:
        "Three layouts cover most shops in a shophouse, a mall lot or a standalone unit.",
      stock: [
        {
          title: "One cassette over the shopfront",
          body: "A 2.0–2.5 HP or 3.0–3.5 HP cassette over the floor, blowing four ways so the stock near the walls still gets air. Servicing is RM 200 or RM 230; a chemical wash RM 230 or RM 270. One unit, done in 60–90 minutes.",
        },
        {
          title: "Wall splits in the back",
          body: "The stockroom, the small office, a fitting area. Usually 1.0–1.5 HP, RM 120 to service and RM 160 to wash. These are the units that fail quietly and then drip onto stock, which is a different and more expensive problem.",
        },
        {
          title: "No ceiling void, so no cassette",
          body: "Older shophouses often have a solid first floor and nowhere to hide the drain. A wall split on an external wall is the honest answer there, and the servicing rate reflects the simpler job.",
        },
      ],
      workTitle: "How the work fits trading hours",
      workIntro:
        "Three habits keep a shop's service from costing a day of takings.",
      work: [
        {
          title: "Before the shutter goes up",
          body: "Ten in the morning is a shop's quietest hour and a single cassette takes 60–90 minutes. A wash needs two to three hours, so it is booked on a Monday or a public holiday rather than mid-Saturday.",
        },
        {
          title: "The floor is covered, not just swept",
          body: "A shop is full of things that cannot get wet. Sheets go down over stock and floor, the wash water is collected, and the panel is refitted before the crew packs up — not left for the owner to finish.",
        },
        {
          title: "The panel is part of the display",
          body: "Customers look up. A clean panel and a clean grille is what a shop gets for the money; a unit that is serviced but still has finger marks on the panel is a job half done.",
        },
      ],
      scopeTitle: "What a shop visit covers",
      scopeIntro:
        "The standard checklist, sized for a small room and finished inside one trading morning.",
      scope: [
        "Filters washed and refitted; grille and panel wiped inside and out.",
        "Indoor coil cleaned — dry on a service, flushed on a wash.",
        "Drain pan cleared and the drain line proved, because a shophouse drain often runs through the unit below.",
        "Outdoor condenser cleaned at the back lane or the ledge, with the isolator off.",
        "Gas pressure and running current checked and recorded.",
        "Stock and floor protected, water removed, machine run on test before the crew leaves.",
      ],
      excludedTitle: "Outside a standard visit",
      excluded: [
        "Ducted and VRV systems in newer mall lots — not work we take.",
        "Electrical work, wiring and DB upgrades — reported, not carried out by us.",
        "Ceiling repairs after a drain leak, which usually belong to the landlord's contractor.",
      ],
      priceTitle: "Where a shop's figures come from",
      priceBody:
        "Per unit, by system and capacity — the same list a house uses. A shop with four units does not reach the bulk ladder, and should not be sold as if it does; the bulk rates start at twenty units, which is a building, not a shop.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Shopfront cassettes: RM 200–230 to service and RM 230–270 to wash, by capacity.",
          key: "cassetteServicing",
        },
        {
          label: "Wall-mounted capacity prices",
          body: "Back-room splits: RM 120 to service and RM 160 to wash at 1.0–1.5 HP, RM 140 and RM 210 at 2.0–2.5 HP.",
          key: "wallMountServicing",
        },
        {
          label: "Full price list",
          body: "Every approved row, including overhaul and installation, if a unit is past a wash.",
          key: "pricing",
        },
        {
          label: "Bulk rates, if a chain grows",
          body: "From twenty units across outlets, the published 20–49 and 50–99 rates apply per unit.",
          key: "bulkServicing",
        },
      ],
      rhythmTitle: "How often a shop needs it",
      rhythm: [
        "A street-front shop with the door open: a service every four months and a wash once a year. A mall lot with the door closed and the AC running all day: every six months is usually enough.",
        "Two moments matter more than the date on the card: before the festive season, when the shop cannot close, and after a renovation, when dust has gone straight through the coil.",
      ],
      faqTitle: "Shop air-cond questions",
      faqs: [
        {
          question: "How much for one cassette in a shop?",
          answer:
            "RM 200 to service a 2.0–2.5 HP cassette and RM 230 for 3.0–3.5 HP; a chemical wash is RM 230 and RM 270. Wall units in the back are RM 120–140 to service.",
        },
        {
          question: "Can you come before we open?",
          answer:
            "Yes, and it is the usual arrangement. A single unit is 60–90 minutes, so a service fits between eight and ten; a wash needs a Monday or a quiet day.",
        },
        {
          question: "Do we qualify for bulk rates?",
          answer:
            "Not with four units. The published bulk ladder starts at twenty units, which is a building. A small shop pays the single-unit rate, and a chain that runs several outlets can reach the ladder across them.",
        },
        {
          question: "Will the unit drip onto stock afterwards?",
          answer:
            "The drain is cleared and proved with water on every visit, precisely because shop stock is what a blocked line ruins. If a line is already partially blocked, we say so rather than washing over it.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Wall-mounted servicing", key: "wallMountServicing" },
        { label: "Shopping mall maintenance", key: "shoppingMallMaintenance" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the unit count and your opening time",
      quoteBody:
        "Tell us how many units, what type and when the shop is empty. You get a fixed price per unit and an hour that does not cost you a customer.",
      bookCta: "Book a shop servicing visit",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Servis Aircond Kedai Runcit",
      description:
        "Servis aircond kedai dan butik untuk satu hingga lima unit: lawatan sebelum buka, cassette di hadapan kedai, stok fesyen dan salun, serta harga mengikut kapasiti.",
      eyebrow: "Segmen · kedai dan butik",
      h1: "Servis aircond kedai, satu hingga lima unit",
      lead: "Kedai ialah kerja komersial terkecil yang ada dan antara yang paling tidak memaafkan: pintu terbuka sepanjang hari, ruangnya kecil, dan kedai yang panas kehilangan jualan tanpa sesiapa berkata apa-apa.",
      intro: [
        "Kebanyakan kedai menggunakan satu cassette di ruang jualan dan satu atau dua unit dinding di belakang, atau tiada langsung. Itu dua hingga lima unit — jauh di bawah dua puluh unit di mana kadar pukal bermula, jadi kedai membayar kadar unit tunggal dan memang sepatutnya: kerja kecil, dan kadar yang diterbitkan itulah kos kerja kecil.",
        "Yang membezakan kedai ialah jadualnya. Kerja dilakukan sebelum buka atau pada hari Isnin yang perlahan; unit mesti dipasang kembali bersih kerana pelanggan akan mendongak melihat panel ketika beratur.",
      ],
      stockTitle: "Apa yang biasanya ada di kedai",
      stockIntro:
        "Tiga susun atur meliputi kebanyakan kedai di rumah kedai, lot pusat beli-belah atau unit berdiri sendiri.",
      stock: [
        {
          title: "Satu cassette di hadapan kedai",
          body: "Cassette 2.0–2.5 HP atau 3.0–3.5 HP di atas ruang jualan, meniup empat arah supaya stok berhampiran dinding tetap mendapat udara. Servis RM 200 atau RM 230; cuci kimia RM 230 atau RM 270. Satu unit, siap dalam 60–90 minit.",
        },
        {
          title: "Unit dinding di belakang",
          body: "Stor, pejabat kecil, ruang mencuba. Biasanya 1.0–1.5 HP, RM 120 untuk servis dan RM 160 untuk cucian. Inilah unit yang rosak secara senyap dan kemudian menitik ke atas stok — masalah lain, dan lebih mahal.",
        },
        {
          title: "Tiada ruang siling, jadi tiada cassette",
          body: "Rumah kedai lama sering mempunyai lantai satu yang padu dan tiada tempat menyembunyikan saliran. Unit dinding di dinding luar ialah jawapan jujur di situ, dan kadar servisnya mencerminkan kerja yang lebih mudah.",
        },
      ],
      workTitle: "Bagaimana kerja dimuatkan dalam waktu perniagaan",
      workIntro:
        "Tiga tabiat menghalang servis sesebuah kedai daripada menelan sehari jualan.",
      work: [
        {
          title: "Sebelum pintu besi dinaikkan",
          body: "Pukul sepuluh pagi ialah waktu paling sunyi bagi kedai dan satu cassette hanya mengambil 60–90 minit. Cucian memerlukan dua hingga tiga jam, jadi ia ditempah pada hari Isnin atau cuti umum, bukan tengah hari Sabtu.",
        },
        {
          title: "Lantai dilapik, bukan sekadar disapu",
          body: "Kedai penuh dengan barang yang tidak boleh basah. Cadar dilapik di atas stok dan lantai, air cucian ditakung, dan panel dipasang kembali sebelum kru berkemas — bukan ditinggalkan untuk pemilik menyiapkannya.",
        },
        {
          title: "Panel itu sebahagian daripada paparan",
          body: "Pelanggan mendongak. Panel dan gril yang bersih itulah yang kedai dapat dengan wangnya; unit yang diservis tetapi panelnya masih berkesan jari ialah kerja yang separuh siap.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan kedai",
      scopeIntro:
        "Senarai semak biasa, bersaiz untuk ruang kecil dan selesai dalam satu pagi perniagaan.",
      scope: [
        "Penapis dibasuh dan dipasang semula; gril dan panel dilap di dalam dan luar.",
        "Gegelung dalam dibersihkan — kering pada servis, dibilas pada cucian.",
        "Dulang takungan dibersihkan dan saluran air dibuktikan, kerana saliran rumah kedai sering melalui unit di bawahnya.",
        "Kondenser luar dibersihkan di lorong belakang atau birai, dengan isolator dimatikan.",
        "Tekanan gas dan arus berjalan diperiksa dan dicatat.",
        "Stok dan lantai dilindungi, air dibuang, mesin diuji sebelum kru beredar.",
      ],
      excludedTitle: "Di luar lawatan standard",
      excluded: [
        "Sistem ducted dan VRV di lot pusat beli-belah baharu — bukan kerja yang kami ambil.",
        "Kerja elektrik, pendawaian dan naik taraf DB — dilaporkan, tidak dilakukan oleh kami.",
        "Pembaikan siling selepas kebocoran saliran, yang biasanya milik kontraktor tuan tanah.",
      ],
      priceTitle: "Dari mana angka kedai datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti — senarai yang sama seperti rumah. Kedai dengan empat unit tidak mencapai tangga pukal, dan tidak sepatutnya dijual seolah-olah mencapainya; kadar pukal bermula pada dua puluh unit, iaitu sebuah bangunan, bukan sebuah kedai.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette hadapan kedai: RM 200–230 untuk servis dan RM 230–270 untuk cucian, mengikut kapasiti.",
          key: "cassetteServicing",
        },
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding bilik belakang: RM 120 untuk servis dan RM 160 untuk cucian pada 1.0–1.5 HP, RM 140 dan RM 210 pada 2.0–2.5 HP.",
          key: "wallMountServicing",
        },
        {
          label: "Senarai harga penuh",
          body: "Setiap baris yang diluluskan, termasuk overhaul dan pemasangan, jika unit sudah melepasi cucian.",
          key: "pricing",
        },
        {
          label: "Kadar pukal, jika rangkaian berkembang",
          body: "Dari dua puluh unit merentas cawangan, kadar 20–49 dan 50–99 yang diterbitkan dikenakan seunit.",
          key: "bulkServicing",
        },
      ],
      rhythmTitle: "Berapa kerap kedai memerlukannya",
      rhythm: [
        "Kedai hadapan jalan dengan pintu terbuka: servis setiap empat bulan dan cucian sekali setahun. Lot pusat beli-belah dengan pintu tertutup dan penghawa dingin berjalan sepanjang hari: setiap enam bulan biasanya memadai.",
        "Dua saat lebih penting daripada tarikh pada kad: sebelum musim perayaan, ketika kedai tidak boleh tutup, dan selepas pengubahsuaian, ketika habuk terus melalui gegelung.",
      ],
      faqTitle: "Soalan aircond kedai",
      faqs: [
        {
          question: "Berapa untuk satu cassette di kedai?",
          answer:
            "RM 200 untuk servis cassette 2.0–2.5 HP dan RM 230 untuk 3.0–3.5 HP; cuci kimia RM 230 dan RM 270. Unit dinding di belakang RM 120–140 untuk servis.",
        },
        {
          question: "Boleh datang sebelum kami buka?",
          answer:
            "Boleh, dan itulah aturan biasa. Satu unit mengambil 60–90 minit, jadi servis muat antara pukul lapan dan sepuluh; cucian memerlukan hari Isnin atau hari yang sunyi.",
        },
        {
          question: "Adakah kami layak untuk kadar pukal?",
          answer:
            "Tidak dengan empat unit. Tangga kadar pukal bermula pada dua puluh unit, iaitu sebuah bangunan. Kedai kecil membayar kadar unit tunggal, dan rangkaian yang mempunyai beberapa cawangan boleh mencapai tangga itu merentas cawangan tersebut.",
        },
        {
          question: "Adakah unit akan menitik ke atas stok selepas itu?",
          answer:
            "Saliran dibersihkan dan dibuktikan dengan air pada setiap lawatan, justeru kerana stok kedai itulah yang dimusnahkan oleh saluran tersumbat. Jika saluran sudah separa tersumbat, kami beritahu dan bukan mencuci di atasnya.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Servis unit dinding", key: "wallMountServicing" },
        {
          label: "Penyelenggaraan pusat beli-belah",
          key: "shoppingMallMaintenance",
        },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar bilangan unit dan waktu buka",
      quoteBody:
        "Beritahu bilangan unit, jenisnya dan bila kedai kosong. Anda akan menerima harga tetap seunit dan satu waktu yang tidak merugikan seorang pelanggan.",
      bookCta: "Tempah lawatan servis kedai",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "店铺空调保养服务",
      description:
        "一到五台机的小店与精品店空调保养：开门前上门、店面卡式机、保护服装与美发店的库存，按匹数计价，不硬套批量价。",
      eyebrow: "场景 · 店铺与精品店",
      h1: "店铺空调保养，一到五台机",
      lead: "店铺是最小的商用活儿，也是最不宽容的那种：门整天开着、空间很小，而一家闷热的店会悄悄丢掉生意，没人会说一句话。",
      intro: [
        "多数店铺在卖场装一台卡式机、后场装一到两台壁挂机，或者干脆没有。也就是两到五台 —— 远不到二十台的批量门槛，所以店铺按单台价付，而且应该如此：活儿小，单台价就是小活的价钱。",
        "店铺真正不同的是时间。活儿排在开门前，或生意清淡的周一；机器装回去必须是干净的，因为顾客排队时会抬头看那块面板。",
      ],
      stockTitle: "店铺通常装的是什么",
      stockIntro: "店屋、商场铺位或独立店面，基本上就是这三种布局。",
      stock: [
        {
          title: "店面上一台卡式机",
          body: "卖场上方 2.0–2.5 匹或 3.0–3.5 匹卡式机，四面出风，靠墙的货架也有风。常规保养 RM 200 或 RM 230，化学清洗 RM 230 或 RM 270。一台，60–90 分钟做完。",
        },
        {
          title: "后场的壁挂机",
          body: "仓库、小办公室、试衣区。多为 1.0–1.5 匹，保养 RM 120、清洗 RM 160。它们坏得安静，然后滴到库存上 —— 那是另一种、也更贵的问题。",
        },
        {
          title: "没有吊顶，就没有卡式机",
          body: "老店屋常常是实心楼板，排水管无处可藏。装在外墙上的壁挂机才是诚实的答案，而它的保养价也反映了活儿更简单。",
        },
      ],
      workTitle: "活儿怎么塞进营业时间",
      workIntro: "三个习惯，让一次保养不至于吃掉一天营业额。",
      work: [
        {
          title: "在卷门拉起之前",
          body: "早上十点是店铺最冷清的时段，一台卡式机 60–90 分钟。化学清洗要两到三小时，所以排在周一或公共假期，而不是周六中午。",
        },
        {
          title: "地面是铺起来，不只是扫一下",
          body: "店里全是不能碰水的东西。布铺在库存和地面上，清洗用水全部接住，面板在班组收工前装回去 —— 不留给店主自己收尾。",
        },
        {
          title: "面板是陈列的一部分",
          body: "顾客会抬头看。干净的面板和格栅，才是这家店花这笔钱买到的东西；机器洗了、面板上还留着指印，就是做了一半。",
        },
      ],
      scopeTitle: "店铺一次上门包含什么",
      scopeIntro: "标准清单，按小空间配时，在一个营业上午内完成。",
      scope: [
        "清洗滤网并装回；面板与格栅内外擦净。",
        "清洗室内蒸发器：常规保养干洗，化学清洗冲净。",
        "清理接水盘并验证排水 —— 店屋的排水常常要穿过楼下那一家。",
        "在后巷或窗台清洗室外冷凝器，作业前断开隔离开关。",
        "检查并记录冷媒压力与运行电流。",
        "保护好库存与地面、带走废水，收工前开机试运行。",
      ],
      excludedTitle: "标准上门之外",
      excluded: [
        "较新商场铺位的风管机与 VRV —— 不是我们接的工程。",
        "电气作业、布线、配电箱升级 —— 记录报告，不由我们施工。",
        "排水漏过后的吊顶修补，通常归业主的承包商。",
      ],
      priceTitle: "店铺的数字从哪里来",
      priceBody:
        "按台、按系统与匹数 —— 和住家用同一份价目表。四台机的店铺够不到批量阶梯，也不该被当成够到了来卖；批量价从二十台起，那是一栋楼，不是一家店。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "店面卡式机：保养 RM 200–230，清洗 RM 230–270，按匹数计。",
          key: "cassetteServicing",
        },
        {
          label: "壁挂机匹数价格",
          body: "后场壁挂机：1.0–1.5 匹保养 RM 120、清洗 RM 160；2.0–2.5 匹 RM 140 与 RM 210。",
          key: "wallMountServicing",
        },
        {
          label: "完整价目表",
          body: "每一条已核准价格，含大修与安装 —— 如果机器已经过了「洗一洗」的阶段。",
          key: "pricing",
        },
        {
          label: "批量价，如果做成连锁",
          body: "跨门店凑满二十台后，适用已公布的 20–49、50–99 每台单价。",
          key: "bulkServicing",
        },
      ],
      rhythmTitle: "店铺多久需要一次",
      rhythm: [
        "门朝街开着的店铺：每四个月一次保养，一年一次化学清洗。商场铺位门关着、空调整天跑：每六个月通常够了。",
        "有两个时点比卡片上的日期更重要：节庆之前 —— 那时候店关不了；装修之后 —— 灰直接穿过了蒸发器。",
      ],
      faqTitle: "店铺空调常见问题",
      faqs: [
        {
          question: "店里一台卡式机多少钱？",
          answer:
            "2.0–2.5 匹保养 RM 200，3.0–3.5 匹 RM 230；化学清洗 RM 230 与 RM 270。后场壁挂机保养 RM 120–140。",
        },
        {
          question: "能赶在开门前来吗？",
          answer:
            "可以，而且这是常规做法。一台机器 60–90 分钟，保养排在八点到十点之间刚好；化学清洗要另约周一或清淡的日子。",
        },
        {
          question: "我们算批量价吗？",
          answer:
            "四台不算。已公布的批量阶梯从二十台起，那规模是一栋楼。小店按单台价付；有多家门市的连锁可以把各店台数合起来进阶梯。",
        },
        {
          question: "做完之后会滴到库存上吗？",
          answer:
            "每次上门都会清理并通水验证排水 —— 正因为被堵的排水管毁掉的是店内库存。如果排水本来就半堵，我们会说，而不是照洗一遍。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "壁挂机保养", key: "wallMountServicing" },
        { label: "购物中心保养", key: "shoppingMallMaintenance" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把台数和开门时间发给我们",
      quoteBody:
        "告诉我们台数、机型，以及店里什么时候是空的。你会拿到每台固定价，和一个不会让你损失客人的时段。",
      bookCta: "预约店铺保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },

  factory: {
    en: {
      title: "Factory Aircond Maintenance",
      description:
        "Factory air-cond maintenance where the load is heat and the constraint is a shutdown window: office blocks and control rooms priced per unit, while ducted plant stays outside what we take.",
      eyebrow: "Segment · factories and workshops",
      h1: "Factory air-cond maintenance, planned around production",
      lead: "In a factory the air-cond is rarely cooling people who are sitting still. It is cooling an office block above the floor, a control room, a QC lab or a rest area — and the machine that matters is the one that stops production when it fails.",
      intro: [
        "Factory work splits in two. The offices, the guardhouse, the canteen and the meeting rooms run ordinary wall splits and cassettes at the published rates. The production floor is usually a different animal: ducted units, air handling units, spot coolers or nothing at all, and that half is not work we take — no rate, no survey.",
        "This page is honest about that split, because a factory is where an over-promising contractor does the most damage. It also covers the practical part nobody enjoys: safety induction, permits, and a shutdown window that exists whether the schedule likes it or not.",
      ],
      stockTitle: "What a factory usually runs",
      stockIntro:
        "Three groups of equipment, and only the first two are priced from the published list.",
      stock: [
        {
          title: "Office and admin blocks",
          body: "Wall splits at 1.0–2.5 HP and cassettes at 2.0–3.5 HP, the same kit as any office. Servicing RM 120–230; chemical wash RM 160–270. This is the part that can be planned a year ahead.",
        },
        {
          title: "Control rooms, QC labs and server rooms",
          body: "Small, critical, and often kept cooler than comfort requires. A wall split here is servicing RM 120–140, and its failure is a production event rather than a comfort complaint — which is why these units get serviced on a fixed date, not when someone notices.",
        },
        {
          title: "The production floor itself",
          body: "Ducted units, air handling units, ceiling-mounted industrial fans, sometimes nothing. Those are outside what we take, and saying so is more useful than a survey fee that ends in the same answer.",
        },
      ],
      workTitle: "How factory work is planned",
      workIntro:
        "Three constraints decide the shape of a factory job, and none of them is the cleaning.",
      work: [
        {
          title: "Safety induction and permits, before the first visit",
          body: "Most plants require an induction, PPE, a permit-to-work and a named supervisor. Sending the documents once and holding them on file is what stops a crew standing at the gate at eight in the morning.",
        },
        {
          title: "A shutdown window, used properly",
          body: "Where a unit serves a control room or a process area, the work happens in a planned stop, not a live one. That means everything on the list for that window is done in that window — the service, the drain, the readings and any small repair worth doing while the plant is down.",
        },
        {
          title: "Heat load is not a servicing problem",
          body: "A floor that is hot at three in the afternoon is a load and ventilation question. Cleaning the coil will not fix it, and saying so costs less than a second visit that does not either.",
        },
      ],
      scopeTitle: "What a factory visit covers",
      scopeIntro:
        "The standard checklist on the units that are priced per unit, plus the readings a plant engineer actually wants.",
      scope: [
        "Filters washed and refitted; casing and blower cleaned.",
        "Indoor coil cleaned, dry on a service and chemically flushed on a wash.",
        "Drain pans cleared and drain lines proved — factory drains often run long and flat.",
        "Cassette pumps and float switches tested where fitted.",
        "Outdoor condensers cleaned where they sit: gantries, roof decks, plant rooms, sometimes with restricted access.",
        "Readings per unit — gas pressure, running current — recorded against a label, not a description.",
      ],
      excludedTitle: "Surveyed and quoted separately",
      excluded: [
        "Ducted systems, air handling units and production-floor plant — not our work.",
        "Chillers, process cooling and anything tied to a machine rather than a room.",
        "Electrical infrastructure, DB work, and structural steel or roof penetrations.",
      ],
      priceTitle: "Where a factory's figures come from",
      priceBody:
        "Per unit for the office, lab and control-room kit — the same published list as everywhere else, with the bulk ladder from twenty units. The production floor is different: it is measured on site, quoted in writing, and never squeezed into a per-unit rate that would not survive the first week.",
      priceLinks: [
        {
          label: "Wall-mounted capacity prices",
          body: "Office and control-room splits: RM 120–170 to service, RM 160–250 to wash, by capacity.",
          key: "wallMountServicing",
        },
        {
          label: "Ceiling cassette capacity prices",
          body: "Admin and meeting-room cassettes: RM 160–340 to service, RM 190–370 to wash.",
          key: "cassetteServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "A plant with twenty or more split units across its offices moves onto the published ladder.",
          key: "bulkServicing",
        },
        {
          label: "Corporate maintenance accounts",
          body: "For groups running several plants, with one contact, one invoice and a record per site.",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "How often a factory needs it",
      rhythm: [
        "Offices and control rooms: a service every four months, more often in a plant with airborne dust or metal fines, because a loaded filter is a loaded coil within a season. Admin cassettes: every four to six months.",
        "Line the servicing calendar up with the shutdown calendar that already exists. A factory that services during planned stops pays for cleaning; one that services during breakdowns pays for both cleaning and lost output.",
      ],
      faqTitle: "Factory air-cond questions",
      faqs: [
        {
          question: "Do you service ducted units on the production floor?",
          answer:
            "No. Ducted systems, air handling units and plant of that kind are outside what we take, and there is no survey fee to find that out — we say it on the phone. Wall units and cassettes on the production floor and in the offices we do service, at the published rates.",
        },
        {
          question: "Can your crew work inside a plant with permits?",
          answer:
            "Yes — induction, PPE, permit-to-work and a named supervisor are all normal for us. Send the requirements once and they stay on file for the account.",
        },
        {
          question: "Do you work during shutdowns?",
          answer:
            "That is often the only sensible window. We plan the unit list for the stop in advance so everything that needs the plant down is done while it is down.",
        },
        {
          question: "The floor is still hot after servicing — why?",
          answer:
            "Because heat load is not a cleaning problem. If the plant is under-capacity, poorly ventilated or full of heat-generating equipment, a clean coil cannot fix it, and we will say so rather than book another wash.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        {
          label: "Corporate air-cond maintenance",
          key: "corporateMaintenance",
        },
        { label: "Bulk air-cond servicing", key: "bulkServicing" },
        { label: "Warehouse maintenance", key: "warehouseMaintenance" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the plant layout and the shutdown calendar",
      quoteBody:
        "Tell us what runs in the offices and what runs on the floor, and when the plant stands still. You get a per-unit figure for the offices and a surveyed figure for the floor.",
      bookCta: "Book a factory survey",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Penyelenggaraan Aircond Kilang",
      description:
        "Penyelenggaraan aircond kilang di mana bebannya haba dan kekangannya tetingkap henti operasi: blok pejabat dan bilik kawalan dinilai seunit, manakala loji ducted kekal di luar apa yang kami ambil.",
      eyebrow: "Segmen · kilang dan bengkel",
      h1: "Penyelenggaraan aircond kilang, dirancang mengikut pengeluaran",
      lead: "Di kilang, aircond jarang menyejukkan orang yang duduk diam. Ia menyejukkan blok pejabat di atas lantai pengeluaran, bilik kawalan, makmal QC atau ruang rehat — dan mesin yang penting ialah yang menghentikan pengeluaran apabila ia rosak.",
      intro: [
        "Kerja kilang terbahagi dua. Pejabat, pondok pengawal, kantin dan bilik mesyuarat menggunakan unit dinding dan cassette biasa pada kadar yang diterbitkan. Lantai pengeluaran biasanya lain: unit ducted, unit pengendalian udara, penyejuk setempat atau tiada langsung, dan separuh itu bukan kerja yang kami ambil — tiada kadar, tiada tinjauan.",
        "Halaman ini jujur tentang pembahagian itu, kerana kilang ialah tempat kontraktor yang terlalu berjanji paling banyak merosakkan. Ia juga merangkumi bahagian praktikal yang tiada siapa suka: induksi keselamatan, permit, dan tetingkap henti operasi yang wujud sama ada jadual suka atau tidak.",
      ],
      stockTitle: "Apa yang biasanya ada di kilang",
      stockIntro:
        "Tiga kumpulan peralatan, dan hanya dua yang pertama dinilai daripada senarai yang diterbitkan.",
      stock: [
        {
          title: "Blok pejabat dan pentadbiran",
          body: "Unit dinding 1.0–2.5 HP dan cassette 2.0–3.5 HP, kelengkapan yang sama seperti pejabat biasa. Servis RM 120–230; cuci kimia RM 160–270. Inilah bahagian yang boleh dirancang setahun lebih awal.",
        },
        {
          title: "Bilik kawalan, makmal QC dan bilik pelayan",
          body: "Kecil, kritikal, dan selalunya dikekalkan lebih sejuk daripada keperluan keselesaan. Unit dinding di sini RM 120–140 untuk servis, dan kegagalannya ialah peristiwa pengeluaran, bukan aduan keselesaan — sebab itu unit ini diservis pada tarikh tetap, bukan apabila ada orang perasan.",
        },
        {
          title: "Lantai pengeluaran itu sendiri",
          body: "Unit ducted, unit pengendalian udara, kipas industri siling, kadang-kadang tiada. Itu di luar apa yang kami ambil, dan berkata begitu lebih berguna daripada bayaran tinjauan yang berakhir dengan jawapan yang sama.",
        },
      ],
      workTitle: "Bagaimana kerja kilang dirancang",
      workIntro:
        "Tiga kekangan menentukan bentuk kerja kilang, dan tiada satu pun daripadanya ialah pencucian.",
      work: [
        {
          title: "Induksi keselamatan dan permit, sebelum lawatan pertama",
          body: "Kebanyakan loji memerlukan induksi, PPE, permit kerja dan penyelia yang dinamakan. Menghantar dokumen sekali dan menyimpannya dalam fail itulah yang menghalang kru berdiri di pintu pagar pada pukul lapan pagi.",
        },
        {
          title: "Tetingkap henti operasi, digunakan sepenuhnya",
          body: "Jika unit melayani bilik kawalan atau kawasan proses, kerja dilakukan dalam henti yang dirancang, bukan yang sedang berjalan. Ini bermakna semua yang ada dalam senarai tetingkap itu disiapkan dalam tetingkap itu — servis, saliran, bacaan dan pembaikan kecil yang berbaloi dibuat semasa loji berhenti.",
        },
        {
          title: "Beban haba bukan masalah servis",
          body: "Lantai yang panas pada pukul tiga petang ialah persoalan beban dan pengudaraan. Mencuci gegelung tidak akan menyelesaikannya, dan menyatakan begitu lebih murah daripada lawatan kedua yang juga tidak menyelesaikannya.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan kilang",
      scopeIntro:
        "Senarai semak biasa pada unit yang dinilai seunit, serta bacaan yang benar-benar diperlukan jurutera loji.",
      scope: [
        "Penapis dibasuh dan dipasang semula; selongsong dan blower dibersihkan.",
        "Gegelung dalam dibersihkan, kering pada servis dan dibilas kimia pada cucian.",
        "Dulang takungan dibersihkan dan saluran dibuktikan — saliran kilang sering panjang dan mendatar.",
        "Pam cassette dan suis apungan diuji jika dipasang.",
        "Kondenser luar dibersihkan di tempatnya: gantri, dek bumbung, bilik loji, kadang-kadang dengan akses terhad.",
        "Bacaan seunit — tekanan gas, arus berjalan — dicatat pada label, bukan pada keterangan.",
      ],
      excludedTitle: "Ditinjau dan disebut harga berasingan",
      excluded: [
        "Sistem ducted, unit pengendalian udara dan loji lantai pengeluaran — bukan kerja kami.",
        "Chiller, penyejukan proses dan apa-apa yang terikat pada mesin dan bukan pada bilik.",
        "Infrastruktur elektrik, kerja DB, dan keluli struktur atau penembusan bumbung.",
      ],
      priceTitle: "Dari mana angka kilang datang",
      priceBody:
        "Seunit untuk kelengkapan pejabat, makmal dan bilik kawalan — senarai yang sama seperti di tempat lain, dengan tangga pukal dari dua puluh unit. Lantai pengeluaran berbeza: ia diukur di tapak, disebut harga secara bertulis, dan tidak pernah dimampatkan ke dalam kadar seunit yang tidak akan bertahan seminggu.",
      priceLinks: [
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding pejabat dan bilik kawalan: RM 120–170 untuk servis, RM 160–250 untuk cucian, mengikut kapasiti.",
          key: "wallMountServicing",
        },
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette pentadbiran dan bilik mesyuarat: RM 160–340 untuk servis, RM 190–370 untuk cucian.",
          key: "cassetteServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Loji dengan dua puluh unit dinding atau lebih di pejabatnya beralih ke tangga yang diterbitkan.",
          key: "bulkServicing",
        },
        {
          label: "Akaun penyelenggaraan korporat",
          body: "Untuk kumpulan yang mengendalikan beberapa loji, dengan satu kenalan, satu invois dan rekod setiap tapak.",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "Berapa kerap kilang memerlukannya",
      rhythm: [
        "Pejabat dan bilik kawalan: servis setiap empat bulan, lebih kerap di loji berdebu atau berhabuk logam, kerana penapis yang sarat menjadi gegelung yang sarat dalam satu musim. Cassette pentadbiran: setiap empat hingga enam bulan.",
        "Selaraskan kalendar servis dengan kalendar henti operasi yang sudah ada. Kilang yang menservis semasa henti terancang membayar untuk pencucian; yang menservis semasa kerosakan membayar pencucian dan output yang hilang.",
      ],
      faqTitle: "Soalan aircond kilang",
      faqs: [
        {
          question: "Adakah unit ducted di lantai pengeluaran diservis?",
          answer:
            "Tidak. Sistem ducted, unit pengendalian udara dan loji seumpamanya di luar apa yang kami ambil, dan tiada bayaran tinjauan untuk mengetahui perkara itu — kami berkata begitu di telefon. Unit dinding dan cassette di lantai pengeluaran serta pejabat kami servis, pada kadar yang diterbitkan.",
        },
        {
          question: "Boleh kru bekerja di dalam loji dengan permit?",
          answer:
            "Boleh — induksi, PPE, permit kerja dan penyelia yang dinamakan semuanya biasa bagi kami. Hantar keperluan sekali dan ia kekal dalam fail akaun.",
        },
        {
          question: "Adakah kerja semasa henti operasi?",
          answer:
            "Selalunya itulah satu-satunya tetingkap yang masuk akal. Kami merancang senarai unit untuk henti itu lebih awal supaya semua yang memerlukan loji berhenti disiapkan ketika ia berhenti.",
        },
        {
          question: "Lantai masih panas selepas servis — mengapa?",
          answer:
            "Kerana beban haba bukan masalah pencucian. Jika loji kurang kapasiti, pengudaraan lemah atau penuh peralatan penghasil haba, gegelung bersih tidak dapat menyelesaikannya, dan kami akan berkata begitu daripada menempah cucian lain.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        {
          label: "Penyelenggaraan aircond korporat",
          key: "corporateMaintenance",
        },
        { label: "Servis aircond pukal", key: "bulkServicing" },
        { label: "Penyelenggaraan gudang", key: "warehouseMaintenance" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar susun atur loji dan kalendar henti",
      quoteBody:
        "Beritahu apa yang berjalan di pejabat dan apa yang berjalan di lantai, dan bila loji berhenti. Anda akan menerima angka seunit untuk pejabat dan angka bertinjau untuk lantai.",
      bookCta: "Tempah tinjauan kilang",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "工厂空调保养服务",
      description:
        "工厂空调保养：负荷来自热量、限制来自停机窗口 —— 办公区与控制室按单价计价，风管机组则不在我们承接的范围内。",
      eyebrow: "场景 · 工厂与车间",
      h1: "工厂空调保养，按生产节奏安排",
      lead: "在工厂里，空调很少是在吹坐着不动的人。它吹的是生产线楼上的办公区、控制室、QC 实验室或休息区 —— 而真正要紧的是那台一坏就让生产停下来的机器。",
      intro: [
        "工厂的活儿分两种。办公区、保安亭、食堂和会议室用普通的壁挂机与天花机，按已公布单价计价。生产车间是另一回事：风管机组、空调箱、局部冷风机，或者干脆没有 —— 这一半不是我们接的活：没有单价，也不做勘查。",
        "这一页把这个分界讲清楚，因为工厂正是「什么都能接」的承包商最容易出事的地方。它也讲那些没人爱听的实际部分：安全培训、作业许可，以及一个不管排期乐不乐意的停机窗口。",
      ],
      stockTitle: "工厂通常装的是什么",
      stockIntro: "三类设备，只有前两类按已公布价目表计价。",
      stock: [
        {
          title: "办公与行政楼",
          body: "1.0–2.5 匹壁挂机与 2.0–3.5 匹卡式机，和普通办公室一样的配置。保养 RM 120–230，化学清洗 RM 160–270。这一块可以提前一年排。",
        },
        {
          title: "控制室、QC 实验室与机房",
          body: "面积小、关键，而且通常比舒适温度更低。这里的壁挂机保养 RM 120–140，它坏了是生产事件，不是舒适度投诉 —— 所以这些机器按固定日期做，不是等人发现。",
        },
        {
          title: "生产车间本身",
          body: "风管机组、空调箱、工业吊扇，有时什么都没有。这些不在我们承接的范围内，直说比收一笔勘查费、最后给同一个答案更有用。",
        },
      ],
      workTitle: "工厂的活儿怎么排",
      workIntro: "三个限制决定工厂作业的形状，而没有一个跟清洗有关。",
      work: [
        {
          title: "安全培训与作业许可，在第一次上门之前",
          body: "多数厂区要求入场培训、劳保用品、作业许可和一位具名主管。文件一次交齐存档，班组才不会在早上八点站在大门口。",
        },
        {
          title: "停机窗口要用足",
          body: "如果这台机器服务的是控制室或工艺区，活儿就得排在计划停机里，不是带病运行的时候。这意味着该窗口清单上的每一项都在窗口内做完 —— 保养、排水、读数，以及趁停机顺手值得做的小修。",
        },
        {
          title: "热负荷不是保养问题",
          body: "下午三点还热的车间，是负荷与通风的问题。洗蒸发器解决不了，直说也比再来一次同样解决不了的复查便宜。",
        },
      ],
      scopeTitle: "工厂一次上门包含什么",
      scopeIntro:
        "在按台计价的那批机器上执行标准清单，外加厂务工程师真正想要的读数。",
      scope: [
        "清洗滤网并装回；清理外壳与风轮。",
        "清洗室内蒸发器：常规保养干洗，化学清洗冲净。",
        "清理接水盘并验证排水 —— 工厂排水管常常又长又平。",
        "有装水泵与浮子开关的卡式机，逐台测试。",
        "在机器原位清洗室外冷凝器：管架、屋面、机房，有时进出受限。",
        "逐台读数 —— 冷媒压力、运行电流 —— 记在机器编号上，而不是记在某段描述上。",
      ],
      excludedTitle: "单独勘查报价",
      excluded: [
        "生产车间的风管系统、空调箱与车间设备 —— 不是我们的活。",
        "冷水机组、工艺冷却，以及一切跟着机器而不是跟着房间走的设备。",
        "电气基础设施、配电箱作业，以及钢结构或屋面开孔。",
      ],
      priceTitle: "工厂的数字从哪里来",
      priceBody:
        "办公、实验室与控制室的机器按台计价 —— 与其他页面同一份已公布价目表，二十台起进批量阶梯。生产车间不一样：现场量、书面报价，绝不硬塞进一个连第一周都撑不过的单台价里。",
      priceLinks: [
        {
          label: "壁挂机匹数价格",
          body: "办公区与控制室壁挂机：按匹数保养 RM 120–170，清洗 RM 160–250。",
          key: "wallMountServicing",
        },
        {
          label: "天花卡式机匹数价格",
          body: "行政与会议室卡式机：保养 RM 160–340，清洗 RM 190–370。",
          key: "cassetteServicing",
        },
        {
          label: "20 台起的批量价",
          body: "办公区凑满二十台分体机后，进入已公布的批量阶梯。",
          key: "bulkServicing",
        },
        {
          label: "企业维护账户",
          body: "管理多个厂区的集团，一位联系人、一张发票，每个场地一份记录。",
          key: "corporateMaintenance",
        },
      ],
      rhythmTitle: "工厂多久需要一次",
      rhythm: [
        "办公区与控制室：每四个月一次；粉尘或金属屑多的厂区更勤，因为一个季度里，滤网吃满就等于蒸发器吃满。行政卡式机：每四到六个月。",
        "把保养日历对齐到本来就存在的停机日历上。在计划停机时做保养的工厂，只为清洗付钱；在故障时做保养的，清洗和停产损失都要付。",
      ],
      faqTitle: "工厂空调常见问题",
      faqs: [
        {
          question: "生产车间的风管机你们做吗？",
          answer:
            "不做。风管系统、空调箱这类设备不在我们承接的范围内，也不必付勘查费才知道 —— 电话里就说。生产车间和办公区里的壁挂机、天花机我们做，按公布单价。",
        },
        {
          question: "班组能按厂区规定带证作业吗？",
          answer:
            "可以 —— 入场培训、劳保用品、作业许可与具名主管，对我们都是常规。要求一次性发给我们，会留在账户档案里。",
        },
        {
          question: "停机时能安排吗？",
          answer:
            "那往往也是唯一合理的窗口。我们会提前排好停机窗口的机器清单，让所有需要停机的项目在一次停机里完成。",
        },
        {
          question: "保养完车间还是热，为什么？",
          answer:
            "因为热负荷不是清洗能解决的问题。设备容量不足、通风不良，或满是发热设备，干净的蒸发器也救不回来；我们会直说，而不是再卖一次清洗。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "企业空调维护", key: "corporateMaintenance" },
        { label: "空调批量服务", key: "bulkServicing" },
        { label: "仓库保养", key: "warehouseMaintenance" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把厂区布局和停机日历发给我们",
      quoteBody:
        "告诉我们办公区装什么、车间跑什么，以及厂区什么时候停。办公区给你每台价格，车间给你勘查后的数字。",
      bookCta: "预约工厂勘查",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },

  warehouse: {
    en: {
      title: "Warehouse Aircond Maintenance",
      description:
        "Warehouse air-cond maintenance told honestly: high ceilings, spot cooling reality, office and mezzanine units priced per unit, ducted and VRV outside what we take.",
      eyebrow: "Segment · warehouses and logistics",
      h1: "Warehouse air-cond maintenance, and what cooling a warehouse actually means",
      lead: "Most warehouses are not air-conditioned, and the ones that are usually cool a small part of the floor: an office pod, a mezzanine, a dispatch desk. This page is about that reality rather than about selling cooling to a 12-metre ceiling.",
      intro: [
        "A 10,000 square metre warehouse loses more cooling through the roof and the loading doors than any split unit can replace. What people actually buy is spot cooling: a cassette over the packing bench, wall splits in the office and the mezzanine, and a unit in the security room that must not fail.",
        "So the honest list is short. Those units are serviced at the published rates. Ducted systems, air handling units and VRV are outside what we take — we decline them rather than survey them. And if a warehouse operator is being told a split unit will cool the racking, this page is the argument against it.",
      ],
      stockTitle: "What a warehouse actually runs",
      stockIntro:
        "Three patterns, and the first is the one that matters most to operations.",
      stock: [
        {
          title: "Office pods and dispatch desks",
          body: "Wall splits at 1.0–2.5 HP and a cassette or two, exactly like an office. Servicing RM 120–230; chemical wash RM 160–270. This is the kit that keeps the people who run the warehouse comfortable.",
        },
        {
          title: "Mezzanines and packing areas",
          body: "Often a cassette at 2.0–3.5 HP trying to cover an open-sided mezzanine. It works when the space is enclosed and fails when it is not — a point worth settling before anyone buys a bigger unit.",
        },
        {
          title: "Security and server rooms",
          body: "One unit, small, and the only one whose failure stops everything: gate systems, cameras, the WMS. Serviced on a fixed date, not on a complaint.",
        },
      ],
      workTitle: "How warehouse work is planned",
      workIntro:
        "Three practicalities, all of which turn up on the first visit if nobody plans them.",
      work: [
        {
          title: "Access to height, agreed",
          body: "A cassette at eight metres needs a scissor lift or a proper platform. That is arranged with the site, not improvised with a ladder, and it changes the shape of the day rather than the price of the unit.",
        },
        {
          title: "Loading bay and gate times",
          body: "Warehouses move freight on a schedule. The van needs a gate slot, and the crew needs a route through the racking that does not cross a forklift lane during peak dispatch.",
        },
        {
          title: "Dust is the real load",
          body: "Cardboard, shrink wrap and outside air mean filters load faster than in an office. A four-month service on a warehouse office can need filter washing in between — cheap, and it keeps the coil out of trouble.",
        },
      ],
      scopeTitle: "What a warehouse visit covers",
      scopeIntro:
        "The standard checklist on the units that are priced per unit, with height access built into the plan.",
      scope: [
        "Filters washed and refitted; casing and blower cleaned.",
        "Indoor coil cleaned — dry on a service, chemically flushed on a wash.",
        "Drain pans cleared and drain lines proved; long horizontal runs are checked for fall.",
        "Cassette pumps and float switches tested where fitted.",
        "Outdoor condensers cleaned where they stand, often on a roof deck or against a wall in full sun.",
        "Readings recorded per unit, and any unit that cannot cope with its space identified as a sizing problem, not a cleaning one.",
      ],
      excludedTitle: "Not offered, and said plainly",
      excluded: [
        "Whole-warehouse cooling — a split unit cannot do it, and we will not pretend otherwise.",
        "Ducted, air handling and VRV systems on the main floor — declined, not quoted.",
        "Cold rooms, freezer panels and process refrigeration — a specialist trade, not ours.",
      ],
      priceTitle: "Where a warehouse's figures come from",
      priceBody:
        "Per unit, by system and capacity, from the same published list. A warehouse rarely reaches twenty units, so the single-unit rate applies — unless the operator runs several sites, where the bulk ladder can apply across them.",
      priceLinks: [
        {
          label: "Wall-mounted capacity prices",
          body: "Office and gatehouse splits: RM 120–170 to service, RM 160–250 to wash, by capacity.",
          key: "wallMountServicing",
        },
        {
          label: "Ceiling cassette capacity prices",
          body: "Packing-area and mezzanine cassettes: RM 160–340 to service, RM 190–370 to wash.",
          key: "cassetteServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "Where an operator runs several sites, the published 20–49 and 50–99 rates apply per unit.",
          key: "bulkServicing",
        },
        {
          label: "Full price list",
          body: "Every approved row, including installation, if a mezzanine is being enclosed and needs a unit.",
          key: "pricing",
        },
      ],
      rhythmTitle: "How often a warehouse needs it",
      rhythm: [
        "Office pods and mezzanines in daily use: a service every four months and a wash once a year, with filter washing in between. A security room unit: every four months, because its failure is not a comfort issue.",
        "Book around peak season rather than in it. December and the festive peaks are when a warehouse cannot have a crew in the aisle, and January is when the dust has settled.",
      ],
      faqTitle: "Warehouse air-cond questions",
      faqs: [
        {
          question: "Can you cool the whole warehouse?",
          answer:
            "With split units, no — and anyone who says yes is selling you a unit that will run all day and still lose. Spot cooling over work areas is what works, and what we will quote.",
        },
        {
          question: "Do you work at height?",
          answer:
            "Yes, with a scissor lift or platform arranged through the site. That is planned on the survey, not improvised on the day, and it is part of how the visit is scheduled.",
        },
        {
          question: "What about the cold room?",
          answer:
            "Cold rooms and freezer panels are a specialist refrigeration trade. We do not service them, and we would rather say so than send a crew that has never worked on one.",
        },
        {
          question: "The mezzanine is still warm — can a bigger unit fix it?",
          answer:
            "Only if the mezzanine is enclosed. An open side means the cool air leaves as fast as it is made; the fix is screening or a different layout, not a larger unit.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Factory maintenance", key: "factoryMaintenance" },
        { label: "Wall-mounted servicing", key: "wallMountServicing" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the layout and where people actually work",
      quoteBody:
        "Tell us what is enclosed, where the desks and benches are, and how high the units sit. You get a per-unit figure and an honest answer about what a split unit can and cannot do.",
      bookCta: "Book a warehouse visit",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Penyelenggaraan Aircond Gudang",
      description:
        "Penyelenggaraan aircond gudang secara jujur: siling tinggi, realiti penyejukan setempat, unit pejabat dan mezanin dinilai seunit, ducted dan VRV di luar apa yang kami ambil.",
      eyebrow: "Segmen · gudang dan logistik",
      h1: "Penyelenggaraan aircond gudang, dan apa ertinya menyejukkan gudang",
      lead: "Kebanyakan gudang tidak berhawa dingin, dan yang berhawa dingin biasanya menyejukkan sebahagian kecil lantai: petak pejabat, mezanin, meja penghantaran. Halaman ini tentang realiti itu, bukan tentang menjual penyejukan untuk siling dua belas meter.",
      intro: [
        "Gudang 10,000 meter persegi kehilangan lebih banyak penyejukan melalui bumbung dan pintu punggah daripada yang boleh diganti oleh mana-mana unit pisah. Yang orang sebenarnya beli ialah penyejukan setempat: cassette di atas meja pembungkusan, unit dinding di pejabat dan mezanin, dan satu unit di bilik keselamatan yang tidak boleh rosak.",
        "Jadi senarai jujurnya pendek. Unit itu diservis pada kadar yang diterbitkan. Sistem ducted, unit pengendalian udara dan VRV di luar apa yang kami ambil — kami menolaknya dan bukan meninjaunya. Dan jika pengendali gudang diberitahu bahawa satu unit pisah akan menyejukkan rak, halaman ini ialah hujah menentangnya.",
      ],
      stockTitle: "Apa yang sebenarnya ada di gudang",
      stockIntro: "Tiga corak, dan yang pertama paling penting bagi operasi.",
      stock: [
        {
          title: "Petak pejabat dan meja penghantaran",
          body: "Unit dinding 1.0–2.5 HP dan satu dua cassette, sama seperti pejabat. Servis RM 120–230; cuci kimia RM 160–270. Inilah kelengkapan yang menjaga keselesaan orang yang mengendalikan gudang.",
        },
        {
          title: "Mezanin dan kawasan pembungkusan",
          body: "Selalunya cassette 2.0–3.5 HP cuba meliputi mezanin terbuka. Ia berkesan apabila ruang tertutup dan gagal apabila tidak — perkara yang wajar diselesaikan sebelum sesiapa membeli unit lebih besar.",
        },
        {
          title: "Bilik keselamatan dan pelayan",
          body: "Satu unit, kecil, dan satu-satunya yang kegagalannya menghentikan semuanya: sistem pagar, kamera, WMS. Diservis pada tarikh tetap, bukan pada aduan.",
        },
      ],
      workTitle: "Bagaimana kerja gudang dirancang",
      workIntro:
        "Tiga perkara praktikal, semuanya muncul pada lawatan pertama jika tiada siapa merancangnya.",
      work: [
        {
          title: "Akses ke ketinggian, dipersetujui",
          body: "Cassette pada lapan meter memerlukan scissor lift atau platform yang betul. Itu diatur dengan tapak, bukan diimprovisasi dengan tangga, dan ia mengubah bentuk hari itu dan bukan harga unit.",
        },
        {
          title: "Tempat punggah dan waktu pagar",
          body: "Gudang menggerakkan kargo mengikut jadual. Van memerlukan slot pagar, dan kru memerlukan laluan melalui rak yang tidak melintasi lorong forklift semasa penghantaran puncak.",
        },
        {
          title: "Habuk ialah beban sebenar",
          body: "Kadbod, plastik bungkus dan udara luar menyebabkan penapis lebih cepat sarat daripada di pejabat. Servis setiap empat bulan di pejabat gudang mungkin memerlukan basuh penapis di antaranya — murah, dan ia menjaga gegelung.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan gudang",
      scopeIntro:
        "Senarai semak biasa pada unit yang dinilai seunit, dengan akses ketinggian dimasukkan dalam pelan.",
      scope: [
        "Penapis dibasuh dan dipasang semula; selongsong dan blower dibersihkan.",
        "Gegelung dalam dibersihkan — kering pada servis, dibilas kimia pada cucian.",
        "Dulang takungan dibersihkan dan saluran dibuktikan; laluan mendatar yang panjang diperiksa kejatuhannya.",
        "Pam cassette dan suis apungan diuji jika dipasang.",
        "Kondenser luar dibersihkan di tempatnya, selalunya di dek bumbung atau menentang dinding dalam matahari penuh.",
        "Bacaan dicatat seunit, dan mana-mana unit yang tidak mampu menampung ruangnya dikenal pasti sebagai masalah saiz, bukan masalah pencucian.",
      ],
      excludedTitle: "Tidak ditawarkan, dan dinyatakan terus",
      excluded: [
        "Penyejukan seluruh gudang — unit pisah tidak mampu, dan kami tidak akan berpura-pura sebaliknya.",
        "Sistem ducted, pengendalian udara dan VRV di lantai utama — ditolak, bukan disebut harga.",
        "Bilik sejuk, panel penyejuk beku dan penyejukan proses — bidang pakar, bukan kami.",
      ],
      priceTitle: "Dari mana angka gudang datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, daripada senarai yang diterbitkan. Gudang jarang mencapai dua puluh unit, jadi kadar unit tunggal terpakai — kecuali pengendali mempunyai beberapa tapak, di mana tangga pukal boleh terpakai merentasnya.",
      priceLinks: [
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding pejabat dan pondok pagar: RM 120–170 untuk servis, RM 160–250 untuk cucian, mengikut kapasiti.",
          key: "wallMountServicing",
        },
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette kawasan pembungkusan dan mezanin: RM 160–340 untuk servis, RM 190–370 untuk cucian.",
          key: "cassetteServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Jika pengendali mempunyai beberapa tapak, kadar 20–49 dan 50–99 yang diterbitkan dikenakan seunit.",
          key: "bulkServicing",
        },
        {
          label: "Senarai harga penuh",
          body: "Setiap baris yang diluluskan, termasuk pemasangan, jika mezanin hendak ditutup dan memerlukan unit.",
          key: "pricing",
        },
      ],
      rhythmTitle: "Berapa kerap gudang memerlukannya",
      rhythm: [
        "Petak pejabat dan mezanin yang digunakan setiap hari: servis setiap empat bulan dan cucian sekali setahun, dengan basuh penapis di antaranya. Unit bilik keselamatan: setiap empat bulan, kerana kegagalannya bukan soal keselesaan.",
        "Tempah di sekeliling musim puncak, bukan di dalamnya. Disember dan puncak perayaan ialah waktu gudang tidak boleh ada kru di lorong, dan Januari ialah waktu habuk sudah reda.",
      ],
      faqTitle: "Soalan aircond gudang",
      faqs: [
        {
          question: "Boleh sejukkan seluruh gudang?",
          answer:
            "Dengan unit pisah, tidak — dan sesiapa yang berkata boleh sedang menjual unit yang akan berjalan sepanjang hari dan masih kalah. Penyejukan setempat di kawasan kerja itulah yang berkesan, dan itulah yang kami sebut harga.",
        },
        {
          question: "Adakah kerja pada ketinggian?",
          answer:
            "Ya, dengan scissor lift atau platform yang diatur melalui tapak. Itu dirancang semasa tinjauan, bukan diimprovisasi pada hari itu, dan ia sebahagian daripada cara lawatan dijadualkan.",
        },
        {
          question: "Bagaimana dengan bilik sejuk?",
          answer:
            "Bilik sejuk dan panel penyejuk beku ialah bidang penyejukan pakar. Kami tidak menyervisnya, dan lebih baik berkata begitu daripada menghantar kru yang tidak pernah mengendalikannya.",
        },
        {
          question:
            "Mezanin masih panas — boleh unit lebih besar menyelesaikannya?",
          answer:
            "Hanya jika mezanin itu tertutup. Bahagian terbuka bermakna udara sejuk keluar sepantas ia dihasilkan; penyelesaiannya ialah skrin atau susun atur berbeza, bukan unit lebih besar.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Penyelenggaraan kilang", key: "factoryMaintenance" },
        { label: "Servis unit dinding", key: "wallMountServicing" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar susun atur dan tempat orang sebenarnya bekerja",
      quoteBody:
        "Beritahu apa yang tertutup, di mana meja dan meja kerja berada, dan setinggi mana unit dipasang. Anda akan menerima angka seunit dan jawapan jujur tentang apa yang unit pisah boleh dan tidak boleh lakukan.",
      bookCta: "Tempah lawatan gudang",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "仓库空调保养服务",
      description:
        "实话实说的仓库空调保养：层高很高、局部降温才是现实，办公与夹层机器按台计价，风管机与 VRV 不在我们承接的范围内。",
      eyebrow: "场景 · 仓库与物流",
      h1: "仓库空调保养，以及「给仓库降温」到底是什么意思",
      lead: "多数仓库根本没有空调；有空调的，通常也只管一小块地方：一个办公隔间、一层夹层、一张发货台。这一页讲的是这个现实，而不是把降温卖给十二米高的屋面。",
      intro: [
        "一万平方米的仓库，从屋面和卸货门跑掉的冷量，没有任何分体机补得回来。人们真正买的其实是局部降温：打包台上方一台卡式机、办公区和夹层几台壁挂机，还有保安室里那台绝不能坏的机器。",
        "所以诚实的清单很短。这些机器按已公布单价保养。风管系统、空调箱与 VRV 不在我们承接的范围内 —— 我们直接谢绝，不做勘查。如果有人告诉仓库经营者「一台分体机就能吹凉货架」，这一页就是反对它的理由。",
      ],
      stockTitle: "仓库里实际装的是什么",
      stockIntro: "三种情况，第一种对运营最重要。",
      stock: [
        {
          title: "办公隔间与发货台",
          body: "1.0–2.5 匹壁挂机，加一两台卡式机，和办公室一样。保养 RM 120–230，化学清洗 RM 160–270。这才是让管仓库的人坐得住的那批设备。",
        },
        {
          title: "夹层与打包区",
          body: "常见是用一台 2.0–3.5 匹卡式机去管一侧敞开的夹层。空间封闭时它有用，敞开时它没用 —— 这件事应该在有人买更大的机器之前先解决。",
        },
        {
          title: "保安室与机房",
          body: "一台、面积小，却是唯一一台坏了会停掉全部东西的机器：道闸、监控、WMS。按固定日期保养，不等投诉。",
        },
      ],
      workTitle: "仓库作业怎么排",
      workIntro: "三件实务。没人提前规划的话，三件都会在第一次上门时一起出现。",
      work: [
        {
          title: "高处怎么上去，事先谈好",
          body: "八米高的卡式机要剪叉车或像话的平台。这是跟场地协调出来的，不是拿把梯子凑合；它改变的是那一天的排法，而不是那台机器的价钱。",
        },
        {
          title: "卸货位与道闸时段",
          body: "仓库的货按点走。货车要一个道闸时段，班组要一条不横穿叉车通道、也不撞上发货高峰的路线。",
        },
        {
          title: "灰才是真正的负荷",
          body: "纸箱、缠绕膜和室外空气，让滤网比办公室更快吃满。仓库办公区的四个月保养，中间可能需要自己洗一次滤网 —— 便宜，而且能让蒸发器不出事。",
        },
      ],
      scopeTitle: "仓库一次上门包含什么",
      scopeIntro: "按台计价的那批机器执行标准清单，高处进出写进方案。",
      scope: [
        "清洗滤网并装回；清理外壳与风轮。",
        "清洗室内蒸发器：常规保养干洗，化学清洗冲净。",
        "清理接水盘并验证排水；长距离水平管要检查坡度。",
        "有装水泵与浮子开关的卡式机，逐台测试。",
        "在机器原位清洗室外冷凝器，常在屋面或整天暴晒的墙边。",
        "逐台记录读数；如果某台确实带不动它的空间，会明确写成「选型问题」，而不是「没洗干净」。",
      ],
      excludedTitle: "不做，就直说",
      excluded: [
        "整仓降温 —— 分体机做不到，我们不会顺着说可以。",
        "主仓区的风管、空调箱与 VRV —— 直接谢绝，不报价。",
        "冷库、冻库板与工艺制冷 —— 专业制冷工种，不是我们。",
      ],
      priceTitle: "仓库的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，来自同一份已公布价目表。仓库很少凑到二十台，所以按单台价 —— 除非一家经营者管多个场地，那就可以跨场地进批量阶梯。",
      priceLinks: [
        {
          label: "壁挂机匹数价格",
          body: "办公区与门岗壁挂机：按匹数保养 RM 120–170，清洗 RM 160–250。",
          key: "wallMountServicing",
        },
        {
          label: "天花卡式机匹数价格",
          body: "打包区与夹层卡式机：保养 RM 160–340，清洗 RM 190–370。",
          key: "cassetteServicing",
        },
        {
          label: "20 台起的批量价",
          body: "一家经营者有多个场地时，已公布的 20–49、50–99 每台单价可以跨场地适用。",
          key: "bulkServicing",
        },
        {
          label: "完整价目表",
          body: "每一条已核准价格，含安装 —— 如果夹层要封起来、需要加一台机器。",
          key: "pricing",
        },
      ],
      rhythmTitle: "仓库多久需要一次",
      rhythm: [
        "每天在用的办公隔间与夹层：每四个月一次保养、一年一次清洗，中间自己洗滤网。保安室那台：每四个月一次，因为它坏掉不是舒适度问题。",
        "围着旺季排，别排在旺季里。十二月和节庆高峰是仓库绝不能有班组在货架间走动的时候，而一月是灰落定的时候。",
      ],
      faqTitle: "仓库空调常见问题",
      faqs: [
        {
          question: "能把整个仓库吹凉吗？",
          answer:
            "用分体机不行 —— 说可以的人，卖给你的是一台整天转还是压不住的机器。真正有用、我们也会报价的，是工作区上方的局部降温。",
        },
        {
          question: "你们做高处作业吗？",
          answer:
            "做，用剪叉车或平台，通过场地协调。这是勘查时规划的，不是当天现场凑的，也是排期的一部分。",
        },
        {
          question: "冷库呢？",
          answer:
            "冷库和冻库板属于专业制冷工种。我们不做，也不如直说，而不是派一组从没碰过的人过去。",
        },
        {
          question: "夹层还是热，换大一点的机器能解决吗？",
          answer:
            "只有夹层封闭起来才行。侧面敞着，冷气造多少跑多少；解决办法是加隔断或改布局，不是换更大的机器。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "工厂保养", key: "factoryMaintenance" },
        { label: "壁挂机保养", key: "wallMountServicing" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把布局和人真正在工作的地方发给我们",
      quoteBody:
        "告诉我们哪些区域是封闭的、办公桌和操作台在哪里、机器装多高。你会拿到每台价格，还有一句关于分体机能做与不能做的实话。",
      bookCta: "预约仓库上门",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },

  school: {
    en: {
      title: "School Aircond Servicing",
      description:
        "School and tuition-centre air-cond servicing in the holidays: classroom cassettes, safety around children, budget-ready quotes and a record for administrators.",
      eyebrow: "Segment · schools and tuition centres",
      h1: "School air-cond servicing, done in the holidays",
      lead: "A school has one useful window: the holidays. Everything else about the job — the classroom cassettes, the staffroom splits, the safety rules around children — is planned backwards from that month.",
      intro: [
        "Classrooms in Malaysian schools and tuition centres run cassettes, usually 2.0–2.5 HP or 3.0–3.5 HP, four to a block or one per room. They run six hours a day, five days a week, with thirty people in the room and the door opening every forty minutes — and they are almost never serviced while the children are there.",
        "That makes school work a scheduling exercise with a hard deadline. This page is for the administrators and bursars who arrange it, and for the tuition centres that have the same problem on a smaller scale.",
      ],
      stockTitle: "What a school usually runs",
      stockIntro:
        "Three groups, and the first is where most of the units and most of the budget sit.",
      stock: [
        {
          title: "Classroom cassettes",
          body: "2.0–2.5 HP or 3.0–3.5 HP, one per room or shared between two. Servicing RM 200 or RM 230; chemical wash RM 230 or RM 270. With thirty children in the room, a coil that is holding dust is felt by everyone in it.",
        },
        {
          title: "Staffroom, office and library splits",
          body: "Wall units at 1.0–2.5 HP, used by adults through the day. Servicing RM 120–140; a wash RM 160–210. These are the easiest units to book, because nobody has to empty a class.",
        },
        {
          title: "Labs, computer rooms and the hall",
          body: "Computer rooms need steady cooling and keep it running after hours. Halls often have the largest cassette in the school and are used least — which is exactly why they get forgotten until speech day.",
        },
      ],
      workTitle: "How school work is planned",
      workIntro:
        "Three things a school needs settled before the holidays start, not during them.",
      work: [
        {
          title: "A unit list and a room-by-room plan",
          body: "The plan says which rooms on which days, so the clerk of works knows where the crew is and the cleaners know which rooms not to lock. Without it, a two-week window is spent finding keys.",
        },
        {
          title: "Child safety, treated as a rule not a courtesy",
          body: "No work in an occupied classroom. Where a holiday programme is running, the block being serviced is separated from the one in use, tools are never left in a corridor, and the crew is briefed on who is on site.",
        },
        {
          title: "One quote the bursar can file",
          body: "A per-unit figure by room type, in writing, before the work starts. A school that gets one number for sixty units gets it approved; a school that gets forty texts does not.",
        },
      ],
      scopeTitle: "What a school visit covers",
      scopeIntro:
        "The standard checklist per unit, plus the parts a school actually notices when term restarts.",
      scope: [
        "Filters washed and refitted — the single biggest improvement to classroom air for the money.",
        "Indoor coil cleaned, dry on a service and chemically flushed on a wash.",
        "Drain pan cleared and drain line proved, so a ceiling tile above a desk does not stain in week two.",
        "Cassette pumps and float switches tested.",
        "Outdoor condensers cleaned — often stacked in a service yard behind the block.",
        "A per-room list of what was done and what needs budget next, written for the file rather than for us.",
      ],
      excludedTitle: "Outside a standard visit",
      excluded: [
        "Electrical work, wiring and DB upgrades — reported and quoted separately, and usually a separate budget line.",
        "Ceiling and roof repairs after a drain leak, which belong to the school's own contractor.",
        "Ducted systems and hall air handling — not work we take.",
      ],
      priceTitle: "Where a school's figures come from",
      priceBody:
        "Per unit, by system and capacity, from the published list. A school of sixty units reaches the bulk ladder, so the 20–49 and 50–99 rates apply per unit — which is usually what makes a holiday programme affordable in one budget line.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Classroom cassettes: RM 200–230 to service and RM 230–270 to wash, depending on whether they are 2.0–2.5 or 3.0–3.5 HP.",
          key: "cassetteServicing",
        },
        {
          label: "Wall-mounted capacity prices",
          body: "Staffroom and office splits: RM 120–140 to service and RM 160–210 to wash.",
          key: "wallMountServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "The published 20–49 and 50–99 rates per unit, which is what a holiday programme usually runs on.",
          key: "bulkServicing",
        },
        {
          label: "Annual maintenance packages",
          body: "Fixed annual packages from RM 399, useful when a school wants a known figure in next year's budget.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "How often a school needs it",
      rhythm: [
        "Classroom cassettes: a service every four months and a wash once a year, done in the two long holidays. Staffroom and office splits: twice a year is usually enough.",
        "The practical rhythm is one long holiday for a wash programme and one short holiday for the units that were flagged. Anything that needs both is planned a year ahead, because a school cannot move its term dates.",
      ],
      faqTitle: "School air-cond questions",
      faqs: [
        {
          question: "Can you work during term time?",
          answer:
            "Only in unoccupied rooms — the staffroom after hours, a lab on a day it is free. Classroom work is done in the holidays, because a crew and thirty children do not belong in the same room.",
        },
        {
          question: "How do we get a budget figure approved?",
          answer:
            "You get a written per-unit quote by room type before work starts, and a report afterwards. A single figure for the whole programme is what a bursar can put in front of a board.",
        },
        {
          question: "Do you need supervision on site?",
          answer:
            "A named contact who can open rooms and sign the sheet at the end of the day is enough. If a holiday programme is running, someone from the school should be on site — for the children, and for our crew.",
        },
        {
          question: "Can you service the hall before speech day?",
          answer:
            "Yes, and it is worth booking early: the hall unit is usually the largest and the least used, which means it is the one most likely to have a problem nobody has noticed.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Bulk air-cond servicing", key: "bulkServicing" },
        { label: "Maintenance contracts", key: "maintenanceContract" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the room list before the holidays",
      quoteBody:
        "Tell us how many rooms, what type of unit is in each, and which weeks the school is empty. You get a written per-unit quote and a room-by-room plan the office can follow.",
      bookCta: "Book a holiday servicing programme",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Servis Aircond Sekolah",
      description:
        "Servis aircond sekolah dan pusat tuisyen pada musim cuti: cassette bilik darjah, keselamatan kanak-kanak, sebut harga untuk bajet dan rekod untuk pentadbir.",
      eyebrow: "Segmen · sekolah dan pusat tuisyen",
      h1: "Servis aircond sekolah, dibuat pada musim cuti",
      lead: "Sekolah hanya mempunyai satu tetingkap berguna: musim cuti. Semua yang lain tentang kerja itu — cassette bilik darjah, unit dinding bilik guru, peraturan keselamatan kanak-kanak — dirancang bermula daripada bulan itu.",
      intro: [
        "Bilik darjah di sekolah dan pusat tuisyen Malaysia menggunakan cassette, biasanya 2.0–2.5 HP atau 3.0–3.5 HP, satu bagi setiap bilik. Ia berjalan enam jam sehari, lima hari seminggu, dengan tiga puluh orang dalam bilik dan pintu dibuka setiap empat puluh minit — dan hampir tidak pernah diservis ketika murid ada.",
        "Itu menjadikan kerja sekolah satu latihan penjadualan dengan tarikh akhir yang keras. Halaman ini untuk pentadbir dan bendahari yang mengaturnya, serta pusat tuisyen yang menghadapi masalah sama pada skala lebih kecil.",
      ],
      stockTitle: "Apa yang biasanya ada di sekolah",
      stockIntro:
        "Tiga kumpulan, dan yang pertama menempatkan sebahagian besar unit dan sebahagian besar bajet.",
      stock: [
        {
          title: "Cassette bilik darjah",
          body: "2.0–2.5 HP atau 3.0–3.5 HP, satu setiap bilik. Servis RM 200 atau RM 230; cuci kimia RM 230 atau RM 270. Dengan tiga puluh murid dalam bilik, gegelung yang menyimpan habuk dirasai semua orang di dalamnya.",
        },
        {
          title: "Unit dinding bilik guru, pejabat dan perpustakaan",
          body: "1.0–2.5 HP, digunakan orang dewasa sepanjang hari. Servis RM 120–140; cucian RM 160–210. Inilah unit paling mudah ditempah, kerana tiada kelas perlu dikosongkan.",
        },
        {
          title: "Makmal, bilik komputer dan dewan",
          body: "Bilik komputer memerlukan penyejukan yang stabil dan berjalan selepas waktu sekolah. Dewan selalunya mempunyai cassette terbesar dan paling jarang digunakan — justeru itu ia dilupakan sehingga hari penyampaian hadiah.",
        },
      ],
      workTitle: "Bagaimana kerja sekolah dirancang",
      workIntro:
        "Tiga perkara yang perlu diselesaikan sekolah sebelum cuti bermula, bukan semasa cuti.",
      work: [
        {
          title: "Senarai unit dan pelan bilik demi bilik",
          body: "Pelan menyatakan bilik mana pada hari mana, supaya kerani kerja tahu di mana kru berada dan pencuci tahu bilik mana jangan dikunci. Tanpanya, tetingkap dua minggu dihabiskan untuk mencari kunci.",
        },
        {
          title: "Keselamatan kanak-kanak, sebagai peraturan bukan budi",
          body: "Tiada kerja dalam bilik darjah yang sedang digunakan. Jika program cuti berjalan, blok yang diservis diasingkan daripada blok yang digunakan, alat tidak pernah ditinggalkan di koridor, dan kru dimaklumkan siapa yang ada di tapak.",
        },
        {
          title: "Satu sebut harga yang boleh difailkan bendahari",
          body: "Angka seunit mengikut jenis bilik, secara bertulis, sebelum kerja bermula. Sekolah yang menerima satu angka untuk enam puluh unit akan meluluskannya; yang menerima empat puluh mesej tidak.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan sekolah",
      scopeIntro:
        "Senarai semak biasa seunit, serta bahagian yang sekolah benar-benar perhatikan apabila penggal bermula.",
      scope: [
        "Penapis dibasuh dan dipasang semula — penambahbaikan terbesar kepada udara bilik darjah untuk wang yang dibelanjakan.",
        "Gegelung dalam dibersihkan, kering pada servis dan dibilas kimia pada cucian.",
        "Dulang takungan dibersihkan dan saluran dibuktikan, supaya jubin siling di atas meja tidak berbekas pada minggu kedua.",
        "Pam cassette dan suis apungan diuji.",
        "Kondenser luar dibersihkan — selalunya bertindan di ruang servis di belakang blok.",
        "Senarai bilik demi bilik tentang apa yang dilakukan dan apa yang perlu bajet seterusnya, ditulis untuk fail, bukan untuk kami.",
      ],
      excludedTitle: "Di luar lawatan standard",
      excluded: [
        "Kerja elektrik, pendawaian dan naik taraf DB — dilaporkan dan disebut harga berasingan, biasanya baris bajet tersendiri.",
        "Pembaikan siling dan bumbung selepas kebocoran saliran, milik kontraktor sekolah sendiri.",
        "Sistem ducted dan pengendalian udara dewan — bukan kerja yang kami ambil.",
      ],
      priceTitle: "Dari mana angka sekolah datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, daripada senarai yang diterbitkan. Sekolah dengan enam puluh unit mencapai tangga pukal, jadi kadar 20–49 dan 50–99 dikenakan seunit — dan itulah yang biasanya menjadikan program cuti mampu dibiayai dalam satu baris bajet.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette bilik darjah: RM 200–230 untuk servis dan RM 230–270 untuk cucian, bergantung sama ada 2.0–2.5 atau 3.0–3.5 HP.",
          key: "cassetteServicing",
        },
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding bilik guru dan pejabat: RM 120–140 untuk servis dan RM 160–210 untuk cucian.",
          key: "wallMountServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Kadar seunit 20–49 dan 50–99 yang diterbitkan, dan itulah asas program cuti biasanya.",
          key: "bulkServicing",
        },
        {
          label: "Pakej penyelenggaraan tahunan",
          body: "Pakej tahunan tetap dari RM 399, berguna apabila sekolah mahukan angka yang diketahui untuk bajet tahun depan.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "Berapa kerap sekolah memerlukannya",
      rhythm: [
        "Cassette bilik darjah: servis setiap empat bulan dan cucian sekali setahun, dilakukan pada dua cuti panjang. Unit dinding bilik guru dan pejabat: dua kali setahun biasanya memadai.",
        "Rentak praktikalnya ialah satu cuti panjang untuk program cucian dan satu cuti pendek untuk unit yang ditandakan. Apa-apa yang memerlukan kedua-duanya dirancang setahun lebih awal, kerana sekolah tidak boleh mengubah tarikh penggal.",
      ],
      faqTitle: "Soalan aircond sekolah",
      faqs: [
        {
          question: "Boleh kerja semasa waktu persekolahan?",
          answer:
            "Hanya di bilik yang tidak digunakan — bilik guru selepas waktu, makmal pada hari ia kosong. Kerja bilik darjah dibuat pada musim cuti, kerana kru dan tiga puluh kanak-kanak tidak wajar berada dalam bilik yang sama.",
        },
        {
          question: "Bagaimana mendapatkan angka bajet untuk kelulusan?",
          answer:
            "Anda menerima sebut harga seunit secara bertulis mengikut jenis bilik sebelum kerja bermula, dan laporan selepasnya. Satu angka untuk seluruh program itulah yang boleh dibawa bendahari ke mesyuarat lembaga.",
        },
        {
          question: "Perlukah penyeliaan di tapak?",
          answer:
            "Kenalan yang dinamakan, yang boleh membuka bilik dan menandatangani helaian pada akhir hari, sudah memadai. Jika program cuti berjalan, wakil sekolah wajar ada di tapak — untuk kanak-kanak, dan untuk kru kami.",
        },
        {
          question: "Boleh servis dewan sebelum hari penyampaian?",
          answer:
            "Boleh, dan wajar ditempah awal: unit dewan biasanya yang terbesar dan paling jarang digunakan, bermakna ia paling mungkin mempunyai masalah yang tiada siapa perasan.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Servis aircond pukal", key: "bulkServicing" },
        { label: "Kontrak penyelenggaraan", key: "maintenanceContract" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar senarai bilik sebelum cuti",
      quoteBody:
        "Beritahu bilangan bilik, jenis unit di setiap bilik, dan minggu mana sekolah kosong. Anda akan menerima sebut harga seunit bertulis dan pelan bilik demi bilik yang boleh diikuti pejabat.",
      bookCta: "Tempah program servis musim cuti",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "学校空调保养服务",
      description:
        "学校与补习中心的假期空调保养：教室卡式机、儿童安全规矩、可进预算的书面报价，以及给行政人员存档的逐房记录。",
      eyebrow: "场景 · 学校与补习中心",
      h1: "学校空调保养，在假期里做完",
      lead: "学校只有一个有用的窗口：假期。其余的一切 —— 教室卡式机、教师室壁挂机、孩子在场时的安全规矩 —— 都要从这个月往前倒推。",
      intro: [
        "马来西亚的学校和补习中心，教室多用卡式机，通常 2.0–2.5 匹或 3.0–3.5 匹，一间一台。每天六小时、每周五天，一间房里三十个人，门每四十分钟开一次 —— 而且几乎从不在孩子还在的时候保养。",
        "所以学校的活儿，是一场有硬截止日期的排期练习。这一页写给安排这件事的行政与财务人员，也写给规模更小、问题一样的补习中心。",
      ],
      stockTitle: "学校通常装的是什么",
      stockIntro: "三类。第一类占了大部分机器，也占了大部分预算。",
      stock: [
        {
          title: "教室卡式机",
          body: "2.0–2.5 匹或 3.0–3.5 匹，一间一台或两间共用。保养 RM 200 或 RM 230，化学清洗 RM 230 或 RM 270。一屋子三十个孩子，蒸发器上积的灰，每个人都感受得到。",
        },
        {
          title: "教师室、办公室与图书馆壁挂机",
          body: "1.0–2.5 匹，白天由成年人使用。保养 RM 120–140，清洗 RM 160–210。这些最容易约，因为不用清空任何一间教室。",
        },
        {
          title: "实验室、电脑室与礼堂",
          body: "电脑室需要稳定低温，放学后还得继续跑。礼堂往往装着全校最大的一台、用得最少 —— 于是被忘到颁奖典礼那天。",
        },
      ],
      workTitle: "学校的活儿怎么排",
      workIntro: "有三件事要在假期开始之前谈定，而不是假期当中。",
      work: [
        {
          title: "机器清单和逐房计划",
          body: "计划写明哪天做哪几间，校工知道班组在哪、清洁工知道哪间别锁门。没有它，两周的窗口全花在找钥匙上。",
        },
        {
          title: "儿童安全是规矩，不是人情",
          body: "有人的教室绝不施工。假期活动照常进行的，施工的那栋与使用的那栋分开，工具从不留在走廊，班组清楚现场有谁。",
        },
        {
          title: "财务能归档的一张报价",
          body: "按房间类型给出每台价格，书面、开工前。六十台拿到一个数字的学校能批下来；收到四十条微信的不能。",
        },
      ],
      scopeTitle: "学校一次上门包含什么",
      scopeIntro: "逐台的标准清单，加上开学时学校真正会注意到的那几项。",
      scope: [
        "清洗滤网并装回 —— 同样的钱，这是对教室空气改善最大的一项。",
        "清洗室内蒸发器：常规保养干洗，化学清洗冲净。",
        "清理接水盘并验证排水，免得开学第二周课桌上方的天花板就出水渍。",
        "测试卡式机水泵与浮子开关。",
        "清洗室外冷凝器 —— 常堆在教学楼后面的设备区。",
        "逐房列出做了什么、下一年该编什么预算，写给档案，不是写给我们自己看。",
      ],
      excludedTitle: "标准上门之外",
      excluded: [
        "电气作业、布线、配电箱升级 —— 单独记录与报价，通常也是单独一笔预算。",
        "排水漏过之后的吊顶与屋面修补，归学校自己的承包商。",
        "风管系统与礼堂空调箱 —— 不是我们接的工程。",
      ],
      priceTitle: "学校的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，来自已公布价目表。六十台规模的学校会进批量阶梯，按已公布的 20–49、50–99 每台单价计 —— 这通常正是让整个假期计划能装进一笔预算的原因。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "教室卡式机：保养 RM 200–230，清洗 RM 230–270，取决于 2.0–2.5 匹还是 3.0–3.5 匹。",
          key: "cassetteServicing",
        },
        {
          label: "壁挂机匹数价格",
          body: "教师室与办公室壁挂机：保养 RM 120–140，清洗 RM 160–210。",
          key: "wallMountServicing",
        },
        {
          label: "20 台起的批量价",
          body: "已公布的 20–49、50–99 每台单价 —— 假期计划通常就是按这一档在跑。",
          key: "bulkServicing",
        },
        {
          label: "年度保养套餐",
          body: "每年 RM 399 起的固定套餐，适合想把明年预算写成一个已知数字的学校。",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "学校多久需要一次",
      rhythm: [
        "教室卡式机：每四个月一次保养，一年一次清洗，安排在两个长假里。教师室与办公室壁挂机：一年两次通常够。",
        "实际节奏是：一个长假做清洗计划，一个短假处理被标注的那些机器。两样都要做的，提前一年排 —— 学校的学期日期改不了。",
      ],
      faqTitle: "学校空调常见问题",
      faqs: [
        {
          question: "学期中能施工吗？",
          answer:
            "只能在没人的房间 —— 下班后的教师室、空着的实验室。教室的活儿放在假期，因为一个班组和三十个孩子不该待在同一间房里。",
        },
        {
          question: "怎么拿到能批的预算数字？",
          answer:
            "开工前按房间类型给出书面的每台报价，完工后再给一份报告。财务能拿进董事会会议室的，是整套计划的「一个数字」。",
        },
        {
          question: "现场需要有人陪着吗？",
          answer:
            "一位能开门、能在当天结束时签收工单的指定联系人就够了。如果假期活动照常进行，学校应当有人在现场 —— 为了孩子，也为了我们的班组。",
        },
        {
          question: "颁奖典礼前礼堂来得及吗？",
          answer:
            "来得及，而且值得早约：礼堂那台通常最大、最少用，也就是说最可能带着一个没人发现的问题。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "空调批量服务", key: "bulkServicing" },
        { label: "保养合约", key: "maintenanceContract" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "假期之前把房间清单发给我们",
      quoteBody:
        "告诉我们多少间房、每间是什么机型，以及哪几周学校是空的。你会拿到书面的每台报价，和一份办公室能照着执行的逐房计划。",
      bookCta: "预约假期保养计划",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },

  clinic: {
    en: {
      title: "Clinic Aircond Maintenance",
      description:
        "Clinic, dental and lab air-cond maintenance: filtered cassettes, drain hygiene, low-noise visits after hours, and an honest line on what cleaning does not certify.",
      eyebrow: "Segment · clinics, dental and labs",
      h1: "Clinic air-cond maintenance, where the air is part of the service",
      lead: "A clinic is the one premises type where the air-conditioning is judged clinically: a waiting room that smells, a treatment room that is too loud, a filter that has been cycling the same dust for a year.",
      intro: [
        "Clinics run ceiling cassettes in the waiting area and consult rooms, wall splits in dispensaries, dental surgeries and labs, and sometimes a cassette in a corridor that does little but move air. The servicing rates are the published ones — the difference is what gets prioritised and when someone can come.",
        "This page is also careful about a boundary: cleaning a coil and proving a drain is maintenance. It is not air-quality certification, and a clinic that needs that needs a different specialist and should be told so.",
      ],
      stockTitle: "What a clinic usually runs",
      stockIntro:
        "Three patterns, and the first is the one patients notice before they notice anything else.",
      stock: [
        {
          title: "Cassettes in waiting areas and consult rooms",
          body: "2.0–2.5 HP or 3.0–3.5 HP, filters behind a panel that is easy to open. Servicing RM 200–230; chemical wash RM 230–270. Filter washing between visits matters more here than the annual wash.",
        },
        {
          title: "Wall splits in treatment and dental rooms",
          body: "1.0–2.5 HP, and quietness matters: a dry bearing is a noise a patient hears while a dentist is working. Servicing RM 120–140; wash RM 160–210.",
        },
        {
          title: "Labs, dispensaries and server corners",
          body: "Small units keeping reagents, records and the practice system cool. Rarely glamorous, always critical, and usually the last to be serviced.",
        },
      ],
      workTitle: "How clinic work is planned",
      workIntro:
        "Three things a clinic needs from a servicing visit, and none of them is speed.",
      work: [
        {
          title: "After hours or a half-day, never mid-list",
          body: "A treatment room cannot be taken out of the list at eleven in the morning. Clinics typically book the day's end or the half-day the practice closes, so no patient is turned away.",
        },
        {
          title: "Quiet and clean, in that order",
          body: "Panels come off and go back without leaving dust on a treatment surface, and the unit is run on test before the crew leaves. A unit that is clean but rattles is not finished work in a clinic.",
        },
        {
          title: "Drain hygiene, treated as the priority",
          body: "The drain pan is where standing water sits in a cool, dark space. It is cleared and proved on every visit, and a drain that keeps returning a smell is reported as a defect rather than washed again.",
        },
      ],
      scopeTitle: "What a clinic visit covers",
      scopeIntro:
        "The standard checklist, with the parts that matter clinically put first.",
      scope: [
        "Filters washed and refitted; panel and grille cleaned inside and out.",
        "Indoor coil cleaned — dry on a service, chemically flushed on a wash, with the water contained.",
        "Drain pan cleared, disinfected where a smell has been reported, and the drain line proved.",
        "Cassette pumps and float switches tested.",
        "Airflow and temperature checked at the diffuser before the crew leaves.",
        "A written record per unit, which a practice can keep with its other maintenance file.",
      ],
      excludedTitle: "Not a cleaning company, and not an air-quality certifier",
      excluded: [
        "Air-quality testing, mould remediation and certification — a different specialist, and we will say so rather than imply a wash covers it.",
        "Ducted systems, HEPA filtration and theatre-grade air handling — not work we take, and not quoted.",
        "Electrical work and ceiling repairs, reported rather than carried out.",
      ],
      priceTitle: "Where a clinic's figures come from",
      priceBody:
        "Per unit, by system and capacity, from the same published list. Most clinics run six to fifteen units, which does not reach the bulk ladder — the rate is the rate, and the value is in the record and the drain work, not in a discount.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Waiting area and consult-room cassettes: RM 200–230 to service and RM 230–270 to wash.",
          key: "cassetteServicing",
        },
        {
          label: "Wall-mounted capacity prices",
          body: "Treatment, dental and lab splits: RM 120–140 to service and RM 160–210 to wash.",
          key: "wallMountServicing",
        },
        {
          label: "Cassette chemical wash",
          body: "What a wash actually includes on a cassette — panel off, coil treated, blower cleaned, drain flushed.",
          key: "cassetteWash",
        },
        {
          label: "Annual maintenance packages",
          body: "Fixed annual packages from RM 399, which is how most clinics keep the servicing quietly handled.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "How often a clinic needs it",
      rhythm: [
        "Waiting areas and consult rooms: a service every four months, with filters washed monthly by the practice's own staff, and a chemical wash once a year. Treatment rooms: every four months, and a wash when the room starts to hold a smell.",
        "Book the visits around the clinic's own quiet periods rather than the calendar year. A practice that services in its slow month finishes the day without losing a single appointment.",
      ],
      faqTitle: "Clinic air-cond questions",
      faqs: [
        {
          question: "Can you come after the last appointment?",
          answer:
            "Yes — evening is the standard slot for clinics. A room takes 60–90 minutes for a service and two to three hours for a wash, so a wash is usually booked on a half-day.",
        },
        {
          question: "Will cleaning fix the smell in the waiting room?",
          answer:
            "Usually, if it comes from the coil or the drain pan — both are treated on a wash and the pan is disinfected where a smell is reported. Smell that returns quickly is a drain defect, and we say so.",
        },
        {
          question: "Do you provide air-quality certification?",
          answer:
            "No. We clean coils, filters and drains; we do not test or certify air quality, and a clinic that needs certification needs a specialist who does.",
        },
        {
          question: "Is the noise you leave behind checked?",
          answer:
            "The unit is run on test before the crew leaves, and a bearing or a rattling panel is reported. In a dental room, a noise a patient can hear while work is under way is a defect, not a detail.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Maintenance contracts", key: "maintenanceContract" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the room list and your closing time",
      quoteBody:
        "Tell us how many rooms and units, when the practice is quiet, and whether a drain problem has already been reported. You get a per-unit figure and a visit that does not cost an appointment.",
      bookCta: "Book a clinic servicing visit",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Penyelenggaraan Aircond Klinik",
      description:
        "Penyelenggaraan aircond klinik, pergigian dan makmal: cassette berpenapis, kebersihan saliran, lawatan senyap selepas waktu, dan pendirian jujur tentang pensijilan.",
      eyebrow: "Segmen · klinik, pergigian dan makmal",
      h1: "Penyelenggaraan aircond klinik, di mana udara ialah sebahagian daripada perkhidmatan",
      lead: "Klinik ialah satu-satunya jenis premis di mana penghawa dingin dinilai secara klinikal: ruang menunggu yang berbau, bilik rawatan yang terlalu bising, penapis yang telah memusingkan habuk yang sama selama setahun.",
      intro: [
        "Klinik menggunakan cassette siling di ruang menunggu dan bilik konsultasi, unit dinding di dispensari, bilik pergigian dan makmal, dan kadang-kadang satu cassette di koridor yang hanya menggerakkan udara. Kadar servisnya ialah kadar yang diterbitkan — yang berbeza ialah apa yang diberi keutamaan dan bila seseorang boleh datang.",
        "Halaman ini juga berhati-hati tentang satu sempadan: mencuci gegelung dan membuktikan saliran ialah penyelenggaraan. Ia bukan pensijilan kualiti udara, dan klinik yang memerlukannya memerlukan pakar lain dan wajar diberitahu begitu.",
      ],
      stockTitle: "Apa yang biasanya ada di klinik",
      stockIntro:
        "Tiga corak, dan yang pertama ialah yang pesakit perasan sebelum apa-apa lagi.",
      stock: [
        {
          title: "Cassette di ruang menunggu dan bilik konsultasi",
          body: "2.0–2.5 HP atau 3.0–3.5 HP, penapis di sebalik panel yang mudah dibuka. Servis RM 200–230; cuci kimia RM 230–270. Basuh penapis antara lawatan lebih penting di sini daripada cucian tahunan.",
        },
        {
          title: "Unit dinding di bilik rawatan dan pergigian",
          body: "1.0–2.5 HP, dan senyap itu penting: bearing kering ialah bunyi yang didengar pesakit semasa doktor gigi bekerja. Servis RM 120–140; cucian RM 160–210.",
        },
        {
          title: "Makmal, dispensari dan sudut pelayan",
          body: "Unit kecil yang menyejukkan reagen, rekod dan sistem amalan. Jarang menyerlah, sentiasa kritikal, dan biasanya yang terakhir diservis.",
        },
      ],
      workTitle: "Bagaimana kerja klinik dirancang",
      workIntro:
        "Tiga perkara yang klinik perlukan daripada lawatan servis, dan tiada satu pun daripadanya ialah kepantasan.",
      work: [
        {
          title: "Selepas waktu atau separuh hari, bukan di tengah senarai",
          body: "Bilik rawatan tidak boleh dikeluarkan daripada senarai pada pukul sebelas pagi. Klinik biasanya menempah akhir hari atau separuh hari klinik tutup, supaya tiada pesakit ditolak.",
        },
        {
          title: "Senyap dan bersih, mengikut urutan itu",
          body: "Panel ditanggalkan dan dipasang kembali tanpa meninggalkan habuk pada permukaan rawatan, dan unit diuji sebelum kru beredar. Unit yang bersih tetapi bergetar bukan kerja siap di klinik.",
        },
        {
          title: "Kebersihan saliran sebagai keutamaan",
          body: "Dulang takungan itulah tempat air bertakung dalam ruang sejuk dan gelap. Ia dibersihkan dan dibuktikan pada setiap lawatan, dan saliran yang berulang kali mengeluarkan bau dilaporkan sebagai kerosakan, bukan dicuci semula.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan klinik",
      scopeIntro:
        "Senarai semak biasa, dengan bahagian yang penting secara klinikal didahulukan.",
      scope: [
        "Penapis dibasuh dan dipasang semula; panel dan gril dibersihkan di dalam dan luar.",
        "Gegelung dalam dibersihkan — kering pada servis, dibilas kimia pada cucian, dengan air ditakung.",
        "Dulang takungan dibersihkan, dinyahjangkit jika bau telah dilaporkan, dan saluran dibuktikan.",
        "Pam cassette dan suis apungan diuji.",
        "Aliran udara dan suhu diperiksa pada difuser sebelum kru beredar.",
        "Rekod bertulis seunit, yang boleh disimpan klinik bersama fail penyelenggaraan lain.",
      ],
      excludedTitle:
        "Bukan syarikat pencucian, bukan pemberi sijil kualiti udara",
      excluded: [
        "Ujian kualiti udara, pemulihan kulat dan pensijilan — pakar lain, dan kami akan berkata begitu daripada membayangkan cucian meliputinya.",
        "Sistem ducted, penapisan HEPA dan pengendalian udara gred bilik bedah — bukan kerja yang kami ambil, dan tidak disebut harga.",
        "Kerja elektrik dan pembaikan siling, dilaporkan dan bukan dilaksanakan.",
      ],
      priceTitle: "Dari mana angka klinik datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, daripada senarai yang diterbitkan. Kebanyakan klinik mempunyai enam hingga lima belas unit, yang tidak mencapai tangga pukal — kadarnya ialah kadarnya, dan nilainya terletak pada rekod dan kerja saliran, bukan pada diskaun.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette ruang menunggu dan bilik konsultasi: RM 200–230 untuk servis dan RM 230–270 untuk cucian.",
          key: "cassetteServicing",
        },
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit dinding bilik rawatan, pergigian dan makmal: RM 120–140 untuk servis dan RM 160–210 untuk cucian.",
          key: "wallMountServicing",
        },
        {
          label: "Cuci kimia cassette",
          body: "Apa yang sebenarnya termasuk dalam cucian cassette — panel dibuka, gegelung dirawat, blower dibersihkan, saliran dibilas.",
          key: "cassetteWash",
        },
        {
          label: "Pakej penyelenggaraan tahunan",
          body: "Pakej tahunan tetap dari RM 399, dan itulah cara kebanyakan klinik menguruskan servis tanpa heboh.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "Berapa kerap klinik memerlukannya",
      rhythm: [
        "Ruang menunggu dan bilik konsultasi: servis setiap empat bulan, dengan penapis dibasuh setiap bulan oleh kakitangan klinik sendiri, dan cuci kimia sekali setahun. Bilik rawatan: setiap empat bulan, dan cucian apabila bilik mula menyimpan bau.",
        "Tempah lawatan mengikut waktu sunyi klinik dan bukan tahun kalendar. Klinik yang menservis pada bulan perlahan menamatkan hari tanpa kehilangan satu temu janji.",
      ],
      faqTitle: "Soalan aircond klinik",
      faqs: [
        {
          question: "Boleh datang selepas temu janji terakhir?",
          answer:
            "Boleh — petang ialah slot biasa bagi klinik. Satu bilik mengambil 60–90 minit untuk servis dan dua hingga tiga jam untuk cucian, jadi cucian biasanya ditempah pada separuh hari.",
        },
        {
          question: "Adakah pencucian menghilangkan bau di ruang menunggu?",
          answer:
            "Biasanya ya, jika ia datang daripada gegelung atau dulang takungan — kedua-duanya dirawat semasa cucian dan dulang dinyahjangkit jika bau dilaporkan. Bau yang cepat kembali ialah kerosakan saliran, dan kami berkata begitu.",
        },
        {
          question: "Adakah anda menyediakan pensijilan kualiti udara?",
          answer:
            "Tidak. Kami mencuci gegelung, penapis dan saliran; kami tidak menguji atau mensijilkan kualiti udara, dan klinik yang memerlukan pensijilan memerlukan pakar yang melakukannya.",
        },
        {
          question: "Adakah bunyi selepas kerja diperiksa?",
          answer:
            "Unit diuji sebelum kru beredar, dan bearing atau panel bergetar dilaporkan. Di bilik pergigian, bunyi yang didengar pesakit semasa kerja sedang berjalan ialah kerosakan, bukan perkara kecil.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Kontrak penyelenggaraan", key: "maintenanceContract" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar senarai bilik dan waktu tutup",
      quoteBody:
        "Beritahu bilangan bilik dan unit, bila klinik sunyi, dan sama ada masalah saliran sudah dilaporkan. Anda akan menerima angka seunit dan lawatan yang tidak merugikan satu temu janji.",
      bookCta: "Tempah lawatan servis klinik",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "诊所空调保养服务",
      description:
        "诊所、牙科与实验室空调保养：带滤网卡式机、排水卫生、下班后安静作业，以及不夸大「清洗」到底能证明什么。",
      eyebrow: "场景 · 诊所、牙科与实验室",
      h1: "诊所空调保养，空气本身就是服务的一部分",
      lead: "诊所是唯一一种会把空调当成临床条件来评判的场所：有味道的候诊区、太吵的治疗室、一整年都在循环同一批灰的滤网。",
      intro: [
        "诊所在候诊区和诊室装天花卡式机，在药房、牙科治疗室和实验室装壁挂机，有时走廊里还有一台只负责「让空气动起来」的卡式机。保养价就是已公布的那些 —— 不同的是先做什么，以及什么时候能进来。",
        "这一页也守住一条界线：洗蒸发器、验证排水，是保养。它不是空气质量认证；需要认证的诊所，需要的是另一类专家，我们会直说。",
      ],
      stockTitle: "诊所通常装的是什么",
      stockIntro: "三种情况。第一种，是病人还没注意到别的之前就先注意到的。",
      stock: [
        {
          title: "候诊区与诊室的卡式机",
          body: "2.0–2.5 匹或 3.0–3.5 匹，滤网就在容易打开的面板后面。保养 RM 200–230，化学清洗 RM 230–270。在这里，两次上门之间自己洗滤网，比一年一次的清洗更要紧。",
        },
        {
          title: "治疗室与牙科诊室的壁挂机",
          body: "1.0–2.5 匹，安静很重要：轴承一干，就是牙医在操作时病人听得见的声音。保养 RM 120–140，清洗 RM 160–210。",
        },
        {
          title: "实验室、药房与机房角落",
          body: "给试剂、病历和诊所系统降温的小机器。不体面，但关键，通常也最晚被想起。",
        },
      ],
      workTitle: "诊所的活儿怎么排",
      workIntro: "诊所需要一次保养做到三件事，没有一件是「快」。",
      work: [
        {
          title: "下班后或半天休诊，绝不排在诊疗中间",
          body: "治疗室不能在上午十一点从排班表里抽走。诊所通常约在当天结束或半天休诊，这样不会有一个病人被推掉。",
        },
        {
          title: "安静和干净，顺序就是这样",
          body: "面板拆下、装回，不把灰留在治疗台面上；班组离开前机器要试运行。在诊所里，一台洗干净了却会响的机器，不算完工。",
        },
        {
          title: "排水卫生当成第一优先",
          body: "接水盘就是那个阴凉黑暗、积水待着的地方。每次上门都清理并验证；反复返味的排水，会作为故障上报，而不是再洗一遍。",
        },
      ],
      scopeTitle: "诊所一次上门包含什么",
      scopeIntro: "标准清单，把临床上要紧的那几项放在前面。",
      scope: [
        "清洗滤网并装回；面板与格栅内外擦净。",
        "清洗室内蒸发器：常规保养干洗，化学清洗冲净，废水接住。",
        "清理接水盘，有异味投诉时做消毒，并通水验证排水。",
        "测试卡式机水泵与浮子开关。",
        "班组离开前，在出风口检查风量与温度。",
        "逐台书面记录，诊所可以和其它维保档案放在一起。",
      ],
      excludedTitle: "不是清洁公司，也不是空气质量认证机构",
      excluded: [
        "空气质量检测、霉菌治理与认证 —— 属于另一类专家；我们会直说，而不是暗示洗一次就涵盖了。",
        "风管系统、HEPA 过滤与手术室级空调箱 —— 不是我们接的工程，也不报价。",
        "电气作业与吊顶修补 —— 只记录，不施工。",
      ],
      priceTitle: "诊所的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，来自同一份已公布价目表。多数诊所只有六到十五台，够不到批量阶梯 —— 单价就是单价，价值在记录和排水那部分活儿上，而不在折扣里。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "候诊区与诊室卡式机：保养 RM 200–230，清洗 RM 230–270。",
          key: "cassetteServicing",
        },
        {
          label: "壁挂机匹数价格",
          body: "治疗室、牙科与实验室壁挂机：保养 RM 120–140，清洗 RM 160–210。",
          key: "wallMountServicing",
        },
        {
          label: "卡式机化学清洗",
          body: "卡式机清洗到底包含什么 —— 拆面板、处理蒸发器、清风轮、冲排水。",
          key: "cassetteWash",
        },
        {
          label: "年度保养套餐",
          body: "每年 RM 399 起的固定套餐 —— 多数诊所就是这样把保养安静地处理掉。",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "诊所多久需要一次",
      rhythm: [
        "候诊区与诊室：每四个月一次保养，滤网由诊所自己每月洗，一年一次化学清洗。治疗室：每四个月一次；房间开始留味时安排清洗。",
        "按诊所自己的淡季来排，而不是按日历年。在淡月做保养的诊所，做完一天，一个预约都不会少。",
      ],
      faqTitle: "诊所空调常见问题",
      faqs: [
        {
          question: "最后一个预约结束后能来吗？",
          answer:
            "可以 —— 傍晚是诊所的常规时段。一间房保养 60–90 分钟，清洗要两到三小时，所以清洗一般约在半天休诊。",
        },
        {
          question: "清洗能解决候诊区的味道吗？",
          answer:
            "如果味道来自蒸发器或接水盘，通常可以 —— 清洗时两者都处理，有投诉的接水盘会消毒。很快又回来的味道属于排水故障，我们会如实说。",
        },
        {
          question: "你们出空气质量认证吗？",
          answer:
            "不出。我们洗蒸发器、滤网和排水；我们不做空气质量检测或认证，需要认证的诊所应该找做这件事的专家。",
        },
        {
          question: "留下的噪音你们会检查吗？",
          answer:
            "班组离开前机器会试运行，轴承声或面板异响会上报。在牙科诊室里，病人在操作期间听得见的噪音是故障，不是细节。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "保养合约", key: "maintenanceContract" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把房间清单和打烊时间发给我们",
      quoteBody:
        "告诉我们多少间房、多少台机、诊所什么时候安静，以及排水问题是否已经上报。你会拿到每台价格，和一次不会牺牲预约的上门。",
      bookCta: "预约诊所保养",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },

  propertyManagement: {
    en: {
      title: "Property Management Aircond Services",
      description:
        "Air-cond servicing for managing agents and JMBs: several blocks, per-unit billing, tenant coordination, one contact and a report pack for the AGM.",
      eyebrow: "Segment · managing agents and JMBs",
      h1: "Air-cond services for property managers, across the whole portfolio",
      lead: "A managing agent is not buying cleaning. It is buying forty small jobs that must arrive as one schedule, one invoice and one report — and it is carrying the complaints from every one of them.",
      intro: [
        "The condominium page is written for a block. This one is written for the people holding several: a JMB with three towers, a managing agent with twelve buildings, a developer's handover team still inside the defect period. The work is identical; the administration is not.",
        "What a portfolio needs is boring and essential: one person to call, one invoice instead of forty, a record that can be produced at an AGM, and a schedule that does not fall apart because one tenant changed their mind. That is what this page is about.",
      ],
      stockTitle: "What a portfolio actually contains",
      stockIntro:
        "Three layers, and the middle one is where most of the friction lives.",
      stock: [
        {
          title: "Common areas across every block",
          body: "Corridor cassettes, lift lobbies, the management office, gyms and function rooms. These are the portfolio's own units: priced per unit from the published list, serviced on one schedule, invoiced once.",
        },
        {
          title: "Units inside individual lots",
          body: "Wall splits and small cassettes that belong to owners or tenants. They can be arranged by the agent and billed per unit, or left to the owner — the difference is administrative, not technical, and both work.",
        },
        {
          title: "One-off work that lands on the agent's desk",
          body: "A unit that failed during a heatwave, a leak into the unit below, a relocation before a tenancy starts. This is the work that has no schedule, and it is the reason a single contact matters more than a discount.",
        },
      ],
      workTitle: "How portfolio work is administered",
      workIntro:
        "Three habits separate a portfolio that runs from one that is always catching up.",
      work: [
        {
          title: "A portfolio register, block by block",
          body: "Every unit labelled by block, floor and position, with its system and capacity recorded once. After that the schedule, the invoice and the incident report all refer to the same thing — which is also what makes a change of managing agent survivable.",
        },
        {
          title: "One invoice, split however the accounts need it",
          body: "The agent gets a single invoice for the month, with the lines already separated by block and by owner-recharge. Chasing forty separate invoices from forty visits is the cost nobody budgets for.",
        },
        {
          title: "A report pack that answers the AGM question",
          body: "What was serviced, what was found, what needs budget. An agent who can put one page in front of a committee is not asked why the air-cond line went up.",
        },
      ],
      scopeTitle: "What a portfolio visit covers",
      scopeIntro:
        "The standard checklist per unit, plus the administrative layer that makes it usable across several buildings.",
      scope: [
        "Filters washed and refitted; panels and casings cleaned.",
        "Indoor coils cleaned — dry on a service, chemically flushed on a wash.",
        "Drain pans cleared and drain lines proved, per unit.",
        "Cassette pumps and float switches tested.",
        "Outdoor condensers cleaned where they sit, block by block.",
        "Readings and findings recorded per unit, and issued to the agent as a file rather than a phone call.",
      ],
      excludedTitle: "Outside the service",
      excluded: [
        "Ducted, VRV and chilled-water plant in newer towers — outside what we take.",
        "Lifts, fire systems, electrical infrastructure and building fabric — not our trades.",
        "Collecting payment from individual owners — the agent bills, we invoice the agent.",
      ],
      priceTitle: "Where a portfolio's figures come from",
      priceBody:
        "Per unit, by system and capacity, from the same published list — with the bulk ladder from twenty units. A portfolio almost always reaches it: two blocks of common-area cassettes is enough, and the published 20–49 and 50–99 rates apply per unit without negotiation.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Common-area cassettes: RM 160–340 to service and RM 190–370 to wash, by capacity.",
          key: "cassetteServicing",
        },
        {
          label: "Wall-mounted capacity prices",
          body: "Lot units and management offices: RM 120–170 to service and RM 160–250 to wash.",
          key: "wallMountServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "The published 20–49 and 50–99 rates, applied across a portfolio rather than per building.",
          key: "bulkServicing",
        },
        {
          label: "Annual maintenance packages",
          body: "Seven fixed packages from RM 399 to RM 3,999 a year, useful when a committee wants one figure to approve.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "How often a portfolio needs it",
      rhythm: [
        "Common areas: a service every four months and a wash every six, because they run all day and are seen by everyone. Lot units: annually as a default, more often where a tenancy asks for it.",
        "The useful rhythm is by block rather than by building: two blocks a month clears a twelve-building portfolio in a year without a single month where everything lands at once.",
      ],
      faqTitle: "Property management questions",
      faqs: [
        {
          question: "Can you work across several buildings on one account?",
          answer:
            "Yes. One contact, one monthly invoice with the lines split by block, and a register per building. That is the point of dealing with a portfolio rather than booking each building separately.",
        },
        {
          question: "How are individual owners billed?",
          answer:
            "Two ways: the agent collects and we invoice the agent once, or the owner books and pays directly. The per-unit price is the same either way; only the paperwork changes.",
        },
        {
          question: "What happens when a unit fails between visits?",
          answer:
            'It is reported and quoted as a separate job, against the unit\'s label so everyone is talking about the same machine. A register makes that quick; without one it is a conversation about "the one near the lift".',
        },
        {
          question: "Do you provide documentation for the AGM?",
          answer:
            "A per-unit report by block: work done, readings, findings and recommendations. It is written to be filed and produced, not read once and lost.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        { label: "Condominium maintenance", key: "condominiumMaintenance" },
        {
          label: "Corporate air-cond maintenance",
          key: "corporateMaintenance",
        },
        { label: "Maintenance contracts", key: "maintenanceContract" },
        {
          label: "Air-cond subcontracting for facility managers",
          key: "facilityManagementServices",
        },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the portfolio list and the billing split",
      quoteBody:
        "Tell us how many blocks, how many units in each, and how the accounts need to be split. You get a per-unit figure, one schedule and one invoice.",
      bookCta: "Book a portfolio survey",
      quoteCta: "Request a quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Perkhidmatan Aircond untuk Pengurusan Hartanah",
      description:
        "Servis aircond untuk ejen pengurusan dan JMB: beberapa blok, bil seunit, penyelarasan penyewa, satu kenalan dan pek laporan untuk AGM.",
      eyebrow: "Segmen · ejen pengurusan dan JMB",
      h1: "Perkhidmatan aircond untuk pengurus hartanah, seluruh portfolio",
      lead: "Ejen pengurusan bukan membeli pencucian. Ia membeli empat puluh kerja kecil yang mesti tiba sebagai satu jadual, satu invois dan satu laporan — dan ia menanggung aduan daripada setiap satu daripadanya.",
      intro: [
        "Halaman kondominium ditulis untuk satu blok. Halaman ini ditulis untuk mereka yang memegang beberapa: JMB dengan tiga menara, ejen pengurusan dengan dua belas bangunan, pasukan serahan pemaju yang masih dalam tempoh kecacatan. Kerjanya sama; pentadbirannya tidak.",
        "Apa yang portfolio perlukan itu membosankan dan penting: seorang untuk dihubungi, satu invois daripada empat puluh, rekod yang boleh dikemukakan di AGM, dan jadual yang tidak runtuh kerana seorang penyewa berubah fikiran. Itulah fokus halaman ini.",
      ],
      stockTitle: "Apa yang sebenarnya ada dalam sesuatu portfolio",
      stockIntro:
        "Tiga lapisan, dan lapisan tengah itulah tempat kebanyakan geseran berlaku.",
      stock: [
        {
          title: "Kawasan bersama di setiap blok",
          body: "Cassette koridor, lobi lif, pejabat pengurusan, gim dan bilik fungsi. Ini unit portfolio sendiri: dinilai seunit daripada senarai yang diterbitkan, diservis dalam satu jadual, diinvois sekali.",
        },
        {
          title: "Unit di dalam lot individu",
          body: "Unit dinding dan cassette kecil milik pemilik atau penyewa. Boleh diatur oleh ejen dan dibilkan seunit, atau ditinggalkan kepada pemilik — bezanya pentadbiran, bukan teknikal, dan kedua-duanya berkesan.",
        },
        {
          title: "Kerja sekali-sekala yang jatuh ke meja ejen",
          body: "Unit yang rosak ketika cuaca panas, kebocoran ke unit bawah, pemindahan sebelum penyewaan bermula. Inilah kerja yang tiada jadual, dan sebabnya satu kenalan lebih penting daripada diskaun.",
        },
      ],
      workTitle: "Bagaimana kerja portfolio ditadbir",
      workIntro:
        "Tiga tabiat membezakan portfolio yang berjalan lancar daripada yang sentiasa mengejar.",
      work: [
        {
          title: "Daftar portfolio, blok demi blok",
          body: "Setiap unit dilabel mengikut blok, tingkat dan kedudukan, dengan sistem dan kapasiti direkodkan sekali. Selepas itu jadual, invois dan laporan insiden merujuk perkara yang sama — dan itulah yang menjadikan pertukaran ejen pengurusan mampu dilalui.",
        },
        {
          title: "Satu invois, dipecahkan mengikut keperluan akaun",
          body: "Ejen menerima satu invois bulanan, dengan barisnya sudah diasingkan mengikut blok dan caj semula pemilik. Mengejar empat puluh invois berasingan daripada empat puluh lawatan ialah kos yang tiada siapa bajetkan.",
        },
        {
          title: "Pek laporan yang menjawab soalan AGM",
          body: "Apa yang diservis, apa yang ditemui, apa yang perlu bajet. Ejen yang boleh meletakkan satu halaman di hadapan jawatankuasa tidak akan ditanya kenapa kos aircond naik.",
        },
      ],
      scopeTitle: "Apa yang diliputi lawatan portfolio",
      scopeIntro:
        "Senarai semak biasa seunit, serta lapisan pentadbiran yang menjadikannya boleh digunakan merentas beberapa bangunan.",
      scope: [
        "Penapis dibasuh dan dipasang semula; panel dan selongsong dibersihkan.",
        "Gegelung dalam dibersihkan — kering pada servis, dibilas kimia pada cucian.",
        "Dulang takungan dibersihkan dan saluran dibuktikan, seunit.",
        "Pam cassette dan suis apungan diuji.",
        "Kondenser luar dibersihkan di tempatnya, blok demi blok.",
        "Bacaan dan penemuan dicatat seunit, dan diserahkan kepada ejen sebagai fail dan bukan panggilan telefon.",
      ],
      excludedTitle: "Di luar perkhidmatan",
      excluded: [
        "Loji ducted, VRV dan air sejuk di menara baharu — di luar apa yang kami ambil.",
        "Lif, sistem kebakaran, infrastruktur elektrik dan fabrik bangunan — bukan bidang kami.",
        "Mengutip bayaran daripada pemilik individu — ejen membil, kami membil ejen.",
      ],
      priceTitle: "Dari mana angka portfolio datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, daripada senarai yang diterbitkan — dengan tangga pukal dari dua puluh unit. Portfolio hampir selalu mencapainya: dua blok cassette kawasan bersama sudah memadai, dan kadar 20–49 serta 50–99 dikenakan seunit tanpa rundingan.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette kawasan bersama: RM 160–340 untuk servis dan RM 190–370 untuk cucian, mengikut kapasiti.",
          key: "cassetteServicing",
        },
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit lot dan pejabat pengurusan: RM 120–170 untuk servis dan RM 160–250 untuk cucian.",
          key: "wallMountServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Kadar 20–49 dan 50–99 yang diterbitkan, dikenakan merentas portfolio dan bukan per bangunan.",
          key: "bulkServicing",
        },
        {
          label: "Pakej penyelenggaraan tahunan",
          body: "Tujuh pakej tetap dari RM 399 hingga RM 3,999 setahun, berguna apabila jawatankuasa mahukan satu angka untuk diluluskan.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "Berapa kerap portfolio memerlukannya",
      rhythm: [
        "Kawasan bersama: servis setiap empat bulan dan cucian setiap enam, kerana ia berjalan sepanjang hari dan dilihat semua orang. Unit lot: setahun sekali sebagai lalai, lebih kerap jika penyewaan meminta.",
        "Rentak yang berguna ialah mengikut blok dan bukan mengikut bangunan: dua blok sebulan menyelesaikan portfolio dua belas bangunan dalam setahun tanpa sebarang bulan di mana semuanya tiba serentak.",
      ],
      faqTitle: "Soalan pengurusan hartanah",
      faqs: [
        {
          question: "Boleh kerja merentas beberapa bangunan dalam satu akaun?",
          answer:
            "Boleh. Satu kenalan, satu invois bulanan dengan baris dipecahkan mengikut blok, dan satu daftar bagi setiap bangunan. Itulah gunanya berurusan dengan portfolio dan bukan menempah setiap bangunan secara berasingan.",
        },
        {
          question: "Bagaimana pemilik individu dibilkan?",
          answer:
            "Dua cara: ejen mengutip dan kami membil ejen sekali, atau pemilik menempah dan membayar terus. Harga seunit sama dalam kedua-dua cara; hanya kertas kerjanya berubah.",
        },
        {
          question: "Apa berlaku jika unit rosak antara lawatan?",
          answer:
            'Ia dilaporkan dan disebut harga sebagai kerja berasingan, pada label unit itu supaya semua orang bercakap tentang mesin yang sama. Daftar menjadikannya cepat; tanpanya ia menjadi perbualan tentang "yang dekat lif".',
        },
        {
          question: "Adakah dokumentasi untuk AGM disediakan?",
          answer:
            "Laporan seunit mengikut blok: kerja dilakukan, bacaan, penemuan dan cadangan. Ia ditulis untuk difailkan dan dikemukakan, bukan dibaca sekali lalu hilang.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        { label: "Penyelenggaraan kondominium", key: "condominiumMaintenance" },
        {
          label: "Penyelenggaraan aircond korporat",
          key: "corporateMaintenance",
        },
        { label: "Kontrak penyelenggaraan", key: "maintenanceContract" },
        {
          label: "Subkontrak aircond untuk pengurusan fasiliti",
          key: "facilityManagementServices",
        },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar senarai portfolio dan pembahagian bil",
      quoteBody:
        "Beritahu bilangan blok, bilangan unit setiap satu, dan cara akaun perlu dipecahkan. Anda akan menerima angka seunit, satu jadual dan satu invois.",
      bookCta: "Tempah tinjauan portfolio",
      quoteCta: "Minta sebut harga",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "物业管理空调服务",
      description:
        "面向管理公司与 JMB 的空调保养：多栋物业、按台开票、租户协调、一位联系人，以及可提交业主大会的报告。",
      eyebrow: "场景 · 管理公司与 JMB",
      h1: "物业管理空调服务，覆盖整个物业组合",
      lead: "管理公司买的不是清洗。它买的是四十件小事，必须以一张排期表、一张发票、一份报告的样子交上来 —— 而每一件的投诉，都落在它身上。",
      intro: [
        "公寓那一页是为一栋楼写的。这一页写给手里握着好几栋的人：管三座塔楼的 JMB、管十二栋楼的管理公司、还在保修期里的开发商交付团队。活儿一模一样；行政不一样。",
        "物业组合需要的东西很无聊、也很要命：一个能打的人、一张发票而不是四十张、一份能在业主大会拿得出来的记录，还有一份不会因为某个租户改主意就崩掉的排期。这一页讲的就是这些。",
      ],
      stockTitle: "物业组合里实际有什么",
      stockIntro: "三层。中间那一层，是摩擦最多的地方。",
      stock: [
        {
          title: "每栋楼的公共区",
          body: "走廊卡式机、电梯厅、管理处、健身房与多功能室。这些是组合自己的机器：按已公布单价逐台计价，一张排期、一次开票。",
        },
        {
          title: "各户门内的机器",
          body: "属于业主或租户的壁挂机与小卡式机。可以由管理公司代约、按台开票，也可以留给业主自己 —— 差别在行政，不在技术，两种都行。",
        },
        {
          title: "落在管理公司桌上的临时活儿",
          body: "热浪里坏掉的机器、漏到楼下那户、租约开始前的移机。这类活儿没有排期，也正是「一个联系人」比「一个折扣」更值钱的原因。",
        },
      ],
      workTitle: "组合的活儿怎么管",
      workIntro: "三个习惯，区分「跑得顺的组合」和「永远在补课的组合」。",
      work: [
        {
          title: "一栋一栋的资产台账",
          body: "每台机器按楼栋、楼层、位置编号，系统与匹数一次登记。之后排期、发票与事故报告都指向同一件事 —— 这也是换管理公司时能交得出去的东西。",
        },
        {
          title: "一张发票，按账目需要拆开",
          body: "管理公司每月收一张发票，行项已经按楼栋拆好、可以照抄给业主。四十次上门追四十张发票，这份成本没人编过预算。",
        },
        {
          title: "能回答业主大会的问题的报告",
          body: "做了什么、发现了什么、该编什么预算。能拿出一页纸的管理公司，不会被问「空调这项怎么涨了」。",
        },
      ],
      scopeTitle: "组合一次上门包含什么",
      scopeIntro:
        "逐台的标准清单，加上让它能在多栋楼之间用得起来的行政那一层。",
      scope: [
        "清洗滤网并装回；清理面板与外壳。",
        "清洗室内蒸发器：常规保养干洗，化学清洗冲净。",
        "逐台清理接水盘、验证排水。",
        "测试卡式机水泵与浮子开关。",
        "逐栋在机器原位清洗室外冷凝器。",
        "逐台记录读数与发现，以文件形式交给管理公司，而不是一通电话。",
      ],
      excludedTitle: "服务之外",
      excluded: [
        "新塔楼的风管、VRV 与冷冻水机房 —— 不在我们承接的范围内。",
        "电梯、消防、电气基础设施与建筑本体 —— 不是我们的工种。",
        "向个别业主收款 —— 管理公司开票，我们向管理公司开票。",
      ],
      priceTitle: "组合的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，来自同一份已公布价目表 —— 二十台起进批量阶梯。组合几乎总能到：两栋楼的公共区卡式机就够了，而 20–49、50–99 是按台公布的，不用谈。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "公共区卡式机：按匹数保养 RM 160–340，清洗 RM 190–370。",
          key: "cassetteServicing",
        },
        {
          label: "壁挂机匹数价格",
          body: "各户与管理处机器：保养 RM 120–170，清洗 RM 160–250。",
          key: "wallMountServicing",
        },
        {
          label: "20 台起的批量价",
          body: "已公布的 20–49、50–99 每台单价 —— 按整个组合计算，不是按单栋算。",
          key: "bulkServicing",
        },
        {
          label: "年度保养套餐",
          body: "七个固定套餐，每年 RM 399 至 RM 3,999，适合管委会想「批一个数字」的时候。",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "组合多久需要一次",
      rhythm: [
        "公共区：每四个月一次保养、每六个月一次清洗，因为它们整天运行、人人看得见。各户机器：默认一年一次，租约要求的更勤。",
        "有用的节奏是按楼栋而不是按整栋物业：一个月两栋，十二栋的组合一年走完，没有哪个月是所有事情一起压上来。",
      ],
      faqTitle: "物业管理常见问题",
      faqs: [
        {
          question: "一个账户能覆盖多栋楼吗？",
          answer:
            "可以。一位联系人、一张按月发票（行项按楼栋拆开）、每栋一份台账。这正是「按组合合作」和「一栋一栋约」的区别。",
        },
        {
          question: "个别业主怎么收费？",
          answer:
            "两种：管理公司统一收取、我们只向管理公司开一张票；或业主自己约、自己付。两种方式每台价格相同，变的只是纸面。",
        },
        {
          question: "两次上门之间机器坏了怎么办？",
          answer:
            "作为单独工程记录并报价，写在机器编号上，大家谈的是同一台。有台账就很快；没有，就变成「电梯旁边那台」的对话。",
        },
        {
          question: "会提供业主大会要的文件吗？",
          answer:
            "按楼栋的逐台报告：做了什么、读数、发现与建议。写它是为了归档和拿出来用，不是看一遍就丢。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "公寓保养", key: "condominiumMaintenance" },
        { label: "企业空调维护", key: "corporateMaintenance" },
        { label: "保养合约", key: "maintenanceContract" },
        { label: "设施管理空调分包", key: "facilityManagementServices" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把物业清单和开票拆法发给我们",
      quoteBody:
        "告诉我们多少栋、每栋多少台、账目需要怎么拆。你会拿到每台价格、一张排期和一张发票。",
      bookCta: "预约组合勘查",
      quoteCta: "索取报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
  facilityManagement: {
    en: {
      title: "Air-Cond Service for Facility Managers",
      description:
        "Air-cond subcontracting for facility management companies: work orders in your format, a PPM calendar per site, per-unit reports and one invoice.",
      eyebrow: "Segment · facility management companies and FM teams",
      h1: "The air-cond trade behind a facility management contract",
      lead: "An FM company signs for everything in a building. The air-cond is one line in that contract — and usually the line that produces the most complaints per ringgit. This page is for the people who carry that line and would rather not employ a refrigeration team to service it.",
      intro: [
        "The property management page is written for the party holding the relationship with the owners. This one is written for the party holding the relationship with the client: an integrated FM company, a corporate facilities department, an M&E contractor whose scope includes air-cond while its own technicians are electricians, or an owner who has outsourced the whole building and now needs a trade behind the contract.",
        "What that party needs from a subcontractor is not a discount. It is a partner that can be booked like a resource — arrives when scheduled, works to a scope agreed in writing, leaves a record per unit, and never leaves the FM unprepared in front of its own client.",
      ],
      stockTitle: "What an FM contract actually contains",
      stockIntro: "Three kinds of work, and only the first one is planned.",
      stock: [
        {
          title: "PPM across the estate",
          body: "Quarterly, half-yearly or annual visits per the contract, by site and by system, each one closed with a report. This is the part that can be scheduled a year ahead and priced without a survey.",
        },
        {
          title: "Reactive work orders",
          body: "A cassette fails at four in the afternoon, a tenant reports a smell, a leak shows in a ceiling tile. No calendar, only response — and the response is what the client remembers when the contract is renewed.",
        },
        {
          title: "Project work",
          body: "Installation, dismantling, relocation, a plant replacement. Usually tied to a fit-out or a budget cycle, and usually quoted rather than listed, because the conditions on site decide the price.",
        },
      ],
      workTitle: "How a subcontract runs here",
      workIntro:
        "The difference between a trade that is easy to work with and one that is not is almost entirely administrative.",
      work: [
        {
          title: "Work orders in your format",
          body: "Your reference, site, unit label, scope and access window come to us as they are. Our confirmation returns the same reference, so it can be matched in your CMMS without anyone retyping an address.",
        },
        {
          title: "A calendar per site, issued before the year starts",
          body: "So the schedule you show your client and the schedule we work to are the same document. Changes are made once, and both sides see the same version.",
        },
        {
          title: "Records that survive an audit",
          body: "Per unit: what was measured before and after, what was cleaned, what was found, and photographs where a defect has to be proved rather than described. Issued as a file per site, not as a phone call.",
        },
      ],
      scopeTitle: "What we take on",
      scopeIntro:
        "The trade, the paperwork and the site conduct that a client will not complain about.",
      scope: [
        "Every wall-mounted split and ceiling cassette on site: service, chemical wash, overhaul, gas work and parts replacement.",
        "Scheduled PPM per site, with per-unit reports issued against the agreed calendar.",
        "Reactive attendance at the published rates, quoted per work order where the fault is not yet known.",
        "Installation, dismantling and relocation inside a site, coordinated with the fit-out or tenancy programme.",
        "A unit register per site, built once and maintained, so a work order can name a machine instead of a room.",
        "Site conduct: worker identification, permit-to-work and induction compliance, floor protection, and waste carried out.",
      ],
      excludedTitle: "What stays outside the subcontract",
      excluded: [
        "Ducted, VRV and chilled-water central plant — outside what we take, so it is neither a project nor a PPM line for us.",
        "BMS and controls, electrical infrastructure, lifts and fire systems — other trades, and we say so instead of absorbing them.",
        "A standing twenty-four-hour promise. We work Monday to Saturday, 9am to 7pm; night and Sunday work is arranged in advance and priced for that visit. If your contract sells 24/7 cover, we will say plainly that we cannot be the whole answer.",
      ],
      priceTitle: "Where the figures come from",
      priceBody:
        "Subcontract work is priced from the same published list the public sees — per unit, by system and capacity — with the bulk ladder from twenty units. There is no separate subcontractor tariff and no hidden margin. What changes is the paperwork: a quotation per work order, or a monthly invoice against an approved schedule, with the lines split by site.",
      priceLinks: [
        {
          label: "Wall-mounted capacity prices",
          body: "Typical office and tenanted units: RM 120–170 to service and RM 160–250 to wash, by capacity.",
          key: "wallMountServicing",
        },
        {
          label: "Ceiling cassette capacity prices",
          body: "Common areas and open floors: RM 160–340 to service and RM 190–370 to wash, by capacity.",
          key: "cassetteServicing",
        },
        {
          label: "Bulk rates from 20 units",
          body: "The published 20–49 and 50–99 rates apply per unit across an estate, not per building.",
          key: "bulkServicing",
        },
        {
          label: "Annual maintenance packages",
          body: "Seven fixed packages from RM 399 to RM 3,999 a year, useful where a client wants a single approved figure.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "Frequencies that survive a contract",
      rhythm: [
        "Offices and retail: every four months for common areas and every six for tenanted space. Clinics and restaurants take the shorter interval, because their load is grease and footfall rather than running hours.",
        "A contract that buys fewer visits than the equipment needs is not efficiency. A cassette running twelve hours a day and washed twice a year is a compressor claim being written in advance — and the claim lands on the FM, not on the trade that skipped the wash.",
      ],
      faqTitle: "Facility management questions",
      faqs: [
        {
          question:
            "Can you work behind our contract, under our scope and our paperwork?",
          answer:
            "Yes — that is the point of this page. Your client sees your name, your work order and your report; we supply the trade, the per-unit records and the site conduct. We do not approach your client for work, and we do not put our branding on your sites.",
        },
        {
          question: "Can you take work orders in our CMMS format?",
          answer:
            "Yes. Send the reference, site, unit label and access window; the closing report comes back under the same reference. No second system and no parallel spreadsheet — that is exactly the administrative load an FM does not need.",
        },
        {
          question:
            "What documentation can you give us for vendor registration?",
          answer:
            "Tell us at the enquiry stage what the pack requires. We send what we hold before any work order is raised, so nothing is promised in a registration form that cannot be produced later at a site.",
        },
        {
          question: "How does a new site start?",
          answer:
            "With a register: we walk the site, count and label every unit, record system, capacity and condition, and agree the calendar from that. For a mid-size office it is half a day, and it is the visit that makes every later work order unambiguous.",
        },
        {
          question: "Do you cover sites outside the Klang Valley?",
          answer:
            "We work across Selangor, Kuala Lumpur and Putrajaya, sub-areas included, with the whole team available for any site in that area. For a site further out, ask before you bid it — we would rather decline than fail a contract you have already signed.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Commercial servicing overview", key: "commercial" },
        {
          label: "Corporate air-cond maintenance",
          key: "corporateMaintenance",
        },
        {
          label: "Property management services",
          key: "propertyManagementServices",
        },
        { label: "Bulk servicing and rates", key: "bulkServicing" },
        { label: "Maintenance contracts", key: "maintenanceContract" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the site list and your work-order format",
      quoteBody:
        "How many sites, how many units at each, the frequencies your contract promises, and the format your work orders arrive in. You get a per-unit figure per site and a calendar you can put in front of your client.",
      bookCta: "Book a site survey",
      quoteCta: "Request a subcontract quotation",
      warranty:
        "Price confirmed in writing before work; one-month workmanship warranty.",
    },
    ms: {
      title: "Subkontrak Aircond untuk Fasiliti",
      description:
        "Subkontrak aircond untuk syarikat pengurusan fasiliti: pesanan kerja mengikut format anda, kalendar PPM setiap tapak, laporan seunit dan satu invois.",
      eyebrow: "Segmen · syarikat pengurusan fasiliti dan pasukan FM",
      h1: "Tukang aircond di belakang kontrak pengurusan fasiliti anda",
      lead: "Syarikat FM menandatangani untuk seluruh bangunan. Aircond ialah satu baris dalam kontrak itu — dan biasanya baris yang menghasilkan aduan terbanyak bagi setiap ringgit. Halaman ini untuk mereka yang memikul baris itu dan lebih suka tidak mengupah pasukan penyejukan sendiri.",
      intro: [
        "Halaman pengurusan hartanah ditulis untuk pihak yang memegang hubungan dengan pemilik. Halaman ini ditulis untuk pihak yang memegang hubungan dengan klien: syarikat FM bersepadu, jabatan fasiliti korporat, kontraktor M&E yang skopnya merangkumi aircond sedangkan jurutekniknya ialah juruelektrik, atau pemilik yang telah menyerahkan seluruh bangunan dan kini memerlukan tukang di belakang kontrak.",
        "Apa yang pihak itu perlukan daripada subkontraktor bukan diskaun. Ia perlukan rakan yang boleh ditempah seperti sumber: tiba mengikut jadual, bekerja mengikut skop yang dipersetujui secara bertulis, meninggalkan rekod seunit, dan tidak pernah membuat pihak FM terkedu di hadapan kliennya sendiri.",
      ],
      stockTitle: "Apa yang sebenarnya ada dalam kontrak FM",
      stockIntro: "Tiga jenis kerja, dan hanya yang pertama dirancang.",
      stock: [
        {
          title: "PPM seluruh estet",
          body: "Lawatan suku tahunan, separuh tahunan atau tahunan mengikut kontrak, mengikut tapak dan sistem, setiap satu ditutup dengan laporan. Inilah bahagian yang boleh dijadualkan setahun lebih awal dan dinilai tanpa tinjauan.",
        },
        {
          title: "Pesanan kerja reaktif",
          body: "Cassette rosak pukul empat petang, penyewa melaporkan bau, kebocoran kelihatan pada jubin siling. Tiada kalendar, hanya respons — dan respons itulah yang diingati klien apabila kontrak diperbaharui.",
        },
        {
          title: "Kerja projek",
          body: "Pemasangan, penanggalan, pemindahan, penggantian loji. Biasanya terikat pada kerja ubah suai atau kitaran bajet, dan biasanya disebut harga dan bukan disenaraikan, kerana keadaan di tapak menentukan harganya.",
        },
      ],
      workTitle: "Bagaimana subkontrak dijalankan di sini",
      workIntro:
        "Beza antara tukang yang senang diurus dan yang tidak hampir seluruhnya pentadbiran.",
      work: [
        {
          title: "Pesanan kerja mengikut format anda",
          body: "Rujukan, tapak, label unit, skop dan tetingkap akses anda sampai kepada kami seperti adanya. Pengesahan kami memulangkan rujukan yang sama, jadi ia boleh dipadankan dalam CMMS anda tanpa sesiapa menaip semula alamat.",
        },
        {
          title: "Kalendar setiap tapak, dikeluarkan sebelum tahun bermula",
          body: "Supaya jadual yang anda tunjukkan kepada klien dan jadual yang kami kerjakan ialah dokumen yang sama. Perubahan dibuat sekali, dan kedua-dua pihak melihat versi yang sama.",
        },
        {
          title: "Rekod yang tahan audit",
          body: "Seunit: apa yang diukur sebelum dan selepas, apa yang dibersihkan, apa yang ditemui, dan gambar di mana kecacatan perlu dibuktikan dan bukan sekadar diceritakan. Dikeluarkan sebagai fail setiap tapak, bukan panggilan telefon.",
        },
      ],
      scopeTitle: "Apa yang kami ambil",
      scopeIntro:
        "Kerja, dokumen dan tingkah laku di tapak yang tidak akan diadukan klien.",
      scope: [
        "Setiap unit dinding dan cassette siling di tapak: servis, cuci kimia, overhaul, kerja gas dan penggantian alat.",
        "PPM berjadual setiap tapak, dengan laporan seunit dikeluarkan mengikut kalendar yang dipersetujui.",
        "Kehadiran reaktif pada kadar yang diterbitkan, disebut harga setiap pesanan kerja jika kerosakan belum diketahui.",
        "Pemasangan, penanggalan dan pemindahan dalam tapak, diselaraskan dengan program ubah suai atau penyewaan.",
        "Daftar unit setiap tapak, dibina sekali dan diselenggara, supaya pesanan kerja boleh menamakan mesin dan bukan bilik.",
        "Tingkah laku di tapak: pengenalan pekerja, pematuhan permit kerja dan induksi, perlindungan lantai, dan sampah dibawa keluar.",
      ],
      excludedTitle: "Apa yang kekal di luar subkontrak",
      excluded: [
        "Loji pusat ducted, VRV dan air sejuk — di luar apa yang kami ambil, jadi ia bukan projek mahupun baris PPM untuk kami.",
        "BMS dan kawalan, infrastruktur elektrik, lif dan sistem kebakaran — bidang lain, dan kami nyatakan begitu daripada menyerapnya.",
        "Janji dua puluh empat jam yang tetap. Kami bekerja Isnin hingga Sabtu, 9 pagi hingga 7 malam; kerja malam dan Ahad diatur lebih awal dan dinilai untuk lawatan itu. Jika kontrak anda menjual perlindungan 24/7, kami akan katakan dengan jelas bahawa kami tidak boleh menjadi jawapan sepenuhnya.",
      ],
      priceTitle: "Dari mana angka datang",
      priceBody:
        "Kerja subkontrak dinilai daripada senarai yang sama diterbitkan kepada orang awam — seunit, mengikut sistem dan kapasiti — dengan tangga pukal dari dua puluh unit. Tiada tarif subkontraktor berasingan dan tiada margin tersembunyi. Yang berubah ialah dokumen: sebut harga setiap pesanan kerja, atau invois bulanan terhadap jadual yang diluluskan, dengan baris diasingkan mengikut tapak.",
      priceLinks: [
        {
          label: "Harga kapasiti unit dinding",
          body: "Unit pejabat dan penyewa biasa: RM 120–170 untuk servis dan RM 160–250 untuk cucian, mengikut kapasiti.",
          key: "wallMountServicing",
        },
        {
          label: "Harga kapasiti cassette siling",
          body: "Kawasan bersama dan lantai terbuka: RM 160–340 untuk servis dan RM 190–370 untuk cucian, mengikut kapasiti.",
          key: "cassetteServicing",
        },
        {
          label: "Kadar pukal dari 20 unit",
          body: "Kadar 20–49 dan 50–99 yang diterbitkan dikenakan seunit merentas estet, bukan per bangunan.",
          key: "bulkServicing",
        },
        {
          label: "Pakej penyelenggaraan tahunan",
          body: "Tujuh pakej tetap dari RM 399 hingga RM 3,999 setahun, berguna apabila klien mahu satu angka untuk diluluskan.",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "Kekerapan yang bertahan dalam kontrak",
      rhythm: [
        "Pejabat dan runcit: setiap empat bulan untuk kawasan bersama dan setiap enam bulan untuk ruang penyewa. Klinik dan restoran mengambil selang lebih pendek, kerana beban mereka ialah minyak dan lalu lintas orang, bukan jam operasi.",
        "Kontrak yang membeli lawatan lebih sedikit daripada keperluan peralatan bukan kecekapan. Cassette yang beroperasi dua belas jam sehari dan dicuci dua kali setahun ialah tuntutan kompressor yang ditulis lebih awal — dan tuntutan itu jatuh pada pihak FM, bukan pada tukang yang melangkau cucian.",
      ],
      faqTitle: "Soalan pengurusan fasiliti",
      faqs: [
        {
          question:
            "Bolehkah anda bekerja di belakang kontrak kami, mengikut skop dan dokumen kami?",
          answer:
            "Boleh — itulah tujuan halaman ini. Klien anda melihat nama anda, pesanan kerja anda dan laporan anda; kami membekalkan kerja, rekod seunit dan tingkah laku di tapak. Kami tidak mendekati klien anda untuk kerja, dan kami tidak meletakkan jenama kami di tapak anda.",
        },
        {
          question:
            "Bolehkah anda menerima pesanan kerja dalam format CMMS kami?",
          answer:
            "Boleh. Hantar rujukan, tapak, label unit dan tetingkap akses; laporan penutup kembali dengan rujukan yang sama. Tiada sistem kedua dan tiada hamparan selari — itulah beban pentadbiran yang tidak diperlukan oleh pihak FM.",
        },
        {
          question:
            "Dokumen apa yang boleh diberikan untuk pendaftaran vendor?",
          answer:
            "Beritahu kami semasa pertanyaan apa yang diperlukan oleh pek itu. Kami menghantar apa yang kami miliki sebelum sebarang pesanan kerja dikeluarkan, supaya tiada janji dalam borang pendaftaran yang tidak dapat dikemukakan kemudian di tapak.",
        },
        {
          question: "Bagaimana tapak baharu dimulakan?",
          answer:
            "Dengan daftar: kami meninjau tapak, mengira dan melabel setiap unit, merekod sistem, kapasiti dan keadaan, dan bersetuju kalendar daripada itu. Untuk pejabat sederhana besar ia mengambil masa separuh hari, dan itulah lawatan yang menjadikan setiap pesanan kerja kemudian tidak kabur.",
        },
        {
          question: "Adakah anda meliputi tapak di luar Lembah Klang?",
          answer:
            "Kami bekerja di seluruh Selangor, Kuala Lumpur dan Putrajaya, termasuk sub-kawasan, dengan seluruh pasukan tersedia untuk mana-mana tapak di kawasan itu. Untuk tapak lebih jauh, tanya sebelum anda membuat tawaran — kami lebih suka menolak daripada menggagalkan kontrak yang telah anda tandatangani.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Gambaran servis komersial", key: "commercial" },
        {
          label: "Penyelenggaraan aircond korporat",
          key: "corporateMaintenance",
        },
        {
          label: "Perkhidmatan pengurusan hartanah",
          key: "propertyManagementServices",
        },
        { label: "Servis pukal dan kadar", key: "bulkServicing" },
        { label: "Kontrak penyelenggaraan", key: "maintenanceContract" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar senarai tapak dan format pesanan kerja anda",
      quoteBody:
        "Berapa banyak tapak, berapa unit setiap satu, kekerapan yang dijanjikan kontrak anda, dan format pesanan kerja anda. Anda mendapat angka seunit bagi setiap tapak dan kalendar yang boleh ditunjukkan kepada klien.",
      bookCta: "Tempah tinjauan tapak",
      quoteCta: "Minta sebut harga subkontrak",
      warranty:
        "Harga disahkan secara bertulis sebelum kerja; jaminan kerja satu bulan.",
    },
    zh: {
      title: "设施管理公司的空调分包团队",
      description:
        "面向设施管理公司与内部 Facilities 部门的空调分包：按你的工单编号接单、每个站点一份年度保养日历、逐台读数与报告、按站点拆分的一张发票，价格沿用公开价目表。",
      eyebrow: "细分 · 设施管理公司与 FM 团队",
      h1: "站在设施管理合同背后的空调班底",
      lead: "设施管理公司签下的是整栋楼。空调只是合同里的一行，却往往是每一块钱里投诉最多的一行。这一页写给背着这一行、又不打算自己养一支制冷队伍的人。",
      intro: [
        "物业公司那一页写给与业主打交道的甲方；这一页写给与客户打交道的乙方：综合设施管理公司、企业行政与设施部门、承接范围里有空调但技师是电工的机电承包商，以及把整栋楼外包出去、如今需要在合同背后找一支班底的业主。",
        "这样的公司要找的分包商，不是折扣。它要的是一支可以被当作资源来排期的人：按时到、按书面确认的范围干活、逐台留下记录，并且从不让它在自己客户面前显得没准备好。",
      ],
      stockTitle: "一份 FM 合同里到底有什么",
      stockIntro: "三类工作，只有第一类是可以排期的。",
      stock: [
        {
          title: "全物业的计划性保养 PPM",
          body: "按合同做季度、半年或年度上门，按站点、按系统分，每一次都以报告收尾。这一段可以提前一年排好，也可以不看现场就报价。",
        },
        {
          title: "被动工单",
          body: "下午四点卡式机跳停、租户说有味道、天花板出现水渍。没有日历，只有响应 —— 而续约时客户记住的正是这个响应。",
        },
        {
          title: "工程类工作",
          body: "安装、拆机、移位、换机。通常绑在装修或预算周期上，也通常是勘查后报价而不是列表定价，因为现场条件决定价格。",
        },
      ],
      workTitle: "这里的分包是怎么跑的",
      workIntro: "一个班组好不好合作，差别几乎全在行政那一层。",
      work: [
        {
          title: "按你的格式接工单",
          body: "你的编号、站点、机位标签、范围和进场时间窗原样到我们手上；确认时回同一个编号，可以直接在你的 CMMS 里对上，不需要任何人重打地址。",
        },
        {
          title: "每个站点一份日历，年前发出",
          body: "这样你给客户看的排期和我们照着干的排期是同一份文件。改动只做一次，两边看到的是同一个版本。",
        },
        {
          title: "经得起查的记录",
          body: "逐台记录：前后读数、洗了什么、发现了什么，需要拿证据说话的缺陷附照片。按站点出一份文件，而不是一通电话。",
        },
      ],
      scopeTitle: "我们接下来做的事",
      scopeIntro: "技术、文件，以及不会被客户投诉的现场举止。",
      scope: [
        "现场所有壁挂机与天花卡式机：保养、化学清洗、大修、加气与换件。",
        "按站点的计划性保养，逐台报告，对着已确认的日历出。",
        "按公开价目表接被动工单；故障未明时按单报价。",
        "站点内的安装、拆机与移位，配合装修或租户进场时间表。",
        "每个站点一份机型登记册，建一次、长期维护，让工单可以直接点名机器而不是房间。",
        "现场举止：工人证件、许可证与安全入场合规、地面保护、垃圾带走。",
      ],
      excludedTitle: "分包范围之外",
      excluded: [
        "管道机、VRV 与冷冻水中央机组 —— 不在我们承接的范围内，既不是工程，也不是保养行项。",
        "楼宇自控、电气基础设施、电梯与消防 —— 属于别的工种，我们直说，而不是硬接下来。",
        "固定的二十四小时承诺。我们周一到周六、上午九点到晚上七点作业；夜间与周日需要提前安排并按那一次上门计价。如果你的合同卖的是 24/7，我们会坦白说我们不能成为全部答案。",
      ],
      priceTitle: "数字从哪里来",
      priceBody:
        "分包沿用对公众公开的同一份价目表 —— 按系统与能力逐台计价，二十台起进入公开的批量阶梯。没有另一套分包价，也没有藏起来的差价。变的是文书：一张工单一份报价，或者对着已确认的排期月结，发票按站点分行。",
      priceLinks: [
        {
          label: "壁挂机按能力价格",
          body: "写字楼与租户机常见档：保养 RM 120–170、清洗 RM 160–250，按能力。",
          key: "wallMountServicing",
        },
        {
          label: "天花卡式机按能力价格",
          body: "公共区域与开放楼层：保养 RM 160–340、清洗 RM 190–370，按能力。",
          key: "cassetteServicing",
        },
        {
          label: "二十台起的批量价",
          body: "公开的 20–49 与 50–99 档，按整片物业逐台适用，而不是按单栋。",
          key: "bulkServicing",
        },
        {
          label: "年度保养合约",
          body: "七档固定年费，RM 399 到 RM 3,999，适合客户需要一个数字去批预算。",
          key: "maintenanceContract",
        },
      ],
      rhythmTitle: "能撑住合同的频率",
      rhythm: [
        "写字楼与零售：公共区域每四个月一次，租户空间每六个月一次。诊所与餐厅取更短的间隔，因为它们的负荷是油污和人流，不是运行小时。",
        "买得比设备需要的次数更少的合同，不叫效率。每天跑十二小时、一年只洗两次的卡式机，是一张提前写好的压缩机索赔单 —— 而这张单落在 FM 身上，不落在省掉那次清洗的班组身上。",
      ],
      faqTitle: "设施管理常见问题",
      faqs: [
        {
          question: "可以挂在我们合同后面，按我们的范围和文件来做吗？",
          answer:
            "可以，这一页就是为这个写的。你的客户看到的是你的名字、你的工单和你的报告；我们提供技术、逐台记录和现场举止。我们不会去接触你的客户抢活，也不会在你的站点上挂自己的品牌。",
        },
        {
          question: "能按我们 CMMS 的格式接工单吗？",
          answer:
            "可以。给编号、站点、机位标签和进场时间窗，收尾报告用同一个编号回。不另开一套系统，也不另做一张平行表格 —— 那正是 FM 不需要的行政负担。",
        },
        {
          question: "供应商注册需要什么文件？",
          answer:
            "在询价阶段告诉我们那份清单要什么。开工单之前我们先把自己手上的给你，这样注册表里不会写下将来在现场拿不出来的承诺。",
        },
        {
          question: "新站点怎么开始？",
          answer:
            "先做登记册：上门走一遍，清点并给每台机器贴标签，记录系统、能力和状况，再据此排日历。中型写字楼大约半天，而正是这一趟让之后每一张工单都不含糊。",
        },
        {
          question: "巴生谷以外的站点接不接？",
          answer:
            "雪兰莪、吉隆坡与布城全境，包括各分区，整支队伍对这片区域的任何站点都可用。更远的地方请在投标前来问 —— 我们宁愿推掉，也不愿意让你签下一份我们做不到的合同。",
        },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "商业服务总览", key: "commercial" },
        { label: "企业空调维保", key: "corporateMaintenance" },
        { label: "物业管理服务", key: "propertyManagementServices" },
        { label: "批量保养与费率", key: "bulkServicing" },
        { label: "保养合约", key: "maintenanceContract" },
        { label: "完整价目表", key: "pricing" },
      ],
      quoteTitle: "把站点清单和你的工单格式发给我们",
      quoteBody:
        "多少个站点、每处多少台、合同承诺的频率，以及工单到你手上是什么格式。你拿到按站点分列的每台价格，和一份可以直接放在客户面前的日历。",
      bookCta: "预约现场勘查",
      quoteCta: "索取分包报价",
      warranty: "开工前书面确认价格；施工保修一个月。",
    },
  },
};
