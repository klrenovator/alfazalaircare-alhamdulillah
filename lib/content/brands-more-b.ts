import type { BrandContent } from "@/lib/content/types";

/**
 * Brand pages, part three: the two Korean brands and Sharp. All three are
 * common in condominiums, and each has a fault pattern a technician learns
 * quickly.
 */

export const lg: BrandContent = {
  slug: "lg",
  name: "LG",
  tier: 2,
  origin: { en: "South Korea", ms: "Korea Selatan", zh: "韩国" },
  headline: {
    en: "LG Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond LG",
    zh: "LG 空调保养与安装",
  },
  summary: {
    en: "Very common in condominiums, quiet when new, and fussy about voltage. LG's own fault codes tell you a lot — if the technician reads them before opening anything.",
    ms: "Sangat lazim di kondo, senyap ketika baharu, dan cerewet tentang voltan. Kod kerosakan LG sendiri banyak memberitahu — jika juruteknik membacanya sebelum membuka apa-apa.",
    zh: "公寓里非常常见，新机安静，但对电压挑剔。LG 自己的故障码能说明很多问题——前提是师傅在动手拆之前先把它读出来。",
  },
  overview: {
    en: [
      "LG's dual-inverter splits are everywhere in Kuala Lumpur's newer condominiums, usually as the unit the developer installed or the one the owner upgraded to when the original gave out. The hardware is well made: the compressors are smooth, the indoor fans are quiet at low speed, and the casing survives sun better than most.",
      "The vulnerability is electrical. LG's inverter boards are densely packed and less tolerant of the voltage swings you get at the end of a long supply run or after a nearby strike. We see a recognisable pattern of board failure in blocks where several units go within the same month, which is a supply problem as much as a brand problem.",
      "When an LG does fail it is usually honest about it. The indoor display flashes a code, and the service manual maps that code to a component. We read the code first, then confirm with a meter — a code that says communication error can still be a loose terminal rather than a dead board.",
    ],
    ms: [
      "Split dual-inverter LG ada di mana-mana di kondo baharu Kuala Lumpur, biasanya unit yang dipasang pemaju atau yang dinaik taraf pemilik apabila unit asal rosak. Perkakasannya dibuat dengan baik: kompresornya lancar, kipas dalaman senyap pada kelajuan rendah, dan badannya menahan panas matahari lebih baik daripada kebanyakan.",
      "Kelemahannya ialah elektrik. Papan inverter LG padat dan kurang bertoleransi terhadap ayunan voltan yang berlaku di hujung bekalan panjang atau selepas panahan berdekatan. Kami melihat corak kegagalan papan yang boleh dikenali di blok tempat beberapa unit rosak dalam bulan yang sama — itu masalah bekalan sebanyak masalah jenama.",
      "Apabila LG rosak, ia biasanya jujur. Paparan dalaman berkelip kod, dan manual servis memetakan kod itu kepada komponen. Kami baca kod dahulu, kemudian sahkan dengan meter — kod yang menyebut ralat komunikasi masih boleh berpunca daripada terminal longgar, bukan papan mati.",
    ],
    zh: [
      "LG 的双变频分体机在吉隆坡较新的公寓里到处都是，通常是发展商装的，或者原机坏掉后业主升级换的。硬件做得好：压缩机平顺，低风速时室内风机很静，外壳抗晒能力也比大多数牌子强。",
      "弱点是电。LG 的变频板元件排得很密，对长线路末端那种电压波动、或附近打雷之后的突波，容忍度比较低。我们见过可以辨认的规律：同一个楼盘里，几台机器在同一个月内一起烧板——那既是品牌问题，也是供电问题。",
      "LG 坏的时候通常很坦白。室内显示屏会闪故障码，维修手册把码对应到具体部件。我们先读码，再用表确认——报通讯故障的码，有时只是端子松了，不是板死了。",
    ],
  },
  faults: {
    en: [
      {
        title: "Indoor-to-outdoor communication error",
        body: "The most frequent LG call we get. The indoor unit runs the fan but the compressor never starts, and the display flashes a communication code. Before quoting a board we check the three-core interconnecting cable at both ends, the terminal screws, and whether the cable has been extended with a joint inside the trunking. A corroded joint in a wet trunking explains a surprising number of these.",
      },
      {
        title: "Inverter board after a voltage event",
        body: "When several LG units in one building fail in the same week, the cause is usually on the supply side. The board's input stage takes the hit and the unit goes dead or trips the breaker. We replace the board and, where the building allows, recommend a voltage protector at the isolator — replacing a board twice is an expensive way to learn that lesson.",
      },
      {
        title: "Evaporator weep on older models",
        body: "On LG splits past about eight years we sometimes find a pinhole in the aluminium evaporator, usually at the bottom bend where condensate sits. It can be repaired with a proper braze and pressure test, but we will only do that if the coil is otherwise clean and the compressor is strong. Otherwise the honest answer is a new indoor unit.",
      },
    ],
    ms: [
      {
        title: "Ralat komunikasi dalaman ke luaran",
        body: "Panggilan LG yang paling kerap kami terima. Unit dalaman menghidupkan kipas tetapi kompresor tidak pernah bermula, dan paparan berkelip kod komunikasi. Sebelum sebut harga papan kami periksa kabel penyambung tiga teras di kedua-dua hujung, skru terminal, dan sama ada kabel telah disambung dengan sambungan di dalam trunking. Sambungan yang terhakis dalam trunking basah menjelaskan banyak kes seperti ini.",
      },
      {
        title: "Papan inverter selepas kejadian voltan",
        body: "Apabila beberapa unit LG dalam satu bangunan rosak pada minggu yang sama, puncanya biasanya di sebelah bekalan. Peringkat input papan menerima hentaman dan unit mati atau memutuskan pemutus litar. Kami ganti papan dan, jika bangunan membenarkan, syorkan pelindung voltan di isolator — mengganti papan dua kali ialah cara mahal untuk belajar pelajaran itu.",
      },
      {
        title: "Gegelung menitis pada model lama",
        body: "Pada split LG melebihi lapan tahun kami kadang-kadang menemui lubang halus pada gegelung aluminium, biasanya di selekoh bawah tempat kondensat berkumpul. Ia boleh dibaiki dengan braze yang betul dan ujian tekanan, tetapi kami hanya akan berbuat demikian jika gegelung selebihnya bersih dan kompresor kuat. Jika tidak, jawapan jujurnya ialah unit dalaman baharu.",
      },
    ],
    zh: [
      {
        title: "内外机通讯故障",
        body: "我们接到最多的 LG 报修。室内机风扇在转，压缩机却从不启动，显示屏闪通讯码。在报板价之前，我们两端都查一遍三芯连接线、端子螺丝，以及线槽里有没有中途接过。潮湿线槽里一个锈掉的接头，能解释掉意想不到的一大批案例。",
      },
      {
        title: "电压事件之后的变频板",
        body: "一栋楼里几台 LG 在同一周坏掉，原因通常在供电那一侧。板的输入级先挨打，机器要么死机，要么跳闸。我们换板，并在楼宇允许的情况下建议在隔离开关前加装电压保护器——同一块板换两次，是学这一课最贵的办法。",
      },
      {
        title: "旧机蒸发器渗漏",
        body: "用了八年以上的 LG 分体机，偶尔会在铝制蒸发器上找到针孔，位置多是冷凝水积聚的下部弯头。用正规钎焊加打压是可以修的，但前提是翅片其余部分干净、压缩机还够力。否则老实的答案是换室内机。",
      },
    ],
  },
  parts: {
    en: "LG has a proper Malaysian service network, so genuine boards, fan motors and sensors for current models are obtainable without the guesswork you get on a grey import. The parts are not cheap — an outdoor inverter board for a larger capacity unit is a serious line item — and we present the price with the diagnosis so you can decide with your eyes open. For discontinued models we look for a tested board from the same generation before suggesting a compatible part.",
    ms: "LG mempunyai rangkaian servis Malaysia yang tersusun, jadi papan tulen, motor kipas dan penderia untuk model semasa boleh diperoleh tanpa tekaan seperti pada import kelabu. Harganya tidak murah — papan inverter luaran untuk unit kapasiti lebih besar ialah perkara serius dalam bil — dan kami bentangkan harga bersama diagnosis supaya anda boleh memutuskan dengan mata terbuka. Untuk model yang dihentikan kami cari papan teruji daripada generasi yang sama sebelum mencadangkan alat ganti serasi.",
    zh: "LG 在马来西亚有正规的服务网络，现行型号的原厂板、风扇马达和感应器都拿得到，不用像水货那样靠猜。价格不便宜——大匹数机的室外变频板是一笔认真的开销——所以我们把价钱和诊断一起摆在你面前，让你睁着眼决定。停产型号会先找同代拆机测过的板，之后才考虑兼容件。",
  },
  installation: {
    en: "LG units punish a lazy vacuum more visibly than most: moisture in the circuit shows up within a season as frost on the indoor coil and a compressor that sounds strained. We pull vacuum with a gauge, hold it, and record the reading. The interconnecting cable gets a dedicated earth, not a shared one, and we never extend it with a twist-and-tape joint inside the trunking — that is exactly the fault we are called back to fix on other people's installations.",
    ms: "Unit LG menghukum vakum yang malas lebih ketara daripada kebanyakan: kelembapan dalam litar muncul dalam satu musim sebagai fros pada gegelung dalaman dan kompresor yang kedengaran tertekan. Kami membuat vakum dengan tolok, menahannya, dan merekod bacaan. Kabel penyambung mendapat pembumian khusus, bukan dikongsi, dan kami tidak pernah menyambungnya dengan sambungan pintal dan pita di dalam trunking — itulah kerosakan yang kami dipanggil untuk baiki pada pemasangan orang lain.",
    zh: "LG 对抽真空偷懒的惩罚，比大多数牌子都明显：回路里的水气，一个季度内就会变成室内翅片结霜和压缩机吃力的声音。我们带表抽真空、保压、记下读数。连接线单独接地，不跟别人共用；也绝不在线槽里用拧线加胶布续接——那正是别人装的机器上，我们要被叫回去修的那个故障。",
  },
  faqs: {
    en: [
      {
        question: "My LG displays a code and will not cool. Can you tell me what it means over the phone?",
        answer:
          "Send us a photo of the display and the model number on the nameplate. We will tell you what the code usually indicates, but we will not price a board from a code alone — half the time the cause is wiring or a sensor.",
      },
      {
        question: "Are LG air-conditioners expensive to repair in Malaysia?",
        answer:
          "Parts cost more than on the budget Chinese brands, because they are genuine LG parts with a supply chain behind them. The labour is the same. We always quote the part and the labour separately so the numbers are visible.",
      },
      {
        question: "Do you install LG units bought from a chain store?",
        answer:
          "Yes, installation only if you already have the unit. We size the job properly — bracket, drainage and cable route — rather than reusing whatever the previous installer left behind.",
      },
    ],
    ms: [
      {
        question: "LG saya memaparkan kod dan tidak sejuk. Bolehkah anda beritahu maksudnya melalui telefon?",
        answer:
          "Hantar gambar paparan dan nombor model pada plat nama. Kami akan beritahu apa yang kod itu biasanya tunjukkan, tetapi kami tidak akan menghargakan papan berdasarkan kod semata-mata — separuh masa puncanya ialah pendawaian atau penderia.",
      },
      {
        question: "Adakah aircond LG mahal untuk dibaiki di Malaysia?",
        answer:
          "Alat ganti lebih mahal daripada jenama China bajet, kerana ia alat ganti LG tulen dengan rantaian bekalan di belakangnya. Upahnya sama. Kami sentiasa sebut harga alat ganti dan upah secara berasingan supaya angkanya kelihatan.",
      },
      {
        question: "Adakah anda memasang unit LG yang dibeli dari kedai rantaian?",
        answer:
          "Ya, pasang sahaja jika anda sudah ada unitnya. Kami saizkan kerja dengan betul — pendakap, saliran dan laluan kabel — bukan menggunakan semula apa yang ditinggalkan pemasang sebelumnya.",
      },
    ],
    zh: [
      {
        question: "我的 LG 显示故障码又不冷，电话里能告诉我是什么意思吗？",
        answer:
          "把显示屏和铭牌型号拍给我们。码通常指向什么，我们会说；但不会只凭一个码就报板的价——有一半的情况，原因是接线或感应器。",
      },
      {
        question: "LG 空调在马来西亚修起来贵吗？",
        answer:
          "零件比平价中国品牌贵，因为那是原厂件，后面有一整条供应链。工钱是一样的。我们一向把零件和工钱分开报，数字看得见。",
      },
      {
        question: "连锁店买的 LG，你们装吗？",
        answer:
          "装，机器你已经有了的话只做安装。支架、排水、走线我们都按规矩重新做，不会沿用上一个师傅留下的东西。",
      },
    ],
  },
  confirmed: true,
};

