import type { BrandContent } from "@/lib/content/types";

/**
 * Brand pages, part six: TCL and the four names that fill the rest of the
 * Malaysian market — one Japanese, two local, one commercial.
 */

export const tcl: BrandContent = {
  slug: "tcl",
  name: "TCL",
  tier: 3,
  origin: { en: "China", ms: "China", zh: "中国" },
  headline: {
    en: "TCL Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond TCL",
    zh: "TCL 空调保养与安装",
  },
  summary: {
    en: "Sold alongside TCL televisions, often bundled with a new apartment handover. Ordinary hardware, and a sensor that is the usual first complaint.",
    ms: "Dijual bersama televisyen TCL, kerap dibundel dengan penyerahan apartmen baharu. Perkakasan biasa, dan penderia ialah aduan pertama yang lazim.",
    zh: "跟 TCL 电视一起卖，常和新公寓交楼一起打包。硬件普通，最常听到的第一个抱怨是感应器。",
  },
  overview: {
    en: [
      "TCL air-conditioners arrived in Malaysia on the back of the brand's television business, which means they are common in new apartments and in rental units furnished by an owner who bought everything from one shop. The units are standard inverter splits, and there is no design surprise in them.",
      "What we meet most is sensors and boards. A TCL that cools for ten minutes and then stops, or that reports a room temperature several degrees away from reality, is usually reading a failed thermistor. It is a cheap part when it can be identified, and identifying it is the work.",
      "The rest is ordinary maintenance. Because these units are often in apartments where the owner lives elsewhere, the filter is rarely cleaned and the coil is often matted by year three. A wash restores the performance more reliably than any part.",
    ],
    ms: [
      "Penghawa dingin TCL tiba di Malaysia di belakang perniagaan televisyen jenama itu, jadi ia lazim di apartmen baharu dan unit sewa yang dilengkapi pemilik yang membeli segala-galanya dari satu kedai. Unitnya ialah split inverter standard, dan tiada kejutan reka bentuk di dalamnya.",
      "Yang paling kerap kami temui ialah penderia dan papan. TCL yang menyejukkan sepuluh minit kemudian berhenti, atau yang melaporkan suhu bilik beberapa darjah jauh daripada realiti, biasanya membaca termistor yang rosak. Ia alat ganti murah apabila dapat dikenal pasti, dan mengenal pastinya ialah kerjanya.",
      "Selebihnya penyelenggaraan biasa. Kerana unit ini sering berada di apartmen tempat pemilik tinggal di tempat lain, penapis jarang dicuci dan gegelung sering padat menjelang tahun ketiga. Cucian memulihkan prestasi lebih boleh dipercayai daripada apa-apa alat ganti.",
    ],
    zh: [
      "TCL 空调是搭着这个牌子的电视生意进来的，所以在自己不住的新公寓、以及业主从同一家店买齐家具的出租房里很常见。机器是标准的变频分体机，设计上没什么意外。",
      "我们最常碰到的是感应器和板。冷十分钟就停、或者报的室温和实际差好几度的 TCL，通常是在读一个坏掉的热敏电阻。认得出型号的话，这是便宜件；而认出来，就是活儿本身。",
      "其余是普通保养。因为这些机器常在业主自己不住的单位里，滤网很少洗，到第三年翅片多半已经糊住。一次清洗，比换任何零件都更能恢复表现。",
    ],
  },
  faults: {
    en: [
      {
        title: "Failed room thermistor",
        body: "A unit that short-cycles, overshoots the set temperature, or shows a temperature that does not match a thermometer is reading a bad thermistor. We measure the sensor at two known temperatures before replacing it, because a board fault can look identical and costs twenty times more.",
      },
      {
        title: "Board failure after voltage dip",
        body: "TCL boards are not the most robust and they do not like a supply that drops and returns. The indoor unit may go dead while the outdoor unit still has power. We check the supply and the earth first, then the board — and we reseal the terminal cover, because moisture is often the real culprit.",
      },
      {
        title: "Matted coil and blocked drain in tenanted units",
        body: "The most common call on a TCL is not a fault at all: it is a unit that has never been washed. Airflow falls, the drain silts, the room smells of damp. A chemical wash and a drain flush is usually the whole repair.",
      },
    ],
    ms: [
      {
        title: "Termistor bilik rosak",
        body: "Unit yang berhenti-mula, melebihi suhu yang ditetapkan, atau memaparkan suhu yang tidak sepadan dengan termometer sedang membaca termistor rosak. Kami ukur penderia pada dua suhu yang diketahui sebelum menggantikannya, kerana kerosakan papan boleh kelihatan serupa dan berharga dua puluh kali lebih.",
      },
      {
        title: "Kerosakan papan selepas voltan menjunam",
        body: "Papan TCL bukan yang paling kukuh dan ia tidak suka bekalan yang menjunam lalu kembali. Unit dalaman mungkin mati sedangkan unit luaran masih berkuasa. Kami periksa bekalan dan pembumian dahulu, kemudian papan — dan kami mengedap semula penutup terminal, kerana kelembapan sering punca sebenar.",
      },
      {
        title: "Gegelung padat dan saliran tersumbat di unit sewa",
        body: "Panggilan paling biasa pada TCL bukan kerosakan langsung: ia unit yang tidak pernah dicuci. Aliran udara menurun, saliran berlumpur, bilik berbau lembap. Cuci chemical dan bilas saliran biasanya keseluruhan pembaikannya.",
      },
    ],
    zh: [
      {
        title: "室温热敏电阻失效",
        body: "反复启停、超过设定温度、或者显示的温度跟温度计对不上的机器，是在读一个坏掉的熱敏电阻。换之前我们在两个已知温度下量过，因为板故障看起来一模一样，价钱却是二十倍。",
      },
      {
        title: "电压骤降之后的板故障",
        body: "TCL 的板不算结实，最怕电压掉一下又回来。室内机可能整个死掉，室外机却还有电。我们先查供电和接地，再查板——并且会重新密封接线盖，因为湿气往往才是真凶。",
      },
      {
        title: "出租单位里糊死的翅片和堵塞的排水",
        body: "TCL 最常见的报修，其实不算故障：一台从来没洗过的机器。风量掉、排水淤、房间一股潮味。一次化学清洗加通排水，通常就是全部的维修。",
      },
    ],
  },
  parts: {
    en: "TCL parts are available through the general trade for the models sold here, but not every model. Sensors and capacitors are easy; boards are a search. We will tell you within a few days whether a part exists, and if it does not we will price the alternatives honestly — a generic controller, a replacement indoor unit, or a new unit if the arithmetic says so.",
    ms: "Alat ganti TCL ada melalui perdagangan umum untuk model yang dijual di sini, tetapi bukan setiap model. Penderia dan kapasitor mudah; papan ialah pencarian. Kami akan beritahu dalam beberapa hari sama ada alat ganti itu wujud, dan jika tidak kami hargakan alternatifnya dengan jujur — pengawal generik, unit dalaman pengganti, atau unit baharu jika kiraannya berkata begitu.",
    zh: "在这里卖过的 TCL 型号，零件在普通渠道找得到，但不是每个型号都有。感应器和电容容易；板要去找。几天内我们会告诉你这个件存不存在；不存在的，替代方案照实报——通用控制器、换室内机，或者算下来干脆换新机。",
  },
  installation: {
    en: "TCL units are light and simple to hang, and the installation risks are the usual ones: a flare made by feel, a vacuum cut short, a drain that runs uphill to meet the nearest pipe. On a bundled apartment installation we also check that the original installer left the isolator reachable and the outdoor unit clear of the wall — two things that cost nothing at the time and a lot later.",
    ms: "Unit TCL ringan dan mudah digantung, dan risiko pemasangannya yang biasa: flare dibuat secara rasa, vakum dipendekkan, saliran menaik untuk bertemu paip terdekat. Pada pemasangan apartmen berbundel kami juga periksa sama ada pemasang asal meninggalkan isolator boleh dicapai dan unit luaran jauh dari dinding — dua perkara yang tidak berharga semasa dan mahal kemudian.",
    zh: "TCL 轻，挂起来简单，安装风险都是老几样：凭手感做的扩口、抽不够的真空、为了就最近的管子而往上走的排水。打包交楼的那种安装，我们还会看原来的师傅有没有把隔离开关留在够得到的地方、室外机有没有贴着墙——这两样当时不要钱，以后很贵。",
  },
  faqs: {
    en: [
      {
        question: "My new apartment came with TCL units. Do they need anything special?",
        answer:
          "They need a proper first service at about twelve months, and a check that the original installation was done correctly. Developer installations are often hurried, and the flare work is where that shows first.",
      },
      {
        question: "Can a TCL sensor be replaced without changing the board?",
        answer:
          "On most models, yes. We measure the sensor to confirm it is the sensor and not the board before quoting the part.",
      },
      {
        question: "Do you service TCL units in homestays and Airbnb units?",
        answer:
          "Yes, and we recommend a wash between guests' seasons rather than waiting for a complaint about smell.",
      },
    ],
    ms: [
      {
        question: "Apartmen baharu saya disertakan unit TCL. Adakah ia perlu apa-apa khas?",
        answer:
          "Ia perlu servis pertama yang betul pada kira-kira dua belas bulan, dan pemeriksaan bahawa pemasangan asal dibuat dengan betul. Pemasangan pemaju sering tergesa-gesa, dan kerja flare ialah tempat ia mula kelihatan.",
      },
      {
        question: "Bolehkah penderia TCL diganti tanpa menukar papan?",
        answer:
          "Pada kebanyakan model, ya. Kami ukur penderia untuk mengesahkan ia penderia dan bukan papan sebelum menghargakan alat ganti.",
      },
      {
        question: "Adakah anda menservis unit TCL di homestay dan unit Airbnb?",
        answer:
          "Ya, dan kami syorkan cucian antara musim tetamu dan bukan menunggu aduan tentang bau.",
      },
    ],
    zh: [
      {
        question: "新公寓附的 TCL，需要特别处理吗？",
        answer:
          "需要在大约十二个月时做一次正规的第一次保养，并检查原来的安装做对了没有。发展商的安装通常很赶，问题最先就出在扩口上。",
      },
      {
        question: "TCL 的感应器能不换板、只换感应器吗？",
        answer:
          "多数型号可以。报价之前我们会量过，确认是感应器的问题、不是板。",
      },
      {
        question: "民宿和 Airbnb 的 TCL 你们做吗？",
        answer:
          "做，而且我们建议在客季之间洗一次，不要等到有人投诉有味道。",
      },
    ],
  },
  confirmed: true,
};

