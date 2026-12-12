import type { Locale } from "@/lib/i18n/config";
import type { UnitServiceCopy, UnitServiceKey } from "./unit-services";

/**
 * Wall-mounted service pages — basic servicing, chemical wash, chemical
 * overhaul, installation and dismantling. Wall-specific throughout: the indoor
 * fan-coil on the wall, the condenser on the ledge, the drain run down the wall.
 */

export const wallServiceCopy: Record<UnitServiceKey, Record<Locale, UnitServiceCopy>> = {
  basic: {
    en: {
      navLabel: "Basic servicing",
      title: "Wall-Mounted Basic Servicing from RM 120",
      description:
        "Wall-mounted basic servicing from RM 120: filters, blower, drain pan, coil rinse and electrical readings, in 45–90 minutes, confirmed in writing before we start.",
      eyebrow: "Wall-mounted · basic servicing",
      h1: "Wall-mounted basic servicing, from RM 120",
      lead:
        "A basic service is the routine visit that keeps a wall unit running clean between chemical washes: filters and blower cleaned, both coils rinsed, the drain proven, and the electrical readings recorded so you know what the machine is doing.",
      intro: [
        "This is the visit we recommend every six months for a bedroom unit, and every three to four months for a unit in a kitchen, a dusty renovation or a shop that keeps its doors open. It is deliberately a maintenance job rather than a deep clean: it removes the dust that is sitting on the surfaces, checks the parts that fail quietly, and tells you honestly whether the coil has reached the point where washing is no longer enough.",
        "Because it is not a dismantling job, a basic service costs the least of the four services and takes the least time on site. It is also the visit where most faults are caught before they become repairs — a capacitor on its way out, a drain that has started to slow, a gas pressure that has drifted.",
      ],
      priceTitle: "Basic servicing price by capacity",
      priceNote:
        "Per unit, one visit, Ringgit Malaysia. The same approved rows the pricing page and our quotations use.",
      scopeTitle: "What the technician does",
      scopeIntro:
        "Fifteen to twenty minutes of this visit happen before any water is used, because the readings at the start are what the report is measured against.",
      scope: [
        {
          title: "Filters and blower",
          body:
            "Filters are removed and washed, the blower wheel and housing are cleaned of the compacted dust that builds up behind them, and airflow is checked at the outlet before and after. A whistle or a weak throw usually disappears at this point.",
        },
        {
          title: "Both coils, rinsed",
          body:
            "The indoor evaporator and the outdoor condenser are rinsed — the indoor from the front, the outdoor from the inside out — and the fins are checked for bending and for the grey film that means oil or grease is present and a chemical wash is the right next step.",
        },
        {
          title: "Drain pan and drain line",
          body:
            "The pan is cleared, the drain is blown through and then tested with water so the fall is proven rather than assumed. On a high-rise where the unit drains into a common line we check the run we can reach and tell you when the blockage is beyond it.",
        },
        {
          title: "Electrical readings",
          body:
            "Running current, capacitor condition, isolator and interconnecting cable are checked against the machine's rating, and the gas pressure is read at the service port. These are recorded on the job sheet, not estimated.",
        },
        {
          title: "Test and report",
          body:
            "The unit runs a full cooling cycle, the drain is re-checked under load and the temperature split across the coil is measured. If the split is poor after a clean, we say so and price the next step instead of calling the job done.",
        },
      ],
      excludedTitle: "Not included in a basic service",
      excluded: [
        "Chemical cleaning of the coil — that is the chemical wash, and it is priced separately.",
        "Refrigerant — leak-checked first, then charged per PSI actually used.",
        "Parts — capacitor, motor, PCB or compressor, quoted before ordering.",
        "Installation, dismantling, relocation or any building work.",
      ],
      stepsTitle: "How the visit runs",
      steps: [
        { title: "Confirm the unit", body: "Capacity band, how many units, address and date — price confirmed in writing before we travel." },
        { title: "Record the starting point", body: "Cooling, noise, drainage and electrical readings are noted before anything is touched." },
        { title: "Clean and check", body: "Filters, blower, both coils and the drain, then the electrical checks. One unit takes 45–90 minutes." },
        { title: "Test and hand over", body: "Full cycle, drain under load, temperature split measured, readings left with you." },
      ],
      guidanceTitle: "When a basic service is enough — and when it is not",
      guidance: [
        "Book a basic service if the unit still cools well, the airflow is reasonable and nothing is dripping: you are maintaining a machine that is working. Book it every six months for a bedroom and every three to four months for heavier use.",
        "It is not enough when the coil has a bonded layer that rinsing will not shift, when the unit smells musty within weeks of a clean, or when airflow stays weak after the blower is cleaned. In those cases the correct job is a chemical wash, and we will say so rather than take the money for a service that cannot fix it.",
      ],
      faqTitle: "Basic servicing questions",
      faqs: [
        {
          question: "How much is a wall-mounted basic service?",
          answer:
            "RM 120 for 1.0–1.5 HP, RM 140 for 2.0–2.5 HP and RM 170 for 3.0–3.5 HP, per unit for one visit. Five to nine units take 5% off each band, ten to nineteen take 10%, twenty to forty-nine take 15%, fifty to ninety-nine take 20% and from a hundred units 25% with a written quotation confirming the job.",
        },
        {
          question: "How long does it take?",
          answer:
            "45–90 minutes per wall unit, depending on capacity and access. A unit above a staircase or behind furniture takes longer; we tell you before starting if the access changes the time.",
        },
        {
          question: "What is the difference between basic servicing and a chemical wash?",
          answer:
            "A basic service cleans what rinsing reaches — filters, blower, both coil faces, the drain pan. A chemical wash treats the coil with a coil-safe cleaner and flushes the loosened dirt out through the drain, which is what removes the layer that has bonded to the fins.",
        },
        {
          question: "Will a basic service fix a unit that is not cold?",
          answer:
            "Sometimes — a blocked filter or a filthy blower can halve airflow on its own. If the temperature split is still poor after the clean, the cause is elsewhere (gas, coil, compressor) and we quote the diagnosis instead of repeating the service.",
        },
        {
          question: "Do you service several wall units in one visit?",
          answer:
            "Yes, and it is cheaper than separate visits. Mixed capacities are charged on their own row — a 1.0–1.5 HP unit is never charged the 2.0–2.5 HP rate.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Wall-mounted hub", key: "wallMountServicing" },
        { label: "Wall-mounted chemical wash", key: "wallWash" },
        { label: "Wall-mounted overhaul", key: "wallOverhaul" },
        { label: "Wall-mounted installation", key: "wallInstall" },
        { label: "General servicing page", key: "servicing" },
        { label: "Price list", key: "pricing" },
      ],
      bookCta: "Book a basic service",
      quoteCta: "Request a quotation",
      backToHub: "All wall-mounted services",
    },
    ms: {
      navLabel: "Servis asas",
      title: "Servis Asas Unit Dinding dari RM 120",
      description:
        "Servis asas unit dinding dari RM 120: penapis, blower, dulang takungan, bilasan gegelung dan bacaan elektrik, dalam 45–90 minit, disahkan secara bertulis.",
      eyebrow: "Unit dinding · servis asas",
      h1: "Servis asas unit dinding, dari RM 120",
      lead:
        "Servis asas ialah lawatan rutin yang memastikan unit dinding kekal bersih di antara cuci kimia: penapis dan blower dicuci, kedua-dua gegelung dibilas, saliran dibuktikan, dan bacaan elektrik direkodkan.",
      intro: [
        "Inilah lawatan yang kami syorkan setiap enam bulan untuk bilik tidur, dan setiap tiga hingga empat bulan untuk dapur, ruang yang baru diubah suai atau kedai yang pintunya sentiasa terbuka. Ia kerja penyelenggaraan, bukan cucian mendalam: ia membuang habuk di permukaan, memeriksa bahagian yang rosak secara senyap, dan memberitahu dengan jujur sama ada gegelung sudah sampai ke tahap perlu dicuci kimia.",
        "Kerana ia bukan kerja menanggalkan unit, servis asas paling murah dan paling singkat antara empat servis. Di sinilah juga kebanyakan kerosakan dikesan awal — kapasitor yang hampir rosak, saliran yang mula perlahan, tekanan gas yang berubah.",
      ],
      priceTitle: "Harga servis asas mengikut kapasiti",
      priceNote:
        "Seunit, satu lawatan, Ringgit Malaysia. Baris yang sama diluluskan dan digunakan oleh halaman harga serta sebut harga kami.",
      scopeTitle: "Apa yang juruteknik lakukan",
      scopeIntro:
        "Lima belas hingga dua puluh minit pertama berlaku sebelum air digunakan, kerana bacaan awal itulah yang menjadi asas laporan.",
      scope: [
        { title: "Penapis dan blower", body: "Penapis ditanggalkan dan dicuci, roda blower serta perumahnya dibersihkan daripada habuk padat, dan aliran udara diperiksa sebelum dan selepas. Bunyi siulan atau hembusan lemah biasanya hilang di sini." },
        { title: "Kedua-dua gegelung dibilas", body: "Gegelung dalam dan kondenser luar dibilas — dalam dari hadapan, luar dari dalam ke luar — dan siripnya diperiksa. Lapisan kelabu berminyak bermakna cuci kimia ialah langkah seterusnya." },
        { title: "Dulang dan saluran air", body: "Dulang dibersihkan, saluran dihembus dan diuji dengan air supaya kecerunannya terbukti. Di bangunan tinggi, laluan yang tidak dapat dicapai kami nyatakan terus." },
        { title: "Bacaan elektrik", body: "Arus berjalan, keadaan kapasitor, isolator dan kabel dibandingkan dengan spesifikasi mesin, dan tekanan gas dibaca pada port servis. Semuanya direkod, bukan diagak." },
        { title: "Uji dan lapor", body: "Unit dijalankan satu kitaran penuh, saliran diuji semula di bawah beban, dan perbezaan suhu diukur. Jika perbezaan masih lemah selepas dicuci, kami beritahu dan sebut harga langkah seterusnya." },
      ],
      excludedTitle: "Tidak termasuk dalam servis asas",
      excluded: [
        "Cucian kimia gegelung — itu cuci kimia, disebut harga berasingan.",
        "Gas penyejuk — periksa kebocoran dahulu, kemudian caj mengikut PSI digunakan.",
        "Alat ganti — kapasitor, motor, PCB atau kompresor, disebut harga sebelum dipesan.",
        "Pemasangan, tanggal unit, pindah atau kerja bangunan.",
      ],
      stepsTitle: "Cara lawatan berjalan",
      steps: [
        { title: "Sahkan unit", body: "Kelas kapasiti, bilangan unit, alamat dan tarikh — harga disahkan secara bertulis sebelum bertolak." },
        { title: "Rekod keadaan awal", body: "Kesejukan, bunyi, saliran dan bacaan elektrik dicatat sebelum kerja bermula." },
        { title: "Cuci dan periksa", body: "Penapis, blower, kedua-dua gegelung dan saliran, kemudian pemeriksaan elektrik. Satu unit 45–90 minit." },
        { title: "Uji dan serah", body: "Kitaran penuh, saliran di bawah beban, perbezaan suhu diukur, bacaan diserahkan kepada anda." },
      ],
      guidanceTitle: "Bila servis asas mencukupi — dan bila tidak",
      guidance: [
        "Tempah servis asas jika unit masih sejuk dengan baik, aliran udara munasabah dan tiada titisan: anda menyelenggara mesin yang berfungsi. Setiap enam bulan untuk bilik tidur, setiap tiga hingga empat bulan untuk penggunaan berat.",
        "Ia tidak mencukupi apabila gegelung sudah bertakung lapisan yang tidak hilang dengan bilasan, apabila unit berbau hapak dalam beberapa minggu selepas dicuci, atau apabila aliran udara kekal lemah selepas blower dibersihkan. Ketika itu kerja yang betul ialah cuci kimia, dan kami akan beritahu terus.",
      ],
      faqTitle: "Soalan servis asas",
      faqs: [
        { question: "Berapa kos servis asas unit dinding?", answer: "RM 120 untuk 1.0–1.5 HP, RM 140 untuk 2.0–2.5 HP dan RM 170 untuk 3.0–3.5 HP, seunit untuk satu lawatan. Lima hingga sembilan unit diskaun 5%, sepuluh hingga sembilan belas 10%, dua puluh hingga empat puluh sembilan 15%, lima puluh hingga sembilan puluh sembilan 20%, dan dari seratus unit 25% dengan sebut harga bertulis mengesahkan kerja." },
        { question: "Berapa lama ia mengambil masa?", answer: "45–90 minit seunit, bergantung pada kapasiti dan akses. Unit di atas tangga atau di sebalik perabot lebih lama; kami beritahu sebelum bermula." },
        { question: "Apa beza servis asas dan cuci kimia?", answer: "Servis asas membersihkan apa yang dicapai oleh bilasan: penapis, blower, kedua-dua permukaan gegelung, dulang. Cuci kimia merawat gegelung dengan pencuci selamat gegelung dan menyalirkan kotoran keluar melalui saluran." },
        { question: "Adakah servis asas membaiki unit yang tidak sejuk?", answer: "Kadang-kadang — penapis tersumbat atau blower kotor boleh mengurangkan aliran udara separuh. Jika perbezaan suhu masih lemah selepas dicuci, puncanya di tempat lain (gas, gegelung, kompresor) dan kami sebut harga diagnosis." },
        { question: "Boleh servis beberapa unit dalam satu lawatan?", answer: "Boleh, dan lebih murah. Kapasiti bercampur dicaj pada barisnya sendiri — unit 1.0–1.5 HP tidak pernah dicaj kadar 2.0–2.5 HP." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab unit dinding", key: "wallMountServicing" },
        { label: "Cuci kimia unit dinding", key: "wallWash" },
        { label: "Overhaul unit dinding", key: "wallOverhaul" },
        { label: "Pemasangan unit dinding", key: "wallInstall" },
        { label: "Halaman servis biasa", key: "servicing" },
        { label: "Senarai harga", key: "pricing" },
      ],
      bookCta: "Tempah servis asas",
      quoteCta: "Minta sebut harga",
      backToHub: "Semua servis unit dinding",
    },
    zh: {
      navLabel: "常规保养",
      title: "壁挂机常规保养 RM 120 起",
      description:
        "壁挂机常规保养 RM 120 起：滤网、风轮、水盘、盘管冲洗与电气读数，45–90 分钟上门，动工前书面确认价格。",
      eyebrow: "壁挂机 · 常规保养",
      h1: "壁挂机常规保养，RM 120 起",
      lead:
        "常规保养是让壁挂机在两次化学清洗之间保持干净的例行上门：洗滤网与风轮、冲洗两侧盘管、实测排水，并记录电气读数，让你知道机器现在的状态。",
      intro: [
        "卧室我们建议每六个月做一次；厨房、刚装修的空间或整天开门的店铺，每三到四个月一次。它是保养而不是深度清洗：清掉附在表面的灰尘，检查那些会悄悄失效的部件，并如实告诉你盘管是否已经到了“再洗也解决不了”的程度。",
        "因为不用拆机，它是四项服务里最便宜、占用时间最短的一项。很多故障也是在这一步被发现的——即将失效的电容、开始变慢的排水、已经偏移的冷媒压力。",
      ],
      priceTitle: "常规保养价格（按匹数）",
      priceNote: "每台、每次上门，以马币计。与价目表和书面报价使用同一批已核准的价格行。",
      scopeTitle: "技师实际会做什么",
      scopeIntro: "前十五到二十分钟不动水，因为开头的读数才是报告的比对基准。",
      scope: [
        { title: "滤网与风轮", body: "拆下清洗滤网，清除风轮与风壳内压实的灰尘，并在清洗前后各测一次出风量。哨声或风弱通常在这一步消失。" },
        { title: "两侧盘管冲洗", body: "室内蒸发器与室外冷凝器都冲洗——室内由正面，室外由内向外——并检查翅片倒伏与那层灰膜。出现油膜就意味着下一步该做化学清洗。" },
        { title: "水盘与排水管", body: "清理水盘，吹通排水管并用水试流，确认坡度真实有效。高楼共用立管的场所，不可及段的堵塞我们会直接说明。" },
        { title: "电气读数", body: "运行电流、电容状态、隔离开关与连接线对照铭牌检查，冷媒压力在检修口读取。全部记录在工单上，不靠估计。" },
        { title: "测试与交付", body: "完整跑一个制冷循环，带负载复核排水，测量盘管温差。清洗后温差仍差，我们会说明并报下一步的价格。" },
      ],
      excludedTitle: "常规保养不包含",
      excluded: [
        "盘管化学清洗——那是化学清洗项目，单独报价。",
        "冷媒——先查漏，再按实际使用的 PSI 计费。",
        "零件——电容、电机、电路板或压缩机，订购前报价。",
        "安装、拆机、移机或任何建筑装修工程。",
      ],
      stepsTitle: "上门流程",
      steps: [
        { title: "确认机器", body: "匹数段、台数、地址和日期——出发前把价格书面确认。" },
        { title: "记录起点", body: "动手前先记下制冷、噪音、排水与电气读数。" },
        { title: "清洗与检查", body: "滤网、风轮、两侧盘管、排水，然后电气检查。一台约 45–90 分钟。" },
        { title: "测试交付", body: "完整循环、带负载试排水、测量温差，读数留给你。" },
      ],
      guidanceTitle: "什么时候常规保养够用，什么时候不够",
      guidance: [
        "机器还冷、风量正常、没有滴水，就做常规保养——你是在维护一台正常的机器。卧室每六个月，使用强度高的场所每三到四个月。",
        "如果盘管上已结了冲洗洗不掉的垢层，清洗后几周又出现霉味，或风轮洗干净后风量仍然很弱，常规保养就不够了。这时正确的工作是化学清洗，我们会直接说明，而不是收一次解决不了问题的费用。",
      ],
      faqTitle: "常规保养常见问题",
      faqs: [
        { question: "壁挂机常规保养多少钱？", answer: "1.0–1.5 HP RM 120、2.0–2.5 HP RM 140、3.0–3.5 HP RM 170，每台每次上门。5–9 台各段减 5%，10–19 台减 10%，20–49 台减 15%，50–99 台减 20%，100 台起 25% 并以书面报价确认。" },
        { question: "需要多长时间？", answer: "每台 45–90 分钟，视匹数与进出条件。楼梯上方或被家具挡住的机器更久；会影响到时间，我们开工前先说明。" },
        { question: "常规保养和化学清洗的差别？", answer: "常规保养清洗冲洗能达到的地方：滤网、风轮、盘管两面和水盘。化学清洗用药剂处理盘管，并把松脱的污垢随排水冲走，去除已经附着在翅片上的那层垢。" },
        { question: "不冷的机器做常规保养能修好吗？", answer: "有时可以——滤网堵塞或风轮太脏本身就能让风量减半。清洗后温差仍然很差，问题就在别处（冷媒、盘管、压缩机），我们会报检查价格，而不是重复保养。" },
        { question: "一次上门可以做多台吗？", answer: "可以，比分次更便宜。混合匹数各按自己的价格行计算——1.0–1.5 HP 不会按 2.0–2.5 HP 的价格收费。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "壁挂机专区", key: "wallMountServicing" },
        { label: "壁挂机化学清洗", key: "wallWash" },
        { label: "壁挂机化学大修", key: "wallOverhaul" },
        { label: "壁挂机安装与拆机", key: "wallInstall" },
        { label: "常规保养（通用）", key: "servicing" },
        { label: "价目表", key: "pricing" },
      ],
      bookCta: "预约常规保养",
      quoteCta: "索取报价",
      backToHub: "全部壁挂机服务",
    },
  },

  wash: {
    en: {
      navLabel: "Chemical wash",
      title: "Wall-Mounted Chemical Wash from RM 160",
      description:
        "Wall-mounted chemical wash from RM 160: coil-safe chemical treatment of the indoor coil, blower and drain pan flushed, outdoor coil degreased, drainage proven.",
      eyebrow: "Wall-mounted · chemical wash",
      h1: "Wall-mounted chemical wash, from RM 160",
      lead:
        "A chemical wash is the deep clean that removes what rinsing cannot: the layer of dirt, oil and biofilm bonded to the coil and blower. It is a two to three hour job per wall unit, and it is the service that restores cooling when a routine visit has stopped helping.",
      intro: [
        "Most wall units in Kuala Lumpur do not fail suddenly. They cool a little less each season while the coil builds a mat of dust that traps moisture, and that moisture grows the smell people describe as musty. A wash treats the coil with a cleaner that lifts the layer, flushes it out through the drain, and cleans the blower and pan properly so the dirt does not simply move somewhere else.",
        "It is not the same as an overhaul. A wash is done with the unit on the wall; an overhaul takes the unit off. If the coil is physically accessible from the front and the drain is clear, a wash is usually the right and cheaper answer — we will tell you when it is not.",
      ],
      priceTitle: "Chemical wash price by capacity",
      priceNote: "Per unit, one visit, Ringgit Malaysia. Approved rows only — no surcharge appears on the day.",
      scopeTitle: "What a chemical wash includes",
      scopeIntro:
        "The difference between a wash and a service is time and chemistry: the coil is wetted, treated, dwelled and flushed rather than rinsed.",
      scope: [
        {
          title: "Indoor coil, chemically treated",
          body:
            "The evaporator is treated with a coil-safe cleaner, allowed to dwell, then flushed until the water runs clear. The coil is checked for bent fins and cleaned from the accessible face; the casing and drain tray are protected throughout.",
        },
        {
          title: "Blower wheel and housing",
          body:
            "The blower is the part a rinse never reaches properly. The wheel is cleaned blade by blade and the housing wiped out, which is what brings the airflow and the noise back to where they should be.",
        },
        {
          title: "Drain pan and drain line, flushed",
          body:
            "The pan is scrubbed and flushed, and the drain is blown through and then tested with water. The biofilm that causes the two-in-the-morning drip is removed, not just loosened.",
        },
        {
          title: "Outdoor condenser, degreased",
          body:
            "The outdoor coil is cleaned from the inside out with the correct cleaner for its condition, and the fan and casing are checked while it is open. A clean condenser is what lets the compressor run at a normal temperature.",
        },
        {
          title: "Reassembly, airflow and temperature test",
          body:
            "Everything goes back, the unit runs a full cycle, airflow is compared with the reading taken at the start, the drain is re-tested under load and the temperature split across the coil is measured and written down.",
        },
      ],
      excludedTitle: "Not included in a chemical wash",
      excluded: [
        "Taking the unit off the wall — that is the overhaul, priced separately.",
        "Refrigerant and any leak repair — leak-checked first, charged per PSI used.",
        "Parts such as a capacitor, fan motor or PCB.",
        "Ceiling, duct, piping or building work beyond the unit itself.",
      ],
      stepsTitle: "How a wash runs",
      steps: [
        { title: "Protect the room", body: "Floor sheets and covers go down before the casing is opened; furniture is moved clear." },
        { title: "Treat and dwell", body: "Coil is wetted with a coil-safe cleaner and left to work — this dwell time is why a wash cannot be rushed." },
        { title: "Flush and clean", body: "Coil flushed until clear, blower cleaned, pan scrubbed, drain blown and tested, outdoor coil cleaned." },
        { title: "Test and record", body: "Full cycle, airflow comparison, drain under load, temperature split. Two to three hours per wall unit." },
      ],
      guidanceTitle: "Signs you need a wash rather than a service",
      guidance: [
        "Musty smell that returns within weeks of a service, cooling that is noticeably weaker than last year, water marks or a slow drip at the drain, and a visible grey film on the coil are the four reliable signs. Any one of them means a rinse will not be enough.",
        "If the unit has had two washes in a year and still loads up quickly, the cause is usually outside the machine — a kitchen, a renovation, or a filter that is never washed between visits. We will say that plainly instead of selling a third wash.",
      ],
      faqTitle: "Chemical wash questions",
      faqs: [
        {
          question: "How much is a wall-mounted chemical wash?",
          answer:
            "RM 160 for 1.0–1.5 HP, RM 210 for 2.0–2.5 HP and RM 250 for 3.0–3.5 HP, per unit for one visit. The same quantity ladder carries on: 15% at 20–49 units, 20% at 50–99 and 25% from 100, with a written quotation confirming the job.",
        },
        {
          question: "How long does a wash take?",
          answer:
            "Two to three hours per wall unit. The coil cleaner needs dwell time before it can be flushed, and that is most of the difference between a wash and a 45–90 minute service.",
        },
        {
          question: "Does the unit need to come off the wall?",
          answer:
            "No. A chemical wash is done in place from the accessible face. If the coil cannot be cleaned properly in place — heavily soiled on the rear face, or split from years of neglect — the correct job is an overhaul, and we will tell you before starting.",
        },
        {
          question: "Will a chemical wash stop the smell?",
          answer:
            "It removes the biofilm and the dirt that hold the moisture the smell comes from, and cleans the blower and pan where mould actually grows. If the smell returns, the cause is usually drainage or humidity rather than the wash itself.",
        },
        {
          question: "Can I wash a unit that has never been serviced?",
          answer:
            "Yes, that is exactly when a wash earns its price. We will flag anything the years of dirt have hidden — a corroded pan, a failing capacitor — rather than washing over it.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Wall-mounted hub", key: "wallMountServicing" },
        { label: "Wall-mounted basic servicing", key: "wallBasic" },
        { label: "Wall-mounted overhaul", key: "wallOverhaul" },
        { label: "General chemical wash page", key: "chemicalWash" },
        { label: "Not cooling? Start here", key: "notCooling" },
        { label: "Price list", key: "pricing" },
      ],
      bookCta: "Book a chemical wash",
      quoteCta: "Request a quotation",
      backToHub: "All wall-mounted services",
    },
    ms: {
      navLabel: "Cuci kimia",
      title: "Cuci Kimia Unit Dinding dari RM 160",
      description:
        "Cuci kimia unit dinding dari RM 160: rawatan kimia selamat gegelung pada gegelung dalam, blower dan dulang dibilas, kondenser luar dinyahgris, saliran dibuktikan.",
      eyebrow: "Unit dinding · cuci kimia",
      h1: "Cuci kimia unit dinding, dari RM 160",
      lead:
        "Cuci kimia ialah cucian mendalam yang membuang apa yang tidak hilang dengan bilasan: lapisan habuk, minyak dan biofilem yang melekat pada gegelung dan blower. Ia mengambil dua hingga tiga jam seunit, dan inilah servis yang memulihkan kesejukan apabila servis biasa tidak lagi membantu.",
      intro: [
        "Kebanyakan unit dinding di Kuala Lumpur tidak rosak secara tiba-tiba. Kesejukannya berkurangan sedikit setiap musim sementara gegelung mengumpul habuk yang memerangkap kelembapan, dan kelembapan itulah yang menumbuhkan bau hapak. Cuci kimia merawat gegelung dengan pencuci yang mengangkat lapisan itu, menyalirkannya keluar melalui saluran, dan membersihkan blower serta dulang dengan betul.",
        "Ia bukan overhaul. Cuci kimia dibuat dengan unit masih di dinding; overhaul menanggalkan unit. Jika gegelung boleh dicapai dari hadapan dan saliran lancar, cuci kimia biasanya jawapan yang betul dan lebih murah — kami akan beritahu jika sebaliknya.",
      ],
      priceTitle: "Harga cuci kimia mengikut kapasiti",
      priceNote: "Seunit, satu lawatan, Ringgit Malaysia. Baris diluluskan sahaja — tiada caj tambahan pada hari kerja.",
      scopeTitle: "Apa yang termasuk dalam cuci kimia",
      scopeIntro:
        "Beza antara cuci kimia dan servis ialah masa dan bahan kimia: gegelung dibasahi, dirawat, dibiarkan bertindak dan dibilas, bukan sekadar dibilas.",
      scope: [
        { title: "Gegelung dalam dirawat kimia", body: "Penyejat dirawat dengan pencuci selamat gegelung, dibiarkan bertindak, kemudian dibilas sehingga air jernih. Sirip diperiksa dan selongsong serta dulang dilindungi sepanjang kerja." },
        { title: "Roda blower dan perumah", body: "Blower ialah bahagian yang tidak dicapai oleh bilasan. Roda dibersihkan bilah demi bilah dan perumahnya dilap, yang memulihkan aliran udara dan bunyi." },
        { title: "Dulang dan saluran dibilas", body: "Dulang digosok dan dibilas, saluran dihembus dan diuji dengan air. Biofilem penyebab titisan pukul dua pagi dibuang, bukan sekadar dilonggarkan." },
        { title: "Kondenser luar dinyahgris", body: "Gegelung luar dibersihkan dari dalam ke luar dengan pencuci yang sesuai, dan kipas serta selongsong diperiksa. Kondenser bersih membolehkan kompresor berjalan pada suhu normal." },
        { title: "Pasang semula, uji aliran dan suhu", body: "Semua dipasang semula, unit dijalankan satu kitaran penuh, aliran udara dibandingkan dengan bacaan awal, saliran diuji semula di bawah beban, dan perbezaan suhu direkodkan." },
      ],
      excludedTitle: "Tidak termasuk dalam cuci kimia",
      excluded: [
        "Menanggalkan unit dari dinding — itu overhaul, disebut harga berasingan.",
        "Gas penyejuk dan pembaikan kebocoran — periksa dahulu, caj mengikut PSI.",
        "Alat ganti seperti kapasitor, motor kipas atau PCB.",
        "Kerja siling, saluran, paip atau bangunan di luar unit.",
      ],
      stepsTitle: "Cara cuci kimia berjalan",
      steps: [
        { title: "Lindungi ruang", body: "Lembaran lantai dan penutup dipasang sebelum selongsong dibuka; perabot dialihkan." },
        { title: "Rawat dan biarkan bertindak", body: "Gegelung dibasahi pencuci selamat gegelung dan dibiarkan bertindak — masa inilah yang membuat cuci kimia tidak boleh dipercepatkan." },
        { title: "Bilas dan cuci", body: "Gegelung dibilas hingga jernih, blower dicuci, dulang digosok, saluran dihembus dan diuji, gegelung luar dicuci." },
        { title: "Uji dan rekod", body: "Kitaran penuh, perbandingan aliran udara, saliran di bawah beban, perbezaan suhu. Dua hingga tiga jam seunit." },
      ],
      guidanceTitle: "Tanda anda perlukan cuci kimia, bukan servis",
      guidance: [
        "Bau hapak yang kembali dalam beberapa minggu selepas servis, kesejukan yang jelas lebih lemah daripada tahun lalu, kesan air atau titisan perlahan pada saliran, dan filem kelabu pada gegelung — empat tanda yang boleh dipercayai.",
        "Jika unit sudah dicuci dua kali setahun dan masih cepat kotor, puncanya biasanya di luar mesin — dapur, pengubahsuaian, atau penapis yang tidak pernah dicuci antara lawatan. Kami akan beritahu terus, bukan menjual cucian ketiga.",
      ],
      faqTitle: "Soalan cuci kimia",
      faqs: [
        { question: "Berapa kos cuci kimia unit dinding?", answer: "RM 160 untuk 1.0–1.5 HP, RM 210 untuk 2.0–2.5 HP dan RM 250 untuk 3.0–3.5 HP, seunit untuk satu lawatan. Tangga kuantiti yang sama diteruskan: 15% pada 20–49 unit, 20% pada 50–99 dan 25% dari 100 unit, dengan sebut harga bertulis mengesahkan kerja." },
        { question: "Berapa lama ia mengambil masa?", answer: "Dua hingga tiga jam seunit. Pencuci gegelung perlu masa bertindak sebelum dibilas, dan itulah perbezaan utama dengan servis 45–90 minit." },
        { question: "Perlukah unit ditanggalkan dari dinding?", answer: "Tidak. Cuci kimia dibuat di tempat pada permukaan yang boleh dicapai. Jika gegelung tidak boleh dicuci dengan betul di tempat, kerja yang betul ialah overhaul, dan kami beritahu sebelum bermula." },
        { question: "Adakah cuci kimia menghilangkan bau?", answer: "Ia membuang biofilem dan habuk yang memerangkap kelembapan penyebab bau, serta membersihkan blower dan dulang tempat kulat tumbuh. Jika bau kembali, puncanya biasanya saliran atau kelembapan." },
        { question: "Boleh cuci unit yang tidak pernah diservis?", answer: "Boleh, dan itulah masanya cuci kimia paling berbaloi. Kami akan tandakan apa yang tersembunyi di sebalik habuk bertahun — dulang berkarat, kapasitor lemah — bukan menutupnya." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab unit dinding", key: "wallMountServicing" },
        { label: "Servis asas unit dinding", key: "wallBasic" },
        { label: "Overhaul unit dinding", key: "wallOverhaul" },
        { label: "Halaman cuci kimia", key: "chemicalWash" },
        { label: "Tidak sejuk? Mula di sini", key: "notCooling" },
        { label: "Senarai harga", key: "pricing" },
      ],
      bookCta: "Tempah cuci kimia",
      quoteCta: "Minta sebut harga",
      backToHub: "Semua servis unit dinding",
    },
    zh: {
      navLabel: "化学清洗",
      title: "壁挂机化学清洗 RM 160 起",
      description:
        "壁挂机化学清洗 RM 160 起：不伤盘管的药剂处理室内盘管，风轮与水盘冲洗，室外盘管去油，排水实测，2–3 小时上门。",
      eyebrow: "壁挂机 · 化学清洗",
      h1: "壁挂机化学清洗，RM 160 起",
      lead:
        "化学清洗是深度清洁，去除冲洗洗不掉的东西：附着在盘管与风轮上的灰尘、油膜与生物膜。每台需要两到三小时，也是常规保养已经帮不上忙时让制冷回到正常的那项服务。",
      intro: [
        "吉隆坡的壁挂机很少突然坏掉。它们每个季节冷一点，同时盘管积累一层会锁住水分的灰尘，而那层水分正是霉味的来源。化学清洗用药剂把这一层浮起、随排水冲走，并彻底清理风轮与水盘，让污垢不会只是换个地方待着。",
        "它和化学大修不同。化学清洗在机器挂在墙上的状态下进行；大修要把机器拆下来。盘管正面够得到、排水通畅时，清洗通常是对的选择，也更便宜——不够的时候我们会直接说。",
      ],
      priceTitle: "化学清洗价格（按匹数）",
      priceNote: "每台、每次上门，以马币计。只展示已核准的价格行——当天不会加收费用。",
      scopeTitle: "化学清洗包含什么",
      scopeIntro: "清洗与保养的差别在于时间与药剂：盘管要润湿、处理、静置、再冲洗，而不是直接冲洗。",
      scope: [
        { title: "室内盘管药剂处理", body: "用不伤盘管的清洁剂润湿蒸发器，静置后冲洗至水清。检查翅片倒伏，保护机壳与水盘，从可及面清洗。" },
        { title: "风轮与风壳", body: "风轮是冲洗永远到不了的位置。逐片清理风轮、擦净风壳，风量与噪音就是在这里恢复的。" },
        { title: "水盘与排水冲洗", body: "刷洗并冲洗水盘，吹通排水管后用水试流。造成凌晨滴水的生物膜被清除，而不只是被松动。" },
        { title: "室外冷凝器去油", body: "按实际脏污选择药剂，由内向外清洗室外盘管，同时检查风扇与外壳。干净的冷凝器让压缩机在正常温度下运行。" },
        { title: "复装、风量与温差测试", body: "全部装回，跑完整循环，把风量与开工读数对比，带负载复测排水，记录盘管温差。" },
      ],
      excludedTitle: "化学清洗不包含",
      excluded: [
        "把机器从墙上拆下——那是大修，单独报价。",
        "冷媒与查漏维修——先查漏，再按实际 PSI 计费。",
        "电容、风机电机或电路板等零件。",
        "机器以外的天花板、风管、管路或装修工程。",
      ],
      stepsTitle: "清洗流程",
      steps: [
        { title: "保护现场", body: "拆机壳前铺好地面保护，移开家具。" },
        { title: "处理与静置", body: "用不伤盘管的药剂润湿盘管并静置——这段等待就是化学清洗快不来的原因。" },
        { title: "冲洗与清洁", body: "盘管冲至水清，清理风轮，刷洗水盘，吹通并试排水，清洗室外盘管。" },
        { title: "测试与记录", body: "完整循环、风量对比、带负载试排水、温差测量。每台 2–3 小时。" },
      ],
      guidanceTitle: "该做化学清洗而不是常规保养的信号",
      guidance: [
        "保养后几周霉味又回来、冷度比去年明显变弱、排水口出现水痕或缓慢滴水、盘管上有肉眼可见的灰膜——这四个信号只要出现一个，光冲洗就不够了。",
        "如果一年洗了两次仍然很快积垢，问题通常在机器以外——厨房、装修，或两次上门之间从不洗滤网。我们会直接说明，而不是再卖第三次清洗。",
      ],
      faqTitle: "化学清洗常见问题",
      faqs: [
        { question: "壁挂机化学清洗多少钱？", answer: "1.0–1.5 HP RM 160、2.0–2.5 HP RM 210、3.0–3.5 HP RM 250，每台每次上门。同一条阶梯继续：20–49 台减 15%、50–99 台减 20%、100 台起 25%，并以书面报价确认。" },
        { question: "需要多长时间？", answer: "每台两到三小时。药剂需要静置时间才能冲洗，这就是它与 45–90 分钟常规保养的主要差别。" },
        { question: "要把机器拆下来吗？", answer: "不用。化学清洗在机器挂在墙上的状态下、从可及面进行。若盘管在位洗不干净（背面严重积垢或长年失养），正确做法是化学大修，我们会在开工前说明。" },
        { question: "化学清洗能去掉霉味吗？", answer: "它去除锁住水分的生物膜与污垢，并清理霉菌真正生长的风轮与水盘。若味道再回来，原因通常是排水或湿度，而不是这次清洗。" },
        { question: "从没保养过的机器能直接洗吗？", answer: "可以，而且这时清洗最值得。多年积垢遮住的东西——锈蚀的水盘、即将失效的电容——我们会标出来，而不是洗过就算。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "壁挂机专区", key: "wallMountServicing" },
        { label: "壁挂机常规保养", key: "wallBasic" },
        { label: "壁挂机化学大修", key: "wallOverhaul" },
        { label: "化学清洗（通用）", key: "chemicalWash" },
        { label: "不冷？从这里开始", key: "notCooling" },
        { label: "价目表", key: "pricing" },
      ],
      bookCta: "预约化学清洗",
      quoteCta: "索取报价",
      backToHub: "全部壁挂机服务",
    },
  },

  overhaul: {
    en: {
      navLabel: "Chemical overhaul",
      title: "Wall Chemical Overhaul 640/780/890",
      description:
        "Wall-mounted chemical overhaul at RM 640 / 780 / 890: the unit comes off the wall, the coil is cleaned front and back, the blower and pan are stripped, then it is reinstalled and tested.",
      eyebrow: "Wall-mounted · chemical overhaul",
      h1: "Wall-mounted chemical overhaul: the unit comes off the wall",
      lead:
        "An overhaul is the only service that reaches the back of the coil. The unit is dismantled, the evaporator is chemically cleaned on both faces, the blower and drain pan are stripped and cleaned, then everything is reinstalled, vacuumed and tested.",
      intro: [
        "It exists because a wash only reaches the front. Years of dust, cooking oil and moisture form a layer on the rear face that no amount of in-place cleaning will shift, and that layer is why some units never cool properly no matter how often they are washed. Taking the unit down is what makes the difference.",
        "The package price is published by capacity — RM 640, RM 780 and RM 890 for the three wall bands — and it is the approved figure for that whole combination: dismantling, chemical cleaning inside and out, and reinstallation with a full commissioning test. It is not the three jobs priced separately and added up.",
      ],
      priceTitle: "Overhaul package price by capacity",
      priceNote:
        "Per unit, one overhaul, Ringgit Malaysia. The published package figure already includes dismantling, the chemical clean and reinstallation.",
      scopeTitle: "What an overhaul involves",
      scopeIntro:
        "This is a half-day job per unit. The gas is pumped down before anything is disconnected, so nothing is vented to the atmosphere.",
      scope: [
        {
          title: "Pump down and dismantle",
          body:
            "Refrigerant is pumped back into the outdoor unit and the valves are closed before the pipes are disconnected. The indoor unit comes off its bracket, the drain is capped and the wall is protected.",
        },
        {
          title: "Coil cleaned on both faces",
          body:
            "With the unit off the wall the evaporator is cleaned front and back — the part a wash cannot reach — and the fin pack is inspected for corrosion or crushing that would explain poor heat transfer.",
        },
        {
          title: "Blower, casing and drain pan stripped",
          body:
            "The blower wheel comes out for a proper clean, the casing is washed, the pan is scrubbed and its spigot cleared. This is where persistent smells and slow drains are actually fixed.",
        },
        {
          title: "Reinstall, vacuum and commission",
          body:
            "The unit goes back on its bracket, the pipework is reconnected, the system is vacuumed, gas is released and the unit is run and measured — airflow, temperature split, drain under load and electrical readings.",
        },
        {
          title: "Written report",
          body:
            "You get the readings before and after, anything that has deteriorated (bracket, insulation, drain hose) stated plainly, and a price for it if you want it done.",
        },
      ],
      excludedTitle: "Not included in the overhaul price",
      excluded: [
        "Refrigerant top-up — the system keeps its own gas; a top-up is leak-checked and charged per PSI.",
        "Pipe, bracket or drain-hose replacement if the existing ones have failed.",
        "Parts such as the capacitor, fan motor, PCB or compressor.",
        "Wall, ceiling or painting work around the unit.",
      ],
      stepsTitle: "How overhaul day runs",
      steps: [
        { title: "Assess on site", body: "We confirm the unit can be safely removed and that the pipework has enough slack to reconnect without new copper." },
        { title: "Pump down and remove", body: "Gas is pumped into the condenser, valves closed, unit taken down and the wall protected." },
        { title: "Clean everything", body: "Coil both faces, blower out, casing washed, pan scrubbed. This is the slow part of the job." },
        { title: "Refit and test", body: "Reinstall, vacuum, release gas, run and measure. Half a day per unit in most cases." },
      ],
      guidanceTitle: "Overhaul or wash?",
      guidance: [
        "Choose an overhaul when the unit has been washed at least once and still underperforms, when the smell survives a wash, when the coil looks matted on the side you cannot see, or when the machine has run for five years or more without ever coming off the wall.",
        "Choose a wash when the unit is still cooling well and simply needs its annual deep clean. We will not sell you an overhaul for a machine that only needs a wash — the diagnosis is made on the temperature split and what the coil looks like, not on the invoice value.",
      ],
      faqTitle: "Overhaul questions",
      faqs: [
        {
          question: "How much does a wall-mounted overhaul cost?",
          answer:
            "RM 640 for 1.0–1.5 HP, RM 780 for 2.0–2.5 HP and RM 890 for 3.0–3.5 HP. That is the approved package price for dismantling, chemical cleaning of both coil faces, and reinstallation with commissioning.",
        },
        {
          question: "How long does it take?",
          answer:
            "Half a day per unit in most cases. The cleaning itself is the longest part; pump-down, removal and reinstallation add the rest.",
        },
        {
          question: "Will I lose my gas?",
          answer:
            "No. The refrigerant is pumped into the outdoor unit and the valves are closed before disconnection, then released again after the system is vacuumed. Nothing is vented to the atmosphere.",
        },
        {
          question: "Do I need an overhaul every year?",
          answer:
            "No. Most homes never need one. It is the answer when the rear of the coil has become the problem, not a routine annual item. An annual wash plus six-monthly servicing keeps most units out of overhaul territory.",
        },
        {
          question: "Can you overhaul a unit that is 10 years old?",
          answer:
            "Usually yes, if parts are still available and the coil is not corroded through. We will tell you honestly when a machine is at the end of its life rather than charging for an overhaul that will not last.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Wall-mounted hub", key: "wallMountServicing" },
        { label: "Wall-mounted chemical wash", key: "wallWash" },
        { label: "Wall-mounted basic servicing", key: "wallBasic" },
        { label: "General overhaul page", key: "chemicalOverhaul" },
        { label: "Not cooling? Start here", key: "notCooling" },
        { label: "Price list", key: "pricing" },
      ],
      bookCta: "Book an overhaul",
      quoteCta: "Request a quotation",
      backToHub: "All wall-mounted services",
    },
    ms: {
      navLabel: "Overhaul kimia",
      title: "Overhaul Kimia Unit Dinding 640/780/890",
      description:
        "Overhaul kimia unit dinding pada RM 640 / 780 / 890: unit ditanggalkan, gegelung dibersihkan depan dan belakang, blower dan dulang dibuka, kemudian dipasang semula dan diuji.",
      eyebrow: "Unit dinding · overhaul kimia",
      h1: "Overhaul kimia unit dinding: unit ditanggalkan dari dinding",
      lead:
        "Overhaul ialah satu-satunya servis yang sampai ke belakang gegelung. Unit ditanggalkan, penyejat dibersihkan secara kimia pada kedua-dua permukaan, blower dan dulang takungan dibuka dan dicuci, kemudian semuanya dipasang semula, divakum dan diuji.",
      intro: [
        "Ia wujud kerana cuci kimia hanya sampai ke hadapan. Habuk, minyak masak dan kelembapan bertahun membentuk lapisan pada permukaan belakang yang tidak hilang dengan cucian di tempat, dan lapisan itulah sebab sesetengah unit tidak pernah sejuk betul walaupun sering dicuci.",
        "Harga pakej diterbitkan mengikut kapasiti — RM 640, RM 780 dan RM 890 untuk tiga kelas dinding — dan ia angka yang diluluskan untuk keseluruhan kombinasi: tanggal unit, cucian kimia dalam dan luar, serta pemasangan semula dengan ujian pentauliahan penuh.",
      ],
      priceTitle: "Harga pakej overhaul mengikut kapasiti",
      priceNote:
        "Seunit, satu overhaul, Ringgit Malaysia. Angka pakej yang diterbitkan sudah termasuk tanggal unit, cucian kimia dan pemasangan semula.",
      scopeTitle: "Apa yang terlibat dalam overhaul",
      scopeIntro:
        "Ini kerja separuh hari seunit. Gas dipam turun sebelum apa-apa dilepaskan, jadi tiada gas dilepaskan ke udara.",
      scope: [
        { title: "Pam turun dan tanggal", body: "Gas penyejuk dipam kembali ke unit luar dan injap ditutup sebelum paip dilepaskan. Unit dalam ditanggalkan dari braket, saliran ditutup dan dinding dilindungi." },
        { title: "Gegelung dibersihkan dua permukaan", body: "Dengan unit di luar dinding, penyejat dibersihkan depan dan belakang — bahagian yang tidak dicapai oleh cucian — dan siripnya diperiksa daripada karat atau kerosakan." },
        { title: "Blower, selongsong dan dulang dibuka", body: "Roda blower dikeluarkan untuk dibersihkan sepenuhnya, selongsong dicuci, dulang digosok dan muncungnya dibersihkan. Di sinilah bau dan saliran perlahan sebenarnya dibaiki." },
        { title: "Pasang semula, vakum dan pentauliahan", body: "Unit dipasang semula, paip disambung, sistem divakum, gas dilepaskan dan unit dijalankan serta diukur — aliran udara, perbezaan suhu, saliran di bawah beban dan bacaan elektrik." },
        { title: "Laporan bertulis", body: "Anda menerima bacaan sebelum dan selepas, apa-apa yang telah merosot (braket, penebat, hos saliran) dinyatakan terus, dan harganya jika mahu dibuat." },
      ],
      excludedTitle: "Tidak termasuk dalam harga overhaul",
      excluded: [
        "Tambah gas — sistem mengekalkan gasnya sendiri; tambahan diperiksa kebocoran dan dicaj mengikut PSI.",
        "Penggantian paip, braket atau hos saliran jika yang sedia ada sudah gagal.",
        "Alat ganti seperti kapasitor, motor kipas, PCB atau kompresor.",
        "Kerja dinding, siling atau pengecatan di sekeliling unit.",
      ],
      stepsTitle: "Cara hari overhaul berjalan",
      steps: [
        { title: "Nilai di lokasi", body: "Kami pastikan unit boleh ditanggalkan dengan selamat dan paip mempunyai ruang secukupnya untuk disambung semula tanpa tembaga baharu." },
        { title: "Pam turun dan tanggalkan", body: "Gas dipam ke kondenser, injap ditutup, unit ditanggalkan dan dinding dilindungi." },
        { title: "Cuci semuanya", body: "Gegelung dua permukaan, blower dikeluarkan, selongsong dicuci, dulang digosok. Inilah bahagian yang paling lama." },
        { title: "Pasang dan uji", body: "Pasang semula, vakum, lepaskan gas, jalankan dan ukur. Separuh hari seunit dalam kebanyakan kes." },
      ],
      guidanceTitle: "Overhaul atau cuci kimia?",
      guidance: [
        "Pilih overhaul apabila unit sudah dicuci sekurang-kurangnya sekali tetapi masih kurang sejuk, apabila bau kekal selepas cucian, apabila gegelung kelihatan padat pada bahagian yang tidak kelihatan, atau apabila mesin sudah lima tahun ke atas tanpa pernah ditanggalkan.",
        "Pilih cuci kimia apabila unit masih sejuk dengan baik dan hanya perlu cucian mendalam tahunan. Kami tidak akan menjual overhaul untuk mesin yang hanya perlu dicuci — diagnosis dibuat berdasarkan perbezaan suhu dan keadaan gegelung, bukan nilai invois.",
      ],
      faqTitle: "Soalan overhaul",
      faqs: [
        { question: "Berapa kos overhaul unit dinding?", answer: "RM 640 untuk 1.0–1.5 HP, RM 780 untuk 2.0–2.5 HP dan RM 890 untuk 3.0–3.5 HP. Itu harga pakej yang diluluskan untuk tanggal, cucian kimia dua permukaan gegelung, dan pemasangan semula dengan pentauliahan." },
        { question: "Berapa lama ia mengambil masa?", answer: "Separuh hari seunit dalam kebanyakan kes. Cucian itu sendiri bahagian paling lama; pam turun, tanggal dan pemasangan menambah selebihnya." },
        { question: "Adakah gas saya akan hilang?", answer: "Tidak. Gas dipam ke unit luar dan injap ditutup sebelum dilepaskan, kemudian dilepaskan semula selepas sistem divakum. Tiada gas dilepaskan ke udara." },
        { question: "Perlukah overhaul setiap tahun?", answer: "Tidak. Kebanyakan rumah tidak pernah memerlukannya. Ia jawapan apabila bahagian belakang gegelung menjadi punca, bukan item tahunan. Cuci kimia tahunan dan servis enam bulan menjaga kebanyakan unit." },
        { question: "Boleh overhaul unit berusia 10 tahun?", answer: "Biasanya boleh, jika alat ganti masih ada dan gegelung tidak karat hingga bocor. Kami akan beritahu dengan jujur jika mesin sudah di penghujung usia." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab unit dinding", key: "wallMountServicing" },
        { label: "Cuci kimia unit dinding", key: "wallWash" },
        { label: "Servis asas unit dinding", key: "wallBasic" },
        { label: "Halaman overhaul", key: "chemicalOverhaul" },
        { label: "Tidak sejuk? Mula di sini", key: "notCooling" },
        { label: "Senarai harga", key: "pricing" },
      ],
      bookCta: "Tempah overhaul",
      quoteCta: "Minta sebut harga",
      backToHub: "Semua servis unit dinding",
    },
    zh: {
      navLabel: "化学大修",
      title: "壁挂机化学大修 640/780/890",
      description:
        "壁挂机化学大修 RM 640 / 780 / 890：拆下机器，盘管前后两面化学清洗，风轮与水盘拆开清理，再装回、抽真空并测试。",
      eyebrow: "壁挂机 · 化学大修",
      h1: "壁挂机化学大修：把机器从墙上拆下来",
      lead:
        "大修是唯一能清洗到盘管背面的服务。拆下机器，蒸发器前后两面化学清洗，风轮与水盘拆开清理，然后复装、抽真空并测试。",
      intro: [
        "它之所以存在，是因为化学清洗只到得了正面。多年的灰尘、油烟与湿气在背面结成一层，在位怎么洗都洗不掉，而这层垢正是有些机器怎么洗都不冷的原因。把机器拆下来，才能解决这一点。",
        "套餐价按匹数公布——三个壁挂段为 RM 640、RM 780、RM 890——这是整个组合的核准价：拆机、内外两面化学清洗、复装并做完整调试测试。它不是三项分开计算再加起来的数字。",
      ],
      priceTitle: "大修套餐价（按匹数）",
      priceNote: "每台、每次大修，以马币计。公布的套餐价已包含拆机、化学清洗与复装。",
      scopeTitle: "大修具体做什么",
      scopeIntro: "每台约半天。断开管路前先把冷媒收回室外机，不会排放到大气。",
      scope: [
        { title: "收冷媒并拆机", body: "把冷媒泵回室外机、关闭阀门后才断开铜管。室内机从挂架取下，封住排水管并保护墙面。" },
        { title: "盘管前后两面清洗", body: "机器离开墙面后，蒸发器前后两面都清洗——这是化学清洗够不到的部分——并检查翅片锈蚀或压扁情况。" },
        { title: "风轮、机壳与水盘拆开", body: "风轮取出彻底清洗，机壳冲洗，水盘刷洗、排水口疏通。顽固霉味和慢排水就是在这里真正解决的。" },
        { title: "复装、抽真空与调试", body: "装回挂架、接回管路、抽真空、放出冷媒，然后运行测量：风量、温差、带负载排水与电气读数。" },
        { title: "书面报告", body: "交付前后读数，并直接说明已经老化的部件（挂架、保温、排水软管）及其价格。" },
      ],
      excludedTitle: "大修价格不包含",
      excluded: [
        "补充冷媒——系统保留原有冷媒；需要补充时先查漏，再按 PSI 计费。",
        "铜管、挂架或排水软管确实损坏时的更换。",
        "电容、风机电机、电路板或压缩机等零件。",
        "机器周边的墙面、天花板或油漆工程。",
      ],
      stepsTitle: "大修当天的流程",
      steps: [
        { title: "现场评估", body: "确认机器能安全拆下，管路有足够余量在不用新铜管的情况下接回。" },
        { title: "收冷媒拆机", body: "冷媒收回冷凝器、关阀、拆下机器并保护墙面。" },
        { title: "全面清洗", body: "盘管两面、风轮取出、机壳冲洗、水盘刷洗。这是最花时间的一段。" },
        { title: "复装测试", body: "复装、抽真空、放冷媒、运行测量。多数情况每台半天。" },
      ],
      guidanceTitle: "该做大修还是化学清洗？",
      guidance: [
        "洗过一次仍然不够冷、清洗后霉味仍在、看不见的那一面盘管明显积垢，或机器用了五年以上从未拆过——这些情况选大修。",
        "机器还冷得不错、只是需要年度深度清洗——那就是化学清洗。只该清洗的机器我们不会卖大修：判断依据是温差和盘管状态，不是发票金额。",
      ],
      faqTitle: "大修常见问题",
      faqs: [
        { question: "壁挂机大修多少钱？", answer: "1.0–1.5 HP RM 640、2.0–2.5 HP RM 780、3.0–3.5 HP RM 890。这是拆机、盘管两面化学清洗、复装调试的核准套餐价。" },
        { question: "需要多长时间？", answer: "多数情况每台半天。清洗本身最久，收冷媒、拆机与复装占其余时间。" },
        { question: "冷媒会流失吗？", answer: "不会。断开前把冷媒泵回室外机并关阀，抽真空后再放回。不会排放到大气。" },
        { question: "每年都要做大修吗？", answer: "不需要。多数住家一辈子都不用做。它是盘管背面成为问题时的解法，不是年度项目。年度化学清洗加半年一次保养，能让多数机器远离大修。" },
        { question: "十年的机器还能大修吗？", answer: "通常可以，前提是零件还有货、盘管没有锈穿。机器确实到寿命了，我们会如实说明，而不是收一次撑不久的大修费。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "壁挂机专区", key: "wallMountServicing" },
        { label: "壁挂机化学清洗", key: "wallWash" },
        { label: "壁挂机常规保养", key: "wallBasic" },
        { label: "化学大修（通用）", key: "chemicalOverhaul" },
        { label: "不冷？从这里开始", key: "notCooling" },
        { label: "价目表", key: "pricing" },
      ],
      bookCta: "预约化学大修",
      quoteCta: "索取报价",
      backToHub: "全部壁挂机服务",
    },
  },

  install: {
    en: {
      navLabel: "Installation & dismantling",
      title: "Wall-Mounted Aircond Installation from RM 360",
      description:
        "Wall-mounted installation from RM 360 and dismantling from RM 120: bracket, up to 7 ft of piping and wiring, drain fall, vacuum and a commissioning test. No unit supply.",
      eyebrow: "Wall-mounted · installation",
      h1: "Wall-mounted installation and dismantling",
      lead:
        "Installation is where most future problems are created or avoided: the bracket level, the drain fall, the vacuum and the length of pipe all decide how the unit behaves for the next decade. Ours is priced per capacity, with the allowances stated up front.",
      intro: [
        "The published installation price covers the labour and the standard allowance: an outdoor bracket, up to seven feet of copper pair with insulation, up to seven feet of electrical wiring, up to ten feet of drain pipe, a power switch, vacuuming and a full commissioning test. The unit itself is supplied by you or by the shop you bought it from — we do not mark up hardware.",
        "Dismantling is the reverse and is priced separately by capacity: gas is pumped down, the pipework is disconnected cleanly, and the unit and bracket are removed without damaging the wall. If you are moving the same unit to a new address, the relocation total is dismantling plus RM 50 transport plus installation, and that is exactly how the price list writes it.",
      ],
      priceTitle: "Installation and dismantling prices",
      priceNote:
        "Per unit, Ringgit Malaysia, labour only. Extra pipe, cable, trunking and wall hacking are quoted before work starts.",
      scopeTitle: "What the installation includes",
      scopeIntro:
        "Every line below is in the published price. Anything beyond it is quoted and approved before we drill a single hole.",
      scope: [
        { title: "Bracket and level", body: "The outdoor bracket is fixed level and to a sound surface, with clearance for airflow and room to service the unit later. Indoors, the mounting plate is set level and sealed." },
        { title: "Up to 7 ft of piping and wiring", body: "Copper pair with insulation, interconnecting cable and drain pipe are run to the standard allowance, with the pipework dressed neatly and the wall entry sealed." },
        { title: "Drain with a proven fall", body: "The drain is run with a continuous fall and tested with water before the unit is closed up. A flat drain is the single most common cause of a leak in year two." },
        { title: "Vacuum and commissioning", body: "The system is vacuumed to remove moisture and non-condensables, gas is released, and the unit is run and measured — temperature split, airflow, drain under load and electrical readings." },
        { title: "Handover", body: "We show you the filter, the drain outlet and the isolator, and leave the readings with you. Workmanship is covered by a one-month warranty." },
      ],
      excludedTitle: "Not included in the installation price",
      excluded: [
        "The air-conditioner itself — supply is not included and never marked up.",
        "Pipe, cable, trunking or drain beyond the standard allowance, quoted per foot or job.",
        "Wall hacking, concealment, ceiling work or painting.",
        "Crane, gondola or lift access for an awkward outdoor position.",
      ],
      stepsTitle: "How installation day runs",
      steps: [
        { title: "Survey the position", body: "Indoor and outdoor positions, pipe route, drain route and power point are agreed before drilling." },
        { title: "Mount and run", body: "Bracket and plate fixed level, pipework and drain run within the allowance, wall entries sealed." },
        { title: "Vacuum and release", body: "Vacuum pulled, held and released; gas opened and the unit started." },
        { title: "Commission and hand over", body: "Temperature split, airflow, drain under load and electrical readings recorded; the unit is yours." },
      ],
      guidanceTitle: "Choosing a position that will not cost you later",
      guidance: [
        "An outdoor unit needs airflow on the coil side and enough clearance to be serviced. A condenser boxed into a ledge with 10 cm of space will run hot, cost more in electricity and fail sooner, no matter how well it is maintained.",
        "Indoors, the drain fall decides whether you get a leak. If the only route to the drain is level or uphill, the honest options are a condensate pump or a different indoor position — we will show you both rather than install a drain we know will fail.",
      ],
      faqTitle: "Installation questions",
      faqs: [
        {
          question: "How much is wall-mounted installation?",
          answer:
            "RM 360 for 1.0–1.5 HP, RM 420 for 2.0–2.5 HP and RM 460 for 3.0–3.5 HP, labour only, including the bracket, up to 7 ft of piping and wiring, drain, vacuum and commissioning.",
        },
        {
          question: "Does the price include the air-conditioner?",
          answer:
            "No. Supply is not included and we never mark up hardware — buy the unit yourself or through the shop and we install it. This keeps the price comparable and the warranty on the machine in your name.",
        },
        {
          question: "How much is dismantling?",
          answer:
            "RM 120 for 1.0–1.5 HP, RM 150 for 2.0–2.5 HP and RM 180 for 3.0–3.5 HP. Gas is pumped down first, so the unit keeps its charge and can be reinstalled elsewhere.",
        },
        {
          question: "Can you move my unit to a new house?",
          answer:
            "Yes. Relocation is dismantling plus RM 50 transport plus installation at the new address, which is how the published price list adds it up. If new piping is needed at the new place it is quoted separately.",
        },
        {
          question: "How long does an installation take?",
          answer:
            "Three to four hours for a standard wall unit with an easy route. Longer if the pipe run is long, the wall needs hacking, or the outdoor position needs lift access.",
        },
      ],
      relatedTitle: "Related pages",
      related: [
        { label: "Wall-mounted hub", key: "wallMountServicing" },
        { label: "General installation page", key: "installation" },
        { label: "Wall-mounted chemical wash", key: "wallWash" },
        { label: "Contact us", key: "contact" },
        { label: "Price list", key: "pricing" },
        { label: "Service areas", key: "serviceAreas" },
      ],
      bookCta: "Book an installation",
      quoteCta: "Request a quotation",
      backToHub: "All wall-mounted services",
    },
    ms: {
      navLabel: "Pemasangan & tanggal",
      title: "Pemasangan Aircond Dinding dari RM 360",
      description:
        "Pemasangan unit dinding dari RM 360 dan tanggal unit dari RM 120: braket, sehingga 7 kaki paip dan wayar, kecerunan saliran, vakum dan ujian pentauliahan. Tanpa bekalan unit.",
      eyebrow: "Unit dinding · pemasangan",
      h1: "Pemasangan dan tanggal unit dinding",
      lead:
        "Pemasangan ialah tempat kebanyakan masalah masa depan dicipta atau dielakkan: braket yang lurus, kecerunan saliran, vakum dan panjang paip menentukan bagaimana unit berkelakuan sepuluh tahun akan datang.",
      intro: [
        "Harga pemasangan yang diterbitkan meliputi kerja dan elaun standard: braket luar, sehingga tujuh kaki paip tembaga berpenebat, sehingga tujuh kaki wayar, sehingga sepuluh kaki paip saliran, suis kuasa, vakum dan ujian pentauliahan penuh. Unit itu sendiri dibekalkan oleh anda atau kedai tempat anda membelinya — kami tidak menaikkan harga perkakasan.",
        "Tanggal unit ialah kebalikannya dan disebut harga mengikut kapasiti: gas dipam turun, paip dilepaskan dengan bersih, dan unit serta braket ditanggalkan tanpa merosakkan dinding. Jika unit yang sama dipindahkan, jumlah pindah ialah tanggal + RM 50 pengangkutan + pemasangan.",
      ],
      priceTitle: "Harga pemasangan dan tanggal",
      priceNote:
        "Seunit, Ringgit Malaysia, kerja sahaja. Paip, kabel, trunking dan kerja menebuk tambahan disebut harga sebelum kerja bermula.",
      scopeTitle: "Apa yang termasuk dalam pemasangan",
      scopeIntro:
        "Setiap baris di bawah ada dalam harga yang diterbitkan. Apa-apa melebihinya disebut harga dan diluluskan sebelum satu lubang pun digerudi.",
      scope: [
        { title: "Braket dan aras", body: "Braket luar dipasang lurus pada permukaan kukuh, dengan ruang untuk aliran udara dan penyelenggaraan kemudian. Di dalam, plat dipasang lurus dan dimeterai." },
        { title: "Sehingga 7 kaki paip dan wayar", body: "Paip tembaga berpenebat, kabel penyambung dan paip saliran mengikut elaun standard, dipasang kemas dan laluan dinding dimeterai." },
        { title: "Saliran dengan kecerunan terbukti", body: "Saliran dipasang dengan kecerunan berterusan dan diuji dengan air sebelum unit ditutup. Saliran rata ialah punca kebocoran paling biasa pada tahun kedua." },
        { title: "Vakum dan pentauliahan", body: "Sistem divakum untuk membuang kelembapan dan gas tidak terkondensasi, gas dilepaskan, dan unit dijalankan serta diukur — perbezaan suhu, aliran udara, saliran di bawah beban dan bacaan elektrik." },
        { title: "Penyerahan", body: "Kami tunjukkan penapis, hujung saliran dan isolator, serta serahkan bacaan. Mutu kerja dilindungi waranti sebulan." },
      ],
      excludedTitle: "Tidak termasuk dalam harga pemasangan",
      excluded: [
        "Unit aircond itu sendiri — bekalan tidak termasuk dan tidak pernah ditandakan naik.",
        "Paip, kabel, trunking atau saliran melebihi elaun standard.",
        "Kerja menebuk dinding, menyembunyikan paip, siling atau pengecatan.",
        "Kren, gondola atau akses lif untuk kedudukan luar yang sukar.",
      ],
      stepsTitle: "Cara hari pemasangan berjalan",
      steps: [
        { title: "Tinjau kedudukan", body: "Kedudukan dalam dan luar, laluan paip, laluan saliran dan titik kuasa dipersetujui sebelum menggerudi." },
        { title: "Pasang dan jalankan", body: "Braket dan plat dipasang lurus, paip dan saliran dalam elaun, laluan dinding dimeterai." },
        { title: "Vakum dan lepaskan", body: "Vakum ditarik, ditahan dan dilepaskan; gas dibuka dan unit dihidupkan." },
        { title: "Pentauliahan dan serahan", body: "Perbezaan suhu, aliran udara, saliran di bawah beban dan bacaan elektrik direkodkan; unit menjadi milik anda." },
      ],
      guidanceTitle: "Memilih kedudukan yang tidak merugikan kemudian",
      guidance: [
        "Unit luar memerlukan aliran udara pada bahagian gegelung dan ruang untuk diservis. Kondenser yang terkurung dengan ruang 10 cm akan berjalan panas, makan elektrik dan rosak lebih awal, walau diselenggara sebaik mana pun.",
        "Di dalam rumah, kecerunan saliran menentukan sama ada anda akan mengalami kebocoran. Jika satu-satunya laluan ke saliran rata atau menaik, pilihan jujurnya ialah pam kondensat atau kedudukan lain — kami tunjukkan kedua-duanya.",
      ],
      faqTitle: "Soalan pemasangan",
      faqs: [
        { question: "Berapa kos pemasangan unit dinding?", answer: "RM 360 untuk 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP dan RM 460 untuk 3.0–3.5 HP, kerja sahaja, termasuk braket, sehingga 7 kaki paip dan wayar, saliran, vakum dan pentauliahan." },
        { question: "Adakah harga termasuk unit aircond?", answer: "Tidak. Bekalan tidak termasuk dan kami tidak menaikkan harga perkakasan — beli unit sendiri atau melalui kedai dan kami memasangnya." },
        { question: "Berapa kos tanggal unit?", answer: "RM 120 untuk 1.0–1.5 HP, RM 150 untuk 2.0–2.5 HP dan RM 180 untuk 3.0–3.5 HP. Gas dipam turun dahulu, jadi unit mengekalkan casnya." },
        { question: "Boleh pindahkan unit ke rumah baharu?", answer: "Boleh. Pindah = tanggal + RM 50 pengangkutan + pemasangan di alamat baharu, seperti dalam senarai harga. Paip baharu disebut harga berasingan." },
        { question: "Berapa lama pemasangan?", answer: "Tiga hingga empat jam untuk unit dinding standard dengan laluan mudah. Lebih lama jika laluan paip panjang, dinding perlu ditebuk atau kedudukan luar perlu akses lif." },
      ],
      relatedTitle: "Halaman berkaitan",
      related: [
        { label: "Hab unit dinding", key: "wallMountServicing" },
        { label: "Halaman pemasangan", key: "installation" },
        { label: "Cuci kimia unit dinding", key: "wallWash" },
        { label: "Senarai harga", key: "pricing" },
        { label: "Kawasan servis", key: "serviceAreas" },
        { label: "Hubungi kami", key: "contact" },
      ],
      bookCta: "Tempah pemasangan",
      quoteCta: "Minta sebut harga",
      backToHub: "Semua servis unit dinding",
    },
    zh: {
      navLabel: "安装与拆机",
      title: "壁挂机安装 RM 360 起",
      description:
        "壁挂机安装 RM 360 起、拆机 RM 120 起：挂架、7 英尺铜管与电线、排水坡度、抽真空与调试测试。不含机器。",
      eyebrow: "壁挂机 · 安装",
      h1: "壁挂机安装与拆机",
      lead:
        "安装决定了未来十年会不会出问题：挂架是否水平、排水有没有坡度、有没有抽真空、管有多长。我们的价格按匹数公布，标准包含的项目开工前就写清楚。",
      intro: [
        "公布的安装价包含人工与标准用量：室外挂架、最多 7 英尺保温铜管、最多 7 英尺电线、最多 10 英尺排水管、电源开关、抽真空与完整调试测试。机器由你或购买的门店提供——我们不会在硬件上加价。",
        "拆机是相反的过程，按匹数单独计费：先把冷媒收回，干净地断开管路，再取下机器与挂架，不弄伤墙面。同一台机器搬到新地址，移机总价就是拆机 + RM 50 运输 + 安装，价目表就是这么写的。",
      ],
      priceTitle: "安装与拆机价格",
      priceNote: "每台、以马币计，仅人工。超出用量的铜管、电缆、线槽与打墙，开工前先报价。",
      scopeTitle: "安装包含什么",
      scopeIntro: "下面每一项都在公布价格内。超出的部分，在我们钻第一个孔之前就会报价并取得同意。",
      scope: [
        { title: "挂架与水平", body: "室外挂架固定在牢固表面并保持水平，留出散热与日后维修的空间。室内挂板调平并密封。" },
        { title: "最多 7 英尺铜管与电线", body: "保温铜管、连接线与排水管在标准用量内，管线整理整齐，穿墙处密封。" },
        { title: "排水必须有实测坡度", body: "排水管以连续坡度铺设，并在封板前用水试流。排水管走平，是第二年漏水最常见的原因。" },
        { title: "抽真空与调试", body: "抽真空去除水分与不凝性气体，放出冷媒后运行测量：温差、风量、带负载排水与电气读数。" },
        { title: "交付说明", body: "带你认识滤网、排水出口与隔离开关，并留下读数。施工质量提供一个月保修。" },
      ],
      excludedTitle: "安装价格不包含",
      excluded: [
        "空调机器本身——不含供货，也绝不在硬件上加价。",
        "超出标准用量的铜管、电缆、线槽或排水管，按尺或按项报价。",
        "打墙、隐藏管线、天花板工程或油漆。",
        "位置刁钻时的吊车、吊篮或电梯安排。",
      ],
      stepsTitle: "安装当天流程",
      steps: [
        { title: "确认位置", body: "室内外位置、管线走向、排水走向与电源点，钻孔前先谈定。" },
        { title: "固定与布线", body: "挂架与挂板调平固定，管线与排水在用量内完成，穿墙处密封。" },
        { title: "抽真空与放冷媒", body: "抽真空、保压、释放，打开阀门启动机器。" },
        { title: "调试与交付", body: "记录温差、风量、带负载排水与电气读数，机器交付使用。" },
      ],
      guidanceTitle: "选一个日后不会让你多花钱的位置",
      guidance: [
        "室外机需要盘管侧通风，也要留出维修空间。塞在只有 10 厘米间隙的窗台里，机器会高温运行、电费更高、也更容易坏，保养得再好也一样。",
        "室内这边，排水坡度决定你会不会漏水。如果通往排水的唯一路线是平的或往上的，诚实的选项只有加装冷凝水泵或换室内位置——两个方案我们都会给你看，而不是装一条注定会漏的排水管。",
      ],
      faqTitle: "安装常见问题",
      faqs: [
        { question: "壁挂机安装多少钱？", answer: "1.0–1.5 HP RM 360、2.0–2.5 HP RM 420、3.0–3.5 HP RM 460，仅人工，含挂架、最多 7 英尺铜管与电线、排水、抽真空与调试。" },
        { question: "价格包含机器吗？", answer: "不含。我们不供货、也不在硬件上加价——你自行或通过门店购买机器，我们负责安装。" },
        { question: "拆机多少钱？", answer: "1.0–1.5 HP RM 120、2.0–2.5 HP RM 150、3.0–3.5 HP RM 180。先收回冷媒，机器可完整搬到别处再装。" },
        { question: "可以帮我把机器搬到新家吗？", answer: "可以。移机 = 拆机 + RM 50 运输 + 新址安装，价目表就是这样加的。新址需要新铜管时另行报价。" },
        { question: "安装要多久？", answer: "标准壁挂机、路线简单约三到四小时。管线长、需要打墙、或室外位置要用电梯时会更久。" },
      ],
      relatedTitle: "相关页面",
      related: [
        { label: "壁挂机专区", key: "wallMountServicing" },
        { label: "安装（通用）", key: "installation" },
        { label: "壁挂机化学清洗", key: "wallWash" },
        { label: "价目表", key: "pricing" },
        { label: "服务地区", key: "serviceAreas" },
        { label: "联系我们", key: "contact" },
      ],
      bookCta: "预约安装",
      quoteCta: "索取报价",
      backToHub: "全部壁挂机服务",
    },
  },
};
