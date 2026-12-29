import type { Locale } from "@/lib/i18n/config";
import type { RouteKey } from "@/lib/i18n/routes";
import type { UnitType } from "@/lib/pricing";

/**
 * The two equipment systems the site is built around: wall-mounted split units
 * and ceiling cassettes. Everything a unit-type page says about scope, access,
 * exclusions and maintenance intervals lives here, in all three languages, so
 * the two systems can never drift into the same generic copy.
 *
 * Prices are not here — they are read from `lib/pricing` at render time.
 */

export type UnitSystemKey = "wall" | "cassette";

export interface UnitSystemFaq {
  question: string;
  answer: string;
}

export interface UnitSystemCopy {
  /** Meta title seed — the brand suffix is dropped if the result will not fit. */
  title: string;
  /** Meta description seed — clamped by `serpDescription`. */
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  intro: string[];
  priceTitle: string;
  priceNote: string;
  priceColumns: { capacity: string; price: string };
  scopeTitle: string;
  scopeIntro: string;
  scope: { title: string; body: string }[];
  excludedTitle: string;
  excluded: string[];
  flowTitle: string;
  flow: { title: string; body: string }[];
  frequencyTitle: string;
  frequency: string[];
  bulkTitle: string;
  bulkBody: string;
  bulkCta: string;
  faqTitle: string;
  faqs: UnitSystemFaq[];
  relatedTitle: string;
  related: { label: string; key: RouteKey }[];
  bookCta: string;
  quoteCta: string;
  priceListCta: string;
}

export interface UnitSystem {
  key: UnitSystemKey;
  unitType: UnitType;
  route: RouteKey;
  /** Master-list categories shown as tables on the hub, in order. */
  priceCategories: { category: string; heading: Record<Locale, string> }[];
  /** True when a bulk ladder exists for this system in `lib/pricing/bulk.ts`. */
  hasBulkLadder: boolean;
}

