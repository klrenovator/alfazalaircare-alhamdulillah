import type { AreaContent } from "@/lib/content/types";

/**
 * Batch 1b — Kuala Lumpur below the city tier.
 *
 * Same swap test as everywhere else (docs/phase-3-owner-decisions.md §5): if a
 * paragraph here could be pasted onto another area unchanged, it is not done.
 * What changes between a KL sub-city and a KL kampung is not the climate — it is
 * the building stock, the access, and which part of the machine fails first.
 */

export const sentul: AreaContent = {
  slug: "sentul",
  kind: "subcity",
  name: { en: "Sentul", ms: "Sentul", zh: "冼都" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in Sentul",
    ms: "Servis Aircond di Sentul",
    zh: "冼都空调服务",
  },
  summary: {
    en: "Old railway housing, PPR blocks and a wave of new towers, all within two kilometres of each other — three completely different jobs.",
    ms: "Perumahan keretapi lama, blok PPR dan gelombang menara baharu, semuanya dalam dua kilometer antara satu sama lain — tiga kerja yang sama sekali berbeza.",
    zh: "老铁路宿舍、人民组屋与一波新塔楼，全部挤在两公里之内 —— 这是三种完全不同的活。",
  },
  intro: {
    en: [
      "Sentul is one of the few places in Kuala Lumpur where you can do three air-cond jobs in a single afternoon and none of them resemble each other. The old KTM railway quarters along Jalan Sentul Pasar have 1970s units with wiring that predates the current electrical code. Bandar Baru Sentul's PPR and flat blocks have units mounted high on the wall with a window grille directly in front of the condenser. Sentul East and the newer towers on Jalan Sultan Azlan Shah have the opposite problem: everything is new, sealed, and impossible to reach without the building's permission.",
      "The old blocks are where the safety work is. Air-cond circuits in some of these units were added after the building was finished, often tapped from a lighting circuit, often without an earth. We have found more undersized circuit protection in Sentul than in any comparably sized area, and we test it before we connect anything new to it.",
      "The new towers are where the scheduling work is. Many have a single service lift and a management office that requires a deposit and a named technician three days ahead. We book those separately from the job itself, because a chemical wash in a thirty-storey Sentul building is a two-hour job with a forty-minute lift window, and pretending otherwise is how appointments get missed.",
    ],
    ms: [
      "Sentul ialah salah satu daripada sedikit tempat di Kuala Lumpur di mana anda boleh melakukan tiga kerja aircond dalam satu petang dan tiada satu pun menyerupai yang lain. Kuarters keretapi KTM lama di sepanjang Jalan Sentul Pasar mempunyai unit era 1970-an dengan pendawaian yang mendahului kod elektrik semasa. Blok PPR dan flat Bandar Baru Sentul mempunyai unit dipasang tinggi di dinding dengan jeriji tingkap tepat di hadapan kondenser. Sentul East dan menara baharu di Jalan Sultan Azlan Shah mempunyai masalah sebaliknya: semuanya baharu, tertutup, dan mustahil dicapai tanpa kebenaran bangunan.",
      "Blok lama ialah tempat kerja keselamatan. Litar aircond dalam sesetengah unit ini ditambah selepas bangunan siap, sering diambil daripada litar lampu, sering tanpa pembumian. Kami menemui lebih banyak perlindungan litar bawah saiz di Sentul berbanding mana-mana kawasan bersaiz setanding, dan kami mengujinya sebelum menyambung apa-apa yang baharu.",
      "Menara baharu ialah tempat kerja penjadualan. Banyak daripadanya mempunyai satu lif servis dan pejabat pengurusan yang memerlukan deposit dan juruteknik bernama tiga hari lebih awal. Kami menempahnya berasingan daripada kerja itu sendiri, kerana cucian kimia di bangunan tiga puluh tingkat di Sentul ialah kerja dua jam dengan tetingkap lif empat puluh minit, dan berpura-pura sebaliknya ialah cara temujanji terlepas.",
    ],
    zh: [
      "冼都是吉隆坡少数几个地方之一：您可以在同一个下午做三场空调工程，而三场彼此毫无相似之处。Jalan Sentul Pasar 一带的老 KTM 铁路宿舍是 1970 年代的机组，布线比现行电气规范还早。Bandar Baru Sentul 的人民组屋与组屋，机组装在墙上高处，冷凝器正前方就隔着一道铁窗花。而 Sentul East 和 Jalan Sultan Azlan Shah 上的新塔楼问题正好相反：一切都是新的、密闭的，没有大楼许可根本进不去。",
      "老组屋是安全活儿的所在。这些单位里的空调回路是楼盖好之后才加的，常常从照明回路引出来，常常没有接地。在冼都我们查到的线路保护容量不足，比同等规模的其他区都多 —— 所以在接任何新设备之前，我们会先测。",
      "新塔楼是排期的活儿。不少只有一部服务电梯，管理处要求三天前报备押金和指定技师姓名。这些我们和工程本身分开预约 —— 因为在三十层的冼都大楼里洗一次化学清洗，是两小时的活配四十分钟的电梯窗口，假装不是这样，就是预约被错过的原因。",
    ],
  },
  buildings: {
    en: [
      "PPR and low-cost flats in Bandar Baru Sentul with wall-mounted units behind grilles",
      "1970s railway quarters and walk-up blocks along Jalan Sentul Pasar",
      "New serviced residences and SOHO towers on Jalan Sultan Azlan Shah",
      "Shop-lots along Jalan Sentul with cassette units in first-floor offices",
      "Refurbished heritage buildings near the old Sentul Works depot",
    ],
    ms: [
      "Flat PPR dan kos rendah di Bandar Baru Sentul dengan unit dinding di sebalik jeriji",
      "Kuarters keretapi era 1970-an dan blok walk-up sepanjang Jalan Sentul Pasar",
      "Kediaman berkhidmat dan menara SOHO baharu di Jalan Sultan Azlan Shah",
      "Kedai di sepanjang Jalan Sentul dengan unit cassette di pejabat tingkat satu",
      "Bangunan warisan yang diubah suai berhampiran depoh Sentul Works lama",
    ],
    zh: [
      "Bandar Baru Sentul 的人民组屋与廉价组屋，壁挂机装在铁窗花后面",
      "Jalan Sentul Pasar 沿线的 1970 年代铁路宿舍与无电梯楼",
      "Jalan Sultan Azlan Shah 上的新服务式住宅与 SOHO 塔楼",
      "Jalan Sentul 沿线店屋，二楼办公室用嵌入式机",
      "Sentul Works 老车库附近的改造历史建筑",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Air-cond circuits tapped from lighting circuits",
        body: "In the older flats and quarters, the air-cond point is frequently an afterthought: a spur taken off a 6A lighting circuit, no separate MCB, sometimes no earth. A modern 1.5HP unit draws close to 6A on its own. We check the circuit before installing anything, and we will tell you if the honest answer is that the wiring needs upgrading first.",
      },
      {
        title: "Condensers boxed in by window grilles",
        body: "In the PPR blocks the outdoor unit often sits on a bracket directly behind a fixed grille with ten centimetres of clearance. The condenser cannot reject heat properly, so the unit runs longer, draws more current and cools less — and it looks like a gas problem when it is not.",
      },
    ],
    ms: [
      {
        title: "Litar aircond diambil daripada litar lampu",
        body: "Dalam flat dan kuarters lama, titik aircond sering kali difikirkan kemudian: cabang diambil daripada litar lampu 6A, tiada MCB berasingan, kadangkala tiada pembumian. Unit 1.5HP moden menarik hampir 6A dengan sendirinya. Kami memeriksa litar sebelum memasang apa-apa, dan kami akan beritahu anda jika jawapan jujurnya ialah pendawaian perlu dinaik taraf dahulu.",
      },
      {
        title: "Kondenser terkurung oleh jeriji tingkap",
        body: "Dalam blok PPR, unit luaran sering diletakkan pada braket tepat di belakang jeriji tetap dengan ruang sepuluh sentimeter. Kondenser tidak dapat membuang haba dengan betul, jadi unit berjalan lebih lama, menarik lebih arus dan menyejukkan kurang — dan ia kelihatan seperti masalah gas sedangkan bukan.",
      },
    ],
    zh: [
      {
        title: "空调回路从照明回路接出来",
        body: "在老组屋和老宿舍里，空调电源点常常是后来才想到的：从 6A 照明回路分出来的支路，没有独立的微型断路器，有时连地线都没有。而一台现代 1.5 匹机组自己就要接近 6A。我们在装任何东西之前先测回路，如果老实的答案是「布线得先升级」，我们会直接告诉您。",
      },
      {
        title: "冷凝器被铁窗花围死",
        body: "在人民组屋里，室外机常常装在托架上、正对着一道固定铁窗花，间隙只有十厘米。冷凝器排不出热，机组就转得更久、电流更大、制冷更少 —— 看起来像冷媒不够，其实不是。",
      },
    ],
  },
  access: {
    en: [
      "Landing and walk-up access: no lift in most blocks, so equipment is carried up — we quote for the floor, not a flat rate",
      "Management office approval needed for the new towers, typically three working days ahead",
      "Street parking along Jalan Sentul Pasar is tight on weekday mornings; we plan arrival outside the market hours",
      "Work in PPR blocks must finish before the evening water pressure drops in some blocks, because drain flushing needs a running tap",
    ],
    ms: [
      "Akses tangga dan walk-up: tiada lif dalam kebanyakan blok, jadi peralatan dibawa naik — kami sebut harga mengikut tingkat, bukan kadar rata",
      "Kelulusan pejabat pengurusan diperlukan untuk menara baharu, lazimnya tiga hari bekerja lebih awal",
      "Parkir jalan sepanjang Jalan Sentul Pasar sempit pada pagi hari bekerja; kami merancang ketibaan di luar waktu pasar",
      "Kerja di blok PPR mesti selesai sebelum tekanan air petang menurun di sesetengah blok, kerana pembilasan saliran memerlukan paip yang mengalir",
    ],
    zh: [
      "无电梯与楼梯进出：大多数楼栋没有电梯，设备要抬上去 —— 我们按楼层报价，不按单一价",
      "新塔楼需管理处批准，通常要提前三个工作日",
      "Jalan Sentul Pasar 工作日上午路边车位很紧，我们会避开巴刹时段安排到场",
      "组屋区的工程要在傍晚水压下降前完成，因为冲洗排水需要有水在流",
    ],
  },
  nearby: ["kuala-lumpur-city", "setapak", "wangsa-maju", "kepong", "titiwangsa"],
  postcodes: ["51000", "51100", "51200"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Do PPR flats and the new towers here cost different prices?",
        answer: "No. Price follows unit type, capacity and access — not the postcode. A 1.0HP wall unit in a PPR block is the same RM 120 as one in a new tower; what changes is how long the visit takes, because a tower needs a lift booking and a walk-up does not.",
      },
      {
        question: "The wiring in these old quarters looks original. Is it safe to wash the unit?",
        answer: "Only after we check the isolator and the earth. If the board is the old rewireable type or there is no proper earth, we stop and tell you what the electrician has to fix first. We do not do wet work on a circuit we cannot safely isolate.",
      },
    ],
    ms: [
      {
        question: "Adakah flat PPR dan menara baharu di sini berbeza harga?",
        answer: "Tidak. Harga mengikut jenis unit, kapasiti dan akses — bukan poskod. Unit dinding 1.0HP di blok PPR ialah RM 120 yang sama seperti di menara baharu; yang berubah ialah tempoh lawatan, kerana menara perlukan tempahan lif dan rumah walk-up tidak.",
      },
      {
        question: "Pendawaian di kuarters lama ini nampak asal. Selamatkah dicuci?",
        answer: "Hanya selepas kami periksa pengasing dan pembumian. Jika papan itu jenis boleh litar semula yang lama atau tiada pembumian betul, kami berhenti dan beritahu apa yang juruelektrik perlu betulkan dahulu. Kami tidak buat kerja basah pada litar yang tidak boleh diasingkan dengan selamat.",
      },
    ],
    zh: [
      {
        question: "PPR 组屋和新的高楼，价格不一样吗？",
        answer: "一样。价格看机型、匹数和进场难度，不看地址。PPR 组屋的 1.0 匹壁挂机是 RM 120，新大楼里也是 RM 120；差别在耗时 —— 大楼要预约电梯，走楼梯的组屋不用。",
      },
      {
        question: "这些老街区的电线看起来还是原装的，能安全清洗吗？",
        answer: "要先检查隔离开关和接地。如果电箱还是旧式可重复使用的保险丝型，或者没有正常接地，我们会停下，告诉您电工必须先修什么。不能在无法安全断电隔离的线路上做湿作业。",
      },
    ],
  },
};