export const samsung: BrandContent = {
  slug: "samsung",
  name: "Samsung",
  tier: 2,
  origin: { en: "South Korea", ms: "Korea Selatan", zh: "韩国" },
  headline: {
    en: "Samsung Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Samsung",
    zh: "三星空调保养与安装",
  },
  summary: {
    en: "Digital-inverter and WindFree models dominate here. Efficient and quiet, with electronics that expect a clean supply — and an evaporator that tells you loudly when the gas is low.",
    ms: "Model digital-inverter dan WindFree mendominasi di sini. Cekap dan senyap, dengan elektronik yang mengharapkan bekalan bersih — dan gegelung yang memberitahu dengan jelas apabila gas rendah.",
    zh: "这里以数字变频和 WindFree 机型为主。省电、安静，电子件要求干净的供电——而蒸发器会用很夸张的方式提醒你冷媒不够了。",
  },
  overview: {
    en: [
      "Samsung's air-conditioners in Malaysia are mostly the digital-inverter splits and the WindFree wall units, the latter recognisable by the perforated front panel. Both are efficient machines: on a 1.5 horsepower unit running eight hours a night, the difference against an older non-inverter is visible on the bill, not just in the brochure.",
      "The service picture is dominated by two things. First, the electronics: like LG, Samsung boards are dense and unhappy about spikes, and the error codes are specific enough that guessing is unnecessary. Second, the evaporator: these units are sensitive to a low charge, and they show it by frosting the indoor coil within minutes rather than by slowly losing cooling.",
      "WindFree units add one more thing to check. The micro-hole front panel and its foam diffuser collect dust in a way a normal louver does not, and a blocked diffuser makes the unit feel weak even when the system is healthy. It needs cleaning attention at every service, not once in five years.",
    ],
    ms: [
      "Penghawa dingin Samsung di Malaysia kebanyakannya split digital-inverter dan unit dinding WindFree, yang kedua boleh dikenali melalui panel hadapan berlubang. Kedua-duanya mesin cekap: pada unit 1.5 kuasa kuda yang berjalan lapan jam setiap malam, bezanya berbanding unit bukan inverter lama kelihatan pada bil, bukan sekadar pada risalah.",
      "Gambaran servis didominasi dua perkara. Pertama, elektronik: seperti LG, papan Samsung padat dan tidak suka lonjakan, dan kod kerosakannya cukup khusus sehingga meneka tidak perlu. Kedua, gegelung: unit ini sensitif kepada cas rendah, dan mereka menunjukkannya dengan membekukan gegelung dalaman dalam beberapa minit dan bukan dengan kehilangan penyejukan perlahan-lahan.",
      "Unit WindFree menambah satu lagi perkara untuk diperiksa. Panel hadapan berlubang halus dan penyebar busanya mengumpul debu dengan cara yang tidak berlaku pada louver biasa, dan penyebar tersumbat membuat unit terasa lemah walaupun sistemnya sihat. Ia perlu perhatian pembersihan pada setiap servis, bukan sekali dalam lima tahun.",
    ],
    zh: [
      "三星在马来西亚的空调，主要是数字变频分体机和 WindFree 壁挂机，后者一眼就能从打孔的前面板认出来。两种都省电：1.5 匹的机器每晚开八小时，跟旧款非变频的差别在电费单上看得到，不只是宣传单上。",
      "维修这块由两件事主导。第一是电子：跟 LG 一样，三星的板元件密、怕突波，而故障码足够具体，根本不需要猜。第二是蒸发器：这些机器对冷媒量偏低很敏感，表现是几分钟内室内翅片就结霜，而不是慢慢变得不冷。",
      "WindFree 还多一样要查。微孔前面板和那块泡棉扩散件积灰的方式，跟普通导风板不一样；扩散件一堵，系统明明健康，机器吹起来就是没力。每次保养都要清理，不是五年清一次。",
    ],
  },
  faults: {
    en: [
      {
        title: "Frost on the indoor coil within minutes",
        body: "That is the signature of a low refrigerant charge on a Samsung, and it is useful because it happens fast. We recover the remaining charge, pressure-test the circuit with nitrogen, and find the leak before topping up. Adding gas without finding the leak is a short-term favour that costs you twice.",
      },
      {
        title: "Board fault after a storm or a bad supply",
        body: "Samsung indoor boards carry the display, the receiver and the sensor inputs, and they are the usual casualty when the supply misbehaves. The error code narrows it down, and we confirm with measurements at the connector before ordering. Where the building has a history, we suggest surge protection at the isolator.",
      },
      {
        title: "WindFree diffuser blocked and the unit feels weak",
        body: "A WindFree that blows but does not seem to reach the room is often not short of gas at all — the perforated panel and diffuser foam are loaded with dust, and the air is going nowhere. We clean them by hand at every service. It is unglamorous work and it is the difference between an efficient unit and a disappointing one.",
      },
    ],
    ms: [
      {
        title: "Fros pada gegelung dalaman dalam beberapa minit",
        body: "Itulah tanda cas refrigeren rendah pada Samsung, dan ia berguna kerana berlaku cepat. Kami pulihkan baki cas, uji tekanan litar dengan nitrogen, dan cari kebocoran sebelum menambah. Menambah gas tanpa mencari kebocoran ialah pertolongan jangka pendek yang merugikan anda dua kali.",
      },
      {
        title: "Kerosakan papan selepas ribut atau bekalan buruk",
        body: "Papan dalaman Samsung membawa paparan, penerima dan input penderia, dan ia mangsa biasa apabila bekalan tidak menentu. Kod ralat menyempitkannya, dan kami sahkan dengan ukuran di penyambung sebelum memesan. Jika bangunan mempunyai sejarah, kami cadangkan perlindungan lonjakan di isolator.",
      },
      {
        title: "Penyebar WindFree tersumbat dan unit terasa lemah",
        body: "WindFree yang meniup tetapi tidak sampai ke bilik selalunya bukan kekurangan gas — panel berlubang dan busa penyebarnya penuh debu, dan udara tidak ke mana. Kami mencucinya dengan tangan pada setiap servis. Kerja itu tidak menarik, tetapi itulah perbezaan antara unit cekap dan unit yang mengecewakan.",
      },
    ],
    zh: [
      {
        title: "室内翅片几分钟内结霜",
        body: "这是三星冷媒量偏低的招牌症状，而且因为来得快反而有用。我们会回收剩下的冷媒，用氮气打压，先找到漏点再加注。不查漏就加气，是只帮你几天的忙，代价要付两次。",
      },
      {
        title: "雷雨或供电不稳之后的板故障",
        body: "三星室内板带着显示、接收和几路感应输入，供电一出问题，它通常是第一个阵亡的。故障码能把范围缩小，我们再到接插件上量过才订货。如果这栋楼有前科，我们会建议在隔离开关前加装防突波。",
      },
      {
        title: "WindFree 扩散件堵塞，机器吹起来没力",
        body: "吹风却送不到房间的 WindFree，很多时候根本不是缺气——打孔面板和泡棉扩散件糊满了灰，风没有路走。每次保养我们都手工清理。这活不好看，但一台省电的机器和一台让人失望的机器，差别就在这里。",
      },
    ],
  },
  parts: {
    en: "Samsung's Malaysian service network supplies genuine parts for current models, and the WindFree diffuser foam and panel are orderable items in their own right — useful, because those are the parts that wear. Boards are expensive enough that we always confirm the diagnosis with measurements before ordering one, and we do not fit a board from a different capacity. If a model is old enough that the board is discontinued, we say so early rather than after you have waited three weeks.",
    ms: "Rangkaian servis Samsung Malaysia membekalkan alat ganti tulen untuk model semasa, dan busa serta panel penyebar WindFree boleh dipesan sendiri — berguna, kerana itulah bahagian yang haus. Papan cukup mahal sehingga kami sentiasa mengesahkan diagnosis dengan ukuran sebelum memesan, dan kami tidak memasang papan daripada kapasiti berbeza. Jika model sudah cukup lama sehingga papannya dihentikan, kami beritahu awal, bukan selepas anda menunggu tiga minggu.",
    zh: "三星马来西亚服务网络供应现行型号的原厂件，WindFree 的泡棉扩散件和面板本身也订得到——这很有用，因为磨损的正是它们。板价贵，所以订之前一定先量过、确认诊断；也不会拿不同匹数的板硬装。机型老到板已停产，我们早点讲，不让你等三个星期之后才知道。",
  },
  installation: {
    en: "Samsung's efficiency figures assume the installation was done to the book, and the book is strict about pipe length and charge. We measure the actual run, compare it against the limit for that capacity, and adjust the charge rather than hoping. The indoor unit goes on a bracket that can carry it without flexing, the drain gets a fall of at least one in fifty, and the outdoor unit gets clearance at the back — a Samsung with its condenser half a hand-width from a wall will lose a measurable amount of its efficiency.",
    ms: "Angka kecekapan Samsung mengandaikan pemasangan dibuat mengikut buku, dan buku itu ketat tentang panjang paip dan cas. Kami ukur panjang sebenar, bandingkan dengan had untuk kapasiti itu, dan laraskan cas dan bukan berharap. Unit dalaman dipasang pada pendakap yang mampu menanggungnya tanpa melentur, saliran mendapat cerun sekurang-kurangnya satu dalam lima puluh, dan unit luaran mendapat ruang di belakang — Samsung yang kondensernya separuh tapak tangan dari dinding akan kehilangan kecekapan yang boleh diukur.",
    zh: "三星的能效数字，前提是安装照规矩做，而规矩在管长和冷媒量上很严。我们量实际长度，跟该匹数的上限对，然后调整充注量，而不是靠运气。室内机装在不会下沉变形的支架上，排水坡度至少五十分之一，室外机背面留出空间——冷凝器离墙只有半掌宽的机器，损失的能效是量得出来的。",
  },
  faqs: {
    en: [
      {
        question: "Why does my Samsung freeze up and then stop cooling?",
        answer:
          "Frost on the indoor coil almost always means a low charge or a restricted circuit. We pressure-test and find the leak rather than adding gas, because a top-up alone will get you through a month or two at most.",
      },
      {
        question: "Is WindFree harder to maintain?",
        answer:
          "It needs the diffuser and micro-hole panel cleaned by hand at each service, which takes a few extra minutes. Skip it and the unit under-performs while every reading says it is fine.",
      },
      {
        question: "Do you service Samsung cassette units in offices?",
        answer:
          "Yes, single cassette and small multi-split systems. VRF and VRV we do not touch, and we will tell you if that is what your building has.",
      },
    ],
    ms: [
      {
        question: "Mengapa Samsung saya membeku dan kemudian berhenti menyejukkan?",
        answer:
          "Fros pada gegelung dalaman hampir selalu bermakna cas rendah atau litar tersekat. Kami uji tekanan dan cari kebocoran dan bukan menambah gas, kerana tambahan semata-mata hanya bertahan sebulan dua.",
      },
      {
        question: "Adakah WindFree lebih sukar diselenggara?",
        answer:
          "Ia memerlukan penyebar dan panel berlubang halus dicuci dengan tangan pada setiap servis, yang mengambil beberapa minit tambahan. Langkau ia dan unit akan kurang berprestasi walaupun semua bacaan nampak normal.",
      },
      {
        question: "Adakah anda menservis unit cassette Samsung di pejabat?",
        answer:
          "Ya, cassette tunggal dan sistem multi-split kecil. VRF dan VRV tidak kami sentuh, dan kami akan beritahu jika itulah yang ada pada bangunan anda.",
      },
    ],
    zh: [
      {
        question: "为什么我的三星会结冰，然后就不冷了？",
        answer:
          "室内翅片结霜，几乎一定是冷媒不足或回路堵塞。我们打压找漏，而不是加气——只加气最多顶一两个月。",
      },
      {
        question: "WindFree 比较难保养吗？",
        answer:
          "每次保养都要手工清理扩散件和微孔面板，多花几分钟。省了这一步，机器表现会打折，可是所有读数看起来都正常。",
      },
      {
        question: "办公室的三星嵌入式你们做吗？",
        answer:
          "做，单台嵌入和小型多联机。VRF 和 VRV 我们不碰，如果楼里用的是那种，我们会直接说。",
      },
    ],
  },
  confirmed: true,
};

