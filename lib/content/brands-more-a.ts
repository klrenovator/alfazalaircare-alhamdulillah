import type { BrandContent } from "@/lib/content/types";

/**
 * Brand pages, part two: the volume Chinese brands. Same rule as tier one —
 * every sentence comes from what turns up on a service call, not from a
 * product page.
 */

export const midea: BrandContent = {
  slug: "midea",
  name: "Midea",
  tier: 2,
  origin: { en: "China", ms: "China", zh: "中国" },
  headline: {
    en: "Midea Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Midea",
    zh: "美的空调保养与安装",
  },
  summary: {
    en: "The volume brand in Malaysian rentals. Mechanically simple, parts are cheap and everywhere — the control board is usually what fails first, not the compressor.",
    ms: "Jenama paling banyak dalam rumah sewa Malaysia. Mekanikalnya ringkas, alat ganti murah dan mudah didapati — papan kawalan biasanya yang rosak dahulu, bukan kompresor.",
    zh: "马来西亚出租房里最常见的牌子。机械结构简单、零件便宜且到处有货——先坏的通常是电控板，而不是压缩机。",
  },
  overview: {
    en: [
      "Midea builds air-conditioners for a long list of other badges as well as its own, which is why a Midea unit often looks familiar even to someone who has never owned one. In the Klang Valley the common ones are the 1.0 and 1.5 horsepower inverter splits, plus a large number of non-inverter units still running in rental rooms and small offices.",
      "From a technician's side the mechanical half is straightforward: a rotary compressor, a fan motor, a four-way valve and a capillary or electronic expansion valve. There is nothing exotic to diagnose. The half that gives trouble is the electronics — the inverter module on the outdoor unit and the display board on the indoor unit.",
      "That trade-off is worth understanding before you buy or repair one. A Midea is cheap to keep running because almost every part is on a shelf in Puchong or Klang the same week. It is not the quietest unit on a bedroom wall, and the plastic louvers on older models go brittle in our heat, but the value is genuine.",
    ],
    ms: [
      "Midea membina penghawa dingin untuk banyak jenama lain selain jenamanya sendiri, sebab itu unit Midea nampak biasa walaupun anda belum pernah memilikinya. Di Lembah Klang yang lazim ialah unit inverter 1.0 dan 1.5 kuasa kuda, serta banyak unit bukan inverter yang masih berjalan di bilik sewa dan pejabat kecil.",
      "Dari sisi juruteknik, bahagian mekanikalnya mudah: kompresor rotary, motor kipas, injap empat hala dan kapilari atau injap pengembangan elektronik. Tiada apa yang luar biasa untuk didiagnosis. Bahagian yang mendatangkan masalah ialah elektronik — modul inverter pada unit luaran dan papan paparan pada unit dalaman.",
      "Pertukaran itu wajar difahami sebelum anda membeli atau membaiki. Midea murah untuk dikekalkan kerana hampir setiap alat ganti ada di rak di Puchong atau Klang pada minggu yang sama. Ia bukan unit paling senyap di dinding bilik tidur, dan louver plastik pada model lama menjadi rapuh dalam panas kita, tetapi nilainya benar.",
    ],
    zh: [
      "美的除了自家品牌，也替一长串其他牌子代工，所以即使你没用过，也会觉得美的的机器看起来很眼熟。巴生谷最常见的是 1.0 和 1.5 匹变频分体机，另外还有大量仍在出租房和小办公室里运转的非变频机。",
      "从师傅的角度看，机械那一半很直接：旋转式压缩机、风扇马达、四通阀，加上毛细管或电子膨胀阀。没有什么离奇的东西要诊断。真正出问题的是电子部分——室外机的变频模块和室内机的显示板。",
      "这个取舍在买之前或修之前都值得弄明白。美的养起来便宜，因为几乎每个零件当周就能在蒲种或巴生找到。它不是卧房墙上最安静的机器，旧款的塑料导风板在我们这种天气里也会变脆，但性价比是真实的。",
    ],
  },
  faults: {
    en: [
      {
        title: "Outdoor inverter board failure",
        body: "The single most common Midea repair we do. Voltage spikes, rain driven into the terminal cover, or an ant nest across the board terminals take out the inverter module. The symptom is usually a unit that starts, blows room-temperature air for a minute, then stops and repeats. On the cheaper models the board is often not repairable at component level, so we quote replacement and check the compressor windings before spending your money.",
      },
      {
        title: "Start or run capacitor on non-inverter units",
        body: "On the older non-inverter Midea splits a failed capacitor looks dramatic — the outdoor fan does not turn, the compressor hums and trips, and the indoor unit may blow warm air. It is a small part with a small price, and we always test the compressor winding and the fan motor before replacing it, because a seized fan motor will destroy the new capacitor within weeks.",
      },
      {
        title: "Blower bearing noise and a gelled drain",
        body: "The indoor blower on a unit that has never been chemically washed collects a felt-like layer of dust on one side of the barrel. That imbalance is the rattle you hear at low fan speed, and no amount of filter cleaning fixes it. The same dust turns the drain pan water into gel that blocks the outlet, which is why Midea leaks usually start in the third or fourth year.",
      },
    ],
    ms: [
      {
        title: "Kegagalan papan inverter luaran",
        body: "Pembaikan Midea yang paling kerap kami lakukan. Lonjakan voltan, hujan yang masuk ke penutup terminal, atau sarang semut di terminal papan merosakkan modul inverter. Gejalanya biasanya unit bermula, meniup udara suhu bilik selama seminit, kemudian berhenti dan berulang. Pada model murah papan itu sering tidak boleh dibaiki pada peringkat komponen, jadi kami sebut harga penggantian dan periksa belitan kompresor sebelum membelanjakan wang anda.",
      },
      {
        title: "Kapasitor mula atau jalan pada unit bukan inverter",
        body: "Pada Midea bukan inverter yang lama, kapasitor rosak kelihatan dramatik — kipas luaran tidak berpusing, kompresor berdengung lalu terputus, dan unit dalaman mungkin meniup udara panas. Ia alat ganti kecil dengan harga kecil, dan kami sentiasa menguji belitan kompresor serta motor kipas sebelum menggantikannya, kerana motor kipas yang tersekat akan merosakkan kapasitor baharu dalam beberapa minggu.",
      },
      {
        title: "Bunyi bearing blower dan saliran bergel",
        body: "Blower dalaman pada unit yang tidak pernah dicuci chemical mengumpul lapisan debu seperti felt pada satu sisi dram. Ketidakseimbangan itulah bunyi bergetar yang anda dengar pada kelajuan kipas rendah, dan mencuci penapis tidak akan membetulkannya. Debu yang sama menukar air dalam dulang saliran menjadi gel yang menyumbat lubang keluar, sebab itu kebocoran Midea biasanya bermula pada tahun ketiga atau keempat.",
      },
    ],
    zh: [
      {
        title: "室外变频板烧坏",
        body: "这是我们做得最多的美的维修。电压突波、雨水打进接线盖，或者一窝蚂蚁横在端子之间，都会烧掉变频模块。症状通常是：机器启动，吹一分钟常温风，然后停机，再重复。便宜机型的板往往做不到元件级维修，所以我们会先报更换价，并在你花钱之前先量压缩机的绕组。",
      },
      {
        title: "非变频机的启动或运转电容",
        body: "较旧的美的非变频机，电容坏了场面很戏剧化——室外风扇不转、压缩机嗡嗡响然后跳脱、室内机还可能吹热风。这是个小零件、小价钱，但我们一定先测压缩机绕组和风扇马达才换，因为卡死的风扇马达会在几个星期内把新电容再烧掉。",
      },
      {
        title: "风轮轴承异响与排水管胶化",
        body: "从没做过化学清洗的机器，室内风轮会在一侧积成一层像毛毡的灰。这个不平衡就是低风速时你听到的抖动声，洗滤网救不了。同一层灰会把排水盘里的水变成胶状，堵住出水口——美的漏水通常就是从第三、第四年开始的。",
      },
    ],
  },
  parts: {
    en: "Midea has the best parts coverage of any budget brand in Malaysia. Outdoor boards, fan motors, capacitors, remote receivers and complete indoor units are stocked by the general air-cond suppliers in Puchong, Klang and Jalan Pasar, so a repair is rarely held up by shipping. We fit genuine Midea boards when they are available and tell you when we are fitting a compatible board instead — the difference in price is real, and so is the difference in how long it lasts. Old parts go back to you with the receipt.",
    ms: "Midea mempunyai liputan alat ganti terbaik antara jenama bajet di Malaysia. Papan luaran, motor kipas, kapasitor, penerima alat kawalan jauh dan unit dalaman lengkap ada stok dengan pembekal penghawa dingin umum di Puchong, Klang dan Jalan Pasar, jadi pembaikan jarang tertangguh kerana penghantaran. Kami memasang papan Midea tulen apabila ada dan memberitahu anda apabila kami memasang papan serasi — perbezaan harga itu nyata, begitu juga perbezaan jangka hayatnya. Alat ganti lama dipulangkan bersama resit.",
    zh: "在马来西亚的平价品牌里，美的的零件覆盖率最好。室外电控板、风扇马达、电容、遥控接收器和整台室内机，蒲种、巴生和茨厂街一带的空调零件商都有现货，所以维修很少卡在运输上。有原厂板我们就装原厂板；换成兼容板会先跟你讲清楚——价钱差是真的，耐用度差也是真的。旧零件连单据一起交还给你。",
  },
  installation: {
    en: "Midea inverters are less forgiving of a rushed vacuum than the old non-inverter units: moisture left in the lines shows up as a slow loss of cooling and a compressor that runs hot for months before it fails. We pull a vacuum for at least fifteen minutes and hold it, flare to the torque written on the unit, and check that the outdoor bracket is level — a tilted bracket puts the compressor on a slant and shortens its life. On rental units we also photograph the installation before the ceiling goes back, because the next tenant will not have that record otherwise.",
    ms: "Inverter Midea kurang bertoleransi terhadap vakum yang tergesa-gesa berbanding unit bukan inverter lama: kelembapan yang tertinggal dalam paip muncul sebagai kehilangan penyejukan yang perlahan dan kompresor yang berjalan panas berbulan-bulan sebelum rosak. Kami membuat vakum sekurang-kurangnya lima belas minit dan menahannya, membuat flare mengikut tork yang tertulis pada unit, dan memastikan pendakap luaran rata — pendakap yang senget meletakkan kompresor pada sudut dan memendekkan hayatnya. Pada unit sewa kami juga mengambil gambar pemasangan sebelum siling ditutup, kerana penyewa seterusnya tidak akan ada rekod itu.",
    zh: "美的变频机比旧款非变频机更不能容忍赶工的抽真空：管路里留下的水气，会表现为制冷慢慢变差，压缩机长期高温运行好几个月才坏。我们抽真空至少十五分钟并保压，扩口按机身上标注的扭力做，并检查室外支架是否水平——支架一歪，压缩机就斜着放，寿命跟着缩短。出租房我们还会在封天花板之前把安装拍照留下，否则下一个租客根本没有这份记录。",
  },
  faqs: {
    en: [
      {
        question: "Is a Midea worth repairing, or should I replace it?",
        answer:
          "If the compressor is sound and the leak is in a line or a flare, repair. If the outdoor inverter board has failed on a unit older than about eight years, compare the board price against a new unit — on the smallest sizes the arithmetic often favours replacement. We give you both numbers rather than pushing one.",
      },
      {
        question: "Why does my Midea stop after a minute and start again?",
        answer:
          "That cycle is the classic inverter-board symptom on this brand, though a dirty outdoor coil or a failing capacitor can look similar. We test all three before quoting, because a board is an expensive guess if the real cause is a blocked condenser.",
      },
      {
        question: "Do you service Midea units in shops and small offices?",
        answer:
          "Yes, including cassette and ceiling-suspended units. We do not touch VRF or VRV outdoor systems; a single split or a small multi-split is what we work on.",
      },
    ],
    ms: [
      {
        question: "Adakah Midea wajar dibaiki atau diganti?",
        answer:
          "Jika kompresor elok dan kebocoran pada paip atau flare, baiki. Jika papan inverter luaran rosak pada unit berusia lebih lapan tahun, bandingkan harga papan dengan harga unit baharu — pada saiz terkecil kiraannya sering menyebelahi penggantian. Kami beri kedua-dua angka, bukan mendesak satu.",
      },
      {
        question: "Mengapa Midea saya berhenti selepas seminit dan bermula semula?",
        answer:
          "Kitaran itu gejala klasik papan inverter pada jenama ini, walaupun gegelung luaran yang kotor atau kapasitor yang lemah boleh kelihatan serupa. Kami uji ketiga-tiganya sebelum sebut harga, kerana papan itu tekaan mahal jika punca sebenar ialah kondenser tersumbat.",
      },
      {
        question: "Adakah anda menservis unit Midea di kedai dan pejabat kecil?",
        answer:
          "Ya, termasuk unit cassette dan gantung siling. Kami tidak menyentuh sistem luaran VRF atau VRV; yang kami kerjakan ialah split tunggal atau multi-split kecil.",
      },
    ],
    zh: [
      {
        question: "美的值得修，还是直接换？",
        answer:
          "压缩机没问题、漏点在管路或扩口，就修。如果室外变频板在用了八年以上的机器上烧了，就把板价和新机价放在一起比——最小匹数那几款，算下来常常是换更划算。两个数字我们都给你，不会只推一个。",
      },
      {
        question: "为什么我的美的开一分钟就停、然后又开？",
        answer:
          "这个循环是这个牌子典型的变频板症状，不过室外冷凝器太脏或电容衰弱也会很像。报价之前三样都会测，因为如果真凶是堵了的冷凝器，换板就是一次昂贵的猜测。",
      },
      {
        question: "店和小办公室的美的你们做吗？",
        answer:
          "做，包括嵌入式和吊顶式。VRF 或 VRV 室外系统我们不碰；我们做的是单台分体机和小型多联机。",
      },
    ],
  },
  confirmed: true,
};