export const titiwangsa: AreaContent = {
  slug: "titiwangsa",
  kind: "subcity",
  name: { en: "Titiwangsa", ms: "Titiwangsa", zh: "蒂蒂旺沙" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in Titiwangsa",
    ms: "Servis Aircond di Titiwangsa",
    zh: "蒂蒂旺沙空调服务",
  },
  summary: {
    en: "Lakefront humidity on one side, hospital-grade cleanliness expectations on the other, and a lot of 1980s flats in between.",
    ms: "Kelembapan tepi tasik di satu sisi, jangkaan kebersihan bertaraf hospital di sisi lain, dan banyak flat era 1980-an di antaranya.",
    zh: "一边是湖边的湿度，一边是医院级的洁净要求，中间夹着一大片 1980 年代的组屋。",
  },
  intro: {
    en: [
      "Titiwangsa's defining feature for an air-cond technician is the lake. Water everywhere means ambient humidity that sits a few points higher than the rest of Kuala Lumpur for most of the day, and that changes what fails. Coils in the blocks facing the lake grow biofilm noticeably faster than identical units three streets back, and drain pans that would last years elsewhere corrode through sooner.",
      "The second feature is the hospital and government cluster around Jalan Pahang. Work in those buildings comes with a different standard: no dust, no smell, no interruption to a clinical space, and documentation of every unit touched. Residential work nearby is the ordinary KL mix of flats and mid-rise condominiums, but the institutional work sets the expectation for punctuality in the area.",
      "A practical consequence: we schedule lake-facing units for a longer wash than the unit count suggests. A two-unit flat facing the water is not a two-unit job if the coil faces have gone further than the front panel suggests.",
    ],
    ms: [
      "Ciri penentu Titiwangsa bagi juruteknik aircond ialah tasiknya. Air di merata tempat bermakna kelembapan persekitaran yang beberapa mata lebih tinggi daripada bahagian lain Kuala Lumpur untuk sebahagian besar hari, dan itu mengubah apa yang rosak. Gegelung dalam blok menghadap tasik menumbuhkan biofilm dengan nyata lebih cepat daripada unit yang sama tiga jalan ke belakang, dan dulang saliran yang tahan bertahun di tempat lain terkakis menembusi lebih awal.",
      "Ciri kedua ialah kelompok hospital dan kerajaan di sekitar Jalan Pahang. Kerja di bangunan itu datang dengan piawaian berbeza: tiada habuk, tiada bau, tiada gangguan kepada ruang klinikal, dan dokumentasi setiap unit yang disentuh. Kerja kediaman berdekatan ialah campuran biasa flat dan kondominium sederhana tinggi di KL, tetapi kerja institusi menetapkan jangkaan ketepatan masa di kawasan ini.",
      "Satu akibat praktikal: kami menjadualkan unit menghadap tasik untuk cucian lebih panjang daripada yang dicadangkan bilangan unit. Flat dua unit menghadap air bukan kerja dua unit jika muka gegelungnya sudah lebih teruk daripada yang ditunjukkan panel hadapan.",
    ],
    zh: [
      "对空调技师来说，蒂蒂旺沙的决定性特征就是那个湖。到处是水，意味着一天里大部分时间环境湿度都比吉隆坡其他区高几个点，而这改变了「什么先坏」。面湖楼栋的盘管长生物膜明显更早，同样的机组挪到后面三条街就慢得多；接水盘在别处能用好几年，在这里会提前锈穿。",
      "第二个特征是 Jalan Pahang 一带的医院与政府机构群。那些楼里的工程是另一套标准：不能有灰尘、不能有味道、不能打断临床空间，而且每一台动过的机组都要有记录。附近的住宅活是吉隆坡常见的组屋加中层公寓，但机构工程把这个区的准时标准抬起来了。",
      "一个实际的后果：面湖的机组我们排的时间比机组数量所暗示的更长。一套面湖的两台机组，如果盘管表面的情况比面板能看到的更糟，那就不是「两台机」的活。",
    ],
  },
  buildings: {
    en: [
      "1980s walk-up flats around Jalan Titiwangsa and Jalan Pahang with window units",
      "Mid-rise condominiums overlooking Titiwangsa Lake Gardens",
      "Government and hospital-adjacent buildings requiring documented, dust-controlled work",
      "Terrace houses in the Pekeliling and Jalan Raja Muda Musa pockets",
      "Istana Budaya and cultural buildings with high-ceiling, high-load systems",
    ],
    ms: [
      "Flat walk-up era 1980-an di sekitar Jalan Titiwangsa dan Jalan Pahang dengan unit tingkap",
      "Kondominium sederhana tinggi menghadap Taman Tasik Titiwangsa",
      "Bangunan kerajaan dan berhampiran hospital yang memerlukan kerja terdokumen dan terkawal habuk",
      "Rumah teres di kantong Pekeliling dan Jalan Raja Muda Musa",
      "Istana Budaya dan bangunan kebudayaan dengan sistem siling tinggi dan beban tinggi",
    ],
    zh: [
      "Jalan Titiwangsa 与 Jalan Pahang 一带的 1980 年代无电梯组屋，多用窗型机",
      "面朝蒂蒂旺沙湖滨公园的中层公寓",
      "政府与医院邻接建筑，要求可追溯记录与防尘施工",
      "Pekeliling 与 Jalan Raja Muda Musa 一带的排屋",
      "Istana Budaya 等挑高、高负荷的文化建筑",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Biofilm that outruns the maintenance calendar",
        body: "Lake-facing units in this area develop coil biofilm faster than the six-month schedule assumes. The early sign is not a smell but a slight loss of airflow that nobody notices until a hot week. If your unit faces the water, four-month servicing is the realistic interval.",
      },
      {
        title: "Drain pans rusting through from the inside",
        body: "Constant high humidity keeps the pan wet almost year-round, and in the older flats the pan is thin galvanised steel. Once it perforates, water tracks along the ceiling and looks like a blocked drain. We check pan integrity on every visit here rather than waiting for the stain.",
      },
    ],
    ms: [
      {
        title: "Biofilm yang mendahului jadual penyelenggaraan",
        body: "Unit menghadap tasik di kawasan ini membentuk biofilm gegelung lebih cepat daripada andaian jadual enam bulan. Tanda awalnya bukan bau tetapi kehilangan aliran udara sedikit yang tiada siapa perasan sehingga minggu panas. Jika unit anda menghadap air, servis empat bulan ialah selang yang realistik.",
      },
      {
        title: "Dulang saliran berkarat dari dalam",
        body: "Kelembapan tinggi berterusan mengekalkan dulang basah hampir sepanjang tahun, dan dalam flat lama dulang itu keluli bergalvani nipis. Setelah ia berlubang, air menjejak sepanjang siling dan kelihatan seperti saliran tersumbat. Kami memeriksa integriti dulang pada setiap lawatan di sini dan bukan menunggu kesan itu muncul.",
      },
    ],
    zh: [
      {
        title: "生物膜跑得比保养日历快",
        body: "这个区面湖的机组，盘管长生物膜的速度比六个月一次的排期假设更快。早期迹象不是味道，而是一点点风量下降 —— 直到热起来那一周才有人注意到。如果您的机组面朝水面，四个月一次才是现实的间隔。",
      },
      {
        title: "接水盘从里面锈穿",
        body: "长期高湿让接水盘几乎全年都是湿的，而老组屋的盘是薄的镀锌钢板。一旦锈穿，水会沿着天花板走，看起来像排水堵塞。在这里我们每次上门都查盘的完整度，不等那块水渍出现。",
      },
    ],
  },
  access: {
    en: [
      "Institutional buildings need a work permit, a named technician list and often a security escort",
      "Walk-up flats here have narrow stairwells; wash equipment is carried in two trips",
      "Roadside parking around Jalan Titiwangsa is resident-permit only during office hours",
      "Lake-garden events close several access roads on weekend evenings — we avoid those slots",
    ],
    ms: [
      "Bangunan institusi memerlukan permit kerja, senarai juruteknik bernama dan selalunya iringan keselamatan",
      "Flat walk-up di sini mempunyai tangga sempit; peralatan cucian dibawa dalam dua perjalanan",
      "Parkir tepi jalan di sekitar Jalan Titiwangsa hanya untuk permit penduduk semasa waktu pejabat",
      "Acara taman tasik menutup beberapa jalan akses pada petang hujung minggu — kami mengelak slot itu",
    ],
    zh: [
      "机构建筑需要工作许可、指定技师名单，通常还要保安陪同",
      "这里的无电梯组屋楼梯窄，清洗设备要分两趟搬",
      "Jalan Titiwangsa 一带路边停车在办公时间只限居民许可",
      "湖滨公园的活动会在周末傍晚封闭几条通道 —— 我们会避开那些时段",
    ],
  },
  nearby: ["sentul", "setapak", "kuala-lumpur-city", "wangsa-maju", "mont-kiara"],
  postcodes: ["53200", "50400", "50586"],
  faqs: {
    en: [
      {
        question: "Do you service DBKL flats and government quarters in Titiwangsa?",
        answer: "Yes. Titiwangsa has a lot of public housing and quarters where the unit was installed by the building, not chosen by the tenant. That matters for parts: some blocks use a standard bracket and a fixed pipe route, so we tell you before the visit whether the replacement parts are common or need ordering.",
      },
      {
        question: "Some blocks here have no lift and the unit is on the fourth floor. Do you still come?",
        answer: "We do, but book it as its own job rather than a quick stop. Carrying a vacuum, ladder and water containers up four flights changes the time, and on blocks with a shared corridor the wash has to be done without draining onto the walkway. Tell us the floor at booking and the slot is sized properly.",
      },
    ],
    ms: [
      {
        question: "Adakah anda menservis flat DBKL dan kuarters kerajaan di Titiwangsa?",
        answer: "Ya. Titiwangsa mempunyai banyak perumahan awam dan kuarters di mana unit dipasang oleh bangunan, bukan dipilih penyewa. Ini penting untuk alat ganti: sesetengah blok menggunakan pendakap standard dan laluan paip tetap, jadi kami beritahu sebelum lawatan sama ada alat ganti biasa atau perlu ditempah.",
      },
      {
        question: "Sesetengah blok di sini tiada lif dan unit di tingkat empat. Anda masih datang?",
        answer: "Kami datang, tetapi ia ditempah sebagai kerja tersendiri, bukan persinggahan singkat. Mengusung pembersih vakum, tangga dan bekas air naik empat tingkat mengubah tempoh, dan pada blok dengan koridor kongsi cucian mesti dibuat tanpa menitis ke laluan. Beritahu tingkat semasa menempah supaya slot disesuaikan.",
      },
    ],
    zh: [
      {
        question: "蒂蒂旺沙的 DBKL 组屋与政府宿舍你们有服务吗？",
        answer: "有。蒂蒂旺沙有很多公共住房与宿舍，机组是楼宇装的，不是住户自己选的。这关系到零件：有些楼栋用标准支架、管线固定，所以上门前我们会先讲清楚配件是常用件还是需要订货。",
      },
      {
        question: "这里有些楼没有升降机，机组在四楼，你们还来吗？",
        answer: "会来，但要当作单独一单预约，而不是顺路停一下。把吸尘机、梯子和水桶搬上四层会改变工时，共用走廊的楼栋还要做到不让水流到通道上。预约时报楼层，时段才会排得合适。",
      },
    ],
  },
  confirmed: true,
};