export const fujitsuGeneral: BrandContent = {
  slug: "fujitsu-general",
  name: "Fujitsu General",
  tier: 3,
  origin: { en: "Japan", ms: "Jepun", zh: "日本" },
  headline: {
    en: "Fujitsu General Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Fujitsu General",
    zh: "富士通将军空调保养与安装",
  },
  summary: {
    en: "Quiet, efficient Japanese splits with a small but loyal following here. Reliable mechanically; parts need ordering and the wait should be quoted, not discovered.",
    ms: "Split Jepun yang senyap dan cekap dengan pengikut kecil tetapi setia di sini. Boleh dipercayai dari segi mekanikal; alat ganti perlu ditempah dan tempoh tunggu patut disebut, bukan ditemui kemudian.",
    zh: "安静、省电的日本分体机，在这里用户不多但忠诚。机械可靠；零件要订，等待时间应该先报价，而不是事后才发现。",
  },
  overview: {
    en: [
      "Fujitsu General units are less common than the big Japanese names in Malaysia, and the people who own them usually chose them deliberately — often for the noise level, which is genuinely low at the lowest fan speed. They turn up in bedrooms, studios and small clinics where quiet matters.",
      "Mechanically they are sound: the compressors are efficient, the coils are well made, and we rarely see a Fujitsu General compressor fail before fifteen years. The service pattern is dominated by drainage and by the occasional board after a lightning season.",
      "The catch is distribution. The brand's Malaysian air-cond presence is small, so a part may come from a regional warehouse rather than a shelf in Puchong. That is not a reason to avoid the brand; it is a reason to ask the question before the machine breaks rather than after.",
    ],
    ms: [
      "Unit Fujitsu General kurang lazim berbanding nama Jepun besar di Malaysia, dan pemiliknya biasanya memilihnya dengan sengaja — kerap kerana tahap bunyi, yang benar-benar rendah pada kelajuan kipas paling perlahan. Ia muncul di bilik tidur, studio dan klinik kecil tempat kesenyapan penting.",
      "Dari segi mekanikal ia kukuh: kompresornya cekap, gegelungnya dibuat dengan baik, dan kami jarang melihat kompresor Fujitsu General rosak sebelum lima belas tahun. Corak servisnya didominasi saliran dan sekali-sekala papan selepas musim kilat.",
      "Cabaran sebenar ialah pengedaran. Kehadiran aircond jenama ini di Malaysia kecil, jadi alat ganti mungkin datang dari gudang serantau dan bukan rak di Puchong. Itu bukan alasan untuk mengelak jenama ini; itu alasan untuk bertanya soalan sebelum mesin rosak dan bukan selepasnya.",
    ],
    zh: [
      "在马来西亚，富士通将军比那几个日本大牌少见，而拥有它的人通常是有意选的——常是为了噪音，最低风速下确实很静。它出现在卧房、工作室和讲求安静的小诊所里。",
      "机械上它站得住：压缩机效率好、翅片做得扎实，我们很少见到富士通将军的压缩机在十五年内坏。维修的规律由排水主导，偶尔是雷雨季之后的一块板。",
      "难处是铺货。这个牌子的空调在马来西亚的盘子小，零件可能要从区域仓库调，而不是蒲种的货架上拿。这不是避开它的理由；这是「趁机器没坏先问清楚」的理由。",
    ],
  },
  faults: {
    en: [
      {
        title: "Blocked drain and a smell nobody can place",
        body: "Fujitsu General indoor units have a narrow drain spout, and the biofilm that grows in it produces a musty smell that comes back a few weeks after a filter clean. The answer is a flush of the drain path and a wash of the pan, not a bottle of perfume spray sold as a coil cleaner.",
      },
      {
        title: "Board failure after a lightning season",
        body: "The electronics are well protected but not invulnerable. A cluster of failures in one street after storms points to the supply rather than the brand. We confirm the diagnosis with measurements and quote the board with a date, because the part is usually ordered.",
      },
      {
        title: "Weak airflow from a coil that has never been chemically washed",
        body: "These units are often installed in bedrooms and left alone for years. The coil mats from the inside, the fan speed feels wrong, and the owner assumes the compressor is tiring. A proper chemical wash usually restores it fully — the compressor was never the problem.",
      },
    ],
    ms: [
      {
        title: "Saliran tersumbat dan bau yang sukar dikenal pasti",
        body: "Unit dalaman Fujitsu General mempunyai muncung saliran yang sempit, dan biofilem yang tumbuh di dalamnya menghasilkan bau hapak yang kembali beberapa minggu selepas penapis dicuci. Jawapannya ialah bilas laluan saliran dan cuci dulang, bukan sebotol penyembur pewangi yang dijual sebagai pencuci gegelung.",
      },
      {
        title: "Kerosakan papan selepas musim kilat",
        body: "Elektroniknya dilindungi dengan baik tetapi tidak kebal. Sekumpulan kegagalan di satu jalan selepas ribut menunjuk kepada bekalan dan bukan jenama. Kami sahkan diagnosis dengan ukuran dan sebut harga papan berserta tarikh, kerana alat ganti itu biasanya ditempah.",
      },
      {
        title: "Aliran udara lemah dari gegelung yang tidak pernah dicuci chemical",
        body: "Unit ini sering dipasang di bilik tidur dan dibiarkan bertahun-tahun. Gegelungnya padat dari dalam, kelajuan kipas terasa salah, dan pemilik menganggap kompresor sudah letih. Cuci chemical yang betul biasanya memulihkannya sepenuhnya — kompresor tidak pernah menjadi masalahnya.",
      },
    ],
    zh: [
      {
        title: "排水堵塞与说不清来源的味道",
        body: "富士通将军的室内机出水嘴窄，长在里面的生物膜会发出一股霉味，洗了滤网几周后又回来。解法是通整条排水路、洗水盘，不是买一瓶当翅片清洁剂卖的香氛喷雾。",
      },
      {
        title: "雷雨季之后的板故障",
        body: "它的电子保护做得好，但不是刀枪不入。一条街在雷雨之后同时坏几台，指向的是供电，不是牌子。我们用测量确认诊断，报板价时连同到货日期，因为零件通常要订。",
      },
      {
        title: "从没化学清洗过的翅片，风量越来越弱",
        body: "这些机器多半装在卧房，一放就是好几年。翅片从里面糊住、风速感觉不对，业主就以为压缩机老了。一次正规化学清洗通常能完全恢复——压缩机从来不是问题。",
      },
    ],
  },
  parts: {
    en: "Fujitsu General parts are genuine and good, and they are ordered rather than picked off a shelf. That means a repair has a lead time, and we quote it at the start so nobody is surprised. For consumables — sensors, capacitors, fan motors on common sizes — the wait is short. Boards and compressors take longer, and on a unit old enough that the part is discontinued we will say so plainly instead of stringing the job along.",
    ms: "Alat ganti Fujitsu General tulen dan baik, dan ia ditempah dan bukan diambil dari rak. Ini bermakna pembaikan mempunyai tempoh menunggu, dan kami sebutkannya pada awal supaya tiada siapa terkejut. Untuk barang habis guna — penderia, kapasitor, motor kipas pada saiz lazim — tempohnya pendek. Papan dan kompresor mengambil masa lebih lama, dan pada unit yang cukup lama sehingga alat gantinya dihentikan kami akan beritahu terus dan bukan memanjangkan kerja.",
    zh: "富士通将军的零件是原厂的、做得好，而且是要订的，不是架上拿的。也就是说维修有前置时间，我们一开始就报出来，不会有人被吓到。常用件——感应器、电容、热门匹数的风扇马达——等得短。板和压缩机要久些；机器老到零件停产，我们直接说，不会把活拖着。",
  },
  installation: {
    en: "Fujitsu General publishes a minimum pipe length as well as a maximum, and it matters: a very short run on a small unit can make the machine noisy and awkward to control. We measure the run before choosing where the outdoor unit goes, and we do not simply put it on the nearest wall. Vacuum, flare torque and drain fall are done to the book, and we leave the service valves accessible — these units are the ones people keep for fifteen years, so the installation should be one that can be maintained.",
    ms: "Fujitsu General menyiarkan panjang paip minimum selain maksimum, dan ia penting: laluan yang terlalu pendek pada unit kecil boleh membuat mesin berbunyi dan sukar dikawal. Kami ukur laluan sebelum memilih tempat unit luaran, dan kami tidak sekadar meletakkannya di dinding terdekat. Vakum, tork flare dan cerun saliran dibuat mengikut buku, dan kami biarkan injap servis boleh dicapai — unit inilah yang orang simpan lima belas tahun, jadi pemasangannya haruslah yang boleh diselenggara.",
    zh: "富士通将军除了最大管长，也规定了最小管长，这点要紧：小匹数机配很短的管路，机器会吵、也不好控制。选室外机位置之前，我们先量管长，不会随手挂在最近的墙上。抽真空、扩口扭力、排水坡度都照手册做，检修阀留在够得到的地方——这种机器人家一用就是十五年，安装就该是能被保养的那种。",
  },
  faqs: {
    en: [
      {
        question: "Are Fujitsu General parts hard to get in Malaysia?",
        answer:
          "Consumables are quick. Boards and compressors are ordered and may take longer than the mainstream Japanese brands. We give you a date before you commit.",
      },
      {
        question: "My Fujitsu General smells musty even after cleaning the filter.",
        answer:
          "The smell is in the drain and the coil, not the filter. It needs the drain path flushed and the coil chemically washed. A spray mask lasts about a fortnight.",
      },
      {
        question: "Is this brand worth paying more for?",
        answer:
          "If quiet matters in the room, yes — the low fan speed is genuinely quiet. If you want the cheapest reliable cooling, a mainstream brand with a deeper local parts network is the more practical choice.",
      },
    ],
    ms: [
      {
        question: "Adakah alat ganti Fujitsu General sukar didapati di Malaysia?",
        answer:
          "Barang habis guna cepat. Papan dan kompresor ditempah dan mungkin mengambil masa lebih lama daripada jenama Jepun arus perdana. Kami beri tarikh sebelum anda komited.",
      },
      {
        question: "Fujitsu General saya berbau hapak walaupun penapis sudah dicuci.",
        answer:
          "Bau itu ada dalam saliran dan gegelung, bukan penapis. Ia perlu laluan saliran dibilas dan gegelung dicuci chemical. Semburan penutup bau bertahan kira-kira dua minggu.",
      },
      {
        question: "Adakah jenama ini wajar dibayar lebih?",
        answer:
          "Jika kesenyapan penting di bilik itu, ya — kelajuan kipas rendahnya benar-benar senyap. Jika anda mahu penyejukan boleh dipercayai yang termurah, jenama arus perdana dengan rangkaian alat ganti tempatan lebih mendalam ialah pilihan lebih praktikal.",
      },
    ],
    zh: [
      {
        question: "富士通将军的零件在马来西亚难找吗？",
        answer:
          "常用件快。板和压缩机要订，可能比主流日本牌子久。你决定之前我们会给日期。",
      },
      {
        question: "我的富士通将军洗了滤网还是有一股霉味。",
        answer:
          "味道在排水和翅片里，不在滤网。要通排水路、用化学清洗翅片。喷一喷盖味道，顶多两个星期。",
      },
      {
        question: "这个牌子值得多花钱吗？",
        answer:
          "如果那个房间讲求安静，值得——它的低风速是真的静。如果你要最便宜又可靠的冷气，本地零件网更深的主流牌子更实际。",
      },
    ],
  },
  confirmed: true,
};

