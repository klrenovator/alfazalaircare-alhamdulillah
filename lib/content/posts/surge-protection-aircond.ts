import type { BlogPost } from "@/lib/content/types";

/**
 * Technical guide — lightning, surges and the board.
 *
 * Malaysian thunderstorms kill more control boards than any other single
 * cause. This explains the path the surge takes, what actually protects the
 * machine, and where our responsibility ends.
 */
const post: BlogPost = {
  slug: "surge-protection-aircond",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "What a lightning strike does to an air-cond, and what actually protects it",
    ms: "Apa yang panahan petir lakukan pada aircond, dan apa yang benar-benar melindunginya",
    zh: "雷击会对空调做什么，什么东西真的能保护它",
  },
  excerpt: {
    en: "A dead control board in a Malaysian thunderstorm is usually not a faulty board. It is a surge that came up the supply cable — and the isolator, the fuse in the plug and the warranty did not stop it.",
    ms: "Papan kawalan mati dalam ribut petir Malaysia biasanya bukan papan yang rosak. Ia lonjakan yang datang melalui kabel bekalan — dan isolator, fius dalam plag dan jaminan tidak menghalangnya.",
    zh: "马来西亚雷雨里烧掉的电路板，通常不是板子本身有问题，而是从电源线爬上来的浪涌 —— 而隔离器、插头里的保险丝、以及保修，都拦不住它。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/surge-protection-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A dark tropical storm sky over a Malaysian residential block, with an outdoor air-conditioner unit visible on a balcony below",
      ms: "Langit ribut tropika gelap di atas blok kediaman Malaysia, dengan unit penghawa dingin luar kelihatan di balkoni di bawahnya",
      zh: "马来西亚住宅楼上空乌云密布的热带雷雨，下方阳台上能看到一台空调室外机",
    },
  },
  body: {
    en: [
      {
        heading: "The board is the victim, not the cause",
        paragraphs: [
          "Every wet season brings the same call: the unit was fine last night, there was a storm, and this morning it will not start. The indoor display is dead, or it blinks a code that did not exist before, and the fan does not respond to the remote.",
          "In most of those cases the control board has taken a surge through the supply. A nearby strike induces a voltage spike on the wiring that feeds the building, and that spike arrives at every appliance connected at that moment. The board is simply the most sensitive thing in the circuit, so it is the part that dies.",
          "That matters for the diagnosis, because \"the board is dead\" is a symptom. Replacing it without asking why it died is how a second board dies the same way next season.",
        ],
      },
      {
        heading: "What the surge reaches, and in what order",
        paragraphs: [
          "The indoor board is usually first, because it is powered continuously and it talks to the remote. Damage shows as a dead display, a unit that beeps but does not respond, or a fan that runs at one speed regardless of the setting.",
          "The outdoor board is next, and on an inverter unit it is the expensive one: a universal board is RM 350–550, an OEM board RM 550–1,000, and an inverter board RM 650–1,500. It can also take the fan motor at RM 550–1,050 with it, which is how a \"board replacement\" quote becomes a much larger number.",
          "Capacitors and contactors (RM 180–250) sometimes fail in the same event without the board going. And occasionally nothing in the electronics dies, but the compressor's windings are damaged and the fault only appears weeks later as a unit that trips on start.",
        ],
      },
      {
        heading: "Three things people think protect the unit, and do not",
        paragraphs: [
          "The isolator. It is a switch, not a surge device: it disconnects the circuit when you throw it, but it does nothing about a spike arriving while the circuit is live. Leaving the isolator on overnight is the normal state of every air-cond in the country.",
          "The fuse in the plug, or the miniature circuit breaker at the board. Both protect against overcurrent — too many amps for too long. A surge is a voltage event measured in microseconds; a fuse is deliberately slow enough not to blow on a motor's start current, which makes it useless against a spike.",
          "The manufacturer's warranty. It covers defects in the product, and lightning damage is almost universally excluded as an external event. Our workmanship warranty — one month on our work — is about how the machine was installed and does not extend to a storm either. Nobody is being difficult; a surge is not a manufacturing fault.",
        ],
        table: {
          head: ["What you have", "What it actually protects", "What it does not"],
          rows: [
            ["Isolator switch", "Safe isolation for service", "Any surge while the circuit is live"],
            ["13 A plug fuse or MCB", "Overcurrent and short circuit", "A microsecond voltage spike"],
            ["Manufacturer warranty", "Product defects", "Lightning, which is classed as external damage"],
            ["Whole-house SPD at the DB", "The installation, if properly earthed", "A direct strike; it is a surge device, not a lightning rod"],
            ["Unplugging during a storm", "That appliance, completely", "Practicality — nobody unplugs an air-cond every afternoon"],
          ],
        },
      },
      {
        heading: "What does help, and whose job it is",
        paragraphs: [
          "A surge protective device at the distribution board is the real answer for a building that loses equipment every season. It is electrical work: it belongs to a licensed electrician, it depends on the earth being sound, and we do not install them — we will tell you to get one and let the electrician price it.",
          "Good earthing is the other half, and it is invisible until it fails. An installation with a poor earth gives a surge nowhere to go, so it travels through the equipment instead. That is also an electrician's test, not an air-cond one.",
          "For the machine itself, the practical protection is placement and switching: an outdoor unit on a roof or an exposed balcony is more likely to be on the path, and a unit that is switched off at the isolator during a storm has one less route in. Neither is a guarantee, and both are free.",
        ],
      },
      {
        heading: "After a storm: what we check before quoting a board",
        paragraphs: [
          "First, whether it is actually the board. A dead display can be a blown fuse in the isolator, a remote that has lost pairing, or a low-voltage supply problem — all cheaper than a board, and all checked first.",
          "Second, the supply. If the voltage at the unit is low or unstable, a new board will fail again, and the honest sequence is electrician first, board second. We have seen units eat two boards in a month because the supply was the fault.",
          "Third, what else went with it. A board replacement quoted without checking the fan motor, the capacitor and the compressor windings is a quote for the part that failed first, not for the machine that has to work afterwards.",
        ],
      },
      {
        heading: "The claim you can actually make",
        paragraphs: [
          "If the unit is under the manufacturer's warranty and the board has failed without a storm, claim it — that is what the warranty is for, and we will write the report you need. If the failure followed a strike, expect the claim to be refused, and do not spend a month arguing about it.",
          "What is worth doing instead is asking what the board costs and what else might be affected before deciding: universal RM 350–550, OEM RM 550–1,000, inverter RM 650–1,500. On an old unit, a board at the top of that range plus a fan motor is the point where the honest conversation is replacement.",
          "And if the same building loses a board every wet season, that is not bad luck — it is a building without surge protection, and the fix costs less than the second board.",
        ],
      },
    ],
    ms: [
      {
        heading: "Papan itu mangsa, bukan punca",
        paragraphs: [
          "Setiap musim hujan membawa panggilan yang sama: unit baik semalam, ada ribut, dan pagi ini ia tidak mahu hidup. Paparan dalaman mati, atau ia mengelipkan kod yang tidak wujud sebelum ini, dan kipas tidak bertindak balas kepada alat kawalan.",
          "Dalam kebanyakan kes itu papan kawalan telah menerima lonjakan melalui bekalan. Panahan berdekatan mengaruh lonjakan voltan pada pendawaian yang membekalkan bangunan, dan lonjakan itu tiba pada setiap perkakas yang bersambung pada saat itu. Papan itu hanya perkara paling sensitif dalam litar, jadi ia yang mati.",
          "Itu penting untuk diagnosis, kerana \"papan mati\" ialah gejala. Menggantikannya tanpa bertanya mengapa ia mati ialah cara papan kedua mati dengan cara yang sama musim depan.",
        ],
      },
      {
        heading: "Apa yang lonjakan sampai, dan mengikut urutan",
        paragraphs: [
          "Papan dalaman biasanya yang pertama, kerana ia dikuasakan berterusan dan ia berkomunikasi dengan alat kawalan. Kerosakan kelihatan sebagai paparan mati, unit yang berbunyi tetapi tidak bertindak balas, atau kipas yang berjalan pada satu kelajuan tanpa mengira tetapan.",
          "Papan luar seterusnya, dan pada unit inverter ia yang mahal: papan universal RM 350–550, papan OEM RM 550–1,000, dan papan inverter RM 650–1,500. Ia juga boleh membawa motor kipas RM 550–1,050 bersamanya, iaitu bagaimana sebut harga \"ganti papan\" menjadi angka yang jauh lebih besar.",
          "Kapasitor dan kontaktor (RM 180–250) kadangkala gagal dalam kejadian yang sama tanpa papan rosak. Dan kadangkala tiada apa dalam elektronik mati, tetapi gegelung wayar kompressor rosak dan kerosakan hanya muncul berminggu kemudian sebagai unit yang terpadam semasa mula.",
        ],
      },
      {
        heading: "Tiga perkara yang orang sangka melindungi unit, dan tidak",
        paragraphs: [
          "Isolator. Ia suis, bukan peranti lonjakan: ia memutuskan litar apabila anda menolaknya, tetapi ia tidak melakukan apa-apa terhadap lonjakan yang tiba semasa litar hidup. Membiarkan isolator hidup sepanjang malam ialah keadaan normal setiap aircond di negara ini.",
          "Fius dalam plag, atau pemutus litar miniatur di papan agihan. Kedua-duanya melindungi daripada arus berlebihan — terlalu banyak ampere terlalu lama. Lonjakan ialah peristiwa voltan yang diukur dalam mikrosaat; fius sengaja cukup lambat supaya tidak terbakar pada arus mula motor, yang menjadikannya tidak berguna terhadap lonjakan.",
          "Jaminan pengeluar. Ia meliputi kecacatan produk, dan kerosakan petir hampir menyeluruh dikecualikan sebagai peristiwa luaran. Jaminan kerja kami — satu bulan pada kerja kami — ialah tentang cara mesin dipasang dan tidak meliputi ribut juga. Tiada siapa sengaja menyusahkan; lonjakan bukan kecacatan pembuatan.",
        ],
        table: {
          head: ["Apa yang anda ada", "Apa yang ia sebenarnya lindungi", "Apa yang tidak"],
          rows: [
            ["Suis isolator", "Pengasingan selamat untuk servis", "Sebarang lonjakan semasa litar hidup"],
            ["Fius plag 13 A atau MCB", "Arus berlebihan dan litar pintas", "Lonjakan voltan mikrosaat"],
            ["Jaminan pengeluar", "Kecacatan produk", "Petir, yang dikelaskan sebagai kerosakan luaran"],
            ["SPD seluruh rumah di papan agihan", "Pemasangan, jika dibumikan dengan betul", "Panahan langsung; ia peranti lonjakan, bukan batang petir"],
            ["Mencabut plag semasa ribut", "Perkakas itu, sepenuhnya", "Kepraktisan — tiada siapa mencabut aircond setiap petang"],
          ],
        },
      },
      {
        heading: "Apa yang membantu, dan kerja siapa",
        paragraphs: [
          "Peranti perlindungan lonjakan di papan agihan ialah jawapan sebenar untuk bangunan yang kehilangan peralatan setiap musim. Ia kerja elektrik: ia milik juruelektrik berlesen, ia bergantung pada bumi yang kukuh, dan kami tidak memasangnya — kami akan memberitahu anda untuk mendapatkan satu dan biarkan juruelektrik menghargakannya.",
          "Pembumian yang baik ialah separuh lagi, dan ia tidak kelihatan sehingga gagal. Pemasangan dengan bumi lemah tidak memberi lonjakan tempat untuk pergi, jadi ia melalui peralatan. Itu juga ujian juruelektrik, bukan ujian aircond.",
          "Untuk mesin itu sendiri, perlindungan praktikal ialah peletakan dan pensuisan: unit luar di bumbung atau balkoni terdedah lebih cenderung berada di laluan, dan unit yang dimatikan pada isolator semasa ribut mempunyai satu laluan kurang. Kedua-duanya bukan jaminan, dan kedua-duanya percuma.",
        ],
      },
      {
        heading: "Selepas ribut: apa yang kami periksa sebelum menyebut harga papan",
        paragraphs: [
          "Pertama, sama ada ia benar-benar papan. Paparan mati boleh jadi fius terbakar dalam isolator, alat kawalan yang hilang pasangan, atau masalah bekalan voltan rendah — semuanya lebih murah daripada papan, dan semuanya diperiksa dahulu.",
          "Kedua, bekalan. Jika voltan pada unit rendah atau tidak stabil, papan baharu akan gagal lagi, dan urutan jujurnya ialah juruelektrik dahulu, papan kemudian. Kami pernah melihat unit memakan dua papan dalam sebulan kerana bekalan yang menjadi puncanya.",
          "Ketiga, apa lagi yang pergi bersamanya. Penggantian papan yang disebut tanpa memeriksa motor kipas, kapasitor dan gegelung wayar kompressor ialah sebut harga untuk bahagian yang gagal dahulu, bukan untuk mesin yang perlu berfungsi selepasnya.",
        ],
      },
      {
        heading: "Tuntutan yang sebenarnya boleh dibuat",
        paragraphs: [
          "Jika unit masih dalam jaminan pengeluar dan papan gagal tanpa ribut, tuntutlah — itulah gunanya jaminan, dan kami akan menulis laporan yang anda perlukan. Jika kegagalan mengikuti panahan, jangkakan tuntutan ditolak, dan jangan habiskan sebulan berhujah tentangnya.",
          "Yang wajar dilakukan ialah bertanya berapa kos papan dan apa lagi yang mungkin terjejas sebelum membuat keputusan: universal RM 350–550, OEM RM 550–1,000, inverter RM 650–1,500. Pada unit lama, papan pada hujung atas julat itu ditambah motor kipas ialah titik di mana perbualan jujur ialah penggantian.",
          "Dan jika bangunan yang sama kehilangan papan setiap musim hujan, itu bukan nasib buruk — ia bangunan tanpa perlindungan lonjakan, dan pembaikannya lebih murah daripada papan kedua.",
        ],
      },
    ],
    zh: [
      {
        heading: "板子是受害者，不是起因",
        paragraphs: [
          "每个雨季都是同一通电话：昨晚还好好的，打了一场雷，今早开不了机。室内显示屏黑的，或者闪一个以前没见过的码，风扇不理遥控器。",
          "多数情况是控制板从电源线上吃了一记浪涌。附近的雷击在进楼的线路上感应出电压尖峰，那一下同时到达当时接着电的每一台电器。板子是电路里最敏感的东西，所以死的是它。",
          "这对诊断很重要，因为「板子坏了」是症状。不问它为什么死就换一块，就是下一季第二块板用同样方式死的路径。",
        ],
      },
      {
        heading: "浪涌打到哪里，按什么顺序",
        paragraphs: [
          "室内板通常先走，因为它一直带电、还要跟遥控器说话。症状是显示屏不亮、会响但不理人、或者风扇不管设几档都一个速度。",
          "接着是室外板，变频机上这是贵的那块：通用板 RM 350–550、原厂板 RM 550–1,000、变频板 RM 650–1,500。它还能顺手带走风机马达 RM 550–1,050 —— 一份「换板」的报价是怎么变成一个大得多的数字的。",
          "电容和接触器（RM 180–250）有时在同一次事件里坏掉，板子却没事。偶尔电子件全活着，压缩机的绕组受了伤，几周后才以「启动就跳」的形式冒出来。",
        ],
      },
      {
        heading: "三样人们以为能保护机器、其实不行的东西",
        paragraphs: [
          "隔离器。它是开关，不是浪涌器件：您扳下来它能断电，但线路带电时来的尖峰它管不了。整夜让隔离器合着，是全国每台空调的常态。",
          "插头里的保险丝，或者配电箱里的小断路器。两者防的都是过流 —— 电流太大、时间太长。浪涌是微秒级的电压事件；保险丝是故意做得「慢」到电机启动电流不会烧它，所以对尖峰毫无用处。",
          "厂家的保修。它保的是产品缺陷，雷击几乎普遍被归为外部事件而除外。我们的施工保修 —— 一个月 —— 说的是怎么装的，也不覆盖雷击。这不是谁在为难谁：浪涌不是制造缺陷。",
        ],
        table: {
          head: ["您有的东西", "它真正保护什么", "它保护不了什么"],
          rows: [
            ["隔离器开关", "检修时的安全断电", "线路带电时来的任何浪涌"],
            ["13 A 插头保险丝或断路器", "过流与短路", "微秒级电压尖峰"],
            ["厂家保修", "产品缺陷", "雷击，属外部损坏"],
            ["配电箱的整户 SPD", "做了良好接地的整套线路", "直击雷；它是浪涌器件，不是避雷针"],
            ["雷雨时拔插头", "那一台电器，彻底", "可行性 —— 没人每天下午去拔空调"],
          ],
        },
      },
      {
        heading: "什么真有用，是谁的活",
        paragraphs: [
          "配电箱上的浪涌保护器，是「每个季节都烧设备」的楼真正的答案。那是电的活：属于持牌电工，取决于接地是否可靠；我们不装 —— 我们会让您去装一个，由电工报价。",
          "良好的接地是另一半，而且它不坏就看不见。接地差的安装没有给浪涌去处，于是它从设备里走。这也是电工该测的东西，不是空调的活。",
          "对机器本身，实用的保护是落位和开关：屋顶或敞开阳台上的室外机更可能在路径上；雷雨时在隔离器上关掉的机器少一条入口。两样都不是保证，两样都不花钱。",
        ],
      },
      {
        heading: "雷雨之后：报价换板之前我们查什么",
        paragraphs: [
          "第一，是不是真的板子。显示屏不亮也可能是隔离器里的保险丝烧了、遥控器掉了配对、或者供电电压有问题 —— 都比板子便宜，也都先查。",
          "第二，供电。机器处的电压偏低或不稳，新板还会再坏，诚实的顺序是电工在前、换板在后。我们见过一个月吃掉两块板，因为病因是供电。",
          "第三，还带走了什么。不查风机马达、电容和压缩机绕组就报一块板的价，报的是「最先坏的那个零件」，不是「之后还要能用的那台机器」。",
        ],
      },
      {
        heading: "真正能提的索赔",
        paragraphs: [
          "还在厂家保修期内、又没有雷雨，板子坏了就去索赔 —— 保修就是干这个的，需要的报告我们写。如果故障紧跟在一次雷击之后，就预期会被拒，别花一个月去争。",
          "更值得做的是先问清板子多少钱、还可能牵连什么，再做决定：通用 RM 350–550、原厂 RM 550–1,000、变频 RM 650–1,500。老机器上，接近上限的板价再加一个风机马达，就是该谈换机的地方。",
          "如果同一栋楼每个雨季都烧一块板，那不是运气差 —— 那是一栋没有浪涌保护的楼，而修它的钱比第二块板便宜。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can a lightning strike really kill an air-cond that is switched off?",
        answer:
          "Yes, if it is still connected at the isolator and the isolator is on — which is the normal state. A spike can travel the supply cable into a unit that is idle. Switching off at the isolator reduces the routes in; only a surge device addresses the spike itself.",
      },
      {
        question: "Does my isolator protect the unit?",
        answer:
          "No. It isolates for service; it is a switch, not a surge device. It does nothing about a spike arriving while the circuit is live, and it is not a substitute for a surge protective device at the board.",
      },
      {
        question: "Is a burnt board covered by warranty?",
        answer:
          "Manufacturer warranties cover product defects and almost always exclude lightning as external damage, and our one-month workmanship warranty covers how the machine was installed. If there was no storm, a defect claim is worth making — ask us for the report.",
      },
      {
        question: "What does a board replacement cost?",
        answer:
          "Universal RM 350–550, OEM RM 550–1,000, inverter RM 650–1,500. If the fan motor went with it that is another RM 550–1,050, which is why we check the rest of the machine before quoting the board alone.",
      },
      {
        question: "Do you install surge protectors?",
        answer:
          "No — that is licensed electrical work at the distribution board and depends on the earthing. We will tell you when a building clearly needs one, and the electrician prices it. What we do is diagnose, replace what failed and check what else was affected.",
      },
    ],
    ms: [
      {
        question: "Bolehkah panahan petir benar-benar merosakkan aircond yang dimatikan?",
        answer:
          "Boleh, jika ia masih bersambung pada isolator dan isolator itu hidup — iaitu keadaan normal. Lonjakan boleh melalui kabel bekalan ke unit yang tidak beroperasi. Mematikan pada isolator mengurangkan laluan masuk; hanya peranti lonjakan menangani lonjakan itu sendiri.",
      },
      {
        question: "Adakah isolator saya melindungi unit?",
        answer:
          "Tidak. Ia mengasingkan untuk servis; ia suis, bukan peranti lonjakan. Ia tidak melakukan apa-apa terhadap lonjakan yang tiba semasa litar hidup, dan ia bukan pengganti peranti perlindungan lonjakan di papan agihan.",
      },
      {
        question: "Adakah papan terbakar dilindungi jaminan?",
        answer:
          "Jaminan pengeluar meliputi kecacatan produk dan hampir selalu mengecualikan petir sebagai kerosakan luaran, dan jaminan kerja sebulan kami meliputi cara mesin dipasang. Jika tiada ribut, tuntutan kecacatan wajar dibuat — minta laporan daripada kami.",
      },
      {
        question: "Berapa kos penggantian papan?",
        answer:
          "Universal RM 350–550, OEM RM 550–1,000, inverter RM 650–1,500. Jika motor kipas turut rosak itu RM 550–1,050 lagi, sebab itulah kami memeriksa seluruh mesin sebelum menyebut harga papan sahaja.",
      },
      {
        question: "Adakah anda memasang pelindung lonjakan?",
        answer:
          "Tidak — itu kerja elektrik berlesen di papan agihan dan bergantung pada pembumian. Kami akan memberitahu apabila bangunan jelas memerlukannya, dan juruelektrik menghargakannya. Apa yang kami lakukan ialah mendiagnosis, mengganti apa yang gagal dan memeriksa apa lagi yang terjejas.",
      },
    ],
    zh: [
      {
        question: "关着的空调也会被雷打坏吗？",
        answer:
          "会，只要它还在隔离器上接着电、而隔离器是合着的 —— 那是常态。尖峰能沿电源线走进一台待机的机器。在隔离器上关掉能减少入口；真正对付尖峰的，只有浪涌器件。",
      },
      {
        question: "隔离器能保护机器吗？",
        answer:
          "不能。它是检修用的断电开关，不是浪涌器件。线路带电时来的尖峰它管不了，也替代不了配电箱上的浪涌保护器。",
      },
      {
        question: "烧掉的板子保修赔吗？",
        answer:
          "厂家保修保的是产品缺陷，几乎一律把雷击列为外部损坏除外；我们一个月的施工保修说的是怎么装的。没有雷雨的话，缺陷索赔值得提 —— 报告我们可以写。",
      },
      {
        question: "换板多少钱？",
        answer:
          "通用 RM 350–550、原厂 RM 550–1,000、变频 RM 650–1,500。风机马达一起走了再加 RM 550–1,050，所以我们报价前会先看整台机器，不是只报那块板。",
      },
      {
        question: "你们装浪涌保护器吗？",
        answer:
          "不装 —— 那是配电箱上的持牌电工作业，还取决于接地。楼真的需要时我们会直说，由电工报价。我们做的是诊断、换掉坏件、再查还牵连了什么。",
      },
    ],
  },
  related: {
    services: ["repair", "installation"],
    problems: ["pcb", "notTurningOn", "tripping"],
    posts: ["pcb-repair-vs-replace", "aircond-electrical-requirements", "aircond-tripping-breaker"],
  },
};

export default post;