export const haier: BrandContent = {
  slug: "haier",
  name: "Haier",
  tier: 2,
  origin: { en: "China", ms: "China", zh: "中国" },
  headline: {
    en: "Haier Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Haier",
    zh: "海尔空调保养与安装",
  },
  summary: {
    en: "Sold hard through chain stores and online, so there are a lot of them about — and the indoor display board is the part we replace most often on this brand.",
    ms: "Banyak dijual melalui kedai rantaian dan dalam talian, jadi unitnya banyak — dan papan paparan dalaman ialah alat ganti yang paling kerap kami ganti pada jenama ini.",
    zh: "连锁店和网店推得很凶，所以街上数量不少——这个牌子我们换得最多的零件，是室内机的显示板。",
  },
  overview: {
    en: [
      "Haier air-conditioners reached Malaysian homes mostly through appliance chains and online sales, which means many were bought on price and installed by whoever the seller sent. A fair share of the faults we see on this brand are installation faults wearing a brand badge: a flare that was tightened by feel, a drain run with no fall, a bracket on a wall that flexes.",
      "The mechanical side is conventional and, in our experience, holds up reasonably. Compressors and fan motors rarely give trouble before their time. The indoor display board is the opposite — it sits where condensation and cooking steam reach it, and it is the part that fails first on a kitchen or balcony wall.",
      "Parts are the weak point in the chain. Haier's Malaysian distribution changes hands more often than the big Japanese brands, so a board for a five-year-old model can mean an indent of a few days to a couple of weeks. We tell you the wait at the quote stage and let you decide whether to wait or replace.",
    ],
    ms: [
      "Penghawa dingin Haier sampai ke rumah Malaysia kebanyakannya melalui kedai rantaian dan jualan dalam talian, jadi banyak dibeli atas dasar harga dan dipasang oleh sesiapa yang dihantar penjual. Sebahagian besar kerosakan yang kami lihat pada jenama ini ialah kerosakan pemasangan yang memakai lencana jenama: flare yang diketatkan secara rasa, saliran tanpa cerun, pendakap pada dinding yang bergoyang.",
      "Bahagian mekanikalnya lazim dan, pada pengalaman kami, bertahan dengan munasabah. Kompresor dan motor kipas jarang bermasalah sebelum masanya. Papan paparan dalaman sebaliknya — ia terletak di tempat yang terkena kondensasi dan wap memasak, dan itulah bahagian yang rosak dahulu di dinding dapur atau balkoni.",
      "Alat ganti ialah titik lemah dalam rantaian. Pengedaran Haier di Malaysia bertukar tangan lebih kerap daripada jenama Jepun besar, jadi papan untuk model berusia lima tahun boleh bermakna tempahan beberapa hari hingga dua minggu. Kami beritahu tempoh tunggu semasa sebut harga dan biar anda putuskan sama ada mahu menunggu atau mengganti.",
    ],
    zh: [
      "海尔空调进入马来西亚家庭，主要靠家电连锁店和网店，所以很多是冲着价钱买的，安装则交给卖家派来的人。我们在这个牌子上见到的故障，有相当一部分是挂着品牌标志的安装问题：凭手感拧紧的扩口、没有坡度的排水管、装在会晃的墙上的支架。",
      "机械部分是常规设计，以我们的经验看还算耐用。压缩机和风扇马达很少提前出问题。室内显示板刚好相反——它就待在凝露和煮饭蒸汽够得到的位置，装厨房墙或阳台墙上时，它总是最先坏的那个。",
      "零件是这条链上最弱的一环。海尔在马来西亚的代理换手比大日本品牌频繁，所以一台五年前的机器要配板，可能要等几天到两个星期。等待时间我们在报价时就讲明，等还是换，由你来定。",
    ],
  },
  faults: {
    en: [
      {
        title: "Indoor display board and sensor failure",
        body: "The board behind the front panel carries the receiver, the display and the room sensor. Steam from a kitchen or moisture on a balcony corrodes the connector, and the unit starts behaving oddly — fan running with no cooling, a display that flickers, or a remote that no longer registers. We test the sensor resistance first, because a two-ringgit sensor and a board can produce the same complaint.",
      },
      {
        title: "Drain leak from a shallow pan",
        body: "Several Haier slim indoor units have a shallow pan and a short spout, so a small amount of dust is enough to send water down the wall instead of out the pipe. The fix is a proper wash of the pan and spout plus a check that the drain hose falls continuously to the outlet — not a towel under the unit.",
      },
      {
        title: "Blower motor noise after two or three years",
        body: "We hear a dry-bearing whine on Haier indoor blowers more than on the Japanese brands, usually on units used nightly at low fan speed. It is not dangerous and it is not urgent, but it does not fix itself. We quote the motor and the labour together so you can weigh it against a new unit.",
      },
    ],
    ms: [
      {
        title: "Papan paparan dalaman dan penderia rosak",
        body: "Papan di belakang panel hadapan membawa penerima, paparan dan penderia bilik. Wap dari dapur atau kelembapan di balkoni menghakis penyambung, dan unit mula berkelakuan aneh — kipas berjalan tanpa penyejukan, paparan berkelip, atau alat kawalan jauh yang tidak lagi diterima. Kami uji rintangan penderia dahulu, kerana penderia dua ringgit dan papan boleh memberi aduan yang sama.",
      },
      {
        title: "Kebocoran saliran dari dulang cetek",
        body: "Beberapa unit dalaman Haier yang nipis mempunyai dulang cetek dan muncung pendek, jadi sedikit debu sudah cukup untuk menghantar air ke dinding dan bukan keluar melalui paip. Penyelesaiannya ialah cuci dulang dan muncung dengan betul serta pastikan hos saliran menurun berterusan ke lubang keluar — bukan tuala di bawah unit.",
      },
      {
        title: "Bunyi motor blower selepas dua tiga tahun",
        body: "Kami lebih kerap mendengar dengung bearing kering pada blower dalaman Haier berbanding jenama Jepun, biasanya pada unit yang digunakan setiap malam pada kelajuan kipas rendah. Ia tidak berbahaya dan tidak mendesak, tetapi ia tidak akan baik sendiri. Kami sebut harga motor dan upah sekali supaya anda boleh menimbangnya dengan unit baharu.",
      },
    ],
    zh: [
      {
        title: "室内显示板与感应器故障",
        body: "前盖后面的那块板带着接收器、显示屏和室温感应器。厨房的蒸汽或阳台的湿气会把接插件腐蚀，机器就开始怪：风在吹但不冷、显示在闪、遥控按了没反应。我们先量感应器阻值，因为两块钱的感应器和一块板，能报出完全一样的症状。",
      },
      {
        title: "浅水盘导致的漏水",
        body: "海尔有几款薄型室内机，水盘浅、出水嘴短，一点点灰就够让水顺着墙流下来，而不是走出水管。正确的做法是彻底洗水盘和出水嘴，再检查排水软管一路向下到出口——不是在机器下面垫条毛巾。",
      },
      {
        title: "两三年后风轮马达异响",
        body: "海尔室内风轮出现干轴承尖鸣的比例，比日本品牌高一些，通常出现在每晚低风速使用的机器上。它不危险、也不紧急，但不会自己好。马达和工钱我们一次报给你，方便你跟换新机比较。",
      },
    ],
  },
  parts: {
    en: "Haier parts come through the current Malaysian distributor, and the range in local stock is narrower than Daikin's or Midea's. Common consumables — capacitors, sensors, fan motors for the popular sizes — are usually available within days. Boards for older or less common models can take longer, and we will not fit a board from a different model to save time: the sensor curve and the fan speed mapping are not the same, and the unit will run badly. If the wait is too long for you, replacing the indoor unit is a legitimate option and we price it honestly.",
    ms: "Alat ganti Haier datang melalui pengedar Malaysia semasa, dan julat dalam stok tempatan lebih sempit daripada Daikin atau Midea. Barang habis guna biasa — kapasitor, penderia, motor kipas untuk saiz popular — biasanya ada dalam beberapa hari. Papan untuk model lama atau kurang lazim mungkin mengambil masa lebih lama, dan kami tidak akan memasang papan daripada model lain untuk jimat masa: lengkung penderia dan pemetaan kelajuan kipas tidak sama, dan unit akan berjalan teruk. Jika tempoh tunggu terlalu lama bagi anda, mengganti unit dalaman ialah pilihan yang wajar dan kami harga dengan jujur.",
    zh: "海尔的零件走的是现任马来西亚代理，本地现货的范围比大金或美的窄。常用件——电容、感应器、热门匹数的风扇马达——通常几天内就有。旧款或冷门型号的板可能要久一点，而我们不会为了省时间拿别的型号的板硬装：感应曲线和风速对应都不一样，装上机器会跑得很差。如果等太久你接受不了，换室内机也是合理的选择，价钱我们照实报。",
  },
  installation: {
    en: "Because so many Haier units were installed by whoever the shop sent, the installation is where we spend the most time on a first visit. We check the flare nuts for cracks and re-flare anything doubtful, confirm the drain has a continuous fall with no uphill section hidden in the trunking, and look at how the outdoor unit is mounted — on a wall bracket we add vibration pads, on a ledge we check that the unit cannot walk. A Haier installed properly behaves like any other brand; the difference is how often it is not.",
    ms: "Kerana begitu banyak unit Haier dipasang oleh sesiapa yang dihantar kedai, pemasangan ialah tempat kami paling banyak menghabiskan masa pada lawatan pertama. Kami periksa nat flare untuk keretakan dan membuat flare semula jika ragu-ragu, pastikan saliran menurun berterusan tanpa bahagian menaik tersembunyi dalam trunking, dan lihat cara unit luaran dipasang — pada pendakap dinding kami tambah pad getaran, pada birai kami pastikan unit tidak boleh bergerak. Haier yang dipasang betul berkelakuan seperti jenama lain; bezanya ialah berapa kerap ia tidak.",
    zh: "正因为太多海尔是店家派谁来就谁装的，第一次上门时我们把最多时间花在安装上。检查扩口螺母有没有裂、有疑问就重做，确认排水一路向下、线槽里没有藏着上坡段，再看室外机是怎么固定的——挂墙支架我们加减震垫，放在台沿要确认机器不会走位。装对了的海尔，表现跟别的牌子没两样；差别只在于它有多常没被装对。",
  },
  faqs: {
    en: [
      {
        question: "My Haier is only three years old and the display has gone blank. Is that normal?",
        answer:
          "It is common enough on this brand that we stock the sensor and check the board on the first visit. A blank display with a working remote usually means the board, not the power supply. We quote the board before ordering it.",
      },
      {
        question: "Can you get a Haier part for a model that is no longer sold?",
        answer:
          "Sometimes, through specialist suppliers rather than the distributor. We will give you a straight answer within a few days, and we will not take a deposit on a part we are not confident of finding.",
      },
      {
        question: "Does a Haier cost more to service than a Daikin?",
        answer:
          "No. Servicing is priced by the job, not the badge: chemical wash from RM 160, overhaul from RM 380. Repairs differ because the parts differ.",
      },
    ],
    ms: [
      {
        question: "Haier saya baru tiga tahun dan paparan sudah kosong. Adakah itu normal?",
        answer:
          "Ia cukup lazim pada jenama ini sehingga kami menyimpan penderia dan memeriksa papan pada lawatan pertama. Paparan kosong dengan alat kawalan jauh yang masih berfungsi biasanya bermakna papan, bukan bekalan kuasa. Kami sebut harga papan sebelum memesannya.",
      },
      {
        question: "Bolehkah anda dapatkan alat ganti Haier untuk model yang tidak lagi dijual?",
        answer:
          "Kadang-kadang, melalui pembekal khusus dan bukan pengedar. Kami akan beri jawapan terus dalam beberapa hari, dan kami tidak akan mengambil deposit untuk alat ganti yang kami tidak yakin dapat ditemui.",
      },
      {
        question: "Adakah Haier lebih mahal untuk diservis berbanding Daikin?",
        answer:
          "Tidak. Servis dihargakan mengikut kerja, bukan jenama: cuci kimia dari RM 160, overhaul dari RM 380. Pembaikan berbeza kerana alat gantinya berbeza.",
      },
    ],
    zh: [
      {
        question: "我的海尔才三年，显示屏就黑了，这正常吗？",
        answer:
          "在这个牌子上够常见，所以我们车上常备感应器，第一次上门就会查板。屏幕黑但遥控还有反应，通常是板的问题，不是电源。订板之前我们先报价。",
      },
      {
        question: "已经停卖的型号，你们还找得到海尔的零件吗？",
        answer:
          "有时可以，走专门供应商而不是代理。几天内给你一个明确的答复；没把握找到的零件，我们不会先收订金。",
      },
      {
        question: "海尔保养会比大金贵吗？",
        answer:
          "不会。保养是按活收费，不是按牌子：化学清洗 RM 160 起，化学大修 RM 380 起。维修价钱不同，是因为零件不同。",
      },
    ],
  },
  confirmed: true,
};