export const fujiaire: BrandContent = {
  slug: "fujiaire",
  name: "Fujiaire",
  tier: 3,
  origin: { en: "Malaysia", ms: "Malaysia", zh: "马来西亚" },
  headline: {
    en: "Fujiaire Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Fujiaire",
    zh: "Fujiaire 空调保养与安装",
  },
  summary: {
    en: "A local name at a local price, common in budget renovations. Simple electrics, easy parts, and a capacitor that has probably already been changed once.",
    ms: "Nama tempatan pada harga tempatan, lazim dalam renovasi bajet. Elektriknya ringkas, alat ganti mudah, dan kapasitornya mungkin sudah pernah ditukar sekali.",
    zh: "本地牌子、本地价钱，平价装修里很常见。电气简单、零件好找，电容大概已经换过一次了。",
  },
  overview: {
    en: [
      "Fujiaire is a Malaysian brand that built its business on price and on being available in the electrical shops that contractors actually use. You meet it in renovated terrace houses, small offices and budget homestays, usually installed as part of a wider job rather than chosen on its own merits.",
      "The equipment is simple. Most units are non-inverter or basic inverter splits with conventional compressors and straightforward controls, and a technician can diagnose them without a laptop. That simplicity is worth something: a fault that takes twenty minutes to find is a fault that costs twenty minutes.",
      "The common failures are the ordinary ones for our climate — capacitors, drain blockages, fan motor bearings, and the occasional board. The one thing we would say to an owner is that a Fujiaire will not tolerate a bad installation any more than an expensive brand will, and in budget renovations the installation is often where the money was saved.",
    ],
    ms: [
      "Fujiaire ialah jenama Malaysia yang membina perniagaannya atas harga dan ketersediaan di kedai elektrik yang benar-benar digunakan kontraktor. Anda bertemu dengannya di rumah teres yang diubah suai, pejabat kecil dan homestay bajet, biasanya dipasang sebagai sebahagian kerja lebih besar dan bukan dipilih atas meritnya sendiri.",
      "Peralatannya ringkas. Kebanyakan unit ialah split bukan inverter atau inverter asas dengan kompresor lazim dan kawalan terus, dan juruteknik boleh mendiagnosisnya tanpa komputer riba. Kesederhanaan itu bernilai sesuatu: kerosakan yang mengambil dua puluh minit untuk dicari ialah kerosakan yang berharga dua puluh minit.",
      "Kegagalan lazimnya ialah yang biasa bagi iklim kita — kapasitor, saliran tersumbat, bearing motor kipas, dan sekali-sekala papan. Satu perkara yang kami akan katakan kepada pemilik ialah Fujiaire tidak akan bertolak ansur dengan pemasangan buruk lebih daripada jenama mahal, dan dalam renovasi bajet pemasangan sering tempat wang dijimatkan.",
    ],
    zh: [
      "Fujiaire 是本地牌子，靠价钱、也靠「承包商真正会去的那几家电器店都有」做起的生意。你在翻新过的排屋、小办公室和平价民宿里遇到它，通常是整个工程的一部分，而不是有人专门挑的。",
      "设备简单。多数是非变频或基础变频分体机，传统压缩机、控制直接，师傅不用笔记本电脑就能诊断。这份简单是有价值的：二十分钟找得到的故障，就是只花二十分钟的故障。",
      "常见故障都是我们这种气候里的老几样——电容、排水堵塞、风机轴承，偶尔一块板。想跟业主说的一句是：Fujiaire 跟贵价牌子一样不容忍装得差的安装，而在平价翻新里，省下来的钱往往就省在安装上。",
    ],
  },
  faults: {
    en: [
      {
        title: "Run capacitor failure",
        body: "The classic: the outdoor fan is slow or stopped, the compressor hums and trips, and the indoor unit blows warm. On a Fujiaire this is usually the capacitor and it is inexpensive to fix. We test the fan motor before fitting a new capacitor, because a stiff motor will take the new one out with it.",
      },
      {
        title: "Drain blockage from a shallow pan",
        body: "Budget installations often use the shortest possible drain run, and a short run with almost no fall blocks quickly. The symptom is water at the indoor unit's corner. We flush the pan and spout and, where the route allows, re-run the last section so it actually falls.",
      },
      {
        title: "Fan motor bearing noise",
        body: "A Fujiaire used nightly at low fan speed will often develop a bearing rumble in its fourth or fifth year. The motor is not expensive relative to a new unit, and replacing it is usually better value than living with the noise until something else fails.",
      },
    ],
    ms: [
      {
        title: "Kegagalan kapasitor jalan",
        body: "Yang klasik: kipas luaran perlahan atau berhenti, kompresor berdengung lalu terputus, dan unit dalaman meniup panas. Pada Fujiaire ini biasanya kapasitor dan murah untuk dibaiki. Kami uji motor kipas sebelum memasang kapasitor baharu, kerana motor yang keras akan membawa kapasitor baharu bersamanya.",
      },
      {
        title: "Saliran tersumbat dari dulang cetek",
        body: "Pemasangan bajet sering menggunakan laluan saliran paling pendek, dan laluan pendek dengan hampir tiada cerun cepat tersumbat. Gejalanya ialah air di penjuru unit dalaman. Kami bilas dulang dan muncung dan, di tempat laluan membenarkan, pasang semula bahagian terakhir supaya ia benar-benar menurun.",
      },
      {
        title: "Bunyi bearing motor kipas",
        body: "Fujiaire yang digunakan setiap malam pada kelajuan kipas rendah sering mengembangkan dengung bearing pada tahun keempat atau kelima. Motor itu tidak mahal berbanding unit baharu, dan menggantikannya biasanya lebih bernilai daripada hidup dengan bunyi itu sehingga perkara lain rosak.",
      },
    ],
    zh: [
      {
        title: "运转电容失效",
        body: "最经典的那种：室外风扇变慢或停了，压缩机嗡嗡响然后跳闸，室内机吹热风。在 Fujiaire 上通常是电容，修起来不贵。装新电容之前我们先测风扇马达，因为卡住的马达会把新电容一起带走。",
      },
      {
        title: "浅水盘导致的排水堵塞",
        body: "平价安装常用最短的排水路径，而几乎没有落差的短路，堵得特别快。症状是室内机的角上冒水。我们冲水盘和出水嘴，路线允许的话把最后一截重做，让它真的有落差。",
      },
      {
        title: "风机轴承异响",
        body: "每晚低风速使用的 Fujiaire，第四五年常出现轴承的隆隆声。跟换新机相比，马达不贵，换掉通常比忍到别的东西也坏掉更划算。",
      },
    ],
  },
  parts: {
    en: "Fujiaire parts are cheap and available at the electrical and air-cond shops that stock the brand, which is one of its genuine advantages. Capacitors, fan motors, drain pans and basic boards are all off-the-shelf items. We fit the part that matches the specification on the unit rather than the nearest one that will physically go in, and we give you the old part back so you can see what was changed.",
    ms: "Alat ganti Fujiaire murah dan ada di kedai elektrik serta aircond yang menyimpan jenama ini, dan itu salah satu kelebihan sebenarnya. Kapasitor, motor kipas, dulang saliran dan papan asas semuanya barang rak. Kami memasang alat ganti yang sepadan dengan spesifikasi pada unit dan bukan yang terdekat yang boleh masuk secara fizikal, dan kami pulangkan alat ganti lama kepada anda supaya anda nampak apa yang ditukar.",
    zh: "Fujiaire 的零件便宜，卖这个牌子的电器店和空调店都有——这是它真正的优点之一。电容、风扇马达、水盘、基础板，全都是现货。我们装的是符合机身上规格的那个件，不是硬塞得进去的最近一个；旧件会交还给你，让你看到换了什么。",
  },
  installation: {
    en: "In a budget renovation the installation is where corners get cut, so on a Fujiaire we check the basics deliberately. Flare joints get remade if they look hand-tightened, the drain gets a measured fall rather than an eyeballed one, and the outdoor unit gets a bracket with pads rather than a strap. None of that costs much at the time, and all of it is what decides whether you call us in year two or year seven.",
    ms: "Dalam renovasi bajet, pemasangan ialah tempat sudut dipotong, jadi pada Fujiaire kami periksa asasnya dengan sengaja. Sambungan flare dibuat semula jika kelihatan diketatkan dengan tangan, saliran mendapat cerun yang diukur dan bukan diagak, dan unit luaran mendapat pendakap dengan pad dan bukan tali. Semua itu tidak mahal pada masa itu, dan semuanya yang menentukan sama ada anda menghubungi kami pada tahun kedua atau tahun ketujuh.",
    zh: "平价翻新里，被省掉的往往是安装，所以做 Fujiaire 我们会有意把基础一项项查。看起来是手拧的扩口，重做；排水落差是量出来的，不是看出来的；室外机给带减震垫的支架，不是铁带。这些当时都不花什么钱，而它们决定的，是你第二年打电话给我们，还是第七年。",
  },
  faqs: {
    en: [
      {
        question: "Is Fujiaire a good brand for a rental property?",
        answer:
          "For a rental, it is a sensible choice: cheap parts, simple faults, and any technician in the Klang Valley can work on it. For your own bedroom, look at the noise level first.",
      },
      {
        question: "My Fujiaire is only four years old and already noisy. Why?",
        answer:
          "Usually a fan motor bearing, and usually because the unit has never been washed — dust in the blower loads the bearing. Combining a wash with the motor change is the sensible order of work.",
      },
      {
        question: "Do you install Fujiaire units supplied by a contractor?",
        answer:
          "We install units you already own, with a pressure test and a properly falling drain. We will tell you if the unit's capacity is wrong for the room.",
      },
    ],
    ms: [
      {
        question: "Adakah Fujiaire jenama yang baik untuk hartanah sewa?",
        answer:
          "Untuk sewa, ia pilihan yang wajar: alat ganti murah, kerosakan ringkas, dan mana-mana juruteknik di Lembah Klang boleh mengerjakannya. Untuk bilik tidur anda sendiri, lihat tahap bunyinya dahulu.",
      },
      {
        question: "Fujiaire saya baru empat tahun dan sudah berbunyi. Mengapa?",
        answer:
          "Biasanya bearing motor kipas, dan biasanya kerana unit tidak pernah dicuci — debu dalam blower membebankan bearing. Menggabungkan cucian dengan penggantian motor ialah urutan kerja yang wajar.",
      },
      {
        question: "Adakah anda memasang unit Fujiaire yang dibekalkan kontraktor?",
        answer:
          "Kami memasang unit yang anda sudah miliki, dengan ujian tekanan dan saliran yang menurun dengan betul. Kami akan beritahu jika kapasiti unit salah untuk bilik itu.",
      },
    ],
    zh: [
      {
        question: "Fujiaire 适合放在出租房吗？",
        answer:
          "出租房是合理的选择：零件便宜、故障简单，巴生谷任何一个师傅都能做。如果是你自己的卧房，先看噪音。",
      },
      {
        question: "我的 Fujiaire 才四年就很吵，为什么？",
        answer:
          "通常是风机马达轴承，而且通常是因为从没洗过——风轮里的灰压在轴承上。把清洗和换马达一起做，才是合理的顺序。",
      },
      {
        question: "承包商送来的 Fujiaire，你们装吗？",
        answer:
          "装，机器是你的我们就装，包含打压测试和真有落差的排水。匹数跟房间不配，我们会说。",
      },
    ],
  },
  confirmed: true,
};