export const tamanTunDrIsmail: AreaContent = {
  slug: "taman-tun-dr-ismail",
  kind: "subtown",
  name: { en: "Taman Tun Dr Ismail", ms: "Taman Tun Dr Ismail", zh: "敦依斯迈花园（TTDI）" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service in TTDI",
    ms: "Servis Aircond di TTDI",
    zh: "TTDI 空调服务",
  },
  summary: {
    en: "Big landed houses, big living rooms, and the same 1.5HP unit the developer installed in 1985 — the most common undersizing problem in the Klang Valley.",
    ms: "Rumah landed besar, ruang tamu besar, dan unit 1.5HP yang sama dipasang pemaju pada 1985 — masalah kurang saiz paling biasa di Lembah Klang.",
    zh: "大宅、大客厅，还有开发商 1985 年装的那台 1.5 匹 —— 巴生谷最常见的匹数不足问题。",
  },
  intro: {
    en: [
      "TTDI was built as a garden suburb of two-storey terraces and bungalows, and most of those houses are now forty years old. The rooms have not changed size; the equipment in them has. A living room that was cooled by one 1.5HP window unit when the house was new is now asked to cool the same volume with the doors open to a kitchen extension, with five people in it, and it has never been the right capacity for that.",
      "This is the single most common thing we find here, and it is worth saying plainly: if the unit has never been cold enough on a hot afternoon, no amount of servicing will fix it. Servicing restores a few percent of performance. It does not add capacity. The honest conversation is about whether the room needs a larger unit or a second one, and we will have it before selling you a wash.",
      "The second thing is access to outdoor units. TTDI houses often have the compressor in a rear utility yard boxed in by a wall, a water tank and a washing machine, or on a roof extension with no ladder access. We look at that first, because a chemical wash on an inaccessible unit becomes a conversation about scaffolding that nobody budgeted for.",
    ],
    ms: [
      "TTDI dibina sebagai pinggir bandar taman dengan teres dua tingkat dan banglo, dan kebanyakan rumah itu kini berusia empat puluh tahun. Saiz bilik tidak berubah; peralatan di dalamnya berubah. Ruang tamu yang disejukkan oleh satu unit tingkap 1.5HP ketika rumah itu baharu kini diminta menyejukkan isipadu yang sama dengan pintu terbuka ke sambungan dapur, dengan lima orang di dalamnya, dan ia tidak pernah mempunyai kapasiti yang betul untuk itu.",
      "Ini perkara paling biasa yang kami temui di sini, dan wajar dikatakan terus: jika unit itu tidak pernah cukup sejuk pada petang panas, berapa kali pun diservis ia tidak akan diperbaiki. Servis memulihkan beberapa peratus prestasi. Ia tidak menambah kapasiti. Perbualan jujurnya ialah sama ada bilik itu perlukan unit lebih besar atau unit kedua, dan kami akan berbincang sebelum menjual cucian kepada anda.",
      "Perkara kedua ialah akses kepada unit luaran. Rumah TTDI sering meletakkan kompressor di halaman utiliti belakang yang terkurung oleh dinding, tangki air dan mesin basuh, atau pada sambungan bumbung tanpa akses tangga. Kami melihat itu dahulu, kerana cucian kimia pada unit yang tidak boleh dicapai menjadi perbualan tentang perancah yang tiada siapa bajetkan.",
    ],
    zh: [
      "TTDI 一开始是按花园郊区规划的 —— 两层排屋和独立式。如今大部分房子都四十岁了。房间尺寸没变，里面的设备变了。当年一台 1.5 匹窗机就能镇住的客厅，现在要对着敞开的厨房扩建、站着五个人，去冷同样的体积 —— 它从来就没有过对的匹数。",
      "这是这里我们发现最多的一件事，值得说白：如果这台机在炎热的下午从来就没凉够过，洗多少次都修不好。保养能恢复几个百分点的性能，它不会增加匹数。真正该谈的是这个房间要不要换大机、或者加第二台 —— 而我们会先谈这个，再卖您一次清洗。",
      "第二件事是室外机怎么够得着。TTDI 的房子常把压缩机塞在后院杂役区，被围墙、水箱和洗衣机围住，或者放在没有梯子能到的屋顶加建上。我们先看这个 —— 因为够不着的机组，一次化学清洗就会变成一场没人预算过的搭棚讨论。",
    ],
  },
  buildings: {
    en: [
      "Two-storey terraces and semi-detached houses from the 1980s with original pipe runs",
      "Bungalows along Jalan Athinahapan and Jalan Burhanuddin Helmi with multiple split systems",
      "Extended kitchens and family rooms cooled by units sized for the original footprint",
      "Shop-lots around the TTDI market with cassette units in first-floor offices",
      "Renovated houses where the air-cond piping was rerouted and not re-tested",
    ],
    ms: [
      "Teres dua tingkat dan rumah separa berasingan era 1980-an dengan laluan paip asal",
      "Banglo sepanjang Jalan Athinahapan dan Jalan Burhanuddin Helmi dengan pelbagai sistem split",
      "Dapur dan bilik keluarga yang disambung, disejukkan oleh unit yang bersaiz untuk keluasan asal",
      "Kedai di sekitar pasar TTDI dengan unit cassette di pejabat tingkat satu",
      "Rumah yang diubah suai di mana paip aircond dialihkan semula dan tidak diuji semula",
    ],
    zh: [
      "1980 年代的两层排屋与半独立式，管路多为原装",
      "Jalan Athinahapan、Jalan Burhanuddin Helmi 一带有数台分体机的独立式洋房",
      "扩建出来的厨房与家庭室，却用着按原面积配的机组",
      "TTDI 巴刹一带店屋，二楼办公室用嵌入式机",
      "装修时改过空调管路的房子 —— 改完没重新试过",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Units sized for the house as it was, not as it is",
        body: "Extensions, open-plan renovations and hotter summers have all moved the load, and the unit did not move with it. The tell is a unit that runs continuously on a hot afternoon and still sits two degrees above setpoint. Ask us to size it properly rather than booking another wash.",
      },
      {
        title: "Compressors with no air around them",
        body: "Rear utility yards in TTDI houses are often tightly enclosed. A condenser that cannot reject heat loses capacity exactly when you need it most — mid-afternoon. Moving the unit or adding a louvred door is a smaller job than replacing a compressor it killed.",
      },
    ],
    ms: [
      {
        title: "Unit bersaiz untuk rumah dahulu, bukan sekarang",
        body: "Sambungan, pengubahsuaian pelan terbuka dan musim panas yang lebih terik semuanya mengubah beban, dan unit itu tidak berubah bersamanya. Petandanya ialah unit yang berjalan berterusan pada petang panas dan masih dua darjah di atas setpoint. Minta kami saizkan dengan betul daripada menempah cucian lagi.",
      },
      {
        title: "Kompressor tanpa udara di sekelilingnya",
        body: "Halaman utiliti belakang rumah TTDI sering tertutup rapat. Kondenser yang tidak dapat membuang haba kehilangan kapasiti tepat ketika anda paling memerlukannya — tengah petang. Memindahkan unit atau menambah pintu louvre ialah kerja lebih kecil daripada menggantikan kompressor yang dibunuhnya.",
      },
    ],
    zh: [
      {
        title: "按「以前的房子」配的匹数，不是现在的",
        body: "扩建、开放式装修、越来越热的夏天，都把负荷推高了，而机组没有跟着走。判断点是：炎热的下午它一刻不停地转，却还差两度达不到设定值。请我们重新核算匹数，而不是再订一次清洗。",
      },
      {
        title: "压缩机周围没有空气",
        body: "TTDI 房子的后院杂役区往往封得很紧。排不出热的冷凝器，恰好在您最需要它的午后失去制冷量。把机组挪个位置、或者加一道百叶门的活，比换掉它害死的压缩机小得多。",
      },
    ],
  },
  access: {
    en: [
      "Gate codes and alarm codes needed at booking; most TTDI houses are gated even in daytime",
      "Rear-lane access for outdoor units where the utility yard is enclosed",
      "Resident parking permits in force around the market and commercial rows",
      "Renovation-era pipe runs may be concealed in new ceilings — we trace before we open anything",
    ],
    ms: [
      "Kod pagar dan kod penggera diperlukan semasa tempahan; kebanyakan rumah TTDI berpagar walaupun pada siang hari",
      "Akses lorong belakang untuk unit luaran di mana halaman utiliti tertutup",
      "Permit parkir penduduk berkuat kuasa di sekitar pasar dan deretan komersial",
      "Laluan paip era pengubahsuaian mungkin tersembunyi dalam siling baharu — kami menjejak sebelum membuka apa-apa",
    ],
    zh: [
      "预约时需提供大门密码与防盗铃密码；TTDI 大多数房子白天也是关着门的",
      "杂役区封闭的，室外机需从后巷进入",
      "巴刹与商业街一带实施居民停车许可",
      "装修时期的管路可能埋在新天花板里 —— 我们会先探测，再拆",
    ],
  },
  nearby: ["mont-kiara", "damansara", "bangsar", "kepong", "kampung-sungai-penchala"],
  postcodes: ["60000"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "The living room never really gets cold, even after a service. Is the unit too small?",
        answer: "Usually, yes. A 1.5HP unit from the 1980s in a large west-facing hall is doing half the work the room asks for, and no amount of cleaning changes the physics. We measure the room and tell you the capacity it needs before discussing any sale.",
      },
      {
        question: "Can we add a second unit without rewiring the house?",
        answer: "Often. A new point from the existing board is normally possible if there is a spare way and a sensible route outside. We confirm the spare way and the outdoor unit position first, and the electrical work is quoted separately by the electrician.",
      },
    ],
    ms: [
      {
        question: "Ruang tamu tidak pernah betul-betul sejuk walaupun selepas diservis. Unit terlalu kecil?",
        answer: "Biasanya ya. Unit 1.5HP dari era 1980-an dalam dewan besar yang menghadap matahari barat hanya melakukan separuh kerja yang diminta ruang itu, dan tiada cucian mengubah fizik. Kami ukur ruang dan beritahu kapasiti yang diperlukan sebelum bercakap soal jualan.",
      },
      {
        question: "Boleh tambah unit kedua tanpa mengubah pendawaian rumah?",
        answer: "Selalunya boleh. Titik baharu dari papan sedia ada biasanya mungkin jika ada laluan kosong dan laluan luar yang wajar. Kami sahkan laluan kosong dan kedudukan unit luar dahulu, dan kerja elektrik disebut harga berasingan oleh juruelektrik.",
      },
    ],
    zh: [
      {
        question: "客厅保养后还是不太冷，是机器太小吗？",
        answer: "通常是。1980 年代的 1.5 匹机器装在朝西的大厅里，只做了空间所需的一半工作，再怎么洗也改变不了物理。我们会先量空间，说出需要的匹数，再谈买卖。",
      },
      {
        question: "可以加一台机器，但不动整间屋子的线路吗？",
        answer: "多数可以。只要电箱还有空位、外墙有合理路由，从现有电箱加一点通常可行。我们先确认空位和室外机位置，电气工程由电工另行报价。",
      },
    ],
  },
};

