import type { ServiceContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Maintenance plan · Residential · Commercial
   ──────────────────────────────────────────────────────────────────────────── */

export const maintenance: ServiceContent = {
  route: "maintenance",
  slug: "maintenance",
  name: { en: "Maintenance Plan", ms: "Pelan Penyelenggaraan", zh: "保养合约" },
  shortName: { en: "Maintenance plan", ms: "Pelan penyelenggaraan", zh: "保养合约" },
  headline: {
    en: "Scheduled maintenance so the unit never fails at the worst time",
    ms: "Penyelenggaraan berjadual supaya unit tidak rosak pada masa yang tidak sesuai",
    zh: "定期保养，让空调不在最糟的时候故障",
  },
  summary: {
    en: "A scheduled servicing contract for homes and small businesses — fixed visits, priority response and a written record per unit.",
    ms: "Kontrak servis berjadual untuk rumah dan perniagaan kecil — lawatan tetap, respons keutamaan dan rekod bertulis bagi setiap unit.",
    zh: "为住家与中小企业设计的定期保养合约 —— 固定上门次数、优先响应，并逐台留存书面记录。",
  },
  description: {
    en: [
      "Air-conditioning fails in a predictable order. Units that are cleaned on schedule rarely develop the blocked drains, seized blowers and compressor strain that produce emergency call-outs in the middle of a heatwave.",
      "Our maintenance plan puts every unit on a fixed servicing cycle with a written checklist per visit. You get the same standard of work each time, a record of what was found, and a single point of contact when something does go wrong.",
      "Plans are priced by the number of units and visits per year. We will recommend the frequency based on how the space is used — a home and a restaurant do not need the same schedule.",
    ],
    ms: [
      "Aircond rosak mengikut urutan yang boleh dijangka. Unit yang dicuci mengikut jadual jarang mengalami saliran tersumbat, blower tersekat dan tekanan kompressor yang menyebabkan panggilan kecemasan di tengah cuaca panas.",
      "Pelan penyelenggaraan kami meletakkan setiap unit pada kitaran servis tetap dengan senarai semak bertulis setiap lawatan. Anda mendapat standard kerja yang sama setiap kali, rekod apa yang ditemui, dan satu titik hubungan apabila berlaku masalah.",
      "Pelan dinilai mengikut bilangan unit dan lawatan setahun. Kami akan mencadangkan kekerapan berdasarkan cara ruang digunakan — rumah dan restoran tidak memerlukan jadual yang sama.",
    ],
    zh: [
      "空调的故障是有顺序可循的。按时清洗的机器，很少出现排水堵塞、风轮卡死与压缩机过载 —— 这些正是热浪期间紧急报修的常见原因。",
      "我们的保养合约让每台机器按固定周期保养，每次上门都有书面检查表。您得到一致的服务标准、每次的发现记录，以及出问题时的单一联络窗口。",
      "合约按机器数量与每年上门次数计价。我们会根据空间的使用方式建议频率 —— 住家与餐厅需要的节奏并不相同。",
    ],
  },
  includes: {
    en: [
      "Scheduled general servicing visits (frequency set per site)",
      "Written per-unit checklist and findings report",
      "Priority scheduling for breakdowns",
      "Discounted repair labour for covered units",
      "Reminder before each visit so access is ready",
      "Consolidated annual record for landlords and managers",
    ],
    ms: [
      "Lawatan servis am berjadual (kekerapan ditetapkan mengikut tapak)",
      "Senarai semak dan laporan penemuan bertulis bagi setiap unit",
      "Penjadualan keutamaan untuk kerosakan",
      "Diskaun buruh pembaikan untuk unit yang dilindungi",
      "Peringatan sebelum setiap lawatan supaya akses sedia",
      "Rekod tahunan disatukan untuk tuan rumah dan pengurus",
    ],
    zh: [
      "按计划进行的常规保养上门（频率按现场设定）",
      "逐台书面检查表与发现报告",
      "故障优先排期",
      "受保机器的维修人工优惠",
      "每次上门前提醒，确保人员可进场",
      "为房东与物业管理者提供年度汇总记录",
    ],
  },
  excludes: {
    en: [
      "Parts and major repairs — discounted, but not included",
      "Chemical washes beyond the visits specified in the plan",
      "Units added after the contract starts, unless the plan is amended",
    ],
    ms: [
      "Alat ganti dan pembaikan utama — diskaun, tetapi tidak termasuk",
      "Cuci kimia melebihi lawatan yang dinyatakan dalam pelan",
      "Unit ditambah selepas kontrak bermula, melainkan pelan dipinda",
    ],
    zh: [
      "零件与大修 —— 享折扣但不包含",
      "超出合约规定次数的化学清洗",
      "合约生效后新增的机器，除非修订合约",
    ],
  },
  bestFor: {
    en: "Landlords, Airbnb operators, offices, clinics, salons and any home with three or more units.",
    ms: "Tuan rumah, pengendali Airbnb, pejabat, klinik, salon dan mana-mana rumah dengan tiga unit atau lebih.",
    zh: "房东、Airbnb 经营者、办公室、诊所、美发院，以及拥有三台以上空调的住家。",
  },
  recommendedInterval: {
    en: "2–4 visits per year, depending on usage and environment.",
    ms: "2–4 lawatan setahun, bergantung pada penggunaan dan persekitaran.",
    zh: "每年 2–4 次，视使用情况与环境而定。",
  },
  faqs: {
    en: [
      {
        question: "Is a maintenance plan cheaper than paying per visit?",
        answer:
          "For three or more units, usually yes — the per-unit cost is lower and the discount on repair labour adds up. For a single unit used lightly, pay-as-you-go is often better value, and we will tell you so.",
      },
      {
        question: "Can I cancel?",
        answer:
          "Plans run for twelve months. Cancellation terms are stated in the agreement, and unused visits are handled as set out there — we do not hide it in fine print.",
      },
      {
        question: "Do you cover commercial premises?",
        answer:
          "Yes, including offices, retail, clinics and restaurants. Commercial sites with grease or high occupancy usually need a different frequency, which we set after an assessment.",
      },
    ],
    ms: [
      {
        question: "Adakah pelan penyelenggaraan lebih murah daripada bayar setiap lawatan?",
        answer:
          "Untuk tiga unit atau lebih, biasanya ya — kos seunit lebih rendah dan diskaun buruh pembaikan terkumpul. Untuk satu unit yang jarang digunakan, bayar mengikut lawatan selalunya lebih berbaloi, dan kami akan beritahu demikian.",
      },
      {
        question: "Bolehkah saya membatalkan?",
        answer:
          "Pelan berjalan selama dua belas bulan. Terma pembatalan dinyatakan dalam perjanjian, dan lawatan yang belum digunakan diuruskan seperti yang termaktub — kami tidak menyembunyikannya dalam tulisan halus.",
      },
      {
        question: "Adakah anda meliputi premis komersial?",
        answer:
          "Ya, termasuk pejabat, kedai runcit, klinik dan restoran. Tapak komersial dengan gris atau penghunian tinggi biasanya memerlukan kekerapan berbeza, yang kami tetapkan selepas penilaian.",
      },
    ],
    zh: [
      {
        question: "保养合约比每次付费更便宜吗？",
        answer:
          "三台以上通常更便宜 —— 单台成本更低，加上维修人工折扣。若只有一台且使用不频繁，逐次付费往往更划算，我们会如实告知。",
      },
      {
        question: "可以取消吗？",
        answer:
          "合约为期十二个月。取消条款写在协议中，未使用的上门次数按协议处理 —— 我们不会把它藏在小字里。",
      },
      {
        question: "包含商业场所吗？",
        answer:
          "包含，包括办公室、零售店、诊所与餐厅。油污较重或人流密集的商业场所通常需要不同频率，我们会在评估后设定。",
      },
    ],
  },
};

export const residential: ServiceContent = {
  route: "residential",
  slug: "residential",
  name: { en: "Residential Air-cond Service", ms: "Servis Aircond Kediaman", zh: "住家空调服务" },
  shortName: { en: "Residential", ms: "Kediaman", zh: "住家" },
  headline: {
    en: "Air-cond care for homes, condos and rentals",
    ms: "Penjagaan aircond untuk rumah, kondominium dan sewaan",
    zh: "住家、公寓与出租单位的空调服务",
  },
  summary: {
    en: "Servicing, repairs and installation for the way Malaysian homes actually use air-cond — bedrooms running all night, living rooms on weekends, and tenants who need it working.",
    ms: "Servis, pembaikan dan pemasangan mengikut cara rumah di Malaysia sebenarnya menggunakan aircond — bilik tidur sepanjang malam, ruang tamu hujung minggu, dan penyewa yang memerlukannya berfungsi.",
    zh: "贴合马来西亚住家实际使用方式的空调保养、维修与安装 —— 卧室整夜运转、客厅周末使用，以及需要正常运作的租客。",
  },
  description: {
    en: [
      "Homes have a different pattern from offices: fewer hours of use, but far more dirt per hour, because bedroom units pull in dust, skin cells, hair and cooking particles from the whole house.",
      "We size our recommendations to that reality — a bedroom unit needs servicing on a schedule tied to how many hours it runs, not to a fixed calendar. We also work around families, tenants and handover dates.",
      "For landlords, we provide per-unit written records so you can show a tenant or a new buyer exactly what was done and when.",
    ],
    ms: [
      "Rumah mempunyai corak berbeza daripada pejabat: jam penggunaan lebih sedikit, tetapi kotoran sejam jauh lebih banyak, kerana unit bilik tidur menarik habuk, sel kulit, rambut dan zarah memasak dari seluruh rumah.",
      "Kami menyesuaikan cadangan dengan realiti itu — unit bilik tidur perlu diservis mengikut jadual yang berkait dengan berapa jam ia berjalan, bukan kalendar tetap. Kami juga menyesuaikan dengan keluarga, penyewa dan tarikh serah kunci.",
      "Untuk tuan rumah, kami menyediakan rekod bertulis setiap unit supaya anda boleh menunjukkan kepada penyewa atau pembeli baharu apa yang telah dilakukan dan bila.",
    ],
    zh: [
      "住家的使用模式与办公室不同：运行时数更少，但单位时间吸入的脏污更多 —— 卧室机把整间屋子的灰尘、皮屑、毛发与厨房微粒都吸进来。",
      "我们的建议贴合这个现实：卧室机的保养周期应跟运行时数挂钩，而不是固定日历。我们也会配合家庭作息、租客与交屋日期安排。",
      "对房东而言，我们提供逐台书面记录，让您能向租客或新买家出示做过什么、何时做的。",
    ],
  },
  includes: {
    en: [
      "Servicing, chemical wash and overhaul for split, cassette and window units",
      "Repairs with written diagnosis",
      "Installation for new and replacement units",
      "Per-unit records for landlords and property agents",
      "Scheduling that works around tenants and handovers",
    ],
    ms: [
      "Servis, cuci kimia dan overhaul untuk unit split, cassette dan tingkap",
      "Pembaikan dengan diagnosis bertulis",
      "Pemasangan untuk unit baharu dan penggantian",
      "Rekod setiap unit untuk tuan rumah dan ejen hartanah",
      "Penjadualan yang menyesuaikan dengan penyewa dan serah kunci",
    ],
    zh: [
      "分体、天花与窗式机的保养、化学清洗与大修",
      "附书面诊断的维修",
      "新机与替换机的安装",
      "为房东与房产经纪提供逐台记录",
      "配合租客与交屋时间安排上门",
    ],
  },
  excludes: {
    en: [
      "Commercial-grade equipment and central plant",
      "Structural or electrical works beyond a standard plug point",
    ],
    ms: [
      "Peralatan gred komersial dan loji pusat",
      "Kerja struktur atau elektrik melebihi titik plug standard",
    ],
    zh: [
      "商用级设备与中央空调系统",
      "标准插座以外的结构或电气工程",
    ],
  },
  bestFor: {
    en: "Owner-occupied homes, condominiums, apartments, terrace houses and rental properties.",
    ms: "Rumah kediaman sendiri, kondominium, apartmen, rumah teres dan hartanah sewaan.",
    zh: "自住住宅、公寓、组屋、排屋与出租物业。",
  },
  recommendedInterval: {
    en: "Every 3–4 months for units used nightly.",
    ms: "Setiap 3–4 bulan untuk unit yang digunakan setiap malam.",
    zh: "每晚使用的机器，每 3–4 个月一次。",
  },
  faqs: {
    en: [
      {
        question: "Can you work around tenants?",
        answer:
          "Yes. We coordinate directly with the tenant for access and send you the report afterwards. You do not need to be present if the tenant can let us in.",
      },
      {
        question: "Do you service window units?",
        answer:
          "Yes, including full disassembly for deep cleaning. Window units are heavier and often need two people and a support, which is reflected in the quote.",
      },
      {
        question: "How many units can you do in one visit?",
        answer:
          "Typically two to four wall-mounted units in a half-day, depending on access and condition. Larger homes are usually split across two visits so nothing is rushed.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda bekerja mengikut jadual penyewa?",
        answer:
          "Boleh. Kami berurusan terus dengan penyewa untuk akses dan menghantar laporan kepada anda selepas itu. Anda tidak perlu hadir jika penyewa boleh membuka pintu.",
      },
      {
        question: "Adakah anda menservis unit tingkap?",
        answer:
          "Ya, termasuk pembongkaran penuh untuk cucian mendalam. Unit tingkap lebih berat dan selalunya memerlukan dua orang serta sokongan, yang dicerminkan dalam sebut harga.",
      },
      {
        question: "Berapa banyak unit boleh dibuat dalam satu lawatan?",
        answer:
          "Biasanya dua hingga empat unit dinding dalam separuh hari, bergantung pada akses dan keadaan. Rumah besar biasanya dibahagikan kepada dua lawatan supaya tiada kerja tergesa-gesa.",
      },
    ],
    zh: [
      {
        question: "可以配合租客的时间吗？",
        answer:
          "可以。我们直接与租客协调进场时间，事后把报告发给您。只要租客能开门，您不必亲自在场。",
      },
      {
        question: "窗式机也服务吗？",
        answer:
          "服务，包含深度清洗所需的整机拆解。窗式机较重，通常需要两人与支撑架，报价会反映这一点。",
      },
      {
        question: "一次上门能做几台？",
        answer:
          "视位置与状况，半天通常可做二至四台壁挂机。大户型一般拆成两次上门，避免赶工。",
      },
    ],
  },
};

export const commercial: ServiceContent = {
  route: "commercial",
  slug: "commercial",
  name: { en: "Commercial Air-cond Service", ms: "Servis Aircond Komersial", zh: "商用空调服务" },
  shortName: { en: "Commercial", ms: "Komersial", zh: "商用" },
  headline: {
    en: "Commercial air-cond maintenance that protects trading hours",
    ms: "Penyelenggaraan aircond komersial yang melindungi waktu perniagaan",
    zh: "守护营业时间的商用空调维保",
  },
  summary: {
    en: "Scheduled servicing, repairs and installation for offices, shops, clinics and restaurants — planned around your operating hours, with the paperwork your business needs.",
    ms: "Servis berjadual, pembaikan dan pemasangan untuk pejabat, kedai, klinik dan restoran — dirancang mengikut waktu operasi anda, dengan dokumentasi yang diperlukan perniagaan.",
    zh: "为办公室、店铺、诊所与餐厅提供定期保养、维修与安装 —— 配合您的营业时间，并提供企业所需的文件记录。",
  },
  description: {
    en: [
      "Commercial units run longer, filter dirtier air and are judged by customers, not just by the people who pay the bill. A warm dining room or a stuffy clinic waiting area costs revenue every hour it is uncomfortable.",
      "We plan commercial maintenance around your operating hours — before opening, after closing, or during scheduled closures — and we work in zones so part of the premises always stays comfortable.",
      "Every visit produces a written report: units serviced, readings taken, faults found, parts recommended. For managed buildings we can consolidate reports across sites.",
    ],
    ms: [
      "Unit komersial beroperasi lebih lama, menapis udara lebih kotor dan dinilai oleh pelanggan, bukan hanya oleh pembayar bil. Ruang makan yang panas atau ruang menunggu klinik yang pengap merugikan hasil setiap jam ia tidak selesa.",
      "Kami merancang penyelenggaraan komersial mengikut waktu operasi anda — sebelum buka, selepas tutup, atau semasa penutupan berjadual — dan kami bekerja secara zon supaya sebahagian premis sentiasa selesa.",
      "Setiap lawatan menghasilkan laporan bertulis: unit diservis, bacaan diambil, kerosakan ditemui, alat ganti dicadangkan. Untuk bangunan terurus, kami boleh menggabungkan laporan merentas tapak.",
    ],
    zh: [
      "商用机运行时间更长、过滤的空气更脏，而且评价来自顾客而非只是付账的人。闷热的餐厅或憋闷的诊所候诊区，每多一小时不适就少一分营收。",
      "我们按您的营业时间规划商用保养 —— 开店前、打烊后，或既定休息日 —— 并分区施工，让场所始终有一部分保持舒适。",
      "每次上门都有书面报告：保养了哪些机器、取得哪些读数、发现哪些故障、建议更换哪些零件。对物业管理项目，我们可跨场地汇总报告。",
    ],
  },
  includes: {
    en: [
      "Site assessment and maintenance schedule",
      "Scheduled servicing outside trading hours",
      "Written per-visit reports with readings",
      "Priority breakdown response",
      "Cassette, ceiling, wall-mounted and light commercial systems",
      "Consolidated records for property managers",
    ],
    ms: [
      "Penilaian tapak dan jadual penyelenggaraan",
      "Servis berjadual di luar waktu perniagaan",
      "Laporan bertulis setiap lawatan dengan bacaan",
      "Respons kerosakan keutamaan",
      "Sistem cassette, siling, dinding dan komersial ringan",
      "Rekod disatukan untuk pengurus hartanah",
    ],
    zh: [
      "现场评估与保养计划",
      "营业时间以外的定期保养",
      "含读数的逐次书面报告",
      "故障优先响应",
      "天花机、嵌入式、壁挂机与轻商用系统",
      "为物业管理者提供汇总记录",
    ],
  },
  excludes: {
    en: [
      "Chiller plant, cooling towers and central AHU systems (we will refer you to a specialist contractor)",
      "Major capital replacement, which is quoted as a project",
    ],
    ms: [
      "Loji chiller, menara penyejuk dan sistem AHU pusat (kami akan merujuk anda kepada kontraktor pakar)",
      "Penggantian modal utama, yang disebut harga sebagai projek",
    ],
    zh: [
      "冷水机组、冷却塔与中央空调箱系统（我们会转介专业承包商）",
      "重大资本性更换，按项目报价",
    ],
  },
  bestFor: {
    en: "Offices, retail shops, clinics, salons, restaurants and F&B outlets, showrooms and managed buildings.",
    ms: "Pejabat, kedai runcit, klinik, salon, restoran dan kedai F&B, bilik pameran dan bangunan terurus.",
    zh: "办公室、零售店、诊所、美发院、餐厅与餐饮门店、展厅及物业管理楼宇。",
  },
  recommendedInterval: {
    en: "Monthly to quarterly, depending on occupancy and grease load.",
    ms: "Bulanan hingga suku tahunan, bergantung pada penghunian dan beban gris.",
    zh: "每月至每季一次，视人流与油污负荷而定。",
  },
  faqs: {
    en: [
      {
        question: "Can you work outside our opening hours?",
        answer:
          "Yes. Most commercial clients prefer early morning or after closing. We confirm the window in advance and keep the same crew for continuity where possible.",
      },
      {
        question: "Do you provide invoices and reports for accounting?",
        answer:
          "Yes — itemised invoices and written service reports per visit, suitable for accounting, landlord records or franchise audits.",
      },
      {
        question: "Do you handle restaurants with heavy grease?",
        answer:
          "Yes, with a more frequent schedule. Kitchen and dining-area units in F&B premises foul far faster than office units, and we will quote the frequency that actually keeps them working.",
      },
      {
        question: "What about multiple branches?",
        answer:
          "We can schedule multiple sites on a rolling cycle and consolidate reporting. Send us the list of locations and we will propose a plan.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda bekerja di luar waktu operasi kami?",
        answer:
          "Boleh. Kebanyakan pelanggan komersial memilih awal pagi atau selepas tutup. Kami mengesahkan tetingkap masa lebih awal dan mengekalkan kru yang sama untuk kesinambungan jika boleh.",
      },
      {
        question: "Adakah anda menyediakan invois dan laporan untuk perakaunan?",
        answer:
          "Ya — invois diperincikan dan laporan servis bertulis setiap lawatan, sesuai untuk perakaunan, rekod tuan tanah atau audit francais.",
      },
      {
        question: "Adakah anda mengendalikan restoran dengan gris tebal?",
        answer:
          "Ya, dengan jadual lebih kerap. Unit dapur dan ruang makan di premis F&B menjadi kotor jauh lebih cepat daripada unit pejabat, dan kami akan sebut harga kekerapan yang benar-benar mengekalkannya berfungsi.",
      },
      {
        question: "Bagaimana dengan cawangan berbilang?",
        answer:
          "Kami boleh menjadualkan beberapa tapak secara kitaran bergilir dan menggabungkan pelaporan. Hantar senarai lokasi dan kami akan cadangkan pelan.",
      },
    ],
    zh: [
      {
        question: "可以在营业时间以外施工吗？",
        answer:
          "可以。多数商业客户选择清晨或打烊后。我们会提前确认时段，并尽量安排同一组技师以保持连续性。",
      },
      {
        question: "提供会计用的发票与报告吗？",
        answer:
          "提供 —— 逐项发票与每次上门的书面服务报告，适用于会计、房东记录或连锁稽核。",
      },
      {
        question: "餐厅油污重，你们处理吗？",
        answer:
          "处理，但周期要更密。餐饮场所的厨房与用餐区机器积污速度远快于办公室，我们会报价一个真正能让它持续运作的频率。",
      },
      {
        question: "多个分店怎么办？",
        answer:
          "我们可以用滚动周期安排多个场地，并汇总报告。把地点清单发给我们，我们会提出方案。",
      },
    ],
  },
};
