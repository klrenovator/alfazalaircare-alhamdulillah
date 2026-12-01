import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-tripping-breaker",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Air-cond keeps tripping the breaker: the five causes, in the order you should check them",
    ms: "Aircond selalu trip pemutus: lima punca, mengikut urutan yang patut anda periksa",
    zh: "冷气一直跳闸：五个原因，按该查的顺序排",
  },
  excerpt: {
    en: "A breaker that trips is protecting you. Resetting it repeatedly is the worst thing you can do — here is what is actually behind it, and which causes are cheap.",
    ms: "Pemutus yang trip sedang melindungi anda. Menekannya berulang kali ialah perkara paling teruk — ini punca sebenarnya, dan yang mana murah.",
    zh: "断路器跳闸是在保护你。反复推回去，是最糟的做法 —— 真正的原因是什么，哪些便宜。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-tripping-breaker.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A hand on a household distribution board with one tripped circuit breaker in the off position",
      ms: "Tangan pada papan agihan rumah dengan satu pemutus litar dalam kedudukan mati",
      zh: "手放在家用电箱上，其中一个断路器处于跳闸位置",
    },
  },
  body: {
    en: [
      {
        heading: "First, stop resetting it",
        paragraphs: [
          "A miniature circuit breaker trips because current is exceeding its rating, or because there is an earth fault. It is doing its job. Resetting it without finding out why is like taping over a warning light.",
          "If it trips within seconds of switching on, the fault is live and present. If it trips after twenty minutes of running, the fault is thermal — something is drawing more current as it heats up. That difference alone tells a technician where to look.",
          "If the breaker will not stay up even with the air-cond isolator off, the problem is in the wiring between the board and the unit, not in the air-cond itself.",
        ],
      },
      {
        heading: "Cause one: a failing compressor",
        paragraphs: [
          "The compressor draws the most current of anything in the system, and a compressor that is seizing or has a shorted winding will pull far more than its rated current in the seconds after start-up.",
          "The tell is a unit that trips almost immediately when cooling starts, while fan-only mode runs fine. That pattern points at the compressor circuit, not at the electronics.",
          "This is the expensive one. A technician should measure starting and running current before condemning a compressor — a worn capacitor can mimic a failing compressor almost exactly, and it costs a fraction as much.",
        ],
      },
      {
        heading: "Cause two: the run capacitor",
        paragraphs: [
          "A weak capacitor means the compressor cannot start cleanly, so it draws locked-rotor current until the breaker gives up. The symptom is a hum, a click, and no cooling — sometimes after the unit has been fine for years.",
          "This is one of the cheapest repairs in air-conditioning, usually RM80 to RM150 including labour, and it should be the first thing checked on a unit that trips at start-up.",
          "Never accept a compressor replacement quote without a capacitor test on the invoice. It is the classic misdiagnosis, and it is not always deliberate — a tired technician guesses.",
        ],
      },
      {
        heading: "Cause three: water where water should not be",
        paragraphs: [
          "A blocked drain that overflows, a condensate pump that has failed, or a unit installed with the drain running the wrong way can put water onto electrical connections. Moisture plus mains voltage equals nuisance tripping, and worse.",
          "The clue is that it happens in the rainy season or after heavy use, and that there may be a damp patch or a water stain near the unit or on the wall below it.",
          "If you see water anywhere near the electrical side, stop using the unit until it is inspected. This is the one cause where waiting is genuinely risky.",
        ],
      },
      {
        heading: "Cause four: the circuit itself",
        paragraphs: [
          "An air-cond needs its own circuit with the right breaker — commonly 16 A to 20 A for a 1.0 to 1.5 HP split, higher for larger units. A unit sharing a circuit with a water heater, a kitchen appliance or half the house will trip when the loads coincide.",
          "Old wiring with degraded insulation, a loose terminal in the isolator, or a socket that has been overloaded for years will all cause trips that look like air-cond faults and are not.",
          "This is electrician territory. An air-cond technician can confirm the unit is drawing normal current, but the circuit is a separate trade and a separate bill.",
        ],
      },
      {
        heading: "Cause five: the unit is simply too big for the circuit",
        paragraphs: [
          "This happens after a replacement. A new 2.0 HP inverter goes onto the circuit that fed an old 1.0 HP unit, and the breaker — correctly sized for the old machine — trips the first hot afternoon.",
          "It also happens in shoplots and older terrace houses where the air-cond point was added later, tapped off an existing circuit because it was convenient.",
          "The fix is a new circuit or a correctly sized breaker and cable, not a bigger breaker on the same cable. Upsizing the breaker without upsizing the wire removes the protection and keeps the fire risk.",
        ],
      },
    ],
    ms: [
      {
        heading: "Pertama, berhenti menekannya",
        paragraphs: [
          "Pemutus litar miniatu trip kerana arus melebihi kadarnya, atau kerana ada kerosakan bumi. Ia sedang menjalankan tugas. Menekannya tanpa mengetahui sebabnya sama seperti menampal lampu amaran.",
          "Jika ia trip dalam beberapa detik selepas dihidupkan, kerosakan itu aktif dan hadir. Jika ia trip selepas dua puluh minit berjalan, kerosakan itu terma — sesuatu menarik arus lebih apabila panas. Perbezaan itu sahaja memberitahu juruteknik di mana perlu dilihat.",
          "Jika pemutus tidak kekal naik walaupun pengasing aircond dimatikan, masalahnya pada pendawaian antara papan dan unit, bukan pada aircond itu sendiri.",
        ],
      },
      {
        heading: "Punca satu: pemampat yang gagal",
        paragraphs: [
          "Pemampat menarik arus paling tinggi dalam sistem, dan pemampat yang tersekat atau mempunyai belitan pintas akan menarik jauh melebihi arus kadarnya dalam beberapa detik selepas mula.",
          "Petandanya ialah unit yang trip hampir serta-merta apabila penyejukan bermula, sedangkan mod kipas sahaja berjalan baik. Corak itu menunjuk ke litar pemampat, bukan elektronik.",
          "Ini yang mahal. Juruteknik patut mengukur arus mula dan arus berjalan sebelum menghukum pemampat — kapasitor yang haus boleh meniru pemampat gagal hampir tepat, dan harganya jauh lebih murah.",
        ],
      },
      {
        heading: "Punca dua: kapasitor larian",
        paragraphs: [
          "Kapasitor lemah bermakna pemampat tidak boleh mula dengan bersih, jadi ia menarik arus terkunci sehingga pemutus menyerah. Gejalanya ialah dengung, klik, dan tiada penyejukan — kadangkala selepas unit berfungsi baik bertahun-tahun.",
          "Ini antara pembaikan termurah dalam penghawa dingin, biasanya RM80 hingga RM150 termasuk buruh, dan ia patut diperiksa pertama pada unit yang trip semasa mula.",
          "Jangan terima sebut harga penggantian pemampat tanpa ujian kapasitor pada invois. Itu salah diagnosis klasik, dan ia tidak semestinya sengaja — juruteknik yang letih meneka.",
        ],
      },
      {
        heading: "Punca tiga: air di tempat yang tidak sepatutnya",
        paragraphs: [
          "Saliran tersumbat yang melimpah, pam kondensat yang gagal, atau unit yang dipasang dengan saliran menghala salah boleh meletakkan air pada sambungan elektrik. Kelembapan ditambah voltan sesalur sama dengan trip yang mengganggu, dan lebih buruk.",
          "Petunjuknya ialah ia berlaku pada musim hujan atau selepas penggunaan berat, dan mungkin ada kesan lembap atau kesan air berhampiran unit atau pada dinding di bawahnya.",
          "Jika anda melihat air di mana-mana berhampiran bahagian elektrik, berhenti menggunakan unit sehingga diperiksa. Inilah punca yang benar-benar berisiko untuk ditunggu.",
        ],
      },
      {
        heading: "Punca empat: litar itu sendiri",
        paragraphs: [
          "Aircond memerlukan litar sendiri dengan pemutus yang betul — lazimnya 16 A hingga 20 A untuk split 1.0 hingga 1.5 HP, lebih tinggi untuk unit lebih besar. Unit yang berkongsi litar dengan pemanas air, perkakas dapur atau separuh rumah akan trip apabila beban bertemu.",
          "Pendawaian lama dengan penebat merosot, terminal longgar pada pengasing, atau soket yang terlebih beban bertahun-tahun akan menyebabkan trip yang kelihatan seperti kerosakan aircond tetapi bukan.",
          "Ini wilayah juruelektrik. Juruteknik aircond boleh mengesahkan unit menarik arus normal, tetapi litar ialah bidang dan bil berasingan.",
        ],
      },
      {
        heading: "Punca lima: unit terlalu besar untuk litar itu",
        paragraphs: [
          "Ini berlaku selepas penggantian. Inverter 2.0 HP baharu dipasang pada litar yang dahulunya memberi kuasa kepada unit 1.0 HP, dan pemutus — bersaiz betul untuk mesin lama — trip pada petang panas pertama.",
          "Ia juga berlaku di kedai dan rumah teres lama di mana titik aircond ditambah kemudian, dicabang dari litar sedia ada kerana mudah.",
          "Penyelesaiannya ialah litar baharu atau pemutus dan kabel bersaiz betul, bukan pemutus lebih besar pada kabel yang sama. Membesarkan pemutus tanpa membesarkan wayar menghapuskan perlindungan dan mengekalkan risiko kebakaran.",
        ],
      },
    ],
    zh: [
      {
        heading: "第一件事：别再推回去",
        paragraphs: [
          "小型断路器跳闸，是因为电流超过额定值，或者有接地故障。它在做它该做的事。不明原因就推回去，等于把警示灯用胶布贴起来。",
          "一开就跳（几秒内），说明故障是「当下存在」的；跑了二十分钟才跳，是热性故障 —— 某个部件越热电流越大。光这一个差别，就能告诉技师该往哪里查。",
          "连冷气隔离开关都拉了、断路器还是推不上去，问题在电箱到机器之间的线路上，不在冷气本身。",
        ],
      },
      {
        heading: "原因一：压缩机将坏",
        paragraphs: [
          "压缩机的电流是整台机器里最大的。卡死或者绕组短路的压缩机，启动后几秒内会拉远超额定值的电流。",
          "特征是：一开制冷几乎立刻跳闸，但只开送风却正常。这个模式指向压缩机回路，不是电路板。",
          "这是贵的那一种。技师在判压缩机死刑之前，应该先量启动电流和运行电流 —— 老化的电容可以几乎一模一样地模仿「压缩机坏」，而它的价钱只是零头。",
        ],
      },
      {
        heading: "原因二：运行电容",
        paragraphs: [
          "电容弱，压缩机就起不来，会一直拉堵转电流，直到断路器放弃。症状是嗡一声、咔一下，然后不冷 —— 有时机器已经正常用了好几年。",
          "这是冷气里最便宜的维修之一，连工钱一般 RM80 到 RM150；对「一开就跳」的机器，这应该是第一个查的东西。",
          "没有电容测试记录就让你换压缩机的报价，不要接。这是最经典的误判，而且不一定是故意的 —— 累了就靠猜。",
        ],
      },
      {
        heading: "原因三：不该有水的地方有水",
        paragraphs: [
          "排水堵了溢出来、冷凝水泵坏了，或者排水管装反了方向，都能让水跑到电气接头上。水加市电，等于莫名其妙的跳闸，甚至更糟。",
          "线索是：雨季或长时间使用之后才发生，而且机器附近或下方墙面可能有潮湿的痕迹。",
          "只要在电气那一侧看到水，就停用，等检查。这个是「等一等真的有风险」的那一类。",
        ],
      },
      {
        heading: "原因四：回路本身",
        paragraphs: [
          "冷气要有自己的回路和匹配的断路器 —— 1.0 到 1.5 匹挂机一般是 16A 到 20A，更大的机器更高。跟热水器、厨房电器或半间屋子共用一条回路，负载一撞上就跳。",
          "老线绝缘退化、隔离开关里的端子松了、插座超载用了很多年 —— 都会造成看起来像冷气故障、其实不是的跳闸。",
          "这一块归电工。冷气技师能确认机器电流正常，但回路是另一个工种、另一张单。",
        ],
      },
      {
        heading: "原因五：机器对这个回路来说太大了",
        paragraphs: [
          "换机之后最常见。新的 2.0 匹变频接到原来 1.0 匹用的回路上，而那个断路器 —— 按老机器配的 —— 在第一个热天的下午就跳。",
          "店屋和老排屋也常这样：冷气插座是后来加的，图方便就从现有回路分出来。",
          "解法是拉新回路，或者换成对的断路器加对的线径 —— 不是在同一条线上换更大的断路器。线不换粗只换大断路器，等于把保护拿掉、把火灾风险留下。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "installation"],
    problems: ["tripping", "notCooling"],
  },
};

export default post;