export const kampungSungaiPenchala: AreaContent = {
  slug: "kampung-sungai-penchala",
  kind: "kampung",
  name: { en: "Kampung Sungai Penchala", ms: "Kampung Sungai Penchala", zh: "双溪本查拉村" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-cond Service in Sg Penchala",
    ms: "Servis Aircond di Kampung Sungai Penchala",
    zh: "双溪本查拉村空调服务",
  },
  summary: {
    en: "A wooded valley between TTDI and Damansara where leaves, not dust, are what stop an air-cond — and where the power supply is the other recurring problem.",
    ms: "Lembah berhutan antara TTDI dan Damansara di mana daun, bukan habuk, yang menghentikan aircond — dan bekalan kuasa ialah masalah berulang yang lain.",
    zh: "夹在 TTDI 与白沙罗之间的林谷 —— 让空调停摆的是树叶而不是灰尘，而另一个反复出现的问题是供电。",
  },
  intro: {
    en: [
      "Kampung Sungai Penchala sits in a valley that the city has grown around rather than through. The houses are a mix of original village homes, rebuilt bungalows and a handful of newer semi-detached units on the slope, and almost all of them are surrounded by mature trees. That single fact drives most of the service work here.",
      "Tree cover means the outdoor unit's condenser collects leaf litter, seed casings and fine organic dust that compacts into a mat rather than blowing away. A condenser in the open can go two years between deep cleans; one under a rain tree needs it every six months or it stops rejecting heat. The symptom is a unit that cools in the morning and cannot keep up by two in the afternoon.",
      "The second local reality is the electricity supply at the end of the valley. Voltage here sags on hot afternoons when every unit in the neighbourhood starts at once, and a compressor that is already marginal will fail to start under those conditions. We measure supply voltage as part of any call-out here, because diagnosing a 'dead' compressor without checking the supply is how people replace a part that was never the problem.",
    ],
    ms: [
      "Kampung Sungai Penchala terletak di lembah yang bandar telah tumbuh mengelilinginya dan bukan menembusinya. Rumahnya campuran rumah kampung asal, banglo yang dibina semula dan beberapa unit separa berasingan baharu di cerun, dan hampir semuanya dikelilingi pokok matang. Fakta tunggal itu memacu sebahagian besar kerja servis di sini.",
      "Litupan pokok bermakna kondenser unit luaran mengumpul sampah daun, kulit biji dan habuk organik halus yang memadat menjadi lapisan dan bukan ditiup pergi. Kondenser di kawasan terbuka boleh bertahan dua tahun antara cucian mendalam; yang di bawah pokok hujan memerlukannya setiap enam bulan atau ia berhenti membuang haba. Gejalanya ialah unit yang menyejuk pada waktu pagi dan tidak dapat menampung menjelang pukul dua petang.",
      "Realiti tempatan kedua ialah bekalan elektrik di hujung lembah. Voltan di sini menurun pada petang panas apabila setiap unit di kejiranan bermula serentak, dan kompressor yang sudah marginal akan gagal bermula dalam keadaan itu. Kami mengukur voltan bekalan sebagai sebahagian daripada mana-mana lawatan di sini, kerana mendiagnosis kompressor 'mati' tanpa memeriksa bekalan ialah cara orang menggantikan alat ganti yang tidak pernah menjadi masalah.",
    ],
    zh: [
      "双溪本查拉村位于一个山谷里 —— 城市是绕着它长起来的，不是穿过它。房子是原住民房、重建的独立式，加上坡上几栋较新的半独立，几乎全部被成年大树围着。就这一个事实，决定了这里大部分的保养工作。",
      "树冠茂密，意味着室外机冷凝器会积落叶、种壳和细小的有机粉尘 —— 那些东西会压成一层毡，而不是被吹走。露天的冷凝器可以两年深洗一次；一棵雨树底下的，六个月不洗就排不出热。症状是：早上还凉，到下午两点就顶不住了。",
      "第二个本地现实是谷底的供电。炎热的下午，街坊每一台机同时启动，这里的电压就会往下塌；一台本来就勉强的压缩机，在那样的条件下根本起不来。所以在这里每一次上门，我们都会量供电电压 —— 因为不查供电就判定「压缩机死了」，正是人们换掉一个从来不是问题的零件的做法。",
    ],
  },
  buildings: {
    en: [
      "Original village houses with single-room window or wall units",
      "Rebuilt bungalows and semi-detached homes on the valley slope",
      "Homestays and small guesthouses converted from larger houses",
      "Orchard and small-holding buildings with occasional-use cooling",
      "Newer gated clusters at the TTDI end of the valley",
    ],
    ms: [
      "Rumah kampung asal dengan unit tingkap atau dinding satu bilik",
      "Banglo dan rumah separa berasingan yang dibina semula di cerun lembah",
      "Homestay dan rumah tetamu kecil yang diubah daripada rumah lebih besar",
      "Bangunan dusun dan ladang kecil dengan penyejukan kegunaan sekali-sekala",
      "Kluster berpagar baharu di hujung lembah berhampiran TTDI",
    ],
    zh: [
      "原住民房，多为单间窗机或壁挂机",
      "谷坡上重建的独立式与半独立式",
      "由大房子改造的民宿与小客栈",
      "果园与小农地上的建筑，制冷为间歇使用",
      "山谷靠 TTDI 一端的新围篱小区",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Condensers matted with leaf litter",
        body: "Under rain trees and mango trees the condenser fins fill with organic matter that will not rinse out with a hose. It has to be combed and flushed from the inside out. Left alone, the unit loses capacity gradually and then fails on the hottest week of the year, which is exactly when everyone else calls too.",
      },
      {
        title: "Compressors that will not start on a low-voltage afternoon",
        body: "End-of-line supply in the valley sags when demand peaks. The unit clicks, hums and trips, and by evening it works again. That pattern is a supply problem or a marginal capacitor, not a dead compressor — and it needs measuring, not guessing.",
      },
      {
        title: "Damp and insects in idle units",
        body: "Homestays and orchard buildings that sit unused for weeks collect moisture and nesting insects in the indoor unit. The first run after a long gap smells and the drain is often blocked by debris. A pre-season check costs less than the complaint from a guest.",
      },
    ],
    ms: [
      {
        title: "Kondenser bertutup sampah daun",
        body: "Di bawah pokok hujan dan pokok mangga, sirip kondenser dipenuhi bahan organik yang tidak akan larut dibilas hos. Ia perlu disikat dan dibilas dari dalam ke luar. Jika dibiarkan, unit kehilangan kapasiti beransur-ansur dan kemudian gagal pada minggu paling panas tahun itu, iaitu tepat ketika semua orang lain juga menelefon.",
      },
      {
        title: "Kompressor yang tidak mahu bermula pada petang voltan rendah",
        body: "Bekalan di hujung talian dalam lembah menurun apabila permintaan memuncak. Unit berbunyi klik, berdengung dan trip, dan menjelang petang ia berfungsi semula. Corak itu ialah masalah bekalan atau kapasitor marginal, bukan kompressor mati — dan ia perlu diukur, bukan diteka.",
      },
      {
        title: "Lembap dan serangga dalam unit terbiar",
        body: "Homestay dan bangunan dusun yang tidak digunakan selama beberapa minggu mengumpul kelembapan dan serangga bersarang dalam unit dalaman. Larian pertama selepas jeda panjang berbau dan saliran sering tersumbat oleh serpihan. Pemeriksaan pra-musim lebih murah daripada aduan tetamu.",
      },
    ],
    zh: [
      {
        title: "冷凝器被落叶糊成一张毡",
        body: "雨树和芒果树底下，冷凝器翅片塞满有机物 —— 用水管冲不掉，得从里往外梳、往外冲。放着不管，机器会一点点掉制冷量，然后在全年最热的那一周彻底罢工 —— 而那正是所有人同时打电话的那一周。",
      },
      {
        title: "在低电压的午后起不来的压缩机",
        body: "用电高峰时，谷底末端的供电会往下塌。机器咔一声、嗡嗡响、跳掉，到晚上又好了。这个模式指向供电问题或一个临界电容，不是压缩机死了 —— 它需要被测量，不是被猜。",
      },
      {
        title: "闲置机组里的潮气和虫",
        body: "空置几周的民宿和果园建筑，室内机会积潮气、招虫子筑巢。隔了很久第一次开机，味道很重，排水常常被杂物堵上。开季前查一次，比客人的投诉便宜。",
      },
    ],
  },
  access: {
    en: [
      "Narrow single-lane kampung roads with no turning space — we confirm vehicle size before dispatch",
      "Some houses are reached on foot from the road; equipment is carried in",
      "Gated clusters at the TTDI end need a guard-house entry and a named visitor",
      "Mobile coverage is poor in parts of the valley, so we confirm the meeting point in writing beforehand",
    ],
    ms: [
      "Jalan kampung lorong tunggal yang sempit tanpa ruang pusing — kami sahkan saiz kenderaan sebelum dihantar",
      "Sesetengah rumah dicapai dengan berjalan kaki dari jalan; peralatan dibawa masuk",
      "Kluster berpagar di hujung TTDI memerlukan kemasukan rumah pengawal dan pelawat bernama",
      "Liputan mudah alih lemah di sebahagian lembah, jadi kami sahkan titik pertemuan secara bertulis lebih awal",
    ],
    zh: [
      "单车道村路、没有掉头空间 —— 派车前我们会先确认车辆尺寸",
      "有些房子要从路边走进去，设备得搬",
      "TTDI 一端的围篱小区需经保安亭登记、并报上访客姓名",
      "谷内部分路段手机信号弱，所以我们会事先书面确认碰面地点",
    ],
  },
  nearby: ["taman-tun-dr-ismail", "mont-kiara", "damansara", "kepong", "bangsar"],
  postcodes: ["60000"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Leaves keep blocking the outdoor unit. Is there anything permanent to do?",
        answer: "Yes: raise the unit off the ground, fit a mesh guard on the intake side, and clear the condenser during every wash. We also check the fan blade balance, because debris that has passed through bends it and the vibration is what kills the motor later.",
      },
      {
        question: "After heavy rain the unit trips the breaker. Is that the air-cond or the house?",
        answer: "It can be either, and both are electrical faults. Moisture in the outdoor unit's terminal cover, a cracked capacitor or a failing compressor start component all trip a breaker after rain. Stop using it and have the insulation tested before anything else.",
      },
    ],
    ms: [
      {
        question: "Daun sentiasa menyekat unit luar. Ada penyelesaian kekal?",
        answer: "Ada: tinggikan unit dari tanah, pasang jaringan pada bahagian ambilan udara, dan bersihkan kondenser pada setiap cucian. Kami juga periksa keseimbangan bilah kipas, kerana serpihan yang melaluinya membengkokkannya dan getaran itulah yang merosakkan motor kemudian.",
      },
      {
        question: "Selepas hujan lebat unit trip pemutus. Itu aircond atau rumah?",
        answer: "Boleh jadi kedua-duanya, dan kedua-duanya kerosakan elektrik. Kelembapan dalam penutup terminal unit luar, kapasitor retak atau komponen mula kompressor yang hampir rosak semuanya menyebabkan trip selepas hujan. Hentikan penggunaan dan uji penebat dahulu.",
      },
    ],
    zh: [
      {
        question: "室外机老是被树叶堵住，有办法一劳永逸吗？",
        answer: "有：把机器垫高离地、在进风侧加网罩、每次清洗都清冷凝器。我们也会检查风叶平衡，因为穿过去的碎叶会把叶片打歪，震动就是日后烧马达的原因。",
      },
      {
        question: "下大雨后机器会跳闸，是空调还是家里的电？",
        answer: "两者都可能，而且都是电气故障。室外机接线盖进水、电容开裂、压缩机启动元件老化，都会在雨后跳闸。先停用，做绝缘测试，再谈其他。",
      },
    ],
  },
};

