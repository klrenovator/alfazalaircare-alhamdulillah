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
  | "shoppingMall";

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
};

export const segmentKeys: SegmentKey[] = [
  "office",
  "commercialBuilding",
  "condominium",
  "hotel",
  "restaurant",
  "shoppingMall",
];

export const segmentCopy: Record<SegmentKey, Record<Locale, SegmentCopy>> = {
  office: {
    en: {
      title: "Office Aircond Servicing in KL and Selangor",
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
          body: "Open floors are cassette country: one panel serves a cluster of desks, the ceiling void hides the pipework and the drain pump. Cassette servicing is priced per unit by capacity, from RM 160 at 1.0–1.5 HP to RM 290 at 4.0–6.0 HP, and the visit runs longer than a wall unit because the panel comes down and the pump is proved.",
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
          body: "Each unit is labelled by floor and position, and the report says what was found, not just what was cleaned. When a unit fails, the question \"when was it last serviced and what did it look like?\" has an answer that is not somebody's memory.",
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
        "Ducted, VRV and central chilled-water systems — these are quoted after a site survey rather than at a published rate.",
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
          body: "Normal servicing RM 160–290 and chemical wash RM 190–320 by capacity, for the cassettes on the open floor.",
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
        { label: "Corporate air-cond maintenance", key: "corporateMaintenance" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the floor plan and the unit count",
      quoteBody:
        "Tell us how many units, what type they are and when the floor can spare them. You get the bands confirmed, the price in writing and a schedule that survives contact with a working week.",
      bookCta: "Book an office servicing visit",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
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
          body: "Lantai terbuka ialah wilayah cassette: satu panel melayani sekumpulan meja, ruang siling menyembunyikan paip dan pam saliran. Servis cassette dikenakan seunit mengikut kapasiti, dari RM 160 pada 1.0–1.5 HP hingga RM 290 pada 4.0–6.0 HP, dan lawatannya lebih lama daripada unit dinding kerana panel dibuka dan pam dibuktikan.",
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
          body: "Setiap unit dilabel mengikut tingkat dan kedudukan, dan laporan menyatakan apa yang ditemui, bukan sekadar apa yang dicuci. Apabila satu unit rosak, soalan \"bila kali terakhir ia diservis dan bagaimana rupanya?\" ada jawapan yang bukan ingatan seseorang.",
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
        "Sistem ducted, VRV dan air sejuk berpusat — ini disebut harga selepas tinjauan tapak, bukan pada kadar yang diterbitkan.",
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
          body: "Servis biasa RM 160–290 dan cuci kimia RM 190–320 mengikut kapasiti, untuk cassette di ruang terbuka.",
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
        { label: "Penyelenggaraan aircond korporat", key: "corporateMaintenance" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar pelan lantai dan bilangan unit",
      quoteBody:
        "Beritahu bilangan unit, jenisnya dan bila lantai boleh melepaskannya. Anda akan menerima pengesahan kelas, harga bertulis dan jadual yang bertahan sepanjang minggu bekerja.",
      bookCta: "Tempah lawatan servis pejabat",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "吉隆坡与雪兰莪办公室空调保养",
      description:
        "按办公时间安排的办公室空调保养：分区轮做、卡式机与壁挂机同一张表、逐台记录，以及一张发票。",
      eyebrow: "场景 · 办公室",
      h1: "按工作日节奏安排的办公室空调保养",
      lead: "办公室并不需要空调洗得比别人快。它需要的是：不把整层清空、不摊开一叠各开各的发票，并且在第八个月某台机器坏掉时，能查到当时是哪一台。",
      intro: [
        "巴生谷大多数办公室都跑着混合机队：开放区与会议室的卡式机，机房、后场办公区和套间的壁挂机。两套系统、两个价格档，还得把排期塞在早会与六点下班之间。",
        "这一页讲的就是排期和记录。价格本身与其他页面完全一样 —— 办公室没有加价，也不会因为「商用」两个字在单价上加钱。",
      ],
      stockTitle: "办公室通常装的是什么",
      stockIntro: "决定一次上门多少钱、要多久的，是三件事；没有一件是楼层面积。",
      stock: [
        {
          title: "开放区的卡式机",
          body: "开放办公区是卡式机的地盘：一块面板照顾一组工位，吊顶里藏着管道和排水泵。卡式机按匹数逐台计价，1.0–1.5 匹 RM 160 起，4.0–6.0 匹 RM 290，上门时间比壁挂机长，因为要拆面板、要验证水泵。",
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
      workIntro: "清洗本身是最容易的部分。真正决定这次上门是「打扰」还是「没感觉」的，是下面三件事。",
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
        "风管机、VRV 与中央冷冻水系统 —— 这些在实地勘查后报价，不按公布单价计。",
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
          body: "开放区卡式机：常规保养按匹数 RM 160–290，化学清洗 RM 190–320。",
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
          body: "Common areas run ceiling cassettes, often the largest ones in the building: 3.0–3.5 HP over a lift lobby, 4.0–6.0 HP over a reception hall. Those are the units that are seen by everybody and serviced by nobody until a tenant complains about the smell near the lifts.",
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
        "Chilled-water systems, cooling towers, VRV and ducted plants — quoted after a survey, not at a published rate.",
        "Lift, fire and electrical services — reported when we see something, never touched by us.",
        "Structural work, ceiling replacement and re-grouting around a leak that turns out to be building fabric.",
      ],
      priceTitle: "Where a building's figures come from",
      priceBody:
        "Every unit is priced by system and capacity, from the same list as a house. A building's invoice is those unit prices, with the published bulk ladder applied once the site passes twenty units — and with the access and scheduling built into the plan rather than the rate.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Common-area cassettes, from RM 160 for 1.0–1.5 HP to RM 290 for 4.0–6.0 HP on a normal service.",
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
        { label: "Corporate air-cond maintenance", key: "corporateMaintenance" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Bulk air-cond servicing", key: "bulkServicing" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Survey first, then a building figure",
      quoteBody:
        "Send the floor count, the unit count if you have it, and how access works. We survey, label the units and quote floor by floor — or per unit, if that is what the budget needs.",
      bookCta: "Book a building survey",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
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
          body: "Kawasan bersama menggunakan cassette siling, selalunya yang terbesar dalam bangunan: 3.0–3.5 HP di lobi lif, 4.0–6.0 HP di dewan penerimaan. Itulah unit yang dilihat semua orang dan tidak diservis sesiapa sehingga penyewa mengadu tentang bau berhampiran lif.",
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
        "Sistem air sejuk, menara penyejuk, VRV dan loji ducted — disebut harga selepas tinjauan, bukan pada kadar yang diterbitkan.",
        "Perkhidmatan lif, kebakaran dan elektrik — dilaporkan apabila kami nampak, tidak pernah disentuh oleh kami.",
        "Kerja struktur, penggantian siling dan penggilingan semula di sekeliling kebocoran yang ternyata masalah fabrik bangunan.",
      ],
      priceTitle: "Dari mana angka sesebuah bangunan datang",
      priceBody:
        "Setiap unit dinilai mengikut sistem dan kapasiti, daripada senarai yang sama seperti rumah. Invois bangunan ialah harga unit itu, dengan tangga kadar pukal yang diterbitkan dikenakan sebaik tapak melepasi dua puluh unit — dan dengan akses serta penjadualan dibina dalam pelan, bukan pada kadar.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette kawasan bersama, dari RM 160 untuk 1.0–1.5 HP hingga RM 290 untuk 4.0–6.0 HP pada servis biasa.",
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
        { label: "Penyelenggaraan aircond korporat", key: "corporateMaintenance" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Servis aircond pukal", key: "bulkServicing" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Tinjauan dahulu, kemudian angka bangunan",
      quoteBody:
        "Hantar bilangan tingkat, bilangan unit jika ada, dan cara akses berjalan. Kami membuat tinjauan, melabel unit dan menyebut harga tingkat demi tingkat — atau seunit, jika itu yang diperlukan bajet.",
      bookCta: "Tempah tinjauan bangunan",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "商业大楼空调保养服务",
      description:
        "面向业主与楼管的多层空调保养：竖井与电梯进出、公共区与租户楼层分开、资产台账与一份报告。",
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
          body: "公共区用天花卡式机，往往是全楼最大的：电梯厅 3.0–3.5 匹，接待大厅 4.0–6.0 匹。这些机器人人看得见、却没人保养，直到有租户抱怨电梯口有味道。",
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
      workIntro: "一栋楼能长期保养下去和一拖再拖的区别，很少在价格上。在这三件事上。",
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
        "冷冻水系统、冷却塔、VRV 与风管机组 —— 勘查后报价，不按公布单价。",
        "电梯、消防与电气服务 —— 看到了会记录，但绝不由我们动手。",
        "结构工程、更换吊顶，以及查出来其实是建筑本体问题的漏水修补。",
      ],
      priceTitle: "一栋楼的数字从哪里来",
      priceBody:
        "每台按系统与匹数计价，用的和住家是同一份价目表。大楼的发票就是这些单价之和，场地超过二十台后适用已公布的批量阶梯 —— 进出与排期写进方案，而不是加进单价。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "公共区卡式机，常规保养 1.0–1.5 匹 RM 160 起，4.0–6.0 匹 RM 290。",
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
        "Ducted and VRV systems in newer high-end blocks — quoted after a survey.",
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
          body: "Common-area cassettes, RM 160–290 for a normal service depending on the band.",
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
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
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
        "Sistem ducted dan VRV di blok mewah baharu — disebut harga selepas tinjauan.",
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
          body: "Cassette kawasan bersama, RM 160–290 untuk servis biasa mengikut kelas.",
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
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "公寓空调保养服务",
      description:
        "面向 JMB、MC 与业主的公寓空调保养：单位进出、保安登记、电梯与停车，以及逐台或整栋开票。",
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
      workIntro: "三件实务决定整栋预约能不能顺利跑完，而且都在第一次上门之前谈定，不是当天再议。",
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
      scopeIntro: "标准保养清单，在住家里执行 —— 也就是铺好布、把水接住、走之前把机器装回去。",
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
        "新式高端公寓的风管机与 VRV —— 勘查后报价。",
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
          body: "公共区卡式机：常规保养按匹数 RM 160–290。",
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
      stockIntro: "Three patterns decide how hotel maintenance is planned, and the first is the one that sets the calendar.",
      stock: [
        {
          title: "Wall splits in every guest room",
          body: "1.0–1.5 HP in a standard room, 2.0–2.5 HP in a suite. Normal servicing is RM 120 and RM 140; a chemical wash RM 160 and RM 210. The room is the unit of work, and the room's occupancy is the constraint.",
        },
        {
          title: "Cassettes in the public areas",
          body: "Lobby, function rooms, restaurant floor, meeting rooms. Larger cassettes, 3.0–3.5 HP and 4.0–6.0 HP, running long hours with heavy footfall — and the first thing a guest notices if the air smells of damp.",
        },
        {
          title: "The plant we do not touch",
          body: "Larger hotels run chilled water, ducted or VRV systems. Those are quoted after a survey and are not part of a published per-unit rate — better said at the start than discovered at the invoice.",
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
        "Chilled-water fan coil units, ducted systems and VRV — survey and quotation, not a published rate.",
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
          body: "Lobby and function-room cassettes, RM 230–290 on a normal service depending on whether they are 3.0–3.5 or 4.0–6.0 HP.",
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
            "We quote them after a survey rather than at a published rate, and we will say plainly if the work is outside what we do well. A hotel is better served by an honest no than a cheap first visit.",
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
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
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
          body: "Lobi, bilik fungsi, lantai restoran, bilik mesyuarat. Cassette lebih besar, 3.0–3.5 HP dan 4.0–6.0 HP, berjalan berjam-jam dengan lalu lintas tinggi — dan perkara pertama yang tetamu perhatikan jika udaranya berbau lembap.",
        },
        {
          title: "Loji yang tidak kami sentuh",
          body: "Hotel lebih besar menggunakan sistem air sejuk, ducted atau VRV. Itu disebut harga selepas tinjauan dan bukan sebahagian daripada kadar seunit yang diterbitkan — lebih baik dinyatakan di awal daripada ditemui pada invois.",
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
        "Unit gegelung kipas air sejuk, sistem ducted dan VRV — tinjauan dan sebut harga, bukan kadar yang diterbitkan.",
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
          body: "Cassette lobi dan bilik fungsi, RM 230–290 pada servis biasa bergantung sama ada 3.0–3.5 atau 4.0–6.0 HP.",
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
            "Kami menyebut harga selepas tinjauan dan bukan pada kadar yang diterbitkan, dan kami akan berkata terus jika kerja itu di luar kemampuan kami. Hotel lebih baik diberi 'tidak' yang jujur daripada lawatan pertama yang murah.",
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
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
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
          body: "大堂、多功能厅、餐厅楼层、会议室。更大匹数的卡式机，3.0–3.5 匹与 4.0–6.0 匹，长时间运行、人流大 —— 空气一旦有霉味，客人第一个察觉的就是这里。",
        },
        {
          title: "我们不碰的机房",
          body: "较大的酒店跑冷冻水、风管或 VRV。这些勘查后报价，不在公布的单台价里 —— 一开始就说清楚，总比在发票上才发现好。",
        },
      ],
      workTitle: "工作怎么塞进房间窗口",
      workIntro: "客房部在退房时交出房间，要在入住前拿回来。让这个窗口够用的，是三件事。",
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
        "冷冻水风机盘管、风管系统与 VRV —— 勘查报价，不按公布单价。",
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
          body: "大堂与多功能厅卡式机，常规保养按 3.0–3.5 匹或 4.0–6.0 匹，RM 230–290。",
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
            "这类我们勘查后报价，不在公布单价里；如果确实超出我们擅长的范围，我们会直接说。对酒店来说，诚实的「不做」比一次便宜的初访更有价值。",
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
          body: "3.0–3.5 HP over a normal dining room, 4.0–6.0 HP over a bigger one. Normal servicing RM 230 and RM 290; chemical wash RM 270 and RM 320. The coil face is where the grease lands, so the wash is the visit that matters.",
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
        "Ducted and VRV systems over a large dining floor — survey and quotation.",
        "Repairs to ceiling boards or paint after a drain leak that has already stained them.",
      ],
      priceTitle: "Where a restaurant's figures come from",
      priceBody:
        "Per unit, by system and capacity, from the same list a house uses — with one honest difference: a restaurant usually needs the chemical wash rather than the dry service, and that is the higher column on every row.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Dining-room cassettes: RM 270 for a wash at 3.0–3.5 HP and RM 320 at 4.0–6.0 HP; servicing RM 230 and RM 290.",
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
          question: "Why does a restaurant need washing more often than an office?",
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
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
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
          body: "3.0–3.5 HP untuk ruang makan biasa, 4.0–6.0 HP untuk yang lebih besar. Servis biasa RM 230 dan RM 290; cuci kimia RM 270 dan RM 320. Permukaan gegelung itulah tempat gris mendarat, jadi cucian ialah lawatan yang paling penting.",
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
      scopeIntro: "Senarai semak biasa, dengan gris diuruskan dan bukan sekadar dilap keliling.",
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
        "Sistem ducted dan VRV di ruang makan besar — tinjauan dan sebut harga.",
        "Pembaikan papan siling atau cat selepas kebocoran saliran yang sudah membekas.",
      ],
      priceTitle: "Dari mana angka restoran datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, daripada senarai yang sama seperti rumah — dengan satu perbezaan jujur: restoran biasanya memerlukan cuci kimia dan bukan servis kering, dan itulah lajur yang lebih tinggi pada setiap baris.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette ruang makan: RM 270 untuk cucian pada 3.0–3.5 HP dan RM 320 pada 4.0–6.0 HP; servis RM 230 dan RM 290.",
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
          question: "Mengapa restoran perlu dicuci lebih kerap daripada pejabat?",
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
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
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
      stockIntro: "三种情况。油污这一条，就是同样台数的咖啡店与办公室不能用同一份排期的原因。",
      stock: [
        {
          title: "餐厅上方的卡式机",
          body: "普通餐厅 3.0–3.5 匹，大一点的 4.0–6.0 匹。常规保养 RM 230 与 RM 290，化学清洗 RM 270 与 RM 320。油落在蒸发器受风面上，所以化学清洗才是关键的那一次。",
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
      workIntro: "餐厅不能在晚上七点失去餐厅区。下面三个习惯，让这次上门不用牺牲任何一桌。",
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
        "大面积餐区的风管机与 VRV —— 勘查后报价。",
        "排水漏过之后已经留下水渍的天花板或油漆修补。",
      ],
      priceTitle: "餐厅的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，用住家那份价目表 —— 只有一个诚实的差别：餐厅通常需要化学清洗而不是干洗，而那是每一行里较高的一栏。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "餐厅区卡式机：3.0–3.5 匹清洗 RM 270，4.0–6.0 匹 RM 320；常规保养 RM 230 与 RM 290。",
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
          body: "Concourse and atrium cassettes at 4.0–6.0 HP, corridor units at 3.0–3.5 HP. Normal servicing RM 290 and RM 230; chemical wash RM 320 and RM 270. These run from opening to closing, seven days, with the doors never shut.",
        },
        {
          title: "Small units inside tenant lots",
          body: "Shops run wall splits and small cassettes, often one or two per lot. Those are priced per unit like any other unit — the tenancy decides who pays, not what it costs.",
        },
        {
          title: "The plant we quote, not rate",
          body: "Chilled water, ducted distribution and VRV are common in malls and are surveyed and quoted, never quoted at a published per-unit rate. Where a mall's plant is central, this page is about the split units around it.",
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
        "Chilled-water plant, cooling towers, ducted distribution and VRV — surveyed and quoted separately.",
        "Escalators, lifts, fire systems and electrical infrastructure — not our trades.",
        "Shopfront joinery, ceiling tiles and repairs to the lot itself, which stay with the tenant's fit-out contractor.",
      ],
      priceTitle: "Where a mall's figures come from",
      priceBody:
        "Per unit, by system and capacity, from the published list. A mall reaches the bulk ladder quickly: twenty units is two or three lots, and the 20–49 and 50–99 rates are published per unit rather than negotiated per mall.",
      priceLinks: [
        {
          label: "Ceiling cassette capacity prices",
          body: "Concourse and corridor cassettes: RM 230–290 on a normal service, RM 270–320 for a wash, by capacity.",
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
            "Chilled water, ducted and VRV systems are surveyed and quoted rather than priced per unit. If a mall's cooling is central, we say so and quote the split units around it.",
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
        { label: "Corporate air-cond maintenance", key: "corporateMaintenance" },
        { label: "Bulk air-cond servicing", key: "bulkServicing" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Full price list", key: "pricing" },
      ],
      quoteTitle: "Send the lot schedule and the night rules",
      quoteBody:
        "Tell us how many lots, which units are the centre's and which are tenants', and what a night pass requires. You get a per-unit figure and a schedule that survives a mall calendar.",
      bookCta: "Book a mall servicing programme",
      quoteCta: "Request a quotation",
      warranty: "Price confirmed in writing before work; one-month workmanship warranty.",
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
      stockIntro: "Tiga corak, dan pemisahan antara dua yang pertama itulah keseluruhan kerjanya.",
      stock: [
        {
          title: "Cassette besar di kawasan bersama",
          body: "Cassette concourse dan atrium pada 4.0–6.0 HP, unit koridor pada 3.0–3.5 HP. Servis biasa RM 290 dan RM 230; cuci kimia RM 320 dan RM 270. Ia berjalan dari buka hingga tutup, tujuh hari, dengan pintu tidak pernah tertutup.",
        },
        {
          title: "Unit kecil di dalam lot penyewa",
          body: "Kedai menggunakan unit dinding dan cassette kecil, selalunya satu atau dua setiap lot. Itu dinilai seunit seperti unit lain — perjanjian sewa menentukan siapa membayar, bukan berapa kosnya.",
        },
        {
          title: "Loji yang kami sebut harga, bukan kadar",
          body: "Air sejuk, pengagihan ducted dan VRV lazim di pusat beli-belah dan ditinjau serta disebut harga, tidak pernah pada kadar seunit yang diterbitkan. Jika loji pusat berpusat, halaman ini tentang unit pisah di sekelilingnya.",
        },
      ],
      workTitle: "Bagaimana kerja pusat diselaraskan",
      workIntro: "Pencucian bukan bahagian sukar di pusat beli-belah. Akses, waktu dan tandatangan.",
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
      scopeIntro: "Senarai semak biasa, dilaksanakan pada malam, dengan unit dipasang semula sebelum pusat dibuka.",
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
        "Loji air sejuk, menara penyejuk, pengagihan ducted dan VRV — ditinjau dan disebut harga secara berasingan.",
        "Eskalator, lif, sistem kebakaran dan infrastruktur elektrik — bukan bidang kami.",
        "Pertukangan hadapan kedai, jubin siling dan pembaikan lot itu sendiri, yang kekal dengan kontraktor fit-out penyewa.",
      ],
      priceTitle: "Dari mana angka pusat beli-belah datang",
      priceBody:
        "Seunit, mengikut sistem dan kapasiti, daripada senarai yang diterbitkan. Pusat beli-belah cepat mencapai tangga pukal: dua puluh unit ialah dua atau tiga lot, dan kadar 20–49 serta 50–99 diterbitkan seunit, bukan dirunding mengikut pusat.",
      priceLinks: [
        {
          label: "Harga kapasiti cassette siling",
          body: "Cassette concourse dan koridor: RM 230–290 pada servis biasa, RM 270–320 untuk cucian, mengikut kapasiti.",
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
          question: "Adakah urusan dengan penyewa individu atau hanya pengurusan?",
          answer:
            "Kedua-duanya. Pengurusan pusat boleh memegang akaun kawasan bersama, dan penyewa boleh menempah lot mereka sendiri dan diinvois berasingan, pada harga seunit yang sama.",
        },
        {
          question: "Bagaimana dengan loji pusat?",
          answer:
            "Sistem air sejuk, ducted dan VRV ditinjau dan disebut harga dan bukan dinilai seunit. Jika penyejukan pusat berpusat, kami nyatakan dan sebut harga untuk unit pisah di sekelilingnya.",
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
        { label: "Penyelenggaraan aircond korporat", key: "corporateMaintenance" },
        { label: "Servis aircond pukal", key: "bulkServicing" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Senarai harga penuh", key: "pricing" },
      ],
      quoteTitle: "Hantar jadual lot dan peraturan malam",
      quoteBody:
        "Beritahu bilangan lot, unit mana milik pusat dan mana milik penyewa, serta apa yang diperlukan untuk pas malam. Anda akan menerima angka seunit dan jadual yang bertahan menghadapi kalendar pusat.",
      bookCta: "Tempah program servis pusat beli-belah",
      quoteCta: "Minta sebut harga",
      warranty: "Harga disahkan secara bertulis sebelum kerja; jaminan kerja sebulan.",
    },
    zh: {
      title: "购物中心空调保养服务",
      description:
        "覆盖租户店铺与公共区的商场空调保养：打烊后作业、大型卡式机、通行证与商场管理处协调。",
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
          body: "中庭与主通道 4.0–6.0 匹，走廊 3.0–3.5 匹。常规保养 RM 290 与 RM 230，化学清洗 RM 320 与 RM 270。从开门跑到打烊，一周七天，门从不关。",
        },
        {
          title: "租户店铺里的小机器",
          body: "店铺用壁挂机与小卡式机，大多一户一两台。按台计价，和其他机器一样 —— 租约决定谁付钱，不决定多少钱。",
        },
        {
          title: "只勘查报价、不按单价的机房",
          body: "冷冻水、风管送风与 VRV 在商场很常见，我们勘查后报价，绝不套用公布的单台价。如果商场的冷源是集中式的，这一页讲的是它周围的那些分体机。",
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
        "冷冻水机房、冷却塔、风管送风与 VRV —— 单独勘查报价。",
        "扶梯、电梯、消防与电气基础设施 —— 不是我们的工种。",
        "店面木作、吊顶板与店铺本身的修补，仍归租户的装修承包商。",
      ],
      priceTitle: "商场的数字从哪里来",
      priceBody:
        "按台、按系统与匹数，来自已公布的价目表。商场很快就能进批量阶梯：二十台也就是两三个铺位，而 20–49 与 50–99 是按台公布，不是按商场议价。",
      priceLinks: [
        {
          label: "天花卡式机匹数价格",
          body: "中庭与走廊卡式机：常规保养 RM 230–290，清洗 RM 270–320，按匹数计。",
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
            "冷冻水、风管与 VRV 系统勘查后报价，不按台计。如果商场是集中冷源，我们会说明，并只报周围分体机的价。",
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
};