export const hisense: BrandContent = {
  slug: "hisense",
  name: "Hisense",
  tier: 2,
  origin: { en: "China", ms: "China", zh: "中国" },
  headline: {
    en: "Hisense Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Hisense",
    zh: "海信空调保养与安装",
  },
  summary: {
    en: "A smaller population in Malaysia than its price suggests, and many units arrived through online sellers — so the first job is often confirming exactly which model and which voltage you own.",
    ms: "Bilangannya di Malaysia lebih kecil daripada yang harga cadangkan, dan banyak unit tiba melalui penjual dalam talian — jadi kerja pertama selalunya mengesahkan model dan voltan yang anda miliki.",
    zh: "在马来西亚的数量比它的价钱给人的印象要少，而且不少是网店卖进来的——所以第一件事，往往是先确认你家的到底是哪个型号、哪种电压。",
  },
  overview: {
    en: [
      "Hisense is better known here for televisions than for air-conditioners, and that shows in the installed base: the units are spread thinly, often in newer condominiums where the developer or the owner bought on an online promotion. That matters practically, because a brand with a thin base is a brand whose parts are not on every shelf.",
      "The hardware itself is ordinary inverter split equipment. We have no pattern of early compressor failure on Hisense. What we do meet is control electronics that fail after a lightning season, and sensors that drift enough to make the unit short-cycle on a mild night.",
      "The other thing we meet is a specification problem. Some units sold online are parallel imports built for another market, with a different refrigerant charge and a remote in a language nobody here reads. We check the nameplate before quoting, and if the unit is not a Malaysian-spec model we say so, because the local distributor will not support it and neither should your expectations.",
    ],
    ms: [
      "Hisense lebih dikenali di sini kerana televisyen daripada penghawa dingin, dan itu kelihatan pada bilangan unit yang terpasang: unitnya bertaburan nipis, selalunya di kondo baharu tempat pemaju atau pemilik membeli melalui promosi dalam talian. Itu penting secara praktikal, kerana jenama yang bilangannya nipis ialah jenama yang alat gantinya tidak ada di setiap rak.",
      "Perkakasan itu sendiri ialah peralatan split inverter biasa. Kami tidak melihat corak kegagalan kompresor awal pada Hisense. Yang kami temui ialah elektronik kawalan yang rosak selepas musim kilat, dan penderia yang terpesong cukup untuk membuat unit berhenti-mula pada malam yang sederhana.",
      "Satu lagi yang kami temui ialah masalah spesifikasi. Sesetengah unit yang dijual dalam talian ialah import selari yang dibina untuk pasaran lain, dengan cas refrigeren berbeza dan alat kawalan jauh dalam bahasa yang tiada siapa di sini faham. Kami periksa plat nama sebelum sebut harga, dan jika unit itu bukan model spesifikasi Malaysia kami beritahu, kerana pengedar tempatan tidak akan menyokongnya dan jangkaan anda pun tidak sepatutnya.",
    ],
    zh: [
      "海信在这里的名气来自电视多过空调，这一点在装机量上也看得出来：机器分布得很散，多数在新公寓里，是发展商或业主趁网上促销买的。这在实际上是件要紧事——一个装机量薄的牌子，零件不会摆在每一排货架上。",
      "硬件本身是普通的变频分体设备。海信我们没有见过提前坏压缩机的规律。我们遇到的是雷雨季之后烧掉的控制电子件，以及漂移得让机器在不太热的夜里反复启停的感应器。",
      "还有一件是规格问题。网上卖的一部分机器是平行进口，为别的市场造的，冷媒充注量不同，遥控还是这里没人看得懂的语言。报价之前我们先看铭牌；如果不是马来西亚规格，我们会直说——本地代理不会支持它，你的期待也不该放在那上面。",
    ],
  },
  faults: {
    en: [
      {
        title: "Control board after a lightning season",
        body: "The pattern is a cluster of failures in the same block after a run of storms. The board survives the strike but the communication side degrades, and the unit reports an error and refuses to run the compressor. We check the indoor-to-outdoor communication wiring and the earth before condemning the board, because a bad earth will kill the replacement too.",
      },
      {
        title: "Room sensor drift",
        body: "A Hisense whose compressor cuts in and out every few minutes on a cool night is often reading the room two or three degrees off. The sensor is cheap and the fix is quick once it is measured against a thermometer. We would rather spend ten minutes proving it than sell you a board.",
      },
      {
        title: "Drain blockage and fan noise from a never-cleaned unit",
        body: "Because many of these units were bought online, the maintenance history is unknown. We regularly open a three-year-old Hisense to find the coil half-blocked with dust and the drain tray holding a layer of sludge. A chemical wash and a flush of the drain restores both the cooling and the noise level more often than any part replacement.",
      },
    ],
    ms: [
      {
        title: "Papan kawalan selepas musim kilat",
        body: "Coraknya ialah sekumpulan kegagalan di blok yang sama selepas beberapa siri ribut. Papan itu terselamat daripada panahan tetapi bahagian komunikasinya merosot, dan unit melaporkan ralat serta enggan menjalankan kompresor. Kami periksa pendawaian komunikasi dalaman ke luaran dan pembumian sebelum menghukum papan, kerana pembumian yang buruk akan membunuh penggantinya juga.",
      },
      {
        title: "Penderia bilik terpesong",
        body: "Hisense yang kompresornya berhenti dan mula setiap beberapa minit pada malam sejuk selalunya membaca suhu bilik dua tiga darjah tersasar. Penderianya murah dan pembaikannya cepat setelah diukur dengan termometer. Kami lebih suka menghabiskan sepuluh minit membuktikannya daripada menjual papan kepada anda.",
      },
      {
        title: "Saliran tersumbat dan bunyi kipas pada unit yang tidak pernah dicuci",
        body: "Kerana banyak unit ini dibeli dalam talian, sejarah penyelenggaraannya tidak diketahui. Kami kerap membuka Hisense berusia tiga tahun dan mendapati gegelungnya separuh tersumbat debu serta dulang saliran berlumpur. Cuci chemical dan bilas saliran memulihkan penyejukan dan tahap bunyi lebih kerap daripada penggantian alat ganti.",
      },
    ],
    zh: [
      {
        title: "雷雨季之后的电控板",
        body: "规律是：连着几场雷雨之后，同一个花园里会集中出现几台故障。板没被直接击穿，但通讯那一侧退化了，机器报错、拒绝启动压缩机。在判板死刑之前，我们先查内外机通讯线和接地，因为接地不好的话，换上去的新板一样会死。",
      },
      {
        title: "室温感应器漂移",
        body: "不热的夜里，压缩机每隔几分钟就停一次的海信，很多时候是室温读偏了两三度。感应器便宜，拿温度计对一下，修起来很快。我们宁愿花十分钟证明给你看，也不想卖你一块板。",
      },
      {
        title: "从没清洗过的机器：排水堵塞与风机噪音",
        body: "这些机器很多是网购的，保养历史没人知道。我们经常打开一台三年的海信，看到翅片被灰堵了一半、水盘里一层泥。一次化学清洗加通排水，恢复制冷和降低噪音的次数，比换任何零件都多。",
      },
    ],
  },
  parts: {
    en: "Hisense does not have a deep local parts network, so we source through specialist suppliers and, for older models, from dismantled units of the same generation. That last route is legitimate — a tested board from a unit with a burnt-out compressor is a better bet than an untested compatible board — but we tell you when a part is used and adjust the price accordingly. If nothing suitable can be found, we will say so and quote a replacement indoor unit instead of improvising.",
    ms: "Hisense tidak mempunyai rangkaian alat ganti tempatan yang mendalam, jadi kami memperoleh melalui pembekal khusus dan, untuk model lama, daripada unit yang dileraikan daripada generasi yang sama. Laluan terakhir itu wajar — papan yang diuji daripada unit dengan kompresor terbakar lebih baik daripada papan serasi yang belum diuji — tetapi kami beritahu anda apabila alat ganti itu terpakai dan laraskan harganya. Jika tiada yang sesuai ditemui, kami akan beritahu dan sebut harga unit dalaman pengganti daripada mereka-reka.",
    zh: "海信在本地没有很深的零件网，所以我们走专门供应商；旧款则从同代报废机上拆。后一条路是正当的——从压缩机烧掉的机器上拆下来、测过的板，比一块没测过的兼容板靠谱——但用的是二手件我们会讲明，价钱也跟着调。万一找不到合适的，我们会直说，报一台室内机给你，而不是硬凑。",
  },
  installation: {
    en: "With Hisense, the first question is whether the unit is Malaysian specification. We read the nameplate, check the stated refrigerant and confirm the voltage before any work starts. After that the rules are the usual ones, applied strictly: pressure test, vacuum to below 500 microns where we can measure it, flare to torque, and a drain that can be rodded out later without cutting the trunking. On a parallel-import unit we will still service it, but we tell you before we start that some parts may simply not exist here.",
    ms: "Dengan Hisense, soalan pertama ialah sama ada unit itu spesifikasi Malaysia. Kami baca plat nama, periksa refrigeren yang dinyatakan dan sahkan voltan sebelum kerja bermula. Selepas itu peraturannya biasa, dilaksanakan dengan ketat: ujian tekanan, vakum di bawah 500 mikron jika kami boleh mengukurnya, flare mengikut tork, dan saliran yang boleh dirod pada masa depan tanpa memotong trunking. Pada unit import selari kami tetap akan menyervisnya, tetapi kami beritahu sebelum mula bahawa sesetengah alat ganti mungkin tidak wujud di sini.",
    zh: "海信第一件事，是先看是不是马来西亚规格。开工之前读铭牌、核对标注的冷媒、确认电压。之后就照常规严格做：打压试漏、能测的话抽到 500 微米以下、扩口按扭力、排水管留出以后可以通条的位置，不用拆线槽。平行进口机我们照样做，但开工前会讲清楚：有些零件在这里可能根本不存在。",
  },
  faqs: {
    en: [
      {
        question: "I bought my Hisense online. Will you still service it?",
        answer:
          "Yes, as long as it is a split unit and we can source what it needs. We will tell you at the first visit whether it is a Malaysian-spec model, because that decides whether a repair is realistic.",
      },
      {
        question: "Is Hisense a reliable brand?",
        answer:
          "In our experience the mechanical parts are fine and the electronics are the weak side, which is the same story as most budget inverter brands. Reliability then depends more on the installation than on the badge.",
      },
      {
        question: "Do you install Hisense units?",
        answer:
          "Yes, supply-and-install or installation only if you already have the unit. We will not install a unit we think is the wrong capacity for the room without saying so first.",
      },
    ],
    ms: [
      {
        question: "Saya beli Hisense dalam talian. Adakah anda masih menyervisnya?",
        answer:
          "Ya, selagi ia unit split dan kami boleh mendapatkan keperluannya. Kami akan beritahu pada lawatan pertama sama ada ia model spesifikasi Malaysia, kerana itu menentukan sama ada pembaikan realistik.",
      },
      {
        question: "Adakah Hisense jenama yang boleh dipercayai?",
        answer:
          "Pada pengalaman kami bahagian mekanikalnya elok dan elektronik ialah sisi lemahnya, kisah yang sama seperti kebanyakan jenama inverter bajet. Kebolehpercayaan kemudiannya lebih bergantung pada pemasangan daripada jenama.",
      },
      {
        question: "Adakah anda memasang unit Hisense?",
        answer:
          "Ya, bekalan dan pasang atau pasang sahaja jika anda sudah ada unitnya. Kami tidak akan memasang unit yang kami rasa salah kapasiti untuk bilik tanpa memberitahu dahulu.",
      },
    ],
    zh: [
      {
        question: "我的海信是网上买的，你们还做吗？",
        answer:
          "做，只要是分体机、需要的东西找得到。第一次上门就会告诉你是不是马来西亚规格，因为这决定了这次维修现不现实。",
      },
      {
        question: "海信这个牌子可靠吗？",
        answer:
          "以我们的经验，机械部分没问题，弱在电子部分——跟大多数平价变频牌子是同一个故事。接下来可靠不可靠，更多取决于装得好不好，而不是牌子。",
      },
      {
        question: "你们装海信吗？",
        answer:
          "装，包机包装，或者你已经有机器我们只做安装。如果匹数跟房间不配，我们会先讲，不会先装了再说。",
      },
    ],
  },
  confirmed: true,
};