export const isonic: BrandContent = {
  slug: "isonic",
  name: "Isonic",
  tier: 3,
  origin: { en: "Malaysia", ms: "Malaysia", zh: "马来西亚" },
  headline: {
    en: "Isonic Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Isonic",
    zh: "Isonic 空调保养与安装",
  },
  summary: {
    en: "A Malaysian brand sold through electrical retailers, often in flats and small offices. Basic, repairable, and dependent on the installer more than the factory.",
    ms: "Jenama Malaysia yang dijual melalui peruncit elektrik, kerap di flat dan pejabat kecil. Asas, boleh dibaiki, dan bergantung pada pemasang lebih daripada kilang.",
    zh: "通过电器零售商销售的马来西亚牌子，多见于组屋和小办公室。基础、可修，表现更多取决于安装师傅，而不是工厂。",
  },
  overview: {
    en: [
      "Isonic units are sold through the same electrical retailers that supply contractors, which tells you most of what you need to know: this is equipment bought to a budget and installed to a schedule. There is nothing wrong with the machine. The installation is where the character of each unit is decided.",
      "Technically the range is conventional — mostly non-inverter and entry inverter splits with simple controls. Diagnosis is quick and parts are available through the trade. We see a lot of drain and electrical faults, and very few compressor failures.",
      "Our honest advice to an Isonic owner is to spend on maintenance rather than parts. A unit that is washed every year or so, with its drain flushed each time, will outlive the same model next door that has never been touched — and the difference is not subtle.",
    ],
    ms: [
      "Unit Isonic dijual melalui peruncit elektrik yang sama yang membekalkan kontraktor, dan itu memberitahu sebahagian besar apa yang perlu anda tahu: ini peralatan yang dibeli mengikut bajet dan dipasang mengikut jadual. Tiada apa yang salah dengan mesinnya. Pemasangan ialah tempat watak setiap unit ditentukan.",
      "Dari segi teknikal julatnya lazim — kebanyakannya split bukan inverter dan inverter permulaan dengan kawalan ringkas. Diagnosis cepat dan alat ganti ada melalui perdagangan. Kami banyak melihat kerosakan saliran dan elektrik, dan sangat sedikit kegagalan kompresor.",
      "Nasihat jujur kami kepada pemilik Isonic ialah berbelanja pada penyelenggaraan dan bukan alat ganti. Unit yang dicuci setiap tahun, dengan salirannya dibilas setiap kali, akan hidup lebih lama daripada model sama di sebelah yang tidak pernah disentuh — dan bezanya tidak halus.",
    ],
    zh: [
      "Isonic 走的是供应承包商的那几家电器零售商，这就告诉你大半：这是按预算买、按工期装的设备。机器本身没问题，每一台的性格，是在安装那一步定下来的。",
      "技术上很常规——以非变频和入门变频分体机为主，控制简单。诊断快，零件在行里拿得到。我们见得多的是排水和电气故障，压缩机坏得很少。",
      "对 Isonic 业主的老实建议：钱花在保养上，不要花在零件上。每年洗一次、每次顺带通排水的机器，寿命会超过隔壁那台从没被动过的同款——而这个差别一点也不细微。",
    ],
  },
  faults: {
    en: [
      {
        title: "Drain spout blocked by biofilm",
        body: "Isonic indoor units have a small spout that blocks with a jelly-like biofilm after two or three years, and the water then comes out at the back of the unit where it is least visible. We flush it under pressure and clear the pan, and we check the drain's fall while we are there.",
      },
      {
        title: "Capacitor and contactor on older units",
        body: "A non-inverter Isonic that will not start is usually a capacitor, and a larger unit that chatters is a contactor. Both are cheap, and both are worth replacing properly rather than with the first compatible part in the toolbox — the rating matters.",
      },
      {
        title: "Fan motor failure after years of low-speed use",
        body: "The indoor fan motor on an Isonic that runs all night at low speed will eventually seize or rumble. We test the capacitor first, then the motor, and we quote the motor with the labour so you can see the whole number before deciding.",
      },
    ],
    ms: [
      {
        title: "Muncung saliran tersumbat biofilem",
        body: "Unit dalaman Isonic mempunyai muncung kecil yang tersumbat dengan biofilem seperti jeli selepas dua tiga tahun, dan air kemudian keluar di belakang unit tempat paling kurang kelihatan. Kami membilasnya di bawah tekanan dan membersihkan dulang, dan kami periksa cerun saliran semasa berada di situ.",
      },
      {
        title: "Kapasitor dan kontaktor pada unit lama",
        body: "Isonic bukan inverter yang tidak mahu bermula biasanya kapasitor, dan unit lebih besar yang bergetar ialah kontaktor. Kedua-duanya murah, dan kedua-duanya wajar diganti dengan betul dan bukan dengan alat ganti serasi pertama dalam kotak alat — kadaran itu penting.",
      },
      {
        title: "Kegagalan motor kipas selepas bertahun kelajuan rendah",
        body: "Motor kipas dalaman pada Isonic yang berjalan sepanjang malam pada kelajuan rendah akhirnya akan tersekat atau berdengung. Kami uji kapasitor dahulu, kemudian motor, dan kami sebut harga motor bersama upah supaya anda nampak angka penuh sebelum memutuskan.",
      },
    ],
    zh: [
      {
        title: "出水嘴被生物膜堵住",
        body: "Isonic 室内机的出水嘴小，两三年后会被一层果冻状的生物膜堵住，水就从机器背面、最不容易看见的地方出来。我们加压冲通、清理水盘，人都在了，顺手把排水落差也查一遍。",
      },
      {
        title: "旧机上的电容与接触器",
        body: "不启动的非变频 Isonic，通常是电容；会抖的较大机型，是接触器。两个都便宜，也都该按规格换，而不是拿工具箱里第一个能装的兼容件——额定值是有意义的。",
      },
      {
        title: "多年低风速使用后的风机马达",
        body: "整晚低风速运转的 Isonic，室内风机马达最后会卡死或发出隆隆声。我们先测电容，再测马达，报价时把马达和工钱一起给你，决定之前看得到完整的数字。",
      },
    ],
  },
  parts: {
    en: "Isonic parts are inexpensive and available through the local trade, especially for the models sold in volume. Boards for less common models can be a search, and we will tell you before you commit. Because the parts are cheap, the more important question on an older Isonic is whether the whole unit is worth another repair — we will say so when the answer is no, and quote a replacement rather than a repair that will not last.",
    ms: "Alat ganti Isonic murah dan ada melalui perdagangan tempatan, terutamanya untuk model yang dijual dalam jumlah besar. Papan untuk model kurang lazim boleh menjadi pencarian, dan kami akan beritahu sebelum anda komited. Kerana alat gantinya murah, soalan lebih penting pada Isonic lama ialah sama ada seluruh unit wajar satu lagi pembaikan — kami akan beritahu apabila jawapannya tidak, dan sebut harga penggantian dan bukan pembaikan yang tidak akan bertahan.",
    zh: "Isonic 的零件便宜，本地渠道有货，走量的型号尤其容易。冷门型号的板要去找，决定之前我们会说。正因为零件便宜，旧 Isonic 上更重要的问题是：这台机器还值不值得再修一次——答案是否的时候我们会直说，然后报替换，而不是报一个撑不久的维修。",
  },
  installation: {
    en: "The installation decides almost everything on a unit like this. We re-flare joints that were made without a torque wrench, confirm the drain falls for its whole length, and check that the outdoor unit is not recirculating its own hot air against a wall. On flats we also look at the bracket: a split unit on a thin hollow-brick wall needs a bracket that spreads the load, not two bolts into plaster.",
    ms: "Pemasangan menentukan hampir segala-galanya pada unit seperti ini. Kami membuat flare semula pada sambungan yang dibuat tanpa kunci tork, memastikan saliran menurun sepanjang panjangnya, dan memeriksa unit luaran tidak mengitar semula udara panasnya sendiri di dinding. Pada flat kami juga lihat pendakapnya: split pada dinding bata berongga nipis memerlukan pendakap yang menyebarkan beban, bukan dua bolt ke dalam plaster.",
    zh: "这种机器，安装几乎决定一切。没上扭力扳手的扩口我们重做；排水全程要有落差；室外机不能在墙边绕回自己的热气。组屋还要看支架：薄空心砖墙上的分体机，需要能把荷载摊开的支架，不是两根打进灰泥的螺栓。",
  },
  faqs: {
    en: [
      {
        question: "Water comes from the back of my Isonic unit. Is it the drain?",
        answer:
          "Almost always. The spout blocks with biofilm before the pipe does. We flush the spout and the pan, and check the fall while we are there.",
      },
      {
        question: "Is Isonic worth keeping for another five years?",
        answer:
          "If the compressor is strong and the coil is not corroded, yes — with a yearly wash. If it has had two repairs in a year, the money is usually better spent on a replacement.",
      },
      {
        question: "Do you service Isonic units in flats and small offices?",
        answer:
          "Yes, wall and cassette units on single-phase supply. We do not work on VRF or VRV systems.",
      },
    ],
    ms: [
      {
        question: "Air keluar dari belakang unit Isonic saya. Adakah itu saliran?",
        answer:
          "Hampir selalu. Muncung tersumbat biofilem sebelum paipnya. Kami bilas muncung dan dulang, dan periksa cerun semasa berada di situ.",
      },
      {
        question: "Adakah Isonic wajar disimpan lima tahun lagi?",
        answer:
          "Jika kompresornya kuat dan gegelungnya tidak terhakis, ya — dengan cucian tahunan. Jika ia sudah dua kali dibaiki dalam setahun, wang itu biasanya lebih baik dibelanjakan pada penggantian.",
      },
      {
        question: "Adakah anda menservis unit Isonic di flat dan pejabat kecil?",
        answer:
          "Ya, unit dinding dan cassette pada bekalan fasa tunggal. Kami tidak mengerjakan sistem VRF atau VRV.",
      },
    ],
    zh: [
      {
        question: "水从我的 Isonic 背面出来，是排水吗？",
        answer:
          "几乎总是。出水嘴比管子先被生物膜堵住。我们冲出水嘴和水盘，人都在了也查一下落差。",
      },
      {
        question: "Isonic 还值得再用五年吗？",
        answer:
          "压缩机有力、翅片没蚀穿，就值得——前提是每年洗一次。一年里修了两次的，钱通常更适合拿去买新的。",
      },
      {
        question: "组屋和小办公室的 Isonic 你们做吗？",
        answer:
          "做，单相供电的壁挂和嵌入式。VRF 或 VRV 系统我们不做。",
      },
    ],
  },
  confirmed: true,
};

