import type { ServiceContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Installation · Servicing · Chemical wash
   ──────────────────────────────────────────────────────────────────────────── */

export const installation: ServiceContent = {
  route: "installation",
  slug: "installation",
  name: { en: "Air-cond Installation", ms: "Pemasangan Aircond", zh: "空调安装" },
  shortName: { en: "Installation", ms: "Pemasangan", zh: "安装" },
  headline: {
    en: "New air-cond installation, done properly the first time",
    ms: "Pemasangan aircond baharu, dibuat betul kali pertama",
    zh: "全新空调安装，一次到位",
  },
  summary: {
    en: "Supply-free installation by experienced technicians — correct sizing, proper vacuum, neat piping and a full commissioning test before we leave.",
    ms: "Pemasangan tanpa bekalan unit oleh juruteknik berpengalaman — saiz betul, vakum sempurna, paip kemas dan ujian pentauliahan penuh sebelum kami beredar.",
    zh: "由经验丰富的技师安装 —— 尺寸准确、抽真空到位、管线整齐，离开前完成全面调试。",
  },
  description: {
    en: [
      "A split-unit installation is only as good as its worst joint. We start with a site survey to confirm the indoor position, the outdoor clearance, the pipe route and whether your existing power point is adequate for the unit you have chosen.",
      "On installation day we mount the bracket level, drill with a dust catch, flare and torque every connection, pressure-test the line set, then vacuum the system down before releasing the refrigerant. Skipping the vacuum is the single most common cause of premature compressor failure in Malaysian installations — we do not skip it.",
      "We finish with a commissioning run: supply and return air temperatures, drain flow, remote and mode checks, and a short walkthrough so you know how to run and clean the unit.",
    ],
    ms: [
      "Pemasangan unit split hanya sebaik sambungan yang paling lemah. Kami mulakan dengan tinjauan tapak untuk mengesahkan kedudukan unit dalaman, ruang unit luaran, laluan paip dan sama ada punca kuasa sedia ada mencukupi untuk unit yang anda pilih.",
      "Pada hari pemasangan, kami pasang braket dengan aras, gerudi dengan penangkap habuk, flare dan ketatkan setiap sambungan mengikut tork, uji tekanan paip, kemudian vakum sistem sebelum melepaskan refrigeran. Melangkau proses vakum ialah punca paling biasa kegagalan kompressor awal di Malaysia — kami tidak melangkaunya.",
      "Kami akhiri dengan ujian pentauliahan: suhu udara masuk dan keluar, aliran saliran, semakan alat kawalan dan mod, serta penerangan ringkas supaya anda tahu cara menggunakan dan membersihkan unit.",
    ],
    zh: [
      "分体式空调的安装质量取决于最弱的一个接口。我们先做现场勘察，确认室内机位置、室外机间距、管线路由，以及现有电源是否足以支撑您选择的机型。",
      "安装当天，我们水平固定挂板、带集尘罩钻孔、按扭矩扩口并锁紧每个接口、对管路做压力测试，然后在释放冷媒前对系统抽真空。未抽真空是马来西亚空调压缩机提早故障最常见的原因 —— 我们绝不省略这一步。",
      "最后进行调试：测量送风与回风温度、检查排水流量、遥控器与运行模式，并做简短讲解，让您懂得如何操作与清洁空调。",
    ],
  },
  includes: {
    en: [
      "Site survey and unit sizing check before the day",
      "Wall bracket, 7 ft copper pipe, drain pipe and interconnection wiring",
      "Flaring, torque tightening and nitrogen pressure test",
      "Vacuum to below 500 microns before releasing refrigerant",
      "Commissioning test with temperature readings",
      "Clean-up and a short handover walkthrough",
    ],
    ms: [
      "Tinjauan tapak dan semakan saiz unit sebelum hari pemasangan",
      "Braket dinding, paip tembaga 7 kaki, paip saliran dan pendawaian antara unit",
      "Flaring, pengetatan tork dan ujian tekanan nitrogen",
      "Vakum sehingga bawah 500 mikron sebelum melepaskan refrigeran",
      "Ujian pentauliahan dengan bacaan suhu",
      "Pembersihan dan penerangan ringkas semasa serah tugas",
    ],
    zh: [
      "安装前现场勘察与机型尺寸核对",
      "壁挂架、7英尺铜管、排水管与内外机连接线",
      "扩口、扭矩锁紧与氮气保压测试",
      "释放冷媒前抽真空至 500 微米以下",
      "含温度读数的调试测试",
      "清理现场并做简短交付讲解",
    ],
  },
  excludes: {
    en: [
      "The air-cond unit itself — we install units you have bought, or can advise on sizing before you buy",
      "Copper pipe beyond the first 7 ft, wall hacking, cable tray and any extra brackets",
      "New electrical plug points or DB work — quoted separately if required",
    ],
    ms: [
      "Unit aircond itu sendiri — kami memasang unit yang anda beli, atau boleh menasihati saiz sebelum anda membeli",
      "Paip tembaga melebihi 7 kaki pertama, pemecahan dinding, dulang kabel dan braket tambahan",
      "Titik plug elektrik baharu atau kerja papan agihan — disebut harga berasingan jika perlu",
    ],
    zh: [
      "空调机身 —— 我们安装您已购买的机型，也可在购买前提供尺寸建议",
      "超出首 7 英尺的铜管、打墙、线槽及额外挂架",
      "新增电源插座或配电箱工程 —— 如需另计",
    ],
  },
  bestFor: {
    en: "New units, replacements, additional units for a renovated room, and relocations.",
    ms: "Unit baharu, penggantian, unit tambahan untuk bilik yang diubah suai, dan pemindahan.",
    zh: "新机、替换旧机、装修后加装机，以及移机。",
  },
  recommendedInterval: {
    en: "One-off, then servicing every 3–4 months.",
    ms: "Sekali sahaja, kemudian servis setiap 3–4 bulan.",
    zh: "一次性，之后每 3–4 个月保养一次。",
  },
  popular: true,
  faqs: {
    en: [
      {
        question: "Do you supply the air-cond unit as well?",
        answer:
          "Our installation service is labour and materials only. You buy the unit (or we can advise on the right capacity and brand for your room), and we handle the installation to manufacturer specification. This keeps the unit warranty in your name.",
      },
      {
        question: "How long does an installation take?",
        answer:
          "A straightforward wall-mounted replacement in a condo typically takes 2–3 hours. A new unit with a long pipe run, wall hacking or a cassette can take most of a day. We confirm the expected duration when we quote.",
      },
      {
        question: "Can you install into an existing pipe run?",
        answer:
          "Yes, if the existing pipe is the correct size and passes a pressure test. If it has been used with a different refrigerant or shows corrosion, we will recommend replacing the line set — reusing a failing pipe is how leaks start.",
      },
      {
        question: "Is the installation warranty covered?",
        answer:
          "Our workmanship is covered by a written warranty, confirmed on your quotation. Manufacturer warranty on the unit itself stays with you as the buyer.",
      },
    ],
    ms: [
      {
        question: "Adakah anda membekalkan unit aircond juga?",
        answer:
          "Perkhidmatan pemasangan kami merangkumi tenaga kerja dan bahan sahaja. Anda membeli unit (atau kami boleh menasihati kapasiti dan jenama yang sesuai untuk bilik anda), dan kami memasang mengikut spesifikasi pengeluar. Ini memastikan waranti unit kekal atas nama anda.",
      },
      {
        question: "Berapa lama sesuatu pemasangan mengambil masa?",
        answer:
          "Penggantian unit dinding di kondominium biasanya 2–3 jam. Unit baharu dengan laluan paip panjang, pemecahan dinding atau unit cassette boleh mengambil masa hampir sehari. Kami mengesahkan tempoh di dalam sebut harga.",
      },
      {
        question: "Bolehkah anda memasang pada laluan paip sedia ada?",
        answer:
          "Boleh, jika paip sedia ada bersaiz betul dan lulus ujian tekanan. Jika paip pernah digunakan dengan refrigeran berbeza atau menunjukkan kakisan, kami akan mencadangkan penggantian — menggunakan paip yang rosak adalah punca kebocoran.",
      },
      {
        question: "Adakah waranti pemasangan disediakan?",
        answer:
          "Kerja kami dilindungi waranti bertulis yang disahkan dalam sebut harga anda. Waranti pengeluar bagi unit itu sendiri kekal dengan anda sebagai pembeli.",
      },
    ],
    zh: [
      {
        question: "你们也提供空调机身吗？",
        answer:
          "我们的安装服务只包含人工与材料。机身由您购买（我们也可为您建议合适的匹数与品牌），我们按厂商规格安装。这样机身保修仍归您所有。",
      },
      {
        question: "安装需要多久？",
        answer:
          "公寓内一般壁挂机替换约需 2–3 小时。若是新机、管线较长、需要打墙或安装天花机，可能需要大半天。我们会在报价时确认所需时间。",
      },
      {
        question: "可以沿用现有的管线吗？",
        answer:
          "可以，前提是现有管径正确并通过压力测试。若管线曾搭配不同冷媒使用或出现锈蚀，我们会建议更换整套管线 —— 沿用老化管线正是漏气的起点。",
      },
      {
        question: "安装有保修吗？",
        answer:
          "我们的施工由书面保修覆盖，细节会列在报价单上。机身本身的厂商保修仍归您所有。",
      },
    ],
  },
};

export const servicing: ServiceContent = {
  route: "servicing",
  slug: "servicing",
  name: { en: "Routine Air-cond Servicing", ms: "Servis Aircond Berkala", zh: "定期空调保养" },
  shortName: { en: "Servicing", ms: "Servis biasa", zh: "常规保养" },
  headline: {
    en: "Routine servicing that keeps cooling strong and bills low",
    ms: "Servis berkala yang mengekalkan kesejukan dan menjimatkan bil",
    zh: "定期保养，让冷气够冷、电费更低",
  },
  summary: {
    en: "A thorough general service — filters, blower, coil face, drain and gas check — the maintenance that prevents most breakdowns.",
    ms: "Servis am yang menyeluruh — penapis, blower, permukaan gegelung, saliran dan semakan gas — penyelenggaraan yang mencegah kebanyakan kerosakan.",
    zh: "全面常规保养 —— 滤网、风轮、盘管表面、排水与冷媒检查，是预防大多数故障的关键。",
  },
  description: {
    en: [
      "General servicing is the routine maintenance that keeps a healthy unit healthy. We remove and wash the filters, clean the blower wheel and coil face, clear the condensate tray and drain, and check gas pressures and temperature differential.",
      "Done every 3–4 months in the Klang Valley's humidity, servicing keeps airflow high, stops mould from taking hold in the drain pan, and catches small issues — a slow drain, a slightly low charge, a worn capacitor — before they become a repair bill.",
      "It is not the same as a chemical wash. If your unit has never been deep-cleaned, or smells musty, servicing alone will not fix it — we will tell you honestly which one you need.",
    ],
    ms: [
      "Servis am ialah penyelenggaraan rutin yang mengekalkan unit yang sihat. Kami tanggalkan dan basuh penapis, bersihkan roda blower dan permukaan gegelung, lancarkan dulang kondensat dan saliran, serta semak tekanan gas dan perbezaan suhu.",
      "Dilakukan setiap 3–4 bulan dalam kelembapan Lembah Klang, servis mengekalkan aliran udara, menghalang kulat daripada bertapak di dulang saliran, dan mengesan masalah kecil — saliran perlahan, cas gas rendah sedikit, kapasitor haus — sebelum ia menjadi bil pembaikan.",
      "Ia berbeza daripada cuci kimia. Jika unit anda belum pernah dicuci mendalam atau berbau hapak, servis biasa sahaja tidak akan menyelesaikannya — kami akan beritahu dengan jujur mana yang anda perlukan.",
    ],
    zh: [
      "常规保养是维持空调健康的日常维护。我们会拆洗滤网、清洁风轮与盘管表面、疏通冷凝水盘与排水管，并检查冷媒压力与进出风温差。",
      "在巴生谷的湿度下每 3–4 个月做一次，可保持风量、避免霉菌在接水盘滋生，并在问题变大之前发现小毛病 —— 排水变慢、冷媒略低、电容老化。",
      "它与化学清洗不同。如果您的空调从未深度清洗，或已有霉味，单靠常规保养无法解决 —— 我们会诚实告诉您该选哪一项。",
    ],
  },
  includes: {
    en: [
      "Filter removal, wash and refit",
      "Blower wheel and coil face cleaning",
      "Condensate tray and drain flush",
      "Gas pressure and temperature-differential check",
      "Outdoor unit coil rinse where safely accessible",
      "Written note of anything that needs attention",
    ],
    ms: [
      "Tanggal, basuh dan pasang semula penapis",
      "Pembersihan roda blower dan permukaan gegelung",
      "Pelupusan dan pembilasan dulang kondensat serta saliran",
      "Semakan tekanan gas dan perbezaan suhu",
      "Bilas gegelung unit luaran jika boleh diakses dengan selamat",
      "Nota bertulis mengenai apa-apa yang perlu diberi perhatian",
    ],
    zh: [
      "拆洗并装回滤网",
      "清洁风轮与盘管表面",
      "冲洗冷凝水盘与排水管",
      "检查冷媒压力与进出风温差",
      "在安全可达的情况下冲洗室外机盘管",
      "书面记录需要注意的事项",
    ],
  },
  excludes: {
    en: [
      "Deep coil cleaning — that is a chemical wash, quoted separately",
      "Gas top-up, which is only added after a leak check",
      "Replacement parts such as capacitors or fan motors",
    ],
    ms: [
      "Pembersihan gegelung mendalam — itu cuci kimia, disebut harga berasingan",
      "Tambah gas, yang hanya ditambah selepas semakan kebocoran",
      "Alat ganti seperti kapasitor atau motor kipas",
    ],
    zh: [
      "深度盘管清洗 —— 属化学清洗，另行报价",
      "添加冷媒 —— 仅在检漏后添加",
      "电容、风扇电机等零件更换",
    ],
  },
  bestFor: {
    en: "Units serviced within the last year that still cool well but need routine upkeep.",
    ms: "Unit yang diservis dalam setahun lepas, masih sejuk dengan baik tetapi perlu penyelenggaraan rutin.",
    zh: "过去一年内保养过、制冷仍正常但需要例行维护的空调。",
  },
  recommendedInterval: {
    en: "Every 3–4 months for homes; every 1–2 months for offices and shops.",
    ms: "Setiap 3–4 bulan untuk rumah; setiap 1–2 bulan untuk pejabat dan kedai.",
    zh: "住家每 3–4 个月；办公室与店铺每 1–2 个月。",
  },
  popular: true,
  faqs: {
    en: [
      {
        question: "How often should I service my air-cond in Malaysia?",
        answer:
          "For a home in the Klang Valley, every 3–4 months is realistic. Units in kitchens, near roads or in shops carrying grease need it more often. Waiting a year or more is what turns a service into a chemical wash.",
      },
      {
        question: "Do I need a chemical wash instead?",
        answer:
          "If the unit smells musty, airflow is visibly weak after cleaning the filter, or it has gone more than 12–18 months without a deep clean, a chemical wash is the right call. We will tell you on site rather than sell you the more expensive option by default.",
      },
      {
        question: "How long does a service take?",
        answer:
          "Around 45–75 minutes per wall-mounted unit, depending on access and condition. Multiple units on the same visit are quicker per unit.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap saya perlu servis aircond di Malaysia?",
        answer:
          "Untuk rumah di Lembah Klang, setiap 3–4 bulan adalah realistik. Unit di dapur, berhampiran jalan raya atau di kedai yang berminyak perlu lebih kerap. Menunggu setahun atau lebih adalah yang menukar servis kepada cuci kimia.",
      },
      {
        question: "Adakah saya perlukan cuci kimia?",
        answer:
          "Jika unit berbau hapak, aliran angin lemah walaupun selepas penapis dibersihkan, atau lebih 12–18 bulan tanpa cucian mendalam, cuci kimia ialah pilihan tepat. Kami akan beritahu di lokasi dan tidak menjual pilihan lebih mahal secara lalai.",
      },
      {
        question: "Berapa lama sesuatu servis mengambil masa?",
        answer:
          "Sekitar 45–75 minit seunit untuk unit dinding, bergantung pada akses dan keadaan. Beberapa unit dalam lawatan sama lebih cepat bagi setiap unit.",
      },
    ],
    zh: [
      {
        question: "在马来西亚，空调多久保养一次？",
        answer:
          "巴生谷的住家，每 3–4 个月一次较为实际。厨房、临街或油污较重的店铺需要更频繁。拖到一年以上，往往就把「保养」变成了「化学清洗」。",
      },
      {
        question: "我需要的是化学清洗吗？",
        answer:
          "若空调有霉味、清洗滤网后风量仍明显偏弱，或已超过 12–18 个月未深度清洗，化学清洗才是正确选择。我们会在现场告知，而不会默认推销较贵的项目。",
      },
      {
        question: "保养需要多久？",
        answer:
          "每台壁挂机约 45–75 分钟，视位置与状况而定。同一次上门做多台，平均每台更快。",
      },
    ],
  },
};

export const chemicalWash: ServiceContent = {
  route: "chemicalWash",
  slug: "chemical-wash",
  name: { en: "Chemical Wash", ms: "Cuci Kimia", zh: "化学清洗" },
  shortName: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" },
  headline: {
    en: "Chemical wash that strips the mould and restores cold air",
    ms: "Cuci kimia yang menghilangkan kulat dan memulihkan udara sejuk",
    zh: "化学清洗，去除霉菌、恢复冷度",
  },
  summary: {
    en: "A full dismantle-and-wash of the indoor unit — coil, blower and drain tray — using a coil-safe cleaner that removes what routine servicing cannot reach.",
    ms: "Buka dan basuh penuh unit dalaman — gegelung, blower dan dulang saliran — menggunakan pencuci selamat gegelung yang menghilangkan kotoran yang tidak dicapai servis biasa.",
    zh: "整台室内机拆洗 —— 盘管、风轮与接水盘 —— 使用不伤盘管的清洁剂，去除常规保养触及不到的污垢。",
  },
  description: {
    en: [
      "Chemical wash is the deep clean. We protect your wall and floor, dismantle the indoor unit, and apply an approved coil cleaner to the evaporator, blower wheel and drain tray before rinsing thoroughly at controlled pressure.",
      "In Kuala Lumpur's humidity and dust, a coil that has not been deep-cleaned for 18 months typically carries a mould and biofilm layer that halts airflow. Removing it restores cooling, cuts electricity use and eliminates the musty smell that customers describe as 'smelly air-cond'.",
      "Every wash ends with a drain flush, a gas-pressure check and an airflow test, so we can show you the improvement before we pack up.",
    ],
    ms: [
      "Cuci kimia ialah cucian mendalam. Kami lindungi dinding dan lantai anda, buka unit dalaman, dan sapukan pencuci gegelung yang diluluskan pada penyejat, roda blower dan dulang saliran sebelum dibilas sepenuhnya pada tekanan terkawal.",
      "Dalam kelembapan dan habuk Kuala Lumpur, gegelung yang tidak dicuci mendalam selama 18 bulan biasanya membawa lapisan kulat dan biofilem yang menghalang aliran udara. Menanggalkannya memulihkan kesejukan, mengurangkan penggunaan elektrik dan menghapuskan bau hapak yang pelanggan gambarkan sebagai 'aircond berbau'.",
      "Setiap cucian berakhir dengan pembilasan saliran, semakan tekanan gas dan ujian aliran udara, supaya kami boleh tunjukkan peningkatan sebelum kami berkemas.",
    ],
    zh: [
      "化学清洗属于深度清洁。我们先做好墙面与地面的防护，拆下室内机，在蒸发器、风轮与接水盘上使用经认可的盘管清洁剂，再以受控水压彻底冲净。",
      "在吉隆坡的湿度与粉尘环境下，超过 18 个月未深度清洗的盘管通常会积一层霉菌与生物膜，直接堵住风量。清除它就能恢复冷度、降低用电，并消除客户所说的「空调有霉味」。",
      "每次清洗最后都会冲洗排水、检查冷媒压力并测试风量，让您在收工前就看到改善。",
    ],
  },
  includes: {
    en: [
      "Wall, floor and furniture protection",
      "Full dismantle of the indoor unit",
      "Coil-safe chemical application to evaporator and blower",
      "Drain pan and drain pipe flush plus mould treatment",
      "Gas pressure check and airflow test",
      "Outdoor condenser rinse where safely accessible",
    ],
    ms: [
      "Perlindungan dinding, lantai dan perabot",
      "Buka penuh unit dalaman",
      "Penggunaan bahan kimia selamat gegelung pada penyejat dan blower",
      "Pembilasan dulang saliran dan paip saliran serta rawatan kulat",
      "Semakan tekanan gas dan ujian aliran udara",
      "Bilas kondenser luaran jika boleh diakses dengan selamat",
    ],
    zh: [
      "墙面、地面与家具防护",
      "整台室内机拆解",
      "对蒸发器与风轮使用不伤盘管的清洁剂",
      "冲洗接水盘与排水管并做防霉处理",
      "检查冷媒压力与风量测试",
      "在安全可达的情况下冲洗室外冷凝器",
    ],
  },
  excludes: {
    en: [
      "Gas top-up — added only if the pressure check shows a shortfall, and only after a leak test",
      "Full refrigerant evacuation and re-charge (that is a chemical overhaul or a major repair)",
      "Parts replacement",
    ],
    ms: [
      "Tambah gas — hanya ditambah jika semakan tekanan menunjukkan kekurangan, dan hanya selepas ujian kebocoran",
      "Penyingkiran dan pengisian semula refrigeran penuh (itu overhaul kimia atau pembaikan utama)",
      "Penggantian alat ganti",
    ],
    zh: [
      "添加冷媒 —— 仅在压力检查显示不足、并完成检漏后添加",
      "整机排空并重新充注冷媒（属化学大修或大修工程）",
      "零件更换",
    ],
  },
  bestFor: {
    en: "Units 12–24 months since the last deep clean, musty smells, or visibly weak airflow.",
    ms: "Unit 12–24 bulan sejak cucian mendalam terakhir, bau hapak, atau aliran angin yang jelas lemah.",
    zh: "距上次深度清洗 12–24 个月、有霉味或风量明显变弱的空调。",
  },
  recommendedInterval: {
    en: "Every 12–18 months alongside routine servicing.",
    ms: "Setiap 12–18 bulan bersama servis berkala.",
    zh: "每 12–18 个月，配合常规保养进行。",
  },
  popular: true,
  faqs: {
    en: [
      {
        question: "What is the difference between a chemical wash and a chemical overhaul?",
        answer:
          "A wash cleans the indoor unit in place, with the coil and blower washed on the wall. An overhaul removes the indoor unit completely, cleans every component on the ground including the back of the coil, and re-installs it. Overhaul is for units that are heavily fouled or have never been deep-cleaned.",
      },
      {
        question: "Will the chemical damage my coil?",
        answer:
          "Not when applied correctly. We use a coil-safe cleaner at the correct dilution, rinse at controlled pressure, and never use acid on aluminium fins. Aggressive acid washing is what shortens coil life.",
      },
      {
        question: "How long does a chemical wash take?",
        answer:
          "Roughly 1.5–2 hours per wall-mounted unit, including protection, wash, rinse and testing.",
      },
      {
        question: "Do you add gas with every wash?",
        answer:
          "No. Gas is only added if the pressure check shows it is needed, and only after we have checked for a leak. Topping up a leaking system just pushes the problem forward.",
      },
    ],
    ms: [
      {
        question: "Apakah perbezaan antara cuci kimia dan overhaul kimia?",
        answer:
          "Cuci kimia membersihkan unit dalaman di tempatnya, dengan gegelung dan blower dibasuh di dinding. Overhaul menanggalkan unit dalaman sepenuhnya, membersihkan setiap komponen di lantai termasuk bahagian belakang gegelung, kemudian memasangnya semula. Overhaul untuk unit yang sangat kotor atau belum pernah dicuci mendalam.",
      },
      {
        question: "Adakah bahan kimia akan merosakkan gegelung saya?",
        answer:
          "Tidak jika digunakan dengan betul. Kami menggunakan pencuci selamat gegelung pada pencairan yang betul, membilas pada tekanan terkawal, dan tidak pernah menggunakan asid pada sirip aluminium. Cucian asid yang agresif itulah yang memendekkan hayat gegelung.",
      },
      {
        question: "Berapa lama cuci kimia mengambil masa?",
        answer:
          "Kira-kira 1.5–2 jam seunit untuk unit dinding, termasuk perlindungan, cucian, pembilasan dan ujian.",
      },
      {
        question: "Adakah anda menambah gas dengan setiap cucian?",
        answer:
          "Tidak. Gas hanya ditambah jika semakan tekanan menunjukkan ia diperlukan, dan hanya selepas kami menyemak kebocoran. Menambah gas pada sistem yang bocor hanya menangguhkan masalah.",
      },
    ],
    zh: [
      {
        question: "化学清洗和化学大修有什么差别？",
        answer:
          "化学清洗是原地清洗室内机，盘管与风轮在墙上清洗。化学大修则把室内机完全拆下，在地面清洗每个部件（包括盘管背面），再重新安装。大修适用于污垢严重或从未深度清洗过的空调。",
      },
      {
        question: "化学剂会损坏盘管吗？",
        answer:
          "正确使用不会。我们使用不伤盘管的清洁剂、按正确比例稀释、以受控水压冲洗，绝不对铝翅片使用强酸。真正缩短盘管寿命的是粗暴的酸洗。",
      },
      {
        question: "化学清洗需要多久？",
        answer:
          "每台壁挂机约 1.5–2 小时，包含防护、清洗、冲洗与测试。",
      },
      {
        question: "每次清洗都会加冷媒吗？",
        answer:
          "不会。只有在压力检查显示需要、并且完成检漏后，才会添加冷媒。对漏气的系统反复加气，只是把问题往后推。",
      },
    ],
  },
};