export const unitSystems: Record<UnitSystemKey, UnitSystem> = {
  wall: {
    key: "wall",
    unitType: "wall",
    route: "wallMountServicing",
    hasBulkLadder: true,
    priceCategories: [
      { category: "Normal Servicing", heading: { en: "Normal servicing", ms: "Servis biasa", zh: "常规保养" } },
      { category: "Chemical Wash", heading: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" } },
      { category: "Chemical Overhaul", heading: { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" } },
      { category: "New Installation", heading: { en: "New installation", ms: "Pemasangan baharu", zh: "新机安装" } },
    ],
  },
  cassette: {
    key: "cassette",
    unitType: "cassette",
    route: "cassetteServicing",
    hasBulkLadder: true,
    priceCategories: [
      { category: "Normal Servicing", heading: { en: "Normal servicing", ms: "Servis biasa", zh: "常规保养" } },
      { category: "Chemical Wash", heading: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" } },
      { category: "Chemical Overhaul", heading: { en: "Chemical overhaul", ms: "Overhaul kimia", zh: "化学大修" } },
      { category: "New Installation", heading: { en: "New installation", ms: "Pemasangan baharu", zh: "新机安装" } },
    ],
  },
};

export const unitSystemKeys = Object.keys(unitSystems) as UnitSystemKey[];

export const unitSystemCopy: Record<UnitSystemKey, Record<Locale, UnitSystemCopy>> = {
  wall: {
    en: {
      title: "Wall-Mounted Aircond Servicing in KL",
      description:
        "Wall-mounted aircond servicing by horsepower, from RM 120 for a normal service and RM 160 for a chemical wash. What a visit covers, what it excludes, and how bulk rates work.",
      eyebrow: "Wall-mounted split units",
      h1: "Wall-mounted aircond servicing, priced by horsepower",
      lead:
        "The wall-mounted split is the standard Malaysian installation: a fan-coil on the wall, a condenser on the ledge, and a copper pair between them. Every wall unit we service in Kuala Lumpur, Selangor and Putrajaya is quoted from the same published rate card, by capacity band — never by guesswork on the day.",
      intro: [
        "A wall unit is also the equipment where small faults are easiest to catch early. A drain pan that has silted up starts dripping at two in the morning; a blower wheel packed with dust starts to whistle; an evaporator coil that has stopped transferring heat makes the compressor run longer for less cooling. All three are visible during a routine visit, and all three cost far less to fix at that point than after a compressor has been cycling hot for a season.",
        "We price wall units in three capacity bands: 1.0–1.5 HP for a standard bedroom, 2.0–2.5 HP for a living room or a small office, and 3.0–3.5 HP for a large hall or shop floor. Wall-mounted split units are not manufactured above 3.5 HP, so there is no larger band in our price list — if someone has quoted you a wall-mounted 4 HP service, the unit does not exist and the quote is worth questioning.",
      ],
      priceTitle: "Wall-mounted prices by capacity",
      priceNote:
        "Per unit, for one visit, in Ringgit Malaysia. Prices come from the same published rate card used by our service pages, calculators and written quotations.",
      priceColumns: { capacity: "Capacity", price: "Price" },
      scopeTitle: "What a wall-mounted service covers",
      scopeIntro:
        "The scope below is what our technicians actually do on a wall unit. Anything outside it is either quoted separately or stated as not included — there is no vague middle ground.",
      scope: [
        {
          title: "Filters, blower and airflow",
          body:
            "The filter is washed, the blower wheel and its housing are cleaned of the felt-like dust that builds up behind the filter, and the louvre and swing motor are checked for free movement. Restricted airflow is the single most common cause of weak cooling, and cleaning it costs nothing but time.",
        },
        {
          title: "Evaporator coil (indoor)",
          body:
            "On a normal service the indoor coil is rinsed and checked for fin damage. On a chemical wash the coil is treated with a coil-safe cleaner, flushed, and the condensate that carries the loosened dirt away is drained properly rather than left to sit in the pan.",
        },
        {
          title: "Drain pan and drain line",
          body:
            "The pan is cleared of the biofilm that causes the classic water drip, and the drain line is blown through and tested with water so the fall is proven, not assumed. Where a unit drains into a common line in a high-rise, we check the run we can reach and say so plainly if the blockage is beyond it.",
        },
        {
          title: "Outdoor condenser coil",
          body:
            "The outdoor coil is rinsed from the inside out, the fan is checked for balance and noise, and the casing is inspected for corrosion. A condenser that cannot reject heat is a compressor that runs hot; this is the cheapest insurance on the whole system.",
        },
        {
          title: "Electrical and gas pressure checks",
          body:
            "We check the running current, the capacitor, the isolator and the interconnecting cable, and we read the gas pressure at the service port. If gas is low we leak-check first and charge per PSI actually used — we do not top up a system to hide a leak.",
        },
        {
          title: "Reassembly, test and report",
          body:
            "The unit is reassembled, run through a full cooling cycle, the drain is re-checked under load and the temperature split across the coil is measured. You get the readings and, if something needs attention, the price to fix it before we leave.",
        },
      ],
      excludedTitle: "What is not included",
      excluded: [
        "Refrigerant — charged per PSI actually used after a leak check, never as a flat refill price.",
        "Parts — capacitor, fan motor, PCB or compressor are quoted and approved before anything is ordered.",
        "Extra pipe, cable, trunking or wall hacking beyond the standard installation allowance.",
        "Relocation — that is dismantling plus installation plus RM 50 transport per move.",
        "Ceiling, duct or building works of any kind.",
      ],
      flowTitle: "How a visit runs",
      flow: [
        {
          title: "Confirm the details",
          body: "Unit type, capacity band, number of units, address and preferred date. We confirm the price in writing before anyone travels.",
        },
        {
          title: "Check before touching anything",
          body: "We record how the unit behaves before we start — cooling, noise, drainage, electrical readings — so the report is a comparison, not a memory.",
        },
        {
          title: "Do the work on site",
          body: "One unit takes roughly 45–90 minutes for a service and 2–3 hours for a chemical wash, depending on capacity and access. Floors are covered and the work area is left clean.",
        },
        {
          title: "Test, report, advise",
          body: "The unit is run and measured, the drain is tested under load, and you get a straight answer on whether anything else needs doing — and what it costs if it does.",
        },
      ],
      frequencyTitle: "How often a wall unit needs attention",
      frequency: [
        "In Malaysian humidity a wall unit runs most days of the year, and the filter fills faster than the manual suggests. Our guidance: wash the filter every two to three months yourself, book a normal service every six months, and book a chemical wash every six to twelve months for a bedroom unit or every six months for a unit in a kitchen, a dusty renovation or a premises that runs around the clock.",
        "An overhaul is a different job: the unit comes off the wall, the coil is chemically cleaned front and back, and the unit goes back on and is tested. It is worth doing when the coil has stopped transferring heat even after a wash, when airflow stays weak, or when the unit is old enough that the accumulated dirt cannot be reached in place.",
      ],
      bulkTitle: "Several wall units? The rate changes at 20",
      bulkBody:
        "From five units a percentage discount applies to each band's own rate — five per cent at 5–9 units and ten per cent at 10–19. From 20 units the percentage deepens to 15%, then 20% at 50–99 and 25% from 100 units, so the tiers are never stacked. From 100 units every capacity band is published at 25% and confirmed in writing after a site check.",
      bulkCta: "See the bulk aircond servicing rates",
      faqTitle: "Wall-mounted servicing questions",
      faqs: [
        {
          question: "How much does it cost to service a wall-mounted aircond?",
          answer:
            "A normal service is RM 120 for a 1.0–1.5 HP wall unit, RM 140 for 2.0–2.5 HP and RM 170 for 3.0–3.5 HP. A chemical wash is RM 160, RM 210 and RM 250 for the same bands. Prices are per unit, for one visit, and confirmed in writing before work starts.",
        },
        {
          question: "Do you service wall-mounted units in 4 HP or 5 HP?",
          answer:
            "No. Wall-mounted split units are not manufactured above 3.5 HP, so a wall-mounted 4 HP or 5 HP unit does not exist. If you need servicing above that capacity, the equipment is a ceiling cassette or a floor-standing unit, and we quote those from their own rows. Ducted and concealed systems are outside what we take.",
        },
        {
          question: "How often should a wall unit be chemically washed?",
          answer:
            "Every six to twelve months for a bedroom, and every six months for a kitchen, a newly renovated space, or a unit that runs continuously. If the unit has stopped cooling properly even after a wash, the right job is an overhaul rather than another wash.",
        },
        {
          question: "What is the difference between a normal service and a chemical wash?",
          answer:
            "A normal service cleans what you can reach — filters, blower, drain pan, a rinse of both coils. A chemical wash treats the coils with a coil-safe cleaner, flushes the loosened dirt out through the drain, and cleans the blower and pan properly. A wash removes what has bonded to the coil; a service maintains a unit that is already reasonably clean.",
        },
        {
          question: "Can you service wall units in an office or a shop?",
          answer:
            "Yes. We service wall units in homes, offices, shop-lots, clinics and small warehouses across Kuala Lumpur, Selangor and Putrajaya. For premises that cannot lose cooling during trading hours we schedule before opening or after closing.",
        },
        {
          question: "Can you do several wall units in one visit?",
          answer:
            "Yes, and it is cheaper than separate visits. Five to nine units take five per cent off each band's rate, ten to nineteen take ten per cent, twenty to forty-nine take fifteen per cent, fifty to ninety-nine take twenty per cent and a hundred and above take twenty-five per cent. Mixed capacities are priced on their own row — never averaged.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Normal servicing", key: "servicing" },
        { label: "Chemical wash", key: "chemicalWash" },
        { label: "Chemical overhaul", key: "chemicalOverhaul" },
        { label: "Installation and dismantling", key: "installation" },
        { label: "Ceiling cassette servicing", key: "cassetteServicing" },
        { label: "Bulk aircond servicing", key: "bulkServicing" },
        { label: "Price list", key: "pricing" },
        { label: "Service areas", key: "serviceAreas" },
      ],
      bookCta: "Book a wall-mounted service",
      quoteCta: "Request a quotation",
      priceListCta: "See the full price list",
    },
    ms: {
      title: "Servis Aircond Dinding KL & Selangor",
      description:
        "Servis aircond dinding mengikut kuasa kuda, dari RM 120 untuk servis biasa dan RM 160 untuk cuci kimia. Apa yang termasuk, apa yang tidak, dan cara kadar pukal berfungsi.",
      eyebrow: "Unit pisah dinding",
      h1: "Servis aircond dinding, harga mengikut kuasa kuda",
      lead:
        "Unit pisah dinding ialah pemasangan biasa di Malaysia: satu unit dalam di dinding, satu kondenser di birai, dan paip tembaga di antaranya. Setiap unit dinding yang kami servis di Kuala Lumpur, Selangor dan Putrajaya disebut harga daripada senarai kadar yang sama, mengikut kelas kapasiti.",
      intro: [
        "Unit dinding juga peralatan yang paling mudah dikesan awal kerosakan kecilnya. Dulang takungan yang dipenuhi lendir mula menitis pada pukul dua pagi; roda blower yang penuh habuk mula bersiul; gegelung penyejat yang tidak lagi memindahkan haba membuatkan kompresor berjalan lebih lama untuk kesejukan yang lebih sedikit. Ketiga-tiganya kelihatan semasa lawatan biasa, dan ketiga-tiganya jauh lebih murah dibaiki pada peringkat itu.",
        "Kami meletakkan harga unit dinding dalam tiga kelas kapasiti: 1.0–1.5 HP untuk bilik biasa, 2.0–2.5 HP untuk ruang tamu atau pejabat kecil, dan 3.0–3.5 HP untuk dewan besar atau lantai kedai. Unit pisah dinding tidak dikilangkan melebihi 3.5 HP, jadi tiada kelas lebih besar dalam senarai harga kami — jika seseorang menyebut servis aircond dinding 4 HP, unit itu tidak wujud.",
      ],
      priceTitle: "Harga unit dinding mengikut kapasiti",
      priceNote:
        "Seunit, untuk satu lawatan, dalam Ringgit Malaysia. Harga diambil daripada senarai kadar yang sama yang digunakan oleh halaman servis, kalkulator dan sebut harga bertulis kami.",
      priceColumns: { capacity: "Kapasiti", price: "Harga" },
      scopeTitle: "Apa yang diliputi servis unit dinding",
      scopeIntro:
        "Skop di bawah ialah apa yang juruteknik kami benar-benar lakukan pada unit dinding. Apa-apa di luar skop ini disebut harga berasingan atau dinyatakan tidak termasuk.",
      scope: [
        {
          title: "Penapis, blower dan aliran udara",
          body:
            "Penapis dicuci, roda blower dan perumahnya dibersihkan daripada habuk tebal yang terkumpul di belakang penapis, dan motor swing diperiksa. Aliran udara yang tersekat ialah punca paling biasa kesejukan yang lemah.",
        },
        {
          title: "Gegelung penyejat (dalam)",
          body:
            "Semasa servis biasa, gegelung dalam dibilas dan siripnya diperiksa. Semasa cuci kimia, gegelung dirawat dengan pencuci selamat gegelung, dibilas, dan air kondensat yang membawa kotoran disalirkan dengan betul.",
        },
        {
          title: "Dulang takungan dan saluran air",
          body:
            "Dulang dibersihkan daripada lapisan biofilem yang menyebabkan titisan air, dan saluran dihembus serta diuji dengan air supaya kecerunannya terbukti. Jika tersumbat di luar jangkauan kami, itu kami beritahu terus.",
        },
        {
          title: "Gegelung kondenser (luar)",
          body:
            "Gegelung luar dibilas dari dalam ke luar, kipas diperiksa dari segi imbangan dan bunyi, dan selongsong diperiksa daripada karat. Kondenser yang tidak dapat membuang haba ialah kompresor yang berjalan panas.",
        },
        {
          title: "Pemeriksaan elektrik dan tekanan gas",
          body:
            "Kami memeriksa arus berjalan, kapasitor, isolator dan kabel penyambung, serta membaca tekanan gas pada port servis. Jika gas rendah, kami periksa kebocoran dahulu dan cas mengikut PSI yang benar-benar digunakan.",
        },
        {
          title: "Pemasangan semula, ujian dan laporan",
          body:
            "Unit dipasang semula, dijalankan melalui kitaran penyejukan penuh, saluran diperiksa semula di bawah beban, dan perbezaan suhu merentas gegelung diukur. Anda menerima bacaan dan harga pembaikan sebelum kami beredar.",
        },
      ],
      excludedTitle: "Apa yang tidak termasuk",
      excluded: [
        "Gas penyejuk — dicaj mengikut PSI yang digunakan selepas pemeriksaan kebocoran, bukan harga pengisian tetap.",
        "Alat ganti — kapasitor, motor kipas, PCB atau kompresor disebut harga dan diluluskan sebelum dipesan.",
        "Paip, kabel, trunking atau kerja menebuk dinding melebihi elaun pemasangan standard.",
        "Pindah unit — iaitu tanggalkan, pasang semula dan RM 50 pengangkutan setiap perpindahan.",
        "Kerja siling, saluran atau bangunan.",
      ],
      flowTitle: "Cara lawatan berjalan",
      flow: [
        { title: "Sahkan butiran", body: "Jenis unit, kelas kapasiti, bilangan unit, alamat dan tarikh pilihan. Harga disahkan secara bertulis sebelum kami bertolak." },
        { title: "Periksa sebelum memulakan kerja", body: "Kami merekod keadaan unit sebelum kerja — kesejukan, bunyi, saliran, bacaan elektrik — supaya laporan ialah perbandingan, bukan ingatan." },
        { title: "Lakukan kerja di lokasi", body: "Satu unit mengambil masa kira-kira 45–90 minit untuk servis dan 2–3 jam untuk cuci kimia, bergantung pada kapasiti dan akses. Lantai ditutup dan kawasan kerja dibersihkan." },
        { title: "Uji, lapor, nasihat", body: "Unit dijalankan dan diukur, saluran diuji di bawah beban, dan anda menerima jawapan terus sama ada ada kerja lain yang perlu dilakukan." },
      ],
      frequencyTitle: "Berapa kerap unit dinding perlu diservis",
      frequency: [
        "Dalam kelembapan Malaysia, unit dinding berjalan hampir setiap hari dan penapisnya cepat kotor. Panduan kami: cuci penapis setiap dua hingga tiga bulan, tempah servis biasa setiap enam bulan, dan cuci kimia setiap enam hingga dua belas bulan untuk bilik tidur, atau setiap enam bulan untuk dapur, ruang yang baru diubah suai atau premis yang beroperasi sepanjang masa.",
        "Overhaul ialah kerja berbeza: unit ditanggalkan, gegelung dibersihkan secara kimia di hadapan dan belakang, kemudian dipasang semula dan diuji. Ia wajar dilakukan apabila gegelung tidak lagi memindahkan haba walaupun selepas dicuci.",
      ],
      bulkTitle: "Banyak unit dinding? Kadar berubah pada 20 unit",
      bulkBody:
        "Dari lima unit, diskaun peratus dikenakan pada kadar setiap kelas — lima peratus untuk 5–9 unit dan sepuluh peratus untuk 10–19 unit. Dari 20 unit peratusan itu meningkat ke 15%, kemudian 20% pada 50–99 dan 25% dari 100 unit, jadi lapisan tidak pernah ditambah. Dari 100 unit setiap kelas kapasiti diterbitkan pada 25% dan disahkan secara bertulis selepas pemeriksaan tapak.",
      bulkCta: "Lihat kadar servis aircond pukal",
      faqTitle: "Soalan servis unit dinding",
      faqs: [
        {
          question: "Berapa kos servis aircond dinding?",
          answer:
            "Servis biasa ialah RM 120 untuk 1.0–1.5 HP, RM 140 untuk 2.0–2.5 HP dan RM 170 untuk 3.0–3.5 HP. Cuci kimia pula RM 160, RM 210 dan RM 250 untuk kelas yang sama. Harga seunit, untuk satu lawatan, disahkan secara bertulis sebelum kerja bermula.",
        },
        {
          question: "Adakah anda menyervis unit dinding 4 HP atau 5 HP?",
          answer:
            "Tidak. Unit pisah dinding tidak dikilangkan melebihi 3.5 HP, jadi unit dinding 4 HP atau 5 HP tidak wujud. Jika kapasiti lebih besar diperlukan, peralatan itu ialah cassette siling atau berdiri lantai, dan kami sebut harga daripada barisnya sendiri. Sistem bersalur dan tersorok di luar bidang kami.",
        },
        {
          question: "Berapa kerap cuci kimia perlu dilakukan?",
          answer:
            "Setiap enam hingga dua belas bulan untuk bilik tidur, dan setiap enam bulan untuk dapur, ruang baru diubah suai atau unit yang berjalan berterusan. Jika unit masih tidak sejuk selepas cuci, kerja yang betul ialah overhaul, bukan cuci lagi.",
        },
        {
          question: "Apa beza servis biasa dan cuci kimia?",
          answer:
            "Servis biasa membersihkan apa yang boleh dicapai — penapis, blower, dulang dan bilasan gegelung. Cuci kimia merawat gegelung dengan pencuci selamat gegelung, menyalirkan kotoran melalui saluran air, dan membersihkan blower serta dulang dengan lebih teliti.",
        },
        {
          question: "Boleh servis unit dinding di pejabat atau kedai?",
          answer:
            "Boleh. Kami menyervis unit dinding di rumah, pejabat, kedai, klinik dan gudang kecil di Kuala Lumpur, Selangor dan Putrajaya. Untuk premis yang tidak boleh kehilangan penyejukan pada waktu operasi, kami datang sebelum dibuka atau selepas ditutup.",
        },
        {
          question: "Boleh servis beberapa unit dalam satu lawatan?",
          answer:
            "Boleh, dan ia lebih murah daripada lawatan berasingan. Lima hingga sembilan unit mendapat diskaun lima peratus, sepuluh hingga sembilan belas unit sepuluh peratus, dua puluh hingga empat puluh sembilan lima belas peratus, lima puluh hingga sembilan puluh sembilan dua puluh peratus dan seratus ke atas dua puluh lima peratus. Kapasiti bercampur dikira pada barisnya sendiri.",
        },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Servis biasa", key: "servicing" },
        { label: "Cuci kimia", key: "chemicalWash" },
        { label: "Overhaul kimia", key: "chemicalOverhaul" },
        { label: "Pemasangan dan tanggal unit", key: "installation" },
        { label: "Servis cassette siling", key: "cassetteServicing" },
        { label: "Servis aircond pukal", key: "bulkServicing" },
        { label: "Senarai harga", key: "pricing" },
        { label: "Kawasan servis", key: "serviceAreas" },
      ],
      bookCta: "Tempah servis unit dinding",
      quoteCta: "Minta sebut harga",
      priceListCta: "Lihat senarai harga penuh",
    },
    zh: {
      title: "壁挂式空调保养 — 吉隆坡与雪兰莪",
      description:
        "壁挂式空调用按匹数定价：常规保养 RM 120 起，化学清洗 RM 160 起。说明每次上门包含什么、不包含什么，以及 20 台以上的批量价格如何计算。",
      eyebrow: "壁挂式分体机",
      h1: "壁挂式空调保养，按匹数定价",
      lead:
        "壁挂式分体机是马来西亚最常见的安装方式：室内挂机在墙上，室外机在窗台或阳台，中间一对铜管相连。我们在吉隆坡、雪兰莪与布城保养的每一台壁挂机，都按同一份公开价目表、按匹数段报价。",
      intro: [
        "壁挂机也是最早能发现小毛病的设备。排水盘积了淤泥，凌晨两点就开始滴水；风轮积满灰尘，开始发出哨声；蒸发器翅片不再传热，压缩机就得更长时间运转却换不来更凉的风。这三件事在常规上门时都看得见，在这个阶段修，远比压缩机高温运行一季后维修便宜。",
        "我们把壁挂机分成三个匹数段：1.0–1.5 HP 适用于标准房间，2.0–2.5 HP 适用于客厅或小型办公室，3.0–3.5 HP 适用于大厅或店铺。壁挂式分体机没有 3.5 HP 以上的机型，所以我们的价目表里也没有更大的规格。如果有人向你报“壁挂 4 HP 保养”，那台机器并不存在。",
      ],
      priceTitle: "壁挂机价格（按匹数）",
      priceNote:
        "每台、每次上门、以马币计。价格来自与服务页、计算器和书面报价完全相同的公开价目表。",
      priceColumns: { capacity: "匹数", price: "价格" },
      scopeTitle: "壁挂机保养包含什么",
      scopeIntro:
        "下面写的是技师在壁挂机上实际会做的事。不在范围内的项目，要么单独报价，要么明确写为不包含。",
      scope: [
        { title: "滤网、风轮与风量", body: "清洗滤网，清除风轮与风壳内积累的厚尘，检查导风板与摆动电机。风量受阻是制冷变弱最常见的原因，清理它只花时间。" },
        { title: "室内蒸发器", body: "常规保养会冲洗室内盘管并检查翅片。化学清洗则使用不伤盘管的清洁剂处理、冲洗，并把带走的污垢随冷凝水排出，而不是留在水盘里。" },
        { title: "排水盘与排水管", body: "清除造成滴水的那层生物膜，用压缩空气疏通排水管并以水试流，确认坡度真实有效。若立管属于大楼共用管线且堵塞点在不可及段，我们会直接说明。" },
        { title: "室外冷凝器", body: "由内向外冲洗室外盘管，检查风扇平衡与噪音，并查看外壳锈蚀。冷凝器散不了热，压缩机就会高温运行；这是整套系统里最便宜的保险。" },
        { title: "电气与冷媒压力检查", body: "测量运行电流、电容、隔离开关与连接线，并在检修口读取冷媒压力。压力偏低时先查漏，再按实际补充的 PSI 计费，绝不靠加气掩盖泄漏。" },
        { title: "复装、测试与报告", body: "复装后进行完整制冷循环测试，带负载复核排水，并测量盘管前后温差。你会拿到读数，以及需要处理时的价格。" },
      ],
      excludedTitle: "不包含的项目",
      excluded: [
        "冷媒：按查漏后实际使用的 PSI 计费，从不使用固定加气价。",
        "零件：电容、风扇电机、电路板或压缩机，先报价并获你确认后才订购。",
        "标准安装额度以外的铜管、电缆、线槽或打墙。",
        "移机：等于拆机 + 安装 + 每次 RM 50 运输费。",
        "天花板工程、风管或任何建筑装修工程。风管本身不是我们安装的。",
      ],
      flowTitle: "一次上门怎么进行",
      flow: [
        { title: "确认细节", body: "机型、匹数段、台数、地址和希望日期。出发前把价格以书面确认。" },
        { title: "动手前先记录", body: "先记录制冷、噪音、排水与电气读数，让报告是一份对比，而不是回忆。" },
        { title: "现场施工", body: "一台常规保养约 45–90 分钟，化学清洗约 2–3 小时，视匹数与进出难度而定。铺好地面，收工清理。" },
        { title: "测试、报告、建议", body: "运行并测量，带负载试排水，然后直接告诉你还有没有别的活要做、要多少钱。" },
      ],
      frequencyTitle: "多久需要保养一次",
      frequency: [
        "在马来西亚的湿度下，壁挂机几乎全年天天运转，滤网比说明书写的脏得更快。我们的建议：每两到三个月自己洗一次滤网，每六个月做一次常规保养，卧室每六到十二个月做一次化学清洗；厨房、刚装修的空间或全天运转的场所，则每六个月一次。",
        "化学大修是另一件事：拆下机器、前后两面化学清洗、再装回并测试。当盘管洗过仍不传热、风量持续偏弱，或机器老旧到在位清洗够不到积垢时，就该做。",
      ],
      bulkTitle: "多台壁挂机？20 台起价格另计",
      bulkBody:
        "5 台起在各自匹数段的价格上打折：5–9 台减 5%，10–19 台减 10%。20 台起百分比逐档加深：15%，50–99 台 20%，100 台起 25%，各档绝不叠加。100 台起照常公布单价，并在现场查看后以书面报价确认。",
      bulkCta: "查看批量空调保养价格",
      faqTitle: "壁挂机保养常见问题",
      faqs: [
        { question: "壁挂机保养多少钱？", answer: "常规保养：1.0–1.5 HP RM 120、2.0–2.5 HP RM 140、3.0–3.5 HP RM 170。化学清洗依次为 RM 160、RM 210、RM 250。以上为每台、每次上门，动工前书面确认。" },
        { question: "你们保养 4 HP 或 5 HP 的壁挂机吗？", answer: "不。壁挂式分体机没有 3.5 HP 以上的机型，所以 4 HP、5 HP 壁挂机并不存在。需要更大匹数的设备通常是天花机或座地机，我们按各自的价目行报价。风管机与隐藏式系统不在我们范围内。" },
        { question: "多久要做一次化学清洗？", answer: "卧室每六到十二个月；厨房、刚装修的空间或连续运转的机器每六个月。如果洗过仍不冷，正确做法是化学大修，而不是再洗一次。" },
        { question: "常规保养和化学清洗有什么不同？", answer: "常规保养清洗够得到的地方：滤网、风轮、排水盘，并冲洗两侧盘管。化学清洗用药剂处理盘管、把污垢随水排出，并彻底清理风轮与水盘。清洗去除已附着的污垢，保养维持本来就不太脏的机器。" },
        { question: "办公室或店铺的壁挂机也做吗？", answer: "做。住家、办公室、店铺、诊所、小型仓库都在我们的服务范围。不能在营业时间断冷的场所，我们安排在开店前或打烊后。" },
        { question: "一次上门可以做多台吗？", answer: "可以，而且比分开上门便宜。5–9 台减 5%，10–19 台减 10%，20–49 台减 15%，50–99 台减 20%，100 台起减 25%。混合匹数各按自己的价格段计算，绝不平均。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "常规保养", key: "servicing" },
        { label: "化学清洗", key: "chemicalWash" },
        { label: "化学大修", key: "chemicalOverhaul" },
        { label: "安装与拆机", key: "installation" },
        { label: "天花卡式机保养", key: "cassetteServicing" },
        { label: "批量空调保养", key: "bulkServicing" },
        { label: "价目表", key: "pricing" },
        { label: "服务地区", key: "serviceAreas" },
      ],
      bookCta: "预约壁挂机保养",
      quoteCta: "索取报价",
      priceListCta: "查看完整价目表",
    },
  },

  cassette: {
    en: {
      title: "Ceiling Cassette Aircond Servicing KL",
      description:
        "Ceiling cassette aircond servicing across five capacity bands, from RM 160 for a normal service and RM 190 for a chemical wash. Panel, blower, drain pan and pump explained.",
      eyebrow: "Ceiling cassette units",
      h1: "Ceiling cassette aircond servicing, from 1.0 HP to 6.0 HP",
      lead:
        "A ceiling cassette hides its working parts above your head: a drop panel with filters, a blower assembly, a coil, and a drain pan under pressure from a condensate pump. That makes it comfortable, quiet and much less forgiving of a skipped service than a wall unit.",
      intro: [
        "Cassettes are what most offices, clinics, restaurants and shop-lots in the Klang Valley run, usually four or more in an open ceiling grid. When one starts dripping, the water does not run down a wall where you can see it — it stains the ceiling tile or lands on a desk. When the blower and coil load up, the room loses cooling quietly, and nobody notices until an afternoon meeting feels warm.",
        "We service cassettes across five capacity bands: 1.0–1.5 HP for small rooms, 2.0–2.5 HP for meeting rooms and shopfronts, 3.0–3.5 HP for open office floors, and 4.0–4.5 and 5.0–6.0 HP for restaurants, showrooms and halls. Each band has its own published rate. Cassette servicing is a different job from wall-unit servicing — the panel comes off, the ceiling void is opened, and the drain and pump are tested rather than assumed.",
      ],
      priceTitle: "Ceiling cassette prices by capacity",
      priceNote:
        "Per unit, for one visit, in Ringgit Malaysia. Every figure is an approved row of the same published rate card used across the site.",
      priceColumns: { capacity: "Capacity", price: "Price" },
      scopeTitle: "What a cassette service covers",
      scopeIntro:
        "Cassette work is defined by access. Below is exactly what we open, clean, test and put back — and what we will not touch without a separate quotation.",
      scope: [
        {
          title: "Drop panel, filters and louvres",
          body:
            "The panel is removed, the filters washed, the louvre and swing motor checked, and the panel wiped. On a cassette the panel is also the return-air path, so a clogged filter shows up as weak airflow from every corner of the room, not just one side.",
        },
        {
          title: "Blower assembly and evaporator coil",
          body:
            "The blower wheel sits inside the ceiling void and collects a mat of dust that no filter catches. We clean the wheel and housing, then treat and flush the coil — on a chemical wash with a coil-safe cleaner, draining the loosened dirt instead of letting it settle in the pan.",
        },
        {
          title: "Drain pan and condensate pump",
          body:
            "The pan is cleared and flushed, the pump is tested by lifting water and watching it discharge, and the float switch is checked so a full pan trips the unit rather than flooding the ceiling. If a pump has failed, we say so and quote it — we do not quietly bypass it.",
        },
        {
          title: "Drain line and fall",
          body:
            "The drain run inside the void is blown through and tested. On a cassette this is the part most often installed with no fall at all, which is why so many cassette leaks reappear a month after a wash.",
        },
        {
          title: "Outdoor condenser and electricals",
          body:
            "The outdoor coil is rinsed, the fan checked, and the running current, capacitor, isolator and interconnecting cable are measured. On multi-cassette installations each indoor unit is tested on its own so a fault cannot hide behind its neighbours.",
        },
        {
          title: "Refit, test and report",
          body:
            "The panel goes back on square and sealed, the unit runs a full cycle, the drain is re-tested under load, and the temperature split is measured. You get the readings, and a written price for anything that needs attention.",
        },
      ],
      excludedTitle: "What is not included",
      excluded: [
        "Condensate pump replacement — tested at every visit and quoted only if it has actually failed.",
        "Refrigerant — leak-checked first, then charged per PSI actually used.",
        "Parts — PCB, fan motor, valve or compressor, quoted before ordering.",
        "Ceiling works — cutting, patching, re-painting or re-hanging tiles.",
        "Ducted, VRV or central plant servicing — not work we take, so there is nothing to quote.",
      ],
      flowTitle: "How a cassette visit runs",
      flow: [
        {
          title: "Confirm the units",
          body: "Capacity bands, how many cassettes, ceiling type, and whether the premises can lose cooling during the visit. Price confirmed in writing first.",
        },
        {
          title: "Protect the space",
          body: "Floor sheets and covers go down before the panel comes off. In an office we work bay by bay so the rest of the floor keeps its cooling.",
        },
        {
          title: "Open, clean, test",
          body: "Panel off, filters and blower cleaned, coil treated and flushed, pan and pump tested, drain proven. A cassette service typically takes 60–90 minutes; a chemical wash 2–3 hours.",
        },
        {
          title: "Refit and hand back",
          body: "Panel refitted and aligned, unit run, drain re-tested, readings recorded. Ceiling tiles go back as they were found.",
        },
      ],
      frequencyTitle: "How often cassettes need attention",
      frequency: [
        "An office cassette running eight hours a day needs a normal service every four to six months and a chemical wash every six to twelve months. In a restaurant, a clinic or any space with grease, lint or constant occupancy, shorten both. In a shop-lot with heavy foot traffic and doors open all day, expect to wash filters monthly.",
        "The pump and drain deserve their own check: a cassette that has never had its pump tested is one power dip away from a stained ceiling. We test the pump and float at every visit, whether or not the unit is leaking today.",
      ],
      bulkTitle: "Twenty cassettes or more",
      bulkBody:
        "For 5–9 cassettes a five per cent discount applies to each band's own rate, and ten per cent for 10–19. From 20 cassettes the ladder continues at 15% and then 20%: a 1.0–1.5 HP normal service is RM 136 per unit at 20–49 units and RM 128 at 50–99, and a 5.0–6.0 HP one is RM 247 and RM 232. From 100 units the tier is 25% and the job is confirmed by written quotation after a site check, because access, ceiling height, lift availability and after-hours work change the cost far more than the unit count does. These rates are the cassette ladder: the wall-mounted figures never apply to a cassette, and the two are never averaged.",
      bulkCta: "Bulk servicing and quotation options",
      faqTitle: "Ceiling cassette questions",
      faqs: [
        {
          question: "How much does ceiling cassette servicing cost?",
          answer:
            "A normal service is RM 160 for 1.0–1.5 HP, RM 200 for 2.0–2.5 HP, RM 230 for 3.0–3.5 HP, RM 290 for 4.0–4.5 HP and RM 340 for 5.0–6.0 HP. A chemical wash is RM 190, RM 230, RM 270, RM 320 and RM 370 for the same five bands. Per unit, per visit, confirmed in writing.",
        },
        {
          question: "Why does cassette servicing cost more than wall-unit servicing?",
          answer:
            "Access. The panel comes off, the ceiling void is opened, the blower sits inside the casing, and the drain pan has a pump and a float switch that both need testing. It is a longer job with more parts to check, and it is priced on its own rows rather than scaled from wall-unit rates.",
        },
        {
          question: "Do you replace condensate pumps?",
          answer:
            "Yes, when the pump has failed — it is tested at every visit and quoted separately before replacement. It is not included in a service price, because a working pump needs no part.",
        },
        {
          question: "Can you service cassettes in an office while we work?",
          answer:
            "Yes. We work bay by bay or floor by floor so the rest of the premises keeps its cooling, and we can schedule before opening or after closing where noise or access is a problem.",
        },
        {
          question: "How often should a cassette be chemically washed?",
          answer:
            "Every six to twelve months for an office running normal hours, more often for restaurants, clinics and busy retail. If the coil has stopped transferring heat after a wash, the correct job is an overhaul, not another wash.",
        },
        {
          question: "Do you service 5 HP and 6 HP cassettes?",
          answer:
            "Yes. Cassettes run up to 6.0 HP, and the 5.0–6.0 HP band is published at RM 340 for a normal service and RM 370 for a chemical wash — RM 50 above the 4.0–4.5 HP band. Larger units may need two technicians and a lift booking, which we arrange with you beforehand.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Normal servicing", key: "servicing" },
        { label: "Chemical wash", key: "chemicalWash" },
        { label: "Chemical overhaul", key: "chemicalOverhaul" },
        { label: "Installation and dismantling", key: "installation" },
        { label: "Wall-mounted servicing", key: "wallMountServicing" },
        { label: "Bulk aircond servicing", key: "bulkServicing" },
        { label: "Price list", key: "pricing" },
        { label: "Service areas", key: "serviceAreas" },
      ],
      bookCta: "Book cassette servicing",
      quoteCta: "Request a quotation",
      priceListCta: "See the full price list",
    },
    ms: {
      title: "Servis Aircond Cassette Siling KL",
      description:
        "Servis aircond cassette siling dalam lima kelas kapasiti, dari RM 160 untuk servis biasa dan RM 190 untuk cuci kimia. Panel, blower, dulang takungan dan pam dijelaskan.",
      eyebrow: "Unit cassette siling",
      h1: "Servis aircond cassette siling, dari 1.0 HP hingga 6.0 HP",
      lead:
        "Cassette siling menyembunyikan bahagian kerjanya di atas kepala anda: panel turun dengan penapis, pemasangan blower, gegelung, dan dulang takungan yang bergantung pada pam kondensat. Ia selesa dan senyap, tetapi jauh kurang bertolak ansur jika servis dilangkau.",
      intro: [
        "Cassette ialah peralatan yang digunakan oleh kebanyakan pejabat, klinik, restoran dan kedai di Lembah Klang, biasanya empat unit atau lebih dalam grid siling terbuka. Apabila satu mula menitis, air tidak mengalir di dinding yang dapat dilihat — ia mengotorkan panel siling atau menitis ke meja. Apabila blower dan gegelung kotor, bilik kehilangan kesejukan secara senyap.",
        "Kami menyervis cassette dalam lima kelas kapasiti: 1.0–1.5 HP untuk bilik kecil, 2.0–2.5 HP untuk bilik mesyuarat dan hadapan kedai, 3.0–3.5 HP untuk lantai pejabat terbuka, dan 4.0–4.5 dan 5.0–6.0 HP untuk restoran, bilik pameran dan dewan. Setiap kelas mempunyai kadarnya sendiri. Kerja cassette berbeza daripada unit dinding — panel dibuka, ruang siling dimasuki, dan saliran serta pam diuji.",
      ],
      priceTitle: "Harga cassette siling mengikut kapasiti",
      priceNote:
        "Seunit, untuk satu lawatan, dalam Ringgit Malaysia. Setiap angka ialah baris yang diluluskan dalam senarai kadar yang sama digunakan di seluruh laman.",
      priceColumns: { capacity: "Kapasiti", price: "Harga" },
      scopeTitle: "Apa yang diliputi servis cassette",
      scopeIntro:
        "Kerja cassette ditentukan oleh akses. Di bawah ialah apa yang kami buka, cuci, uji dan pasang semula — serta apa yang tidak disentuh tanpa sebut harga berasingan.",
      scope: [
        { title: "Panel turun, penapis dan louvre", body: "Panel ditanggalkan, penapis dicuci, louvre dan motor swing diperiksa, panel dilap. Pada cassette, panel juga laluan udara balik, jadi penapis tersumbat menunjukkan aliran lemah di seluruh bilik." },
        { title: "Pemasangan blower dan gegelung penyejat", body: "Roda blower berada dalam ruang siling dan mengumpul habuk yang tidak ditapis. Kami membersihkan roda dan perumahnya, kemudian merawat serta membilas gegelung — semasa cuci kimia dengan pencuci selamat gegelung, dan menyalirkan kotoran." },
        { title: "Dulang takungan dan pam kondensat", body: "Dulang dibersihkan dan dibilas, pam diuji dengan menaikkan air dan memerhati lepasan, dan suis apungan diperiksa supaya dulang penuh mematikan unit dan bukan membanjiri siling. Jika pam rosak, kami beritahu dan sebut harga — bukan memintasnya secara senyap." },
        { title: "Saluran air dan kecerunan", body: "Laluan saliran dalam ruang siling dihembus dan diuji. Pada cassette inilah bahagian yang sering dipasang tanpa kecerunan, sebab itu kebocoran cassette berulang sebulan selepas dicuci." },
        { title: "Kondenser luar dan elektrik", body: "Gegelung luar dibilas, kipas diperiksa, dan arus berjalan, kapasitor, isolator serta kabel diukur. Dalam pemasangan berbilang cassette, setiap unit dalam diuji sendiri supaya kerosakan tidak tersembunyi." },
        { title: "Pasang semula, uji dan lapor", body: "Panel dipasang semula lurus dan rapat, unit dijalankan satu kitaran penuh, saliran diuji semula di bawah beban, dan perbezaan suhu diukur. Anda menerima bacaan dan harga bertulis untuk apa-apa yang perlu diperbaiki." },
      ],
      excludedTitle: "Apa yang tidak termasuk",
      excluded: [
        "Penggantian pam kondensat — diuji setiap lawatan dan disebut harga hanya jika benar-benar rosak.",
        "Gas penyejuk — diperiksa kebocoran dahulu, kemudian dicaj mengikut PSI yang digunakan.",
        "Alat ganti — PCB, motor kipas, injap atau kompresor, disebut harga sebelum dipesan.",
        "Kerja siling — memotong, menampal, mengecat semula atau menggantung panel.",
        "Servis bersalur, VRV atau loji pusat — bukan kerja yang kami ambil, jadi tiada apa untuk disebut.",
      ],
      flowTitle: "Cara lawatan cassette berjalan",
      flow: [
        { title: "Sahkan unit", body: "Kelas kapasiti, bilangan cassette, jenis siling, dan sama ada premis boleh kehilangan penyejukan semasa lawatan. Harga disahkan secara bertulis dahulu." },
        { title: "Lindungi ruang", body: "Lembaran lantai dan penutup dipasang sebelum panel dibuka. Di pejabat kami bekerja mengikut seksyen supaya bahagian lain kekal sejuk." },
        { title: "Buka, cuci, uji", body: "Panel dibuka, penapis dan blower dicuci, gegelung dirawat dan dibilas, dulang serta pam diuji, saliran dibuktikan. Servis cassette biasanya 60–90 minit; cuci kimia 2–3 jam." },
        { title: "Pasang semula dan serah", body: "Panel dipasang semula dan disejajarkan, unit dijalankan, saliran diuji semula, bacaan direkodkan. Panel siling dikembalikan seperti asal." },
      ],
      frequencyTitle: "Berapa kerap cassette perlu diservis",
      frequency: [
        "Cassette pejabat yang berjalan lapan jam sehari memerlukan servis biasa setiap empat hingga enam bulan dan cuci kimia setiap enam hingga dua belas bulan. Di restoran, klinik atau ruang dengan minyak dan habuk, pendekkan kedua-duanya. Di kedai dengan lalu lintas tinggi dan pintu terbuka, jangkakan cuci penapis setiap bulan.",
        "Pam dan saliran wajar diperiksa sendiri: cassette yang pamnya tidak pernah diuji hanya menunggu satu gangguan bekalan untuk mengotorkan siling. Kami menguji pam dan suis apungan setiap lawatan, sama ada unit menitis atau tidak.",
      ],
      bulkTitle: "Dua puluh cassette atau lebih",
      bulkBody:
        "Untuk 5–9 cassette, diskaun lima peratus dikenakan pada kadar setiap kelas, dan sepuluh peratus untuk 10–19. Dari 20 cassette tangga diteruskan pada 15% kemudian 20%: servis biasa 1.0–1.5 HP ialah RM 136 seunit pada 20–49 unit dan RM 128 pada 50–99, manakala 5.0–6.0 HP ialah RM 247 dan RM 232. Dari 100 unit lapisan ialah 25% dan kerja disahkan melalui sebut harga bertulis selepas pemeriksaan tapak, kerana akses, ketinggian siling dan ketersediaan lif mengubah kos lebih daripada bilangan unit. Kadar ini ialah tangga cassette: angka unit dinding tidak pernah terpakai, dan kedua-duanya tidak pernah dipuratakan.",
      bulkCta: "Pilihan servis pukal dan sebut harga",
      faqTitle: "Soalan cassette siling",
      faqs: [
        { question: "Berapa kos servis cassette siling?", answer: "Servis biasa ialah RM 160 untuk 1.0–1.5 HP, RM 200 untuk 2.0–2.5 HP, RM 230 untuk 3.0–3.5 HP, RM 290 untuk 4.0–4.5 HP dan RM 340 untuk 5.0–6.0 HP. Cuci kimia pula RM 190, RM 230, RM 270, RM 320 dan RM 370. Seunit, setiap lawatan, disahkan secara bertulis." },
        { question: "Mengapa servis cassette lebih mahal daripada unit dinding?", answer: "Kerana akses. Panel ditanggalkan, ruang siling dibuka, blower berada dalam selongsong, dan dulang takungan mempunyai pam serta suis apungan yang perlu diuji. Kerjanya lebih lama dengan lebih banyak bahagian, dan harganya dikira pada barisnya sendiri." },
        { question: "Adakah anda menggantikan pam kondensat?", answer: "Ya, apabila pam benar-benar rosak — ia diuji setiap lawatan dan disebut harga berasingan sebelum diganti. Ia tidak termasuk dalam harga servis kerana pam yang berfungsi tidak memerlukan alat ganti." },
        { question: "Boleh servis cassette di pejabat semasa kami bekerja?", answer: "Boleh. Kami bekerja mengikut seksyen atau tingkat supaya bahagian lain kekal sejuk, dan kami boleh datang sebelum dibuka atau selepas ditutup jika bunyi atau akses menjadi masalah." },
        { question: "Berapa kerap cassette perlu dicuci kimia?", answer: "Setiap enam hingga dua belas bulan untuk pejabat waktu biasa, lebih kerap untuk restoran, klinik dan runcit sibuk. Jika gegelung tidak lagi memindahkan haba selepas dicuci, kerja yang betul ialah overhaul." },
        { question: "Adakah anda menyervis cassette 5 HP dan 6 HP?", answer: "Ya. Cassette berjalan sehingga 6.0 HP, dan kelas 5.0–6.0 HP diterbitkan pada RM 340 untuk servis biasa dan RM 370 untuk cuci kimia — RM 50 di atas kelas 4.0–4.5 HP. Unit lebih besar mungkin memerlukan dua juruteknik dan tempahan lif, yang kami atur lebih awal." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Servis biasa", key: "servicing" },
        { label: "Cuci kimia", key: "chemicalWash" },
        { label: "Overhaul kimia", key: "chemicalOverhaul" },
        { label: "Pemasangan dan tanggal unit", key: "installation" },
        { label: "Servis unit dinding", key: "wallMountServicing" },
        { label: "Servis aircond pukal", key: "bulkServicing" },
        { label: "Senarai harga", key: "pricing" },
        { label: "Kawasan servis", key: "serviceAreas" },
      ],
      bookCta: "Tempah servis cassette",
      quoteCta: "Minta sebut harga",
      priceListCta: "Lihat senarai harga penuh",
    },
    zh: {
      title: "天花卡式空调保养 — 吉隆坡与雪兰莪",
      description:
        "天花卡式空调保养覆盖五个匹数段，常规保养 RM 160 起，化学清洗 RM 190 起。面板、风轮、水盘与冷凝水泵逐项说明。",
      eyebrow: "天花卡式机",
      h1: "天花卡式空调保养，1.0 HP 至 6.0 HP",
      lead:
        "卡式机把工作部件藏在天花板里：带滤网的下垂面板、风轮组件、盘管，以及靠冷凝水泵排水的水盘。它安静、舒适，但也比壁挂机更不能承受跳过一次保养。",
      intro: [
        "巴生谷的办公室、诊所、餐厅和店铺大多使用卡式机，一个开放式天花格通常装四台以上。当其中一台开始滴水，水不会沿墙面流下来让你看见，而是弄脏天花板或滴在办公桌上。风轮与盘管积尘后，房间是悄悄失去制冷力的，直到下午开会时才发现闷热。",
        "我们按五个匹数段保养卡式机：1.0–1.5 HP 用于小房间，2.0–2.5 HP 用于会议室与店面，3.0–3.5 HP 用于开放式办公室，4.0–4.5、5.0–6.0 HP 用于餐厅、展厅与大厅。每个匹数段都有自己的公开价格。卡式机的保养与壁挂机是两份不同的工作：要拆面板、进入天花空间，并且实测排水与水泵。",
      ],
      priceTitle: "卡式机价格（按匹数）",
      priceNote:
        "每台、每次上门、以马币计。每个数字都是网站通用的同一份价目表中已核准的价格行。",
      priceColumns: { capacity: "匹数", price: "价格" },
      scopeTitle: "卡式机保养包含什么",
      scopeIntro:
        "卡式机的工作取决于能否顺利接触到机器。下面是我们实际会打开、清洗、测试与复装的部分，以及没有单独报价就不动的项目。",
      scope: [
        { title: "面板、滤网与导风板", body: "拆下面板，清洗滤网，检查导风板与摆动电机，擦净面板。卡式机的面板同时是回风通道，滤网堵塞时整间房的风量都会变弱。" },
        { title: "风轮组件与蒸发器", body: "风轮位于天花空间内，会积起滤网拦不住的厚尘。我们清洗风轮与外壳，再处理并冲洗盘管；化学清洗使用不伤盘管的药剂，把污垢随水排出，而不是沉在水盘里。" },
        { title: "水盘与冷凝水泵", body: "清理并冲洗水盘，用抬水测试水泵是否正常排水，并检查浮球开关，让水满时断电而不是淹天花板。水泵确实坏了，我们会说明并单独报价，不会悄悄跳过。" },
        { title: "排水管与坡度", body: "把天花空间内的排水管吹通并试水。卡式机最常见的问题正是安装时完全没有坡度，这也是清洗后一个月又漏水的原因。" },
        { title: "室外机与电气", body: "冲洗室外盘管、检查风扇，并测量运行电流、电容、隔离开关与连接线。多台卡式机的场所，每台室内机单独测试，故障不会藏在隔壁机器后面。" },
        { title: "复装、测试与报告", body: "面板装回、校平并密封，机器跑完一个完整制冷循环，带负载复测排水，并测量盘管温差。你会拿到读数，以及需要处理项目的书面价格。" },
      ],
      excludedTitle: "不包含的项目",
      excluded: [
        "更换冷凝水泵：每次上门都会测试，确实损坏才报价。",
        "冷媒：先查漏，再按实际使用的 PSI 计费。",
        "零件：电路板、风机电机、阀门或压缩机，订购前报价。",
        "天花板工程：开孔、补板、重新油漆或重挂天花板。",
        "风管机、VRV 或中央系统：不是我们接的工程，也就没有价可报。",
      ],
      flowTitle: "卡式机上门怎么进行",
      flow: [
        { title: "确认机器", body: "匹数段、台数、天花板类型，以及场所能否在上门期间停止制冷。价格先以书面确认。" },
        { title: "保护现场", body: "拆面板前先铺地面保护。办公室内分区作业，其他区域继续制冷。" },
        { title: "拆、洗、测", body: "拆面板，清洗滤网与风轮，处理并冲洗盘管，测试水盘与水泵，实测排水。常规保养约 60–90 分钟，化学清洗 2–3 小时。" },
        { title: "复装交付", body: "面板装回并校平，运行机器，复测排水，记录读数。天花板按原样放回。" },
      ],
      frequencyTitle: "卡式机多久保养一次",
      frequency: [
        "每天运转八小时的办公室卡式机，每四到六个月做一次常规保养，每六到十二个月做一次化学清洗。餐厅、诊所或油烟、飞絮多的空间要缩短间隔。人流量大、门常开的店铺，滤网基本每个月都要洗。",
        "水泵与排水要单独看：从没测过水泵的卡式机，只差一次电压波动就会弄脏天花板。我们每次上门都测试水泵与浮球开关，不论今天是否漏水。",
      ],
      bulkTitle: "二十台以上卡式机",
      bulkBody:
        "5–9 台在各自匹数段价格上减 5%，10–19 台减 10%。20 台起阶梯继续：15%，再到 20%——1.0–1.5 HP 常规保养在 20–49 台为 RM 136／台、50–99 台为 RM 128；5.0–6.0 HP 则为 RM 247 与 RM 232。100 台起为 25%，并在现场查看后以书面报价确认，因为进出条件、天花高度与电梯安排对成本的影响远大于台数。这些是卡式机自己的阶梯：壁挂机数字绝不套用，两者也绝不平均。",
      bulkCta: "查看批量保养与报价方案",
      faqTitle: "卡式机常见问题",
      faqs: [
        { question: "卡式机保养多少钱？", answer: "常规保养：1.0–1.5 HP RM 160、2.0–2.5 HP RM 200、3.0–3.5 HP RM 230、4.0–4.5 HP RM 290、5.0–6.0 HP RM 340。化学清洗依次为 RM 190、RM 230、RM 270、RM 320、RM 370。每台、每次上门，书面确认。" },
        { question: "为什么卡式机比壁挂机贵？", answer: "因为进出与结构。要拆面板、进入天花空间，风轮在机壳内部，水盘还带水泵与浮球开关需要测试。工序更长、检查部件更多，所以按自己的价格行定价，而不是由壁挂机价格换算。" },
        { question: "你们更换冷凝水泵吗？", answer: "更换。水泵每次上门都会测试，确实故障才单独报价。它不包含在保养价内，因为正常的泵不需要更换零件。" },
        { question: "办公室里还有人在上班，能保养吗？", answer: "可以。我们分区域或分层作业，让其他区域保持制冷；噪音或进出有影响时，也可以安排在开店前或打烊后。" },
        { question: "卡式机多久做一次化学清洗？", answer: "正常工时的办公室每六到十二个月；餐厅、诊所与繁忙零售更频繁。洗过仍不传热，就该做化学大修，而不是再洗一次。" },
        { question: "5 HP、6 HP 的卡式机也做吗？", answer: "做。卡式机可到 6.0 HP，5.0–6.0 HP 段的公开价是常规保养 RM 340、化学清洗 RM 370，比 4.0–4.5 匹高 RM 50。更大的机器可能需要两名技师与电梯预约，我们会提前安排。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "常规保养", key: "servicing" },
        { label: "化学清洗", key: "chemicalWash" },
        { label: "化学大修", key: "chemicalOverhaul" },
        { label: "安装与拆机", key: "installation" },
        { label: "壁挂机保养", key: "wallMountServicing" },
        { label: "批量空调保养", key: "bulkServicing" },
        { label: "价目表", key: "pricing" },
        { label: "服务地区", key: "serviceAreas" },
      ],
      bookCta: "预约卡式机保养",
      quoteCta: "索取报价",
      priceListCta: "查看完整价目表",
    },
  },
};

export function unitSystemByRoute(route: RouteKey): UnitSystemKey | undefined {
  return unitSystemKeys.find((key) => unitSystems[key].route === route);
}
