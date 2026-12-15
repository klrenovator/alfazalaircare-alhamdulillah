import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-hp-btu-sizing",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
  title: {
    en: "How to size an air-cond: HP, BTU and the mistakes that cost you every month",
    ms: "Cara menentukan saiz aircond: HP, BTU dan kesilapan yang merugikan anda setiap bulan",
    zh: "如何选择空调匹数：HP、BTU，以及每月都在浪费您钱的错误",
  },
  excerpt: {
    en: "Most undersized air-cond problems are a sizing decision made years ago. Here is the actual maths, the Malaysian rule of thumb, and when it is wrong.",
    ms: "Kebanyakan masalah aircond kurang sejuk bermula daripada keputusan saiz yang dibuat bertahun lalu. Ini matematik sebenarnya, petua Malaysia, dan bila ia salah.",
    zh: "多数「不够冷」的问题，源自多年前买错匹数。这是实际的算法、马来西亚的经验法则，以及它何时会出错。",
  },
  date: "2026-11-30",
  differentiator: {
    en:
      "This is the arithmetic page: what 9,000 BTU per HP actually means, how ceiling height and glass change the number, and when to round up. For a room-by-room table with the sizes already worked out, read the room-size guide instead.",
    ms:
      "Ini halaman kiraan: apa maksud 9,000 BTU per HP, cara ketinggian siling dan kaca mengubah angka, dan bila perlu dibundarkan ke atas. Untuk jadual bilik demi bilik, baca panduan saiz bilik.",
    zh:
      "这是算法页：每匹 9,000 BTU 到底是什么意思、层高与玻璃会怎么改数字、什么时候要往上取。要一间间房间对照的表，请看房间面积指南。",
  },
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-hp-btu-sizing.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A measuring tape stretched along a bedroom wall beside a notepad sketch of the room",
      ms: "Pita pengukur di sepanjang dinding bilik tidur di sebelah lakaran bilik pada buku nota",
      zh: "卷尺沿着卧室墙面拉开，床上放着画有房间尺寸的笔记本",
    },
  },
  body: {
    en: [
      {
        heading: "What HP actually means",
        paragraphs: [
          "Horsepower on a Malaysian air-cond box is a marketing number, not a standard unit of cooling. The engineering figure is BTU per hour, and the conversion is roughly 1 HP ≈ 9,000 BTU/h for the units sold here.",
          "So a 1.0 HP unit is about 9,000 BTU/h, 1.5 HP is about 12,000 BTU/h, 2.0 HP is about 18,000 BTU/h, and 2.5 HP is about 24,000 BTU/h. Those are approximations — always check the nameplate of the specific model.",
        ],
      },
      {
        heading: "The sizing calculation",
        paragraphs: [
          "The simple Malaysian rule is 60 BTU per square foot for a standard bedroom ceiling height (about 2.7 m). A 150 sq ft bedroom therefore needs about 9,000 BTU — a 1.0 HP unit.",
          "Then adjust for reality: add 10% for a west-facing wall that bakes in the afternoon, add 10–20% for a top-floor unit with a hot roof, add 10% per additional occupant beyond two, and add substantially for a kitchen or an open-plan living area that connects to other rooms.",
        ],
      },
      {
        heading: "When the rule breaks",
        paragraphs: [
          "The rule assumes a closed room with average glazing. A living room open to a corridor, a glass-walled condo unit, or a shop with a door that opens every 90 seconds is a different problem entirely. In those cases an engineer's heat-load calculation is the only honest answer.",
          "Oversizing is also a real fault: a unit that is too large cools the room before it has time to dehumidify, leaving the space cold and clammy, and it short-cycles the compressor.",
        ],
      },
      {
        heading: "What to do if you already have the wrong size",
        paragraphs: [
          "If the unit is undersized, the honest fixes are to run it longer at a moderate setpoint, add a second unit, or replace it. Running a 1.0 HP unit at 16 °C for twelve hours does not make it cool a 300 sq ft room — it just wears it out faster.",
          "If you are buying, get the ceiling height and room dimensions measured before you choose. It takes five minutes and saves years of disappointment.",
        ],
      },
      {
        heading: "Read the model number instead of guessing",
        paragraphs: [
          "Almost every split unit encodes its capacity in the model code, and it is usually the two digits after the series letters: a code containing 09 is 9,000 BTU/h, 12 is 12,000, 18 is 18,000, 24 is 24,000. That maps to 1.0, 1.5, 2.0 and 2.5 HP respectively.",
          "The outdoor unit's nameplate also states the cooling capacity in kW: 2.6 kW is about 9,000 BTU/h, 3.5 kW about 12,000, 5.3 kW about 18,000. Multiply kW by 3,412 if you want BTU.",
          "Knowing this matters when you inherit a unit, when a landlord claims the bedroom is 1.5 HP, or when a quote names a model you have not seen. Two minutes with a phone camera settles it.",
        ],
      },
      {
        heading: "The oversizing trap, which is more common than undersizing",
        paragraphs: [
          "In Malaysian bedrooms the usual error is not too little cooling — it is too much. A 1.5 HP unit in a 100 sq ft room reaches the setpoint in minutes, then cycles on and off. Each short cycle removes temperature but not much humidity, so the room feels cold and clammy at the same time.",
          "Oversized units also short-cycle the compressor, which is harder on it than running continuously, and they are louder because the fan is moving more air than the room needs.",
          "If your unit switches on and off every few minutes, check the size before you spend money on gas or a wash. The problem may be arithmetic, not refrigerant.",
        ],
      },
      {
        heading: "When the room changes after you bought the unit",
        paragraphs: [
          "A new partition, a glass sliding door where there was a wall, a converted car porch, an added skylight or simply two more people living in the room can all push a correctly sized unit into undersized territory.",
          "The honest options are to reduce the load — blinds, film on west-facing glass, sealing the door gap — or to add capacity. Adding a second smaller unit is often better than replacing with one bigger one, because two units also give you redundancy and zoning.",
          "If you are renovating, decide the air-cond layout before the ceiling and the wiring go in. The cheapest installation is the one that was planned on paper first.",
        ],
      },

      {
        heading: "The sizing table, for the rooms people actually have",
        paragraphs: [
          "The rule of thumb is easy to state and hard to apply at the shop counter with a salesman waiting. This table turns it into a starting point you can argue with. Read the room size off your floor plan, take the middle figure, then apply the adjustments in the next section before you decide.",
            "Every figure here assumes a closed room, a ceiling around 2.7 m, ordinary glazing and two occupants. It is a starting point, not a guarantee — and on a west-facing top-floor unit it is the floor, not the answer.",
        ],
        table: {
          head: ["Room", "Floor area", "Cooling needed", "Unit to buy"],
          rows: [
            ["Small bedroom or study", "90–120 sq ft", "6,000–7,500 BTU/h", "0.75–1.0 HP"],
            ["Standard bedroom", "130–170 sq ft", "9,000–10,500 BTU/h", "1.0 HP"],
            ["Master bedroom", "180–230 sq ft", "12,000–13,500 BTU/h", "1.5 HP"],
            ["Small living room", "250–320 sq ft", "12,000–15,000 BTU/h", "1.5 HP"],
            ["Living and dining combined", "350–450 sq ft", "18,000–21,000 BTU/h", "2.0 HP"],
            ["Shop-lot or small office room", "500–700 sq ft", "24,000–30,000 BTU/h", "2.5–3.0 HP"],
          ],
        },
      },
      {
        heading: "Measure these five things before you buy",
        paragraphs: [
          "Two of the five decide the size; the other three decide whether the number on the box is achievable in your room. Write them down — a photo of a tape measure against the wall is enough, and it is the difference between a correct purchase and a unit that never quite keeps up.",
        ],
        bullets: [
          "The floor area: length times width, in feet, for the room as it is, not as the plan says.",
          "The ceiling height if it is not standard — a 3.5 m condo living room carries roughly a third more air.",
          "Which walls face west or take direct afternoon sun, and how much of that wall is glass.",
          "Whether the room is on the top floor, under a metal roof, or above a kitchen.",
          "How many people normally occupy it, and whether a door to a corridor or another room stays open.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa sebenarnya maksud HP",
        paragraphs: [
          "Kuasa kuda pada kotak aircond Malaysia ialah angka pemasaran, bukan unit penyejukan standard. Angka kejuruteraan ialah BTU sejam, dan penukarannya kira-kira 1 HP ≈ 9,000 BTU/j untuk unit yang dijual di sini.",
          "Jadi unit 1.0 HP kira-kira 9,000 BTU/j, 1.5 HP kira-kira 12,000 BTU/j, 2.0 HP kira-kira 18,000 BTU/j, dan 2.5 HP kira-kira 24,000 BTU/j. Itu anggaran — sentiasa semak plat nama model tertentu.",
        ],
      },
      {
        heading: "Pengiraan saiz",
        paragraphs: [
          "Petua mudah Malaysia ialah 60 BTU setiap kaki persegi untuk ketinggian siling bilik tidur standard (kira-kira 2.7 m). Bilik tidur 150 kaki persegi oleh itu memerlukan kira-kira 9,000 BTU — unit 1.0 HP.",
          "Kemudian laraskan dengan realiti: tambah 10% untuk dinding menghadap barat yang panas pada petang, tambah 10–20% untuk unit tingkat atas dengan bumbung panas, tambah 10% bagi setiap penghuni tambahan melebihi dua, dan tambah banyak untuk dapur atau ruang tamu terbuka yang bersambung dengan bilik lain.",
        ],
      },
      {
        heading: "Bila petua itu tidak tepat",
        paragraphs: [
          "Petua ini menganggap bilik tertutup dengan kaca biasa. Ruang tamu yang terbuka ke koridor, unit kondominium berdinding kaca, atau kedai yang pintunya dibuka setiap 90 saat ialah masalah yang berbeza sama sekali. Dalam kes itu, pengiraan beban haba jurutera ialah satu-satunya jawapan yang jujur.",
          "Saiz berlebihan juga satu kesilapan sebenar: unit yang terlalu besar menyejukkan bilik sebelum ia sempat menyahlembapkan, meninggalkan ruang sejuk dan lembap, serta menyebabkan kompressor berkitar pendek.",
        ],
      },
      {
        heading: "Apa nak buat jika saiz sudah salah",
        paragraphs: [
          "Jika unit terlalu kecil, penyelesaian jujur ialah jalankannya lebih lama pada setpoint sederhana, tambah unit kedua, atau gantikannya. Menjalankan unit 1.0 HP pada 16 °C selama dua belas jam tidak menjadikannya menyejukkan bilik 300 kaki persegi — ia hanya lebih cepat rosak.",
          "Jika anda membeli, ukur ketinggian siling dan dimensi bilik sebelum memilih. Ia mengambil lima minit dan menjimatkan bertahun-tahun kekecewaan.",
        ],
      },
      {
        heading: "Baca nombor model, jangan meneka",
        paragraphs: [
          "Hampir setiap unit split menyandikan kapasitinya dalam kod model, biasanya dua digit selepas huruf siri: kod yang mengandungi 09 ialah 9,000 BTU/j, 12 ialah 12,000, 18 ialah 18,000, 24 ialah 24,000. Itu memetakan kepada 1.0, 1.5, 2.0 dan 2.5 HP.",
          "Plat nama unit luaran juga menyatakan kapasiti penyejukan dalam kW: 2.6 kW kira-kira 9,000 BTU/j, 3.5 kW kira-kira 12,000, 5.3 kW kira-kira 18,000. Darab kW dengan 3,412 jika mahu BTU.",
          "Mengetahui ini penting apabila anda mewarisi unit, apabila tuan rumah mendakwa bilik tidur itu 1.5 HP, atau apabila sebut harga menyebut model yang belum pernah anda lihat. Dua minit dengan kamera telefon menyelesaikannya.",
        ],
      },
      {
        heading: "Perangkap saiz berlebihan, lebih biasa daripada kekurangan",
        paragraphs: [
          "Di bilik tidur Malaysia, kesilapan biasa bukan kurang sejuk — tetapi terlalu sejuk. Unit 1.5 HP dalam bilik 100 kaki persegi mencapai suhu sasaran dalam beberapa minit, kemudian hidup-mati. Setiap kitaran pendek membuang suhu tetapi tidak banyak kelembapan, jadi bilik terasa sejuk dan lembap pada masa sama.",
          "Unit bersaiz berlebihan juga menyebabkan pemampat berkitara pendek, yang lebih membebankan daripada berjalan berterusan, dan ia lebih bising kerana kipas menggerakkan lebih banyak udara daripada keperluan bilik.",
          "Jika unit anda hidup dan mati setiap beberapa minit, periksa saiznya sebelum membelanjakan wang untuk gas atau cucian. Masalahnya mungkin aritmetik, bukan refrigeran.",
        ],
      },
      {
        heading: "Apabila bilik berubah selepas anda membeli",
        paragraphs: [
          "Sekatan baharu, pintu gelangsar kaca di tempat dinding, serambi kereta yang diubah, skylight tambahan, atau sekadar dua orang lagi tinggal di bilik itu boleh menolak unit yang bersaiz betul ke wilayah kekurangan.",
          "Pilihan jujurnya ialah mengurangkan beban — langsir, filem pada kaca menghadap barat, menutup jurang pintu — atau menambah kapasiti. Menambah unit kedua yang lebih kecil selalunya lebih baik daripada mengganti dengan satu unit lebih besar, kerana dua unit juga memberi anda lebihan dan pengezonan.",
          "Jika anda mengubah suai, tentukan susun atur aircond sebelum siling dan pendawaian dipasang. Pemasangan paling murah ialah yang dirancang di atas kertas dahulu.",
        ],
      },

      {
        heading: "Jadual saiz, untuk bilik yang orang sebenarnya ada",
        paragraphs: [
          "Petua mudah disebut tetapi sukar digunakan di kaunter kedai sementara jurujual menunggu. Jadual ini menukarnya menjadi titik permulaan yang boleh anda pertikaikan. Baca saiz bilik daripada pelan lantai anda, ambil angka tengah, kemudian gunakan pelarasan di bahagian seterusnya sebelum memutuskan.",
          "Setiap angka di sini mengandaikan bilik tertutup, siling kira-kira 2.7 m, kaca biasa dan dua penghuni. Ia titik permulaan, bukan jaminan — dan pada unit tingkat atas yang menghadap barat, ia lantai, bukan jawapan.",
        ],
        table: {
          head: ["Bilik", "Luas lantai", "Penyejukan diperlukan", "Unit untuk dibeli"],
          rows: [
            ["Bilik kecil atau bilik belajar", "90–120 kaki persegi", "6,000–7,500 BTU/j", "0.75–1.0 HP"],
            ["Bilik tidur standard", "130–170 kaki persegi", "9,000–10,500 BTU/j", "1.0 HP"],
            ["Bilik tidur utama", "180–230 kaki persegi", "12,000–13,500 BTU/j", "1.5 HP"],
            ["Ruang tamu kecil", "250–320 kaki persegi", "12,000–15,000 BTU/j", "1.5 HP"],
            ["Ruang tamu dan makan bergabung", "350–450 kaki persegi", "18,000–21,000 BTU/j", "2.0 HP"],
            ["Kedai atau bilik pejabat kecil", "500–700 kaki persegi", "24,000–30,000 BTU/j", "2.5–3.0 HP"],
          ],
        },
      },
      {
        heading: "Ukur lima perkara ini sebelum membeli",
        paragraphs: [
          "Dua daripada lima menentukan saiz; tiga lagi menentukan sama ada angka pada kotak itu boleh dicapai dalam bilik anda. Catatkannya — gambar pita pengukur pada dinding sudah cukup, dan ia perbezaan antara pembelian yang betul dan unit yang tidak pernah cukup sejuk.",
        ],
        bullets: [
          "Luas lantai: panjang kali lebar, dalam kaki, untuk bilik sebagaimana adanya, bukan seperti dalam pelan.",
          "Tinggi siling jika ia bukan standard — ruang tamu kondominium 3.5 m membawa kira-kira satu pertiga lebih banyak udara.",
          "Dinding mana yang menghadap barat atau menerima matahari petang, dan berapa banyak bahagian itu kaca.",
          "Sama ada bilik di tingkat atas, di bawah bumbung logam, atau di atas dapur.",
          "Berapa ramai yang biasanya menggunakannya, dan sama ada pintu ke koridor atau bilik lain selalu terbuka.",
        ],
      },
    ],
    zh: [
      {
        heading: "HP 到底是什么",
        paragraphs: [
          "马来西亚空调包装上的「匹」是营销数字，不是标准制冷量单位。工程上的数字是每小时 BTU，本地机型的换算大约是 1 匹 ≈ 9,000 BTU/h。",
          "所以 1.0 匹约 9,000 BTU/h、1.5 匹约 12,000 BTU/h、2.0 匹约 18,000 BTU/h、2.5 匹约 24,000 BTU/h。这些是近似值 —— 请务必查看具体型号的铭牌。",
        ],
      },
      {
        heading: "匹数怎么算",
        paragraphs: [
          "马来西亚常用的简则是：标准卧室层高（约 2.7 米）每平方英尺 60 BTU。因此 150 平方英尺的卧室约需 9,000 BTU —— 一台 1.0 匹。",
          "然后按实际情况调整：朝西、下午晒得发烫的墙加 10%；顶层、屋顶烫的加 10–20%；两人以上每多一人加 10%；厨房或与其它房间相通的开放式客厅，要加得更多。",
        ],
      },
      {
        heading: "简则何时失效",
        paragraphs: [
          "这条简则假设房间封闭、玻璃面积普通。客厅连着走廊、玻璃墙公寓、每 90 秒就开一次门的店铺，是完全不同的问题。这类情况只有工程师的热负荷计算才是诚实的答案。",
          "匹数过大也是实际错误：机器在来得及除湿之前就把房间吹冷了，空间冷而黏腻，压缩机还会短循环。",
        ],
      },
      {
        heading: "已经买错匹数怎么办",
        paragraphs: [
          "若匹数不足，诚实的做法是以适中温度运行更长时间、加装第二台，或更换。把 1.0 匹机开在 16 °C 吹十二小时，并不会让 300 平方英尺的房间变冷 —— 只会让它更快报废。",
          "若您正要购买，请先量好层高与房间尺寸。只需五分钟，却能省下多年的失望。",
        ],
      },
      {
        heading: "看型号，不要猜",
        paragraphs: [
          "几乎每台挂机的型号里都编了能力，通常放在系列字母后面的两位数字：型号含 09 就是 9,000 BTU/h，12 是 12,000，18 是 18,000，24 是 24,000 —— 对应 1.0、1.5、2.0、2.5 匹。",
          "室外机的铭牌还会用 kW 标制冷量：2.6 kW 约 9,000 BTU/h，3.5 kW 约 12,000，5.3 kW 约 18,000。想换 BTU，乘 3,412。",
          "这在你接手二手房、房东说「这间卧室是 1.5 匹」、或者报价单写了一个你没见过的型号时特别有用。手机拍两张，两分钟就有答案。",
        ],
      },
      {
        heading: "买大了的陷阱，其实比买小了更常见",
        paragraphs: [
          "马来西亚的卧室里，常见的错不是不够冷，而是太够冷。1.5 匹装进 100 平方英尺的房间，几分钟就到温，然后不停开关机。每次短循环降的是温度、不是湿度，于是房间又冷又黏。",
          "买大了还会让压缩机频繁启停，比长时间稳定运转更伤机；风量也超过房间需要，所以更吵。",
          "机器每隔几分钟就开关一次，先查匹数，再去花钱加气或清洗。问题可能出在算术上，不是冷媒上。",
        ],
      },
      {
        heading: "买了之后房间变了怎么办",
        paragraphs: [
          "新加了隔间、把墙换成玻璃推拉门、车棚改成房间、加了天窗，或者只是多了两个人住 —— 都能把一台原本匹数刚好的机器推到「不够」的那一边。",
          "老实的选项只有两个：减负荷（窗帘、西晒玻璃贴膜、封门缝），或者加能力。加一台小一点的，往往比换一台更大的好 —— 两台还多了备用和分区。",
          "如果是装修，冷气布局要在吊顶和电线之前定下来。最便宜的安装，是先在纸上装过一遍的那种。",
        ],
      },

      {
        heading: "按实际房间算的匹数表",
        paragraphs: [
          "经验法则说起来容易，站在店柜台前、销售在旁边等着的时候却很难用。这张表把它变成一个可以争论的起点。先从平面图读出面积，取中间那个数字，再按下一节的调整项修正，最后才决定。",
          "这里每个数字都假设房间是关闭的、层高约 2.7 米、普通玻璃、两个人。它是起点，不是保证 —— 对于朝西的顶楼单位，它是下限，不是答案。",
        ],
        table: {
          head: ["房间", "面积", "所需制冷量", "该买的匹数"],
          rows: [
            ["小卧室或书房", "90–120 平方英尺", "6,000–7,500 BTU/h", "0.75–1.0 匹"],
            ["标准卧室", "130–170 平方英尺", "9,000–10,500 BTU/h", "1.0 匹"],
            ["主卧室", "180–230 平方英尺", "12,000–13,500 BTU/h", "1.5 匹"],
            ["小客厅", "250–320 平方英尺", "12,000–15,000 BTU/h", "1.5 匹"],
            ["客厅连饭厅", "350–450 平方英尺", "18,000–21,000 BTU/h", "2.0 匹"],
            ["店屋或小办公室", "500–700 平方英尺", "24,000–30,000 BTU/h", "2.5–3.0 匹"],
          ],
        },
      },
      {
        heading: "买之前先量这五样",
        paragraphs: [
          "五样里有两样决定匹数，另外三样决定盒子上那个数字在你的房间里做不做得到。把它们写下来 —— 拍一张卷尺靠着墙的照片就够了，这就是「买对」和「永远差一点」之间的差别。",
        ],
        bullets: [
          "面积：长乘宽，以英尺算，按房间现在的样子，不按平面图的样子。",
          "层高，如果不是标准高度 —— 3.5 米的公寓客厅，空气量多出约三分之一。",
          "哪面墙朝西或吃下午的西晒，其中有多少是玻璃。",
          "房间是否在顶楼、铁皮屋顶下，或厨房上方。",
          "平时几个人用，以及通往走廊或另一间房的门是不是常开。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling"],
  },
faqs: {
  en: [
    {
      question: "My room is 200 sq ft with afternoon sun. Is 1.5 HP enough?",
      answer: "On paper, 200 sq ft is 12,000 BTU/h, which is a 1.5 HP unit exactly. With a west-facing wall and single glazing, add 10 to 20 per cent, and the honest answer becomes a 1.5 HP unit that works hard rather than a comfortable one. If the room is also on the top floor, go to 2.0 HP or accept that it will lag until sunset.",
    },
    {
      question: "Is a 0.75 HP unit worth buying for a small room?",
      answer: "For a 90 to 110 sq ft study or box room, yes — and it will run more efficiently than a 1.0 HP unit short-cycling in the same space. The catch is choice: fewer models and fewer spare parts are held locally, so check parts availability before you buy, not after.",
    },
    {
      question: "Does ceiling height really matter, or is that exaggerated?",
      answer: "It matters because an air-cond cools a volume, not a floor area. Going from 2.7 m to 3.5 m adds about 30 per cent more air to cool and more warm air stratifying above the occupants. In a high-ceilinged condo living room, size up one step or expect the setpoint to be decoration.",
    },
        {
          question:
            "Is 9,000 BTU per HP accurate enough to size a room?",
          answer:
            "It is a shorthand for the common Malaysia range, not a law. Check the label on the unit you are buying: the same nominal HP is often 9,000, 9,500 or 10,000 BTU/hr depending on the brand, and the label is what the machine actually does.",
        },
        {
          question:
            "My room falls between two sizes — which way do I go?",
          answer:
            "Up, when the room has a west-facing wall, a lot of glass, a kitchen or more than two people in it most evenings. Down only when the room is shaded, small and used by one or two people.",
        },
        {
          question:
            "Does ceiling height change the calculation?",
          answer:
            "Yes. The 600 BTU/hr per square metre figure assumes a normal residential ceiling of about 2.6–2.8 metres. A double-height living room or a shoplot with a 4-metre ceiling has far more air to move, and the estimate has to be raised accordingly.",
        },
      ],
  ms: [
    {
      question: "Bilik saya 200 kaki persegi dengan matahari petang. Cukupkah 1.5 HP?",
      answer: "Di atas kertas, 200 kaki persegi ialah 12,000 BTU/j, iaitu tepat unit 1.5 HP. Dengan dinding menghadap barat dan kaca tunggal, tambah 10 hingga 20 peratus, dan jawapan jujurnya ialah unit 1.5 HP yang bekerja keras dan bukan yang selesa. Jika bilik itu juga di tingkat atas, naik ke 2.0 HP atau terima bahawa ia akan ketinggalan sehingga matahari terbenam.",
    },
    {
      question: "Adakah unit 0.75 HP berbaloi untuk bilik kecil?",
      answer: "Untuk bilik belajar atau bilik kecil 90 hingga 110 kaki persegi, ya — dan ia akan berjalan lebih cekap daripada unit 1.0 HP yang berulang-alik dalam ruang yang sama. Cuma pilihannya terhad: lebih sedikit model dan alat ganti tempatan, jadi semak ketersediaan alat ganti sebelum membeli, bukan selepas.",
    },
    {
      question: "Adakah tinggi siling benar-benar penting, atau ia dilebih-lebihkan?",
      answer: "Ia penting kerana aircond menyejukkan isipadu, bukan luas lantai. Naik dari 2.7 m ke 3.5 m menambah kira-kira 30 peratus lebih banyak udara untuk disejukkan dan lebih banyak udara panas terkumpul di atas penghuni. Di ruang tamu kondominium bersiling tinggi, naik satu tahap atau terima bahawa suhu yang ditetapkan itu hanya hiasan.",
    },
        {
          question:
            "Adakah 9,000 BTU per HP cukup tepat untuk saiz bilik?",
          answer:
            "Ia ringkasan bagi julat biasa di Malaysia, bukan undang-undang. Periksa label unit yang anda beli: HP nominal yang sama sering 9,000, 9,500 atau 10,000 BTU/j mengikut jenama, dan label itulah yang sebenarnya.",
        },
        {
          question:
            "Bilik saya terletak antara dua saiz — ke arah mana?",
          answer:
            "Ke atas, apabila bilik menghadap barat, banyak kaca, ada dapur, atau lebih dua orang hampir setiap malam. Ke bawah hanya apabila bilik terlindung, kecil dan digunakan satu dua orang.",
        },
        {
          question:
            "Adakah ketinggian siling mengubah kiraan?",
          answer:
            "Ya. Angka 600 BTU/j setiap meter persegi mengandaikan siling kediaman biasa sekitar 2.6–2.8 meter. Ruang tamu dua tingkat atau kedai dengan siling empat meter mempunyai lebih banyak udara untuk digerakkan.",
        },
      ],
  zh: [
    {
      question: "我的房间 200 平方英尺、有西晒，1.5 匹够吗？",
      answer: "纸面上 200 平方英尺是 12,000 BTU/h，正好是一台 1.5 匹。加上朝西的墙和单层玻璃，要再加 10% 到 20%，诚实的答案是「一台很吃力的 1.5 匹」，而不是「一台舒服的」。如果还在顶楼，就上到 2.0 匹，或者接受它要等太阳下山才追得上。",
    },
    {
      question: "小房间买 0.75 匹值得吗？",
      answer: "90 到 110 平方英尺的书房或小房间，值得 —— 而且比同空间里反复启停的 1.0 匹更省。代价是选择少：本地备货的型号和零件都少，所以买之前先确认零件，而不是买了才问。",
    },
    {
      question: "层高真的重要，还是被夸大了？",
      answer: "重要，因为冷气冷却的是体积，不是地面积。从 2.7 米升到 3.5 米，要多冷却约 30% 的空气，而且更多热气会积在人头顶。层高很高的公寓客厅，往上加一档，否则设定温度只是装饰。",
    },
        {
          question:
            "每匹 9,000 BTU 足够准确吗？",
          answer:
            "那是马来西亚常见区间的简写，不是定律。请看你所买机器上的标签：同一个名义匹数在不同品牌常是 9,000、9,500 或 10,000 BTU/hr，标签才是机器真正做到的。",
        },
        {
          question:
            "房间正好卡在两档之间，往哪边走？",
          answer:
            "往大走：西晒、玻璃多、有厨房，或几乎每晚超过两个人在里面。只有在房间遮阴、面积小、只用一两个人时才往小走。",
        },
        {
          question:
            "层高会改变算法吗？",
          answer:
            "会。每平方米 600 BTU/hr 假设的是约 2.6–2.8 米的住宅层高。挑高客厅或四米层高的店面，要移动的空气多得多，估算必须相应上调。",
        },
      ],
},
};

export default post;
