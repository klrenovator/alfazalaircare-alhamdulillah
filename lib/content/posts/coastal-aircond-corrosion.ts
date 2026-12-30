import type { BlogPost } from "@/lib/content/types";

/**
 * Technical guide — salt air and the outdoor unit.
 *
 * Written for the western Selangor corridor (Klang, Port Klang, Banting) where
 * a five-year-old outdoor unit can be at the end of its life while the indoor
 * unit is untouched. No invented figures: everything priced is a published row.
 */
const post: BlogPost = {
  slug: "coastal-aircond-corrosion",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "Air-cond by the sea: what salt air does to the outdoor unit, and when to look",
    ms: "Aircond di tepi laut: apa yang udara masin lakukan pada unit luar, dan bila perlu diperiksa",
    zh: "海边的空调：盐雾对室外机做了什么，什么时候该看",
  },
  excerpt: {
    en: "In Klang and along the coast, a five-year-old outdoor unit can be finished while the indoor unit is untouched. Aluminium fins, copper tubes, brackets and the outdoor board all corrode — at different speeds, with different warnings.",
    ms: "Di Klang dan sepanjang pesisir, unit luar berusia lima tahun boleh sudah tamat sementara unit dalaman tidak terjejas. Sirip aluminium, paip tembaga, braket dan papan litar luar semuanya berkarat — pada kadar berbeza, dengan amaran berbeza.",
    zh: "在巴生和沿海地带，五年机龄的室外机可能已经报废，室内机却毫发无损。铝翅片、铜管、支架和室外电路板都会腐蚀 —— 速度不同，征兆也不同。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/coastal-aircond-corrosion.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A weathered outdoor air-conditioner unit on a coastal balcony, its aluminium fins showing white corrosion and its bracket rusted",
      ms: "Unit penghawa dingin luar yang lusuh di balkoni pesisir, sirip aluminiumnya menunjukkan kakisan putih dan braketnya berkarat",
      zh: "海边阳台上一台老化的空调室外机，铝翅片泛白腐蚀，支架生锈",
    },
  },
  body: {
    en: [
      {
        heading: "Salt is a slow fault, and it starts outside",
        paragraphs: [
          "Every air-cond in Malaysia lives in heat and humidity. A unit within a kilometre or two of the sea lives in something else as well: air carrying salt, which settles on every surface the outdoor fan pulls it across and stays there when the water evaporates.",
          "Salt does two things. It is hygroscopic — it holds moisture against the metal long after the rain has stopped — and it is electrically conductive when wet, which matters on a circuit board. Together, they turn a five-year-old outdoor unit on the Klang coast into something a five-year-old unit in Setia Alam is not.",
          "The indoor unit is largely protected by the building. This is a guide about the half of the machine that is not.",
        ],
      },
      {
        heading: "What corrodes, in the order it usually happens",
        paragraphs: [
          "First the aluminium fins of the outdoor coil. Aluminium in salt air oxidises to a white powder, and once the fin edges start powdering they stop shedding water and start trapping it. The coil loses surface area exactly where it needs it most, and the machine has to work harder to reject the same heat.",
          "Then the copper. Salt plus moisture plus a dissimilar metal at a joint is a corrosion cell, and copper can develop pinholes — which appear as a slow gas loss that nobody can find, then a top-up that lasts three months instead of three years.",
          "Then the steel: brackets, screws, the frame of the outdoor unit. A rusted bracket does not just look bad; it lets the unit move, and a moving outdoor unit transmits vibration into the wall and stresses the pipe joints at the very place that just started leaking.",
          "Finally the electronics. The outdoor board and its connectors sit in the airflow, and a green crust on a connector is an intermittent fault that reads as a dozen different error codes depending on the day.",
        ],
      },
      {
        heading: "The four warnings, and what each costs later",
        paragraphs: [
          "White powder on the fins is the earliest and cheapest warning. It is answered by washing the outdoor coil, which happens inside a normal service or a chemical wash — RM 120–170 for a wall unit's service, RM 160–250 for a wash. Fresh water rinsing, done more often than inland, is most of the remedy.",
          "Green marks on copper at a joint means the leak has already started or is about to. Detection is RM 120, a minor copper repair is RM 180–300, and a major one starts at RM 300 — plus gas at RM 3 per PSI for R32 and R410A, RM 2.50 for R22.",
          "Rust on the bracket is RM 50 for a standard set or RM 85 for heavy-duty, which is the cheapest item on this page and the one most often deferred until the unit has already shifted.",
          "A corroded outdoor board is where the arithmetic turns. A universal board is RM 350–550, an OEM board RM 550–1,000, an inverter board RM 650–1,500 — on a unit whose outdoor coil may also be powdering. At that point the honest conversation is about the whole outdoor half, not the part.",
        ],
        table: {
          head: ["What you see", "What it is", "What it costs if left"],
          rows: [
            ["White powder on the outdoor fins", "Aluminium oxide; the coil is losing surface", "Wash RM 160–250 now; poor heat rejection and higher current later"],
            ["Green crust at a copper joint", "A corrosion cell, usually already leaking", "Detection RM 120 + copper repair RM 180–300 + gas RM 3 per PSI"],
            ["Rust on the bracket or frame", "Steel losing section; the unit can move", "Bracket RM 50 standard / RM 85 heavy-duty"],
            ["Green film on the outdoor board", "Salt on connectors; intermittent faults", "Board RM 350–550 universal, RM 650–1,500 inverter"],
            ["Paint lifting on the casing", "Cosmetic at first, then water into the electrics", "Not priced — it is a replacement, not a repair"],
          ],
        },
      },
      {
        heading: "Why the same unit ages differently two streets apart",
        paragraphs: [
          "Salt load falls off with distance and with shelter. A unit on a balcony facing the sea, on the second floor, with nothing between it and the water, sees far more salt than one on the sheltered side of the same building — and both are in the same postcode.",
          "Wind matters more than distance in some cases: a sea breeze funnelled between blocks can carry salt several hundred metres inland, while a unit tucked behind a wall 200 metres from the water may never see spray. Look at what your outdoor unit faces, not at the map.",
          "The monsoon changes it too. During the north-east monsoon the western coast gets rain that washes salt off surfaces, and between storms the salt stays put. A unit that is fine in January can be powdering by April if nothing rinses it.",
        ],
      },
      {
        heading: "What actually helps",
        paragraphs: [
          "Rinse the outdoor coil with fresh water, more often than an inland unit needs. Not a pressure washer at close range — that bends the fins and drives water into the electrics — but a hose and a soft brush, with the power off. This is the single most effective thing a coastal owner can do.",
          "Keep the outdoor unit out of direct spray and out of the prevailing wind if the building allows it. A unit under a ledge or behind a screen lasts longer than one on an open rail, and this is a placement decision at installation, not a repair.",
          "Fit the heavy-duty bracket at RM 85 rather than the standard at RM 50 where the wall is exposed. It is the difference between a set that is still doing its job in eight years and one that lets go.",
          "Shorten the wash interval. The rule on this site is a chemical wash once a year for a bedroom in daily use; within a kilometre of the sea, do not stretch it, and rinse in between.",
        ],
      },
      {
        heading: "What we do not do, and will not pretend to",
        paragraphs: [
          "We do not apply anti-corrosion coatings to a coil, and we do not sell one as a treatment. A coated coil is a manufacturer's build option — some brands offer a corrosion-resistant finish from the factory — and a coating applied to a coil that is already powdering is paint over rust.",
          "We cannot replace just the outdoor coil on most domestic splits. There is no row for it on our list because it is not a job we sell; when the coil is gone, the choice is a new outdoor unit or a new system, and both are quoted as equipment, not as service.",
          "And we will not top up gas on a coastal unit without a leak test. A pinhole in a copper line is exactly what this climate produces, and a top-up at RM 3 per PSI that buys three months is the most expensive way to avoid a RM 120 test.",
        ],
      },
      {
        heading: "A five-minute check, once a year",
        paragraphs: [
          "Power off. Look at the outdoor coil through the grille: silver fins are healthy, white powder is not. Look at the pipe joints where they enter the wall: bright copper is fine, green is a leak waiting. Look at the bracket: paint is fine, flaking rust with a gap at the wall is not.",
          "Then look at the outdoor board's connectors if they are visible behind the cover — a green film there explains intermittent faults that nobody can reproduce on demand.",
          "Photograph all four and keep the date. On the coast, that set of four photographs a year is a better service record than any invoice, because it shows the rate at which the machine is ageing, and it tells you when to stop spending.",
        ],
      },
    ],
    ms: [
      {
        heading: "Garam ialah kerosakan perlahan, dan ia bermula di luar",
        paragraphs: [
          "Setiap aircond di Malaysia hidup dalam panas dan kelembapan. Unit dalam jarak satu atau dua kilometer dari laut hidup dalam sesuatu yang lain juga: udara yang membawa garam, yang mendap pada setiap permukaan yang dilalui kipas luar dan kekal di situ apabila air menyejat.",
          "Garam melakukan dua perkara. Ia higroskopik — ia memegang lembapan pada logam lama selepas hujan berhenti — dan ia mengalirkan elektrik apabila basah, yang penting pada papan litar. Bersama-sama, ia menjadikan unit luar berusia lima tahun di pesisir Klang sesuatu yang bukan unit lima tahun di Setia Alam.",
          "Unit dalaman sebahagian besarnya dilindungi oleh bangunan. Ini panduan tentang separuh mesin yang tidak.",
        ],
      },
      {
        heading: "Apa yang berkarat, mengikut urutan biasa",
        paragraphs: [
          "Pertama sirip aluminium gegelung luar. Aluminium dalam udara masin teroksida menjadi serbuk putih, dan apabila tepi sirip mula berbecak ia berhenti menyalirkan air dan mula memerangkapnya. Gegelung kehilangan luas permukaan tepat di tempat ia paling memerlukannya, dan mesin perlu bekerja lebih keras untuk membuang haba yang sama.",
          "Kemudian tembaga. Garam ditambah lembapan ditambah logam berbeza pada sambungan membentuk sel kakisan, dan tembaga boleh mendapat lubang halus — yang muncul sebagai kehilangan gas perlahan yang tiada siapa dapat cari, kemudian tambahan yang bertahan tiga bulan dan bukan tiga tahun.",
          "Kemudian keluli: braket, skru, rangka unit luar. Braket berkarat bukan sekadar hodoh; ia membiarkan unit bergerak, dan unit luar yang bergerak memindahkan getaran ke dinding dan menekan sambungan paip tepat di tempat yang baru mula bocor.",
          "Akhirnya elektronik. Papan luar dan penyambungnya berada dalam aliran udara, dan kerak hijau pada penyambung ialah kerosakan berselang yang terbaca sebagai selusin kod ralat berbeza bergantung pada hari.",
        ],
      },
      {
        heading: "Empat amaran, dan kosnya kemudian",
        paragraphs: [
          "Serbuk putih pada sirip ialah amaran paling awal dan paling murah. Ia dijawab dengan mencuci gegelung luar, yang berlaku dalam servis biasa atau cucian kimia — RM 120–170 untuk servis unit dinding, RM 160–250 untuk cucian. Bilasan air bersih, dibuat lebih kerap daripada di pedalaman, ialah sebahagian besar penawarnya.",
          "Kesan hijau pada tembaga di sambungan bermakna kebocoran sudah bermula atau hampir. Pengesanan RM 120, pembaikan tembaga kecil RM 180–300, dan yang besar bermula RM 300 — ditambah gas RM 3 per PSI untuk R32 dan R410A, RM 2.50 untuk R22.",
          "Karat pada braket ialah RM 50 untuk set standard atau RM 85 untuk tugas berat, iaitu item termurah di halaman ini dan yang paling kerap ditangguhkan sehingga unit sudah bergerak.",
          "Papan luar yang berkarat ialah tempat kira-kira berubah. Papan universal RM 350–550, papan OEM RM 550–1,000, papan inverter RM 650–1,500 — pada unit yang gegelung luarnya mungkin juga sedang berbecak. Pada ketika itu perbualan jujur ialah tentang separuh luar keseluruhan, bukan bahagiannya.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Apa itu", "Kos jika dibiarkan"],
          rows: [
            ["Serbuk putih pada sirip luar", "Aluminium oksida; gegelung kehilangan permukaan", "Cucian RM 160–250 sekarang; pembuangan haba lemah dan arus lebih tinggi kemudian"],
            ["Kerak hijau pada sambungan tembaga", "Sel kakisan, biasanya sudah bocor", "Pengesanan RM 120 + pembaikan tembaga RM 180–300 + gas RM 3 per PSI"],
            ["Karat pada braket atau rangka", "Keluli kehilangan keratan; unit boleh bergerak", "Braket RM 50 standard / RM 85 tugas berat"],
            ["Filem hijau pada papan luar", "Garam pada penyambung; kerosakan berselang", "Papan RM 350–550 universal, RM 650–1,500 inverter"],
            ["Cat terangkat pada selongsong", "Kosmetik pada mulanya, kemudian air masuk ke elektrik", "Tiada harga — ia penggantian, bukan pembaikan"],
          ],
        },
      },
      {
        heading: "Mengapa unit yang sama menua berbeza dua jalan jauhnya",
        paragraphs: [
          "Beban garam menurun dengan jarak dan dengan perlindungan. Unit di balkoni menghadap laut, di tingkat dua, tanpa apa-apa antara ia dan air, melihat garam jauh lebih banyak daripada unit di sebelah bangunan yang terlindung — dan kedua-duanya dalam poskod yang sama.",
          "Angin lebih penting daripada jarak dalam sesetengah kes: bayu laut yang disalurkan antara blok boleh membawa garam beberapa ratus meter ke darat, sementara unit tersorok di belakang dinding 200 meter dari air mungkin tidak pernah melihat semburan. Lihat apa yang dihadapi unit luar anda, bukan peta.",
          "Monsun juga mengubahnya. Semasa monsun timur laut, pesisir barat menerima hujan yang membasuh garam dari permukaan, dan antara ribut garam kekal. Unit yang baik pada Januari boleh berbecak menjelang April jika tiada apa membilasnya.",
        ],
      },
      {
        heading: "Apa yang benar-benar membantu",
        paragraphs: [
          "Bilas gegelung luar dengan air bersih, lebih kerap daripada keperluan unit di pedalaman. Bukan pencuci tekanan jarak dekat — itu membengkokkan sirip dan menolak air ke dalam elektrik — tetapi hos dan berus lembut, dengan kuasa dimatikan. Ini satu perkara paling berkesan yang boleh dibuat pemilik di pesisir.",
          "Jauhkan unit luar daripada semburan langsung dan daripada angin lazim jika bangunan mengizinkan. Unit di bawah birai atau di belakang penghadang bertahan lebih lama daripada yang di rel terbuka, dan ini keputusan peletakan semasa pemasangan, bukan pembaikan.",
          "Pasang braket tugas berat pada RM 85 dan bukan standard RM 50 di tempat dinding terdedah. Ia perbezaan antara set yang masih menjalankan tugasnya dalam lapan tahun dan yang terlepas.",
          "Pendekkan selang cucian. Peraturan di laman ini ialah cucian kimia sekali setahun untuk bilik tidur penggunaan harian; dalam satu kilometer dari laut, jangan panjangkan, dan bilas di antaranya.",
        ],
      },
      {
        heading: "Apa yang kami tidak buat, dan tidak akan berpura-pura",
        paragraphs: [
          "Kami tidak menyapu salutan anti-kakisan pada gegelung, dan kami tidak menjualnya sebagai rawatan. Gegelung bersalut ialah pilihan binaan pengeluar — sesetengah jenama menawarkan kemasan tahan kakisan dari kilang — dan salutan yang disapu pada gegelung yang sudah berbecak ialah cat di atas karat.",
          "Kami tidak boleh menggantikan gegelung luar sahaja pada kebanyakan split domestik. Tiada baris untuknya dalam senarai kami kerana ia bukan kerja yang kami jual; apabila gegelungnya habis, pilihannya ialah unit luar baharu atau sistem baharu, dan kedua-duanya disebut sebagai peralatan, bukan servis.",
          "Dan kami tidak akan menambah gas pada unit pesisir tanpa ujian kebocoran. Lubang halus dalam talian tembaga ialah tepat apa yang iklim ini hasilkan, dan tambahan pada RM 3 per PSI yang membeli tiga bulan ialah cara termahal untuk mengelak ujian RM 120.",
        ],
      },
      {
        heading: "Pemeriksaan lima minit, sekali setahun",
        paragraphs: [
          "Matikan kuasa. Lihat gegelung luar melalui jeriji: sirip perak sihat, serbuk putih tidak. Lihat sambungan paip di tempat ia masuk dinding: tembaga cerah baik, hijau ialah kebocoran yang menunggu. Lihat braket: cat baik, karat berkerak dengan celah pada dinding tidak.",
          "Kemudian lihat penyambung papan luar jika kelihatan di belakang penutup — filem hijau di situ menjelaskan kerosakan berselang yang tiada siapa dapat ulang atas permintaan.",
          "Foto keempat-empatnya dan simpan tarikhnya. Di pesisir, set empat gambar setahun itu rekod servis yang lebih baik daripada invois mana pun, kerana ia menunjukkan kadar mesin itu menua, dan ia memberitahu anda bila perlu berhenti berbelanja.",
        ],
      },
    ],
    zh: [
      {
        heading: "盐是慢性的故障，而且从室外开始",
        paragraphs: [
          "马来西亚每台空调都活在热和潮里。海边一两公里内的机器还活在另一样东西里：带着盐分的空气，它落在室外风扇抽过的每一个表面上，水一蒸发就留了下来。",
          "盐做两件事。它吸水 —— 雨停了很久，它还把水分按在金属上；湿的时候它导电 —— 这对电路板很要紧。两件事合起来，能把巴生海边五年机龄的室外机，变成士毛月（Setia Alam）五年机龄的机器不会是的样子。",
          "室内机大部分被建筑保护着。这一篇讲的是没被保护的那一半。",
        ],
      },
      {
        heading: "按通常发生的顺序，什么先烂",
        paragraphs: [
          "先是室外盘管的铝翅片。铝在盐雾里氧化成白粉，翅片边缘一开始起粉，就不再排水，而是存水。盘管偏偏在最需要表面积的部位丢掉表面积，机器要更费劲才排出同样的热。",
          "然后铜。盐 + 水 + 接头处异种金属，就是一个腐蚀电池；铜会出针孔 —— 表现成谁也找不到的慢漏气，然后是只能撑三个月而不是三年的加气。",
          "再是钢：支架、螺丝、室外机骨架。生锈的支架不只是难看；它让机器会动，会动的室外机把振动传到墙上，正好压迫刚刚开始漏的那处管接头。",
          "最后是电子。室外板和它的插头就在风道里，插头上的绿垢是一种间歇性故障 —— 今天读成这个码，明天读成那个码。",
        ],
      },
      {
        heading: "四个征兆，和它们拖下去的价钱",
        paragraphs: [
          "翅片上起白粉，是最早也最便宜的信号。答案是洗室外盘管，普通保养或化学清洗里就包含 —— 壁挂机保养 RM 120–170、清洗 RM 160–250。用清水冲，比内陆更勤，就是大半个解药。",
          "铜接头上的绿斑，说明漏已经开始或即将开始。测漏 RM 120，铜管小修 RM 180–300，大修 RM 300 起 —— 再加冷媒，R32/R410A 每 PSI RM 3，R22 每 PSI RM 2.50。",
          "支架生锈，换一套标准 RM 50、重载 RM 85 —— 这一页上最便宜的一项，也是最常被拖到机器已经移位才处理的一项。",
          "室外板腐蚀，是账算变味的地方。通用板 RM 350–550、原厂板 RM 550–1,000、变频板 RM 650–1,500 —— 而这台机器的室外盘管可能也在起粉。到那时诚实的对话是关于整个室外那一半，不是某个零件。",
        ],
        table: {
          head: ["您看到什么", "那是什么", "放着不管的代价"],
          rows: [
            ["室外翅片起白粉", "氧化铝；盘管在丢表面积", "现在洗 RM 160–250；之后排热差、电流大"],
            ["铜接头上的绿垢", "腐蚀电池，通常已经在漏", "测漏 RM 120 + 铜管维修 RM 180–300 + 冷媒每 PSI RM 3"],
            ["支架或骨架生锈", "钢材截面在减，机器会移位", "支架标准 RM 50 / 重载 RM 85"],
            ["室外板上的一层绿", "盐在插头上；间歇性故障", "通用板 RM 350–550，变频板 RM 650–1,500"],
            ["外壳掉漆", "先只是难看，之后水进电气部分", "没有价 —— 那是换机，不是维修"],
          ],
        },
      },
      {
        heading: "为什么同款机器，隔两条街老得不一样",
        paragraphs: [
          "盐的负荷随距离和遮挡衰减。二楼阳台正对海面、中间什么都没有的那台，吃到的盐远多于同一栋楼背风面的那台 —— 而两台在同一个邮编里。",
          "有时候风比距离更要紧：灌进楼缝的海风能把盐带到内陆几百米，而离水 200 米、躲在一堵墙后面的机器可能一辈子没见过浪花。看您的室外机对着什么，不要看地图。",
          "季风也会改这件事。东北季风期间，西海岸的雨把表面的盐冲掉，两场雨之间盐就留着。一月看着没事的机器，如果没有东西冲它，四月可能已经起粉。",
        ],
      },
      {
        heading: "真正有用的",
        paragraphs: [
          "用清水冲室外盘管，比内陆更勤。不要用高压枪贴脸冲 —— 那会把翅片打弯、把水压进电气部分；用软管加软刷，断电再做。这是海边业主自己能做的最有效的一件事。",
          "让室外机避开直接的浪花、尽量避开主导风向（建筑条件允许的话）。躲在一道檐下或一块挡板后面的机器，比摆在敞开栏杆上的活得久，而这是安装时的落位决定，不是维修。",
          "墙面暴露的位置，装 RM 85 的重载支架，不装 RM 50 的标准架。差别是八年之后那一套还在干活，还是已经松脱。",
          "把清洗周期缩短。这个站的规矩是天天用的卧室一年一次化学清洗；海边一公里内，不要往后拖，中间加清水冲。",
        ],
      },
      {
        heading: "我们不做的，也不会假装会",
        paragraphs: [
          "我们不给盘管刷防腐涂层，也不把涂层当成一项保养卖给您。带涂层的盘管是厂家的出厂选项 —— 有些品牌原厂就有耐蚀处理 —— 而在已经起粉的盘管上刷涂层，是在锈上刷漆。",
          "家用分体机，我们没法只换室外盘管。价目上没有这一行，因为我们不卖这个活；盘管没了，选择是换室外机或者换整套，两者都按设备报价，不按服务。",
          "海边机器，我们也不会不测漏就加冷媒。铜管针孔正是这种气候的产物，而每 PSI RM 3、只买三个月的加气，是躲开一次 RM 120 测漏最贵的方式。",
        ],
      },
      {
        heading: "一年一次，五分钟检查",
        paragraphs: [
          "断电。透过格栅看室外盘管：银亮翅片是好的，白粉不是。看管子进墙的接头：亮的铜没问题，绿的是一处等着发生的漏。看支架：掉漆可以，起皮掉渣、靠墙处有缝的不行。",
          "如果室外板插头看得见，也看一眼 —— 上面一层绿，正好解释那些怎么都复现不出来的间歇故障。",
          "四张都拍下来，记上日期。在海边，一年四张照片，比任何一张发票都更像保养记录：它显示这台机器老得有多快，也告诉您什么时候该停止往里投钱。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How close to the sea does corrosion become a real problem?",
        answer:
          "Within a kilometre or two on an exposed elevation, and sooner where the unit faces the water with nothing between. Wind matters as much as distance — a funnel between blocks can carry salt several hundred metres inland.",
      },
      {
        question: "Does washing the outdoor coil really help?",
        answer:
          "Yes, and it is the cheapest thing that does. Fresh water rinsing removes the salt film before it holds moisture against the metal. It is part of a normal service (RM 120–170 for a wall unit) or a chemical wash (RM 160–250).",
      },
      {
        question: "Can I have an anti-corrosion coating applied?",
        answer:
          "Not from us. A corrosion-resistant finish is a manufacturer's build option, and a coating over a coil that is already powdering is paint over rust. What we will do is rinse, wash and tell you honestly what the fins look like.",
      },
      {
        question: "My unit loses gas every few months. Is that the salt?",
        answer:
          "Possibly — pinholes in copper are exactly what a salt-laden coastal climate produces. It is worth a leak test at RM 120 before another top-up at RM 3 per PSI: finding the pinhole is cheaper than refilling it twice a year.",
      },
      {
        question: "Is it worth buying a new unit for a coastal flat?",
        answer:
          "Only when the outdoor half is genuinely finished — powdering coil plus a corroded board plus a rusted bracket. A wash cadence shorter than inland, a heavy-duty bracket at RM 85 and placement out of the spray will get more years out of what you have.",
      },
    ],
    ms: [
      {
        question: "Berapa dekat dengan laut kakisan menjadi masalah sebenar?",
        answer:
          "Dalam satu atau dua kilometer pada fasad terdedah, dan lebih awal di tempat unit menghadap air tanpa apa-apa antaranya. Angin sama penting dengan jarak — saluran antara blok boleh membawa garam beberapa ratus meter ke darat.",
      },
      {
        question: "Adakah mencuci gegelung luar benar-benar membantu?",
        answer:
          "Ya, dan ia perkara termurah yang berkesan. Bilasan air bersih membuang filem garam sebelum ia memegang lembapan pada logam. Ia sebahagian daripada servis biasa (RM 120–170 untuk unit dinding) atau cucian kimia (RM 160–250).",
      },
      {
        question: "Bolehkah saya dapatkan salutan anti-kakisan?",
        answer:
          "Bukan daripada kami. Kemasan tahan kakisan ialah pilihan binaan pengeluar, dan salutan pada gegelung yang sudah berbecak ialah cat di atas karat. Apa yang kami akan buat ialah membilas, mencuci dan memberitahu dengan jujur rupa siripnya.",
      },
      {
        question: "Unit saya kehilangan gas setiap beberapa bulan. Adakah itu garam?",
        answer:
          "Mungkin — lubang halus dalam tembaga ialah tepat apa yang dihasilkan iklim pesisir bergaram. Wajar ujian kebocoran RM 120 sebelum tambahan lain pada RM 3 per PSI: mencari lubang itu lebih murah daripada mengisinya dua kali setahun.",
      },
      {
        question: "Wajarkah membeli unit baharu untuk flat pesisir?",
        answer:
          "Hanya apabila separuh luar benar-benar tamat — gegelung berbecak ditambah papan berkarat ditambah braket berkarat. Selang cucian lebih pendek daripada di pedalaman, braket tugas berat RM 85 dan peletakan jauh dari semburan akan memberi lebih banyak tahun kepada apa yang anda ada.",
      },
    ],
    zh: [
      {
        question: "离海多近，腐蚀才算真问题？",
        answer:
          "暴露的立面上，一两公里以内；机器正对水面、中间什么都没挡的，会更早。风跟距离一样要紧 —— 楼缝里灌进去的风能把盐送到内陆几百米。",
      },
      {
        question: "洗室外盘管真有用吗？",
        answer:
          "有用，而且是最便宜的那个办法。清水冲掉盐膜，盐就没办法把水按在金属上。它本来就属于普通保养（壁挂机 RM 120–170）或化学清洗（RM 160–250）。",
      },
      {
        question: "能刷防腐涂层吗？",
        answer:
          "我们不刷。耐蚀处理是厂家的出厂选项；在已经起粉的盘管上刷涂层，是在锈上刷漆。我们会做的是冲洗、清洗，并且如实告诉您翅片是什么样子。",
      },
      {
        question: "我的机器几个月就掉一次冷媒，是盐吗？",
        answer:
          "很可能 —— 铜管针孔正是海边高盐气候的产物。在下一次每 PSI RM 3 的加气之前，值得做一次 RM 120 的测漏：找到那个针孔，比一年充两次便宜。",
      },
      {
        question: "海边公寓值得换新机吗？",
        answer:
          "只有室外那一半真的到头了才值得 —— 盘管起粉、板子腐蚀、支架生锈三样齐了。缩短清洗周期、用 RM 85 的重载支架、把落位避开浪花，能让现有机器多活几年。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "repair"],
    problems: ["gasLeak", "notCooling", "noisyOutdoor"],
    posts: ["aircond-gas-leak-check", "aircond-outdoor-unit-placement", "aircond-lifespan-malaysia"],
  },
};

export default post;