export const dunhamBush: BrandContent = {
  slug: "dunham-bush",
  name: "Dunham-Bush",
  tier: 3,
  origin: { en: "Malaysia", ms: "Malaysia", zh: "马来西亚" },
  headline: {
    en: "Dunham-Bush Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Dunham-Bush",
    zh: "Dunham-Bush 空调保养与安装",
  },
  summary: {
    en: "Locally made commercial equipment, heavily built and heavily used. The faults are mechanical and water-borne rather than electronic, which makes them predictable.",
    ms: "Peralatan komersial buatan tempatan, dibina berat dan digunakan berat. Kerosakannya mekanikal dan berpunca daripada air dan bukan elektronik, jadi ia mudah dijangka.",
    zh: "本地制造的商用设备，造得厚、用得狠。故障是机械和水的，不是电子的——所以可预测。",
  },
  overview: {
    en: [
      "Dunham-Bush has been made in Malaysia for decades, and the split and cassette units carrying the name sit in a lot of older offices, factories and shoplot upper floors. The build is heavier than a domestic split, which is why many are still running after fifteen or twenty years.",
      "The service pattern reflects that age and duty. These units are worked hard — ten hours a day, five or six days a week — and the failures we see are the ones hard work produces: contactors, capacitors, fan motor bearings, rusted pans, pumps that have run dry.",
      "Electronics are the exception rather than the rule on the older models, which makes them a good proposition for a landlord who wants predictable costs. Where a board does fail on a newer unit, the local support network means it is usually obtainable, though not always quickly.",
    ],
    ms: [
      "Dunham-Bush telah dibuat di Malaysia selama beberapa dekad, dan unit split serta cassette yang membawa nama itu berada di banyak pejabat lama, kilang dan tingkat atas rumah kedai. Binaannya lebih berat daripada split domestik, sebab itu banyak yang masih berjalan selepas lima belas atau dua puluh tahun.",
      "Corak servisnya mencerminkan usia dan tugas itu. Unit ini bekerja keras — sepuluh jam sehari, lima atau enam hari seminggu — dan kegagalan yang kami lihat ialah yang dihasilkan kerja keras: kontaktor, kapasitor, bearing motor kipas, dulang berkarat, pam yang pernah berjalan kering.",
      "Elektronik ialah pengecualian dan bukan kebiasaan pada model lama, yang menjadikannya cadangan baik untuk tuan rumah yang mahukan kos boleh dijangka. Jika papan gagal pada unit lebih baharu, rangkaian sokongan tempatan bermakna ia biasanya boleh diperoleh, walaupun tidak selalu cepat.",
    ],
    zh: [
      "Dunham-Bush 在马来西亚生产了几十年，挂着这个名字的分体机和嵌入式，装在大量老办公室、工厂和店屋楼上。机身比家用分体机厚实，所以很多十五、二十年了还在转。",
      "维修的规律反映的就是这个年龄和负荷。这些机器干得狠——一天十小时、一周五六天——我们看到的故障，是苦干换来的：接触器、电容、风机轴承、锈掉的水盘、曾经干转过的水泵。",
      "旧款上电子是例外，不是常态，这对想要「花费可预测」的业主是件好事。较新的机器万一把板烧了，本地有支持网络，一般拿得到，只是不一定快。",
    ],
  },
  faults: {
    en: [
      {
        title: "Contactor pitting on a machine that runs all day",
        body: "Ten hours a day of cycling pits the contactor contacts within a few years. The symptom is a unit that drops out under load or chatters audibly. We replace the contactor to the correct rating, check the terminal connections for heat, and measure the compressor current — a contactor that keeps failing is often a compressor drawing too much.",
      },
      {
        title: "Rusted pan and pump on cassette units",
        body: "A cassette pan in a factory ceiling rusts from the inside, and the pump's reservoir silts up until the float sticks. Water then appears on the ceiling or down a wall. We replace the pan where it is beyond sealing and clean and test the pump properly, including the float switch, rather than just clearing the pipe.",
      },
      {
        title: "Fan motor bearing and belt-driven blower wear",
        body: "On the larger ceiling-suspended units the blower is belt-driven, and a slack or glazed belt changes the airflow long before anything fails outright. We check belt tension and alignment, and the motor bearings, at every service — these are the parts that quietly cost a business its comfort.",
      },
    ],
    ms: [
      {
        title: "Kontaktor berlubang pada mesin yang berjalan sepanjang hari",
        body: "Sepuluh jam sehari berkitar melubangkan kontak kontaktor dalam beberapa tahun. Gejalanya ialah unit yang terputus di bawah beban atau bergetar dengan jelas. Kami ganti kontaktor mengikut kadaran betul, periksa sambungan terminal untuk haba, dan ukur arus kompresor — kontaktor yang terus gagal selalunya kompresor yang menarik terlalu banyak.",
      },
      {
        title: "Dulang berkarat dan pam pada unit cassette",
        body: "Dulang cassette di siling kilang berkarat dari dalam, dan takungan pam dipenuhi kelodak sehingga pelampung melekat. Air kemudian muncul di siling atau menuruni dinding. Kami ganti dulang di tempat ia sudah tidak boleh dikedap dan cuci serta uji pam dengan betul, termasuk suis pelampung, dan bukan sekadar membersihkan paip.",
      },
      {
        title: "Bearing motor kipas dan haus blower tali sawat",
        body: "Pada unit gantung siling yang lebih besar, blower dipacu tali sawat, dan tali sawat yang longgar atau berkilat mengubah aliran udara lama sebelum apa-apa gagal sepenuhnya. Kami periksa ketegangan dan penjajaran tali sawat, serta bearing motor, pada setiap servis — itulah bahagian yang senyap-senyap meragut keselesaan sesebuah perniagaan.",
      },
    ],
    zh: [
      {
        title: "整天运转的机器，接触器触点烧凹",
        body: "一天十小时的启停，几年就把接触器触点烧凹。症状是带载掉机，或者听得到的抖动。我们按正确额定值换接触器，查端子有没有过热，并量压缩机电流——一直坏的接触器，常常是因为压缩机吃电太多。",
      },
      {
        title: "嵌入式的锈水盘与水泵",
        body: "工厂天花板里的嵌入式水盘是从里面锈的，泵的水槽淤到浮子卡住。水就出现在天花板上，或者顺着墙流。锈到补不了的盘我们换掉，水泵认真清洗测试，包括浮子开关，不是只通一通管子。",
      },
      {
        title: "风机轴承与皮带传动风轮的磨损",
        body: "较大的吊顶机，风轮是皮带带的；皮带松了或磨光了，风量早就变了，机器却还没坏。每次保养我们都查皮带张力和对中，还有马达轴承——就是这两样，悄悄地拿走一间公司的舒适。",
      },
    ],
  },
  parts: {
    en: "Dunham-Bush is supported locally because it is made locally, and the mechanical parts — contactors, capacitors, motors, pans, pumps, belts — are standard trade items. Boards for newer units come through the brand's Malaysian support, sometimes with a wait. On very old units we sometimes fit a generic controller to keep a working machine working, and we document what we changed inside the unit so the next technician is not guessing.",
    ms: "Dunham-Bush disokong secara tempatan kerana ia dibuat secara tempatan, dan bahagian mekanikal — kontaktor, kapasitor, motor, dulang, pam, tali sawat — ialah barang perdagangan standard. Papan untuk unit lebih baharu datang melalui sokongan Malaysia jenama itu, kadang-kadang dengan tempoh tunggu. Pada unit yang sangat lama kami kadang-kadang memasang pengawal generik untuk mengekalkan mesin yang berfungsi, dan kami mendokumenkan apa yang kami ubah di dalam unit supaya juruteknik seterusnya tidak meneka.",
    zh: "Dunham-Bush 是本地造的，所以本地也有支持，机械件——接触器、电容、马达、水盘、水泵、皮带——都是行里的标准货。较新机型的板走这个牌子的马来西亚支持，有时要等。很老的机器，我们偶尔装通用控制器让一台还能用的机器继续用，并把改了什么写在机器里，免得下一个师傅靠猜。",
  },
  installation: {
    en: "Commercial installation is a load calculation before it is a bracket. We size against the room's actual heat gain, including machinery and people, and we design the drain so it can be rodded from an access point rather than opened up. On ceiling-suspended units we check the hanger spacing against the manual and leave enough room for the filter to come out — a filter that cannot be removed is a filter that will not be cleaned.",
    ms: "Pemasangan komersial ialah pengiraan beban sebelum ia menjadi pendakap. Kami saizkan mengikut perolehan haba sebenar bilik, termasuk mesin dan orang, dan kami reka saliran supaya ia boleh dirod dari titik akses dan bukan dibuka. Pada unit gantung siling kami periksa jarak penyangkut mengikut manual dan tinggalkan ruang cukup untuk penapis dikeluarkan — penapis yang tidak boleh dikeluarkan ialah penapis yang tidak akan dicuci.",
    zh: "商用安装，先算负荷，才谈支架。配机按房间真实得热来算，包括机器和人数；排水设计成能从检修点通条，而不是拆开来。吊顶机的吊杆间距照手册，滤网要留出能抽出来的空间——抽不出来的滤网，就是不会有人洗的滤网。",
  },
  faqs: {
    en: [
      {
        question: "Do you service Dunham-Bush units in factories and warehouses?",
        answer:
          "Yes, for split, cassette and ceiling-suspended units on single-phase supply. We do not work on chillers, VRF or VRV systems.",
      },
      {
        question: "My office cassette drips only on busy days. What causes that?",
        answer:
          "Peak load produces peak condensate, and a partially blocked pan outlet or a tired pump copes until it does not. We clean the drain and test the pump and float under load.",
      },
      {
        question: "Is an old Dunham-Bush worth repairing?",
        answer:
          "Usually yes. These are mechanically simple and the parts are cheap. We would only advise replacement when the compressor itself is failing or the coil has corroded through.",
      },
    ],
    ms: [
      {
        question: "Adakah anda menservis unit Dunham-Bush di kilang dan gudang?",
        answer:
          "Ya, untuk unit split, cassette dan gantung siling pada bekalan fasa tunggal. Kami tidak mengerjakan chiller, sistem VRF atau VRV.",
      },
      {
        question: "Cassette pejabat saya menitis hanya pada hari sibuk. Apakah puncanya?",
        answer:
          "Beban puncak menghasilkan kondensat puncak, dan lubang dulang yang separuh tersumbat atau pam yang letih mampu bertahan sehingga tidak lagi. Kami cuci saliran dan uji pam serta pelampung di bawah beban.",
      },
      {
        question: "Adakah Dunham-Bush lama wajar dibaiki?",
        answer:
          "Biasanya ya. Ini mesin yang ringkas dari segi mekanikal dan alat gantinya murah. Kami hanya akan menasihatkan penggantian apabila kompresornya sendiri hampir rosak atau gegelungnya terhakis tembus.",
      },
    ],
    zh: [
      {
        question: "工厂和仓库里的 Dunham-Bush 你们做吗？",
        answer:
          "做，单相供电的分体机、嵌入式和吊顶式。冷水机、VRF 或 VRV 系统我们不做。",
      },
      {
        question: "办公室嵌入式只在忙的日子滴水，是什么原因？",
        answer:
          "高峰负荷产生高峰冷凝水，半堵的水盘出水口或者衰弱的水泵，撑到撑不住为止。我们清排水，并在带负荷的情况下测水泵和浮子。",
      },
      {
        question: "旧的 Dunham-Bush 还值得修吗？",
        answer:
          "通常值得。这种机器机械简单、零件便宜。只有当压缩机本身快不行了，或者翅片已经蚀穿，我们才会建议换。",
      },
    ],
  },
  confirmed: true,
};