export const sharp: BrandContent = {
  slug: "sharp",
  name: "Sharp",
  tier: 2,
  origin: { en: "Japan", ms: "Jepun", zh: "日本" },
  headline: {
    en: "Sharp Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Sharp",
    zh: "夏普空调保养与安装",
  },
  summary: {
    en: "Built around the plasma-ion feature, which is nice to have and also the first thing to fail. Mechanically solid, with parts that need ordering rather than collecting.",
    ms: "Dibina sekitar ciri plasma-ion, yang bagus untuk ada dan juga perkara pertama yang rosak. Mekanikalnya kukuh, dengan alat ganti yang perlu ditempah dan bukan diambil terus.",
    zh: "整台机器围着等离子净离子功能打转，这功能好用，也往往是第一个坏的。机械部分扎实，零件要订，不是随手拿。",
  },
  overview: {
    en: [
      "Sharp air-conditioners sell here on the ion feature and on the brand's reputation for reliability, and in our experience the second claim is the more solid one. The mechanical parts — compressor, fan motor, valves — behave like Japanese equipment should, and we rarely see a Sharp compressor fail before its time.",
      "The ion generator is the part that ages. It sits in the air path, it collects dust, and after a few years it either stops producing ions quietly or starts making a clicking noise the owner notices at night. Neither is dangerous. Both are fixable, and the part is not cheap for what it is.",
      "The other Sharp-specific point is parts logistics. The brand's air-cond distribution in Malaysia is smaller than its appliance business, so a board or a fan motor for an older model may need to be ordered. We quote the wait with the price, and we do not start a repair that depends on a part we have not confirmed.",
    ],
    ms: [
      "Penghawa dingin Sharp dijual di sini atas ciri ion dan reputasi jenama itu untuk kebolehpercayaan, dan pada pengalaman kami dakwaan kedua lebih kukuh. Bahagian mekanikal — kompresor, motor kipas, injap — berkelakuan seperti peralatan Jepun sepatutnya, dan kami jarang melihat kompresor Sharp rosak sebelum masanya.",
      "Penjana ion ialah bahagian yang menua. Ia terletak dalam laluan udara, mengumpul debu, dan selepas beberapa tahun ia sama ada berhenti menghasilkan ion secara senyap atau mula mengeluarkan bunyi klik yang pemilik dengar pada waktu malam. Kedua-duanya tidak berbahaya. Kedua-duanya boleh dibaiki, dan harganya tidak murah untuk apa yang ia lakukan.",
      "Satu lagi perkara khusus Sharp ialah logistik alat ganti. Pengedaran aircond jenama ini di Malaysia lebih kecil daripada perniagaan perkakas rumahnya, jadi papan atau motor kipas untuk model lama mungkin perlu ditempah. Kami sebut tempoh tunggu bersama harga, dan kami tidak memulakan pembaikan yang bergantung pada alat ganti yang belum kami sahkan.",
    ],
    zh: [
      "夏普空调在这里靠净离子功能和品牌可靠的口碑卖，以我们的经验，第二个说法更站得住。机械件——压缩机、风扇马达、阀门——有日本设备该有的样子，我们很少见到夏普压缩机提前坏。",
      "会老的是离子发生器。它就在风道里，会积灰，几年之后要么悄悄地不再产生离子，要么开始发出夜里听得到的咔哒声。两种都不危险，两种都能修，而这个小东西的价钱并不便宜。",
      "夏普另一个特别之处是零件物流。这个牌子的空调代理在马来西亚比它的家电生意小，旧型号的板或风扇马达可能要订。等待时间我们跟价钱一起报；依赖还没确认到的零件，我们不会先开工。",
    ],
  },
  faults: {
    en: [
      {
        title: "Ion generator clicking or dead",
        body: "A Sharp that clicks in time with the airflow, or whose ion lamp no longer lights, has a generator on the way out. It is a replaceable module. We check the connector and the board's output first, because a dirty connector can mimic a dead module and costs nothing to clean.",
      },
      {
        title: "Indoor board with a failed fan output",
        body: "When the indoor fan stops on a Sharp and the motor tests good, the board's fan drive is usually the culprit. It is a straightforward diagnosis with a meter at the motor plug. The board needs ordering on most models, so we confirm before asking for a deposit.",
      },
      {
        title: "Drain pan cracks on older wall units",
        body: "The one-piece polystyrene pan on older Sharp wall units becomes brittle and cracks along the moulding seam, and water runs down the wall in a way that looks like a blocked drain. We replace the pan rather than sealing it — sealant does not survive the expansion cycles.",
      },
    ],
    ms: [
      {
        title: "Penjana ion berbunyi klik atau mati",
        body: "Sharp yang berbunyi klik mengikut aliran udara, atau lampu ionnya tidak lagi menyala, mempunyai penjana yang hampir rosak. Ia modul yang boleh diganti. Kami periksa penyambung dan output papan dahulu, kerana penyambung kotor boleh menyerupai modul mati dan kosnya sifar untuk dicuci.",
      },
      {
        title: "Papan dalaman dengan output kipas rosak",
        body: "Apabila kipas dalaman Sharp berhenti dan motornya diuji elok, pemacu kipas pada papan biasanya punca. Ia diagnosis terus dengan meter di palam motor. Papan perlu ditempah pada kebanyakan model, jadi kami sahkan sebelum meminta deposit.",
      },
      {
        title: "Dulang saliran retak pada unit dinding lama",
        body: "Dulang polistirena satu keping pada unit dinding Sharp lama menjadi rapuh dan retak di sepanjang jahitan acuan, dan air menuruni dinding seperti saliran tersumbat. Kami ganti dulang dan bukan mengedapnya — pengedap tidak bertahan melalui kitaran pengembangan.",
      },
    ],
    zh: [
      {
        title: "离子发生器咔哒响或失效",
        body: "跟着风量节奏咔哒响、或者离子灯不再亮的夏普，是发生器快走了。它是个可更换的模块。我们先查接插件和板的输出，因为接触点脏了会装成模块死了，而那清理起来不要钱。",
      },
      {
        title: "室内板的风扇输出失效",
        body: "夏普室内风机停了、马达测出来是好的，问题通常在板的风扇驱动。拿表在马达插头上量一下就能确诊。多数型号的板要订，所以收订金之前我们先确认。",
      },
      {
        title: "旧壁挂机水盘开裂",
        body: "旧款夏普壁挂机的整片聚苯乙烯水盘会变脆，沿着模具接缝裂开，水顺着墙流下来，看起来像排水堵了。我们是换盘，不打胶——密封胶熬不过热胀冷缩的循环。",
      },
    ],
  },
  parts: {
    en: "Sharp parts come through the brand's Malaysian air-cond channel, which is smaller and slower than the appliance side of the business. Consumables and common motors are usually a few days away. Boards and ion modules for older models can take longer, and we will give you the expected date before you commit. We do not substitute a board from a different Sharp model: the fan drive and sensor values differ between generations even when the casing looks identical.",
    ms: "Alat ganti Sharp datang melalui saluran aircond Malaysia jenama itu, yang lebih kecil dan lebih perlahan daripada bahagian perkakas rumahnya. Barang habis guna dan motor biasa biasanya beberapa hari. Papan dan modul ion untuk model lama mungkin lebih lama, dan kami beri tarikh jangkaan sebelum anda komited. Kami tidak menggantikan papan daripada model Sharp lain: pemacu kipas dan nilai penderia berbeza antara generasi walaupun badannya kelihatan sama.",
    zh: "夏普的零件走这个牌子的空调渠道，比家电那边小、也比那边慢。常用件和普通马达通常几天到。旧型号的板和离子模块要久些，确定之前我们会给你预计日期。我们不会拿别的夏普型号的板顶替：不同代之间，风扇驱动和感应值都不一样，哪怕外壳看起来一模一样。",
  },
  installation: {
    en: "Sharp units are straightforward to install, and the details that matter are the usual ones — a flare done to torque, a vacuum held long enough, a drain with a continuous fall. Two Sharp-specific notes: keep the indoor unit away from a kitchen or a bathroom door, because the ion module and the sensor both suffer in greasy or steamy air, and leave room under the unit for the pan to come out, because it will eventually need to.",
    ms: "Unit Sharp mudah dipasang, dan butiran yang penting ialah yang biasa — flare mengikut tork, vakum ditahan cukup lama, saliran menurun berterusan. Dua nota khusus Sharp: jauhkan unit dalaman daripada dapur atau pintu bilik mandi, kerana modul ion dan penderia kedua-duanya menderita dalam udara berminyak atau berwap, dan tinggalkan ruang di bawah unit untuk dulang dikeluarkan, kerana ia akan perlu suatu hari nanti.",
    zh: "夏普装起来不难，要紧的还是那些常规细节——扩口按扭力、抽真空抽够时间、排水一路向下。两点夏普专属的提醒：室内机别对着厨房或浴室门，离子模块和感应器都怕油烟气；机器下面留出拆水盘的空间，因为总有一天要拆。",
  },
  faqs: {
    en: [
      {
        question: "The ion lamp on my Sharp is off. Is the air-cond still working?",
        answer:
          "Yes. The unit cools and dehumidifies exactly as before; you have lost the ion feature only. It is worth fixing if you bought the brand for that, and it is safe to leave if you did not.",
      },
      {
        question: "Can a Sharp indoor board be repaired instead of replaced?",
        answer:
          "Occasionally, when the fault is a single relay or a burnt track. We will tell you if a repair is realistic. On most models a replacement board is the more reliable route, and we price both when there is a choice.",
      },
      {
        question: "Do you service Sharp units installed more than ten years ago?",
        answer:
          "Yes, with the caveat that some parts are no longer made. We will service and repair what can be repaired and tell you plainly when a unit has reached the end of its economic life.",
      },
    ],
    ms: [
      {
        question: "Lampu ion Sharp saya mati. Adakah aircond masih berfungsi?",
        answer:
          "Ya. Unit menyejukkan dan menyahlembap seperti biasa; anda hanya kehilangan ciri ion. Wajar dibaiki jika anda membeli jenama ini kerananya, dan selamat ditinggalkan jika tidak.",
      },
      {
        question: "Bolehkah papan dalaman Sharp dibaiki dan bukan diganti?",
        answer:
          "Kadang-kadang, apabila kerosakannya satu geganti atau trek terbakar. Kami akan beritahu jika pembaikan realistik. Pada kebanyakan model papan pengganti lebih boleh dipercayai, dan kami harga kedua-duanya apabila ada pilihan.",
      },
      {
        question: "Adakah anda menservis unit Sharp yang dipasang lebih sepuluh tahun lalu?",
        answer:
          "Ya, dengan peringatan bahawa sesetengah alat ganti tidak lagi dibuat. Kami akan servis dan baiki apa yang boleh dibaiki serta beritahu terus apabila unit sudah sampai ke penghujung hayat ekonominya.",
      },
    ],
    zh: [
      {
        question: "我的夏普离子灯不亮了，空调还算能用吗？",
        answer:
          "能用。制冷除湿跟以前一样，你只是失去了离子功能。当初就是为这个功能买的，就值得修；不是的话，放着也安全。",
      },
      {
        question: "夏普室内板能修，不一定换？",
        answer:
          "偶尔可以，比如只是一个继电器坏了或一条铜箔烧了。能不能修，我们会讲清楚。多数型号换板更可靠，有得选的时候我们两个价都报。",
      },
      {
        question: "装了十年以上的夏普你们还做吗？",
        answer:
          "做，前提是有心理准备：有些零件已经不生产了。能修能保养的我们照做，机器到了经济寿命的尽头，我们会直说。",
      },
    ],
  },
  confirmed: true,
};
