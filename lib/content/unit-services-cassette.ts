import type { Locale } from "@/lib/i18n/config";
import type { UnitServiceCopy, UnitServiceKey } from "./unit-services";

/**
 * Ceiling cassette service pages. Cassette-specific throughout: the drop panel,
 * the ceiling void, the blower inside the casing, the drain pan and its
 * condensate pump, ceiling tiles and hanger rods. Nothing here is copied from
 * the wall-mounted pages.
 */

export const cassetteServiceCopy: Record<UnitServiceKey, Record<Locale, UnitServiceCopy>> = {
  basic: {
    en: {
      navLabel: "Basic servicing",
      title: "Ceiling Cassette Basic Servicing from RM 160",
      description:
        "Ceiling cassette basic servicing from RM 160: panel off, filters and blower cleaned, drain pan and condensate pump tested, ceiling tiles refitted, 60–90 minutes per unit.",
      eyebrow: "Ceiling cassette · basic servicing",
      h1: "Ceiling cassette basic servicing, from RM 160",
      lead:
        "A cassette service is defined by what has to be opened to reach the machine: the drop panel comes off, the filters come out, and the drain pan, its pump and its float switch are tested — not assumed — before the panel goes back on.",
      intro: [
        "Offices and shops run cassettes for eight to twelve hours a day, and the filter packs up faster than a bedroom wall unit because the panel pulls air from the whole room. The routine visit keeps the airflow where it should be, proves the drain still works, and catches the two failures that cost real money in a ceiling installation: a slow drain and a pump on its way out.",
        "The visit takes 60–90 minutes per cassette. It is deliberately not a dismantling job — the machine stays in the ceiling — but it is more involved than servicing a wall unit, because the access, the pump test and the panel refit all take time that a wall unit does not.",
      ],
      priceTitle: "Cassette basic servicing by capacity",
      priceNote:
        "Per unit, one visit, Ringgit Malaysia. Approved rows only, from the same rate card as every other page.",
      scopeTitle: "What the technician does",
      scopeIntro:
        "The panel is handled carefully and put back square: a cassette that is refitted badly rattles for years.",
      scope: [
        {
          title: "Panel off, filters washed",
          body:
            "The drop panel is removed and set down on covers, the filters are washed and dried, and the louvre and swing motor are checked. On a cassette a clogged filter starves the whole room, not one corner of it.",
        },
        {
          title: "Blower and coil checked",
          body:
            "The blower wheel and evaporator face are inspected through the opening. If the blower is matted or the coil has a grey film, we say so and price the chemical wash — a service cannot clean what is bonded to the fins.",
        },
        {
          title: "Drain pan and pump tested",
          body:
            "The pan is checked and cleared, then the pump is tested by lifting water and watching it discharge, and the float switch is checked so a full pan trips the unit instead of flooding a ceiling tile.",
        },
        {
          title: "Drain line proven",
          body:
            "The drain run is blown through and tested with water. Where the cassette drains into a shared stack we check the reachable section and state plainly when the blockage is not ours to clear.",
        },
        {
          title: "Refit, run and record",
          body:
            "The panel goes back square and clipped, the unit runs a full cycle, airflow is compared with the start reading and the temperature split is measured and written down.",
        },
      ],
      excludedTitle: "Not included in a cassette service",
      excluded: [
        "Chemical cleaning of the coil and blower — that is the chemical wash.",
        "Condensate pump replacement — tested every visit, quoted only if it has failed.",
        "Refrigerant and parts — leak-checked and quoted before anything is ordered.",
        "Ceiling works: cutting, patching, re-hanging tiles or painting.",
      ],
      stepsTitle: "How a cassette service runs",
      steps: [
        { title: "Confirm and protect", body: "Capacity, count and ceiling type confirmed; floor sheets down before the panel comes off." },
        { title: "Open and clean", body: "Panel off, filters washed, blower and coil inspected, pan cleared." },
        { title: "Test the drainage", body: "Pump lifted and watched, float switch checked, drain line blown through and tested with water." },
        { title: "Refit and record", body: "Panel back square, full cycle run, airflow and temperature split recorded and left with you." },
      ],
      guidanceTitle: "When a cassette needs a service rather than a wash",
      guidance: [
        "If the room still cools and the drain is behaving, a service is the right visit. Every four to six months for an office running normal hours; more often in a restaurant, a clinic or any space with grease or constant occupancy.",
        "If the airflow is weak even after the filters are washed, if there is a musty smell in the first minutes of running, or if the pan has standing water, the machine needs the chemical wash — and possibly the pump looked at — rather than another service.",
      ],
      faqTitle: "Cassette servicing questions",
      faqs: [
        {
          question: "How much is ceiling cassette servicing?",
          answer:
            "RM 160 for 1.0–1.5 HP, RM 200 for 2.0–2.5 HP, RM 230 for 3.0–3.5 HP, RM 290 for 4.0–4.5 HP and RM 340 for 5.0–6.0 HP, per unit for one visit. Five to nine units take 5% off and ten to nineteen take 10%; from 20 units the ladder continues at 15%, then 20% at 50–99 and 25% from 100 — so a 1.0–1.5 HP cassette is RM 136 at 20–49 units, RM 128 at 50–99 and RM 120 from 100, with a written quotation confirming the job.",
        },
        {
          question: "How long does a cassette service take?",
          answer:
            "60–90 minutes per unit. The panel, the pump test and the refit are the parts that make it longer than a wall-unit service of the same capacity.",
        },
        {
          question: "Do you need to open the ceiling?",
          answer:
            "No. A service is done through the panel opening. Opening the ceiling void is only needed for installation, overhaul or a pump replacement, and that is quoted separately.",
        },
        {
          question: "What if the pump has failed?",
          answer:
            "We will show you the test result and quote a replacement. It is not included in the service price, because a working pump needs no part — but it is tested at every visit so you are not told about it after a ceiling has been stained.",
        },
        {
          question: "Can you service cassettes during office hours?",
          answer:
            "Yes. We work bay by bay so the floor keeps its cooling, and where noise is a problem we schedule before opening or after closing.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Ceiling cassette hub", key: "cassetteServicing" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Cassette overhaul", key: "cassetteOverhaul" },
        { label: "Cassette installation", key: "cassetteInstall" },
        { label: "General servicing page", key: "servicing" },
        { label: "Price list", key: "pricing" },
      ],
      bookCta: "Book cassette servicing",
      quoteCta: "Request a quotation",
      backToHub: "All cassette services",
    },
    ms: {
      navLabel: "Servis asas",
      title: "Servis Asas Cassette Siling dari RM 160",
      description:
        "Servis asas cassette siling dari RM 160: panel dibuka, penapis dan blower dicuci, dulang dan pam kondensat diuji, panel siling dipasang semula, 60–90 minit seunit.",
      eyebrow: "Cassette siling · servis asas",
      h1: "Servis asas cassette siling, dari RM 160",
      lead:
        "Servis cassette ditentukan oleh apa yang perlu dibuka untuk sampai ke mesin: panel turun ditanggalkan, penapis dikeluarkan, dan dulang takungan, pam serta suis apungannya diuji — bukan diandaikan — sebelum panel dipasang semula.",
      intro: [
        "Pejabat dan kedai menggunakan cassette lapan hingga dua belas jam sehari, dan penapisnya cepat kotor kerana panel menyedut udara seluruh bilik. Lawatan rutin memastikan aliran udara kekal, membuktikan saliran masih berfungsi, dan mengesan dua kegagalan yang mahal dalam pemasangan siling: saliran perlahan dan pam yang hampir rosak.",
        "Lawatan mengambil 60–90 minit seunit. Ia bukan kerja menanggalkan mesin — unit kekal di siling — tetapi lebih rumit daripada servis unit dinding kerana akses, ujian pam dan pemasangan panel semula mengambil masa.",
      ],
      priceTitle: "Harga servis asas cassette mengikut kapasiti",
      priceNote:
        "Seunit, satu lawatan, Ringgit Malaysia. Baris diluluskan sahaja, daripada senarai kadar yang sama di seluruh laman.",
      scopeTitle: "Apa yang juruteknik lakukan",
      scopeIntro:
        "Panel dikendalikan dengan hati-hati dan dipasang semula lurus: cassette yang dipasang semula dengan tidak betul bergegar bertahun-tahun.",
      scope: [
        { title: "Panel dibuka, penapis dicuci", body: "Panel turun ditanggalkan dan diletakkan di atas penutup, penapis dicuci dan dikeringkan, louvre dan motor swing diperiksa. Penapis tersumbat melemahkan seluruh bilik." },
        { title: "Blower dan gegelung diperiksa", body: "Roda blower dan permukaan penyejat diperiksa melalui bukaan. Jika blower padat atau gegelung berlapis kelabu, kami beritahu dan sebut harga cuci kimia." },
        { title: "Dulang dan pam diuji", body: "Dulang diperiksa dan dibersihkan, pam diuji dengan menaikkan air dan memerhati lepasan, dan suis apungan diperiksa supaya dulang penuh mematikan unit." },
        { title: "Saluran dibuktikan", body: "Saluran dihembus dan diuji dengan air. Jika ia mengalir ke paip kongsi, bahagian yang dapat dicapai diperiksa dan kami nyatakan jika tersumbat di luar jangkauan." },
        { title: "Pasang semula, jalankan, rekod", body: "Panel dipasang semula lurus dan dikunci, unit dijalankan satu kitaran penuh, aliran udara dibandingkan dengan bacaan awal dan perbezaan suhu direkodkan." },
      ],
      excludedTitle: "Tidak termasuk dalam servis cassette",
      excluded: [
        "Cucian kimia gegelung dan blower — itu cuci kimia.",
        "Penggantian pam kondensat — diuji setiap lawatan, disebut harga hanya jika rosak.",
        "Gas dan alat ganti — diperiksa dan disebut harga sebelum dipesan.",
        "Kerja siling: memotong, menampal, menggantung panel atau mengecat.",
      ],
      stepsTitle: "Cara servis cassette berjalan",
      steps: [
        { title: "Sahkan dan lindungi", body: "Kapasiti, bilangan dan jenis siling disahkan; lembaran lantai dipasang sebelum panel dibuka." },
        { title: "Buka dan cuci", body: "Panel dibuka, penapis dicuci, blower dan gegelung diperiksa, dulang dibersihkan." },
        { title: "Uji saliran", body: "Pam dinaikkan dan diperhati, suis apungan diperiksa, saluran dihembus dan diuji dengan air." },
        { title: "Pasang dan rekod", body: "Panel dipasang lurus, kitaran penuh dijalankan, aliran udara dan perbezaan suhu direkodkan untuk anda." },
      ],
      guidanceTitle: "Bila cassette perlukan servis, bukan cuci kimia",
      guidance: [
        "Jika bilik masih sejuk dan saliran baik, servis ialah lawatan yang betul. Setiap empat hingga enam bulan untuk pejabat waktu biasa; lebih kerap untuk restoran, klinik atau ruang berminyak.",
        "Jika aliran udara lemah walaupun selepas penapis dicuci, terdapat bau hapak pada minit pertama, atau dulang bertakung air, mesin memerlukan cuci kimia — dan mungkin pemeriksaan pam — bukan servis lagi.",
      ],
      faqTitle: "Soalan servis cassette",
      faqs: [
        { question: "Berapa kos servis cassette siling?", answer: "RM 160 untuk 1.0–1.5 HP, RM 200 untuk 2.0–2.5 HP, RM 230 untuk 3.0–3.5 HP, RM 290 untuk 4.0–4.5 HP dan RM 340 untuk 5.0–6.0 HP, seunit untuk satu lawatan. 5–9 unit diskaun 5% dan 10–19 unit 10%; dari 20 unit tangga diteruskan pada 15%, kemudian 20% pada 50–99 dan 25% dari 100 unit — jadi cassette 1.0–1.5 HP ialah RM 136 pada 20–49 unit, RM 128 pada 50–99 dan RM 120 dari 100 unit, dengan sebut harga bertulis mengesahkan kerja." },
        { question: "Berapa lama servis cassette?", answer: "60–90 minit seunit. Panel, ujian pam dan pemasangan semula menjadikannya lebih lama daripada servis unit dinding kapasiti sama." },
        { question: "Perlukah siling dibuka?", answer: "Tidak. Servis dibuat melalui bukaan panel. Membuka ruang siling hanya perlu untuk pemasangan, overhaul atau penggantian pam, dan ia disebut harga berasingan." },
        { question: "Bagaimana jika pam rosak?", answer: "Kami tunjukkan keputusan ujian dan sebut harga penggantian. Ia tidak termasuk dalam harga servis kerana pam yang berfungsi tidak perlukan alat ganti." },
        { question: "Boleh servis cassette pada waktu pejabat?", answer: "Boleh. Kami bekerja mengikut seksyen supaya lantai kekal sejuk, dan jika bunyi mengganggu kami datang sebelum dibuka atau selepas ditutup." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab cassette siling", key: "cassetteServicing" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Overhaul cassette", key: "cassetteOverhaul" },
        { label: "Pemasangan cassette", key: "cassetteInstall" },
        { label: "Halaman servis biasa", key: "servicing" },
        { label: "Senarai harga", key: "pricing" },
      ],
      bookCta: "Tempah servis cassette",
      quoteCta: "Minta sebut harga",
      backToHub: "Semua servis cassette",
    },
    zh: {
      navLabel: "常规保养",
      title: "天花卡式机常规保养 RM 160 起",
      description:
        "天花卡式机常规保养 RM 160 起：拆面板、洗滤网与风轮、测试水盘与冷凝水泵、复装天花板，每台 60–90 分钟。",
      eyebrow: "天花卡式机 · 常规保养",
      h1: "天花卡式机常规保养，RM 160 起",
      lead:
        "卡式机保养取决于要打开什么才能碰到机器：拆下垂面板、取出滤网，并且在装回面板之前，实测水盘、水泵与浮球开关，而不是假设它们正常。",
      intro: [
        "办公室和店铺的卡式机每天跑八到十二小时，面板把整间房的空气吸进来，滤网比卧室壁挂机脏得更快。例行上门维持风量、证实排水仍然有效，并抓住吊顶安装里最花钱的两个故障：排水变慢和水泵即将失效。",
        "每台 60–90 分钟。它不拆机——机器留在天花里——但比壁挂机保养更费工：进出、水泵测试和面板复装都要时间。",
      ],
      priceTitle: "卡式机常规保养价格（按匹数）",
      priceNote: "每台、每次上门，以马币计。只展示已核准的价格行，与全站同一份价目表一致。",
      scopeTitle: "技师实际会做什么",
      scopeIntro: "面板要轻拿轻放、装回要方正：装歪的卡式机可以响好几年。",
      scope: [
        { title: "拆面板、洗滤网", body: "取下垂面板放到保护垫上，清洗并晾干滤网，检查导风板与摆动电机。卡式机滤网一堵，整间房都受影响。" },
        { title: "检查风轮与盘管", body: "从开口处检查风轮与蒸发器表面。风轮积成毡或盘管带灰膜，我们会说明并报化学清洗的价格——常规保养洗不掉已附着的垢。" },
        { title: "测试水盘与水泵", body: "检查并清理水盘，抬水测试水泵排水，并检查浮球开关，让水满时断电，而不是淹天花板。" },
        { title: "实测排水", body: "吹通排水管并用水试流。接入大楼共用立管的，只检查可及段，堵塞在不可及处我们会直接说明。" },
        { title: "复装、运行、记录", body: "面板方正装回并扣好，跑完整循环，风量与开工读数对比，温差测量记录。" },
      ],
      excludedTitle: "卡式机常规保养不包含",
      excluded: [
        "盘管与风轮的化学清洗——那是化学清洗。",
        "更换冷凝水泵——每次上门测试，确实损坏才报价。",
        "冷媒与零件——先检查、先报价再订购。",
        "天花板工程：开孔、补板、重挂板或油漆。",
      ],
      stepsTitle: "卡式机保养流程",
      steps: [
        { title: "确认并保护", body: "确认匹数、台数与天花类型；拆面板前铺好地面保护。" },
        { title: "拆开清洗", body: "拆面板、洗滤网、检查风轮与盘管、清理水盘。" },
        { title: "测试排水", body: "抬水测泵、检查浮球、吹通排水管并用水试流。" },
        { title: "复装记录", body: "面板装回、跑完整循环、记录风量与温差并交给你。" },
      ],
      guidanceTitle: "什么时候卡式机只需保养，不需要清洗",
      guidance: [
        "房间还冷、排水正常，就该做保养。正常工时的办公室每四到六个月一次；餐厅、诊所或油烟大的空间更频繁。",
        "滤网洗过风量仍然弱、开机头几分钟有霉味，或水盘里有积水，机器就该做化学清洗，可能还要检查水泵，而不是再做一次保养。",
      ],
      faqTitle: "卡式机保养常见问题",
      faqs: [
        { question: "卡式机保养多少钱？", answer: "1.0–1.5 HP RM 160、2.0–2.5 HP RM 200、3.0–3.5 HP RM 230、4.0–4.5 HP RM 290、5.0–6.0 HP RM 340，每台每次上门。5–9 台减 5%、10–19 台减 10%；20 台起阶梯继续：20–49 台 15%、50–99 台 20%、100 台起 25%——1.0–1.5 HP 卡式机即 RM 136、RM 128、RM 120，最终以书面报价确认。" },
        { question: "需要多长时间？", answer: "每台 60–90 分钟。面板、水泵测试与复装，使它比同匹数的壁挂机保养更久。" },
        { question: "需要打开天花板吗？", answer: "不需要。保养从面板开口进行。打开天花空间只用于安装、大修或更换水泵，那些另行报价。" },
        { question: "水泵坏了怎么办？", answer: "我们会给你看测试结果并报更换价格。它不包含在保养价里，因为正常的泵不需要换零件；但每次上门都会测试。" },
        { question: "办公时间可以做吗？", answer: "可以。我们分区作业，其他区域继续制冷；噪音有影响时安排在开店前或打烊后。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "卡式机专区", key: "cassetteServicing" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "卡式机化学大修", key: "cassetteOverhaul" },
        { label: "卡式机安装与拆机", key: "cassetteInstall" },
        { label: "常规保养（通用）", key: "servicing" },
        { label: "价目表", key: "pricing" },
      ],
      bookCta: "预约卡式机保养",
      quoteCta: "索取报价",
      backToHub: "全部卡式机服务",
    },
  },

  wash: {
    en: {
      navLabel: "Chemical wash",
      title: "Cassette Chemical Wash from RM 190",
      description:
        "Ceiling cassette chemical wash from RM 190: coil-safe treatment of the evaporator, blower assembly cleaned inside the casing, drain pan and pump line flushed, panel washed.",
      eyebrow: "Ceiling cassette · chemical wash",
      h1: "Ceiling cassette chemical wash, from RM 190",
      lead:
        "A cassette wash is a two to three hour job inside a ceiling: the coil is treated and flushed, the blower assembly is cleaned where a filter cannot reach, the drain pan and pump line are washed through, and the panel goes back clean.",
      intro: [
        "The reason a cassette needs a wash more often than people expect is the blower. It sits inside the casing, downstream of the filter, and collects a mat of fine dust that no filter stops. That mat is what reduces airflow, makes the unit sound like it is working harder than it is, and holds the moisture that smells musty on the first start of the day.",
        "A wash also resets the drainage. The pan is flushed, the pump line is cleaned, and the drain is tested while the panel is off — which is the only time anyone can actually see whether the pan is holding water. If the pump is failing, that is the moment it gets found rather than the moment a ceiling tile gets stained.",
      ],
      priceTitle: "Cassette chemical wash by capacity",
      priceNote:
        "Per unit, one visit, Ringgit Malaysia. Four approved bands, from 1.0 HP to 6.0 HP.",
      scopeTitle: "What a cassette wash includes",
      scopeIntro:
        "The panel is off for most of the visit, so the work is planned around the room being usable again by the end of it.",
      scope: [
        {
          title: "Evaporator treated and flushed",
          body:
            "A coil-safe cleaner is applied to the evaporator, allowed to dwell, then flushed until the water runs clear. Mildew-prone areas behind the panel are treated, and the loosened dirt leaves through the drain rather than settling in the pan.",
        },
        {
          title: "Blower assembly cleaned",
          body:
            "The blower wheel and housing are cleaned blade by blade with the panel off. This is the single biggest difference between a wash and a service on a cassette, and it is usually where the airflow comes back.",
        },
        {
          title: "Drain pan, pump and float",
          body:
            "The pan is scrubbed and flushed, the pump is tested by lifting water and watching it discharge, and the float switch is checked. A pump that is weak is reported with a price, not bypassed.",
        },
        {
          title: "Panel and filters",
          body:
            "The panel is washed, dried and its louvres cleaned, and the filters go back clean. Panels are handled as the visible part of the system they are — no chemical staining, no scratched trim.",
        },
        {
          title: "Refit and prove it",
          body:
            "Panel back square and clipped, unit run through a full cycle, airflow compared with the start reading, drain re-tested under load, temperature split measured and recorded.",
        },
      ],
      excludedTitle: "Not included in a cassette wash",
      excluded: [
        "Pump replacement — tested and quoted separately if it has failed.",
        "Refrigerant and leak repair — leak-checked first, charged per PSI used.",
        "Parts such as PCB, fan motor or valve.",
        "Ceiling works or re-hanging tiles around the unit.",
      ],
      stepsTitle: "How a cassette wash runs",
      steps: [
        { title: "Protect the floor", body: "Sheets down, furniture moved, panel removed and set aside safely." },
        { title: "Treat and dwell", body: "Coil wetted with a coil-safe cleaner and left to work while the blower and pan are cleaned." },
        { title: "Flush and test", body: "Coil flushed clear, pan scrubbed, pump lifted and watched, drain blown through and tested." },
        { title: "Refit and record", body: "Panel washed and refitted square, full cycle, airflow and temperature split recorded." },
      ],
      guidanceTitle: "The signs a cassette needs a wash",
      guidance: [
        "Musty smell in the first ten minutes of running, airflow that stays weak after a filter clean, a pan that is holding water, or water marks on a ceiling tile near the unit. Any one of those means a service alone will not fix it.",
        "In an office running normal hours, once every six to twelve months is enough. In a restaurant, a clinic, or a shop with its doors open all day, plan on every six months and expect the filters to need washing in between.",
      ],
      faqTitle: "Cassette wash questions",
      faqs: [
        {
          question: "How much is a cassette chemical wash?",
          answer:
            "RM 190 for 1.0–1.5 HP, RM 230 for 2.0–2.5 HP, RM 270 for 3.0–3.5 HP, RM 320 for 4.0–4.5 HP and RM 370 for 5.0–6.0 HP, per unit for one visit, confirmed in writing first.",
        },
        {
          question: "How long does it take?",
          answer:
            "Two to three hours per unit. The dwell time on the coil cleaner plus the blower cleaning are what make it longer than the 60–90 minute service.",
        },
        {
          question: "Will the ceiling be opened?",
          answer:
            "No. The wash is done through the panel opening. The ceiling void is only opened for installation, overhaul or a pump change.",
        },
        {
          question: "Can you wash several cassettes in one night?",
          answer:
            "Yes, and it is how most offices are done — after hours, bay by bay, so every unit is back before opening. From 20 units the percentage ladder carries on at 15%, then 20% at 50–99 and 25% from 100, where a written quotation after a site check confirms the job.",
        },
        {
          question: "Does a wash stop water leaking into the ceiling?",
          answer:
            "It fixes the common causes — a blocked drain, a silted pan, a pump intake full of biofilm. If the pump has actually failed, the wash will find it and we will quote the replacement rather than leave it to leak again.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Ceiling cassette hub", key: "cassetteServicing" },
        { label: "Cassette basic servicing", key: "cassetteBasic" },
        { label: "Cassette overhaul", key: "cassetteOverhaul" },
        { label: "Water leaking? Start here", key: "waterLeaking" },
        { label: "General chemical wash page", key: "chemicalWash" },
        { label: "Price list", key: "pricing" },
      ],
      bookCta: "Book a cassette wash",
      quoteCta: "Request a quotation",
      backToHub: "All cassette services",
    },
    ms: {
      navLabel: "Cuci kimia",
      title: "Cuci Kimia Cassette Siling dari RM 190",
      description:
        "Cuci kimia cassette siling dari RM 190: rawatan selamat gegelung pada penyejat, blower dibersihkan dalam selongsong, dulang dan laluan pam dibilas, panel dicuci.",
      eyebrow: "Cassette siling · cuci kimia",
      h1: "Cuci kimia cassette siling, dari RM 190",
      lead:
        "Cuci kimia cassette ialah kerja dua hingga tiga jam di dalam siling: gegelung dirawat dan dibilas, pemasangan blower dibersihkan di tempat yang tidak dicapai penapis, dulang dan laluan pam dibilas, dan panel dipasang semula bersih.",
      intro: [
        "Sebab cassette perlu dicuci lebih kerap daripada jangkaan ialah blower. Ia berada dalam selongsong, selepas penapis, dan mengumpul habuk halus yang tidak ditapis. Lapisan itulah yang mengurangkan aliran udara dan memerangkap kelembapan yang berbau hapak pada mula pertama setiap hari.",
        "Cuci kimia juga mereset saliran. Dulang dibilas, laluan pam dibersihkan, dan saliran diuji semasa panel terbuka — satu-satunya masa seseorang benar-benar dapat melihat sama ada dulang menakung air.",
      ],
      priceTitle: "Harga cuci kimia cassette mengikut kapasiti",
      priceNote: "Seunit, satu lawatan, Ringgit Malaysia. Empat kelas diluluskan, dari 1.0 HP hingga 6.0 HP.",
      scopeTitle: "Apa yang termasuk dalam cuci kimia cassette",
      scopeIntro: "Panel terbuka hampir sepanjang lawatan, jadi kerja dirancang supaya bilik boleh digunakan semula pada akhirnya.",
      scope: [
        { title: "Penyejat dirawat dan dibilas", body: "Pencuci selamat gegelung digunakan pada penyejat, dibiarkan bertindak, kemudian dibilas hingga air jernih. Kotoran keluar melalui saliran, bukan mendap dalam dulang." },
        { title: "Pemasangan blower dibersihkan", body: "Roda blower dan perumahnya dibersihkan bilah demi bilah dengan panel terbuka. Inilah perbezaan terbesar antara cuci kimia dan servis pada cassette." },
        { title: "Dulang, pam dan suis apungan", body: "Dulang digosok dan dibilas, pam diuji dengan menaikkan air, suis apungan diperiksa. Pam lemah dilaporkan dengan harga, bukan dipintas." },
        { title: "Panel dan penapis", body: "Panel dicuci, dikeringkan dan louvrenya dibersihkan, penapis dipasang semula bersih. Panel ialah bahagian yang kelihatan — tiada kesan kimia atau trim tercalar." },
        { title: "Pasang dan buktikan", body: "Panel dipasang lurus dan dikunci, unit dijalankan satu kitaran penuh, aliran udara dibandingkan, saliran diuji semula di bawah beban, perbezaan suhu direkodkan." },
      ],
      excludedTitle: "Tidak termasuk dalam cuci kimia cassette",
      excluded: [
        "Penggantian pam — diuji dan disebut harga berasingan jika rosak.",
        "Gas dan pembaikan kebocoran — diperiksa dahulu, dicaj mengikut PSI.",
        "Alat ganti seperti PCB, motor kipas atau injap.",
        "Kerja siling atau menggantung semula panel di sekeliling unit.",
      ],
      stepsTitle: "Cara cuci kimia cassette berjalan",
      steps: [
        { title: "Lindungi lantai", body: "Lembaran dipasang, perabot dialihkan, panel ditanggalkan dan diletakkan dengan selamat." },
        { title: "Rawat dan biarkan", body: "Gegelung dibasahi pencuci selamat gegelung dan dibiarkan bertindak sementara blower dan dulang dicuci." },
        { title: "Bilas dan uji", body: "Gegelung dibilas jernih, dulang digosok, pam dinaikkan dan diperhati, saluran dihembus dan diuji." },
        { title: "Pasang dan rekod", body: "Panel dicuci dan dipasang lurus, kitaran penuh, aliran udara dan perbezaan suhu direkodkan." },
      ],
      guidanceTitle: "Tanda cassette perlukan cuci kimia",
      guidance: [
        "Bau hapak dalam sepuluh minit pertama, aliran udara lemah walaupun selepas penapis dicuci, dulang menakung air, atau kesan air pada panel siling berhampiran unit. Mana-mana satu bermakna servis sahaja tidak mencukupi.",
        "Pejabat waktu biasa: setiap enam hingga dua belas bulan. Restoran, klinik atau kedai yang pintunya terbuka: setiap enam bulan, dan penapis perlu dicuci di antaranya.",
      ],
      faqTitle: "Soalan cuci kimia cassette",
      faqs: [
        { question: "Berapa kos cuci kimia cassette?", answer: "RM 190 untuk 1.0–1.5 HP, RM 230 untuk 2.0–2.5 HP, RM 270 untuk 3.0–3.5 HP, RM 320 untuk 4.0–4.5 HP dan RM 370 untuk 5.0–6.0 HP, seunit untuk satu lawatan, disahkan secara bertulis." },
        { question: "Berapa lama ia mengambil masa?", answer: "Dua hingga tiga jam seunit. Masa tindak pencuci dan cucian blower menjadikannya lebih lama daripada servis 60–90 minit." },
        { question: "Adakah siling akan dibuka?", answer: "Tidak. Cucian dibuat melalui bukaan panel. Ruang siling hanya dibuka untuk pemasangan, overhaul atau penggantian pam." },
        { question: "Boleh cuci beberapa cassette dalam satu malam?", answer: "Boleh, dan itulah cara kebanyakan pejabat dibuat — selepas waktu kerja, mengikut seksyen, supaya semua unit siap sebelum dibuka." },
        { question: "Adakah cucian menghentikan kebocoran ke siling?", answer: "Ia membaiki punca biasa — saliran tersumbat, dulang berlumpur, ambilan pam penuh biofilem. Jika pam benar-benar rosak, kami sebut harga penggantian." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab cassette siling", key: "cassetteServicing" },
        { label: "Servis asas cassette", key: "cassetteBasic" },
        { label: "Overhaul cassette", key: "cassetteOverhaul" },
        { label: "Bocor air? Mula di sini", key: "waterLeaking" },
        { label: "Halaman cuci kimia", key: "chemicalWash" },
        { label: "Senarai harga", key: "pricing" },
      ],
      bookCta: "Tempah cuci kimia cassette",
      quoteCta: "Minta sebut harga",
      backToHub: "Semua servis cassette",
    },
    zh: {
      navLabel: "化学清洗",
      title: "天花卡式机化学清洗 RM 190 起",
      description:
        "天花卡式机化学清洗 RM 190 起：蒸发器药剂处理、机壳内风轮清洗、水盘与水泵管路冲洗、面板清洗复装，2–3 小时。",
      eyebrow: "天花卡式机 · 化学清洗",
      h1: "天花卡式机化学清洗，RM 190 起",
      lead:
        "卡式机化学清洗是在天花里做的两到三小时工程：盘管处理并冲洗、清洗滤网够不到的风轮组件、冲净水盘与水泵管路，最后把面板清洗干净装回。",
      intro: [
        "卡式机比想象中更需要清洗，原因在风轮。它在机壳内、滤网之后，会积一层滤网拦不住的细尘。这层尘既削弱风量，也锁住水分——每天开机头几分钟的霉味就是这样来的。",
        "清洗同时重置排水。水盘冲净、水泵管路清通、排水在面板打开时实测——那是唯一能真正看到水盘是否积水的时刻。",
      ],
      priceTitle: "卡式机化学清洗价格（按匹数）",
      priceNote: "每台、每次上门，以马币计。四个已核准匹数段，1.0 HP 至 6.0 HP。",
      scopeTitle: "卡式机化学清洗包含什么",
      scopeIntro: "大部分时间面板都是打开的，所以安排上会尽量让空间当天恢复可用。",
      scope: [
        { title: "蒸发器处理与冲洗", body: "用不伤盘管的清洁剂处理蒸发器，静置后冲洗至水清。污垢随排水带走，而不是沉在水盘里。" },
        { title: "风轮组件清洗", body: "面板打开后逐片清洗风轮与风壳。这是清洗与保养在卡式机上最大的差别，通常也是风量恢复的地方。" },
        { title: "水盘、水泵与浮球", body: "刷洗并冲洗水盘，抬水测试水泵排水，检查浮球开关。水泵偏弱的会连价格一起说明，不会悄悄绕过。" },
        { title: "面板与滤网", body: "面板清洗、晾干、导风板清洁，滤网洗净装回。面板是用户看得见的部分，不留药水痕、不刮花饰条。" },
        { title: "复装与验证", body: "面板方正扣回，跑完整循环，风量与开工读数对比，带负载复测排水，温差记录在案。" },
      ],
      excludedTitle: "卡式机化学清洗不包含",
      excluded: [
        "更换水泵——确实损坏时单独测试并报价。",
        "冷媒与查漏维修——先查漏，再按 PSI 计费。",
        "电路板、风机电机或阀门等零件。",
        "机器周边的天花板工程或重挂板。",
      ],
      stepsTitle: "卡式机清洗流程",
      steps: [
        { title: "保护地面", body: "铺保护、移家具、拆下面板并安全放置。" },
        { title: "处理与静置", body: "药剂润湿盘管静置，同时清洗风轮与水盘。" },
        { title: "冲洗与测试", body: "盘管冲至水清、刷洗水盘、抬水测泵、吹通并试排水。" },
        { title: "复装与记录", body: "面板洗净方正装回，完整循环，记录风量与温差。" },
      ],
      guidanceTitle: "卡式机该做化学清洗的信号",
      guidance: [
        "开机头十分钟有霉味、洗过滤网风量仍弱、水盘有积水，或机器附近天花板出现水痕——任何一个出现，光做保养都解决不了。",
        "正常工时的办公室每六到十二个月一次就够；餐厅、诊所或整天开门的店铺，按每六个月安排，中间还要自己洗滤网。",
      ],
      faqTitle: "卡式机清洗常见问题",
      faqs: [
        { question: "卡式机化学清洗多少钱？", answer: "1.0–1.5 HP RM 190、2.0–2.5 HP RM 230、3.0–3.5 HP RM 270、4.0–4.5 HP RM 320、5.0–6.0 HP RM 370，每台每次上门，动工前书面确认。" },
        { question: "需要多长时间？", answer: "每台两到三小时。药剂静置时间加上风轮清洗，使它比 60–90 分钟的保养更久。" },
        { question: "会打开天花板吗？", answer: "不会。清洗从面板开口进行；只有安装、大修或更换水泵才需要打开天花空间。" },
        { question: "一晚能洗多台吗？", answer: "可以，多数办公室就是这样做的——非营业时间分区作业，开店前全部复位。" },
        { question: "清洗能解决天花漏水吗？", answer: "能解决常见原因——排水堵塞、水盘淤积、水泵进水口被生物膜堵住。水泵确实坏了，我们会报更换价格。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "卡式机专区", key: "cassetteServicing" },
        { label: "卡式机常规保养", key: "cassetteBasic" },
        { label: "卡式机化学大修", key: "cassetteOverhaul" },
        { label: "漏水？从这里开始", key: "waterLeaking" },
        { label: "化学清洗（通用）", key: "chemicalWash" },
        { label: "价目表", key: "pricing" },
      ],
      bookCta: "预约卡式机清洗",
      quoteCta: "索取报价",
      backToHub: "全部卡式机服务",
    },
  },

  overhaul: {
    en: {
      navLabel: "Chemical overhaul",
      title: "Ceiling Cassette Chemical Overhaul 780–1,300",
      description:
        "Ceiling cassette chemical overhaul at RM 780 / 880 / 1,070 / 1,250 / 1,300: the unit is dropped from the ceiling grid, cleaned front and back, then rehung, levelled and tested.",
      eyebrow: "Ceiling cassette · chemical overhaul",
      h1: "Ceiling cassette chemical overhaul",
      lead:
        "An overhaul takes the cassette out of the ceiling grid. That is the only way to clean the back of the coil, strip the blower properly and inspect the drain pan, hanger rods and ceiling void — and it is the difference between a machine that is clean and one that only looks it.",
      intro: [
        "Cassettes are usually installed four or more to a floor, and when one starts underperforming the temptation is to wash it again. But a coil that has been washed twice and still cannot hold its temperature has a rear face that no in-place cleaning will reach; the panel and the casing are in the way.",
        "The published package covers the full combination: gas pumped down, unit dropped from its hanger rods, coil cleaned front and back, blower and casing stripped and cleaned, drain pan and pump line washed, then the unit rehung, levelled in the grid, vacuumed, gassed and commissioned with a temperature and airflow test.",
      ],
      priceTitle: "Cassette overhaul package by capacity",
      priceNote:
        "Per unit, one overhaul, Ringgit Malaysia. The package includes dropping the unit, cleaning both coil faces and rehanging it.",
      scopeTitle: "What a cassette overhaul involves",
      scopeIntro:
        "A cassette is heavier and more awkward than a wall unit, so two technicians and a plan for the ceiling tiles are part of the job, not an extra.",
      scope: [
        {
          title: "Pump down and drop the unit",
          body:
            "Refrigerant is pumped into the outdoor unit and the valves closed before the pipework is disconnected. The panel comes off, the tile is lifted, the hanger rods are released and the unit is lowered safely.",
        },
        {
          title: "Coil cleaned on both faces",
          body:
            "With the unit down, the evaporator is cleaned front and back and the fin pack is inspected. Rear-face cleaning is the entire reason an overhaul exists — it is where the dust that survives every wash sits.",
        },
        {
          title: "Blower, casing and drain pan",
          body:
            "The blower assembly and casing are stripped, washed and reassembled, and the drain pan, spigot and pump intake are cleaned out. Pump function is tested before the unit goes back up.",
        },
        {
          title: "Rehang, level and seal",
          body:
            "The unit is rehung on its rods, levelled in the grid so the panel sits flush, and the drain is reconnected and tested with water before anything is closed.",
        },
        {
          title: "Vacuum, gas and commission",
          body:
            "The system is vacuumed, gas released and the unit run: airflow, temperature split, drain under load and electrical readings all recorded and handed to you.",
        },
      ],
      excludedTitle: "Not included in the overhaul price",
      excluded: [
        "Pump replacement, if testing shows it has failed.",
        "Refrigerant top-up — leak-checked and charged per PSI if needed.",
        "Ceiling works: new tiles, patching, painting or structural supports.",
        "Parts such as PCB, fan motor, valve or compressor.",
      ],
      stepsTitle: "How overhaul day runs",
      steps: [
        { title: "Plan the access", body: "Ceiling access, lift booking and after-hours permission confirmed before the day." },
        { title: "Drop and clean", body: "Pump down, unit lowered, coil cleaned both faces, blower and pan stripped." },
        { title: "Rehang and prove", body: "Unit rehung and levelled, drain reconnected and tested, panel aligned in the grid." },
        { title: "Commission", body: "Vacuum, gas, full cycle, temperature and airflow measured and recorded." },
      ],
      guidanceTitle: "When a cassette needs an overhaul rather than another wash",
      guidance: [
        "After two washes in a year the machine still underperforms, the smell comes back within weeks, or the pan keeps holding water even though the drain has been cleared twice. At that point the problem is behind the panel, and only taking the unit down will reach it.",
        "If the unit is cooling well and simply due its annual clean, a wash is the right and cheaper answer. We will say so — an overhaul that is not needed is not a sale, it is a complaint in six months.",
      ],
      faqTitle: "Cassette overhaul questions",
      faqs: [
        {
          question: "How much is a cassette overhaul?",
          answer:
            "RM 780 for 1.0–1.5 HP, RM 880 for 2.0–2.5 HP, RM 1,070 for 3.0–3.5 HP, RM 1,250 for 4.0–4.5 HP and RM 1,300 for 5.0–6.0 HP. The package covers the unit, cleaning both coil faces, and rehanging and commissioning it.",
        },
        {
          question: "How long does it take?",
          answer:
            "Most cassette overhauls take half a day to a full day per unit depending on ceiling access, lift availability and how heavily the coil is soiled.",
        },
        {
          question: "Will the ceiling tiles be damaged?",
          answer:
            "Tiles are lifted carefully and reinstated. If a tile is already brittle or stained, we will tell you before starting rather than after — replacing tiles is not part of the service price.",
        },
        {
          question: "Do all cassettes need this eventually?",
          answer:
            "Not all, but many do after five to seven years of hard use. A cassette washed annually and serviced every four to six months will usually stay out of overhaul territory for longer.",
        },
        {
          question: "Can you do it after office hours?",
          answer:
            "Yes. Most cassette overhauls are scheduled after hours or at weekends so the floor is usable the next morning, and we work bay by bay where only part of the ceiling is affected.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Ceiling cassette hub", key: "cassetteServicing" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Cassette basic servicing", key: "cassetteBasic" },
        { label: "General overhaul page", key: "chemicalOverhaul" },
        { label: "Not cooling? Start here", key: "notCooling" },
        { label: "Price list", key: "pricing" },
      ],
      bookCta: "Book a cassette overhaul",
      quoteCta: "Request a quotation",
      backToHub: "All cassette services",
    },
    ms: {
      navLabel: "Overhaul kimia",
      title: "Overhaul Kimia Cassette Siling 780–1,300",
      description:
        "Overhaul kimia cassette siling pada RM 780 / 880 / 1,070 / 1,250 / 1,300: unit diturunkan dari grid siling, dibersihkan depan dan belakang, kemudian digantung semula dan diuji.",
      eyebrow: "Cassette siling · overhaul kimia",
      h1: "Overhaul kimia cassette siling",
      lead:
        "Overhaul menurunkan cassette dari grid siling. Itulah satu-satunya cara membersihkan belakang gegelung, membuka blower dengan betul dan memeriksa dulang, rod gantung serta ruang siling.",
      intro: [
        "Cassette biasanya dipasang empat atau lebih satu lantai, dan apabila satu mula kurang berfungsi, godaan ialah mencucinya lagi. Tetapi gegelung yang sudah dicuci dua kali dan masih tidak dapat mengekalkan suhu mempunyai permukaan belakang yang tidak dicapai cucian di tempat.",
        "Pakej yang diterbitkan meliputi keseluruhan kombinasi: gas dipam turun, unit diturunkan dari rod, gegelung dibersihkan depan dan belakang, blower dan selongsong dibuka dan dicuci, dulang serta laluan pam dibilas, kemudian unit digantung semula, diratakan, divakum, digas dan ditauliahkan dengan ujian suhu dan aliran udara.",
      ],
      priceTitle: "Harga pakej overhaul cassette mengikut kapasiti",
      priceNote:
        "Seunit, satu overhaul, Ringgit Malaysia. Pakej termasuk menurunkan unit, cucian dua permukaan gegelung dan menggantung semula.",
      scopeTitle: "Apa yang terlibat dalam overhaul cassette",
      scopeIntro:
        "Cassette lebih berat dan lebih sukar daripada unit dinding, jadi dua juruteknik dan rancangan untuk panel siling ialah sebahagian kerja, bukan tambahan.",
      scope: [
        { title: "Pam turun dan turunkan unit", body: "Gas dipam ke unit luar dan injap ditutup sebelum paip dilepaskan. Panel ditanggalkan, panel siling diangkat, rod dilepaskan dan unit diturunkan dengan selamat." },
        { title: "Gegelung dibersihkan dua permukaan", body: "Dengan unit di bawah, penyejat dibersihkan depan dan belakang dan sirip diperiksa. Cucian belakang itulah sebab overhaul wujud." },
        { title: "Blower, selongsong dan dulang", body: "Pemasangan blower dan selongsong dibuka, dicuci dan dipasang semula, dan dulang, muncung serta ambilan pam dibersihkan. Fungsi pam diuji sebelum unit digantung semula." },
        { title: "Gantung, ratakan, meterai", body: "Unit digantung semula pada rod, diratakan dalam grid supaya panel duduk rapat, dan saliran disambung serta diuji dengan air sebelum ditutup." },
        { title: "Vakum, gas dan pentauliahan", body: "Sistem divakum, gas dilepaskan dan unit dijalankan: aliran udara, perbezaan suhu, saliran di bawah beban dan bacaan elektrik direkodkan." },
      ],
      excludedTitle: "Tidak termasuk dalam harga overhaul",
      excluded: [
        "Penggantian pam jika ujian menunjukkan ia rosak.",
        "Tambah gas — diperiksa kebocoran dan dicaj mengikut PSI jika perlu.",
        "Kerja siling: panel baharu, menampal, mengecat atau sokongan struktur.",
        "Alat ganti seperti PCB, motor kipas, injap atau kompresor.",
      ],
      stepsTitle: "Cara hari overhaul berjalan",
      steps: [
        { title: "Rancang akses", body: "Akses siling, tempahan lif dan kebenaran kerja luar waktu disahkan sebelum hari kerja." },
        { title: "Turunkan dan cuci", body: "Pam turun, unit diturunkan, gegelung dua permukaan dicuci, blower dan dulang dibuka." },
        { title: "Gantung dan buktikan", body: "Unit digantung dan diratakan, saliran disambung dan diuji, panel disejajarkan dalam grid." },
        { title: "Pentauliahan", body: "Vakum, gas, kitaran penuh, suhu dan aliran udara diukur dan direkodkan." },
      ],
      guidanceTitle: "Bila cassette perlukan overhaul, bukan cucian lagi",
      guidance: [
        "Selepas dua cucian setahun mesin masih kurang berfungsi, bau kembali dalam beberapa minggu, atau dulang terus menakung air walaupun saliran sudah dibersihkan dua kali. Ketika itu masalahnya di sebalik panel.",
        "Jika unit masih sejuk dengan baik dan hanya perlu cucian tahunan, cuci kimia ialah jawapan yang lebih murah. Kami akan beritahu — overhaul yang tidak perlu bukan jualan, ia aduan enam bulan kemudian.",
      ],
      faqTitle: "Soalan overhaul cassette",
      faqs: [
        { question: "Berapa kos overhaul cassette?", answer: "RM 780 untuk 1.0–1.5 HP, RM 880 untuk 2.0–2.5 HP, RM 1,070 untuk 3.0–3.5 HP, RM 1,250 untuk 4.0–4.5 HP dan RM 1,300 untuk 5.0–6.0 HP. Pakej meliputi menurunkan unit, cucian dua permukaan gegelung, menggantung semula dan pentauliahan." },
        { question: "Berapa lama ia mengambil masa?", answer: "Kebanyakan overhaul cassette mengambil separuh hingga satu hari seunit, bergantung pada akses siling, lif dan tahap kekotoran gegelung." },
        { question: "Adakah panel siling akan rosak?", answer: "Panel diangkat dengan hati-hati dan dipasang semula. Jika panel sudah rapuh atau berkesan, kami beritahu sebelum bermula — penggantian panel bukan sebahagian harga servis." },
        { question: "Adakah semua cassette perlu overhaul?", answer: "Tidak semua, tetapi banyak selepas lima hingga tujuh tahun penggunaan berat. Cuci kimia tahunan dan servis empat hingga enam bulan memanjangkan jangkaan itu." },
        { question: "Boleh dibuat selepas waktu pejabat?", answer: "Boleh. Kebanyakan overhaul cassette dijadualkan selepas waktu kerja atau hujung minggu supaya lantai boleh digunakan pagi berikutnya." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab cassette siling", key: "cassetteServicing" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Servis asas cassette", key: "cassetteBasic" },
        { label: "Halaman overhaul", key: "chemicalOverhaul" },
        { label: "Tidak sejuk? Mula di sini", key: "notCooling" },
        { label: "Senarai harga", key: "pricing" },
      ],
      bookCta: "Tempah overhaul cassette",
      quoteCta: "Minta sebut harga",
      backToHub: "Semua servis cassette",
    },
    zh: {
      navLabel: "化学大修",
      title: "天花卡式机化学大修 780–1,300",
      description:
        "天花卡式机化学大修 RM 780 / 880 / 1,070 / 1,250 / 1,300：从天花格拆下机器，前后两面清洗，再挂回、校平并测试。",
      eyebrow: "天花卡式机 · 化学大修",
      h1: "天花卡式机化学大修",
      lead:
        "大修是把卡式机从天花格里拆下来。只有这样才能清洗盘管背面、彻底拆洗风轮，并检查水盘、吊杆与天花空间——机器“真的干净”和“看起来干净”的差别就在这里。",
      intro: [
        "卡式机通常一层装四台以上，其中一台开始不够冷时，很容易想再洗一次。但洗过两次仍然维持不了温度的盘管，问题在背面，而在位清洗够不到——面板和机壳挡住了。",
        "公布的套餐价包含整个组合：收冷媒、从吊杆卸下机器、盘管前后两面清洗、风轮与机壳拆洗、水盘与水泵管路冲洗，然后挂回、在天花格里校平、抽真空、放冷媒，并做温差与风量测试。",
      ],
      priceTitle: "卡式机大修套餐价（按匹数）",
      priceNote: "每台、每次大修，以马币计。套餐含拆机、盘管两面清洗与复挂。",
      scopeTitle: "卡式机大修具体做什么",
      scopeIntro: "卡式机比壁挂机更重也更难操作，所以两名技师与天花板的操作方案是工作的一部分，不是额外收费。",
      scope: [
        { title: "收冷媒并卸机", body: "断开管路前把冷媒收回室外机并关阀。拆面板、取下天花格、松开吊杆，安全降下机器。" },
        { title: "盘管两面清洗", body: "机器落地后前后两面清洗并检查翅片。清洗背面正是大修存在的意义——那是每次清洗都洗不到的积垢所在。" },
        { title: "风轮、机壳与水盘", body: "拆开风轮组件与机壳，清洗后复装；水盘、排水口与水泵进水口清通。装回前先测试水泵。" },
        { title: "挂回、校平、密封", body: "机器挂回吊杆，在天花格里校平，使面板贴合；重新接好排水并用水试流后才封板。" },
        { title: "抽真空、放冷媒、调试", body: "抽真空、放出冷媒、运行测量：风量、温差、带负载排水与电气读数，全部记录交付。" },
      ],
      excludedTitle: "大修价格不包含",
      excluded: [
        "测试显示水泵已损坏时的更换。",
        "补充冷媒——需要时先查漏，再按 PSI 计费。",
        "天花板工程：换板、补板、油漆或结构支撑。",
        "电路板、风机电机、阀门或压缩机等零件。",
      ],
      stepsTitle: "大修当天流程",
      steps: [
        { title: "安排进出", body: "提前确认天花进出、电梯预约与非营业时间许可。" },
        { title: "拆卸清洗", body: "收冷媒、降下机器、盘管两面清洗、风轮与水盘拆洗。" },
        { title: "挂回验证", body: "挂回校平、重接排水并试流、面板对准天花格。" },
        { title: "调试交付", body: "抽真空、放冷媒、完整循环，测量并记录温差与风量。" },
      ],
      guidanceTitle: "卡式机该大修，而不是再洗一次",
      guidance: [
        "一年洗两次仍然不够冷、霉味几周就回来、排水清过两次水盘还是积水——这时问题在面板之后，只有把机器拆下来才够得到。",
        "机器还冷得不错、只是到期做年度清洗，那就该做化学清洗，更便宜。我们会直说：不需要的大修不是生意，而是半年后的投诉。",
      ],
      faqTitle: "卡式机大修常见问题",
      faqs: [
        { question: "卡式机大修多少钱？", answer: "1.0–1.5 HP RM 780、2.0–2.5 HP RM 880、3.0–3.5 HP RM 1,070、4.0–4.5 HP RM 1,250、5.0–6.0 HP RM 1,300。套餐含拆机、盘管两面清洗、复挂与调试。" },
        { question: "需要多长时间？", answer: "多数每台半天到一天，视天花进出、电梯安排与盘管脏污程度。" },
        { question: "天花板会被弄坏吗？", answer: "会小心取下并装回。已经脆化或变色的板，我们开工前先说明；换板不在服务价内。" },
        { question: "所有卡式机迟早都要大修吗？", answer: "不一定，但重度使用五到七年后很多都需要。年度化学清洗加每四到六个月保养，可以把它推得更远。" },
        { question: "可以非营业时间做吗？", answer: "可以。多数卡式机大修安排在打烊后或周末，让第二天早上就能正常使用。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "卡式机专区", key: "cassetteServicing" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "卡式机常规保养", key: "cassetteBasic" },
        { label: "化学大修（通用）", key: "chemicalOverhaul" },
        { label: "不冷？从这里开始", key: "notCooling" },
        { label: "价目表", key: "pricing" },
      ],
      bookCta: "预约卡式机大修",
      quoteCta: "索取报价",
      backToHub: "全部卡式机服务",
    },
  },

  install: {
    en: {
      navLabel: "Installation & dismantling",
      title: "Ceiling Cassette Installation from RM 390",
      description:
        "Ceiling cassette installation from RM 390 and dismantling from RM 200: ceiling opening, hanger rods, drain fall, pump wiring, panel aligned in the grid, fully commissioned.",
      eyebrow: "Ceiling cassette · installation",
      h1: "Ceiling cassette installation and dismantling",
      lead:
        "A cassette is only as good as its installation: the hanger rods have to sit level, the drain has to fall, the pump wiring has to be right, and the panel has to finish flush with the ceiling grid. All four are checked before we call it done.",
      intro: [
        "The published price covers the labour and standard allowance for a cassette: setting out and cutting the ceiling opening, hanger rods, up to seven feet of copper pair with insulation, up to seven feet of electrical wiring, drain pipe with a proven fall, pump wiring where the unit has a pump, vacuum, gas release and a full commissioning test.",
        "The unit itself is not included; you buy it and we install it. Dismantling is priced separately and includes pumping the gas down, disconnecting the pipework cleanly, dropping the unit from its rods and reinstating the ceiling opening so the tile goes back.",
      ],
      priceTitle: "Cassette installation and dismantling prices",
      priceNote:
        "Per unit, Ringgit Malaysia, labour only. Extra pipe, cable, trunking and ceiling modifications are quoted before work starts.",
      scopeTitle: "What the installation includes",
      scopeIntro:
        "Cassette installation is a ceiling job as much as an air-cond job, so the sequence below matters as much as the parts.",
      scope: [
        {
          title: "Set out and cut the opening",
          body:
            "The position is marked against the ceiling grid so the panel lands square, the opening is cut cleanly, and the cut edges are supported rather than left to sag.",
        },
        {
          title: "Hanger rods and level",
          body:
            "Threaded rods are set to depth and the unit is hung level in both directions — a cassette out of level by a few millimetres shows at the panel and holds water in the pan.",
        },
        {
          title: "Drain with a proven fall",
          body:
            "The drain is run with a continuous fall and tested with water before the ceiling is closed. Where gravity cannot be achieved, a condensate pump is the honest answer and is agreed before installation.",
        },
        {
          title: "Piping, wiring and pump",
          body:
            "Copper pair, insulation, interconnecting cable and pump wiring are run to the standard allowance, protected and dressed, with the wall entries sealed.",
        },
        {
          title: "Vacuum, commission, hand over",
          body:
            "The system is vacuumed, gas released, the unit run and measured — airflow, temperature split, drain under load and electrical readings — and the panel is aligned flush with the grid before we leave.",
        },
      ],
      excludedTitle: "Not included in the cassette installation price",
      excluded: [
        "The cassette unit itself — supply is not included.",
        "Pipe, cable, trunking or drain beyond the standard allowance.",
        "Ceiling works beyond the opening: new grid, structural support, plaster or paint.",
        "Scaffolding, gondola or lift access for high or difficult ceilings.",
      ],
      stepsTitle: "How installation day runs",
      steps: [
        { title: "Survey and agree", body: "Position, grid alignment, drain route, pump need and power point agreed before cutting." },
        { title: "Hang and connect", body: "Opening cut, rods set, unit hung level, pipework, drain and wiring run to allowance." },
        { title: "Vacuum and release", body: "Vacuum pulled and released, gas opened, unit started and checked for noise and drainage." },
        { title: "Commission and hand over", body: "Airflow, temperature split, drain under load and electrical readings recorded; panel aligned flush." },
      ],
      guidanceTitle: "Two decisions that cost money later",
      guidance: [
        "The first is drainage. A cassette with a level drain works for a while and then stains a ceiling; if the route cannot fall, fit the pump at installation rather than after the first leak.",
        "The second is the ceiling itself. An opening cut with no support around it will sag, and a grid that is not square will make the panel look crooked even when the unit is level. Both are cheaper to do properly the first time.",
      ],
      faqTitle: "Cassette installation questions",
      faqs: [
        {
          question: "How much is ceiling cassette installation?",
          answer:
            "RM 390 for 1.0–1.5 HP, RM 450 for 2.0–2.5 HP, RM 520 for 3.0–3.5 HP, RM 580 for 4.0–4.5 HP and RM 650 for 5.0–6.0 HP, labour only, including the opening, rods, piping to allowance, drain, vacuum and commissioning.",
        },
        {
          question: "Is the cassette supplied?",
          answer:
            "No. You buy the unit and we install it — we do not mark up hardware, and the machine's warranty stays in your name.",
        },
        {
          question: "How much is cassette dismantling?",
          answer:
            "RM 200 for 1.0–2.5 HP, RM 280 for 3.0–4.5 HP and RM 350 for 5.0–6.0 HP. Gas is pumped down first so the unit can be reinstalled elsewhere.",
        },
        {
          question: "Can you work above a busy office?",
          answer:
            "Yes, with planning. We work bay by bay, protect the floor below, and can schedule after hours or at weekends so the ceiling is closed again before people arrive.",
        },
        {
          question: "Do you replace ceiling tiles?",
          answer:
            "We lift and reinstate them. If a tile breaks or is already damaged, we will tell you — supplying new tiles or grid is ceiling work and is quoted separately.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Ceiling cassette hub", key: "cassetteServicing" },
        { label: "General installation page", key: "installation" },
        { label: "Cassette chemical wash", key: "cassetteWash" },
        { label: "Price list", key: "pricing" },
        { label: "Service areas", key: "serviceAreas" },
        { label: "Contact", key: "contact" },
      ],
      bookCta: "Book a cassette installation",
      quoteCta: "Request a quotation",
      backToHub: "All cassette services",
    },
    ms: {
      navLabel: "Pemasangan & tanggal",
      title: "Pemasangan Cassette Siling dari RM 390",
      description:
        "Pemasangan cassette siling dari RM 390 dan tanggal dari RM 200: bukaan siling, rod gantung, kecerunan saliran, pendawaian pam, panel sejajar grid dan pentauliahan penuh.",
      eyebrow: "Cassette siling · pemasangan",
      h1: "Pemasangan dan tanggal cassette siling",
      lead:
        "Cassette hanya sebaik pemasangannya: rod gantung mesti rata, saliran mesti menurun, pendawaian pam mesti betul, dan panel mesti rata dengan grid siling. Keempat-empatnya diperiksa sebelum kami selesai.",
      intro: [
        "Harga yang diterbitkan meliputi kerja dan elaun standard: menanda dan memotong bukaan siling, rod gantung, sehingga tujuh kaki paip tembaga berpenebat, sehingga tujuh kaki wayar, paip saliran dengan kecerunan terbukti, pendawaian pam, vakum, pelepasan gas dan ujian pentauliahan penuh.",
        "Unit itu sendiri tidak termasuk; anda membelinya dan kami memasang. Tanggal unit disebut harga berasingan dan termasuk mempamkan gas, melepaskan paip dengan bersih, menurunkan unit dari rod dan memulihkan bukaan siling.",
      ],
      priceTitle: "Harga pemasangan dan tanggal cassette",
      priceNote:
        "Seunit, Ringgit Malaysia, kerja sahaja. Paip, kabel, trunking dan ubah suai siling disebut harga sebelum kerja bermula.",
      scopeTitle: "Apa yang termasuk dalam pemasangan",
      scopeIntro:
        "Pemasangan cassette ialah kerja siling sebagaimana kerja aircond, jadi urutan di bawah sama pentingnya dengan bahagian.",
      scope: [
        { title: "Tanda dan potong bukaan", body: "Kedudukan ditanda mengikut grid siling supaya panel duduk lurus, bukaan dipotong kemas, dan tepinya disokong supaya tidak melendut." },
        { title: "Rod gantung dan aras", body: "Rod berulir ditetapkan kedalamannya dan unit digantung rata pada kedua-dua arah — cassette yang tidak rata beberapa milimeter kelihatan pada panel dan menakung air." },
        { title: "Saliran dengan kecerunan terbukti", body: "Saliran dipasang dengan kecerunan berterusan dan diuji dengan air sebelum siling ditutup. Jika graviti tidak mungkin, pam kondensat ialah jawapan yang jujur." },
        { title: "Paip, wayar dan pam", body: "Paip tembaga, penebat, kabel penyambung dan pendawaian pam mengikut elaun standard, dilindungi dan disusun kemas, laluan dinding dimeterai." },
        { title: "Vakum, pentauliahan, serahan", body: "Sistem divakum, gas dilepaskan, unit dijalankan dan diukur — aliran udara, perbezaan suhu, saliran di bawah beban dan bacaan elektrik — dan panel disejajarkan rata dengan grid." },
      ],
      excludedTitle: "Tidak termasuk dalam harga pemasangan cassette",
      excluded: [
        "Unit cassette itu sendiri — bekalan tidak termasuk.",
        "Paip, kabel, trunking atau saliran melebihi elaun standard.",
        "Kerja siling melebihi bukaan: grid baharu, sokongan struktur, plaster atau cat.",
        "Perancah, gondola atau akses lif untuk siling tinggi atau sukar.",
      ],
      stepsTitle: "Cara hari pemasangan berjalan",
      steps: [
        { title: "Tinjau dan setuju", body: "Kedudukan, penjajaran grid, laluan saliran, keperluan pam dan titik kuasa dipersetujui sebelum memotong." },
        { title: "Gantung dan sambung", body: "Bukaan dipotong, rod ditetapkan, unit digantung rata, paip, saliran dan wayar mengikut elaun." },
        { title: "Vakum dan lepas", body: "Vakum ditarik dan dilepaskan, gas dibuka, unit dihidupkan dan diperiksa bunyi serta saliran." },
        { title: "Pentauliahan dan serahan", body: "Aliran udara, perbezaan suhu, saliran di bawah beban dan bacaan elektrik direkodkan; panel disejajarkan rata." },
      ],
      guidanceTitle: "Dua keputusan yang mahal kemudian",
      guidance: [
        "Pertama, saliran. Cassette dengan saliran rata berfungsi seketika kemudian mengotorkan siling; jika laluan tidak boleh menurun, pasang pam semasa pemasangan, bukan selepas kebocoran pertama.",
        "Kedua, siling itu sendiri. Bukaan tanpa sokongan akan melendut, dan grid yang tidak lurus membuat panel kelihatan senget walaupun unit rata.",
      ],
      faqTitle: "Soalan pemasangan cassette",
      faqs: [
        { question: "Berapa kos pemasangan cassette siling?", answer: "RM 390 untuk 1.0–1.5 HP, RM 450 untuk 2.0–2.5 HP, RM 520 untuk 3.0–3.5 HP, RM 580 untuk 4.0–4.5 HP dan RM 650 untuk 5.0–6.0 HP, kerja sahaja, termasuk bukaan, rod, paip dalam elaun, saliran, vakum dan pentauliahan." },
        { question: "Adakah cassette dibekalkan?", answer: "Tidak. Anda membeli unit dan kami memasangnya — kami tidak menaikkan harga perkakasan." },
        { question: "Berapa kos tanggal cassette?", answer: "RM 200 untuk 1.0–2.5 HP, RM 280 untuk 3.0–4.5 HP dan RM 350 untuk 5.0–6.0 HP. Gas dipam turun dahulu." },
        { question: "Boleh kerja di pejabat yang sibuk?", answer: "Boleh, dengan perancangan. Kami bekerja mengikut seksyen, melindungi lantai, dan boleh datang selepas waktu kerja atau hujung minggu." },
        { question: "Adakah panel siling diganti?", answer: "Kami angkat dan pasang semula. Jika panel pecah atau sudah rosak, kami beritahu — bekalan panel baharu ialah kerja siling dan disebut harga berasingan." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab cassette siling", key: "cassetteServicing" },
        { label: "Halaman pemasangan", key: "installation" },
        { label: "Cuci kimia cassette", key: "cassetteWash" },
        { label: "Senarai harga", key: "pricing" },
        { label: "Kawasan servis", key: "serviceAreas" },
        { label: "Hubungi kami", key: "contact" },
      ],
      bookCta: "Tempah pemasangan cassette",
      quoteCta: "Minta sebut harga",
      backToHub: "Semua servis cassette",
    },
    zh: {
      navLabel: "安装与拆机",
      title: "天花卡式机安装 RM 390 起",
      description:
        "天花卡式机安装 RM 390 起、拆机 RM 200 起：开天花板、吊杆、排水坡度、水泵接线、面板对准天花格并完成调试。",
      eyebrow: "天花卡式机 · 安装",
      h1: "天花卡式机安装与拆机",
      lead:
        "卡式机好不好，全看安装：吊杆要平、排水要有坡度、水泵接线要对、面板收口要贴平天花格。这四样都确认过，我们才算完工。",
      intro: [
        "公布的价格包含人工与标准用量：放线与开孔、吊杆、最多 7 英尺保温铜管、最多 7 英尺电线、带实测坡度的排水管、水泵接线、抽真空、放冷媒与完整调试测试。",
        "机器本身不含，你买我们装。拆机单独计费，包含收冷媒、干净断开管路、从吊杆卸下机器，并把开孔复原让天花格能装回。",
      ],
      priceTitle: "卡式机安装与拆机价格",
      priceNote: "每台、以马币计，仅人工。超出用量的铜管、电缆、线槽与天花板改动，开工前先报价。",
      scopeTitle: "安装包含什么",
      scopeIntro: "卡式机安装既是天花板工程也是空调工程，下面的顺序和材料一样重要。",
      scope: [
        { title: "放线开孔", body: "按天花格放线定位，让面板收口方正；开口切得整齐，四周做支撑，不留下垂的天花板。" },
        { title: "吊杆与水平", body: "螺杆按深度固定，机器两个方向都校平——差几毫米就会在面板上看出来，也会让水盘积水。" },
        { title: "排水要有实测坡度", body: "排水管以连续坡度铺设，封天花前用水试流。做不到自然坡度时，加装冷凝水泵才是诚实的答案，且必须安装前谈定。" },
        { title: "管路、电线与水泵", body: "铜管、保温、连接线与水泵接线在标准用量内完成，做好保护与整理，穿墙处密封。" },
        { title: "抽真空、调试、交付", body: "抽真空、放冷媒、运行测量：风量、温差、带负载排水与电气读数；面板与天花格齐平后才离开。" },
      ],
      excludedTitle: "卡式机安装价格不包含",
      excluded: [
        "卡式机机器本身——不含供货。",
        "超出标准用量的铜管、电缆、线槽或排水管。",
        "开孔以外的天花工程：新龙骨、结构支撑、批灰或油漆。",
        "高天花板或难处理位置所需的脚手架、吊篮或电梯安排。",
      ],
      stepsTitle: "安装当天流程",
      steps: [
        { title: "勘查与确认", body: "位置、天花格对齐、排水走向、是否需要水泵与电源点，开孔前全部确认。" },
        { title: "吊装与接管", body: "开孔、固定吊杆、机器吊平，管路、排水与电线在用量内完成。" },
        { title: "抽真空放冷媒", body: "抽真空并释放，打开阀门，启动检查噪音与排水。" },
        { title: "调试交付", body: "记录风量、温差、带负载排水与电气读数；面板与天花格齐平。" },
      ],
      guidanceTitle: "两个日后会让你多花钱的决定",
      guidance: [
        "第一是排水。排水走平的卡式机能用一阵子，然后弄脏天花板；路线实现不了坡度，就在安装时装水泵，而不是等第一次漏水之后。",
        "第二是天花板本身。开口四周不做支撑会下垂，天花格不方正，即使机器水平，面板看起来也是歪的。第一次就做对更便宜。",
      ],
      faqTitle: "卡式机安装常见问题",
      faqs: [
        { question: "卡式机安装多少钱？", answer: "1.0–1.5 HP RM 390、2.0–2.5 HP RM 450、3.0–3.5 HP RM 520、4.0–4.5 HP RM 580、5.0–6.0 HP RM 650，仅人工，含开孔、吊杆、用量内管路、排水、抽真空与调试。" },
        { question: "机器包含在内吗？", answer: "不含。你买机器我们安装，硬件不加价，机器保修仍在你名下。" },
        { question: "拆机多少钱？", answer: "1.0–2.5 HP RM 200、3.0–4.5 HP RM 280、5.0–6.0 HP RM 350。先收回冷媒，机器可搬到别处再装。" },
        { question: "繁忙办公室里能做吗？", answer: "可以，但要安排。我们分区施工、保护地面，也能安排在打烊后或周末，让人上班前天花已经复原。" },
        { question: "会更换天花板吗？", answer: "我们只负责取下并装回。板破了或本来就坏，我们会说明——提供新板与龙骨属于天花工程，另行报价。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "卡式机专区", key: "cassetteServicing" },
        { label: "安装（通用）", key: "installation" },
        { label: "卡式机化学清洗", key: "cassetteWash" },
        { label: "价目表", key: "pricing" },
        { label: "服务地区", key: "serviceAreas" },
        { label: "联系我们", key: "contact" },
      ],
      bookCta: "预约卡式机安装",
      quoteCta: "索取报价",
      backToHub: "全部卡式机服务",
    },
  },
};