export const klSentral: AreaContent = {
  slug: "kl-sentral",
  kind: "commercial",
  name: { en: "KL Sentral", ms: "KL Sentral", zh: "吉隆坡中环" },
  region: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  parent: { en: "Kuala Lumpur", ms: "Kuala Lumpur", zh: "吉隆坡" },
  headline: {
    en: "Air-Cond Service around KL Sentral",
    ms: "Servis Aircond di sekitar KL Sentral",
    zh: "吉隆坡中环一带空调服务",
  },
  summary: {
    en: "Transit-hub buildings that cannot shut down, worked on overnight and inside a mall's operating rules rather than a house's.",
    ms: "Bangunan hab transit yang tidak boleh berhenti beroperasi, dikerjakan pada waktu malam dan dalam peraturan operasi pusat beli-belah, bukan rumah.",
    zh: "转运枢纽里的建筑不能停 —— 工程排在夜里，要遵守的是商场的运营规定，而不是住家的。",
  },
  intro: {
    en: [
      "KL Sentral is not really a neighbourhood; it is a machine that moves a hundred thousand people a day, and the buildings around it are built to keep that machine running. Cooling here is not comfort, it is continuity. A failed split unit in an office is an afternoon's inconvenience; a failed unit in a station-linked retail unit is a shutdown with a queue outside.",
      "That changes the shape of the work. Almost everything is scheduled outside operating hours — after ten at night, before six in the morning — and almost everything needs a permit, a nominated technician, an induction and often a spotter. Loading and unloading happens in a service bay with a booking slot, not at the front door.",
      "The buildings also mix systems in ways that matter. A single address can have a central chiller serving the common areas and wall or cassette units in the tenancies — and the maintenance contract may cover only part of it. We are explicit at quoting about which system we are touching: chillers, ducted and concealed systems, VRV and VRF are outside what we take, so 'the air-cond is not cold' is answered by saying which machine we are actually there for.",
    ],
    ms: [
      "KL Sentral bukan benar-benar kejiranan; ia mesin yang menggerakkan seratus ribu orang sehari, dan bangunan di sekelilingnya dibina untuk memastikan mesin itu terus berjalan. Penyejukan di sini bukan keselesaan, ia kesinambungan. Unit split yang gagal di pejabat ialah kesulitan satu petang; unit yang gagal di premis runcit berpaut stesen ialah penutupan operasi dengan barisan menunggu di luar.",
      "Itu mengubah bentuk kerja. Hampir semuanya dijadualkan di luar waktu operasi — selepas pukul sepuluh malam, sebelum pukul enam pagi — dan hampir semuanya memerlukan permit, juruteknik yang dicalonkan, induksi dan selalunya pemantau. Memuat dan memunggah berlaku di ruang servis dengan slot tempahan, bukan di pintu hadapan.",
      "Bangunan itu juga mencampurkan sistem dengan cara yang penting. Satu alamat boleh mempunyai pendingin pusat yang melayani kawasan umum serta unit dinding atau cassette dalam penyewaan — dan kontrak penyelenggaraan mungkin meliputi sebahagiannya sahaja. Kami jelas semasa menyebut harga tentang sistem mana yang kami sentuh: pendingin pusat, sistem bersalur dan tersorok, VRV dan VRF di luar bidang kami, jadi 'aircond tak sejuk' dijawab dengan menyatakan mesin mana yang kami datang untuk servis.",
    ],
    zh: [
      "吉隆坡中环其实不是一个街区，它是一台每天运送十万人的机器，而周围的建筑是为让这台机器不停转而盖的。这里的制冷不是舒适，是连续性。写字楼里一台分体机坏了是一个下午的麻烦；连通车站的商铺里一台坏了，是拉闸停业，门口还排着队。",
      "这决定了工作的形态。几乎所有工程都排在营业时间之外 —— 晚上十点以后、早上六点以前 —— 而且几乎都要许可证、指定技师、安全培训，往往还要一名监护人。装卸在服务货梯口按预约时段进行，不在大门口。",
      "这些楼还把不同的系统混在一起，这一点很要命。同一个地址里，公共区可能是中央冷水机组，租户里是壁挂机或天花机 —— 而保养合同可能只覆盖其中一部分。我们报价时会写清楚动的是哪一套系统：中央冷水机组、风管机与隐藏式系统、VRV 与 VRF 都不在我们范围内，所以「空调不冷」这句话，我们会先说明是为哪台机器上门。",
    ],
  },
  buildings: {
    en: [
      "Grade-A office towers with cassette units in each tenancy",
      "Station-linked retail and F&B units with packaged or cassette units",
      "Serviced apartments and hotels running cooling around the clock",
      "Back-of-house rooms, server closets and security offices with dedicated units",
      "Basement tenancies where condensate has to be pumped, not drained",
    ],
    ms: [
      "Menara pejabat Gred A dengan penyewaan split berdukting tingkat demi tingkat",
      "Premis runcit dan F&B berpaut stesen dengan unit pakej atau cassette",
      "Apartmen berkhidmat dan hotel yang menjalankan penyejukan sepanjang masa",
      "Bilik belakang rumah, bilik pelayan dan pejabat keselamatan dengan unit khusus",
      "Premis bawah tanah di mana kondensat perlu dipam, bukan disalirkan",
    ],
    zh: [
      "甲级写字楼，每层租户用天花机",
      "连通车站的零售与餐饮铺位，多为柜式机或嵌入式机",
      "24 小时制冷的服务式公寓与酒店",
      "后场房间、机房与保安室，配专用机组",
      "地下室铺位，冷凝水必须泵走而不是自流",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Condensate that has to be pumped, and pumps that fail silently",
        body: "Basement and mid-level tenancies cannot drain by gravity, so each unit has a condensate pump. When a pump fails it does not stop the cooling — it quietly overflows, and the first evidence is a stain on the ceiling of the floor below. We test pumps on every visit here rather than waiting for the stain to appear in a shop.",
      },
      {
        title: "Filters nobody is responsible for",
        body: "In a tenanted office the landlord maintains the chiller, the tenant maintains their splits, and the boundary is often unclear. The filters in the ceiling void are the first casualty. A quarterly filter change is cheap; the compressor that runs against a blocked filter for a year is not.",
      },
      {
        title: "Night work that runs past its permit",
        body: "A chemical wash quoted as ninety minutes becomes two and a half hours when the lift booking ends at midnight. We quote night work with the lift window built in, and we tell you before the job whether it fits in one shift or needs two.",
      },
    ],
    ms: [
      {
        title: "Kondensat yang perlu dipam, dan pam yang gagal secara senyap",
        body: "Premis bawah tanah dan pertengahan tidak boleh menyalir secara graviti, jadi setiap unit mempunyai pam kondensat. Apabila pam gagal ia tidak menghentikan penyejukan — ia melimpah secara senyap, dan bukti pertama ialah kesan pada siling tingkat di bawahnya. Kami menguji pam pada setiap lawatan di sini dan bukan menunggu kesan itu muncul di kedai.",
      },
      {
        title: "Penapis yang tiada siapa bertanggungjawab",
        body: "Dalam pejabat yang disewa, tuan tanah menyelenggara pendingin, penyewa menyelenggara split mereka, dan sempadannya sering tidak jelas. Penapis dalam ruang siling ialah mangsa pertama. Penukaran penapis setiap suku tahun murah; kompressor yang berjalan melawan penapis tersumbat selama setahun tidak.",
      },
      {
        title: "Kerja malam yang melebihi permitnya",
        body: "Cucian kimia yang disebut sembilan puluh minit menjadi dua setengah jam apabila tempahan lif berakhir pada tengah malam. Kami menyebut harga kerja malam dengan tetingkap lif sudah dikira, dan kami beritahu anda sebelum kerja sama ada ia muat dalam satu syif atau perlu dua.",
      },
    ],
    zh: [
      {
        title: "必须泵走的冷凝水，和悄悄坏掉的泵",
        body: "地下室和中层铺位没法靠重力排水，所以每台机都配一台排水泵。泵坏了并不会停止制冷 —— 它会悄悄溢水，第一个证据是楼下那层的天花板水渍。在这里我们每次上门都测泵，不等商场里出现那块渍。",
      },
      {
        title: "没有人为它负责的滤网",
        body: "在出租写字楼里，业主管冷水机组，租户管自己的分体机，而这条界线常常糊涂。天花板里的滤网是第一牺牲品。一季度换一次滤网很便宜；对着堵死的滤网跑了一年的压缩机不便宜。",
      },
      {
        title: "超过许可时间的夜间作业",
        body: "报九十分钟的化学清洗，电梯预约在午夜截止时就会变成两个半小时。我们的夜间报价已把电梯窗口算进去，而且在动工前就告诉您：一个班够不够，还是要两个。",
      },
    ],
  },
  access: {
    en: [
      "Loading bay slots are booked, not requested — we give you the arrival window in writing",
      "Building induction and a nominated-technician list are required for every site here",
      "Service lift bookings must cover the full job, including clean-up and re-installation",
      "Night work insurance certificates and safety documentation are supplied before the first visit, not after",
    ],
    ms: [
      "Slot ruang muat di tempah, bukan diminta — kami beri tetingkap ketibaan secara bertulis",
      "Induksi bangunan dan senarai juruteknik bercalon diperlukan untuk setiap lokasi di sini",
      "Tempahan lif servis mesti meliputi keseluruhan kerja, termasuk pembersihan dan pemasangan semula",
      "Sijil insurans kerja malam dan dokumentasi keselamatan dibekalkan sebelum lawatan pertama, bukan selepas",
    ],
    zh: [
      "装卸货位是预约制，不是申请制 —— 我们会书面给您到场时间窗",
      "这里每个工地都要做安全培训并提交指定技师名单",
      "服务电梯的预约时段必须覆盖整项工程，包含收尾清理与复位安装",
      "夜间作业保险与安全文件在第一次上门之前提交，不是之后",
    ],
  },
  nearby: ["bangsar", "kuala-lumpur-city", "bukit-bintang", "setapak", "cheras"],
  postcodes: ["50470", "50480"],
  confirmed: true,
  faqs: {
    en: [
      {
        question: "Can you work overnight in a building that cannot shut down?",
        answer: "Yes, when the building allows it. The visit is booked in advance and quoted separately from a normal-hours job, the crew signs in after closing, and the unit is handed back before the doors open.",
      },
      {
        question: "A retail floor has twelve cassettes. How long does that take?",
        answer: "A wash on twelve cassettes is roughly two nights if trading cannot stop, because we do six at a time and leave half the floor running. That also keeps the condensate pumps cycling normally instead of being off for a whole day.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda bekerja sepanjang malam di bangunan yang tidak boleh tutup?",
        answer: "Boleh, apabila bangunan membenarkannya. Lawatan ditempah lebih awal dan disebut harga berasingan daripada kerja waktu biasa, krew mendaftar selepas tutup, dan unit diserahkan semula sebelum pintu dibuka.",
      },
      {
        question: "Satu tingkat runcit ada dua belas cassette. Berapa lama?",
        answer: "Cucian dua belas cassette mengambil kira-kira dua malam jika perniagaan tidak boleh berhenti, kerana kami buat enam pada satu masa dan biarkan separuh tingkat beroperasi. Itu juga memastikan pam kondensat terus berbasikal normal dan bukan dimatikan sehari penuh.",
      },
    ],
    zh: [
      {
        question: "不能停业的大楼，可以夜间施工吗？",
        answer: "可以，前提是建筑物允许。这类上门须提前预约，并与正常时段工程分开报价；班组在打烊后登记进场，开门前把机器交回。",
      },
      {
        question: "一层商场有十二台天花机，要多久？",
        answer: "若不能停业，十二台清洗大约要两个晚上 —— 我们一次做六台，留一半继续运转。这样冷凝水泵也能照常循环，而不是整天停摆。",
      },
    ],
  },
};
