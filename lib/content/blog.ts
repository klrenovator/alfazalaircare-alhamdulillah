import type { BlogPost } from "@/lib/content/types";
import { posts as expansionPosts } from "./posts";

/**
 * Guides. Each post is fully translated; the slug is identical across locales
 * so a post keeps one stable identifier (see docs/phase-2 §4.4).
 *
 * Only posts with genuine, verifiable substance ship. No filler, no
 * keyword-stuffed thin content.
 */
const legacyPosts: BlogPost[] = [
  {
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
      services: ["installation"],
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
  },
  {
    slug: "chemical-wash-vs-overhaul",
    categoryKey: "maintenance",
    category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
    title: {
      en: "Chemical wash vs chemical overhaul: which one does your unit actually need?",
      ms: "Cuci kimia vs overhaul kimia: yang mana benar-benar diperlukan oleh unit anda?",
      zh: "化学清洗 vs 化学大修：您的空调到底需要哪一种？",
    },
    excerpt: {
      en: "They are not interchangeable, and the price difference is real. This is the honest way to decide.",
      ms: "Kedua-duanya tidak boleh saling menggantikan, dan perbezaan harga itu nyata. Ini cara jujur untuk membuat keputusan.",
      zh: "两者不能互相替代，价差也是实打实的。以下是诚实的判断方式。",
    },
    date: "2026-11-28",
    differentiator: {
      en:
        "This page compares a chemical wash with a full overhaul. For the step before it — a normal service against a wash — read the basic-service comparison.",
      ms:
        "Halaman ini membandingkan cuci kimia dengan overhaul penuh. Untuk langkah sebelumnya — servis biasa berbanding cucian — baca perbandingan servis biasa.",
      zh:
        "这页比较化学清洗与完整大修。它前一级 —— 常规保养对清洗 —— 请看常规保养对比那篇。",
    },
    readingMinutes: 4,
    image: {
      src: "/blog/chemical-wash-vs-overhaul.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "Two evaporator coils side by side, one lightly dusty and one clogged with matted grime",
        ms: "Dua gegelung penyejat bersebelahan, satu berdebu ringan dan satu tersumbat kotoran berketul",
        zh: "两片蒸发器盘管并排摆放，一片只有薄尘，另一片糊满结块的污垢",
      },
    },
    body: {
      en: [
        {
          heading: "The one-line difference",
          paragraphs: [
            "A chemical wash cleans the unit in place. A chemical overhaul removes it from the wall and cleans every component individually, including the back face of the coil.",
            "That is the whole distinction. Everything else — price, duration, when it is appropriate — follows from it.",
          ],
        },
        {
          heading: "When a wash is enough",
          paragraphs: [
            "If the unit has been serviced regularly and this is its first deep clean in 12–18 months, a wash is almost always sufficient. The coil face is accessible, the blower is reachable, and the contamination has not yet packed into the fins.",
            "A wash is also the right call for a unit that smells slightly musty but still cools well — the growth is on the accessible surfaces.",
          ],
        },
        {
          heading: "When you need the overhaul",
          paragraphs: [
            "Choose the overhaul when: the unit has not been deep-cleaned for more than two years; a wash did not remove the smell; the blower is visibly caked; or the unit is in a greasy environment such as a restaurant kitchen.",
            "The back face of the coil is the deciding factor. A wash cannot reach it, and on heavily fouled units that is where most of the biological growth sits.",
          ],
        },
        {
          heading: "The money question",
          paragraphs: [
            "An overhaul costs more because it takes longer and requires refrigerant recovery and recharge. On a healthy unit that is still worth it against replacement.",
            "On a unit over about ten years old with a corroded coil, neither is good value — put the money towards a new, correctly sized unit instead. We will tell you that on site rather than sell you the bigger job.",
          ],
        },
        {
          heading: "What actually happens, in order",
          paragraphs: [
            "A wash: a cleaning bag is fixed under the indoor unit, the drain is flushed, the coil face and blower are sprayed with a foaming cleaner, everything is rinsed into the bag, the casing and filters are wiped, and the unit stays on the wall the whole time. Expect 45 to 90 minutes per unit.",
            "An overhaul: the refrigerant is pumped down or recovered, the pipes are disconnected and capped, the indoor unit comes off its bracket and goes to the floor or a bench, the casing, blower wheel and coil are separated, the coil is cleaned in a bath or with a pressure washer, then it is reassembled, vacuumed and recharged. Expect two to four hours, and a room you cannot use while it happens.",
            "That difference — pipes disconnected, gas handled, unit dismantled — is why the two jobs have different prices and different risks, and why one of them is a two-man job.",
          ],
        },
        {
          heading: "What each one costs, and what should be included",
          paragraphs: [
            "On our own rate card a chemical wash is RM 160 for a wall-mounted 1.0–1.5 HP unit, a chemical overhaul is RM 640 and a normal service is RM 120. Travel inside the covered area is included; anything above the first floor without a lift, or a cassette in a high ceiling, legitimately costs more.",
            "For the wash, the price should include the coil, the blower, the drain pan and the drain line. If the quote is for the coil face only, it is a basic service with a fancier name.",
            "For the overhaul, ask what the price covers: dismantling, the chemical clean, the refit and the test. A quote that names one figure and then adds a gas charge on the day is not an overhaul price — ask for the written scope before you book.",
          ],
        },
        {
          heading: "How to tell what you actually received",
          paragraphs: [
            "A wash leaves the unit on the wall and never touches the flare connections. An overhaul requires the pipes to be opened, so ask what the pressure reading was before and after, and expect it on the invoice.",
            "Photos are the simplest check: a proper overhaul produces before-and-after photographs of a dismantled blower and a coil that was cleaned on both faces. Ask for them and keep them.",
            "If the technician never removed the indoor unit, you did not get an overhaul, whatever the receipt says. That is the one thing that cannot be faked.",
          ],
        },

        {
          heading: "Which one your symptom actually needs",
          paragraphs: [
            "The decision is rarely a matter of taste. Each symptom below points at one of the two services, and the third column is the mistake to watch for — because an overhaul sold on a unit that needed a wash is the most common overcharge in this trade.",
          ],
          table: {
            head: ["What you notice", "What it needs", "The trap"],
            rows: [
              ["Musty smell, weak airflow", "Chemical wash", "Being sold an overhaul for a smell"],
              ["Water dripping from the casing", "Chemical wash plus a drain flush", "Being told the whole coil must come out"],
              ["Coil front grey and matted", "Chemical wash", "A high-pressure blast that bends the fins"],
              ["Cooling weak after one wash", "Overhaul", "A second wash at full price with no improvement"],
              ["Water pours out when the fan starts", "Overhaul — the pan is blocked", "Washing again and calling it fixed"],
              ["Unit ices up, then cools fine", "Diagnose the leak first", "Either service sold before the leak is found"],
            ],
          },
        },
        {
          heading: "What an overhaul should never involve",
          paragraphs: [
            "Because the unit comes off the wall, an overhaul is where corner-cutting does the most damage — and where a customer is least able to see it. These four are not negotiable, whatever the price quoted.",
          ],
          bullets: [
            "No flushing of the coil with acid that is not neutralised afterwards; the residue eats the fins from the inside.",
            "No bending the coil back into shape by hand — a flattened fin block never passes air properly again.",
            "No reusing a drain hose that has gone hard or is full of slime; it is the cheapest part of the job and the first to fail.",
            "No reassembly without a vacuum and a leak check, and no handover without the unit running and the drain tested in front of you.",
          ],
        },
      ],
      ms: [
        {
          heading: "Perbezaan satu baris",
          paragraphs: [
            "Cuci kimia membersihkan unit di tempatnya. Overhaul kimia menanggalkannya dari dinding dan membersihkan setiap komponen secara berasingan, termasuk bahagian belakang gegelung.",
            "Itulah keseluruhan perbezaannya. Segala-galanya — harga, tempoh, bila ia wajar — mengikut dari situ.",
          ],
        },
        {
          heading: "Bila cucian sudah cukup",
          paragraphs: [
            "Jika unit diservis secara berkala dan ini cucian mendalam pertamanya dalam 12–18 bulan, cucian hampir selalu mencukupi. Permukaan gegelung boleh diakses, blower boleh dicapai, dan pencemaran belum terpadat ke dalam sirip.",
            "Cucian juga pilihan tepat untuk unit yang berbau sedikit hapak tetapi masih sejuk dengan baik — pertumbuhan itu pada permukaan yang boleh dicapai.",
          ],
        },
        {
          heading: "Bila anda perlukan overhaul",
          paragraphs: [
            "Pilih overhaul apabila: unit belum dicuci mendalam lebih dua tahun; cucian tidak menghilangkan bau; blower jelas terkumpul kotoran; atau unit berada dalam persekitaran berminyak seperti dapur restoran.",
            "Bahagian belakang gegelung ialah faktor penentu. Cucian tidak dapat mencapainya, dan pada unit yang sangat kotor di situlah kebanyakan pertumbuhan biologi berada.",
          ],
        },
        {
          heading: "Soal wang",
          paragraphs: [
            "Overhaul lebih mahal kerana mengambil masa lebih lama dan memerlukan pemulihan serta pengisian semula refrigeran. Pada unit sihat, ia masih berbaloi berbanding penggantian.",
            "Pada unit melebihi kira-kira sepuluh tahun dengan gegelung berkarat, kedua-duanya tidak berbaloi — gunakan wang itu untuk unit baharu yang bersaiz betul. Kami akan beritahu di lokasi daripada menjual kerja yang lebih besar.",
          ],
        },
        {
          heading: "Apa yang sebenarnya berlaku, mengikut urutan",
          paragraphs: [
            "Cuci: beg pembersih dipasang di bawah unit dalaman, saliran disiram, muka gegelung dan blower disembur pencuci berbuih, semuanya dibilas ke dalam beg, selongsong dan penapis dilap, dan unit kekal di dinding sepanjang masa. Jangkakan 45 hingga 90 minit seunit.",
            "Overhaul: refrigeran dipam turun atau dipulihkan, paip ditanggalkan dan ditutup, unit dalaman diturunkan dari pendakap ke lantai atau bangku, selongsong, roda blower dan gegelung diasingkan, gegelung dicuci dalam tab atau dengan pencuci tekanan, kemudian dipasang semula, divakum dan diisi semula. Jangkakan dua hingga empat jam, dan bilik yang tidak boleh digunakan sepanjang itu.",
            "Perbezaan itulah — paip ditanggalkan, gas dikendalikan, unit dibuka — sebabnya dua kerja ini berbeza harga dan risiko, dan sebabnya salah satunya kerja dua orang.",
          ],
        },
        {
          heading: "Kos setiap satu, dan apa yang patut termasuk",
          paragraphs: [
            "Pada kad kadar kami, cuci kimia ialah RM 160 untuk unit dinding 1.0–1.5 HP, overhaul kimia RM 640 dan servis biasa RM 120. Perjalanan dalam kawasan liputan termasuk; apa-apa melebihi tingkat pertama tanpa lif, atau kaset pada siling tinggi, wajar dikenakan tambahan.",
            "Untuk cucian, harga patut termasuk gegelung, blower, dulang saliran dan talian saliran. Jika sebut harga hanya untuk muka gegelung, itu servis asas dengan nama yang lebih mewah.",
            "Untuk overhaul, tanya apa yang diliputi harga: penanggalan, cucian kimia, pemasangan semula dan ujian. Sebut harga yang menyebut satu angka kemudian menambah caj gas pada hari itu bukan harga overhaul — minta skop bertulis sebelum menempah.",
          ],
        },
        {
          heading: "Cara mengetahui apa yang sebenarnya anda terima",
          paragraphs: [
            "Cucian meninggalkan unit di dinding dan tidak pernah menyentuh sambungan flare. Overhaul memerlukan paip dibuka, jadi tanya bacaan tekanan sebelum dan selepas, dan jangkakan ia pada invois.",
            "Gambar ialah pemeriksaan paling mudah: overhaul betul menghasilkan gambar sebelum dan selepas bagi blower yang dibuka dan gegelung yang dicuci pada kedua-dua muka. Minta dan simpan.",
            "Jika juruteknik tidak pernah menanggalkan unit dalaman, anda tidak mendapat overhaul, walau apa pun yang tertulis pada resit. Itulah satu perkara yang tidak boleh dipalsukan.",
          ],
        },

        {
          heading: "Simptom anda sebenarnya perlukan yang mana",
          paragraphs: [
            "Keputusan ini jarang soal citarasa. Setiap simptom di bawah menunjuk kepada salah satu daripada dua servis, dan lajur ketiga ialah kesilapan yang perlu diperhatikan — kerana overhaul yang dijual pada unit yang hanya perlukan cucian ialah caj berlebihan paling biasa dalam bidang ini.",
          ],
          table: {
            head: ["Apa yang anda perasan", "Apa yang diperlukan", "Perangkapnya"],
            rows: [
              ["Bau hapak, aliran udara lemah", "Cucian kimia", "Dijual overhaul untuk sekadar bau"],
              ["Air menitis dari selongsong", "Cucian kimia serta kumbahan saliran", "Diberitahu seluruh gegelung perlu ditanggalkan"],
              ["Muka gegelung kelabu dan padat", "Cucian kimia", "Semburan tekanan tinggi yang membengkokkan sirip"],
              ["Sejuk lemah selepas satu cucian", "Overhaul", "Cucian kedua pada harga penuh tanpa perubahan"],
              ["Air mencurah apabila kipas mula", "Overhaul — dulang tersumbat", "Dicuci lagi dan dikatakan selesai"],
              ["Unit berais, kemudian sejuk semula", "Diagnosis kebocoran dahulu", "Mana-mana servis dijual sebelum kebocoran ditemui"],
            ],
          },
        },
        {
          heading: "Apa yang overhaul tidak sepatutnya libatkan",
          paragraphs: [
            "Kerana unit diturunkan dari dinding, overhaul ialah tempat kerja semberono menyebabkan kerosakan paling besar — dan tempat pelanggan paling sukar melihatnya. Empat perkara ini tidak boleh dirunding, walau apa pun harga yang disebut.",
          ],
          bullets: [
            "Tiada pembilasan gegelung dengan asid yang tidak dineutralkan selepasnya; sisa itu memakan sirip dari dalam.",
            "Tiada membengkokkan gegelung kembali dengan tangan — blok sirip yang penyek tidak akan membenarkan udara melaluinya dengan betul.",
            "Tiada penggunaan semula hos saliran yang sudah keras atau penuh lendir; ia bahagian paling murah dan yang pertama gagal.",
            "Tiada pemasangan semula tanpa vakum dan pemeriksaan kebocoran, dan tiada penyerahan tanpa unit berjalan serta saliran diuji di hadapan anda.",
          ],
        },
      ],
      zh: [
        {
          heading: "一句话说清差别",
          paragraphs: [
            "化学清洗是原地清洗机器。化学大修是把机器从墙上拆下，逐一清洗每个部件，包括盘管背面。",
            "区别就这么多。其余的一切 —— 价格、时长、何时合适 —— 都由此而来。",
          ],
        },
        {
          heading: "什么时候清洗就够",
          paragraphs: [
            "若机器一直定期保养，而这是 12–18 个月来的第一次深度清洗，化学清洗几乎总是足够。盘管表面可及、风轮可及，脏污也还没压实进翅片里。",
            "对于略带霉味但制冷仍正常的机器，清洗也是正确选择 —— 滋生只在可触及的表面上。",
          ],
        },
        {
          heading: "什么时候需要大修",
          paragraphs: [
            "以下情况选大修：超过两年未深度清洗；清洗后异味仍在；风轮明显结垢；或机器处于餐厅厨房这类油污环境。",
            "盘管背面是关键。清洗碰不到它，而重度脏污的机器，大部分生物膜就在那里。",
          ],
        },
        {
          heading: "钱的问题",
          paragraphs: [
            "大修更贵，因为耗时更久，还需要回收并重新充注冷媒。对状况良好的机器，相对换机仍然值得。",
            "若机器已超过约十年且盘管锈蚀，两者都不划算 —— 把这笔钱投入到匹数正确的新机更好。我们会在现场直说，而不是把更大的工程卖给您。",
          ],
        },
        {
          heading: "两件事各自按什么顺序做",
          paragraphs: [
            "化学清洗：室内机下方挂接水袋，通排水，盘管正面和风轮喷泡沫清洁剂，全部冲进袋里，擦外壳和滤网 —— 机器始终挂在墙上。一台 45 到 90 分钟。",
            "化学大修：先把冷媒回收或收回机内，拆管、封口，室内机从挂板卸下放到地上或工作台，外壳、风轮、盘管分离，盘管用洗槽或高压水枪清洗，再装回、抽真空、重新充填。要两到四个小时，而且这期间房间没法用。",
            "差别就在这里 —— 拆管、动冷媒、整机分解 —— 所以两件事价钱不同、风险不同，其中一件事必须两个人做。",
          ],
        },
        {
          heading: "各自多少钱，价格里该包含什么",
          paragraphs: [
            "在我们的价目表上，壁挂 1.0–1.5 匹的化学清洗是 RM 160、化学大修 RM 640、常规保养 RM 120。覆盖范围内的车马费已包含；一楼以上没电梯，或者高吊顶里的卡式机，加价是合理的。",
            "清洗的价，应该包含盘管、风轮、接水盘和排水管。如果报价只写「盘管正面」，那就是基本保养换了个好听的名字。",
            "大修的价，要写清楚包含什么：拆机、化学清洗、装回与测试。报一个数、当天再加冷媒的，那不叫大修价 —— 预约前先问清楚。",
          ],
        },
        {
          heading: "怎样判断你到底得到了哪一项",
          paragraphs: [
            "清洗不会把机器从墙上拆下来，也从不碰喇叭口接头。大修必须开管，所以要问清洗前、清洗后的压力读数，并要求写在发票上。",
            "照片是最简单的核对：正规大修会有分解后的风轮和两面都洗过的盘管的「前后对比」照。要过来，留着。",
            "技师从头到尾没把室内机拆下来，你就没做大修 —— 不管收据上怎么写。这一项是造不了假的。",
          ],
        },

        {
          heading: "你的症状到底需要哪一种",
          paragraphs: [
            "这个决定很少是口味问题。下面每个症状都指向两种服务中的一种，而第三栏是值得留意的坑 —— 因为对一台只需要清洗的机器卖大修，是这一行最常见的多收钱方式。",
          ],
          table: {
            head: ["你注意到的", "它需要什么", "坑在哪里"],
            rows: [
              ["霉味、风量变弱", "化学清洗", "为了一个味道被卖了大修"],
              ["机壳滴水", "化学清洗 ＋ 疏通排水", "被告知整个盘管必须拆下来"],
              ["盘管正面灰白发板", "化学清洗", "高压乱冲，把翅片打歪"],
              ["洗过一次还是不冷", "大修", "原价再洗一次，毫无改善"],
              ["风扇一开就涌水", "大修 —— 接水盘堵了", "再洗一次，然后说修好了"],
              ["结冰后又恢复正常", "先查漏", "漏还没找到就先卖服务"],
            ],
          },
        },
        {
          heading: "大修绝对不该包括的事",
          paragraphs: [
            "因为机器要下墙，大修是最容易偷工、也最难被客人看见的地方。下面四条，无论报价多少都没有商量余地。",
          ],
          bullets: [
            "不可以用酸洗盘管却不做中和 —— 残酸会从里面把翅片吃掉。",
            "不可以用手把盘管掰回去 —— 压扁的翅片组再也过不好风。",
            "不可以沿用已经发硬或塞满黏液的排水管；它是整份工里最便宜的件，也是最先坏的。",
            "不可以不抽真空、不检漏就装回去，也不可以在没有当着你面开机、试排水的情况下交机。",
          ],
        },
      ],
    },
    related: {
      services: ["chemicalWash", "chemicalOverhaul"],
      problems: ["badSmell"],
    },
  faqs: {
    en: [
      {
        question: "How much longer does an overhaul take than a wash?",
        answer: "Two to three hours for one wall unit, against about an hour for a wash, because the indoor unit comes off the wall, the coil comes out of the casing and the parts are washed separately. If someone claims a full overhaul in forty minutes, ask what exactly was removed.",
      },
      {
        question: "Does an overhaul include new gas?",
        answer: "It includes recovering the charge and putting the same gas back, and a leak test before that. It does not include a free top-up of gas you lost to a leak — that is a separate line, and if the leak is not repaired first, the gas is wasted either way.",
      },
      {
        question: "Will an overhaul damage an old coil?",
        answer: "It can, if it is done carelessly. Old aluminium fins are brittle and a coil that has been eaten thin by years of unneutralised chemical can fail during handling. That is one of the reasons we inspect and pressure-test before quoting an overhaul rather than after.",
      },
      {
        question: "If the overhaul is better, why not do it every time?",
        answer:
          "Because it costs two to three times a wash and the coil has to come out of the unit. On a clean unit that is money and risk for nothing. An overhaul earns its place when a wash no longer holds.",
      },
      {
        question: "Can a unit be washed and overhauled on the same visit?",
        answer:
          "It can, but ask what the second one adds. If the coil is coming out anyway, the wash is inside the overhaul, and a line for both on one invoice should be explained, not assumed.",
      },
    ],
    ms: [
      {
        question: "Berapa lama overhaul berbanding cucian?",
        answer: "Dua hingga tiga jam untuk satu unit dinding, berbanding kira-kira sejam untuk cucian, kerana unit dalaman diturunkan dari dinding, gegelung dikeluarkan dari selongsong dan bahagian-bahagiannya dicuci berasingan. Jika seseorang mendakwa overhaul penuh dalam empat puluh minit, tanya apa sebenarnya yang ditanggalkan.",
      },
      {
        question: "Adakah overhaul termasuk gas baharu?",
        answer: "Ia termasuk mengeluarkan cas dan memasukkan gas yang sama semula, serta ujian kebocoran sebelum itu. Ia tidak termasuk tambahan gas percuma yang hilang akibat kebocoran — itu item berasingan, dan jika kebocoran tidak dibaiki dahulu, gas itu tetap terbuang.",
      },
      {
        question: "Adakah overhaul merosakkan gegelung lama?",
        answer: "Boleh, jika dilakukan dengan cuai. Sirip aluminium lama rapuh dan gegelung yang telah menipis akibat bahan kimia tidak dineutralkan selama bertahun-tahun boleh gagal semasa dikendalikan. Itulah salah satu sebab kami memeriksa dan menguji tekanan sebelum menyebut harga overhaul, bukan selepas.",
      },
      {
        question: "Jika overhaul lebih baik, kenapa tidak buat setiap kali?",
        answer:
          "Kerana kosnya dua hingga tiga kali cucian dan gegelung perlu dikeluarkan. Pada unit yang bersih itu wang dan risiko tanpa faedah. Overhaul berbaloi apabila cucian tidak lagi bertahan.",
      },
      {
        question: "Bolehkah unit dicuci dan di-overhaul dalam lawatan sama?",
        answer:
          "Boleh, tetapi tanya apa yang ditambah oleh yang kedua. Jika gegelung memang dikeluarkan, cucian berada di dalam overhaul, dan dua baris pada satu invois patut dijelaskan, bukan diandaikan.",
      },
    ],
    zh: [
      {
        question: "大修比清洗多花多久？",
        answer: "一台壁挂机两到三个小时，清洗大约一小时，因为室内机要下墙、盘管要取出机壳、部件分开洗。若有人声称四十分钟做完一次完整大修，请问他到底拆了什么。",
      },
      {
        question: "大修含新冷媒吗？",
        answer: "含的是把原来的冷媒回收、洗干净后再装回去，以及之前的一次检漏。不含因为漏掉而免费补的那部分 —— 那是单独一项；而且如果漏没先修，补进去的冷媒怎么都是浪费。",
      },
      {
        question: "大修会弄坏旧盘管吗？",
        answer: "手法粗就会。老旧铝翅片变脆，被多年未中和的药水吃薄的盘管，在搬动时确实可能坏掉。这也是我们先检查、先做压力测试、再报大修价的原因。",
      },
      {
        question: "既然大修更彻底，为什么不每次都做？",
        answer:
          "因为费用是清洗的两到三倍，而且要把翅片拆出来。干净的机器上，那是白花的钱和白担的风险。清洗撑不住的时候，大修才值。",
      },
      {
        question: "可以在同一次上门里既清洗又大修吗？",
        answer:
          "可以，但要问第二项到底加了什么。翅片既然要拆，清洗就已经含在大修里；一张单上收两笔，应该被解释，而不是被默认。",
      },
    ],
  },
  },
  {
    slug: "refrigerant-r32-r410a-r22",
    categoryKey: "technical",
    category: { en: "Technical", ms: "Teknikal", zh: "技术" },
    title: {
      en: "R32, R410A or R22: what your air-cond uses, and why it matters",
      ms: "R32, R410A atau R22: apa yang aircond anda guna, dan mengapa ia penting",
      zh: "R32、R410A 还是 R22：您的空调用哪种，为什么重要",
    },
    excerpt: {
      en: "Refrigerant type is printed on the outdoor unit and cannot be swapped casually. Here is what each one means for cost, safety and the future.",
      ms: "Jenis refrigeran tercetak pada unit luaran dan tidak boleh ditukar secara semberono. Ini maksud setiap satu untuk kos, keselamatan dan masa depan.",
      zh: "冷媒类型印在室外机上，不能随意更换。以下是每种冷媒在成本、安全与未来上的含义。",
    },
    date: "2026-11-25",
    readingMinutes: 5,
    image: {
      src: "/blog/refrigerant-r32-r410a-r22.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "Three refrigerant cylinders of different sizes beside an outdoor unit with manifold gauges",
        ms: "Tiga silinder refrigeran berlainan saiz di sebelah unit luaran dengan tolok manifold",
        zh: "三个不同尺寸的冷媒钢瓶，旁边是室外机和岐管压力表",
      },
    },
    body: {
      en: [
        {
          heading: "How to find out what you have",
          paragraphs: [
            "Look at the nameplate on the outdoor unit — the large box outside. It lists the refrigerant charge and type, usually in a box labelled 'Refrigerant'.",
            "If the label is faded, the indoor unit's manual or a model-number search will tell you. Never guess: mixing refrigerants damages the system and voids the warranty.",
          ],
        },
        {
          heading: "R22 — the old standard",
          paragraphs: [
            "R22 is an HCFC being phased out under the Montreal Protocol. Malaysia has restricted new equipment using it, but plenty of older units still run on it.",
            "It is still available for servicing existing systems, but supply is shrinking and the price is rising. If your unit uses R22 and needs a major repair, that is a strong argument for replacement.",
          ],
        },
        {
          heading: "R410A — the current workhorse",
          paragraphs: [
            "R410A is a blend with zero ozone-depletion potential and higher operating pressures than R22. It has been the default for inverter units for well over a decade.",
            "Because it is a blend, it must be charged as a liquid and cannot be topped up with a different refrigerant. Systems must be evacuated properly before charging.",
          ],
        },
        {
          heading: "R32 — the newer default",
          paragraphs: [
            "R32 has a lower global-warming potential than R410A and is mildly flammable (A2L class). That flammability is why the correct procedures, proper vacuum and no shortcuts matter more than ever.",
            "It is now the default in most new Malaysian split units. Its efficiency is slightly better, which shows up on your electricity bill over years.",
          ],
        },
        {
          heading: "What this means when you book",
          paragraphs: [
            "We always check the nameplate and charge with the correct refrigerant. We never substitute one for another, and we never mix.",
            "If a technician offers to 'top up with whatever is in the van', decline. It is the clearest sign that the work will not last.",
          ],
        },
        {
          heading: "What a top-up really means for a blend",
          paragraphs: [
            "R410A is a near-azeotropic blend, which means it must leave the cylinder as a liquid and it must not be mixed with anything else. Charging gas into a system that still holds part of a charge is acceptable when the refrigerant is the same; charging a different gas into it is how systems get destroyed.",
            "For any of the three refrigerants, a system that is low has lost gas through a leak. Topping it up restores cooling for a while and fixes nothing. The professional sequence is: find the leak, repair it, pressure test, vacuum, then charge by weight to the figure on the nameplate.",
            "If a technician cannot tell you the weight they are charging to, they are charging by feel. On a 1.0 HP split the full charge is usually around 600 to 900 grams, and that number is written on the outdoor unit.",
          ],
        },
        {
          heading: "Why R22 servicing keeps getting more expensive",
          paragraphs: [
            "R22 production is being phased out globally under the Montreal Protocol, and Malaysia no longer permits new equipment using it. Existing systems can still be serviced, but the gas comes from recovered and reclaimed stock, so supply shrinks every year while demand stays roughly flat.",
            "Practically, that means a top-up on an old R22 unit costs more than it did five years ago and will cost more again next year. On a 15-year-old machine, that rising cost is part of the case for replacement rather than repair.",
            "Do not let anyone put R410A or R32 into an R22 system, or the reverse. The oils are incompatible — mineral oil for R22, POE for the newer gases — and the operating pressures are different. A mixed system will run, briefly, then fail expensively.",
          ],
        },
        {
          heading: "Living safely with R32",
          paragraphs: [
            "R32 is classified A2L: mildly flammable, not explosive, but not to be treated casually. That is why manufacturers require a minimum room volume per charge, why the outdoor unit must not sit next to a gas water heater or an open flame, and why brazing must be done with the system purged.",
            "In a normal bedroom or living room in Malaysia, a correctly installed R32 split is safe. The risk appears when units are crammed into small enclosed spaces, when a leak goes unrepaired for months, or when someone attempts a DIY gas top-up with a can bought online.",
            "If you ever smell gas near an indoor unit — a faint sweet chemical smell, not dust — switch the unit off at the breaker, ventilate the room, and get it checked before running it again. A refrigerant leak is also a cooling fault, so the two checks are the same visit.",
          ],
        },

        {
          heading: "The three gases side by side",
          paragraphs: [
            "Most of what you need to know fits in one table. The column that surprises people is the second one: R410A is not a substance, it is a mixture of two, and that single fact decides how it must be charged.",
          ],
          table: {
            head: ["Gas", "What it is", "Global warming potential", "Where you meet it"],
            rows: [
              ["R22", "HCFC, single component", "About 1,810, and ozone-depleting", "Units installed before roughly 2015"],
              ["R410A", "50/50 blend of R32 and R125", "About 2,088", "Most units sold through the 2010s"],
              ["R32", "Single component, A2L", "About 675", "Almost every new household unit"],
            ],
          },
        },
      ],
      ms: [
        {
          heading: "Cara mengetahui apa yang anda ada",
          paragraphs: [
            "Lihat plat nama pada unit luaran — kotak besar di luar. Ia menyenaraikan cas dan jenis refrigeran, biasanya dalam kotak berlabel 'Refrigerant'.",
            "Jika label pudar, manual unit dalaman atau carian nombor model akan memberitahu anda. Jangan meneka: mencampur refrigeran merosakkan sistem dan membatalkan waranti.",
          ],
        },
        {
          heading: "R22 — standard lama",
          paragraphs: [
            "R22 ialah HCFC yang dihentikan secara berperingkat di bawah Protokol Montreal. Malaysia telah mengehadkan peralatan baharu yang menggunakannya, tetapi banyak unit lama masih beroperasi dengannya.",
            "Ia masih tersedia untuk menservis sistem sedia ada, tetapi bekalan mengecil dan harga meningkat. Jika unit anda menggunakan R22 dan memerlukan pembaikan besar, itu hujah kuat untuk penggantian.",
          ],
        },
        {
          heading: "R410A — tunggak semasa",
          paragraphs: [
            "R410A ialah campuran dengan potensi penyusutan ozon sifar dan tekanan operasi lebih tinggi daripada R22. Ia telah menjadi lalai untuk unit inverter lebih sedekad.",
            "Kerana ia campuran, ia mesti diisi sebagai cecair dan tidak boleh ditambah dengan refrigeran berbeza. Sistem mesti dikosongkan dengan betul sebelum pengisian.",
          ],
        },
        {
          heading: "R32 — lalai lebih baharu",
          paragraphs: [
            "R32 mempunyai potensi pemanasan global lebih rendah daripada R410A dan mudah terbakar secara sederhana (kelas A2L). Kemudahbakaran itulah sebabnya prosedur betul, vakum yang sempurna dan tiada jalan pintas lebih penting berbanding sebelum ini.",
            "Ia kini lalai dalam kebanyakan unit split baharu di Malaysia. Kecekapannya sedikit lebih baik, yang kelihatan pada bil elektrik anda selama bertahun-tahun.",
          ],
        },
        {
          heading: "Apa maksudnya apabila anda menempah",
          paragraphs: [
            "Kami sentiasa menyemak plat nama dan mengisi dengan refrigeran yang betul. Kami tidak pernah menggantikan satu dengan yang lain, dan tidak pernah mencampur.",
            "Jika juruteknik menawarkan untuk 'tambah dengan apa sahaja yang ada dalam van', tolak. Itu tanda paling jelas bahawa kerja itu tidak akan bertahan.",
          ],
        },
        {
          heading: "Apa maksud tambah gas untuk campuran",
          paragraphs: [
            "R410A ialah campuran hampir-azeotropik, bermakna ia mesti keluar dari silinder sebagai cecair dan tidak boleh dicampur dengan apa-apa lain. Menambah gas ke dalam sistem yang masih mengandungi sebahagian cas boleh diterima apabila refrigerannya sama; menambah gas berbeza ke dalamnya ialah cara sistem dimusnahkan.",
            "Bagi ketiga-tiga refrigeran, sistem yang rendah telah kehilangan gas melalui kebocoran. Menambahnya memulihkan penyejukan untuk seketika dan tidak membaiki apa-apa. Urutan profesional ialah: cari kebocoran, baiki, uji tekanan, vakum, kemudian isi mengikut berat pada plat nama.",
            "Jika juruteknik tidak dapat memberitahu berat yang diisi, mereka mengisi ikut rasa. Pada split 1.0 HP cas penuh biasanya sekitar 600 hingga 900 gram, dan angka itu tertulis pada unit luaran.",
          ],
        },
        {
          heading: "Mengapa servis R22 semakin mahal",
          paragraphs: [
            "Pengeluaran R22 sedang dihapuskan secara global di bawah Protokol Montreal, dan Malaysia tidak lagi membenarkan peralatan baharu menggunakannya. Sistem sedia ada masih boleh diservis, tetapi gasnya datang daripada stok pulih dan tebus guna, jadi bekalan menyusut setiap tahun sementara permintaan kekal hampir sama.",
            "Secara praktikal, tambah gas pada unit R22 lama berharga lebih daripada lima tahun lalu dan akan berharga lebih lagi tahun depan. Pada mesin berusia 15 tahun, kos yang meningkat itu sebahagian daripada hujah untuk mengganti dan bukan membaiki.",
            "Jangan biarkan sesiapa memasukkan R410A atau R32 ke dalam sistem R22, atau sebaliknya. Minyaknya tidak serasi — minyak mineral untuk R22, POE untuk gas lebih baharu — dan tekanan operasinya berbeza. Sistem bercampur akan berjalan sebentar, kemudian gagal dengan mahal.",
          ],
        },
        {
          heading: "Hidup selamat dengan R32",
          paragraphs: [
            "R32 dikelaskan A2L: mudah terbakar secara sederhana, bukan meletup, tetapi tidak boleh diambil mudah. Sebab itu pengeluar menetapkan isi padu bilik minimum bagi setiap cas, sebab itu unit luaran tidak boleh diletakkan bersebelahan pemanas air gas atau api terbuka, dan sebab itu pematerian mesti dilakukan dengan sistem dibersihkan.",
            "Dalam bilik tidur atau ruang tamu biasa di Malaysia, split R32 yang dipasang betul adalah selamat. Risiko muncul apabila unit dijejalkan ke ruang tertutup kecil, apabila kebocoran tidak dibaiki berbulan-bulan, atau apabila seseorang cuba tambah gas sendiri dengan tin yang dibeli dalam talian.",
            "Jika anda terhidu gas berhampiran unit dalaman — bau kimia manis samar, bukan habuk — matikan unit pada pemutus, sapu udara bilik, dan periksa sebelum menghidupkannya semula. Kebocoran refrigeran juga kerosakan penyejukan, jadi kedua-dua pemeriksaan itu lawatan yang sama.",
          ],
        },

        {
          heading: "Tiga gas bersebelahan",
          paragraphs: [
            "Sebahagian besar yang perlu anda tahu muat dalam satu jadual. Lajur yang mengejutkan orang ialah yang kedua: R410A bukan bahan tunggal, ia campuran dua bahan, dan fakta tunggal itu menentukan cara ia mesti diisi.",
          ],
          table: {
            head: ["Gas", "Apa ia", "Potensi pemanasan global", "Di mana anda jumpa"],
            rows: [
              ["R22", "HCFC, komponen tunggal", "Kira-kira 1,810, dan merosakkan ozon", "Unit dipasang sebelum sekitar 2015"],
              ["R410A", "Campuran 50/50 R32 dan R125", "Kira-kira 2,088", "Kebanyakan unit dijual sepanjang 2010-an"],
              ["R32", "Komponen tunggal, A2L", "Kira-kira 675", "Hampir setiap unit rumah baharu"],
            ],
          },
        },
      ],
      zh: [
        {
          heading: "怎么知道自己用的是哪种",
          paragraphs: [
            "看室外机的铭牌 —— 就是室外那台大机器。上面列有冷媒的充注量与种类，通常在标着「Refrigerant」的栏位里。",
            "若标签褪色，室内机的说明书或型号检索都能查到。绝不要猜：混用冷媒会损坏系统并让保修失效。",
          ],
        },
        {
          heading: "R22 —— 旧标准",
          paragraphs: [
            "R22 是受《蒙特利尔议定书》逐步淘汰的 HCFC。马来西亚已限制使用它的新设备，但仍有许多旧机在使用。",
            "它仍可用于维修现有系统，但供应逐渐减少、价格上升。若您的机器使用 R22 且需要大修，这已经是换机的有力理由。",
          ],
        },
        {
          heading: "R410A —— 当前主力",
          paragraphs: [
            "R410A 是混合物，臭氧消耗潜值为零，工作压力高于 R22。十多年来它一直是变频机的默认冷媒。",
            "因为它是混合物，必须以液态充注，且不能补加其它冷媒。充注前必须彻底抽真空。",
          ],
        },
        {
          heading: "R32 —— 更新的默认",
          paragraphs: [
            "R32 的全球暖化潜值低于 R410A，且属轻微可燃（A2L 类）。正因为它可燃，正确程序、彻底抽真空与绝不走捷径，比以往任何时候都更重要。",
            "它如今是马来西亚多数新分体机的默认冷媒。效率略高，长期会反映在电费上。",
          ],
        },
        {
          heading: "预约时这代表什么",
          paragraphs: [
            "我们一定会核对铭牌，并用正确的冷媒充注。绝不替代，也绝不混用。",
            "若技师说「车上有什么就加什么」，请拒绝。那是最清楚不过的信号：这份工作撑不久。",
          ],
        },
        {
          heading: "「补一点」对混合冷媒到底意味着什么",
          paragraphs: [
            "R410A 是近共沸混合制冷剂：必须从钢瓶里以液态出来，也不能跟别的冷媒混。系统里还剩一部分、用同一种冷媒补，是可以的；往里面灌另一种冷媒，就是毁机的开始。",
            "这三种冷媒都一样：缺冷媒，就是漏了。补一点，冷度回来一阵子，什么都没修好。规范顺序是：找漏、修漏、打压、抽真空、按铭牌重量充填。",
            "技师说不出准备充多少克，就是在凭手感加。1.0 匹挂机的完整充填量通常 600 到 900 克之间，这个数字就写在室外机上。",
          ],
        },
        {
          heading: "为什么 R22 的保养越来越贵",
          paragraphs: [
            "根据《蒙特利尔议定书》，R22 的生产在全球范围内正被淘汰，马来西亚也不再允许新设备使用。老机器仍可维修，但冷媒来自回收与再生库存，供给每年缩，需求几乎不变。",
            "实际结果是：老 R22 机器加一次气，比五年前贵，明年还会更贵。对十五年的老机来说，这个不断上涨的数字，本身就是「换机比修机划算」的一部分理由。",
            "别让任何人把 R410A 或 R32 灌进 R22 系统，反过来也不行。油不相容 —— R22 用矿物油，新冷媒用 POE —— 工作压力也不同。混过的系统会转一会儿，然后很贵地坏掉。",
          ],
        },
        {
          heading: "跟 R32 安全相处",
          paragraphs: [
            "R32 属于 A2L：微可燃，不是易爆，但也不能随便对待。所以厂家规定每份充填量对应的最小房间体积、室外机不能紧贴燃气热水器或明火，烧焊时必须先吹扫系统。",
            "在马来西亚普通的卧室或客厅，装得规范的 R32 挂机是安全的。风险出现在：机器硬塞进封闭小空间、漏了几个月不修、或者有人拿网购的罐头自己加气。",
            "如果室内机附近闻到气味 —— 淡淡的甜化学味，不是灰尘味 —— 先在断路器关掉，通风，检查过再重开。冷媒泄漏同时就是制冷故障，所以这两件事一次上门就能一起查。",
          ],
        },

        {
          heading: "三种冷媒并排看",
          paragraphs: [
            "要知道的事大部分都能放进一张表。最让人意外的是第二栏：R410A 不是一种物质，而是两种的混合物 —— 而正是这一点决定了它必须怎么充注。",
          ],
          table: {
            head: ["冷媒", "是什么", "全球暖化潜势", "在哪里遇到它"],
            rows: [
              ["R22", "HCFC，单一成分", "约 1,810，且破坏臭氧层", "约 2015 年前安装的机器"],
              ["R410A", "R32 与 R125 各半的混合物", "约 2,088", "2010 年代售出的多数机器"],
              ["R32", "单一成分，A2L", "约 675", "几乎所有新的家用机"],
            ],
          },
        },
      ],
    },
    related: {
      services: ["gasTopUp", "repair"],
      problems: ["notCooling"],
    },
  faqs: {
    en: [
      {
        question: "Is R32 dangerous because it is flammable?",
        answer: "It is classified A2L — mildly flammable, meaning it will burn but needs a concentrated cloud and an ignition source to do so. A household split holds a few hundred grams in a sealed circuit, and the standard installation practice is exactly what keeps it safe: no ignition source at the indoor unit, no brazing near a charged circuit, and a proper vacuum and leak test.",
      },
      {
        question: "Can a technician top up R410A as a gas, like R22?",
        answer: "No, and this is the mistake worth knowing about. R410A is a blend, and if it leaks the components escape at slightly different rates, so the remaining charge is no longer 50/50. It must be recovered completely and recharged as liquid by weight — a top-up on a blend is an approximation that quietly costs efficiency.",
      },
      {
        question: "My unit is R22 — will parts and gas still be available in five years?",
        answer: "Gas, increasingly expensive and increasingly restricted; parts, thinning every year. That is the honest outlook, and it is why we advise against spending heavily on an R22 machine that is already past ten years. A repair that costs half a new unit on R22 usually is not money well spent.",
      },
      {
        question: "Can a unit be topped up with whatever gas the technician brings?",
        answer:
          "No. Each refrigerant has its own pressure and oil, and mixing them ruins the compressor. Ask what is in your system (it is on the outdoor unit's nameplate) and check that the cylinder matches.",
      },
      {
        question: "Is R22 illegal to service in Malaysia now?",
        answer:
          "Servicing existing R22 equipment is not banned, but the refrigerant is being phased down and is increasingly expensive and hard to source. That arithmetic is what makes a repair on an old R22 unit a poor bet.",
      },
    ],
    ms: [
      {
        question: "Adakah R32 berbahaya kerana ia mudah terbakar?",
        answer: "Ia dikelaskan A2L — mudah terbakar secara sederhana, bermaksud ia boleh terbakar tetapi memerlukan awan pekat dan sumber pencucuhan. Unit split rumah memuatkan beberapa ratus gram dalam litar tertutup, dan amalan pemasangan standard itulah yang memastikannya selamat: tiada sumber pencucuhan di unit dalaman, tiada pateri berhampiran litar bercas, serta vakum dan ujian kebocoran yang betul.",
      },
      {
        question: "Bolehkah juruteknik menambah R410A sebagai gas, seperti R22?",
        answer: "Tidak, dan inilah kesilapan yang patut anda ketahui. R410A ialah campuran, dan jika ia bocor komponennya keluar pada kadar sedikit berbeza, jadi baki cas itu bukan lagi 50/50. Ia mesti dikeluarkan sepenuhnya dan diisi semula sebagai cecair mengikut berat — tambah sedikit pada campuran ialah penghampiran yang senyap-senyap merugikan kecekapan.",
      },
      {
        question: "Unit saya R22 — adakah gas dan alat ganti masih ada dalam lima tahun?",
        answer: "Gas, semakin mahal dan semakin terhad; alat ganti, semakin nipis setiap tahun. Itulah gambaran jujur, dan sebabnya kami menasihatkan supaya tidak berbelanja besar pada mesin R22 yang sudah melebihi sepuluh tahun. Pembaikan yang menelan separuh harga unit baharu pada R22 biasanya bukan wang yang berbaloi.",
      },
      {
        question: "Bolehkah unit ditambah dengan apa-apa gas yang dibawa juruteknik?",
        answer:
          "Tidak. Setiap refrigeran mempunyai tekanan dan minyak sendiri, dan mencampurkannya merosakkan kompresor. Tanya apa yang ada dalam sistem anda (tertulis pada plat unit luar) dan pastikan silinder sepadan.",
      },
      {
        question: "Adakah R22 haram untuk diservis di Malaysia sekarang?",
        answer:
          "Servis peralatan R22 sedia ada tidak diharamkan, tetapi refrigeran itu sedang dikurangkan dan semakin mahal serta sukar diperoleh. Kiraan itulah yang membuat pembaikan pada unit R22 lama kurang berbaloi.",
      },
    ],
    zh: [
      {
        question: "R32 可燃，是不是很危险？",
        answer: "它属于 A2L —— 轻度可燃，意思是能烧，但需要浓聚的气团加上火源。家用分体机在密闭回路里只装几百克，而标准安装做法正是让它安全的原因：室内机旁没有火源、带电回路附近不烧焊、抽真空与检漏做到位。",
      },
      {
        question: "技师可以像 R22 那样给 R410A 补气吗？",
        answer: "不行，而这正是值得知道的那个错误。R410A 是混合物，泄漏时各成分跑掉的比例略有不同，剩下的就不再是 50/50。必须全部回收、按重量以液态重新充注 —— 在混合物上「补一点」，是一种悄悄吃掉效率的将就。",
      },
      {
        question: "我的机器是 R22，五年后还有冷媒和零件吗？",
        answer: "冷媒会越来越贵、越来越受限；零件会一年比一年薄。这是诚实的判断，也是我们不建议在已经超过十年的 R22 机器上大把花钱的原因。花掉半台新机价钱的 R22 维修，通常不划算。",
      },
      {
        question: "技师带什么冷媒来都可以加吗？",
        answer:
          "不行。每种冷媒有自己的压力和冷冻油，混了会毁压缩机。问清楚你的系统里是哪种（室外机铭牌上写着），再看钢瓶对不对得上。",
      },
      {
        question: "现在马来西亚保养 R22 机器违法吗？",
        answer:
          "保养已有的 R22 设备不违法，但这种冷媒正在被削减，越来越贵也越来越难拿。正是这笔账，让老 R22 机器的维修变得不划算。",
      },
    ],
  },
  },
  {
    slug: "chemical-wash-vs-basic-service",
    categoryKey: "maintenance",
    category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
    title: {
      en: "Chemical wash or basic service? What each one actually cleans",
      ms: "Cuci kimia atau servis biasa? Apa yang sebenarnya dicuci setiap satu",
      zh: "化学清洗还是常规保养？两者到底各洗了什么",
    },
    excerpt: {
      en: "The RM 120 service and the RM 160 chemical wash are not the same job at two prices. Here is exactly where each one stops, so you can tell which one you are being quoted for.",
      ms: "Servis RM 120 dan cuci kimia RM 160 bukan kerja yang sama pada dua harga. Ini dengan tepat di mana setiap satu berhenti, supaya anda tahu yang mana satu disebut harga kepada anda.",
      zh: "RM 120 的保养和 RM 160 的化学清洗，不是同一件事的两个价钱。以下是两者各自停在哪儿，让您看得出对方报的是哪一项。",
    },
    date: "2026-12-01",
    differentiator: {
      en:
        "This page compares a normal service with a chemical wash. If your unit needs the next step up — the coil out and soaked — read the wash vs overhaul comparison instead.",
      ms:
        "Halaman ini membandingkan servis biasa dengan cuci kimia. Jika unit anda perlukan langkah seterusnya — gegelung dikeluarkan dan direndam — baca perbandingan cuci vs overhaul.",
      zh:
        "这页比较常规保养与化学清洗。如果要再往上一级 —— 把翅片拆出浸泡 —— 请看清洗与大修的对比那篇。",
    },
    readingMinutes: 7,
    image: {
      src: "/blog/chemical-wash-vs-basic-service.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A dirty air-cond filter in grey water next to a disassembled indoor unit with its coil exposed",
        ms: "Penapis aircond kotor dalam air kelabu di sebelah unit dalaman yang dibuka dengan gegelung terdedah",
        zh: "脏滤网泡在灰水里，旁边是拆开、盘管外露的室内机",
      },
    },
    body: {
      en: [
        {
          heading: "The price gap is about access, not effort",
          paragraphs: [
            "Most people assume a chemical wash is a more thorough version of a basic service — the same job done harder. It is not. The two jobs reach different parts of the machine because they start from different places.",
            "A basic service works on a unit that stays on the wall. A chemical wash dismantles the front of that unit — panel off, filters out, louvres removed — so the coil and the blower wheel are exposed and can be treated directly with chemical and rinsed at pressure.",
            "That single difference explains the price. It is not that the technician works harder for the wash; it is that he can physically reach things he cannot reach otherwise, and the setup to do it safely — sheeting, a drainage bag to catch the runoff, a shield so nothing enters the wall — takes time before any cleaning starts.",
          ],
        },
        {
          heading: "What a basic service actually covers",
          paragraphs: [
            "A basic service, done properly, is about an hour of work per wall unit and covers: filters removed and washed; blower housing brushed and vacuumed; the accessible face of the coil cleaned with a coil-safe product; drain pan and drain hose flushed under pressure; drain fall checked; supply and return air temperatures measured; gas pressure read against ambient; capacitor and running current checked; electrical terminals inspected for heat damage.",
            "Notice what is not on that list. The back of the coil. The inside of the blower wheel. Anything behind the casing. Those are the places where heavy biological growth lives in a fouled unit, and a basic service can spray toward them but cannot clean them.",
            "That is why a basic service restores performance on a unit that is dusty, and fails to restore it on a unit that is fouled. The dust was on the surfaces it can reach. The growth is not.",
          ]
        },
        {
          heading: "What a chemical wash adds",
          paragraphs: [
            "A chemical wash exposes the coil front and back and the blower wheel, applies a coil-safe chemical, lets it dwell, and rinses at controlled pressure with a shield and drainage bag in place. The runoff goes into a bag, not down your wall or onto your floor.",
            "It also cleans the parts that a service only wipes: the inside of the blower housing, the drain pan's interior surface, the trough under the coil where biofilm accumulates fastest because that is where condensate pools.",
            "The measurable difference is airflow. A fouled blower wheel can lose a third of its airflow while still sounding normal, because the dust coats every blade evenly and the wheel stays balanced. Only a wash — or an overhaul — gets that back. A service cannot, because the wheel is inside a housing.",
          ],
          table: {
            head: ["What it reaches", "Basic service", "Chemical wash"],
            rows: [
              ["Filters and visible surfaces", "Washed", "Washed"],
              ["Blower wheel", "Wiped where reachable", "Washed out of its housing"],
              ["Evaporator coil face", "Brushed, dry", "Chemically treated and rinsed"],
              ["Drain pan and drain line", "Flushed", "Flushed and treated"],
              ["Time on site, per unit", "45–60 minutes", "Two to three hours"],
            ],
          }
        },
        {
          heading: "Telling them apart when you are being quoted",
          paragraphs: [
            "Ask one question: does the price include dismantling the indoor unit's front panel and louvres? If yes, it is a wash. If the answer is that they will 'clean the coil through the grille' or 'spray it', you are buying a service at a wash price.",
            "The second question is what happens to the water. A wash produces litres of dirty runoff and requires a drainage bag or sheeting. If the quote does not mention it, either they are not doing a wash or they are planning to let it run down your wall.",
            "The third is duration. A genuine wash on a wall unit is roughly ninety minutes to two hours. A basic service is about an hour. A 'chemical wash' quoted at forty-five minutes is a service with a better name.",
          ],
        },
        {
          heading: "Which one you actually need",
          paragraphs: [
            "Use the filter test. Clean your filters, run the unit for half an hour, and see whether the airflow is acceptable and whether the smell is gone. If both are fine, you needed neither, and you should not let anyone sell you the bigger job.",
            "If airflow is fine but the unit smells, you need a wash. The growth is on the wet surfaces behind the filter — the coil and the blower — and a service will not remove it, though it will temporarily mask it with a cleaning product.",
            "If airflow is weak with clean filters, and the unit is more than three years old or has never had a deep clean, you may need an overhaul rather than a wash, because the blower wheel will be blocked behind the blades where no spray reaches. We will tell you which of the three you are looking at before we start, and the quotation will say which one it is for.",
          ],
        },
        {
          heading: "How often each one is due",
          paragraphs: [
            "For a bedroom unit running eight hours a night, a basic service every six months and a chemical wash roughly every twelve to eighteen months is a reasonable starting schedule. A unit in a kitchen, a ground-floor room facing a road, or a home with pets needs both more often — four months for the service, nine to twelve for the wash.",
            "A lightly used guest room needs far less than that, and paying for a wash on a unit that has run forty hours in a year is a waste of your money. We would rather tell you that than take the booking.",
            "The point of a schedule is to avoid the choice ever becoming urgent. Once a unit is fouled enough that you notice the smell or the weak airflow, you are no longer choosing between two maintenance options — you are choosing between a wash and a repair.",
          ],
        },
        {
          heading: "The three questions that stop you being oversold",
          paragraphs: [
            "Every upsell in this trade works the same way: describe work that genuinely needs doing, then attach it to a price for work that does not. A technician who opens with \"your coil is very dirty, you need a chemical wash\" before he has taken a panel off has not seen your coil. He has seen the front of it through a grille, which tells you almost nothing.",
            "The defence is to ask what he observed and where. \"Dirty\" is not an observation; \"the front face has biofilm and the blower has visible buildup on the blades\" is. If the second sentence is not available, neither is the price.",
            "The other two questions are price and warranty. A wash should carry its own warranty — if the smell returns within a stated period, they come back. If a company will not put a return period in writing for a deep clean, they are not confident their clean will hold, and you should price that doubt into the decision.",
          ],
        },
      ],
      ms: [
        {
          heading: "Jurang harga bukan tentang usaha, tetapi akses",
          paragraphs: [
            "Kebanyakan orang menganggap cucian kimia ialah versi lebih menyeluruh bagi servis biasa — kerja yang sama dilakukan lebih kuat. Ia bukan. Kedua-dua kerja itu sampai ke bahagian mesin yang berbeza kerana ia bermula dari tempat yang berbeza.",
            "Servis biasa bekerja pada unit yang kekal di dinding. Cucian kimia menanggalkan bahagian hadapan unit itu — panel dibuka, penapis dikeluarkan, louvre ditanggalkan — supaya gegelung dan roda blower terdedah dan boleh dirawat terus dengan bahan kimia serta dibilas pada tekanan.",
            "Perbezaan tunggal itulah yang menjelaskan harganya. Bukan kerana juruteknik bekerja lebih kuat untuk cucian itu; tetapi kerana dia secara fizikal boleh mencapai benda yang tidak dapat dicapai sebaliknya, dan persediaan untuk melakukannya dengan selamat — hamparan, beg saliran untuk menangkap air buangan, perisai supaya tiada yang masuk ke dinding — mengambil masa sebelum pembersihan bermula.",
          ],
        },
        {
          heading: "Apa yang sebenarnya diliputi servis biasa",
          paragraphs: [
            "Servis biasa, jika dilakukan dengan betul, ialah kira-kira sejam kerja setiap unit dinding dan meliputi: penapis ditanggalkan dan dibasuh; perumahan blower diberus dan divakum; muka gegelung yang boleh dicapai dicuci dengan produk selamat gegelung; dulang dan hos saliran dibilas di bawah tekanan; kecondongan saliran diperiksa; suhu udara masuk dan keluar diukur; tekanan gas dibaca berbanding persekitaran; kapasitor dan arus berjalan diperiksa; terminal elektrik diperiksa untuk kerosakan haba.",
            "Perhatikan apa yang tiada dalam senarai itu. Bahagian belakang gegelung. Bahagian dalam roda blower. Apa sahaja di belakang selongsong. Itulah tempat pertumbuhan biologi berat berada dalam unit yang kotor, dan servis biasa boleh menyembur ke arahnya tetapi tidak boleh mencucinya.",
            "Itulah sebabnya servis biasa memulihkan prestasi pada unit yang berdebu, dan gagal memulihkannya pada unit yang kotor. Habuk itu ada pada permukaan yang boleh dicapai. Pertumbuhan itu tidak.",
          ]
        },
        {
          heading: "Apa yang cucian kimia tambah",
          paragraphs: [
            "Cucian kimia mendedahkan gegelung depan dan belakang serta roda blower, menyapu bahan kimia selamat gegelung, membiarkannya bertindak, dan membilas pada tekanan terkawal dengan perisai dan beg saliran dipasang. Air buangan masuk ke beg, bukan ke dinding atau lantai anda.",
            "Ia juga mencuci bahagian yang hanya dilap oleh servis: bahagian dalam perumahan blower, permukaan dalam dulang saliran, dan alur di bawah gegelung tempat biofilm paling cepat terkumpul kerana di situlah kondensat bertakung.",
            "Perbezaan yang boleh diukur ialah aliran udara. Roda blower yang kotor boleh kehilangan satu pertiga aliran udaranya sambil bunyinya masih normal, kerana habuk menyaluti setiap bilah secara sekata dan roda kekal seimbang. Hanya cucian — atau overhaul — dapat memulihkannya. Servis tidak boleh, kerana roda itu di dalam selongsong.",
          ],
          table: {
            head: ["Apa yang disentuh", "Servis biasa", "Cuci kimia"],
            rows: [
              ["Penapis dan permukaan kelihatan", "Dicuci", "Dicuci"],
              ["Roda blower", "Dilap di tempat yang boleh dicapai", "Dicuci keluar dari rumahnya"],
              ["Muka gegelung penyejat", "Diberus, kering", "Dirawat kimia dan dibilas"],
              ["Dulang dan paip saliran", "Dibilas", "Dibilas dan dirawat"],
              ["Masa di tapak, seunit", "45–60 minit", "Dua hingga tiga jam"],
            ],
          }
        },
        {
          heading: "Membezakan keduanya ketika anda disebut harga",
          paragraphs: [
            "Tanya satu soalan: adakah harga itu termasuk menanggalkan panel hadapan dan louvre unit dalaman? Jika ya, ia cucian. Jika jawapannya mereka akan 'cuci gegelung melalui gril' atau 'sembur sahaja', anda sedang membeli servis pada harga cucian.",
            "Soalan kedua ialah apa yang berlaku kepada air. Cucian menghasilkan beberapa liter air kotor dan memerlukan beg saliran atau hamparan. Jika sebut harga tidak menyebutnya, sama ada mereka tidak melakukan cucian atau mereka merancang membiarkannya mengalir ke dinding anda.",
            "Ketiga ialah tempoh. Cucian tulen pada unit dinding kira-kira sembilan puluh minit hingga dua jam. Servis biasa kira-kira sejam. 'Cucian kimia' yang disebut harga empat puluh lima minit ialah servis dengan nama yang lebih bagus.",
          ],
        },
        {
          heading: "Yang mana sebenarnya anda perlukan",
          paragraphs: [
            "Gunakan ujian penapis. Cuci penapis anda, jalankan unit selama setengah jam, dan lihat sama ada aliran udara memuaskan dan sama ada bau hilang. Jika kedua-duanya baik, anda tidak perlukan mana-mana satu, dan anda tidak patut membiarkan sesiapa menjual kerja lebih besar kepada anda.",
            "Jika aliran udara baik tetapi unit berbau, anda perlukan cucian. Pertumbuhan itu berada pada permukaan basah di belakang penapis — gegelung dan blower — dan servis tidak akan membuangnya, walaupun ia akan menutupnya sementara dengan produk pencuci.",
            "Jika aliran udara lemah dengan penapis bersih, dan unit berusia lebih tiga tahun atau tidak pernah dicuci mendalam, anda mungkin perlukan overhaul dan bukan cucian, kerana roda blower akan tersumbat di belakang bilah tempat semburan tidak sampai. Kami akan beritahu yang mana satu antara ketiga-tiganya sebelum bermula, dan sebut harga akan menyatakan untuk yang mana.",
          ],
        },
        {
          heading: "Berapa kerap setiap satu perlu dibuat",
          paragraphs: [
            "Untuk unit bilik tidur yang beroperasi lapan jam semalam, servis biasa setiap enam bulan dan cucian kimia kira-kira setiap dua belas hingga lapan belas bulan ialah jadual permulaan yang wajar. Unit di dapur, bilik tingkat bawah menghadap jalan, atau rumah dengan haiwan peliharaan memerlukan kedua-duanya lebih kerap — empat bulan untuk servis, sembilan hingga dua belas untuk cucian.",
            "Bilik tetamu yang jarang digunakan memerlukan jauh lebih kurang, dan membayar cucian untuk unit yang beroperasi empat puluh jam setahun ialah pembaziran wang anda. Kami lebih rela memberitahu anda begitu daripada mengambil tempahan itu.",
            "Tujuan jadual ialah supaya pilihan itu tidak pernah menjadi mendesak. Sebaik sahaja unit cukup kotor sehingga anda perasan bau atau aliran udara lemah, anda bukan lagi memilih antara dua pilihan penyelenggaraan — anda memilih antara cucian dan pembaikan.",
          ],
        },
        {
          heading: "Tiga soalan yang menghalang anda dijual berlebihan",
          paragraphs: [
            "Setiap jualan tambahan dalam bidang ini berfungsi dengan cara yang sama: terangkan kerja yang memang perlu dibuat, kemudian lekatkan harga untuk kerja yang tidak perlu. Juruteknik yang memulakan dengan \"gegelung anda sangat kotor, anda perlukan cucian kimia\" sebelum dia membuka panel belum melihat gegelung anda. Dia melihat bahagian hadapannya melalui gril, yang memberitahu anda hampir tiada apa-apa.",
            "Pertahanannya ialah bertanya apa yang dia perhatikan dan di mana. \"Kotor\" bukan pemerhatian; \"muka depan ada biofilm dan blower ada timbunan kelihatan pada bilah\" ialah pemerhatian. Jika ayat kedua tiada, harga itu juga tiada asasnya.",
            "Dua soalan lain ialah harga dan jaminan. Cucian patut membawa jaminannya sendiri — jika bau kembali dalam tempoh yang dinyatakan, mereka datang semula. Jika sesebuah syarikat tidak mahu meletakkan tempoh pulangan secara bertulis untuk cucian mendalam, mereka tidak yakin cucian itu akan bertahan, dan anda patut mengambil kira keraguan itu dalam keputusan.",
          ],
        },
      ],
      zh: [
        {
          heading: "价格差来自「够不够得着」，不是「更费劲」",
          paragraphs: [
            "大多数人以为化学清洗就是加强版的常规保养 —— 同一件事做得更狠。并不是。两项工作触及的是机器上不同的部位，因为它们的起点不同。",
            "常规保养是在机器还挂在墙上的状态下做。化学清洗则拆开前面板 —— 开面板、取滤网、拆导风板 —— 让盘管和风轮露出来，可以直接用药剂处理并带压冲洗。",
            "这一个差别就解释了价格。不是技师为清洗更卖力，而是他物理上能够到平时够不着的地方；而为了安全地做到这一点所做的准备 —— 铺地布、装集水袋接住污水、加挡水罩避免水进墙 —— 在开始洗之前就要花时间。",
          ],
        },
        {
          heading: "常规保养实际包含什么",
          paragraphs: [
            "一次做对的常规保养，每台壁挂机大约一小时，包含：拆下并清洗滤网；刷洗并吸净风轮腔体；用对盘管安全的产品清洗可触及的盘管表面；带压冲洗接水盘与排水软管；检查排水坡度；测量送风与回风温度；对照环境温度读取冷媒压力；检查电容与运行电流；检查电气端子有无过热损伤。",
            "注意其中没有什么：盘管背面、风轮内部、外壳后面的一切。而这些正是脏机器上厚重生物膜所在的位置 —— 常规保养能朝那里喷，但洗不掉。",
            "这就是为什么常规保养能让积灰的机器恢复性能，却对糊死的机器无效。灰在它够得着的表面上；生物膜不在。",
          ]
        },
        {
          heading: "化学清洗多做了什么",
          paragraphs: [
            "化学清洗把盘管正反面和风轮露出来，涂上对盘管安全的药剂、静置，然后加挡水罩与集水袋在受控压力下冲洗。污水进袋子，不会顺着您的墙或流到地上。",
            "它还清洗了常规保养只能擦一擦的部分：风轮腔体内壁、接水盘内表面、以及盘管下方那道槽 —— 冷凝水在那里积存，所以生物膜长得最快。",
            "可测量的差别是风量。脏风轮可以掉三分之一的送风量，声音却仍然正常，因为灰是均匀糊在每片扇叶上的，风轮保持平衡。只有清洗 —— 或大修 —— 才能把它拿回来。常规保养做不到，因为风轮在腔体里。",
          ],
          table: {
            head: ["触及的部位", "常规保养", "化学清洗"],
            rows: [
              ["滤网与可见表面", "清洗", "清洗"],
              ["风轮", "能擦到的位置擦拭", "拆出外壳彻底清洗"],
              ["蒸发器翅片", "干刷", "化学处理并冲洗"],
              ["接水盘与排水管", "疏通冲洗", "疏通冲洗并处理"],
              ["每台现场时间", "45–60 分钟", "两到三小时"],
            ],
          }
        },
        {
          heading: "被报价时怎么分辨两者",
          paragraphs: [
            "问一个问题：这个价包不包含拆下室内机的前面板和导风板？包，就是清洗。如果对方的答案是「从格栅伸进去洗盘管」或「喷一下」，那您是在用清洗的价钱买保养。",
            "第二个问题是水去哪儿了。清洗会产生好几升脏水，需要集水袋或防水布。如果报价里没提，要么他们不做清洗，要么他们打算让水顺着您的墙流。",
            "第三个是时长。壁挂机一次真正的清洗大约九十分钟到两小时。常规保养约一小时。报价四十五分钟的「化学清洗」，就是改了个好名字的保养。",
          ],
        },
        {
          heading: "您到底需要哪一种",
          paragraphs: [
            "用滤网测试。洗净滤网，让机器跑半小时，看风量够不够、味道还在不在。两样都正常，您两种都不需要，别让人卖您更大的活。",
            "风量正常但有味道，您需要清洗。生物膜长在滤网后面那些潮湿的表面上 —— 盘管和风轮 —— 常规保养除不掉，只会用清洁剂暂时盖住。",
            "滤网干净但风量弱，而机器已经三年以上、或者从没深洗过，您可能需要的是大修而不是清洗，因为风轮会在扇叶背面堵死，喷不到。开工前我们会告诉您面对的是三者中的哪一种，报价单上也会写明报的是哪一项。",
          ],
        },
        {
          heading: "两者各自多久做一次",
          paragraphs: [
            "对每晚运转八小时的卧室机，常规保养每半年一次、化学清洗大约每十二到十八个月一次，是合理的起始周期。厨房里的机器、底层临街的房间、或养宠物的家庭，两项都要更频繁 —— 保养四个月，清洗九到十二个月。",
            "一年只开四十小时的客房需要得少得多，给这种机器做清洗是浪费您的钱。我们宁愿这么告诉您，也不接这单。",
            "排期的意义在于让这个选择永远不会变得紧急。一旦机器脏到您闻得到味道、感觉出风变弱，您面对的就不再是两个保养选项之间的选择，而是清洗和维修之间的选择。",
          ],
        },
        {
          heading: "三个问题，防止您被卖贵",
          paragraphs: [
            "这个行业里每一次加价推销都用同一套办法：描述一件确实需要做的事，然后给它配上一个「不需要做的事」的价钱。技师在还没拆开面板之前就开口「您的盘管很脏，需要化学清洗」—— 他并没有看过您的盘管。他透过格栅看到了正面，那几乎什么都说明不了。",
            "防守的办法是问他看到了什么、在哪儿看到的。「很脏」不是观察；「正面有生物膜，风轮叶片上有可见积垢」才是观察。如果他说不出第二句，那个报价也就没有依据。",
            "另外两个问题是价钱和保修。清洗应该带自己的保修 —— 味道在约定期间内回来就免费返工。如果一家公司不愿意为深度清洗写下返工期限，说明他们自己也没把握这次能洗干净，而这个疑点您应该算进决定里。",
          ],
        },
      ],
    },
    related: {
      services: ["chemicalWash", "servicing"],
      problems: ["badSmell", "weakAirflow"],
    },
  faqs: {
    en: [
      {
        question: "Is a chemical wash always better than a basic service?",
        answer: "No. A basic service — filter, casing, drain flush and a coil rinse — is the right answer for a unit washed within the last year that has no smell and no airflow loss. A chemical wash earns its price when the blower or the back of the coil has a film that water alone will not lift.",
      },
      {
        question: "Can I tell from the price which one I am being quoted?",
        answer: "Not reliably. The access is what changes the price, and the same words are used for two different jobs. Ask what happens to the blower wheel and whether the drain is flushed from the outlet; the answer tells you which job you are buying.",
      },
      {
        question: "How often does a unit need the chemical wash rather than the basic one?",
        answer: "On most Malaysian homes, once a year for the home wash and a basic rinse in between if the unit runs hard. A unit near a road or a site, or one that smells within months of a wash, tends to need the deeper job each time.",
      },
      {
        question: "How do I know which one my unit needs right now?",
        answer:
          "Look at the coil through the grille and listen at start-up. Grey felt across the fins, a musty smell or weak airflow that a filter wash did not fix means a chemical wash. Clogged filters and a dirty pan mean a basic service.",
      },
      {
        question: "Can a basic service be enough for a unit in a rented room?",
        answer:
          "Often yes, if the unit is a few years old and the room is not humid. The honest test is quarterly: if the smell returns before the next visit, the unit has moved past a basic service.",
      },
    ],
    ms: [
      {
        question: "Adakah cucian kimia selalu lebih baik daripada servis asas?",
        answer: "Tidak. Servis asas — penapis, selongsong, kumbahan saliran dan bilasan gegelung — ialah jawapan betul untuk unit yang dicuci dalam tahun lepas tanpa bau dan tanpa kehilangan aliran udara. Cucian kimia berbaloi apabila blower atau belakang gegelung ada filem yang air sahaja tidak dapat angkat.",
      },
      {
        question: "Bolehkah saya tahu daripada harga yang mana satu sedang disebut?",
        answer: "Tidak boleh dipercayai. Akses itulah yang mengubah harga, dan perkataan yang sama digunakan untuk dua kerja berbeza. Tanya apa yang berlaku pada roda blower dan sama ada saliran dikumbah dari alur keluar; jawapannya memberitahu kerja mana yang anda beli.",
      },
      {
        question: "Berapa kerap unit perlukan cucian kimia dan bukan yang asas?",
        answer: "Pada kebanyakan rumah di Malaysia, sekali setahun untuk cucian rumah dan bilasan asas di antaranya jika unit berjalan kuat. Unit berhampiran jalan atau tapak, atau yang berbau dalam beberapa bulan selepas cucian, cenderung perlukan kerja lebih mendalam setiap kali.",
      },
      {
        question: "Bagaimana saya tahu unit saya perlukan yang mana sekarang?",
        answer:
          "Lihat gegelung melalui gril dan dengar ketika mula. Habuk kelabu pada sirip, bau hapak atau aliran lemah yang tidak hilang selepas cuci penapis bermakna cuci kimia. Penapis tersumbat dan dulang kotor bermakna servis biasa.",
      },
      {
        question: "Cukupkah servis biasa untuk unit di bilik sewa?",
        answer:
          "Selalunya ya, jika unit berusia beberapa tahun dan bilik tidak lembap. Ujian jujurnya setiap suku tahun: jika bau kembali sebelum lawatan seterusnya, unit sudah melepasi servis biasa.",
      },
    ],
    zh: [
      {
        question: "化学清洗一定比基本保养好吗？",
        answer: "不一定。基本保养 —— 滤网、机壳、疏通排水、冲盘管 —— 对一年内洗过、不臭、风量没掉的机器就是正确选择。当风轮或盘管背面结了一层「光用水带不走」的膜，化学清洗才对得起它的价。",
      },
      {
        question: "从价格能看出报的是哪一种吗？",
        answer: "不可靠。价格差别来自「够不够得着」，而同一个词被用在两件不同的活上。问风轮怎么处理、排水是否从出口疏通 —— 答案会告诉您买的是哪一件。",
      },
      {
        question: "多久需要化学清洗，而不是基本保养？",
        answer: "马来西亚多数家庭：一年一次化学清洗，中间加一次基本冲洗（如果开得凶）。靠马路或工地的、或者洗完几个月又有味道的，往往每次都该做深的那一件。",
      },
      {
        question: "怎么知道机器现在该做哪一种？",
        answer:
          "从格栅看翅片，开机时听。翅片上糊着灰毡、有霉味、或洗过滤网后风还是弱，就是化学清洗。滤网堵、接水盘脏，常规保养就够。",
      },
      {
        question: "出租房的机器做常规保养够吗？",
        answer:
          "机器只用了几年、房间也不潮的话，通常够。诚实的判断是按季度看：下一次上门之前味道就回来了，说明它已经超出常规保养的范围。",
      },
    ],
  },
  },
  {
    slug: "aircond-not-cold-after-service",
    categoryKey: "troubleshooting",
    category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
    title: {
      en: "Air-cond not cold after a service? Seven reasons, and what your technician should have checked",
      ms: "Aircond tak sejuk selepas servis? Tujuh punca, dan apa yang juruteknik anda sepatutnya periksa",
      zh: "保养完还是不冷？七个原因，以及技师本该检查什么",
    },
    excerpt: {
      en: "A service cleans. It does not diagnose. That gap is where most \"it's still not cold\" complaints come from — and it is usually visible in the job sheet.",
      ms: "Servis mencuci. Ia tidak mendiagnosis. Jurang itulah punca kebanyakan aduan \"masih tak sejuk\" — dan biasanya ia kelihatan pada helaian kerja.",
      zh: "保养是清洗，不是诊断。大多数「还是不够冷」的投诉就出在这个缺口上 —— 而且通常能在工单上看出来。",
    },
    date: "2026-12-01",
    differentiator: {
      en:
        "This page is about a unit that was serviced and still is not cold — what the technician owes you, and which faults a service cannot reach. For a general symptom map, start with the not-cold causes guide.",
      ms:
        "Halaman ini tentang unit yang sudah diservis tetapi masih tidak sejuk — apa yang juruteknik tanggung, dan kerosakan mana yang tidak dapat dicapai servis. Untuk peta gejala umum, mulakan dengan panduan punca tidak sejuk.",
      zh:
        "这页讲「保养过还是不冷」—— 技师该负责什么、哪些故障保养根本够不着。要看一般的症状地图，请从不冷原因那篇开始。",
    },
    readingMinutes: 7,
    image: {
      src: "/blog/aircond-not-cold-after-service.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A homeowner checking the louvre of a wall-mounted air conditioner for cold air",
        ms: "Pemilik rumah memeriksa louvre aircond dinding untuk merasai udara sejuk",
        zh: "屋主伸手试探挂机出风口有没有冷风",
      },
    },
    body: {
      en: [
        {
          heading: "The distinction nobody explains at booking",
          paragraphs: [
            "A basic service is a cleaning task with some measurements attached. It removes what has accumulated on the surfaces the technician can reach, checks that the drain flows, and confirms the machine starts and runs. That is a maintenance job, and on a unit whose only problem was dust, it fixes the problem.",
            "It is not a diagnosis. A service does not tell you whether the compressor is weak, whether the system is undercharged, whether the thermistor reads correctly at 26 degrees, or whether the unit was ever the right capacity for the room. Those are different tests, done with different instruments, and most service prices do not include them.",
            "So when a unit is still not cold an hour after the technician leaves, the usual cause is not that the service was done badly. It is that the service was never going to solve that particular fault, and nobody said so before booking.",
          ],
          table: {
            head: ["What you noticed", "A service can fix it", "What it actually needs"],
            rows: [
              ["Cool, but airflow is weak", "Yes, if the filter or coil face is the cause", "Nothing further"],
              ["Not cold at all, gas pressure low", "No — a service does not add gas", "Leak test, then a top-up"],
              ["Musty smell returns within weeks", "Partly", "Chemical wash or overhaul"],
              ["Water dripping from the indoor unit", "Yes, if the drain was blocked", "Drain re-routed if it keeps blocking"],
            ],
          }
        },
        {
          heading: "One: the fault was never a cleaning problem",
          paragraphs: [
            "This is the most common reason and the least satisfying. The unit was cleaned correctly and it is still warm because the fault is mechanical or electrical: a failing capacitor that stops the compressor starting reliably, a thermistor reading high so the unit thinks the room is colder than it is, a control board not energising the outdoor unit, a compressor that has lost compression.",
            "A technician doing a service may notice some of these — a compressor that hums without starting is hard to miss — but the job he was booked for does not include proving them. If your complaint is performance rather than dirt, say so at booking so the visit is priced as a diagnostic instead.",
          ]
        },
        {
          heading: "Two: gas was low, and a service does not add gas",
          paragraphs: [
            "A basic service reads the gas pressure and reports it. It does not top the system up, because a correct service should never need to. If the pressure was low and the technician told you so, the unit will perform exactly as it did before the clean.",
            "The trap here is the reverse complaint, which is far more common: a company that quietly adds gas during a service to make the unit feel colder, without finding the leak. That looks like good service and costs you the same gas again in three months, plus whatever the leak did to the compressor in the meantime.",
          ],
        },
        {
          heading: "Three: the coil is fouled and only a wash or overhaul reaches it",
          paragraphs: [
            "A service cleans the accessible face of the coil. If the back face and the blower wheel are coated, the unit's heat transfer is still compromised, and the airflow is still restricted by a blower that cannot pass air properly.",
            "The tell is that the airflow is weak even though the filter is clean and the front of the coil looks better. Ask what the technician observed behind the blower — if he cannot answer, the coil's condition was never assessed.",
          ],
        },
        {
          heading: "Four: the drain was cleared but the unit is still wet",
          paragraphs: [
            "A blocked drain is a water problem, not a cooling problem, so clearing it will not change the temperature. But there is a related failure worth knowing: a drain that has been cleared still leaves a wet drain pan and wet insulation, and if the insulation around the copper has become saturated, the unit loses a noticeable amount of capacity to condensation on the pipe rather than cooling the room.",
            "Saturated pipe insulation is easy to check and rarely checked. Squeeze it. If it is wet through, it needs replacing, and that is a separate job from the service.",
          ],
        },
        {
          heading: "Five: the filter was washed and put back wet",
          paragraphs: [
            "A damp filter restricts airflow almost as badly as a dirty one until it dries, and it is a straight path to the musty smell returning within a week. Filters should go back bone dry, which in Malaysian humidity means twenty minutes in sun or an hour in front of a fan, not a quick shake.",
            "If the smell or the weak airflow appeared in the first day after a service, this is the first thing to suspect — and it costs nothing to fix.",
          ],
        },
        {
          heading: "Six: the unit is the wrong size, and cleaning cannot fix that",
          paragraphs: [
            "If the room needs 12,000 BTU and the unit is 9,000, then on a hot afternoon it will run continuously and still not reach the set temperature — whether the coil is spotless or not. Cleaning improves a marginal unit's performance by a few percent. It does not close a thirty percent capacity gap.",
            "This is worth knowing because it is the one cause on this list that a service can never resolve, no matter how many times you book one. If the unit has never really been cold since installation, that is the question to ask, not whether it needs another wash.",
          ],
        },
        {
          heading: "Seven: it was cleaned, but not commissioned",
          paragraphs: [
            "The last step of a proper job is a measurement: run the unit for fifteen minutes and record the supply and return air temperatures. The difference between them tells you whether the machine is actually doing work. A technician who leaves without that reading has no evidence his clean achieved anything, and you have no baseline to compare against next time.",
            "Ask for the reading. On a healthy wall unit in Malaysian conditions you should see a meaningful gap between the air going in and the air coming out. If the numbers are not on your job sheet, the job was not finished.",
          ],
        },
        {
          heading: "What to do about it",
          paragraphs: [
            "Before you call anyone back, check the two things you can check: are the filters dry and correctly seated, and is the remote in the mode you think it is. Both cause a surprising share of \"still not cold\" calls, and both take two minutes.",
            "If those are fine, describe the symptom precisely when you call: how long until it feels warm, whether the outdoor unit's fan is turning, whether anything clicks and stops, and what the display shows. That converts a second service visit into a diagnostic visit, which is the visit you actually need.",
            "And when you book, say what you want. \"Please clean it\" and \"please find out why it is not cold\" are different jobs at different prices, and choosing the right one first is the cheapest thing you will do all week.",
          ],
        },
      ],
      ms: [
        {
          heading: "Perbezaan yang tiada siapa jelaskan semasa tempahan",
          paragraphs: [
            "Servis biasa ialah kerja mencuci yang disertakan beberapa pengukuran. Ia membuang apa yang terkumpul pada permukaan yang boleh dicapai juruteknik, memeriksa saliran mengalir, dan mengesahkan mesin hidup dan berjalan. Itu kerja penyelenggaraan, dan pada unit yang satu-satunya masalah ialah habuk, ia menyelesaikan masalah itu.",
            "Ia bukan diagnosis. Servis tidak memberitahu anda sama ada kompressor lemah, sama ada sistem kurang cas, sama ada termistor membaca dengan betul pada 26 darjah, atau sama ada unit itu pernah bersaiz betul untuk bilik. Itu ujian berbeza, dengan alat berbeza, dan kebanyakan harga servis tidak memasukkannya.",
            "Jadi apabila unit masih tidak sejuk sejam selepas juruteknik beredar, punca biasa bukanlah servis dilakukan dengan teruk. Punca biasa ialah servis itu memang tidak akan menyelesaikan kerosakan tersebut, dan tiada siapa memberitahu anda sebelum tempahan.",
          ],
          table: {
            head: ["Apa yang anda perasan", "Servis boleh baiki", "Apa yang sebenarnya perlu"],
            rows: [
              ["Sejuk, tetapi aliran udara lemah", "Ya, jika penapis atau muka gegelung puncanya", "Tiada apa lagi"],
              ["Tidak sejuk langsung, tekanan gas rendah", "Tidak — servis tidak menambah gas", "Ujian kebocoran, kemudian tambah gas"],
              ["Bau hapak kembali dalam beberapa minggu", "Sebahagian", "Cuci kimia atau overhaul"],
              ["Air menitis dari unit dalaman", "Ya, jika saliran tersumbat", "Laluan saliran diubah jika berulang"],
            ],
          }
        },
        {
          heading: "Satu: kerosakan itu memang bukan masalah kebersihan",
          paragraphs: [
            "Ini punca paling biasa dan paling tidak memuaskan. Unit dicuci dengan betul dan ia masih hangat kerana kerosakannya mekanikal atau elektrik: kapasitor yang lemah sehingga kompressor tidak bermula dengan konsisten, termistor yang membaca tinggi sehingga unit menyangka bilik lebih sejuk daripada sebenarnya, papan kawalan yang tidak memberi tenaga kepada unit luaran, kompressor yang telah hilang mampatan.",
            "Juruteknik yang membuat servis mungkin perasan sebahagian daripadanya — kompressor yang berdengung tanpa bermula sukar dilepaskan — tetapi kerja yang ditempah tidak termasuk membuktikannya. Jika aduan anda tentang prestasi dan bukan kotoran, nyatakan semasa tempahan supaya lawatan dihargakan sebagai diagnostik.",
          ]
        },
        {
          heading: "Dua: gas rendah, dan servis tidak menambah gas",
          paragraphs: [
            "Servis biasa membaca tekanan gas dan melaporkannya. Ia tidak menambah cas sistem, kerana servis yang betul tidak sepatutnya perlu. Jika tekanan rendah dan juruteknik memberitahu anda, unit akan berprestasi sama seperti sebelum dicuci.",
            "Perangkap di sini ialah aduan sebaliknya, yang jauh lebih biasa: syarikat yang senyap-senyap menambah gas semasa servis untuk membuat unit terasa lebih sejuk, tanpa mencari kebocoran. Itu kelihatan seperti servis yang bagus dan membebankan anda gas yang sama dalam tiga bulan, tambah apa sahaja yang kebocoran itu lakukan kepada kompressor dalam tempoh itu.",
          ],
        },
        {
          heading: "Tiga: gegelung kotor dan hanya cucian atau overhaul sampai ke situ",
          paragraphs: [
            "Servis mencuci muka gegelung yang boleh dicapai. Jika muka belakang dan roda blower diselaputi, pemindahan haba unit masih terjejas, dan aliran udara masih terbatas oleh blower yang tidak dapat melepaskan udara dengan betul.",
            "Petandanya ialah aliran udara lemah walaupun penapis bersih dan bahagian hadapan gegelung kelihatan lebih baik. Tanya apa yang juruteknik perhatikan di belakang blower — jika dia tidak dapat menjawab, keadaan gegelung itu tidak pernah dinilai.",
          ],
        },
        {
          heading: "Empat: saliran dibersihkan tetapi unit masih basah",
          paragraphs: [
            "Saliran tersumbat ialah masalah air, bukan masalah penyejukan, jadi membersihkannya tidak akan mengubah suhu. Tetapi ada kegagalan berkaitan yang wajar diketahui: saliran yang telah dibersihkan masih meninggalkan dulang dan penebat yang basah, dan jika penebat di sekeliling tembaga telah tepu, unit kehilangan kapasiti yang ketara kepada pemeluwapan pada paip dan bukan menyejukkan bilik.",
            "Penebat paip yang tepu mudah diperiksa dan jarang diperiksa. Picit. Jika basah menembusi, ia perlu diganti, dan itu kerja berasingan daripada servis.",
          ],
        },
        {
          heading: "Lima: penapis dibasuh dan dipasang semula basah",
          paragraphs: [
            "Penapis lembap menyekat aliran udara hampir seteruk penapis kotor sehingga ia kering, dan ia laluan langsung kepada bau hapak kembali dalam seminggu. Penapis patut dipasang semula kering sepenuhnya, yang dalam kelembapan Malaysia bermakna dua puluh minit di bawah matahari atau sejam di hadapan kipas, bukan goncang sepintas lalu.",
            "Jika bau atau aliran udara lemah muncul pada hari pertama selepas servis, ini yang pertama patut disyaki — dan ia tidak memerlukan kos untuk diperbaiki.",
          ],
        },
        {
          heading: "Enam: saiz unit salah, dan cucian tidak boleh membaikinya",
          paragraphs: [
            "Jika bilik perlukan 12,000 BTU dan unit itu 9,000, maka pada petang panas ia akan berjalan berterusan dan masih tidak mencapai suhu yang ditetapkan — sama ada gegelungnya bersih atau tidak. Cucian memperbaiki prestasi unit marginal sebanyak beberapa peratus. Ia tidak menutup jurang kapasiti tiga puluh peratus.",
            "Ini wajar diketahui kerana ia satu-satunya punca dalam senarai ini yang tidak akan pernah diselesaikan oleh servis, tidak kira berapa kali anda menempahnya. Jika unit itu tidak pernah benar-benar sejuk sejak dipasang, itulah soalan yang perlu ditanya, bukan sama ada ia perlu cucian lagi.",
          ],
        },
        {
          heading: "Tujuh: ia dicuci, tetapi tidak ditauliahkan",
          paragraphs: [
            "Langkah terakhir kerja yang betul ialah pengukuran: jalankan unit selama lima belas minit dan catat suhu udara masuk dan keluar. Perbezaan antaranya memberitahu anda sama ada mesin itu benar-benar melakukan kerja. Juruteknik yang beredar tanpa bacaan itu tiada bukti cuciannya mencapai apa-apa, dan anda tiada garis dasar untuk dibandingkan lain kali.",
            "Minta bacaan itu. Pada unit dinding yang sihat dalam keadaan Malaysia anda sepatutnya melihat jurang yang bermakna antara udara masuk dan udara keluar. Jika angka itu tiada pada helaian kerja anda, kerja itu belum selesai.",
          ],
        },
        {
          heading: "Apa yang perlu dilakukan",
          paragraphs: [
            "Sebelum menghubungi sesiapa semula, periksa dua perkara yang anda boleh periksa: adakah penapis kering dan duduk dengan betul, dan adakah alat kawalan dalam mod yang anda sangka. Kedua-duanya menyebabkan bahagian yang mengejutkan daripada panggilan \"masih tak sejuk\", dan kedua-duanya mengambil dua minit.",
            "Jika kedua-duanya baik, terangkan gejala dengan tepat apabila anda menelefon: berapa lama sehingga ia terasa hangat, sama ada kipas unit luaran berpusing, sama ada ada bunyi klik kemudian berhenti, dan apa yang dipaparkan skrin. Itu menukar lawatan servis kedua menjadi lawatan diagnostik, iaitu lawatan yang anda sebenarnya perlukan.",
            "Dan apabila anda menempah, nyatakan apa yang anda mahu. \"Tolong cucikan\" dan \"tolong cari kenapa ia tak sejuk\" ialah kerja berbeza pada harga berbeza, dan memilih yang betul dahulu ialah perkara paling murah yang anda lakukan sepanjang minggu.",
          ],
        },
      ],
      zh: [
        {
          heading: "预约时没人解释的那个区别",
          paragraphs: [
            "常规保养是一项清洗工作，附带一些测量。它清除技师够得着的表面积垢，检查排水是否通畅，确认机器能启动运转。那是维护工作 —— 对一台唯一问题只是积灰的机器来说，它解决了问题。",
            "但它不是诊断。保养不会告诉您压缩机是否衰弱、系统是否缺冷媒、热敏电阻在 26 度时读数是否准确、或者这台机器当初匹数是否配得上这个房间。那些是另一种检测，用另一种仪表，而大多数保养报价并不包含。",
            "所以当技师走了一小时机器还是不冷，通常不是因为保养做得差，而是这次保养本来就不可能修好那个故障 —— 而预约时没人跟您说清楚。",
          ],
          table: {
            head: ["你注意到的现象", "保养能解决", "实际需要"],
            rows: [
              ["还冷，但风很弱", "能，如果原因是滤网或翅片表面", "不需要别的"],
              ["完全不冷，冷媒压力偏低", "不能 —— 保养不加冷媒", "先查漏，再补充"],
              ["霉味几周内回来", "部分", "化学清洗或大修"],
              ["室内机滴水", "能，如果是排水堵塞", "反复堵塞就要重排排水"],
            ],
          }
        },
        {
          heading: "一、这个故障本来就不是清洁问题",
          paragraphs: [
            "这是最常见、也最让人不甘心的原因。机器被正确清洗了，却依然不冷，因为故障是机械或电气的：电容衰弱导致压缩机启动不可靠；热敏电阻读数偏高，让机器以为房间比实际更凉；控制板不给室外机供电；压缩机已经失去压缩能力。",
            "做保养的技师可能会注意到其中一部分 —— 压缩机嗡嗡响却不启动很难被忽略 —— 但这不是他接的活。如果您的诉求是性能而不是脏，预约时就说清楚，让这次上门按诊断计价。",
          ]
        },
        {
          heading: "二、冷媒偏少，而保养不加冷媒",
          paragraphs: [
            "常规保养会读冷媒压力并报告，但不会补加，因为一次正确的保养本就不该需要。如果压力确实偏低而技师告诉了您，机器洗完以后的表现会和洗之前一模一样。",
            "真正的陷阱是反过来的情况，也更常见：某家公司趁保养悄悄给您加了冷媒，让机器摸起来更凉，却不找漏点。那看起来像贴心的服务，实际让您三个月后再付一次同样的冷媒钱 —— 外加这段时间里漏气对压缩机造成的损伤。",
          ],
        },
        {
          heading: "三、盘管很脏，只有清洗或大修才够得着",
          paragraphs: [
            "保养清洗的是可触及的盘管正面。如果背面和风轮都糊死了，机器的换热仍然受损，风量仍然被一个送不出风的风轮限制着。",
            "判断点是：滤网干净、盘管正面看起来也变好了，但风量还是弱。问技师在风轮后面看到了什么 —— 如果他答不出来，说明盘管的真实状况从来没有被评估过。",
          ],
        },
        {
          heading: "四、排水通了，机器却还是湿的",
          paragraphs: [
            "排水堵塞是水的问题，不是制冷的问题，所以通了排水不会改变温度。但有一个相关的失效值得知道：排水通了以后，接水盘和保温层仍然是湿的；如果铜管外那层保温棉已经吸透，机器会有一部分制冷量消耗在管子的结露上，而不是用来降房间的温度。",
            "吸透的保温棉很容易检查，却几乎没人检查。捏一下。如果里面是湿透的，就该换 —— 而那是和保养分开的一项工作。",
          ],
        },
        {
          heading: "五、滤网洗了，湿着就装回去了",
          paragraphs: [
            "潮湿的滤网在干透之前，对风量的阻碍几乎和脏滤网一样严重，而且这是霉味一周内回来的直通车。滤网应该完全干透再装回 —— 在马来西亚的湿度下，那是晒二十分钟或对着风扇吹一小时，而不是甩两下。",
            "如果异味或风量变弱出现在保养后的第一天，这是第一个该怀疑的点，而且修起来不花钱。",
          ],
        },
        {
          heading: "六、匹数本来就选错了，清洗救不了",
          paragraphs: [
            "如果房间需要 12,000 BTU 而机器只有 9,000，那么炎热的下午它会一直转却仍达不到设定温度 —— 跟盘管干净与否无关。清洗能把一台勉强够用的机器提升几个百分点，它填不平 30% 的制冷量缺口。",
            "这一点值得知道，因为它是这份清单上唯一一项无论您预约多少次保养都永远解决不了的原因。如果这台机从装上去那天起就从来没有真正冷过，那该问的是这个，而不是要不要再洗一次。",
          ],
        },
        {
          heading: "七、洗了，但没做调试",
          paragraphs: [
            "一项正规工作的最后一步是测量：让机器跑十五分钟，记录送风与回风温度。两者的差值告诉您这台机器究竟有没有在做功。技师没测就走的，手上没有任何证据说明这次清洗起了作用，而您下次也没有基准可以对比。",
            "跟他要那个读数。在马来西亚的条件下，一台健康的壁挂机，回风与送风之间应该有明显的温差。如果工单上没有数字，这项工作就没有做完。",
          ],
        },
        {
          heading: "那该怎么办",
          paragraphs: [
            "在打电话之前，先查两件您自己查得了的事：滤网是不是干透并且装到位了，遥控器是不是在您以为的那个模式上。这两项造成了「还是不够冷」电话里相当大的一部分，而且每项只要两分钟。",
            "如果这两项都没问题，打电话时把症状说准确：多久之后开始觉得热、室外机风扇有没有转、有没有「咔」一声就停、面板显示了什么。这样能把第二次「保养」变成一次「诊断」，而那才是您真正需要的上门。",
            "还有，预约时把话说清楚。「帮我洗一下」和「帮我查为什么不冷」是两项不同的工作、不同的价钱；先把该选的那一项选对，是您这周能做得最省钱的一件事。",
          ],
        },
      ],
    },
    related: {
      services: ["repair", "chemicalWash"],
      problems: ["notCooling", "weakAirflow"],
    },
  faqs: {
    en: [
      {
        question: "The unit was washed yesterday and it is still not cold. What first?",
        answer: "Check that the filters went back dry and that the unit is on the mode you think it is. If the vent air is barely below room temperature, the fault was never a cleaning problem — the next step is a pressure reading, not another wash.",
      },
      {
        question: "Can a service make the cooling worse?",
        answer: "It can look that way for an hour if the filters went back damp, or if the coil was so fouled that a partial clean changed the airflow pattern without clearing the block. Neither is a reason to book a second wash; both are reasons to measure the vent temperature.",
      },
      {
        question: "Should the workshop come back for free?",
        answer: "If the visit was for a no-cooling complaint and nothing was measured, yes — a wash was sold as a diagnosis. If you booked a wash and the problem is gas or a failing part, the return is a new job, and the quotation should have said so at booking.",
      },
      {
        question: "Can a service itself cause a unit to stop cooling?",
        answer:
          "It can: a dislodged sensor, a wire left unclipped, a drain pump unplugged or a valve not reopened after a pump-down. That is why the first call is to the operator who did the work, not to a new one.",
      },
      {
        question: "How soon should I call back?",
        answer:
          "Within 48 hours, while the visit is fresh and the paperwork is open. A week later it becomes a new fault on both sides, and the second technician will tell you so.",
      },
    ],
    ms: [
      {
        question: "Unit dicuci semalam dan masih tidak sejuk. Apa dahulu?",
        answer: "Periksa bahawa penapis dipasang semula kering dan unit berada pada mod yang anda sangka. Jika udara lubang angin hampir tidak lebih sejuk daripada bilik, kerosakan itu tidak pernah masalah cucian — langkah seterusnya ialah bacaan tekanan, bukan cucian lagi.",
      },
      {
        question: "Bolehkah servis menjadikan penyejukan lebih teruk?",
        answer: "Ia boleh kelihatan begitu untuk sejam jika penapis dipasang semula lembap, atau jika gegelung begitu kotor sehingga cucian separa mengubah corak aliran udara tanpa membuang sekatan. Kedua-duanya bukan sebab menempah cucian kedua; kedua-duanya sebab mengukur suhu lubang angin.",
      },
      {
        question: "Patutkah bengkel kembali secara percuma?",
        answer: "Jika lawatan itu untuk aduan tidak sejuk dan tiada apa diukur, ya — cucian dijual sebagai diagnosis. Jika anda menempah cucian dan masalahnya gas atau alat yang gagal, kepulangan itu kerja baharu, dan sebut harga sepatutnya menyatakannya semasa tempahan.",
      },
      {
        question: "Bolehkah servis itu sendiri menyebabkan unit tidak sejuk?",
        answer:
          "Boleh: sensor tersasar, wayar tidak diklip, pam saliran tercabut atau injap tidak dibuka semula selepas pump-down. Sebab itulah panggilan pertama kepada operator yang membuat kerja itu, bukan yang baru.",
      },
      {
        question: "Berapa cepat saya patut menelefon semula?",
        answer:
          "Dalam 48 jam, selagi lawatan masih baru dan dokumen masih terbuka. Seminggu kemudian ia menjadi kerosakan baru bagi kedua-dua pihak, dan juruteknik kedua akan memberitahu anda begitu.",
      },
    ],
    zh: [
      {
        question: "昨天刚洗，还是不冷。先看什么？",
        answer: "先确认滤网是干着装回去的、机器在您以为的那个模式上。如果出风几乎不比室温低，那问题从来不是「洗不洗」的问题 —— 下一步是测压力，不是再洗一次。",
      },
      {
        question: "保养会让制冷变差吗？",
        answer: "如果滤网湿着装回去，或者盘管脏得太厉害、只洗了一部分反而改变了风路却没有清掉堵塞，看起来会「变差」一个小时。这两种都不是「再约一次清洗」的理由，都是「量一下出风温度」的理由。",
      },
      {
        question: "工场该免费回来吗？",
        answer: "如果这趟是为了「不冷」而来、又什么数据都没量，那该 —— 他们把洗机当诊断卖了。如果您约的就是洗机，而问题是冷媒或零件，那就是新的一单；报价在预约时就该讲清楚。",
      },
      {
        question: "保养本身会不会让机器不冷？",
        answer:
          "会：传感器被碰歪、线没卡回去、排水泵插头掉了、或收氟后阀门没重开。所以第一个电话应该打给做这趟活的人，而不是换一个新技师。",
      },
      {
        question: "多久内该回电？",
        answer:
          "48 小时内，趁着这趟活还新、单子还开着。拖到一周后，两边都会当成新的故障，第二位技师也会这么告诉你。",
      },
    ],
  },
  },
  {
    slug: "aircond-blinking-light-error-codes",
    categoryKey: "troubleshooting",
    category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
    title: {
      en: "Air-cond light blinking? How to read the error code before you call anyone",
      ms: "Lampu aircond berkelip? Cara baca kod ralat sebelum anda menghubungi sesiapa",
      zh: "空调指示灯在闪？先读出故障码，再叫人",
    },
    excerpt: {
      en: "A blinking light is not a fault, it is a message. Here is how to get the code out of the machine, what the common ones mean, and which ones you can safely ignore.",
      ms: "Lampu berkelip bukan kerosakan, ia mesej. Ini cara mengeluarkan kod daripada mesin, apa maksud yang biasa, dan mana yang boleh anda abaikan dengan selamat.",
      zh: "指示灯闪烁不是故障，是讯息。以下是从机器里把码读出来的方法、常见码的含义，以及哪些可以放心先不管。",
    },
    date: "2026-12-01",
    readingMinutes: 7,
    image: {
      src: "/blog/aircond-blinking-light-error-codes.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A small green LED blinking on the front panel of an air-cond indoor unit",
        ms: "Lampu LED hijau kecil berkelip pada panel hadapan unit dalaman aircond",
        zh: "室内机面板上一颗闪烁的绿色小指示灯",
      },
    },
    body: {
      en: [
        {
          heading: "What the blinking actually means",
          paragraphs: [
            "The control board in your indoor unit runs a self-test continuously. When a sensor reads outside its expected range, or a component does not respond when commanded, or an outdoor unit fails to talk to an indoor unit, the board stores a code and blinks a lamp. The blink is not the fault. It is the machine telling you it has already diagnosed something and wants you to read it.",
            "This matters because the code narrows the search enormously. A technician who arrives without the code tests everything; a technician who arrives with it tests one subsystem. That is the difference between a half-hour visit and a two-hour visit, and it usually shows up in the bill.",
            "It also protects you from a specific kind of bad advice: 'the board is spoiled, RM 800'. A board is one of the last things that fails. Most codes point at a sensor or a motor that costs a fraction of that.",
          ],
        },
        {
          heading: "Getting the code out of the machine",
          paragraphs: [
            "Most modern wall units store the last code and will show it on demand. The usual method is a button combination on the remote held for around five seconds while pointing at the unit — commonly the timer-cancel or the fan-speed plus temperature pair. The indoor display then shows a two-character alphanumeric code, sometimes followed by a second one.",
            "Daikin units typically show codes like A5, C4, U0 or H6. Panasonic units generally use an H or F prefix followed by two digits, such as H11 or F90. Mitsubishi and Acson differ again. Because the mapping varies by model and generation, treat any code you read on a forum as a hint and confirm it against your own model's service manual or the sticker inside the indoor unit's front panel.",
            "If your remote has no code function, count the blinks. Many units blink a set number of times, pause, then repeat. The count and the pause pattern are the code. Photograph or film it — a video is far easier to interpret than a description over the phone.",
          ]
        },
        {
          heading: "The codes worth knowing",
          paragraphs: [
            "Across the common brands sold in Malaysia, a handful of failures account for most blinking-light calls, and they group into four families.",
            "Sensor faults — codes in the C and H families depending on brand — mean a thermistor has failed or is reading implausibly. The symptoms are usually the opposite of what people expect: the unit may run continuously and ice up, or short-cycle every few minutes because it thinks the room is already cold. The part is inexpensive and the diagnosis is quick.",
            "Communication faults — codes beginning with U — mean the indoor and outdoor units have stopped talking. This is often a wiring problem, a loose terminal, or a board on one side. It is rarely the cheapest repair but it is rarely the most expensive either, and it should never be diagnosed over the phone.",
            "Refrigerant and pressure faults — U0, F90-series and similar — indicate a system that is short of gas or has a pressure abnormality. This is the one family where the code and the cause are furthest apart: the code tells you the system is unhappy about pressure, not whether the gas leaked, the valve failed, or the coil is blocked.",
            "Motor and position faults — fan motor codes and position-sensor codes — mean a fan is not turning when told to, or the compressor cannot establish its rotor position. Fan motor codes are common after years of dust; position-sensor faults often point at the inverter board.",
          ],
          table: {
            head: ["What you see", "What it usually means", "What to do before we arrive"],
            rows: [
              ["A repeating blink count, then a pause", "The machine is reporting a stored fault code", "Count the blinks and note the pattern"],
              ["Only the timer light flashing", "Often a filter reminder or a schedule", "Clean the filter, reset the timer"],
              ["Blinks, runs, then stops", "A protection cut-out", "Stop restarting it and let it rest"],
              ["No light at all", "Power or the control board", "Check the breaker once, then call"],
            ],
          }
        },
        {
          heading: "What you can safely do before the technician arrives",
          paragraphs: [
            "Four things, and no more. Switch the unit off at the isolator and back on after a minute — a genuine transient fault clears, and a real fault comes straight back. Check the remote is not locked or in a mode that looks like a fault. Confirm the outdoor unit has power at its own isolator, because a tripped outdoor supply trips nothing indoors and reads exactly like a board failure.",
            "Look at the drain. A unit that has overflowed onto the wall may blink as a secondary symptom if water has reached a connector or the float switch, and that is a cheap fix if you catch it early.",
            "What not to do: do not open the indoor unit's electrical cover, do not reset the breaker repeatedly hoping it holds, and do not let anyone talk you into a board replacement before the code has been read and the sensor values measured. Those three are how people spend RM 800 on a RM 120 fault.",
          ],
        },
        {
          heading: "When it is not an error code at all",
          paragraphs: [
            "Not every blink is a diagnostic. Some units blink the lamp when the filter needs cleaning, which is a reminder rather than a fault and resets when you clean and replace it. Some blink in defrost mode during cooling operation in very humid weather, which is normal and stops on its own.",
            "A single slow blink with the unit running normally is usually the filter reminder. A rapid repeated blink with the unit stopped is a code. If you cannot tell which you have, film ten seconds of it and send it — that resolves the question in one message instead of a visit.",
          ],
        },
        {
          heading: "Why the code matters even if you do not understand it",
          paragraphs: [
            "You do not need to know what A5 means to benefit from having it. What you need is for the person quoting you to be able to connect that code to a specific test, a specific part and a specific price.",
            "So when you call, lead with the code and the model number. A company that responds with 'we will send someone to check' is being honest. A company that responds with a price before asking for the code is guessing, and you should notice that.",
          ],
        },
        {
          heading: "What to have ready when you call",
          paragraphs: [
            "The model number from the outdoor unit's rating plate, the code as displayed, a ten-second video of the blink pattern if there is no display, the age of the unit, and whether anything changed recently — a service, a thunderstorm, a renovation, a move. That last one is more diagnostic than people realise; a code that appeared the day after electrical work is a different investigation from a code that appeared on its own.",
            "With those five things, a good technician can often tell you which parts to bring before leaving the workshop. Without them, the first visit is a diagnosis and the second is the repair, and you pay for both.",
          ],
        },
      ],
      ms: [
        {
          heading: "Apa maksud lampu berkelip itu sebenarnya",
          paragraphs: [
            "Papan kawalan dalam unit dalaman anda menjalankan ujian kendiri secara berterusan. Apabila penderia membaca di luar julat yang dijangkakan, atau komponen tidak bertindak balas apabila diarahkan, atau unit luaran gagal berhubung dengan unit dalaman, papan itu menyimpan kod dan mengelipkan lampu. Kelipan itu bukan kerosakan. Ia mesin memberitahu anda bahawa ia sudah mendiagnosis sesuatu dan mahu anda membacanya.",
            "Ini penting kerana kod itu menyempitkan carian dengan sangat banyak. Juruteknik yang tiba tanpa kod akan menguji semuanya; juruteknik yang tiba dengan kod menguji satu subsistem. Itulah perbezaan antara lawatan setengah jam dan lawatan dua jam, dan biasanya ia kelihatan pada bil.",
            "Ia juga melindungi anda daripada sejenis nasihat buruk: 'papan rosak, RM 800'. Papan ialah antara komponen terakhir yang gagal. Kebanyakan kod menunjuk kepada penderia atau motor yang berharga sebahagian kecil daripada itu.",
          ],
        },
        {
          heading: "Mengeluarkan kod daripada mesin",
          paragraphs: [
            "Kebanyakan unit dinding moden menyimpan kod terakhir dan akan menunjukkannya atas permintaan. Kaedah biasa ialah gabungan butang pada alat kawalan yang ditekan sekitar lima saat sambil menghalakannya ke unit — lazimnya butang batal pemasa atau pasangan kelajuan kipas dengan suhu. Paparan dalaman kemudian menunjukkan kod alfanumerik dua aksara, kadangkala diikuti dengan satu lagi.",
            "Unit Daikin lazimnya menunjukkan kod seperti A5, C4, U0 atau H6. Unit Panasonic umumnya menggunakan awalan H atau F diikuti dua digit, seperti H11 atau F90. Mitsubishi dan Acson berbeza lagi. Kerana pemetaannya berbeza mengikut model dan generasi, anggap apa-apa kod yang anda baca di forum sebagai petunjuk dan sahkan dengan manual servis model anda sendiri atau pelekat di dalam panel hadapan unit dalaman.",
            "Jika alat kawalan anda tiada fungsi kod, kira kelipannya. Banyak unit berkelip beberapa kali, berhenti, kemudian mengulanginya. Bilangan dan corak jeda itulah kodnya. Ambil gambar atau rakam video — video jauh lebih mudah ditafsirkan daripada penerangan melalui telefon.",
          ]
        },
        {
          heading: "Kod yang wajar diketahui",
          paragraphs: [
            "Merentas jenama biasa yang dijual di Malaysia, beberapa kerosakan menyumbang majoriti panggilan lampu berkelip, dan ia terbahagi kepada empat keluarga.",
            "Kerosakan penderia — kod dalam keluarga C dan H bergantung pada jenama — bermakna termistor telah gagal atau membaca nilai yang tidak masuk akal. Gejalanya biasanya bertentangan dengan jangkaan orang: unit mungkin berjalan berterusan dan berais, atau berkitar pendek setiap beberapa minit kerana ia menyangka bilik sudah sejuk. Alat gantinya murah dan diagnosisnya cepat.",
            "Kerosakan komunikasi — kod bermula dengan U — bermakna unit dalaman dan luaran berhenti berhubung. Ini sering masalah pendawaian, terminal longgar, atau papan pada satu sisi. Ia jarang pembaikan paling murah tetapi jarang paling mahal juga, dan ia tidak sepatutnya didiagnosis melalui telefon.",
            "Kerosakan refrigeran dan tekanan — U0, siri F90 dan seumpamanya — menunjukkan sistem kekurangan gas atau mempunyai kelainan tekanan. Ini satu keluarga di mana kod dan puncanya paling jauh berjarak: kod memberitahu sistem tidak senang dengan tekanan, bukan sama ada gas bocor, injap gagal, atau gegelung tersumbat.",
            "Kerosakan motor dan kedudukan — kod motor kipas dan kod penderia kedudukan — bermakna kipas tidak berpusing apabila diarahkan, atau kompressor tidak dapat menetapkan kedudukan rotornya. Kod motor kipas biasa selepas bertahun habuk; kerosakan penderia kedudukan sering menunjuk kepada papan inverter.",
          ],
          table: {
            head: ["Apa yang anda lihat", "Maksud biasanya", "Apa yang patut dibuat sebelum kami tiba"],
            rows: [
              ["Bilangan kelip berulang, kemudian berhenti", "Mesin melaporkan kod kerosakan tersimpan", "Kira kelip dan catat coraknya"],
              ["Hanya lampu pemasa berkelip", "Selalunya peringatan penapis atau jadual", "Cuci penapis, set semula pemasa"],
              ["Berkelip, berjalan, kemudian berhenti", "Perlindungan terputus", "Berhenti menghidupkan semula"],
              ["Tiada lampu langsung", "Kuasa atau papan kawalan", "Periksa pemutus sekali, kemudian hubungi"],
            ],
          }
        },
        {
          heading: "Apa yang boleh anda lakukan dengan selamat sebelum juruteknik tiba",
          paragraphs: [
            "Empat perkara, tidak lebih. Matikan unit pada pengasing dan hidupkan semula selepas seminit — kerosakan sementara yang tulen akan hilang, dan kerosakan sebenar akan kembali serta-merta. Periksa alat kawalan tidak terkunci atau dalam mod yang kelihatan seperti kerosakan. Sahkan unit luaran mempunyai bekalan kuasa pada pengasingnya sendiri, kerana bekalan luaran yang trip tidak men-trip apa-apa di dalam dan kelihatan tepat seperti kegagalan papan.",
            "Lihat saliran. Unit yang telah melimpah ke dinding mungkin berkelip sebagai gejala sekunder jika air telah sampai ke penyambung atau suis pelampung, dan itu pembaikan murah jika anda perasan awal.",
            "Apa yang tidak patut dilakukan: jangan buka penutup elektrik unit dalaman, jangan reset pemutus litar berulang kali berharap ia bertahan, dan jangan biarkan sesiapa meyakinkan anda menggantikan papan sebelum kod dibaca dan nilai penderia diukur. Ketiga-tiganya ialah cara orang membelanjakan RM 800 untuk kerosakan RM 120.",
          ],
        },
        {
          heading: "Apabila ia bukan kod ralat langsung",
          paragraphs: [
            "Bukan setiap kelipan ialah diagnostik. Sesetengah unit mengelipkan lampu apabila penapis perlu dicuci, yang merupakan peringatan dan bukan kerosakan serta terpadam apabila anda cuci dan pasang semula. Sesetengah berkelip dalam mod nyahbeku semasa operasi penyejukan dalam cuaca sangat lembap, yang normal dan berhenti sendiri.",
            "Satu kelipan perlahan dengan unit berjalan normal biasanya peringatan penapis. Kelipan berulang pantas dengan unit berhenti ialah kod. Jika anda tidak dapat membezakan, rakam sepuluh saat dan hantarkan — itu menyelesaikan soalan dalam satu mesej dan bukan satu lawatan.",
          ],
        },
        {
          heading: "Mengapa kod itu penting walaupun anda tidak memahaminya",
          paragraphs: [
            "Anda tidak perlu tahu maksud A5 untuk mendapat manfaat daripada memilikinya. Apa yang anda perlukan ialah orang yang menyebut harga kepada anda dapat menghubungkan kod itu dengan ujian tertentu, alat ganti tertentu dan harga tertentu.",
            "Jadi apabila anda menelefon, mulakan dengan kod dan nombor model. Syarikat yang menjawab dengan 'kami akan hantar orang untuk periksa' sedang berterus terang. Syarikat yang menjawab dengan harga sebelum bertanya kod sedang meneka, dan anda patut perhatikan itu.",
          ],
        },
        {
          heading: "Apa yang perlu disediakan apabila anda menelefon",
          paragraphs: [
            "Nombor model dari plat penarafan unit luaran, kod seperti yang dipaparkan, video sepuluh saat corak kelipan jika tiada paparan, usia unit, dan sama ada apa-apa berubah kebelakangan ini — servis, ribut petir, renovasi, perpindahan. Yang terakhir itu lebih diagnostik daripada yang orang sedari; kod yang muncul sehari selepas kerja elektrik ialah siasatan berbeza daripada kod yang muncul sendiri.",
            "Dengan lima perkara itu, juruteknik yang baik selalunya dapat memberitahu alat ganti mana untuk dibawa sebelum meninggalkan bengkel. Tanpanya, lawatan pertama ialah diagnosis dan kedua ialah pembaikan, dan anda membayar kedua-duanya.",
          ],
        },
      ],
      zh: [
        {
          heading: "闪烁到底意味着什么",
          paragraphs: [
            "室内机的控制板一直在做自检。当某个传感器读数超出预期范围、某个部件接到指令却不响应、或者室外机与室内机失去通讯时，控制板会存下一个码并让灯闪。闪烁本身不是故障 —— 是机器在告诉您：它已经诊断出什么了，请您读出来。",
            "这很重要，因为这个码能把排查范围收得很窄。没带码来的技师要把所有东西都测一遍；带着码来的技师只测一个子系统。那是半小时上门和两小时上门的差别，通常也会体现在账单上。",
            "它还保护您不被一种特定的坏建议坑到：「板子坏了，RM 800」。控制板是最不容易坏的部件之一。大多数码指向的，是一个传感器或一个电机 —— 价钱只有那的零头。",
          ],
        },
        {
          heading: "怎么把码读出来",
          paragraphs: [
            "大多数现代壁挂机会保存最后一个码，并按需显示。常见做法是对着机器按住遥控器上的一组按键约五秒 —— 通常是「取消定时」键，或者风速加上温度的按键组合。室内机显示屏随后会给出一个两位的字母数字码，有时后面还跟第二个。",
            "大金（Daikin）通常显示 A5、C4、U0、H6 这类码。松下（Panasonic）一般用 H 或 F 开头加两位数字，例如 H11 或 F90。三菱和 Acson 又不同。因为映射随机型和代数而变，您在网上看来的任何码都只当线索，务必对照您自己机型的维修手册，或室内机前面板内侧那张贴纸确认。",
            "如果遥控器没有读码功能，就数闪烁次数。很多机器会闪固定次数、停顿、再重复。次数和停顿的节奏就是码。拍照或录视频 —— 视频比电话里口述好理解太多。",
          ]
        },
        {
          heading: "值得知道的几类码",
          paragraphs: [
            "在马来西亚常见的几个品牌里，少数几种故障占了大部分「灯在闪」的上门，而它们分成四类。",
            "传感器故障 —— 视品牌落在 C 类或 H 类 —— 说明某个热敏电阻坏了或读数不合理。症状往往与人们的预期相反：机器可能一直制冷直到结冰，或者每隔几分钟就短循环一次，因为它以为房间已经凉了。零件不贵，诊断也快。",
            "通讯故障 —— U 开头的码 —— 说明室内机与室外机不再对话。这常常是接线问题、端子松动，或某一侧的板子。它很少是最便宜的维修，但也很少是最贵的，而且绝不该在电话里下结论。",
            "冷媒与压力故障 —— U0、F90 系列等 —— 表示系统缺冷媒或压力异常。这是四类里「码和原因离得最远」的一类：码只告诉您系统对压力不满意，并没有告诉您是漏了气、阀坏了，还是盘管堵了。",
            "电机与位置故障 —— 风扇电机码和位置传感器码 —— 说明某个风扇接到指令却没转，或者压缩机建立不了转子位置。风扇电机码在积灰多年后很常见；位置传感器故障往往指向变频板。",
          ],
          table: {
            head: ["你看到的", "通常表示", "我们到达前你能做的"],
            rows: [
              ["固定次数的闪烁，然后停顿", "机器在报出已存储的故障码", "数清闪几下并记下节奏"],
              ["只有定时灯在闪", "多半是滤网提醒或定时设置", "清洗滤网，重置定时"],
              ["闪、运行、然后停机", "保护装置跳开", "别再反复开机，让它休息"],
              ["完全不亮", "电源或控制板", "检查一次断路器，然后联系我们"],
            ],
          }
        },
        {
          heading: "技师来之前，您可以安全地做四件事",
          paragraphs: [
            "就四件，不要再多了。在隔离开关处断电，一分钟后重新上电 —— 真正的瞬时故障会消失，真正的故障会立刻回来。检查遥控器有没有被锁住或处在看起来像故障的模式。确认室外机在它自己的隔离开关处有电，因为室外供电跳了而室内什么都没跳，看起来和板子坏了完全一样。",
            "看看排水。已经溢到墙上的机器，如果水碰到了接头或浮子开关，也可能作为次生症状闪灯 —— 早发现的话这是个便宜的修法。",
            "不该做的：不要打开室内机的电气盖板、不要反复复位断路器指望它能撑住、也不要让任何人在码还没读出来、传感器还没测之前说服您换板子。这三件事，就是人们花 RM 800 修一个 RM 120 故障的方法。",
          ],
        },
        {
          heading: "根本不是故障码的时候",
          paragraphs: [
            "不是每一次闪烁都是诊断。有些机器在滤网需要清洗时会让灯闪，那是提醒不是故障，您洗完装回就自己复位了。有些在非常潮湿的天气里制冷运行时会因除霜而闪，那是正常的，自己会停。",
            "单次缓慢闪烁、机器运转正常 —— 通常是滤网提醒。快速反复闪烁、机器停机 —— 那是故障码。分不清的话，录十秒发过来，一条讯息就能定，不用跑一趟。",
          ],
        },
        {
          heading: "即使您看不懂，这个码为什么还是重要",
          paragraphs: [
            "您不需要懂 A5 是什么意思，才能从「有这个码」里获益。您需要的是：给您报价的那个人，能把那个码对应到一项具体检测、一个具体零件和一个具体价钱。",
            "所以打电话时，先报码和型号。回答「我们派人去看看」的公司是诚实的。还没问码就先报一个价钱的公司是在猜 —— 这一点您应该记住。",
          ],
        },
        {
          heading: "打电话前请准备好这五样",
          paragraphs: [
            "室外机铭牌上的型号、屏幕上显示的码、没有显示屏时那段十秒的闪烁录像、机器的机龄，以及最近有没有发生什么变化 —— 保养过、打过雷、装修过、搬过家。最后这一项比人们以为的更有诊断价值：电工作业后第二天出现的码，和凭空出现的码，是两种不同的调查。",
            "有了这五样，好的技师常常能在出门前就告诉你该带哪些零件；没有这五样，第一次上门是诊断、第二次才是维修，而两次都是您付钱。",
          ],
        },
      ],
    },
    related: {
      services: ["repair"],
      problems: ["pcb", "notTurningOn"],
    },
  faqs: {
    en: [
      {
        question: "Can I look up the code online and fix it myself?",
        answer: "You can look it up, and it will tell you which circuit the board is unhappy about — not which component has failed. Use it to describe the fault accurately on the phone, and leave the diagnosis to a meter. The code narrows the search; it does not do the work.",
      },
      {
        question: "How do I read a code that blinks in a pattern rather than a number?",
        answer: "Count the long and short flashes separately and write them down, then repeat the count twice to be sure. A timer light that blinks three long and two short is a two-part code, and the model manual lists it far more reliably than a forum post.",
      },
      {
        question: "Does clearing the code fix anything?",
        answer: "It clears the display and lets you try again, which is useful once. If the same code returns within a day or two, nothing was fixed, and repeatedly resetting a protection can cost a compressor — the code is telling you which protection tripped, not asking to be silenced.",
      },
      {
        question: "Should I reset the unit to clear the code?",
        answer:
          "Once, to see whether it returns. A code that comes straight back is a hard fault and resetting again only erases the timing that helps diagnosis. Write the blink pattern down before you touch anything.",
      },
      {
        question: "Do all brands use the same blink codes?",
        answer:
          "No. The same pattern means different things on different brands and even across models. That is why the manual, or the sticker inside the indoor unit's cover, beats any list found online.",
      },
    ],
    ms: [
      {
        question: "Bolehkah saya cari kod dalam talian dan baiki sendiri?",
        answer: "Anda boleh cari, dan ia akan memberitahu litar mana yang tidak disenangi papan — bukan komponen mana yang rosak. Gunakannya untuk menerangkan kerosakan dengan tepat di telefon, dan biarkan diagnosis kepada meter. Kod menyempitkan carian; ia tidak membuat kerja itu.",
      },
      {
        question: "Bagaimana saya membaca kod yang berkelip mengikut corak dan bukan nombor?",
        answer: "Kira kilauan panjang dan pendek secara berasingan dan catat, kemudian ulang kiraan dua kali untuk pasti. Lampu pemasa yang berkelip tiga panjang dan dua pendek ialah kod dua bahagian, dan manual model menyenaraikannya jauh lebih boleh dipercayai daripada catatan forum.",
      },
      {
        question: "Adakah menghapuskan kod membaiki apa-apa?",
        answer: "Ia menghapuskan paparan dan membolehkan anda cuba sekali lagi, yang berguna sekali. Jika kod sama kembali dalam sehari dua, tiada apa diperbaiki, dan mereset perlindungan berulang boleh merugikan kompressor — kod itu memberitahu perlindungan mana yang melantik, bukan meminta didiamkan.",
      },
      {
        question: "Patutkah saya set semula unit untuk memadam kod?",
        answer:
          "Sekali, untuk lihat sama ada ia kembali. Kod yang kembali serta-merta ialah kerosakan keras dan menetap semula hanya memadam masa yang membantu diagnosis. Catat corak kelip sebelum menyentuh apa-apa.",
      },
      {
        question: "Adakah semua jenama menggunakan kod kelip yang sama?",
        answer:
          "Tidak. Corak yang sama bermaksud berbeza pada jenama berbeza dan juga antara model. Sebab itulah manual, atau pelekat di dalam penutup unit dalam, lebih baik daripada senarai dalam talian.",
      },
    ],
    zh: [
      {
        question: "能在网上查到代码，自己修吗？",
        answer: "能查，它会告诉您电板对哪个回路不满意 —— 不是哪个元件坏了。拿它在电话里把故障讲准，诊断留给表去做。代码只是把搜索范围缩小，它不干活。",
      },
      {
        question: "代码是闪灯次数而不是数字，怎么读？",
        answer: "把长闪和短闪分开数、写下来，然后重复数两次确认。定时灯「三长两短」，那是一个两段式代码；说明书上列的，比论坛帖子可靠得多。",
      },
      {
        question: "把代码清掉，能修好吗？",
        answer: "能清掉显示、让您再试一次，一次有用。如果同一个代码一两天内回来，那什么都没修好；反复复位一个保护，代价可能是一台压缩机 —— 代码是在告诉您哪个保护跳了，不是在求您把它静音。",
      },
      {
        question: "要不要复位把故障码清掉？",
        answer:
          "复一次，看看它会不会回来。马上又出现的码是硬故障，再复只会抹掉有助于判断的时间信息。动手之前先把闪灯规律记下来。",
      },
      {
        question: "所有品牌的闪灯码一样吗？",
        answer:
          "不一样。同一个规律在不同品牌、甚至不同机型上意义都不同。所以手册，或室内机盖板内侧的贴纸，比网上的清单可靠。",
      },
    ],
  },
  },
  {
    slug: "inverter-vs-non-inverter-aircond",
    categoryKey: "guides",
    category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
    title: {
      en: "Inverter or non-inverter? The difference that actually shows up on your bill",
      ms: "Inverter atau bukan inverter? Perbezaan yang benar-benar muncul pada bil anda",
      zh: "变频还是定频？真正的差别在您账单上才看得见",
    },
    excerpt: {
      en: "The sales pitch says inverters save electricity. That is true, but not in the way it is usually explained — and it is not the main reason to buy one.",
      ms: "Jualan kata inverter menjimatkan elektrik. Itu betul, tetapi bukan dengan cara yang selalu dijelaskan — dan ia bukan sebab utama untuk membelinya.",
      zh: "销售说变频省电。这是对的，但不是他们通常解释的那种对法 —— 而且那也不是买它的主要理由。",
    },
    date: "2026-12-01",
    readingMinutes: 6,
    image: {
      src: "/blog/inverter-vs-non-inverter-aircond.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "An older and a newer outdoor condenser unit side by side on a house wall",
        ms: "Unit kondensor luaran lama dan baharu bersebelahan di dinding rumah",
        zh: "墙上一旧一新两台室外冷凝器并排安装",
      },
    },
    body: {
      en: [
        {
          heading: "The mechanism, properly explained",
          paragraphs: [
            "A non-inverter compressor has two states: on at full speed, or off. To hold a room at 24 degrees it runs until the thermostat is satisfied, stops, then restarts when the room warms by a degree or so. Over a night that is a few dozen start-stop cycles.",
            "An inverter compressor runs at variable speed. It starts, then slows to whatever output matches the current heat load — often remarkably slowly. Instead of switching on and off it modulates, spending most of its life at perhaps a third of full capacity, holding the temperature almost flat.",
            "Two consequences follow directly. The first is comfort: no swings, no cold blast then warm spell. The second is efficiency: a compressor running at low speed is more efficient per unit of cooling than one running at full speed, and the starting current spike of a non-inverter — which is several times running current — disappears entirely.",
          ],
        },
        {
          heading: "Where the savings actually come from",
          paragraphs: [
            "The savings are not evenly distributed through the day. An inverter's advantage is largest when the load is partial, which is most of the time in a bedroom overnight and least of the time in a living room on a hot afternoon with the doors open.",
            "If your unit runs eight hours a night and reaches its setpoint within the first hour, an inverter will spend seven hours modulating and will save meaningfully. If your unit runs four hours and never quite gets there, the inverter spends those hours near full output and the saving shrinks toward nothing.",
            "This is why the honest answer to 'how much will I save' is a range, not a number. Anybody who quotes you a fixed percentage without asking how you use the room is selling, not advising.",
          ],
          table: {
            head: ["How the room is used", "Inverter advantage", "Why"],
            rows: [
              ["Overnight, setpoint reached early", "Largest", "Hours spent modulating at low output"],
              ["Evening, room cools within the hour", "Moderate", "Some modulating time, some full output"],
              ["Afternoon, doors open, setpoint never reached", "Small to none", "Runs near full output either way"],
            ],
          }
        },
        {
          heading: "The reason that matters more than the bill",
          paragraphs: [
            "Temperature stability is the underrated part. A non-inverter unit overshoots — it keeps cooling until the thermostat says stop, by which time the room is below the setpoint, then it drifts back up. In Malaysian humidity that cycle also means the coil spends part of its life warm and wet, which is when biological growth gets its chance.",
            "An inverter that modulates gently keeps the coil cold and the airflow steady, which dehumidifies more consistently. Customers notice this as a room that feels dry and even rather than cold-then-sticky. It is a real difference and it is the one people miss when they only compare purchase prices.",
            "The second reason is compressor life. A compressor that starts and stops fifty times a night wears from starting current and from oil migration. One that runs continuously at low speed does neither. This is part of why inverters tend to last longer in hard-working bedrooms.",
          ],
        },
        {
          heading: "What an inverter will not fix",
          paragraphs: [
            "It will not fix an oversized unit. An inverter tolerates slight oversizing better than a non-inverter because it can turn down rather than cycle, but a two-step oversize will still short-cycle or run at minimum output while never properly dehumidifying.",
            "It will not fix an undersized unit either, and this is the more common mistake. If the room needs 12,000 BTU and you install a 9,000 BTU inverter, it will run at maximum output all night, which is exactly the condition where it is least efficient. You will have paid the inverter premium and got none of the benefit.",
            "It will not survive a bad installation. A system that was not evacuated properly, or was charged by gauge rather than by weight, will underperform regardless of compressor type. The installation quality matters more than the inverter badge, and a cheap installer on an expensive unit is a worse combination than the reverse.",
          ],
        },
        {
          heading: "The repair side nobody mentions at the counter",
          paragraphs: [
            "Inverter units have an inverter board — the electronics that convert fixed supply into variable frequency. It is an expensive part, typically in the several-hundred-ringgit range, and it is one of the more common failures on units past their warranty.",
            "A non-inverter unit has a capacitor and a contactor instead. Both are cheap and both are replaceable in twenty minutes. So the total cost of ownership calculation is not purely electricity: it is electricity saved against a higher expected repair bill in year six or seven.",
            "That does not make inverters a bad buy. It means the decision is closer than the marketing suggests, and if you are buying a unit for a room that runs two hours a day, a non-inverter is not the irrational choice it is made out to be.",
          ],
        },
        {
          heading: "How to decide for your own room",
          paragraphs: [
            "If the room runs more than six hours a day, most days, buy an inverter. The duty cycle is high enough that both the comfort and the running cost advantages land.",
            "If the room runs under three hours a day, the inverter premium will take years to return and a well-installed non-inverter is defensible — provided you accept the temperature swing.",
            "If the room is a bedroom used every night, buy an inverter and make sure it is correctly sized, because that is the case where the modulating behaviour earns its keep. If the room is a guest room, buy whatever is correctly sized and stop worrying about the badge.",
          ],
        },
        {
          heading: "What to check on the label instead of the badge",
          paragraphs: [
            "The inverter/non-inverter question is the noisiest one and not the most important. The number that matters is the energy efficiency figure on the MEPS label — the star rating and the CSPF value. A five-star non-inverter can beat a two-star inverter on running cost in a lightly used room.",
            "Check the rated capacity in BTU per hour against your room, not the horsepower label. Check the input power in watts, because that is what you pay for. Check the refrigerant type, because it determines what future servicing involves.",
            "And check who is installing it. None of the figures on the box survive an installation that skipped the vacuum, reused a corroded line set, or sized the pipe wrongly. The badge is the last thing to decide, not the first.",
          ],
        },
        {
          heading: "The thirty-second showroom test",
          paragraphs: [
            "You do not need the manual to tell an inverter from a fixed-speed unit, and you do not need to trust the sticker on the display model either. These four checks take half a minute and one of them is decisive.",
          ],
          bullets: [
            "The rated input on the label is written as a range, for example 0.30–1.20 kW. A fixed-speed unit states one figure.",
            "The model code usually carries the letters IN, INV or a series name the brand uses for inverter ranges.",
            "Ask for the annual energy consumption figure in kWh; inverter models publish one, fixed-speed models often do not.",
            "The price difference is real — a fixed-speed unit is typically a few hundred ringgit cheaper for the same capacity, which is the honest way to frame the decision.",
          ],
        },
      ],
      ms: [
        {
          heading: "Mekanisme, dijelaskan dengan betul",
          paragraphs: [
            "Kompressor bukan inverter mempunyai dua keadaan: hidup pada kelajuan penuh, atau mati. Untuk mengekalkan bilik pada 24 darjah ia berjalan sehingga termostat puas, berhenti, kemudian bermula semula apabila bilik menjadi panas kira-kira satu darjah. Sepanjang malam itu beberapa dozen kitaran mula-berhenti.",
            "Kompressor inverter berjalan pada kelajuan berubah-ubah. Ia bermula, kemudian memperlahankan kepada output yang sepadan dengan beban haba semasa — selalunya sangat perlahan. Daripada menghidup-matikan, ia memodulasi, menghabiskan sebahagian besar hayatnya pada mungkin satu pertiga kapasiti penuh, memegang suhu hampir rata.",
            "Dua akibat menyusul terus. Pertama ialah keselesaan: tiada ayunan, tiada hembusan sejuk kemudian tempoh hangat. Kedua ialah kecekapan: kompressor yang berjalan pada kelajuan rendah lebih cekap bagi setiap unit penyejukan berbanding yang berjalan pada kelajuan penuh, dan lonjakan arus permulaan unit bukan inverter — beberapa kali arus berjalan — hilang sepenuhnya.",
          ],
        },
        {
          heading: "Dari mana penjimatan sebenarnya datang",
          paragraphs: [
            "Penjimatan tidak bertaburan sekata sepanjang hari. Kelebihan inverter paling besar apabila beban separa, iaitu kebanyakan masa di bilik tidur sepanjang malam dan paling sedikit di ruang tamu pada petang panas dengan pintu terbuka.",
            "Jika unit anda beroperasi lapan jam semalam dan mencapai setpoint dalam jam pertama, inverter akan memodulasi selama tujuh jam dan akan menjimatkan dengan bermakna. Jika unit anda beroperasi empat jam dan tidak pernah benar-benar sampai, inverter menghabiskan jam-jam itu hampir pada output penuh dan penjimatan mengecil hampir kepada sifar.",
            "Itulah sebabnya jawapan jujur kepada 'berapa banyak saya akan jimat' ialah satu julat, bukan satu angka. Sesiapa yang menyebut peratusan tetap tanpa bertanya bagaimana anda menggunakan bilik itu sedang menjual, bukan menasihati.",
          ],
          table: {
            head: ["Cara bilik digunakan", "Kelebihan inverter", "Sebabnya"],
            rows: [
              ["Malam, suhu sasaran dicapai awal", "Paling besar", "Berjam-jam melaras pada output rendah"],
              ["Petang, bilik sejuk dalam sejam", "Sederhana", "Sebahagian masa melaras, sebahagian output penuh"],
              ["Tengah hari, pintu terbuka, sasaran tidak dicapai", "Kecil atau tiada", "Berjalan hampir output penuh juga"],
            ],
          }
        },
        {
          heading: "Sebab yang lebih penting daripada bil",
          paragraphs: [
            "Kestabilan suhu ialah bahagian yang dipandang rendah. Unit bukan inverter terlebih laku — ia terus menyejukkan sehingga termostat berkata berhenti, dan pada masa itu bilik sudah di bawah setpoint, kemudian ia melayang kembali naik. Dalam kelembapan Malaysia kitaran itu juga bermakna gegelung menghabiskan sebahagian hayatnya hangat dan basah, iaitu peluang pertumbuhan biologi.",
            "Inverter yang memodulasi dengan lembut mengekalkan gegelung sejuk dan aliran udara stabil, yang menyahlembap dengan lebih konsisten. Pelanggan perasan ini sebagai bilik yang terasa kering dan sekata dan bukan sejuk-kemudian-lembap. Ia perbezaan sebenar dan itulah yang orang terlepas apabila mereka hanya membandingkan harga belian.",
            "Sebab kedua ialah hayat kompressor. Kompressor yang bermula dan berhenti lima puluh kali semalam haus akibat arus permulaan dan pemindahan minyak. Yang berjalan berterusan pada kelajuan rendah tidak mengalami kedua-duanya. Ini sebahagian sebab mengapa inverter cenderung bertahan lebih lama dalam bilik tidur yang bekerja keras.",
          ],
        },
        {
          heading: "Apa yang inverter tidak akan perbaiki",
          paragraphs: [
            "Ia tidak akan memperbaiki unit yang terlebih saiz. Inverter menanggung terlebih saiz sedikit dengan lebih baik daripada bukan inverter kerana ia boleh memperlahankan dan bukan berkitar, tetapi terlebih saiz dua tahap tetap akan berkitar pendek atau berjalan pada output minimum tanpa pernah menyahlembap dengan betul.",
            "Ia juga tidak akan memperbaiki unit yang kurang saiz, dan ini kesilapan yang lebih biasa. Jika bilik perlukan 12,000 BTU dan anda memasang inverter 9,000 BTU, ia akan berjalan pada output maksimum sepanjang malam, iaitu tepat keadaan di mana ia paling tidak cekap. Anda telah membayar premium inverter dan tidak mendapat apa-apa manfaatnya.",
            "Ia tidak akan terselamat daripada pemasangan yang teruk. Sistem yang tidak divakum dengan betul, atau diisi mengikut tolok dan bukan mengikut berat, akan kurang berprestasi tanpa mengira jenis kompressor. Kualiti pemasangan lebih penting daripada lencana inverter, dan pemasang murah pada unit mahal ialah gabungan yang lebih buruk daripada sebaliknya.",
          ],
        },
        {
          heading: "Sisi pembaikan yang tiada siapa sebut di kaunter",
          paragraphs: [
            "Unit inverter mempunyai papan inverter — elektronik yang menukar bekalan tetap kepada frekuensi berubah. Ia alat ganti yang mahal, lazimnya dalam julat beberapa ratus ringgit, dan ia salah satu kerosakan lebih biasa pada unit yang melepasi waranti.",
            "Unit bukan inverter mempunyai kapasitor dan kontaktor. Kedua-duanya murah dan kedua-duanya boleh diganti dalam dua puluh minit. Jadi pengiraan jumlah kos pemilikan bukan semata-mata elektrik: ia elektrik yang dijimatkan berbanding bil pembaikan yang dijangka lebih tinggi pada tahun keenam atau ketujuh.",
            "Itu tidak menjadikan inverter pembelian yang buruk. Ia bermakna keputusannya lebih rapat daripada yang dicadangkan pemasaran, dan jika anda membeli unit untuk bilik yang beroperasi dua jam sehari, bukan inverter bukan pilihan tidak rasional seperti yang digambarkan.",
          ],
        },
        {
          heading: "Cara membuat keputusan untuk bilik anda sendiri",
          paragraphs: [
            "Jika bilik beroperasi lebih enam jam sehari, hampir setiap hari, beli inverter. Kitar tugasnya cukup tinggi sehingga kedua-dua kelebihan keselesaan dan kos operasi tercapai.",
            "Jika bilik beroperasi kurang tiga jam sehari, premium inverter akan mengambil masa bertahun untuk kembali dan bukan inverter yang dipasang dengan baik adalah wajar — dengan syarat anda menerima ayunan suhu.",
            "Jika bilik itu bilik tidur yang digunakan setiap malam, beli inverter dan pastikan saiznya betul, kerana itulah kes di mana tingkah laku modulasi berbaloi. Jika bilik itu bilik tetamu, beli apa sahaja yang bersaiz betul dan berhenti risau tentang lencana itu.",
          ],
        },
        {
          heading: "Apa yang perlu diperiksa pada label dan bukan pada lencana",
          paragraphs: [
            "Soalan inverter/bukan inverter ialah yang paling bising dan bukan yang paling penting. Angka yang penting ialah angka kecekapan tenaga pada label MEPS — penarafan bintang dan nilai CSPF. Bukan inverter lima bintang boleh mengalahkan inverter dua bintang dari segi kos operasi dalam bilik yang jarang digunakan.",
            "Periksa kapasiti berkadar dalam BTU sejam berbanding bilik anda, bukan label kuda kuasa. Periksa kuasa masukan dalam watt, kerana itulah yang anda bayar. Periksa jenis refrigeran, kerana ia menentukan apa yang melibatkan servis masa depan.",
            "Dan periksa siapa yang memasangnya. Tiada satu pun angka pada kotak itu terselamat daripada pemasangan yang melangkau vakum, menggunakan semula paip terhakis, atau menyalah saizkan paip. Lencana ialah perkara terakhir untuk diputuskan, bukan yang pertama.",
          ],
        },
        {
          heading: "Ujian tiga puluh saat di bilik pameran",
          paragraphs: [
            "Anda tidak perlu manual untuk membezakan inverter daripada unit kelajuan tetap, dan anda juga tidak perlu mempercayai pelekat pada model pameran. Empat pemeriksaan ini mengambil setengah minit dan salah satunya muktamad.",
          ],
          bullets: [
            "Input berkadar pada label ditulis sebagai julat, contohnya 0.30–1.20 kW. Unit kelajuan tetap menyatakan satu angka.",
            "Kod model biasanya membawa huruf IN, INV atau nama siri yang digunakan jenama untuk rangkaian inverter.",
            "Minta angka penggunaan tenaga tahunan dalam kWj; model inverter menerbitkannya, model kelajuan tetap selalunya tidak.",
            "Perbezaan harga itu nyata — unit kelajuan tetap biasanya beberapa ratus ringgit lebih murah untuk kapasiti yang sama, dan itulah cara jujur untuk membingkai keputusan ini.",
          ],
        },
      ],
      zh: [
        {
          heading: "原理，好好讲一遍",
          paragraphs: [
            "定频压缩机只有两种状态：全速运转，或者停。要把房间稳在 24 度，它一直跑到温控器满足、停掉，等房间回升大约一度再启动。一个晚上就是几十次启停。",
            "变频压缩机的转速是可变的。它启动，然后降到与当前热负荷匹配的输出 —— 往往低得惊人。它不是开开关关，而是调节，大部分寿命都跑在大概三分之一的能力上，把温度压得几乎一条直线。",
            "两个结果直接跟着来。第一是舒适：没有忽冷忽热。第二是效率：压缩机低速运转时，每单位制冷量比全速运转更省，而定频机那一下启动电流（是运行电流的好几倍）完全消失了。",
          ],
        },
        {
          heading: "省下来的电到底从哪来",
          paragraphs: [
            "省电并不是一天里平均分布的。变频的优势在部分负荷时最大 —— 卧室整夜的大部分时间都是部分负荷，而炎热下午开着门的客厅，恰恰是最少的部分负荷。",
            "如果您的机器每晚跑八小时、头一小时就达到设定温度，变频会有七个小时在调节，省得实实在在。如果您的机器只跑四小时而且从来没真正凉下来，那这几个小时它几乎都在满输出，节省就趋近于零。",
            "这就是为什么「我能省多少」这个问题的老实答案是一个区间，不是一个数字。谁不先问您怎么用这个房间、就报您一个固定百分比，那是在卖东西，不是给建议。",
          ],
          table: {
            head: ["房间怎么用", "变频优势", "原因"],
            rows: [
              ["整夜开机，很快达到设定温度", "最大", "大部分时间在低输出下调频"],
              ["傍晚，一小时内降到设定温度", "中等", "一部分时间调频，一部分满输出"],
              ["下午，门常开，始终达不到设定温度", "很小或没有", "两种机型都接近满输出"],
            ],
          }
        },
        {
          heading: "比账单更重要的那个理由",
          paragraphs: [
            "温度稳定是被低估的部分。定频机会过冲 —— 它一直制冷到温控器叫停，那时房间已经低于设定值，然后再飘回来。在马来西亚的湿度下，这个循环还意味着盘管有一部分时间是温的、湿的 —— 而那正是生物膜的机会。",
            "温和调节的变频机让盘管保持冷、风量保持稳，除湿更连续。客户的感受是房间干爽、均匀，而不是「先冷后黏」。这是实实在在的差别，而只比购买价的人恰恰会漏掉它。",
            "第二个理由是压缩机寿命。一晚启停五十次的压缩机，磨损来自启动电流和润滑油的迁移。低速连续运转的压缩机两样都没有。这也是能干的卧室里变频机往往更耐用的部分原因。",
          ],
        },
        {
          heading: "变频修不好的那些事",
          paragraphs: [
            "它救不了超配的机器。变频对「稍微偏大」的容忍比定频好，因为可以降速而不是启停；但大两档的超配依然会短循环，或者一直跑在最低输出、却从来没有真正除湿。",
            "它也救不了配小了的机器 —— 而这才是更容易犯的错。房间需要 12,000 BTU，您装了一台 9,000 BTU 的变频机，它会整晚跑在最大输出，而那恰好是它效率最低的状态。您付了变频的溢价，却一点好处都没拿到。",
            "它也扛不住糟糕的安装。没抽干净真空、或者照表而不按重量充注的系统，不管压缩机是什么类型都会表现不佳。安装质量比那个变频标更重要 —— 贵机器配便宜安装，比便宜机器配好安装更糟。",
          ],
        },
        {
          heading: "柜台上没人提的维修那一面",
          paragraphs: [
            "变频机有一块变频板 —— 把固定电源转成可变频率的电子部件。它是贵件，通常在几百令吉这个量级，而且是过了保修期的机器上比较常见的故障之一。",
            "定频机换成了电容和接触器。两样都便宜，两样都能二十分钟换好。所以总拥有成本这笔账并不只是电费：它是省下的电，对上第六、七年更高的一笔预期维修费。",
            "这不代表变频不值得买。它代表这个决定比营销说的更接近平衡点 —— 而如果您买的机器一天只跑两小时，定频并不是他们说的那种不理性选择。",
          ],
        },
        {
          heading: "针对您自己的房间怎么决定",
          paragraphs: [
            "房间一天用超过六小时、而且大多数日子都这样，买变频。占空比够高，舒适和省钱两个好处都落得到。",
            "房间一天用不到三小时，变频的溢价要好几年才回本，一台装得好的定频是站得住的选择 —— 前提是您接受温度波动。",
            "房间是每晚都用的卧室，买变频，并且务必配对匹数，因为这正是「调节」这个特性最值钱的场景。房间是客房，就买一个匹数对的，别再纠结那个标。",
          ],
        },
        {
          heading: "该看标签上的什么，而不是那个标",
          paragraphs: [
            "「变频还是定频」是最吵的问题，却不是最重要的问题。真正重要的数字是 MEPS 能效标签上的那两个 —— 星级和 CSPF 值。在轻度使用的房间里，一台五星定频的运行成本可以打赢一台二星变频。",
            "核对铭牌上的额定制冷量（BTU/小时）与您的房间是否匹配，而不是看匹数标签。核对以瓦特计的输入功率，因为那才是您付的钱。核对冷媒种类，因为它决定了将来的保养牵扯什么。",
            "还要核对是谁来装。箱子上的任何一个数字，都扛不住一次跳过抽真空、复用腐蚀管路、或者管径配错的安装。那个标是该最后决定的事，不是第一件。",
          ],
        },
        {
          heading: "在展示厅花三十秒就能分辨",
          paragraphs: [
            "分辨变频和定频，不需要翻说明书，也不需要相信展示机上的贴纸。下面四项检查半分钟就够，其中任何一项都能定案。",
          ],
          bullets: [
            "铭牌上的额定输入写成一个区间，例如 0.30–1.20 kW；定频机只写一个数字。",
            "型号代码里通常带 IN、INV，或该品牌用于变频系列的系列名。",
            "请对方给出年耗电量（kWh）：变频机会公布，定频机通常没有。",
            "价差是真的 —— 同匹数下定频机通常便宜几百令吉，这才是诚实的比较方式。",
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
        question: "Will an inverter pay for itself in a bedroom used eight hours a night?",
        answer: "On eight hours a night, the difference is usually a few ringgit a month — real, but not a reason on its own. The stronger case is comfort: an inverter holds the setpoint instead of cycling, so the room stays at temperature instead of drifting between cool and warm.",
      },
      {
        question: "Do inverters fail more often than fixed-speed units?",
        answer: "Their control boards are the part that fails, and a board costs more than a capacitor. Set against that, fixed-speed units draw higher starting current and run the compressor flat out, which is its own wear. Neither is fragile; both die early from a coil that is never washed.",
      },
      {
        question: "Can I put an inverter unit on the old wiring and old pipework?",
        answer: "Usually yes on the wiring if the circuit is sound and dedicated, but the pipework matters more: an inverter system is more sensitive to moisture and to the wrong charge for the run length. If the old line set has been open, replace it rather than flush and hope.",
      },
      {
        question: "Does an inverter still save money if the room is used two hours a night?",
        answer:
          "Barely. The saving comes from running slowly for long periods; a short evening session is mostly pull-down, where the inverter has no advantage. Size and insulation matter more at that usage.",
      },
      {
        question: "Are inverter units more expensive to repair?",
        answer:
          "The board is, and that is the part that fails most. A non-inverter is simpler to diagnose and cheaper to fix, which is worth weighing against the running cost if the unit is in a rental.",
      },
    ],
    ms: [
      {
        question: "Adakah inverter akan berbaloi di bilik tidur yang digunakan lapan jam semalam?",
        answer: "Pada lapan jam semalam, perbezaannya biasanya beberapa ringgit sebulan — nyata, tetapi bukan alasan tersendiri. Hujah yang lebih kuat ialah keselesaan: inverter mengekalkan suhu yang ditetapkan dan bukan berulang-alik, jadi bilik kekal pada suhu itu dan tidak terapung antara sejuk dan suam.",
      },
      {
        question: "Adakah inverter lebih kerap rosak daripada unit kelajuan tetap?",
        answer: "Papan kawalannya ialah bahagian yang rosak, dan papan lebih mahal daripada kapasitor. Sebaliknya, unit kelajuan tetap menarik arus mula lebih tinggi dan menjalankan kompressor pada tahap penuh, yang juga satu bentuk kehausan. Kedua-duanya tidak rapuh; kedua-duanya mati awal kerana gegelung yang tidak pernah dicuci.",
      },
      {
        question: "Bolehkah saya pasang unit inverter pada pendawaian dan paip lama?",
        answer: "Selalunya boleh pada pendawaian jika litar itu sihat dan khusus, tetapi paip lebih penting: sistem inverter lebih sensitif terhadap kelembapan dan terhadap cas yang salah untuk panjang laluan. Jika set paip lama pernah terdedah, gantikan dan bukan bilas lalu berharap.",
      },
      {
        question: "Adakah inverter masih menjimatkan jika bilik digunakan dua jam semalam?",
        answer:
          "Hampir tidak. Penjimatan datang dari berjalan perlahan untuk tempoh panjang; sesi petang yang singkat kebanyakannya tarikan, di mana inverter tiada kelebihan. Saiz dan penebatan lebih penting pada penggunaan itu.",
      },
      {
        question: "Adakah unit inverter lebih mahal untuk dibaiki?",
        answer:
          "Papannya ya, dan itulah bahagian yang paling kerap rosak. Unit bukan inverter lebih mudah didiagnosis dan lebih murah dibaiki, yang wajar ditimbang dengan kos operasi jika unit di rumah sewa.",
      },
    ],
    zh: [
      {
        question: "卧室每晚开八小时，变频机回得了本吗？",
        answer: "每晚八小时，差额通常是一个月几令吉 —— 真实，但不足以单独成为理由。更站得住脚的是舒适度：变频机是维持设定温度，而不是反复启停，房间不会在「冷」和「温」之间来回漂。",
      },
      {
        question: "变频机比定频机更容易坏吗？",
        answer: "坏的是控制板，而电板比电容贵。反过来，定频机启动电流更大、压缩机全速运转，本身也是一种磨损。两者都不脆弱；两者的早死原因都是从来不洗的盘管。",
      },
      {
        question: "旧的线路和旧管路能装变频机吗？",
        answer: "线路只要回路健康且独立，通常可以；管路更关键：变频系统对水汽和「按管长该有的冷媒量」更敏感。旧管路如果曾经敞开过，换掉，不要冲一冲然后指望它。",
      },
      {
        question: "每晚只用两小时，变频还省吗？",
        answer:
          "几乎不省。省电来自长时间低速运行；一个短短的晚上主要是拉低温度的过程，变频在那时没有优势。这种用法下，匹数和隔热更关键。",
      },
      {
        question: "变频机的维修更贵吗？",
        answer:
          "主板更贵，而那正是最常坏的部件。定频机诊断简单、维修便宜；如果机器在出租房里，这一点值得和电费一起算。",
      },
    ],
  },
  },
  {
    slug: "aircond-maintenance-checklist",
    categoryKey: "maintenance",
    category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
    title: {
      en: "The 12-point air-cond checklist a real service should cover",
      ms: "Senarai semak 12 perkara yang servis aircond sebenar patut liputi",
      zh: "一次真正的保养该覆盖的 12 项检查",
    },
    excerpt: {
      en: "Most service quotes are one line: \"general servicing\". Here is the full list, so you can ask which items you are actually paying for.",
      ms: "Kebanyakan sebut harga servis hanya satu baris: \"servis am\". Ini senarai penuhnya, supaya anda boleh tanya item mana yang anda benar-benar bayar.",
      zh: "大多数保养报价只有一行字：「常规保养」。这是完整清单，让您能问清楚自己到底在为哪几项付钱。",
    },
    date: "2026-12-01",
    readingMinutes: 6,
    image: {
      src: "/blog/aircond-maintenance-checklist.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A blank checklist on a clipboard beside a washed filter drying on a cloth",
        ms: "Senarai semak kosong di atas papan klip di sebelah penapis yang dicuci sedang kering",
        zh: "夹板上空白核对清单，旁边是洗好正在晾的滤网",
      },
    },
    body: {
      en: [
        {
          heading: "Why the checklist matters more than the price",
          paragraphs: [
            "Two companies quote RM 99 for a wall unit. One spends an hour and does twelve things. The other spends twenty minutes, washes the filter and wipes the casing. Both call it 'general servicing' and both are technically telling the truth, because the term has no agreed meaning.",
            "The checklist below is what we mean by a service. It is not a marketing claim — it is the actual sequence, and you can hold us to it. Use it to interrogate any other quote: ask which of these twelve are included, and watch which ones get skipped in the answer.",
          ],
        },
        {
          heading: "The four you can do yourself",
          paragraphs: [
            "One: filters. Wash every two to four weeks, dry bone-dry before refitting. This is the single highest-return maintenance action available and it costs nothing. A damp filter is worse than no filter for a day, because it feeds the growth you are trying to prevent.",
            "Two: outdoor unit clearance. Make sure nothing is stacked against the condenser and that the fan can throw air freely. A unit boxed in by stored boxes loses capacity quietly.",
            "Three: the drain outlet. Find where the condensate leaves the building and check it drips when the unit runs. If it stops dripping while the unit is running, the drain is already partially blocked and you have caught it early.",
            "Four: the remote. Confirm the mode, the fan speed, and that the timer is not set to something you forgot about. A surprising share of 'not cold' calls are a remote in Dry mode.",
          ],
        },
        {
          heading: "The eight that need a technician",
          paragraphs: [
            "Five: blower housing brushed and vacuumed. The squirrel-cage wheel picks up a film on every blade; when it thickens the airflow drops by a third while the unit still sounds normal.",
            "Six: accessible coil face cleaned with a coil-safe product. Aggressive alkaline or acid cleaners strip the blue hydrophilic coating and cause the corrosion people later blame on 'chemical washing'.",
            "Seven: drain pan and drain hose flushed under pressure. Not poked with a wire — flushed. A partially cleared drain returns within weeks.",
            "Eight: drain fall checked. A hose that sags traps water and eventually backs up into the ceiling.",
            "Nine: supply and return air temperatures measured. This is the only objective proof that the clean achieved anything. If the numbers are not on your job sheet, ask for them.",
            "Ten: gas pressure read and recorded against ambient temperature. Recording it matters more than reading it — next visit's reading is what tells you whether the system is slowly leaking.",
            "Eleven: capacitor value and running current checked. A capacitor drifting out of tolerance is the most common cause of a compressor that will not start, and it costs almost nothing to replace before it takes the compressor with it.",
            "Twelve: electrical terminals inspected for heat discolouration and tightened. Loose terminals are a fire risk and a very common cause of 'tripping' calls.",
          ],
        },
        {
          heading: "What is deliberately not on the list",
          paragraphs: [
            "Refrigerant top-up. A sealed system does not consume gas. If yours is low, gas has escaped and there is a leak to find. Any service that 'tops up' as standard is either masking a leak or charging you for something you should not need.",
            "Replacement parts. Parts should be quoted separately and only after something has been measured as out of specification. A service that arrives with a list of parts to replace before looking at the machine is a sales visit.",
            "A chemical wash. That is a different job at a different price, and it is not a maintenance item — it is condition-based. If your unit needs one, we will say so and quote it; we will not bundle it silently into a service price.",
          ],
        },
        {
          heading: "What the job sheet should look like",
          paragraphs: [
            "A proper service leaves a record: the date, the unit, the temperatures measured, the pressure read, the capacitor value, what was cleaned, and anything observed that is starting to fail.",
            "The record is not bureaucracy. It is what turns 'the air-cond keeps breaking' into a decision. Three years of readings showing pressure drifting down is a leak worth finding; a single low reading is a guess. Three visits recording the same capacitor at the edge of tolerance is a part to replace.",
            "Ask for it. A company that cannot produce a per-unit record is not tracking your equipment, and the value you are getting from them is a surface clean rather than maintenance.",
          ],
        },
        {
          heading: "How often, for a normal home",
          paragraphs: [
            "Bedroom unit, eight hours a night: service every six months. Living room used at weekends: every six to nine months. Ground floor facing a road, or a home with pets: every four months. Commercial unit running twelve hours a day: quarterly, minimum.",
            "The chemical wash sits outside that schedule entirely because it depends on condition, not time. A unit washed twelve months ago that still smells clean does not need another wash; one washed six months ago that already smells does.",
            "And the filter cleaning sits inside it every two to four weeks, because it is the one item that changes how fast everything else degrades.",
          ],
        },
        {
          heading: "The schedule, written down",
          paragraphs: [
            "A checklist with no dates is a wish. This is the same list arranged by when it happens, for an ordinary Klang Valley home with two or three units running overnight. Print it, stick it inside a cupboard door, and the argument about whether the unit is due disappears.",
          ],
          table: {
            head: ["When", "What", "Who does it"],
            rows: [
              ["Every 3–4 weeks", "Take out and rinse the two filter screens", "You"],
              ["Every month", "Wipe the louvre and check for water in the drain pan", "You"],
              ["Every 4–6 months", "Basic service: blower, pan, drain flush, airflow check", "Technician"],
              ["Once a year", "Chemical wash of the coil, including the blower wheel", "Technician"],
              ["Once a year", "Rinse the outdoor condenser coil and clear the fins", "Technician"],
              ["On moving in", "Full wash and a drain test before you use the unit", "Technician"],
            ],
          },
        },
      ],
      ms: [
        {
          heading: "Mengapa senarai semak lebih penting daripada harga",
          paragraphs: [
            "Dua syarikat menyebut RM 99 untuk satu unit dinding. Satu menghabiskan sejam dan melakukan dua belas perkara. Satu lagi menghabiskan dua puluh minit, membasuh penapis dan mengelap selongsong. Kedua-duanya memanggilnya 'servis am' dan kedua-duanya secara teknikal bercakap benar, kerana istilah itu tiada maksud yang dipersetujui.",
            "Senarai semak di bawah ialah apa yang kami maksudkan dengan servis. Ia bukan dakwaan pemasaran — ia urutan sebenar, dan anda boleh pegang kami padanya. Gunakannya untuk menyoal mana-mana sebut harga lain: tanya dua belas yang mana termasuk, dan perhatikan yang mana dilangkau dalam jawapannya.",
          ],
        },
        {
          heading: "Empat yang anda boleh buat sendiri",
          paragraphs: [
            "Satu: penapis. Basuh setiap dua hingga empat minggu, keringkan sepenuhnya sebelum dipasang semula. Ini tindakan penyelenggaraan dengan pulangan tertinggi dan ia tidak memerlukan kos. Penapis lembap lebih buruk daripada tiada penapis selama sehari, kerana ia menyuburkan pertumbuhan yang anda cuba halang.",
            "Dua: ruang unit luaran. Pastikan tiada apa-apa ditimbun pada kondenser dan kipas boleh membuang udara dengan bebas. Unit yang terkurung oleh kotak simpanan kehilangan kapasiti secara senyap.",
            "Tiga: alur keluar saliran. Cari di mana kondensat keluar dari bangunan dan periksa ia menitis apabila unit beroperasi. Jika ia berhenti menitis sedangkan unit beroperasi, saliran sudah tersumbat separa dan anda telah menangkapnya awal.",
            "Empat: alat kawalan. Sahkan mod, kelajuan kipas, dan pemasa tidak ditetapkan kepada sesuatu yang anda terlupa. Sebahagian besar panggilan 'tak sejuk' ialah alat kawalan dalam mod Dry.",
          ],
        },
        {
          heading: "Lapan yang memerlukan juruteknik",
          paragraphs: [
            "Lima: perumahan blower diberus dan divakum. Roda sangkar tupai mengumpul lapisan pada setiap bilah; apabila ia menebal, aliran udara jatuh satu pertiga sementara unit masih berbunyi normal.",
            "Enam: muka gegelung yang boleh dicapai dicuci dengan produk selamat gegelung. Pencuci alkali atau asid yang keras menanggalkan salutan hidrofilik biru dan menyebabkan kakisan yang kemudiannya orang salahkan pada 'cucian kimia'.",
            "Tujuh: dulang dan hos saliran dibilas di bawah tekanan. Bukan dicucuk dengan wayar — dibilas. Saliran yang dibersihkan separa akan kembali dalam beberapa minggu.",
            "Lapan: kecondongan saliran diperiksa. Hos yang melendut memerangkap air dan akhirnya melimpah ke siling.",
            "Sembilan: suhu udara masuk dan keluar diukur. Ini satu-satunya bukti objektif bahawa cucian mencapai sesuatu. Jika angka itu tiada pada helaian kerja anda, minta.",
            "Sepuluh: tekanan gas dibaca dan dicatat berbanding suhu persekitaran. Mencatat lebih penting daripada membaca — bacaan lawatan seterusnya yang memberitahu anda sama ada sistem perlahan-lahan bocor.",
            "Sebelas: nilai kapasitor dan arus berjalan diperiksa. Kapasitor yang melencong keluar toleransi ialah punca paling biasa kompressor tidak mahu bermula, dan ia hampir tidak memerlukan kos untuk diganti sebelum ia membawa kompressor bersamanya.",
            "Dua belas: terminal elektrik diperiksa untuk perubahan warna haba dan diketatkan. Terminal longgar ialah risiko kebakaran dan punca sangat biasa panggilan 'trip'.",
          ],
        },
        {
          heading: "Apa yang sengaja tiada dalam senarai",
          paragraphs: [
            "Tambahan refrigeran. Sistem tertutup tidak menggunakan gas. Jika unit anda rendah, gas telah terlepas dan ada kebocoran untuk dicari. Mana-mana servis yang 'menambah gas' secara standard sama ada menutup kebocoran atau mengenakan bayaran untuk sesuatu yang tidak sepatutnya anda perlukan.",
            "Alat ganti. Alat ganti patut disebut harga berasingan dan hanya selepas sesuatu diukur sebagai luar spesifikasi. Servis yang tiba dengan senarai alat ganti untuk diganti sebelum melihat mesin ialah lawatan jualan.",
            "Cucian kimia. Itu kerja berbeza pada harga berbeza, dan ia bukan item penyelenggaraan — ia berdasarkan keadaan. Jika unit anda memerlukannya, kami akan berkata begitu dan menyebut harganya; kami tidak akan menggabungkannya secara senyap ke dalam harga servis.",
          ],
        },
        {
          heading: "Rupa helaian kerja yang betul",
          paragraphs: [
            "Servis yang betul meninggalkan rekod: tarikh, unit, suhu yang diukur, tekanan yang dibaca, nilai kapasitor, apa yang dicuci, dan apa-apa yang diperhatikan mula rosak.",
            "Rekod itu bukan birokrasi. Ia yang menukar 'aircond selalu rosak' kepada satu keputusan. Tiga tahun bacaan menunjukkan tekanan menurun ialah kebocoran yang wajar dicari; satu bacaan rendah ialah tekaan. Tiga lawatan mencatat kapasitor yang sama pada pinggir toleransi ialah alat ganti untuk diganti.",
            "Mintalah. Syarikat yang tidak dapat mengeluarkan rekod setiap unit tidak menjejaki peralatan anda, dan nilai yang anda dapat daripada mereka ialah cucian permukaan dan bukan penyelenggaraan.",
          ],
        },
        {
          heading: "Berapa kerap, untuk rumah biasa",
          paragraphs: [
            "Unit bilik tidur, lapan jam semalam: servis setiap enam bulan. Ruang tamu digunakan pada hujung minggu: setiap enam hingga sembilan bulan. Tingkat bawah menghadap jalan, atau rumah dengan haiwan peliharaan: setiap empat bulan. Unit komersial beroperasi dua belas jam sehari: setiap suku tahun, minimum.",
            "Cucian kimia berada di luar jadual itu sepenuhnya kerana ia bergantung pada keadaan, bukan masa. Unit yang dicuci dua belas bulan lalu dan masih berbau bersih tidak perlu cucian lagi; yang dicuci enam bulan lalu dan sudah berbau, perlu.",
            "Dan pembersihan penapis berada di dalamnya setiap dua hingga empat minggu, kerana ia satu-satunya item yang mengubah berapa cepat segala-gala yang lain merosot.",
          ],
        },
        {
          heading: "Jadualnya, ditulis dengan jelas",
          paragraphs: [
            "Senarai semak tanpa tarikh hanyalah harapan. Ini senarai yang sama, disusun mengikut bila ia berlaku, untuk rumah biasa di Lembah Klang dengan dua atau tiga unit berjalan sepanjang malam. Cetak, lekatkan di dalam pintu almari, dan pertengkaran tentang sama ada unit sudah tiba masanya akan hilang.",
          ],
          table: {
            head: ["Bila", "Apa", "Siapa buat"],
            rows: [
              ["Setiap 3–4 minggu", "Tanggalkan dan bilas dua penapis", "Anda"],
              ["Setiap bulan", "Lap louvre dan periksa air dalam dulang saliran", "Anda"],
              ["Setiap 4–6 bulan", "Servis asas: blower, dulang, kumbahan saliran, semakan aliran udara", "Juruteknik"],
              ["Sekali setahun", "Cucian kimia gegelung, termasuk roda blower", "Juruteknik"],
              ["Sekali setahun", "Bilas gegelung kondenser luar dan bersihkan sirip", "Juruteknik"],
              ["Semasa masuk rumah baharu", "Cucian penuh dan ujian saliran sebelum digunakan", "Juruteknik"],
            ],
          },
        },
      ],
      zh: [
        {
          heading: "为什么清单比价钱更重要",
          paragraphs: [
            "两家公司对一台壁挂机都报 RM 99。一家花一小时做十二件事；另一家花二十分钟，洗个滤网、擦个外壳。两家都叫它「常规保养」，而两家在技术上都没有说谎 —— 因为这个说法根本没有公认的含义。",
            "下面这份清单就是我们说的「保养」。它不是营销话术，是实际的操作顺序，您可以拿它来追究我们。也请您用它去盘问别的报价：问这十二项里包含哪几项，然后看回答里哪些被跳过了。",
          ],
        },
        {
          heading: "您可以自己做的四项",
          paragraphs: [
            "一、滤网。每两到四周清洗一次，装回前彻底晾干。这是回报最高的保养动作，而且不花钱。潮湿的滤网在那一天里比没有滤网更糟，因为它正好喂饱您想阻止的那些生物膜。",
            "二、室外机周围的空间。确认冷凝器前面没有堆东西、风扇能顺畅排风。被储物箱围死的机器会悄悄掉制冷量。",
            "三、排水出口。找到冷凝水离开建筑的那个点，开机时看它有没有在滴。如果机器在转、它却不滴了，说明排水已经半堵，而您发现得早。",
            "四、遥控器。确认模式、风速，以及定时器没被设成您已经忘了的东西。「不够冷」的电话里，相当一部分是遥控器停在除湿（Dry）模式。",
          ],
        },
        {
          heading: "需要技师做的八项",
          paragraphs: [
            "五、风轮腔体刷洗并吸尘。离心风叶每一片都会积一层膜；膜一厚，风量掉三分之一，而机器听起来还是正常。",
            "六、可触及的盘管表面用对盘管安全的产品清洗。强碱或强酸清洁剂会把蓝色亲水涂层洗掉，造成后来被人们归咎于「化学清洗」的那种腐蚀。",
            "七、接水盘与排水软管带压冲洗。不是拿铁丝捅一捅 —— 是冲洗。半通的排水几周内就回来。",
            "八、排水坡度检查。下垂的软管会积水，最后倒灌进天花板。",
            "九、测量送风与回风温度。这是证明这次清洗确实起了作用的唯一客观证据。工单上没有这两个数，就跟他要。",
            "十、对照环境温度读取并记录冷媒压力。记录比读取更重要 —— 是下一次的读数告诉您系统是不是在慢慢漏。",
            "十一、检查电容容量与运行电流。电容漂出容差是压缩机不启动最常见的原因，而在它把压缩机一起带走之前换掉，几乎不花钱。",
            "十二、检查电气端子有无过热变色并紧固。端子松动是火灾风险，也是「跳闸」电话非常常见的成因。",
          ],
        },
        {
          heading: "清单上故意没有的三项",
          paragraphs: [
            "补冷媒。密封系统不消耗冷媒。您家的偏低，就是漏了、有漏点要找。任何把「补气」当作标准动作的保养，要么在掩盖一个漏点，要么在收您本不该需要的钱。",
            "更换零件。零件应该单独报价，而且只在某样东西被测出超出规格之后。一场保养要是还没看机器就先拿出一张待换零件单，那是销售拜访。",
            "化学清洗。那是另一项工作、另一个价钱，而且它不是保养项目 —— 它按状况触发。您的机器需要，我们会告诉您并报价；我们不会把它悄悄包进保养价里。",
          ],
        },
        {
          heading: "工单应该长什么样",
          paragraphs: [
            "一次做对的保养会留下记录：日期、机号、测得的温度、读取的压力、电容值、洗了什么，以及任何观察到「开始不行了」的地方。",
            "这份记录不是官僚主义。正是它把「空调老是坏」变成一个决定。三年的读数显示压力一路下滑，那是一个值得去找的漏点；单次读数偏低，那只是猜。三次上门都记录同一个电容处在容差边缘，那是一个该换的零件。",
            "跟他要。拿不出按台机记录的公司，并没有在追踪您的设备 —— 您从他们那里拿到的价值是一次表面清洗，而不是保养。",
          ],
        },
        {
          heading: "普通住家，多久一次",
          paragraphs: [
            "卧室机，每晚八小时：每六个月保养一次。周末才用的客厅：每六到九个月。临街的底层单位、或养宠物的家庭：每四个月。每天运转十二小时的商用机：最低每季度一次。",
            "化学清洗完全在这个排期之外，因为它取决于状况而不是时间。一年前洗过、现在闻起来还是干净的，不需要再洗；半年前洗过、现在已经有味儿的，需要。",
            "而滤网清洁每两到四周就在这个排期之内，因为它是唯一一项会改变「其他一切退化得多快」的动作。",
          ],
        },
        {
          heading: "把时间表写下来",
          paragraphs: [
            "没有日期的清单只是愿望。这是同一份清单，按「什么时候做」排好，对象是巴生谷一户普通人家，两台到三台机器整夜运转。印出来贴在柜门内侧，关于「该不该洗了」的争论就消失了。",
          ],
          table: {
            head: ["什么时候", "做什么", "谁做"],
            rows: [
              ["每 3–4 周", "拆下两张滤网冲洗", "您自己"],
              ["每月", "擦导风板，看接水盘有没有积水", "您自己"],
              ["每 4–6 个月", "基本保养：风轮、接水盘、疏通排水、检查风量", "技师"],
              ["每年一次", "盘管化学清洗，含风轮", "技师"],
              ["每年一次", "冲洗室外冷凝器盘管、清理翅片", "技师"],
              ["入伙时", "全面清洗并做排水测试，之后才开始使用", "技师"],
            ],
          },
        },
      ],
    },
    related: {
      services: ["servicing", "maintenance"],
      problems: ["weakAirflow", "badSmell"],
    },
  faqs: {
    en: [
      {
        question: "If I clean the filters diligently, can I skip the yearly wash?",
        answer: "No, and this is the most expensive misunderstanding on the page. Filters catch the coarse dust; the coil and the blower wheel collect the fine film that passes through them. A unit with spotless filters and a never-washed coil is exactly the unit that fails at year six.",
      },
      {
        question: "Do I need a chemical wash if I have a contract that services every quarter?",
        answer: "Servicing and washing are different jobs, so yes. A quarterly basic service keeps the drain and the blower clean and the airflow honest; the yearly wash removes the bonded film from the coil that a service does not touch. If your contract says the wash is included, check that it names the blower wheel too.",
      },
      {
        question: "What should I do before moving into a second-hand home?",
        answer: "Wash both units before you sleep in the room — smell is the usual inheritance, not just dust — and ask for a drain test while the technician is there. It costs one visit and settles whether the drainage was done properly by whoever installed it.",
      },
      {
        question: "How long should a full checklist take on one wall unit?",
        answer:
          "Forty-five minutes to an hour for a proper service, longer for a wash. Anything under twenty minutes is a filter and a wipe, whatever the checklist says.",
      },
      {
        question: "Which items can I tick myself between visits?",
        answer:
          "Filters, the drain pan inspection, the outdoor unit's clearance and a listen at start-up. The rest needs the casing off, and that is where a checklist becomes a service.",
      },
    ],
    ms: [
      {
        question: "Jika saya rajin mencuci penapis, bolehkah saya langkau cucian tahunan?",
        answer: "Tidak, dan inilah salah faham paling mahal di halaman ini. Penapis menangkap habuk kasar; gegelung dan roda blower mengumpul filem halus yang melepasinya. Unit dengan penapis bersih tetapi gegelung yang tidak pernah dicuci ialah unit yang gagal pada tahun keenam.",
      },
      {
        question: "Perlukah cucian kimia jika saya ada kontrak servis setiap suku tahun?",
        answer: "Servis dan cucian ialah kerja berbeza, jadi ya. Servis asas setiap suku tahun menjaga saliran dan blower serta aliran udara yang jujur; cucian tahunan membuang filem yang melekat pada gegelung dan tidak disentuh oleh servis. Jika kontrak anda menyatakan cucian termasuk, pastikan ia menyebut roda blower juga.",
      },
      {
        question: "Apa yang perlu saya buat sebelum masuk rumah terpakai?",
        answer: "Cuci kedua-dua unit sebelum anda tidur di bilik itu — bau ialah warisan biasa, bukan sekadar habuk — dan minta ujian saliran semasa juruteknik ada. Ia berharga satu lawatan dan menyelesaikan persoalan sama ada saliran dibuat dengan betul oleh pemasang asal.",
      },
      {
        question: "Berapa lama senarai semak penuh untuk satu unit dinding?",
        answer:
          "Empat puluh lima minit hingga sejam untuk servis yang betul, lebih lama untuk cucian. Apa-apa di bawah dua puluh minit ialah penapis dan lap, apa pun kata senarai semak.",
      },
      {
        question: "Item mana yang boleh saya tanda sendiri antara lawatan?",
        answer:
          "Penapis, pemeriksaan dulang saliran, ruang unit luar dan mendengar ketika mula. Selebihnya memerlukan selongsong dibuka, dan di situlah senarai semak menjadi servis.",
      },
    ],
    zh: [
      {
        question: "滤网洗得勤，可以省掉一年一次的清洗吗？",
        answer: "不行，这也是本页最贵的误解。滤网拦的是粗尘；盘管和风轮积的是穿过滤网的细微黏膜。滤网崭新、盘管从没洗过的机器，正是第六年出问题的机器。",
      },
      {
        question: "我签了每季保养的合约，还需要化学清洗吗？",
        answer: "保养和清洗是两份不同的工，所以需要。每季的基本保养让排水、风轮和风量保持正常；年度清洗清掉的是黏在盘管上、保养碰不到的那层膜。如果合约写着含清洗，请确认它有没有写明含风轮。",
      },
      {
        question: "搬进二手屋之前该做什么？",
        answer: "先洗再睡 —— 二手屋继承下来的通常是气味，不只是灰尘 —— 并趁技师在场做一次排水测试。这只是一趟上门的钱，却能一次弄清楚上一手到底有没有把排水做好。",
      },
      {
        question: "一台壁挂机照清单做完该花多久？",
        answer:
          "正规保养四十五分钟到一小时，清洗更久。二十分钟以内的，不管清单怎么写，都只是洗滤网加擦拭。",
      },
      {
        question: "两次上门之间哪些项我可以自己打勾？",
        answer:
          "滤网、看接水盘、室外机周围留空、开机听声音。其余都要拆外壳，而拆外壳之后，清单才真的变成一次保养。",
      },
    ],
  },
  },
  {
    slug: "aircond-gas-topup-myths",
    categoryKey: "technical",
    category: { en: "Technical", ms: "Teknikal", zh: "技术" },
    title: {
      en: "Five things you have been told about air-cond gas that are not true",
      ms: "Lima perkara yang anda diberitahu tentang gas aircond yang tidak benar",
      zh: "关于空调冷媒，您被误导过的五件事",
    },
    excerpt: {
      en: "\"Gas runs out like petrol\" is the single most expensive myth in this trade. Here are five, what is actually true, and what it costs you to believe them.",
      ms: "\"Gas habis seperti petrol\" ialah mitos paling mahal dalam bidang ini. Ini lima daripadanya, apa yang sebenarnya benar, dan berapa kosnya untuk mempercayainya.",
      zh: "「冷媒像汽油一样会用完」是这个行业里最贵的一句假话。这是五条、真正的说法，以及相信它们要付多少钱。",
    },
    date: "2026-12-01",
    readingMinutes: 6,
    image: {
      src: "/blog/aircond-gas-topup-myths.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "Manifold gauges with blue and red hoses connected to an outdoor unit service valve",
        ms: "Tolok manifold dengan hos biru dan merah disambung ke injap servis unit luaran",
        zh: "蓝红两条软管的岐管压力表接在室外机检修阀上",
      },
    },
    body: {
      en: [
        {
          heading: "Myth one: gas runs out and needs topping up like fuel",
          paragraphs: [
            "This is the foundation myth, and everything else on this page follows from it. A split air-cond is a sealed circuit. The refrigerant is not consumed by operation — it circulates, changes state, and returns. A system that was charged correctly at installation should still hold that exact charge fifteen years later.",
            "So when a technician says your gas is low, the accurate statement is that your system has a leak. That is a different problem with a different fix, and topping up treats the symptom rather than the cause.",
            "Why does the myth persist? Because topping up works, briefly. The pressure reads correct, the unit cools, the customer is happy. Then the same gas leaks out over three to twelve months and the same call happens again.",
          ],
        },
        {
          heading: "Myth two: you should top up every year as maintenance",
          paragraphs: [
            "A unit that needs gas every year is a unit with an unrepaired leak. If a company schedules you for an annual top-up, they have made a leak into a subscription.",
            "The arithmetic is worth doing. Assume a top-up every year at a typical rate. Over five years that is five top-ups and still a leaking system, and the compressor has been running with progressively less refrigerant and less oil return for part of every year — which shortens its life.",
            "A leak test costs more than a top-up once. It costs less than five top-ups, and it ends the problem.",
          ],
        },
        {
          heading: "Myth three: adding gas makes the unit colder",
          paragraphs: [
            "Adding gas to a system that already has the correct charge makes it worse, not better. An overcharged system runs higher head pressure, draws more current, and cools less efficiently because the evaporator floods.",
            "This matters because 'top it up and see if it helps' is a common way to end a frustrating visit. If the technician did not measure the pressure first, an improvement you feel afterwards is as likely to be placebo as anything else.",
            "The correct charge is printed on the outdoor unit's rating plate, in grams or kilograms. It is a number, not a feeling. A system should be charged to that number by weight, with the whole charge recovered and weighed back in if there is any doubt.",
          ],
        },
        {
          heading: "Myth four: any gas will do",
          paragraphs: [
            "R22, R410A and R32 are not interchangeable. They operate at different pressures, and R22 systems use mineral oil while the other two use synthetic oil. Putting the wrong refrigerant into a system damages it, and mixing two of them damages it faster.",
            "R410A is a blend, which adds a wrinkle: because its components have different boiling points, a system that has leaked can have its remaining charge drift in composition. That is one reason a partial top-up on a leaking R410A system is worse practice than on a single-component refrigerant.",
            "Check the plate. If a technician cannot tell you which refrigerant your unit takes before quoting, that is information about the technician.",
          ],
        },
        {
          heading: "Myth five: gas is the expensive part, so let us save you money on it",
          paragraphs: [
            "Refrigerant is a modest line item. The expensive parts of an air-cond are the compressor and the inverter board, and the expensive labour is finding a leak in a pipe run inside a wall.",
            "This flips the incentive conversation. A company that sells you gas every year is selling the cheap thing repeatedly. A company that sells you a leak test is selling the expensive thing once. The second is more honest even though the invoice is larger on the day, and it is the one that leaves you with a working system in year three.",
            "Ask the direct question: if you add gas today, where did the old gas go? A technician who can answer that — with a leak test, a pressure reading held over time, or a specific joint — is doing the job. One who changes the subject is not.",
          ],
        },
        {
          heading: "What an honest gas conversation sounds like",
          paragraphs: [
            "It starts with a measurement and the ambient temperature, not a verdict. Pressure alone means little without knowing how hot the day is, because the correct pressure varies with ambient.",
            "It continues with a distinction: is the system undercharged, or is it performing badly for another reason that has nothing to do with gas? A dirty condenser, a failing capacitor, a blocked coil and an undersized unit all produce 'not cold' with perfectly correct gas pressure.",
            "And it ends with a plan, not a transaction. Either the system holds pressure and needs nothing, or it has a leak and there is a test to find it, or the leak is in a component and there is a price to replace it. A top-up should never be the first or only option offered.",
          ],
        },
        {
          heading: "What to say when you are told your gas is low",
          paragraphs: [
            "Say: show me the pressure reading and the ambient temperature. Then ask: is that low enough to mean a leak, or is it within range for today? A competent technician will have both numbers and will be comfortable explaining them.",
            "Then ask what happens if you do nothing. On a genuine slow leak, the honest answer is that performance degrades gradually and the compressor works harder — which is a reason to fix it, not a reason to panic today.",
            "What you should not accept is a top-up with no diagnosis and no record of the reading. That is not gas maintenance. It is a payment for a problem to come back.",
          ],
        },
      {
        heading: "Gas, or not gas: the test that decides",
        paragraphs: [
          "Every conversation about a top-up comes down to one question — is the system short of refrigerant, or is it short of airflow? This table is how the two are told apart, and none of it requires guessing.",
        ],
        table: {
          head: ["What you notice", "Gas is likely?", "The test that decides"],
          rows: [
            ["Weak cooling that has faded over months", "Possibly", "Pressure reading, plus a leak search at the joints"],
            ["Ice on the indoor coil, then a puddle", "Sometimes", "Airflow first — filter and coil — then pressure"],
            ["Cooling fine in the morning, poor at 3pm", "No", "Outdoor unit in sun, or a coil that cannot reject heat"],
            ["Hissing at the flare joints", "Yes", "Soap test or an electronic detector, then a pressure hold"],
            ["One room cold, another warm on one system", "Not usually", "Airflow balance and zone dampers, not gas"],
            ["Never topped up since installation, five years ago", "No", "A sealed system does not consume gas; leave it alone"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Mitos satu: gas habis dan perlu ditambah seperti bahan bakar",
          paragraphs: [
            "Ini mitos asasnya, dan segala-gala di halaman ini mengikut daripadanya. Aircond split ialah litar tertutup. Refrigeran tidak digunakan oleh operasi — ia beredar, bertukar keadaan, dan kembali. Sistem yang diisi dengan betul semasa pemasangan sepatutnya masih memegang cas yang tepat itu lima belas tahun kemudian.",
            "Jadi apabila juruteknik berkata gas anda rendah, kenyataan yang tepat ialah sistem anda ada kebocoran. Itu masalah berbeza dengan penyelesaian berbeza, dan menambah gas merawat gejala bukan puncanya.",
            "Mengapa mitos ini kekal? Kerana menambah gas berkesan, sekejap. Tekanan terbaca betul, unit menyejukkan, pelanggan gembira. Kemudian gas yang sama bocor keluar dalam tiga hingga dua belas bulan dan panggilan yang sama berlaku lagi.",
          ],
        },
        {
          heading: "Mitos dua: anda patut tambah gas setiap tahun sebagai penyelenggaraan",
          paragraphs: [
            "Unit yang memerlukan gas setiap tahun ialah unit dengan kebocoran yang tidak dibaiki. Jika sesebuah syarikat menjadualkan anda untuk tambahan gas tahunan, mereka telah menjadikan kebocoran sebagai langganan.",
            "Aritmetiknya wajar dibuat. Andaikan satu tambahan gas setiap tahun pada kadar biasa. Dalam lima tahun itu lima tambahan dan masih sistem yang bocor, dan kompressor telah berjalan dengan refrigeran yang semakin berkurang dan pemulangan minyak yang kurang untuk sebahagian setiap tahun — yang memendekkan hayatnya.",
            "Ujian kebocoran berharga lebih daripada satu tambahan gas. Ia berharga kurang daripada lima tambahan, dan ia menamatkan masalahnya.",
          ],
        },
        {
          heading: "Mitos tiga: menambah gas membuat unit lebih sejuk",
          paragraphs: [
            "Menambah gas kepada sistem yang sudah mempunyai cas betul menjadikannya lebih buruk, bukan lebih baik. Sistem terlebih isi beroperasi pada tekanan kepala lebih tinggi, menarik arus lebih, dan menyejukkan dengan kurang cekap kerana penyejat dibanjiri.",
            "Ini penting kerana 'tambah gas dan lihat sama ada ia membantu' ialah cara biasa menamatkan lawatan yang mengecewakan. Jika juruteknik tidak mengukur tekanan terlebih dahulu, peningkatan yang anda rasa selepas itu sama mungkin dengan placebo seperti apa-apa lagi.",
            "Cas yang betul tercetak pada plat penarafan unit luaran, dalam gram atau kilogram. Ia angka, bukan perasaan. Sistem patut diisi kepada angka itu mengikut berat, dengan seluruh cas dipulihkan dan ditimbang semula jika ada keraguan.",
          ],
        },
        {
          heading: "Mitos empat: mana-mana gas boleh digunakan",
          paragraphs: [
            "R22, R410A dan R32 tidak boleh ditukar ganti. Ia beroperasi pada tekanan berbeza, dan sistem R22 menggunakan minyak mineral manakala dua yang lain menggunakan minyak sintetik. Memasukkan refrigeran yang salah ke dalam sistem merosakkannya, dan mencampurkan dua daripadanya merosakkannya lebih cepat.",
            "R410A ialah campuran, yang menambah kerutan: kerana komponennya mempunyai takat didih berbeza, sistem yang telah bocor boleh mengalami penyimpangan komposisi pada baki casnya. Itu satu sebab tambahan separa pada sistem R410A yang bocor lebih buruk amalannya berbanding refrigeran satu komponen.",
            "Periksa plat. Jika juruteknik tidak dapat memberitahu refrigeran mana yang unit anda gunakan sebelum menyebut harga, itu maklumat tentang juruteknik itu.",
          ],
        },
        {
          heading: "Mitos lima: gas bahagian yang mahal, jadi mari kita jimatkan wang anda padanya",
          paragraphs: [
            "Refrigeran ialah item kos yang sederhana. Bahagian mahal sesuatu aircond ialah kompressor dan papan inverter, dan buruh yang mahal ialah mencari kebocoran dalam laluan paip di dalam dinding.",
            "Ini membalikkan perbualan insentif. Syarikat yang menjual gas kepada anda setiap tahun sedang menjual barang murah berulang kali. Syarikat yang menjual ujian kebocoran kepada anda sedang menjual barang mahal sekali. Yang kedua lebih jujur walaupun bilnya lebih besar pada hari itu, dan itulah yang meninggalkan anda dengan sistem yang berfungsi pada tahun ketiga.",
            "Tanya soalan terus: jika anda menambah gas hari ini, ke mana gas lama pergi? Juruteknik yang boleh menjawabnya — dengan ujian kebocoran, bacaan tekanan yang ditahan sepanjang masa, atau sambungan tertentu — sedang melakukan kerja itu. Yang menukar tajuk perbualan tidak.",
          ],
        },
        {
          heading: "Rupa perbualan gas yang jujur",
          paragraphs: [
            "Ia bermula dengan pengukuran dan suhu persekitaran, bukan keputusan. Tekanan sahaja tidak bermakna banyak tanpa mengetahui betapa panasnya hari itu, kerana tekanan yang betul berbeza mengikut persekitaran.",
            "Ia berterusan dengan perbezaan: adakah sistem kurang cas, atau ia berprestasi teruk atas sebab lain yang tiada kaitan dengan gas? Kondenser kotor, kapasitor lemah, gegelung tersumbat dan unit kurang saiz semuanya menghasilkan 'tak sejuk' dengan tekanan gas yang betul sempurna.",
            "Dan ia berakhir dengan pelan, bukan transaksi. Sama ada sistem menahan tekanan dan tidak perlukan apa-apa, atau ia ada kebocoran dan ada ujian untuk mencarinya, atau kebocoran itu pada komponen dan ada harga untuk menggantikannya. Tambahan gas tidak sepatutnya menjadi pilihan pertama atau satu-satunya yang ditawarkan.",
          ],
        },
        {
          heading: "Apa yang perlu dikatakan apabila anda diberitahu gas anda rendah",
          paragraphs: [
            "Katakan: tunjukkan bacaan tekanan dan suhu persekitaran. Kemudian tanya: adakah itu cukup rendah untuk bermakna kebocoran, atau ia dalam julat untuk hari ini? Juruteknik yang cekap akan mempunyai kedua-dua angka dan selesa menjelaskannya.",
            "Kemudian tanya apa yang berlaku jika anda tidak melakukan apa-apa. Pada kebocoran perlahan yang tulen, jawapan jujur ialah prestasi merosot beransur-ansur dan kompressor bekerja lebih keras — yang menjadi sebab untuk membaikinya, bukan sebab untuk panik hari ini.",
            "Apa yang tidak patut anda terima ialah tambahan gas tanpa diagnosis dan tanpa rekod bacaan. Itu bukan penyelenggaraan gas. Itu bayaran untuk masalah yang akan kembali.",
          ],
        },
      {
        heading: "Gas, atau bukan gas: ujian yang menentukan",
        paragraphs: [
          "Setiap perbualan tentang tambah gas berakhir pada satu soalan — sistem kekurangan refrigeran, atau kekurangan aliran udara? Jadual ini cara membezakan keduanya, dan tiada satu pun memerlukan tekaan.",
        ],
        table: {
          head: ["Apa yang anda perasan", "Gas berkemungkinan?", "Ujian yang menentukan"],
          rows: [
            ["Penyejukan lemah yang merosot berbulan-bulan", "Mungkin", "Bacaan tekanan, ditambah carian kebocoran pada sambungan"],
            ["Ais pada gegelung dalaman, kemudian lopak", "Kadangkala", "Aliran udara dahulu — penapis dan gegelung — kemudian tekanan"],
            ["Sejuk baik pagi, lemah pada 3 petang", "Tidak", "Unit luaran di bawah matahari, atau gegelung yang tidak boleh menolak haba"],
            ["Desis pada sambungan flare", "Ya", "Ujian sabun atau pengesan elektronik, kemudian tahanan tekanan"],
            ["Satu bilik sejuk, satu lagi hangat pada satu sistem", "Biasanya tidak", "Imbangan aliran udara dan damper zon, bukan gas"],
            ["Tidak pernah ditambah sejak pemasangan, lima tahun lalu", "Tidak", "Sistem tertutup tidak menggunakan gas; biarkan"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "假话一：冷媒像汽油一样会用完，需要补",
          paragraphs: [
            "这是那条根基性的假话，这一页上其他所有说法都是从它派生出来的。分体空调是一个密闭回路。冷媒不会在运行中被消耗 —— 它循环、变相、再回来。安装时充注正确的系统，十五年后理论上还应该保持着那个精确的充注量。",
            "所以当技师说您的冷媒偏低，准确的表述是：您的系统漏了。那是另一个问题、另一种修法，而补气是治症状不治原因。",
            "这条假话为什么一直活着？因为补气有效 —— 短暂地有效。压力看着对了，机器凉了，客户满意了。然后同样的冷媒在三到十二个月里漏掉，同一通电话再来一遍。",
          ],
        },
        {
          heading: "假话二：每年补一次气，算是保养",
          paragraphs: [
            "每年都要加冷媒的机器，就是一台漏点没修的机器。如果一家公司把「年度补气」排进您的日程，他们是把一个漏点做成了订阅制。",
            "这笔账值得算。假设每年补一次，按常见价。五年就是五次补气，系统还在漏；而且压缩机每年都有一段时间在冷媒逐渐偏少、回油不足的状态下运转 —— 那会缩短它的寿命。",
            "查一次漏比补一次气贵。但它比补五次便宜，而且它把问题结束掉。",
          ],
        },
        {
          heading: "假话三：加了冷媒会更冷",
          paragraphs: [
            "给一台充注量本来正确的系统加冷媒，只会更糟，不会更好。过量充注的系统排气压力更高、电流更大、制冷效率更低，因为蒸发器被淹了。",
            "这一点很重要，因为「先补一下看看」是结束一次尴尬上门的常用办法。如果技师事先没测压力，您事后感觉到的那点改善，跟安慰剂的可能性一样大。",
            "正确充注量印在室外机铭牌上，以克或公斤计。那是一个数字，不是一种感觉。系统应该按那个数字称重充注；有任何疑问，就把全部冷媒回收、称重、再按量装回。",
          ],
        },
        {
          heading: "假话四：随便哪种冷媒都行",
          paragraphs: [
            "R22、R410A、R32 不能互换。它们的工作压力不同，R22 系统用矿物油，另外两种用合成油。把错的冷媒装进系统会损伤它，把两种混在一起损伤得更快。",
            "R410A 是混合物，这让问题更绕一层：因为各组分沸点不同，漏过气的系统，剩余冷媒的组成会发生偏移。这就是为什么在会漏的 R410A 系统上做部分补气，比在单一成分冷媒上更不靠谱。",
            "看铭牌。如果技师在报价前说不清您的机器用哪种冷媒，那就是关于这个技师的信息。",
          ],
        },
        {
          heading: "假话五：冷媒才是贵的，所以我们帮您省这笔钱",
          paragraphs: [
            "冷媒只是一项不大的成本。空调上真正贵的是压缩机和变频板，真正贵的工时是在墙里的那一段管子上找一个漏点。",
            "这就把利益那场对话翻转了。每年卖您冷媒的公司，是在反复卖那件便宜的东西。卖您一次查漏的公司，是在卖那件贵的东西，只卖一次。后者更诚实 —— 哪怕当天那张发票更大 —— 也正是它让您在第三年还拥有一台能用的机器。",
            "直接问一句：如果您今天加气，那原来那些气去哪了？能回答这个问题的技师 —— 用一次查漏、一段时间的保压读数、或者某个具体的接头 —— 是在干活。转移话题的不是。",
          ],
        },
        {
          heading: "一场诚实的冷媒对话长什么样",
          paragraphs: [
            "它从一次测量和环境温度开始，而不是一个判决。光有压力说明不了什么 —— 因为正确压力随环境温度变化，您得知道那天有多热。",
            "它接着要做一个区分：是系统缺冷媒，还是它因为跟冷媒毫无关系的别的原因表现不佳？冷凝器脏、电容衰弱、盘管堵塞、匹数配小 —— 这四样都能在冷媒压力完全正常的情况下做出「不冷」。",
            "它最后给出的是一个方案，不是一次交易。要么系统保得住压、什么都不需要；要么它有漏点、有一项检测去找它；要么漏点在某个部件上、有一个换新的价钱。补气不该是被提出的第一个选项，更不该是唯一选项。",
          ],
        },
        {
          heading: "被告知冷媒偏低时，该说什么",
          paragraphs: [
            "说：把压力读数和环境温度给我看。然后问：这个低到足以说明有漏点吗，还是在今天这个温度的正常范围内？有能力的技师两个数字都有，而且解释得从容。",
            "然后问：如果我什么都不做会怎样。面对一个真实的慢漏，老实的答案是性能会逐渐下降、压缩机更费劲 —— 那是一个该修它的理由，不是一个今天该慌的理由。",
            "您不该接受的，是一次没有诊断、没有读数的补气。那不是冷媒保养，那是为一颗迟早回来的问题先付一笔钱。",
          ],
        },
      {
        heading: "是缺气，还是不是：决定性的那个测试",
        paragraphs: [
          "每一场关于「加气」的对话，最后都落到同一个问题：系统缺的是冷媒，还是缺风？这张表就是分辨两者的方法，全程不需要猜。",
        ],
        table: {
          head: ["你注意到的", "可能缺气吗", "决定性的测试"],
          rows: [
            ["制冷慢慢变弱，几个月越来越差", "有可能", "测压力，同时在接头处查漏"],
            ["室内盘管结冰，然后化成一汪水", "有时是", "先查风量（滤网和盘管），再测压力"],
            ["早上够冷，下午三点不行", "不是", "室外机被晒，或者盘管排不出热"],
            ["喇叭口接头有嘶声", "是", "皂液或电子检漏，再做保压"],
            ["同一套系统，一间冷一间温", "通常不是", "查风量平衡和分区风阀，不是加气"],
            ["装好五年，从没加过气", "不是", "封闭系统不「消耗」冷媒，别动它"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["gasTopUp", "repair"],
      problems: ["notCooling"],
    },
  faqs: {
    en: [
      {
        question: "If the system is sealed, why does anyone ever need gas?",
        answer: "Because a sealed system can still lose it: a flare that was never tight, a pinhole in a coil, vibration wearing a joint. The gas did not get used up — it escaped. That is why a top-up without a leak search is a payment on account for next year.",
      },
      {
        question: "How can I tell whether the gas was actually low?",
        answer: "Ask for the pressure before and after, written down, and the ambient temperature at the time. A reading without those two numbers is not evidence, and a workshop that will not write them is asking you to take the whole story on trust.",
      },
      {
        question: "Will a top-up make my bill go up or down?",
        answer: "Down, slightly, if the unit was genuinely undercharged — it runs shorter for the same cooling. If the unit was already correctly charged, a top-up changes nothing except the pressure, and overcharging is its own fault.",
      },
      {
        question: "Is it true that gas needs topping up every year?",
        answer:
          "No. A sealed system does not consume refrigerant; if it needs gas, it has a leak. A yearly top-up is a yearly leak being paid for twice, once in gas and once in the damage it causes.",
      },
      {
        question: "Does a colder setting use more gas?",
        answer:
          "It uses more electricity, not more refrigerant. The charge is fixed; the set point changes how hard the compressor works, and that shows on the bill, not in the gas.",
      },
    ],
    ms: [
      {
        question: "Jika sistem tertutup, kenapa ada yang perlu gas?",
        answer: "Kerana sistem tertutup masih boleh kehilangannya: flare yang tidak pernah ketat, lubang halus pada gegelung, getaran yang menghauskan sambungan. Gas itu tidak digunakan — ia terlepas. Itulah sebabnya tambah gas tanpa carian kebocoran ialah bayaran pendahuluan untuk tahun depan.",
      },
      {
        question: "Bagaimana saya tahu sama ada gas benar-benar rendah?",
        answer: "Minta tekanan sebelum dan selepas, ditulis, dan suhu persekitaran pada masa itu. Bacaan tanpa dua angka itu bukan bukti, dan bengkel yang enggan menulisnya meminta anda mempercayai seluruh cerita.",
      },
      {
        question: "Adakah tambah gas menaikkan atau menurunkan bil saya?",
        answer: "Menurun, sedikit, jika unit benar-benar kurang cas — ia berjalan lebih singkat untuk penyejukan sama. Jika unit sudah cukup cas, tambah gas tidak mengubah apa-apa selain tekanan, dan cas berlebihan ialah kerosakan tersendiri.",
      },
      {
        question: "Betulkah gas perlu ditambah setiap tahun?",
        answer:
          "Tidak. Sistem tertutup tidak menggunakan refrigeran; jika ia perlukan gas, ia bocor. Tambahan setiap tahun ialah kebocoran yang dibayar dua kali, sekali dalam gas dan sekali dalam kerosakan yang ditimbulkannya.",
      },
      {
        question: "Adakah tetapan lebih sejuk menggunakan lebih banyak gas?",
        answer:
          "Ia menggunakan lebih banyak elektrik, bukan lebih banyak refrigeran. Isian tetap; titik set mengubah berapa kuat kompresor bekerja, dan itu muncul pada bil, bukan pada gas.",
      },
    ],
    zh: [
      {
        question: "封闭系统，为什么还会需要加气？",
        answer: "因为封闭的系统照样会漏：从没拧紧的喇叭口、盘管上的针孔、振动磨松的接头。冷媒不是被「用掉」，是跑掉了。这也是为什么「不加检漏就加气」，是在为明年预付一笔钱。",
      },
      {
        question: "怎么知道气是不是真的少了？",
        answer: "要「加之前」和「加之后」的压力读数，写在纸上，并注明当时的环境温度。没有这两个数的读数不算证据；不肯写的工场，是在请您把整个故事都信下来。",
      },
      {
        question: "加气会让电费上升还是下降？",
        answer: "如果确实欠注，会略微下降 —— 同样的冷量，机器跑得更短。本来充注正常的，加气除了压力变化什么都不会改变，而充注过量本身就是一种故障。",
      },
      {
        question: "冷媒真的每年都要加吗？",
        answer:
          "不用。密闭系统不会消耗冷媒；需要加就说明在漏。每年加一次，等于为同一个漏点付两次钱：一次是冷媒，一次是它造成的损坏。",
      },
      {
        question: "温度调更低会用更多冷媒吗？",
        answer:
          "用更多电，不是更多冷媒。充注量是固定的；设定温度只是改变压缩机干得多辛苦，反映在电费上，不在冷媒上。",
      },
    ],
  },
  },
  {
    slug: "how-often-to-service-aircond",
    categoryKey: "maintenance",
    category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
    title: {
      en: "How often should you service an air-cond in Malaysia? A schedule, not a slogan",
      ms: "Berapa kerap aircond perlu diservis di Malaysia? Jadual, bukan slogan",
      zh: "在马来西亚，空调该多久保养一次？要排期，不要口号",
    },
    excerpt: {
      en: "\"Every three months\" and \"once a year\" are both wrong. The right interval depends on four things you can count yourself.",
      ms: "\"Setiap tiga bulan\" dan \"setahun sekali\" kedua-duanya salah. Selang yang betul bergantung pada empat perkara yang anda boleh kira sendiri.",
      zh: "「三个月一次」和「一年一次」都不对。正确的间隔取决于四件您自己数得清的事。",
    },
    date: "2026-12-01",
    readingMinutes: 6,
    image: {
      src: "/blog/how-often-to-service-aircond.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A wall calendar with a red marker beside a clean air-cond filter and a service logbook",
        ms: "Kalendar dinding dengan penanda merah di sebelah penapis aircond bersih dan buku log servis",
        zh: "挂历和红笔，旁边是洗净的滤网与一本保养记录簿",
      },
    },
    body: {
      en: [
        {
          heading: "Why the usual answers are all wrong",
          paragraphs: [
            "\"Every three months\" comes from commercial kitchens. \"Once a year\" comes from temperate countries where a unit runs for eight weeks of summer. Neither describes a bedroom in Kuala Lumpur that runs eight hours a night, every night, at eighty percent humidity.",
            "The honest answer is that the interval is a function of load. Four variables drive it, and you can estimate all four without instruments: how many hours a day the unit runs, how dusty the air is where you live, whether anyone smokes or cooks beside it, and how old it is. Get those roughly right and the schedule falls out.",
            "There is also a hard floor and a hard ceiling. Below four months you are paying for cleaning that has not accumulated yet. Above twelve months you are waiting for a problem, not preventing one.",
          ],
        },
        {
          heading: "The four variables, in order of effect",
          paragraphs: [
            "Run hours first. A unit that runs two hours a day accumulates roughly a quarter of what one running eight hours accumulates. This single factor outweighs the rest combined.",
            "Dust second. A ground-floor unit facing a road, a house next to active construction, or anything within a kilometre of earthworks loads about twice as fast. So does a home with pets or a smoker, and so does a unit whose condenser sits low where road dust settles.",
            "Cooking third. An indoor unit within a few metres of a kitchen — especially an open kitchen — pulls grease into the coil, and grease binds dust into a film that does not rinse away. That is a different cleaning job on a different interval, not a wash more often.",
            "Age last, and it is overrated as a factor. A ten-year-old unit that has been serviced properly is cleaner than a two-year-old one that has not.",
          ],
        },
        {
          heading: "The schedule that follows from that",
          paragraphs: [
            "Bedroom, eight hours a night, ordinary residential area: every six months. This is the most common household case and six months is right for it.",
            "Living room used evenings and weekends: every six to nine months, because the run hours are lower than the bedroom's even though the room is larger.",
            "Ground floor facing a road, a home with pets or a smoker, or a unit near active construction: every four months. Do not wait for a symptom.",
            "Shop-lot above a restaurant, salon or tuition centre: every three to four months, and the coil will still need a solvent clean rather than a rinse.",
            "Commercial unit running ten to twelve hours a day: quarterly, minimum, with a written per-unit record because you will need it to plan replacements.",
            "And the filter, separately: every two to four weeks, by you, not by anyone you pay.",
          ],
        },
        {
          heading: "The signs that say the schedule is already behind",
          paragraphs: [
            "Airflow weaker than you remember at the same fan setting. A smell on first start-up that fades after ten minutes. Water marks on the wall below the indoor unit. The unit taking longer to reach temperature than it did last year. A faint rattle that was not there before.",
            "Any one of these means the interval you are on is not working, regardless of what the calendar says. Two or more means the coil has probably gone past what a basic service reaches and you are looking at a chemical wash instead.",
            "One caution: do not use \"it still gets cold\" as your only measure. Cooling performance degrades slowly and people adapt to it without noticing, which is why so many units are serviced only after they have stopped cooling at all — by which point the compressor has been working harder for months.",
          ],
        },
        {
          heading: "What changes the answer for a rented property",
          paragraphs: [
            "In a tenanted unit nobody owns the decision. The tenant does not want to pay for maintenance on a property they will leave; the landlord does not want to pay for a property they do not live in. The result is that nothing happens until the unit fails, and then it is an emergency with a bigger bill and an unhappy tenant.",
            "The workable answer is to make it contractual: one service every six months, recorded, with the invoice going to the landlord and the access arranged by the tenant. That sentence in a tenancy agreement costs less than any single repair it prevents.",
            "If you are a tenant moving into a unit with an air-cond, ask when it was last serviced and get the answer in writing. If there is no record, assume eighteen months and budget for a chemical wash in your first month — before the smell arrives and you are blamed for it.",
          ],
        },
        {
          heading: "Why we do not sell a fixed annual plan in all cases",
          paragraphs: [
            "The tempting model in this trade is a fixed annual contract with a fixed number of visits, because it is easy to sell. It is also frequently wrong: it under-services a hard-working shop-lot unit and over-services a guest-room unit that runs twice a week.",
            "Our default is the interval above, adjusted after the first visit. The first service tells us more than any estimate: how much has accumulated on the coil, whether the drain has biofilm, what the blower housing looks like. That is when the next date is set, and it is set from evidence rather than from a brochure.",
            "If a company quotes you a fixed schedule before looking at the machine, they are guessing. It may be a good guess. It is still a guess.",
          ],
        },
      {
        heading: "The interval, by how the room is actually used",
        paragraphs: [
          "The honest answer is a range, and the range narrows once you describe the room rather than the machine. These are the intervals we work to, before any adjustment for dust, pets or a building site next door.",
        ],
        table: {
          head: ["Where the unit is", "How it is used", "Interval"],
          rows: [
            ["Bedroom", "Eight hours a night, most nights", "Once a year"],
            ["Living room", "Twelve hours a day, doors opening", "Twice a year"],
            ["Office floor", "Ten hours a day, weekdays", "Every three to six months"],
            ["Shop or restaurant", "All day, heavy foot traffic", "Every three to four months"],
            ["Short-stay unit", "Guests changing weekly", "Twice a year, filters by the cleaner"],
            ["Spare room", "A few hours a week", "Every twelve to eighteen months"],
            ["Near a site or a main road", "Any of the above", "Shorten by half"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Mengapa jawapan biasa semuanya salah",
          paragraphs: [
            "\"Setiap tiga bulan\" datang dari dapur komersial. \"Setahun sekali\" datang dari negara sederhana yang unitnya beroperasi lapan minggu musim panas. Kedua-duanya tidak menggambarkan bilik tidur di Kuala Lumpur yang beroperasi lapan jam semalam, setiap malam, pada kelembapan lapan puluh peratus.",
            "Jawapan jujurnya ialah selang itu ialah fungsi beban. Empat pemboleh ubah menentukannya, dan anda boleh menganggarkan kesemuanya tanpa alat: berapa jam sehari unit beroperasi, betapa berhabuknya udara di tempat anda, sama ada sesiapa merokok atau memasak di sebelahnya, dan berapa usianya. Betulkan yang itu dan jadualnya mengikut.",
            "Ada juga lantai dan siling yang keras. Di bawah empat bulan anda membayar untuk cucian yang belum terkumpul lagi. Melebihi dua belas bulan anda menunggu masalah, bukan menghalangnya.",
          ],
        },
        {
          heading: "Empat pemboleh ubah, mengikut kesan",
          paragraphs: [
            "Jam operasi dahulu. Unit yang beroperasi dua jam sehari mengumpul kira-kira satu perempat daripada apa yang dikumpul oleh yang beroperasi lapan jam. Faktor tunggal ini melebihi yang lain digabungkan.",
            "Habuk kedua. Unit tingkat bawah menghadap jalan, rumah bersebelahan pembinaan aktif, atau apa-apa dalam satu kilometer dari kerja tanah menerima beban kira-kira dua kali lebih cepat. Begitu juga rumah dengan haiwan peliharaan atau perokok, dan unit yang kondensernya rendah di tempat habuk jalan mendap.",
            "Memasak ketiga. Unit dalaman dalam beberapa meter dari dapur — terutamanya dapur terbuka — menarik gris ke dalam gegelung, dan gris mengikat habuk menjadi filem yang tidak hilang dibilas. Itu kerja cucian berbeza pada selang berbeza, bukan cucian lebih kerap.",
            "Usia terakhir, dan ia dinilai terlalu tinggi sebagai faktor. Unit berusia sepuluh tahun yang diservis dengan betul lebih bersih daripada unit dua tahun yang tidak.",
          ],
        },
        {
          heading: "Jadual yang timbul daripadanya",
          paragraphs: [
            "Bilik tidur, lapan jam semalam, kawasan kediaman biasa: setiap enam bulan. Ini kes isi rumah paling biasa dan enam bulan tepat untuknya.",
            "Ruang tamu digunakan petang dan hujung minggu: setiap enam hingga sembilan bulan, kerana jam operasinya lebih rendah daripada bilik tidur walaupun biliknya lebih besar.",
            "Tingkat bawah menghadap jalan, rumah dengan haiwan peliharaan atau perokok, atau unit berhampiran pembinaan aktif: setiap empat bulan. Jangan tunggu gejala.",
            "Kedai di atas restoran, salon atau pusat tuisyen: setiap tiga hingga empat bulan, dan gegelung tetap memerlukan cucian berpelarut dan bukan bilasan.",
            "Unit komersial beroperasi sepuluh hingga dua belas jam sehari: setiap suku tahun, minimum, dengan rekod bertulis setiap unit kerana anda akan memerlukannya untuk merancang penggantian.",
            "Dan penapis, berasingan: setiap dua hingga empat minggu, oleh anda, bukan oleh sesiapa yang anda bayar.",
          ],
        },
        {
          heading: "Tanda-tanda bahawa jadual sudah ketinggalan",
          paragraphs: [
            "Aliran udara lebih lemah daripada yang anda ingat pada tetapan kipas yang sama. Bau pada permulaan pertama yang hilang selepas sepuluh minit. Kesan air pada dinding di bawah unit dalaman. Unit mengambil masa lebih lama untuk mencapai suhu berbanding tahun lepas. Bunyi berdetar halus yang tidak ada sebelumnya.",
            "Mana-mana satu daripadanya bermakna selang yang anda ikuti tidak berkesan, tanpa mengira apa kata kalendar. Dua atau lebih bermakna gegelung mungkin sudah melepasi apa yang dicapai servis biasa dan anda sedang melihat cucian kimia.",
            "Satu amaran: jangan jadikan \"ia masih sejuk\" sebagai satu-satunya ukuran. Prestasi penyejukan merosot perlahan-lahan dan orang menyesuaikan diri tanpanya, itulah sebabnya begitu banyak unit hanya diservis selepas ia berhenti menyejukkan sama sekali — pada masa itu kompressor sudah bekerja lebih keras selama berbulan-bulan.",
          ],
        },
        {
          heading: "Apa yang mengubah jawapan untuk hartanah sewa",
          paragraphs: [
            "Dalam unit sewa tiada siapa memiliki keputusannya. Penyewa tidak mahu membayar penyelenggaraan hartanah yang akan ditinggalkannya; tuan rumah tidak mahu membayar hartanah yang tidak didiaminya. Hasilnya tiada apa berlaku sehingga unit gagal, dan kemudian ia kecemasan dengan bil lebih besar dan penyewa tidak puas hati.",
            "Jawapan yang boleh dilaksanakan ialah menjadikannya kontrak: satu servis setiap enam bulan, direkodkan, dengan invois kepada tuan rumah dan akses diatur oleh penyewa. Ayat itu dalam perjanjian sewa berharga kurang daripada mana-mana pembaikan yang dihalangnya.",
            "Jika anda penyewa yang berpindah ke unit dengan aircond, tanya bila ia terakhir diservis dan dapatkan jawapan secara bertulis. Jika tiada rekod, anggap lapan belas bulan dan bajetkan cucian kimia pada bulan pertama — sebelum bau tiba dan anda dipersalahkan.",
          ],
        },
        {
          heading: "Mengapa kami tidak menjual pelan tahunan tetap dalam semua kes",
          paragraphs: [
            "Model yang menggiurkan dalam bidang ini ialah kontrak tahunan tetap dengan bilangan lawatan tetap, kerana ia mudah dijual. Ia juga kerap salah: ia kurang servis untuk unit kedai yang bekerja keras dan lebih servis untuk unit bilik tetamu yang beroperasi dua kali seminggu.",
            "Lalai kami ialah selang di atas, dilaraskan selepas lawatan pertama. Servis pertama memberitahu kami lebih daripada mana-mana anggaran: berapa banyak terkumpul pada gegelung, sama ada saliran ada biofilm, bagaimana rupa perumahan blower. Di situlah tarikh seterusnya ditetapkan, dan ia ditetapkan daripada bukti dan bukan risalah.",
            "Jika sesebuah syarikat menyebut jadual tetap kepada anda sebelum melihat mesin, mereka meneka. Ia mungkin tekaan yang baik. Ia tetap tekaan.",
          ],
        },
      {
        heading: "Selang, mengikut bagaimana bilik itu benar-benar digunakan",
        paragraphs: [
          "Jawapan jujurnya ialah julat, dan julat itu menyempit setelah anda menerangkan bilik dan bukan mesin. Ini selang yang kami gunakan, sebelum sebarang pelarasan untuk habuk, binatang peliharaan atau tapak pembinaan di sebelah.",
        ],
        table: {
          head: ["Di mana unit itu", "Bagaimana ia digunakan", "Selang"],
          rows: [
            ["Bilik tidur", "Lapan jam semalam, kebanyakan malam", "Setahun sekali"],
            ["Ruang tamu", "Dua belas jam sehari, pintu dibuka", "Dua kali setahun"],
            ["Lantai pejabat", "Sepuluh jam sehari, hari bekerja", "Setiap tiga hingga enam bulan"],
            ["Kedai atau restoran", "Sepanjang hari, lalu lintas padat", "Setiap tiga hingga empat bulan"],
            ["Unit penginapan jangka pendek", "Tetamu bertukar setiap minggu", "Dua kali setahun, penapis oleh pembersih"],
            ["Bilik simpanan", "Beberapa jam seminggu", "Setiap dua belas hingga lapan belas bulan"],
            ["Berhampiran tapak atau jalan utama", "Mana-mana di atas", "Pendekkan separuh"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "为什么常见的答案都是错的",
          paragraphs: [
            "「三个月一次」来自商用厨房。「一年一次」来自温带国家 —— 那里的机器一年只跑八个星期的夏天。两者都没有描述一间在吉隆坡、每晚跑八小时、湿度八成、连跑一整年的卧室。",
            "老实的答案是：间隔是负荷的函数。有四个变量决定它，而且您不用仪器就能全部估出来 —— 一天跑几小时、您住的地方空气有多脏、旁边有没有人抽烟或炒菜、机器多老。把这四个弄对了，排期自己就出来了。",
            "还有一条下限和一条上限。短于四个月，您是在为还没积起来的污垢付钱。长于十二个月，您不是在预防问题，而是在等它发生。",
          ],
        },
        {
          heading: "四个变量，按影响排序",
          paragraphs: [
            "先说运行小时。一天跑两小时的机器，积垢大约是一天跑八小时的四分之一。这一个因素比其余三个加起来还重。",
            "第二是灰尘。临街的底层单位、旁边在施工的房子、或者一公里内有土方工程的，积垢速度大约翻倍。有宠物、有人抽烟的家也一样；冷凝器装得低、路边灰尘沉降得到的地方也一样。",
            "第三是烹饪。离厨房只有几米的室内机 —— 尤其是开放式厨房 —— 会把油垢吸进盘管，而油垢把灰尘粘成一层冲不掉的膜。那是另一种清洗、另一种间隔，不是「洗得更勤」。",
            "最后才是机龄，而它作为因素被高估了。一台保养得当的十年老机，比一台没人管的两年新机更干净。",
          ],
        },
        {
          heading: "由此得出的排期",
          paragraphs: [
            "卧室、每晚八小时、普通住宅区：六个月一次。这是最常见的家庭情况，六个月对它是对的。",
            "只在晚上和周末用的客厅：六到九个月一次，因为哪怕房间更大，运行小时比卧室少。",
            "临街底层、家有宠物或抽烟的人、或机器紧邻在建工地：四个月一次。别等症状。",
            "餐厅、美容院或补习中心楼上的店屋：三到四个月一次，而且盘管仍然需要溶剂清洗，不是冲一遍。",
            "一天跑十到十二小时的商用机：最低一季一次，并且要逐台书面记录 —— 因为您规划换机时会需要它。",
            "还有滤网，分开算：两到四周一次，您自己做，不是付钱让人做。",
          ],
        },
        {
          heading: "说明排期已经落后的迹象",
          paragraphs: [
            "同样的风速档，风量比您记忆里弱了。刚开机有一股味道，十分钟后散去。室内机下方墙面有水渍。达到设定温度比去年慢。多了一丝从前没有的轻响。",
            "任何一条都说明您现在跟的间隔不管用了，日历怎么说都不重要。两条以上，盘管大概已经超出常规保养能触及的范围，您面对的是化学清洗而不是普通保养。",
            "一句提醒：别把「它还凉」当成唯一的尺子。制冷能力是慢慢退的，而人会不知不觉地适应 —— 这就是为什么那么多机器，是等到完全不冷了才第一次被保养，而那时压缩机已经多干了几个月。",
          ],
        },
        {
          heading: "出租房为什么答案不一样",
          paragraphs: [
            "租来的单位里，没人拥有这个决定。租客不想为将要离开的房子付保养费；房东不想为一个自己不住的房子付钱。结果是没人动，直到机器坏掉 —— 然后变成一次更贵的急修，和一个不开心的租客。",
            "可行的答案是把它写进合同：每六个月一次保养、留记录、发票开给房东、进出由租客安排。租约里这一句话，比它能避免的任何一次维修都便宜。",
            "如果您是搬进带空调单位的租客，问一句上次保养是什么时候，并且要书面回答。如果没有记录，就按十八个月算，并在第一个月预算一次化学清洗 —— 在味道出现、而您被责怪之前。",
          ],
        },
        {
          heading: "为什么我们不总是卖固定年费方案",
          paragraphs: [
            "这个行业里诱人的模式是「固定年费 + 固定次数上门」，因为好卖。它也经常是错的：对一个辛苦干活的店屋机组来说它保养不足，对一台一周只开两次的客房机来说它保养过度。",
            "我们的默认做法是上面那套间隔，第一次上门之后再调整。第一次保养告诉我们的比任何估算都多：盘管上积了多少、排水里有没有生物膜、风轮腔体长什么样。下一次的日期就在那时定下 —— 依据的是证据，不是宣传单。",
            "如果一家公司还没看机器就给您一个固定排期，他们是在猜。那可能是个好猜测。但它仍然是猜。",
          ],
        },
      {
        heading: "按房间真正怎么用来定间隔",
        paragraphs: [
          "诚实的答案是「一个范围」，而这个范围在您描述房间、而不是描述机器之后会收窄。下面是我们实际照着的间隔，还没算上灰尘、宠物或隔壁工地要做的调整。",
        ],
        table: {
          head: ["机器在哪里", "怎么用", "间隔"],
          rows: [
            ["卧室", "每晚八小时，多数晚上", "一年一次"],
            ["客厅", "每天十二小时，门开开关关", "一年两次"],
            ["办公室楼层", "工作日每天十小时", "每三到六个月"],
            ["店铺或餐厅", "整天，人流密集", "每三到四个月"],
            ["短租单位", "每周换客人", "一年两次，滤网由清洁员洗"],
            ["客房", "每周几小时", "每十二到十八个月"],
            ["靠工地或大马路", "以上任何一种", "间隔减半"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["servicing", "maintenance"],
      problems: ["weakAirflow", "badSmell"],
    },
  faqs: {
    en: [
      {
        question: "Is twice a year too much for a bedroom unit?",
        answer: "If the room is closed, the filter is rinsed monthly and nobody smokes in it, twice a year is more than the unit needs. The coat is what matters: a wash is only worth it when the coil has a film, and on a well-kept bedroom that takes about a year.",
      },
      {
        question: "Does servicing more often make the unit last longer?",
        answer: "Up to a point, and then it stops. Cleaning a clean coil does not extend anything, and every time a casing is opened there is a small chance of a clip broken or a wire disturbed. The gain is in removing the film, not in the frequency itself.",
      },
      {
        question: "What if I skip a year entirely?",
        answer: "On a bedroom unit, you will notice weaker airflow and a mustier smell before anything fails. On an office unit running ten hours a day, a skipped year is how a drain blocks and a ceiling tile is lost — the failures there are more expensive than the service.",
      },
      {
        question: "Does a bedroom unit need fewer services than one in a shop?",
        answer:
          "Usually one a year versus two or three, because the load is lighter and the air is cleaner. The honest signal is the smell and the airflow, not the calendar alone.",
      },
      {
        question: "What happens if I skip a year?",
        answer:
          "The filter loads, the coil films over, and the unit starts running longer for the same cooling. Nothing dramatic in year one; by year three the coil needs a wash it would not have needed.",
      },
    ],
    ms: [
      {
        question: "Adakah dua kali setahun terlalu kerap untuk unit bilik tidur?",
        answer: "Jika bilik tertutup, penapis dibilas setiap bulan dan tiada siapa merokok di dalamnya, dua kali setahun lebih daripada keperluan unit itu. Lapisan itulah yang penting: cucian hanya berbaloi apabila gegelung ada filem, dan pada bilik tidur yang terjaga ia mengambil masa sekitar setahun.",
      },
      {
        question: "Adakah servis lebih kerap memanjangkan hayat unit?",
        answer: "Sehingga satu tahap, kemudian ia berhenti. Mencuci gegelung yang bersih tidak memanjangkan apa-apa, dan setiap kali selongsong dibuka ada peluang kecil klip patah atau wayar terganggu. Faedahnya pada membuang filem, bukan pada kekerapan itu sendiri.",
      },
      {
        question: "Bagaimana jika saya langkau setahun terus?",
        answer: "Pada unit bilik tidur, anda akan perasan aliran udara lebih lemah dan bau hapak sebelum apa-apa gagal. Pada unit pejabat yang berjalan sepuluh jam sehari, setahun yang dilangkau ialah cara saliran tersumbat dan jubin siling hilang — kegagalan di situ lebih mahal daripada servisnya.",
      },
      {
        question: "Adakah unit bilik tidur perlukan servis lebih jarang daripada di kedai?",
        answer:
          "Biasanya sekali setahun berbanding dua atau tiga kali, kerana bebannya lebih ringan dan udaranya lebih bersih. Isyarat jujurnya ialah bau dan aliran udara, bukan kalendar semata-mata.",
      },
      {
        question: "Apa jadi jika saya langkau setahun?",
        answer:
          "Penapis penuh, gegelung bersalut, dan unit mula berjalan lebih lama untuk pendinginan yang sama. Tiada yang dramatik pada tahun pertama; menjelang tahun ketiga gegelung perlukan cucian yang sepatutnya tidak perlu.",
      },
    ],
    zh: [
      {
        question: "卧室机一年两次，是不是太频繁？",
        answer: "如果房间是关着的、滤网每月冲、没人在里面抽烟，那一年两次超过机器需要。关键是那层膜：只有盘管上结了膜，洗才值得；养得好的卧室机，大概一年才结一次。",
      },
      {
        question: "洗得越勤，机器越耐用吗？",
        answer: "到一个点就停了。洗一块干净的盘管，不会延长任何东西；而每次拆机壳，都有一点机会弄断卡扣、碰到线。收益来自「把膜去掉」，不来自「次数本身」。",
      },
      {
        question: "整年不保养会怎样？",
        answer: "卧室机，您会先感觉到风变弱、有霉味，然后才是坏。办公室一天十小时的机器，漏掉一年，就是排水堵、掉一块天花板的路径 —— 那种坏的代价，比保养贵。",
      },
      {
        question: "卧室的机器要比店铺的少保养吗？",
        answer:
          "通常一年一次，对比两到三次，因为负荷轻、空气也干净些。诚实的信号是味道和风量，不只是日历。",
      },
      {
        question: "跳过一年会怎样？",
        answer:
          "滤网积满、翅片结膜，机器为了同样的冷量开始跑得更久。第一年没什么戏剧性；到第三年，翅片就需要一次本来不必做的清洗。",
      },
    ],
  },
  },
  {
    slug: "aircond-water-leaking-causes",
    categoryKey: "troubleshooting",
    category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
    title: {
      en: "Air-cond water leaking: the four real causes, ranked by how often we see them",
      ms: "Aircond bocor air: empat punca sebenar, disusun mengikut kekerapan kami melihatnya",
      zh: "空调漏水：四个真正的原因，按我们见到的频率排序",
    },
    excerpt: {
      en: "Eight out of ten leaking indoor units are a blocked drain. The other two are worth knowing, because they cost ten times as much if you assume it is the drain again.",
      ms: "Lapan daripada sepuluh unit dalaman yang bocor ialah saliran tersumbat. Dua yang lain wajar diketahui, kerana kosnya sepuluh kali ganda jika anda menganggapnya saliran lagi.",
      zh: "十台漏水的室内机，八台是排水堵。剩下两台值得知道 —— 因为如果您又当成排水问题，代价是十倍。",
    },
    date: "2026-12-01",
    readingMinutes: 6,
    image: {
      src: "/blog/aircond-water-leaking-causes.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "Water dripping from the underside of a wall-mounted air conditioner into a basin on the floor",
        ms: "Air menitis dari bawah unit aircond dinding ke dalam besen di lantai",
        zh: "水从挂机底部滴进地上的塑料盆里",
      },
    },
    body: {
      en: [
        {
          heading: "One: blocked drain, the answer most of the time",
          paragraphs: [
            "Condensate forms on the coil constantly and runs into the pan, then out through a small bore hose. In Malaysian humidity a wall unit produces a surprising volume of water — several litres a day in a busy room. That hose is narrow, it runs at a shallow fall, and it ends somewhere you never look.",
            "Biofilm grows inside it. Dust and insect debris join it. Within a year the effective bore can halve, and within two it can close. When it closes the pan fills, the water finds the nearest gap, and it comes out of the casing onto your wall.",
            "The giveaway is where the water appears: usually along the bottom edge of the indoor unit, in a line, not a spray. If water is dripping steadily from the unit's underside while it runs, a blocked drain is the first hypothesis and the right one about eighty percent of the time.",
          ],
        },
        {
          heading: "Two: a pan or hose that has failed, not blocked",
          paragraphs: [
            "The pan is a moulded plastic or thin metal tray under the coil. After enough years the plastic cracks at the drain spigot — the point where the hose connects, which is also the point of greatest stress. A cracked spigot leaks exactly like a blocked drain and clearing the drain changes nothing.",
            "Hoses fail too: UV makes the cheap clear hose brittle where it leaves the building, and it splits. Joints that were pushed together rather than properly fitted separate over time.",
            "The test is simple. If the drain runs freely and the leak continues, the pan or spigot is the problem. Replacing a pan is a bigger job than clearing a drain, and a technician who clears and leaves without testing the flow will be back in two weeks.",
          ],
        },
        {
          heading: "Three: the unit is icing and then melting",
          paragraphs: [
            "A unit that freezes up produces water in a sudden rush when it defrosts — often half an hour after it was switched off, not while it was running. That timing is the clue. Water on the floor with the unit off, and a coil that was visibly frosted earlier, points at icing, not at drainage.",
            "Icing has its own short list: a dirty coil restricting airflow, a dirty blower doing the same, low refrigerant from a leak, or a thermistor reading wrong so the unit never cycles off. Each has a different fix, and only one of them is a cleaning job.",
            "If your unit ices, do not simply turn the temperature up. It will ice again.",
          ],
        },
        {
          heading: "Four: the drain has nowhere to go",
          paragraphs: [
            "This one is common in renovations and in apartments where the original discharge point was removed. A hose that was rerouted into a wall cavity, a planter, or a shared service shaft can back up when the destination fills, and the water returns to the unit.",
            "We see it most in kitchens converted to open plan, where the wall the drain ran through no longer exists, and in condominiums where a neighbour's renovation blocked a shared discharge. Water appearing only during long heavy use, and stopping in dry weather, suggests a discharge that cannot keep up rather than a partial blockage.",
          ],
        },
        {
          heading: "What to do in the first ten minutes",
          paragraphs: [
            "Turn the unit off. Water plus a running electrical appliance is the only genuinely dangerous part of this problem, and switching off removes it.",
            "Put a bucket or towel under the leak and, if you can reach it, check whether the outdoor drain outlet is dripping. If it is dripping normally while the indoor unit leaks, the blockage is downstream or the pan is the issue. If it has stopped dripping entirely, the blockage is upstream of the outlet and a flush will likely fix it.",
            "Do not keep running the unit to \"see if it clears\". It will not, and the water will find the plasterboard, the cornice and eventually the wardrobe behind the wall.",
          ],
        },
        {
          heading: "Why we flush rather than poke",
          paragraphs: [
            "The quick fix in this trade is to push a wire down the hose until water moves. It restores flow for a fortnight, because it makes a hole through the blockage instead of removing it, and the biofilm closes around the hole again.",
            "A proper clear is a pressure flush from the indoor end with the pan cleaned out, followed by a flow test that runs for several minutes. It takes longer and costs more, and it is the difference between a repair and a repeat visit.",
          ],
        },
        {
          heading: "When it is worth replacing instead of repairing",
          paragraphs: [
            "If the pan has cracked in more than one place, or the crack is at the spigot on an old unit whose parts are no longer made, a replacement pan may not be available or may cost a meaningful fraction of a new unit. We will tell you the number either way rather than steering you.",
            "If the same hose has needed clearing three times in a year, the fall is wrong or the hose is undersized, and the fix is rerouting rather than another flush. That is a small job and it ends the cycle.",
          ],
        },
      {
        heading: "Where the water appears tells you what it is",
        paragraphs: [
          "The same fault looks different depending on where the water comes out, and the location is the fastest diagnostic you have — faster than anyone can arrive.",
        ],
        table: {
          head: ["Where you see it", "Most likely cause", "What it needs"],
          rows: [
            ["Dripping from the vent, onto the floor in front", "Pan overflow, usually a blocked drain", "A flush from the outlet, not a poke from inside"],
            ["Running down the wall behind the unit", "Drain disconnected, or the pan has cracked", "The casing opened and the joint remade"],
            ["Water along the pipe lagging", "Condensation on an uninsulated or split section", "New lagging on the whole run"],
            ["A wet patch on the ceiling", "Drain discharging into the ceiling void", "Reroute the drain, then repair the board"],
            ["Ice on the indoor unit, then a puddle", "Airflow restriction, or a slow gas leak", "Filter, then coil, then pressure test"],
            ["Water at the outdoor unit", "Normal condensate, or a drain that ends where it should not", "Reroute the outlet away from walls and walkways"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Satu: saliran tersumbat, jawapan kebanyakan masa",
          paragraphs: [
            "Kondensat terbentuk pada gegelung secara berterusan dan mengalir ke dalam dulang, kemudian keluar melalui hos berlubang kecil. Dalam kelembapan Malaysia, unit dinding menghasilkan isipadu air yang mengejutkan — beberapa liter sehari dalam bilik yang sibuk. Hos itu sempit, ia berjalan pada kecondongan cetek, dan hujungnya di tempat yang anda tidak pernah lihat.",
            "Biofilm tumbuh di dalamnya. Habuk dan serpihan serangga menyertainya. Dalam setahun lubang berkesan boleh berkurang separuh, dan dalam dua tahun ia boleh tertutup. Apabila ia tertutup, dulang penuh, air mencari celah terdekat, dan ia keluar dari selongsong ke dinding anda.",
            "Petandanya ialah di mana air muncul: biasanya di sepanjang tepi bawah unit dalaman, dalam satu garisan, bukan semburan. Jika air menitis dengan stabil dari bawah unit semasa ia beroperasi, saliran tersumbat ialah hipotesis pertama dan yang betul kira-kira lapan puluh peratus masa.",
          ],
        },
        {
          heading: "Dua: dulang atau hos yang gagal, bukan tersumbat",
          paragraphs: [
            "Dulang ialah dulang plastik acuan atau logam nipis di bawah gegelung. Selepas cukup tahun plastik itu retak pada muncung saliran — titik di mana hos bersambung, yang juga titik tekanan terbesar. Muncung yang retak bocor tepat seperti saliran tersumbat dan membersihkan saliran tidak mengubah apa-apa.",
            "Hos juga gagal: UV menjadikan hos jernih murah rapuh di tempat ia meninggalkan bangunan, dan ia terbelah. Sambungan yang ditolak bersama dan bukan dipasang dengan betul berpisah lama-kelamaan.",
            "Ujiannya mudah. Jika saliran mengalir dengan bebas dan kebocoran berterusan, dulang atau muncung ialah masalahnya. Menggantikan dulang ialah kerja lebih besar daripada membersihkan saliran, dan juruteknik yang membersihkan lalu pergi tanpa menguji aliran akan kembali dalam dua minggu.",
          ],
        },
        {
          heading: "Tiga: unit berais dan kemudian mencair",
          paragraphs: [
            "Unit yang membeku menghasilkan air dalam curahan tiba-tiba apabila ia menyahbeku — selalunya setengah jam selepas ia dimatikan, bukan semasa ia beroperasi. Masa itu petunjuknya. Air di lantai dengan unit mati, dan gegelung yang kelihatan berais lebih awal, menunjuk kepada pembekuan, bukan saliran.",
            "Pembekuan mempunyai senarai pendeknya sendiri: gegelung kotor menyekat aliran udara, blower kotor melakukan perkara sama, refrigeran rendah akibat kebocoran, atau termistor membaca salah sehingga unit tidak pernah berkitar. Setiap satu penyelesaian berbeza, dan hanya satu daripadanya kerja mencuci.",
            "Jika unit anda berais, jangan hanya naikkan suhu. Ia akan berais semula.",
          ],
        },
        {
          heading: "Empat: saliran tiada tempat untuk pergi",
          paragraphs: [
            "Yang ini biasa dalam pengubahsuaian dan dalam apartmen di mana titik pelepasan asal telah dibuang. Hos yang dialihkan ke dalam rongga dinding, pasu tanaman, atau syaf servis kongsi boleh tersekat apabila destinasinya penuh, dan air kembali ke unit.",
            "Kami paling kerap melihatnya di dapur yang diubah menjadi pelan terbuka, di mana dinding yang dilalui saliran sudah tiada, dan dalam kondominium di mana pengubahsuaian jiran menyekat pelepasan kongsi. Air muncul hanya semasa penggunaan panjang yang berat, dan berhenti dalam cuaca kering, menunjukkan pelepasan yang tidak dapat menampung dan bukan penyumbatan separa.",
          ],
        },
        {
          heading: "Apa yang perlu dilakukan dalam sepuluh minit pertama",
          paragraphs: [
            "Matikan unit. Air bersama perkakas elektrik yang beroperasi ialah satu-satunya bahagian yang benar-benar berbahaya dalam masalah ini, dan mematikannya menghilangkannya.",
            "Letakkan baldi atau tuala di bawah kebocoran dan, jika anda boleh mencapainya, periksa sama ada alur keluar saliran luar menitis. Jika ia menitis normal sementara unit dalaman bocor, penyumbatan berada di hilir atau dulang ialah isunya. Jika ia berhenti menitis sepenuhnya, penyumbatan berada di hulu alur keluar dan bilasan mungkin membaikinya.",
            "Jangan terus menjalankan unit untuk \"lihat sama ada ia hilang\". Ia tidak akan, dan air akan mencari papan eternit, cornice dan akhirnya almari di sebalik dinding.",
          ],
        },
        {
          heading: "Mengapa kami membilas dan bukan mencucuk",
          paragraphs: [
            "Pembaikan pantas dalam bidang ini ialah menolak wayar ke bawah hos sehingga air bergerak. Ia memulihkan aliran selama dua minggu, kerana ia membuat lubang melalui penyumbatan dan bukan membuangnya, dan biofilm menutup semula di sekeliling lubang itu.",
            "Pembersihan yang betul ialah bilasan tekanan dari hujung dalaman dengan dulang dicuci bersih, diikuti ujian aliran yang berjalan beberapa minit. Ia mengambil masa lebih lama dan berharga lebih, dan itulah perbezaan antara pembaikan dan lawatan ulang.",
          ],
        },
        {
          heading: "Bila wajar diganti dan bukan dibaiki",
          paragraphs: [
            "Jika dulang telah retak di lebih daripada satu tempat, atau retak itu pada muncung unit lama yang alat gantinya tidak lagi dikeluarkan, dulang pengganti mungkin tidak tersedia atau berharga sebahagian besar daripada unit baharu. Kami akan beritahu anda angkanya sama ada, bukan mengarahkan anda.",
            "Jika hos yang sama perlu dibersihkan tiga kali dalam setahun, kecondongannya salah atau hosnya terlalu kecil, dan penyelesaiannya ialah laluan semula dan bukan bilasan lagi. Itu kerja kecil dan ia menamatkan kitaran.",
          ],
        },
      {
        heading: "Di mana air muncul memberitahu anda apa masalahnya",
        paragraphs: [
          "Kerosakan yang sama kelihatan berbeza bergantung pada tempat air keluar, dan lokasi itu ialah diagnosis terpantas yang anda ada — lebih pantas daripada sesiapa boleh tiba.",
        ],
        table: {
          head: ["Di mana anda lihatnya", "Punca paling mungkin", "Apa yang diperlukannya"],
          rows: [
            ["Menitis dari lubang angin, ke lantai di hadapan", "Dulang melimpah, biasanya saliran tersumbat", "Kumbahan dari alur keluar, bukan cucuk dari dalam"],
            ["Mengalir di dinding di belakang unit", "Saliran tercabut, atau dulang retak", "Selongsong dibuka dan sambungan dibuat semula"],
            ["Air di sepanjang penebat paip", "Kondensat pada bahagian tidak bertebat atau terbelah", "Penebat baharu pada seluruh laluan"],
            ["Tompok basah pada siling", "Saliran dilepaskan ke ruang siling", "Ubah laluan saliran, kemudian baiki papan"],
            ["Ais pada unit dalaman, kemudian lopak", "Aliran udara terhad, atau kebocoran gas perlahan", "Penapis, kemudian gegelung, kemudian ujian tekanan"],
            ["Air pada unit luaran", "Kondensat normal, atau saliran yang berakhir di tempat salah", "Alihkan alur keluar dari dinding dan laluan"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "一、排水堵了 —— 八成时候的答案",
          paragraphs: [
            "冷凝水不断在盘管上形成，流进接水盘，再经一根细软管排出。在马来西亚的湿度下，一台壁挂机产水量惊人 —— 一间有人活动的房间一天好几升。那根软管很细、坡度很浅，末端在您从来不看的地方。",
            "管里会长生物膜，灰尘和虫子的碎屑也一起进去。一年之内有效内径可以少一半，两年之内可以彻底封死。封死以后接水盘满了，水就近找缝，从外壳淌到您的墙上。",
            "判断点是水出现在哪里：通常是室内机底边一整条线，而不是喷溅。如果机器在运转、水从底下持续滴下来，排水堵塞是第一个假设，而且大约八成是对的。",
          ],
        },
        {
          heading: "二、接水盘或软管坏了，而不是堵了",
          paragraphs: [
            "接水盘是盘管下方一个成型塑料或薄金属的托盘。年头久了，塑料会在排水口那儿裂 —— 也就是软管接头的地方，也正是受力最大的地方。裂开的接头漏起来跟排水堵塞一模一样，而通排水一点用都没有。",
            "软管也会坏：便宜的透明管在出墙那段被紫外线晒脆、裂开；当初只是硬套上去、没正经装配的接头，时间一长就脱开。",
            "测试很简单。如果排水是通的、而漏还在继续，问题就在接水盘或接头。换盘比通排水是大得多的活；而一个通完不试水流就走的技师，两周后会再来一趟。",
          ],
        },
        {
          heading: "三、机器结冰，然后化",
          paragraphs: [
            "会结冰的机器在化霜时一下子出很多水 —— 往往是在关机半小时之后，而不是运转当中。那个时间点就是线索。机器关着、地上有水，加上刚才看得见盘管结霜，指向结冰，不是排水。",
            "结冰有它自己那张短清单：盘管脏了挡风、风轮脏了同样挡风、漏气导致冷媒不足、或者热敏电阻读数错让机器永不停机。每一种修法都不同，而其中只有一种是清洗活。",
            "如果您的机器结冰，别只是把温度调高。它会再结一次。",
          ],
        },
        {
          heading: "四、水没地方去",
          paragraphs: [
            "这一条在装修过的单位和原排水点被拆掉的公寓里很常见。软管被改到墙腔里、花池里、或者共用管井里 —— 目的端一满就倒灌，水回到机器。",
            "我们见得最多的是改成开放式的厨房（排水原来穿过的那道墙没了），以及邻居装修把共用排水口堵掉的公寓。水只在长时间高负荷时出现、干燥天气就停 —— 那说明排水能力不够，而不是半堵。",
          ],
        },
        {
          heading: "头十分钟该做什么",
          paragraphs: [
            "关机。水加上一台通电运转的电器，是这个问题里唯一真正危险的部分 —— 关掉就没了。",
            "在漏水处放个桶或毛巾；够得着的话，看看室外排水口还在不在滴。如果室内在漏而室外照常滴，堵塞在出口下游、或者问题在接水盘。如果室外完全不滴了，堵塞在出口上游，冲一次大概率能解决。",
            "不要为了「看看会不会自己好」而继续开机。它不会好，而水会去找石膏板、找檐口、最后找墙背后那个衣柜。",
          ],
        },
        {
          heading: "为什么我们冲，而不是捅",
          paragraphs: [
            "这行里的快速修法，是拿一根铁丝往下捅，捅到水动了为止。它能让水流通两个星期 —— 因为它是在堵塞物上戳了个洞，而不是把堵塞物拿掉；生物膜很快又会在那个洞周围合上。",
            "正经的疏通是从室内端加压冲洗、把接水盘洗干净，然后做一次跑几分钟的水流测试。更花时间、也更贵，但那是「修好了」和「还要再来」的区别。",
          ],
        },
        {
          heading: "什么时候该换，而不是修",
          paragraphs: [
            "如果接水盘裂了不止一处，或者裂口在接口处、而机器老到零件已经不生产了，替换盘可能买不到，或者价钱接近新机的一大部分。两个数字我们都会说，不会推着您走。",
            "如果同一根软管一年要通三次，那是坡度不对或管径太小 —— 该做的是重新走管，而不是再冲一次。那是个小活，而且能把循环结束掉。",
          ],
        },
      {
        heading: "水从哪里出来，就说明了是什么问题",
        paragraphs: [
          "同一个故障，水从不同地方出来，看起来完全不一样；而「位置」是您手上最快的诊断 —— 比任何人赶到都快。",
        ],
        table: {
          head: ["在哪里看到", "最可能的原因", "它需要什么"],
          rows: [
            ["从出风口滴到前面地板上", "接水盘溢出，通常是排水堵了", "从出口端疏通，不是从里面戳"],
            ["顺着机器后面的墙流下来", "排水管脱落，或接水盘裂了", "拆机壳，把接头重做"],
            ["水沿着管子的保温走", "没包保温、或保温破开的地方结露", "整段重包保温"],
            ["天花上一块湿斑", "排水排进了天花夹层", "改排水走向，再修板"],
            ["室内机结冰，然后一汪水", "风量不足，或慢性漏气", "先滤网，再盘管，再打压"],
            ["室外机旁边有水", "正常冷凝水，或排水末端位置不对", "把出水口改离墙面和走道"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["repair", "servicing"],
      problems: ["waterLeaking", "freezing"],
    },
  faqs: {
    en: [
      {
        question: "Can a dripping unit be fixed without opening the casing?",
        answer: "Sometimes, and only in the blocked-drain case: a wet vacuum at the outlet clears the biofilm and is genuinely the whole fix. What cannot be fixed from outside is a cracked pan, a disconnected hose or a drain with the wrong fall, and a crew that only pokes the outlet will be back.",
      },
      {
        question: "Why does it drip only when the weather is very humid?",
        answer: "Because the coil is producing more condensate than the drain can move, or because a joint that is only just sealed lets go under load. Both point to the same first step: flush the drain and check the pan before anything is replaced.",
      },
      {
        question: "Is a ceiling stain always a drain problem?",
        answer: "Almost always, unless there is a roof or a pipe above. A unit that discharges into the ceiling void stains slowly and is easy to mistake for a roof leak, so ask whether the drain outlet goes somewhere you can see.",
      },
      {
        question: "Can I still use the unit while it is dripping?",
        answer:
          "Only briefly, and not over anything electrical. Water inside the casing usually means a blocked drain or ice, and continued running makes both worse. Switch it off and get the drain seen to.",
      },
      {
        question: "Why does it only leak on very humid days?",
        answer:
          "Because the drain is nearly blocked: it copes with normal condensate and overflows when the load peaks. That is the cheapest moment to clear it, before it becomes a permanent leak.",
      },
    ],
    ms: [
      {
        question: "Bolehkah unit yang menitis dibaiki tanpa membuka selongsong?",
        answer: "Kadangkala, dan hanya dalam kes saliran tersumbat: vakum basah di alur keluar membersihkan biofilem dan benar-benar penyelesaian penuh. Yang tidak boleh dibaiki dari luar ialah dulang retak, hos tercabut atau saliran dengan cerun salah, dan krew yang hanya mencucuk alur keluar akan kembali.",
      },
      {
        question: "Kenapa ia menitis hanya bila cuaca sangat lembap?",
        answer: "Kerana gegelung menghasilkan lebih banyak kondensat daripada yang boleh dialirkan saliran, atau kerana sambungan yang baru cukup kedap gagal di bawah beban. Kedua-duanya menunjuk kepada langkah pertama yang sama: kumbah saliran dan periksa dulang sebelum apa-apa diganti.",
      },
      {
        question: "Adakah kesan siling selalu masalah saliran?",
        answer: "Hampir selalu, kecuali ada bumbung atau paip di atas. Unit yang melepaskan ke ruang siling mengotorkan perlahan dan mudah disalah anggap sebagai kebocoran bumbung, jadi tanya sama ada alur keluar saliran pergi ke tempat yang anda boleh lihat.",
      },
      {
        question: "Bolehkah saya terus menggunakan unit semasa ia menitis?",
        answer:
          "Hanya sebentar, dan bukan di atas apa-apa yang berkenaan elektrik. Air dalam selongsong biasanya bermakna saliran tersumbat atau ais, dan penggunaan berterusan memburukkan kedua-duanya. Matikan dan dapatkan saliran diperiksa.",
      },
      {
        question: "Kenapa ia hanya bocor pada hari sangat lembap?",
        answer:
          "Kerana saliran hampir tersumbat: ia menampung kondensat biasa dan melimpah apabila beban memuncak. Itulah saat paling murah untuk membersihkannya, sebelum ia menjadi kebocoran kekal.",
      },
    ],
    zh: [
      {
        question: "不拆机壳，滴水能修好吗？",
        answer: "有时能，而且只限「排水堵了」这种：在出口用湿式吸尘器把生物膜抽掉，那确实就是完整的修法。外面修不了的，是接水盘裂了、软管脱落、或者坡度做反 —— 只在出口戳一戳的班组，一定还会回来。",
      },
      {
        question: "为什么只在很潮湿的天气才滴？",
        answer: "因为盘管产生的冷凝水超过了排水能带走量；或者一个「勉强算密封」的接头在负荷下失守。两者都指向同一个第一步：先疏通排水、检查接水盘，再谈换东西。",
      },
      {
        question: "天花上的水痕一定都是排水问题吗？",
        answer: "几乎总是，除非上面有屋顶或水管。把排水排进天花夹层的机器，是慢慢染上去的，很容易被当成屋顶漏水 —— 所以问一句：排水出口去了一个您看得见的地方吗？",
      },
      {
        question: "还在滴水的时候能继续用吗？",
        answer:
          "最多短时间，而且不要在有电的东西上方。水出现在外壳里，通常是排水堵了或结冰，继续开会把两个都弄得更糟。关机，安排人看排水。",
      },
      {
        question: "为什么只在很潮的日子才漏？",
        answer:
          "因为排水快堵满了：平时能应付，负荷一高就溢出。这是最便宜的时候去通，别等它变成常漏。",
      },
    ],
  },
  },
  {
    slug: "aircond-installation-cost-guide",
    categoryKey: "pricing",
    category: { en: "Pricing", ms: "Harga", zh: "价格" },
    title: {
      en: "What an air-cond installation really costs in the Klang Valley — and what the cheap quote leaves out",
      ms: "Berapa sebenarnya kos pemasangan aircond di Lembah Klang — dan apa yang ditinggalkan oleh sebut harga murah",
      zh: "巴生谷装一台空调到底多少钱 —— 以及低价报价里少了什么",
    },
    excerpt: {
      en: "Two quotes for the same unit can differ by four hundred ringgit and both be honest. Here is the line item where they differ, and how to read it before you decide.",
      ms: "Dua sebut harga untuk unit yang sama boleh berbeza empat ratus ringgit dan kedua-duanya jujur. Inilah item di mana ia berbeza, dan cara membacanya sebelum anda memutuskan.",
      zh: "同一台机的两份报价可以差四百令吉，而且两份都是诚实的。差别在那个行项上 —— 以下是怎么读懂它。",
    },
    date: "2026-12-01",
    readingMinutes: 6,
    image: {
      src: "/blog/aircond-installation-cost-guide.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A technician unpacking a new indoor unit beside coiled copper pipes, bracket and a quote sheet",
        ms: "Juruteknik membuka unit dalaman baharu di sebelah paip tembaga bergulung, pendakap dan helaian sebut harga",
        zh: "技师拆开新室内机包装，旁边是盘好的铜管、支架和报价单",
      },
    },
    body: {
      en: [
        {
          heading: "The parts of a price nobody itemises",
          paragraphs: [
            "An installation quote is usually one number. That number is made of six things, and only two of them are visible on the invoice: the unit, the bracket, the copper pipe run, the drain route, the electrical connection, and the labour including the vacuum and commissioning.",
            "The unit and bracket are commodity — everybody quotes roughly the same. The variability is in the pipe run, the drain and the electrical work, because those are the parts that depend on your building rather than the box.",
            "So when a quote is four hundred ringgit cheaper, the saving is almost never on the unit. It is on one of the three building-dependent items, and the question worth asking is which one and what happens later.",
          ],
        },
        {
          heading: "Copper pipe: length, gauge and insulation",
          paragraphs: [
            "Most installations include a standard run of three to five metres. Beyond that, pipe is a per-metre charge, and it varies with the gauge. Thin-walled pipe is cheaper and also thinner, which matters because the system pressure in an R32 or R410A unit is high.",
            "Insulation is where the quiet savings happen. Good closed-cell insulation at adequate thickness costs a little more and stops the pipe sweating; the thin foam used on cheap jobs perishes in two or three years in this climate, the pipe sweats, and the wall behind it goes mouldy. Nobody notices until the wardrobe back panel is black.",
            "Ask for the gauge and the insulation thickness in the quote. A company that can quote those two numbers does this properly.",
          ],
        },
        {
          heading: "The drain: the single most common corner cut",
          paragraphs: [
            "The drain is the cheapest line item and the one that causes the most callbacks. A proper job runs the hose at a continuous fall, insulated where it passes a warm space, and terminated at a discharge point that will not back up — or into a pump if gravity is impossible.",
            "A cheap job runs it into a wall cavity, a planter, or a shared shaft and hopes. That is free on the day and costs a ceiling stain later.",
            "If your installation is in a basement or a unit below the discharge level, it needs a condensate pump. If the quote does not mention one and the geometry demands one, the quote is not finished.",
          ],
        },
        {
          heading: "The vacuum, which is invisible and non-negotiable",
          paragraphs: [
            "Before charging, the system must be evacuated to remove air and moisture. Moisture in a refrigeration circuit forms acid, and acid eats compressor windings. It is the single most consequential step in an installation and it takes twenty to forty minutes with equipment nobody photographs.",
            "Because it is invisible, it is the step most often skipped when a crew is behind schedule. The symptom appears six to eighteen months later as a compressor that fails early, and by then the installer has been paid and is not answering.",
            "Ask directly: will you vacuum to below 500 microns and hold it for ten minutes, and will the reading be on my paperwork? A yes is a good sign. A vague answer is the answer.",
          ],
        },
        {
          heading: "The electrical connection, and why it is a separate trade",
          paragraphs: [
            "An air-cond point needs its own circuit and its own protection. If your house does not have one, that is electrician work, not air-cond work, and a company that does it anyway without an earth is creating a hazard.",
            "This is often where a cheap quote is genuinely cheaper and genuinely worse: tapping an existing lighting circuit is free, and it is also the cause of lights that dim when the compressor starts, of nuisance tripping, and of a fire risk nobody thinks about until it happens.",
            "A proper quote states whether the point already exists and, if not, whether the electrician is included.",
          ],
        },
        {
          heading: "What the price gap usually comes down to",
          paragraphs: [
            "Same unit, same room, two quotes four hundred apart. In our experience the difference is almost always: a shorter included pipe run, thinner insulation, a drain run into the nearest hole, no vacuum, and no commissioning readings.",
            "None of those are visible on the day. All of them are visible in year two.",
            "The fair way to compare two quotes is not the total. It is the included pipe length, the insulation spec, the drain route and termination, whether the vacuum and commissioning are stated, and whether the disposal of the old unit is included. Five questions, and the honest quotes will answer all five.",
          ],
        },
        {
          heading: "What we will not do to win a price",
          paragraphs: [
            "We will not skip the vacuum, reuse an old line set without pressure testing it, or run a drain into a cavity to save a metre. Those are the three ways installations are made cheap, and each one produces a callback we would rather not have.",
            "What we will do is tell you when the honest answer is that a cheaper configuration is fine for your situation — a short run, an existing electrical point, a straightforward drain. That is a real saving and it does not come back to bite you.",
          ],
        },
      {
        heading: "What pushes a quote up, and the question to ask each time",
        paragraphs: [
          "Two quotes for the same unit can differ by a lot without either being dishonest. These six lines are where the difference usually sits, and each has a question that makes it visible before you pay.",
        ],
        table: {
          head: ["Line", "Why it appears", "Ask this"],
          rows: [
            ["Pipe run beyond the included length", "Copper, insulation and labour are charged per metre", "How many metres are included, and how long is my run?"],
            ["High floor or no lift access", "Carrying a condenser up stairs is time and risk", "Is the floor charge in this figure?"],
            ["Ledge or external work", "Fall protection and a second person", "Who provides the anchor, and is it in the price?"],
            ["Concealed route or ceiling access", "Cutting and making good is a different trade", "Does this include patching, or only the hole?"],
            ["Removing the old unit", "Gas recovery, dismantling, disposal", "Is removal and disposal both included?"],
            ["Electrical work", "A new point or a longer circuit", "Is that your electrician or mine?"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Bahagian harga yang tiada siapa itemkan",
          paragraphs: [
            "Sebut harga pemasangan biasanya satu angka. Angka itu diperbuat daripada enam perkara, dan hanya dua kelihatan pada invois: unit, braket, laluan paip tembaga, laluan saliran, sambungan elektrik, dan buruh termasuk vakum dan pentauliahan.",
            "Unit dan braket ialah komoditi — semua orang menyebut lebih kurang sama. Kebolehubahan ada pada laluan paip, saliran dan kerja elektrik, kerana itulah bahagian yang bergantung pada bangunan anda dan bukan pada kotak.",
            "Jadi apabila sebut harga empat ratus ringgit lebih murah, penjimatannya hampir tidak pernah pada unit. Ia pada salah satu daripada tiga item bergantung bangunan itu, dan soalan yang wajar ditanya ialah yang mana dan apa yang berlaku kemudian.",
          ],
        },
        {
          heading: "Paip tembaga: panjang, tolok dan penebat",
          paragraphs: [
            "Kebanyakan pemasangan termasuk laluan standard tiga hingga lima meter. Melebihi itu, paip ialah caj setiap meter, dan ia berbeza mengikut tolok. Paip berdinding nipis lebih murah dan juga lebih nipis, yang penting kerana tekanan sistem dalam unit R32 atau R410A tinggi.",
            "Penebat ialah tempat penjimatan senyap berlaku. Penebat sel tertutup yang baik pada ketebalan mencukupi berharga sedikit lebih dan menghalang paip berpeluh; busa nipis yang digunakan pada kerja murah reput dalam dua atau tiga tahun dalam iklim ini, paip berpeluh, dan dinding di belakangnya berkulat. Tiada siapa perasan sehingga panel belakang almari menjadi hitam.",
            "Minta tolok dan ketebalan penebat dalam sebut harga. Syarikat yang boleh menyebut dua angka itu melakukan ini dengan betul.",
          ],
        },
        {
          heading: "Saliran: sudut yang paling biasa dipotong",
          paragraphs: [
            "Saliran ialah item termurah dan yang menyebabkan paling banyak panggilan balik. Kerja yang betul menjalankan hos pada kecondongan berterusan, berpenebat di tempat ia melalui ruang hangat, dan berakhir di titik pelepasan yang tidak akan tersekat — atau ke dalam pam jika graviti mustahil.",
            "Kerja murah menjalankannya ke dalam rongga dinding, pasu tanaman, atau syaf kongsi dan berharap. Itu percuma pada hari itu dan berharga kesan siling kemudian.",
            "Jika pemasangan anda di bawah tanah atau unit di bawah paras pelepasan, ia memerlukan pam kondensat. Jika sebut harga tidak menyebutnya sedangkan geometri menuntutnya, sebut harga itu belum selesai.",
          ],
        },
        {
          heading: "Vakum, yang tidak kelihatan dan tidak boleh dirunding",
          paragraphs: [
            "Sebelum mengisi, sistem mesti divakum untuk membuang udara dan kelembapan. Kelembapan dalam litar penyejukan membentuk asid, dan asid memakan belitan kompressor. Ia langkah paling berkesan dalam pemasangan dan ia mengambil dua puluh hingga empat puluh minit dengan peralatan yang tiada siapa bergambar.",
            "Kerana ia tidak kelihatan, ia langkah yang paling kerap dilangkau apabila krew ketinggalan jadual. Gejalanya muncul enam hingga lapan belas bulan kemudian sebagai kompressor yang gagal awal, dan pada masa itu pemasang sudah dibayar dan tidak menjawab.",
            "Tanya terus: adakah anda akan vakum di bawah 500 mikron dan menahannya sepuluh minit, dan adakah bacaan itu pada dokumen saya? Jawapan ya ialah tanda baik. Jawapan kabur ialah jawapannya.",
          ],
        },
        {
          heading: "Sambungan elektrik, dan mengapa ia bidang berasingan",
          paragraphs: [
            "Titik aircond memerlukan litar sendiri dan perlindungan sendiri. Jika rumah anda tiada, itu kerja juruelektrik, bukan kerja aircond, dan syarikat yang tetap melakukannya tanpa pembumian sedang mencipta bahaya.",
            "Di sinilah sebut harga murah benar-benar lebih murah dan benar-benar lebih buruk: mengambil daripada litar lampu sedia ada adalah percuma, dan ia juga punca lampu malap apabila kompressor bermula, trip yang menjengkelkan, dan risiko kebakaran yang tiada siapa fikirkan sehingga ia berlaku.",
            "Sebut harga yang betul menyatakan sama ada titik itu sudah ada dan, jika tidak, sama ada juruelektrik termasuk.",
          ],
        },
        {
          heading: "Apa yang biasanya menjadi jurang harga",
          paragraphs: [
            "Unit sama, bilik sama, dua sebut harga berbeza empat ratus. Pada pengalaman kami perbezaannya hampir selalu: laluan paip termasuk lebih pendek, penebat lebih nipis, saliran ke lubang terdekat, tiada vakum, dan tiada bacaan pentauliahan.",
            "Tiada satu pun kelihatan pada hari kejadian. Semuanya kelihatan pada tahun kedua.",
            "Cara adil membandingkan dua sebut harga bukan jumlahnya. Ia ialah panjang paip termasuk, spesifikasi penebat, laluan dan penghujung saliran, sama ada vakum dan pentauliahan dinyatakan, dan sama ada pelupusan unit lama termasuk. Lima soalan, dan sebut harga yang jujur akan menjawab kelimanya.",
          ],
        },
        {
          heading: "Apa yang kami tidak akan lakukan untuk menang harga",
          paragraphs: [
            "Kami tidak akan melangkau vakum, menggunakan semula set paip lama tanpa menguji tekanannya, atau menjalankan saliran ke dalam rongga untuk menjimatkan satu meter. Itu tiga cara pemasangan dijadikan murah, dan setiap satu menghasilkan panggilan balik yang kami lebih suka elakkan.",
            "Apa yang kami akan lakukan ialah memberitahu anda apabila jawapan jujurnya ialah konfigurasi lebih murah memadai untuk keadaan anda — laluan pendek, titik elektrik sedia ada, saliran mudah. Itu penjimatan sebenar dan ia tidak kembali menggigit.",
          ],
        },
      {
        heading: "Apa yang menaikkan sebut harga, dan soalan untuk setiap satu",
        paragraphs: [
          "Dua sebut harga untuk unit yang sama boleh berbeza jauh tanpa mana-mana tidak jujur. Enam baris ini tempat perbezaannya biasanya berada, dan setiap satu ada soalan yang menjadikannya kelihatan sebelum anda membayar.",
        ],
        table: {
          head: ["Baris", "Kenapa ia muncul", "Tanya ini"],
          rows: [
            ["Laluan paip melebihi panjang termasuk", "Tembaga, penebat dan buruh dicaj per meter", "Berapa meter termasuk, dan berapa panjang laluan saya?"],
            ["Tingkat tinggi atau tiada akses lif", "Membawa kondenser naik tangga ialah masa dan risiko", "Adakah caj tingkat dalam angka ini?"],
            ["Kerja birai atau luaran", "Perlindungan jatuh dan orang kedua", "Siapa menyediakan sauh, dan adakah ia dalam harga?"],
            ["Laluan tersembunyi atau akses siling", "Memotong dan menampal ialah kerja tukang lain", "Adakah ini termasuk menampal, atau lubang sahaja?"],
            ["Menanggalkan unit lama", "Pemulihan gas, penanggalan, pelupusan", "Adakah penanggalan dan pelupusan kedua-duanya termasuk?"],
            ["Kerja elektrik", "Titik baharu atau litar lebih panjang", "Adakah itu juruelektrik anda atau saya?"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "报价里没人拆开写的那些部分",
          paragraphs: [
            "安装报价通常就一个数。那个数由六样东西组成，而发票上看得到的只有两样：机器、支架、铜管路、排水路径、电气接线，以及含抽真空和调试的工钱。",
            "机器和支架是大宗货 —— 大家报的差不多。变量在管路、排水和电气上，因为那三样取决于您的房子，而不取决于那个箱子。",
            "所以当一份报价便宜四百令吉时，省下的几乎从来不是机器。省的是那三个「看房子」的项目之一 —— 而值得问的是：省的是哪一项，以后会发生什么。",
          ],
        },
        {
          heading: "铜管：长度、管径和保温",
          paragraphs: [
            "大多数安装含三到五米的标准长度。超出的按米计，而且随管径变价。薄壁管更便宜、也更薄 —— 这在 R32 或 R410A 系统里很重要，因为系统压力高。",
            "保温是「安静的省钱」发生的地方。足够厚度的闭孔保温贵一点，但能防止管子冒汗；便宜活用的薄泡棉在这种气候里两三年就烂，管子开始冒汗，背后的墙发霉。等到衣柜背板发黑，才发现。",
            "报价里让他写清管径和保温厚度。能报出这两个数的公司，是在正经做事。",
          ],
        },
        {
          heading: "排水：最常被砍的那一刀",
          paragraphs: [
            "排水是最便宜的行项，也是造成最多返工的一项。正经做法是让软管保持连续下坡、经过热区的地方包保温、末端接在一个不会倒灌的排放点 —— 或者如果重力做不到，就接一台排水泵。",
            "便宜的活是把它塞进墙腔、塞进花池、塞进共用管井，然后祈祷。当天免费，日后一块天花板水渍。",
            "如果您的车位在地下室、或者机组低于排放点，就必须有排水泵。报价没提、而实际必须有 —— 那份报价就没写完。",
          ],
        },
        {
          heading: "抽真空：看不见，也没得谈",
          paragraphs: [
            "充注之前，系统必须抽真空，把空气和水分抽掉。制冷回路里的水分会生成酸，酸会吃压缩机绕组。这是整个安装里后果最严重的一步，用没人会拍照的设备做二十到四十分钟。",
            "正因为看不见，它是工期一紧最常被跳过的一步。症状在六到十八个月后才出现 —— 压缩机提前报废，而那时装机的早收了钱、也不接电话了。",
            "直接问：你们会不会抽到 500 微米以下并保压十分钟，读数会不会写在我的单子上？回答「会」是好兆头。回答含糊，那就是回答。",
          ],
        },
        {
          heading: "电气接线，以及为什么那是另一门手艺",
          paragraphs: [
            "空调点要自己的回路和自己的保护。如果您家没有，那是电工的活，不是空调的活；而没有地线还照做的公司，是在制造危险。",
            "这里恰恰是便宜报价真的便宜、也真的更糟的地方：从现有照明回路引一条支路是免费的，但它也是压缩机一启动灯就暗、无故跳闸、以及一场没人想到的火灾隐患的原因。",
            "正经报价会写明：点位是否已存在；如果不存在，电工费是否包含。",
          ],
        },
        {
          heading: "价差通常落在哪里",
          paragraphs: [
            "同一台机、同一个房间，两份报价差四百。我们的经验是，差别几乎总是这几样：含的管长更短、保温更薄、排水就近找洞、不抽真空、没有调试读数。",
            "这些当天一样都看不见。第二年全都看得见。",
            "比较两份报价的公平方式不是总额，而是：含多少米管、保温规格、排水走向与末端、抽真空和调试是否写明、旧机清运是否包含。五个问题，诚实的报价五个都答得出来。",
          ],
        },
        {
          heading: "为了赢一个价，我们不会做的事",
          paragraphs: [
            "我们不会跳过抽真空、不会不试压就复用旧管路、不会为了省一米把排水塞进墙腔。那是把安装做便宜的三条路，而每一条都会带来一次我们宁可不接的返工。",
            "我们会做的是：当老实的答案是「您这种情况，便宜配置就够了」时告诉您 —— 管路短、电气点已有、排水简单。那是真正的省钱，而且不会回头咬您。",
          ],
        },
      {
        heading: "什么在推高报价，以及每一项该问的那句话",
        paragraphs: [
          "同一台机器的两份报价可以差很远，而两边都不算不老实。差别通常就在这六行上，每一行都有一个问法，让它在您付钱之前现形。",
        ],
        table: {
          head: ["项目", "它为什么出现", "这样问"],
          rows: [
            ["管路超出包含长度", "铜管、保温、工钱都按米算", "含几米？我家这段有多长？"],
            ["高楼层或没电梯", "把外机扛上楼是时间和风险", "楼层费算在这个数里了吗？"],
            ["机位或外墙作业", "防坠和第二个人", "锚点谁出？算在价里吗？"],
            ["暗管或天花检修", "开孔和修补是另一个工种", "这个价含修补，还是只含开洞？"],
            ["拆走旧机", "回收冷媒、拆卸、清运", "拆和清运都含吗？"],
            ["电力工程", "新点位或更长的回路", "这是你们的电工，还是我要另找？"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["installation"],
      problems: ["notCooling", "waterLeaking"],
    },
  faqs: {
    en: [
      {
        question: "Why is the cheapest quote usually the one that grows?",
        answer: "Because the cheapest quote is written against the smallest scope: the included pipe length is short, the bracket is the basic one, the drain is wiped rather than flushed, and the vacuum is skipped. The growth is not a scam; it is the missing work arriving later, at on-site prices.",
      },
      {
        question: "Should I pay a deposit for an installation?",
        answer: "For a job that needs a unit ordered, a deposit is normal and protects both sides. What matters is that it is paid to a company account, with a written note of what happens if you cancel or the date moves — not to a personal account with no paper.",
      },
      {
        question: "Does a higher price guarantee a better installation?",
        answer: "No, and this is where the guide matters more than the number. What guarantees a better installation is a scope that names the vacuum, the pipe length, the bracket and the drain flush — and a crew that will let you watch the vacuum stage without hurrying you away.",
      },
          {
            question:
              "Is copper pipe included in the installation price?",
            answer:
              "Seven feet of copper pair, seven feet of wiring, ten feet of drain and ten feet of insulation are included per unit. Anything beyond that is charged per foot at the published rate, and it is never discounted by quantity.",
          },
          {
            question:
              "Does the installation charge cover taking the old unit away?",
            answer:
              "No. Dismantling is its own approved line — RM 180 for a 3.0–3.5 HP wall unit, RM 280 for a cassette up to 4.5 HP and RM 350 from 5.0 HP. It is quoted separately so the installation price stays comparable between bids.",
          },
          {
            question:
              "Does the bulk discount reduce the material cost too?",
            answer:
              "No. The 5–25% ladder applies to the installation charge only. Copper, trunking, brackets, hacking, dismantling and transport stay at their published rates.",
          },
        ],
    ms: [
      {
        question: "Kenapa sebut harga termurah biasanya yang membesar?",
        answer: "Kerana sebut harga termurah ditulis terhadap skop terkecil: panjang paip termasuk pendek, braket ialah yang asas, saliran dilap dan bukan dikumbah, dan vakum dilangkau. Pertumbuhan itu bukan penipuan; ia kerja yang tertinggal tiba kemudian, pada harga di tapak.",
      },
      {
        question: "Patutkah saya membayar deposit untuk pemasangan?",
        answer: "Untuk kerja yang memerlukan unit ditempah, deposit itu normal dan melindungi kedua-dua pihak. Yang penting ialah ia dibayar ke akaun syarikat, dengan catatan bertulis tentang apa berlaku jika anda membatalkan atau tarikh berubah — bukan ke akaun peribadi tanpa kertas.",
      },
      {
        question: "Adakah harga lebih tinggi menjamin pemasangan lebih baik?",
        answer: "Tidak, dan di sinilah panduan ini lebih penting daripada angkanya. Yang menjamin pemasangan lebih baik ialah skop yang menyebut vakum, panjang paip, braket dan kumbahan saliran — dan krew yang membiarkan anda melihat peringkat vakum tanpa menyuruh anda beredar.",
      },
          {
            question:
              "Adakah paip tembaga termasuk dalam harga pemasangan?",
            answer:
              "Tujuh kaki tembaga, tujuh kaki wayar, sepuluh kaki saliran dan sepuluh kaki penebat termasuk bagi setiap unit. Melebihi itu dicaj mengikut kaki pada kadar yang diterbitkan, dan tidak didiskaun mengikut kuantiti.",
          },
          {
            question:
              "Adakah caj pemasangan termasuk membuang unit lama?",
            answer:
              "Tidak. Tanggal unit ialah baris berasingan — RM 180 untuk unit dinding 3.0–3.5 HP, RM 280 untuk cassette hingga 4.5 HP dan RM 350 dari 5.0 HP. Ia disebut berasingan supaya harga pemasangan kekal boleh dibandingkan.",
          },
          {
            question:
              "Adakah diskaun pukal mengurangkan kos bahan juga?",
            answer:
              "Tidak. Tangga 5–25% terpakai pada caj pemasangan sahaja. Tembaga, trunking, braket, hacking, tanggal unit dan pengangkutan kekal pada kadar yang diterbitkan.",
          },
        ],
    zh: [
      {
        question: "为什么最便宜的报价，往往就是会长大的那份？",
        answer: "因为最便宜的报价是照着最小的范围写的：含的管短、支架是最基本的、排水只擦不疏通、真空跳过。多出来的钱不是骗，是「漏掉的活」迟到，而且按现场价收。",
      },
      {
        question: "安装该付定金吗？",
        answer: "要订机的活，定金很正常，也保护双方。要紧的是：付到公司账户、写明取消或改期怎么办 —— 不是付到私人账户、连张纸都没有。",
      },
      {
        question: "贵的一定装得更好吗？",
        answer: "不一定，而这正是这份指南比数字更重要的地方。能保证装得更好的，是那份写明真空、管长、支架、疏通排水的范围 —— 以及一组愿意让您看着抽真空、不催您走开的师傅。",
      },
          {
            question:
              "安装价里包含铜管吗？",
            answer:
              "每台包含七英尺铜管、七英尺电线、十英尺排水与十英尺保温。超出部分按英尺以公布价计，且不随数量打折。",
          },
          {
            question:
              "安装费包含拆走旧机吗？",
            answer:
              "不包含。拆机是独立核准项 —— 3.0–3.5 匹壁挂机 RM 180，4.5 匹以下天花机 RM 280，5.0 匹起 RM 350。单独列出，才能让各家的安装价可以直接比较。",
          },
          {
            question:
              "批量折扣会连材料费一起减吗？",
            answer:
              "不会。5–25% 的阶梯只打在安装费上。铜管、线槽、支架、打墙、拆机与运输都按公布价。",
          },
        ],
  },
  },
  {
    slug: "aircond-lifespan-malaysia",
    categoryKey: "guides",
    category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
    title: {
      en: "How long does an air-cond actually last in Malaysia? The repairs that decide it",
      ms: "Berapa lama aircond sebenarnya bertahan di Malaysia? Pembaikan yang menentukannya",
      zh: "在马来西亚，一台空调用得了多久？决定它的是这几次维修",
    },
    excerpt: {
      en: "The compressor is not what kills a unit. Three cheaper parts and one habit are, and you can watch for all four.",
      ms: "Kompressor bukan yang mematikan unit. Tiga alat ganti lebih murah dan satu tabiat, dan anda boleh memerhati kesemuanya.",
      zh: "杀死一台机的不是压缩机。是三样更便宜的零件和一个习惯 —— 而这四样您都能盯住。",
    },
    date: "2026-12-01",
    readingMinutes: 5,
    image: {
      src: "/blog/aircond-lifespan-malaysia.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A rusty, yellowed outdoor condenser unit on a weathered bracket outside a terrace house",
        ms: "Unit kondensor luaran berkarat dan menguning pada pendakap usang di luar rumah teres",
        zh: "排屋外墙的老旧支架上，一台生锈发黄的室外冷凝器",
      },
    },
    body: {
      en: [
        {
          heading: "The honest range, and why it is a range",
          paragraphs: [
            "A wall unit in a Malaysian bedroom, serviced on schedule, with a correct installation and a drain that is cleared: ten to fifteen years is normal and fifteen-plus is not rare. The same unit installed without a vacuum, in a room with a blocked drain and no filter routine, will be scrap in five.",
            "That spread is not marketing. It is the difference between a machine being asked to do its job and a machine being asked to do its job while fighting four things at once. The four things are what this page is about.",
            "What is genuinely true is that the compressor is rarely the first thing to fail, which is why the phrase 'the compressor is gone' is usually a symptom description rather than a diagnosis.",
          ],
        },
        {
          heading: "One: the capacitor, the cheapest thing that kills compressors",
          paragraphs: [
            "A run capacitor helps the compressor motor start and run. It is a small cylinder that costs very little to replace, and it drifts out of tolerance with age and heat. When it drifts, the compressor draws a higher starting current, runs hotter, and eventually refuses to start.",
            "That last stage is when most people call, and by then the compressor may have been damaged by months of hard starting. It is the single most common avoidable failure in this trade: a cheap part, checked in thirty seconds with a meter, replaced in twenty minutes.",
            "If your technician does not check the capacitor during a service, ask why. It is on the checklist page for a reason.",
          ],
        },
        {
          heading: "Two: the drain, and the ceiling it ruins",
          paragraphs: [
            "A blocked drain does not damage the compressor, but it damages the building, and in a condominium that can cost more than the unit. Water finds plasterboard, cornice, wardrobe backing and the neighbour below.",
            "The more insidious version is a drain that is partially clear for years. The pan stays wet, the pan rusts at the seam, and the day it perforates you have a leak that no amount of clearing will fix.",
            "Clearing the drain is a five-minute job done as part of a service. Not doing it is how a maintenance cost becomes a renovation cost.",
          ],
        },
        {
          heading: "Three: the coil coating, and what corrosive cleaners do to it",
          paragraphs: [
            "Modern coils carry a blue hydrophilic coating that sheds condensate and resists corrosion. Strong alkaline or acid cleaners strip it. The coil still looks clean afterwards, which is why nobody connects the two, and then it starts corroding from the fin edges inward.",
            "This is one of the few places where a 'stronger' clean is worse than a gentler one. A coil-safe cleaner used properly does the job; an aggressive one buys you a clean coil and a shorter life.",
            "If a company advertises 'acid wash' as a premium service, that is information.",
          ],
        },
        {
          heading: "Four: the habit — running it with a blocked filter",
          paragraphs: [
            "A blocked filter starves the coil of air. The coil gets colder than it should, it ices, and the unit short-cycles. The compressor runs longer per cooling hour and the oil in the system migrates away from where it needs to be.",
            "None of this announces itself. The unit still cools — a bit less each month — and the failure, when it comes, is attributed to age.",
            "This is why washing a filter every two to four weeks is the highest-return maintenance action available to you, and it costs nothing but time.",
          ],
        },
        {
          heading: "The repair that should make you replace instead",
          paragraphs: [
            "There is a threshold where repair stops making sense, and it is worth naming: when the cost of the repair exceeds roughly a third of a new installed unit, and the machine is over eight years old.",
            "Compressor replacement on an old unit usually crosses that line. So does an inverter board on a twelve-year-old unit, because the board is expensive and the rest of the machine is not getting younger.",
            "What does not cross it: a capacitor, a fan motor, a thermistor, a drain pan, a PCB on a newer unit. Those are all worth doing, and a company that quotes replacement for a failed capacitor is not diagnosing.",
          ],
        },
        {
          heading: "What actually extends life, in order of effect",
          paragraphs: [
            "Correct installation first — the vacuum, the charge by weight, the flare torqued properly. Everything else is downstream of that, and none of it is recoverable later.",
            "Then the filter routine, because it is frequent and free. Then servicing on the schedule your usage justifies. Then fixing leaks when they are found rather than topping up. Then not running the unit with the windows open, which is not a life-extending tip so much as a bill-reducing one.",
            "And one that is specific to this climate: keep the outdoor unit out of standing water and out of the sun where you can. A condenser in shade rejects heat more easily, and a compressor that is not fighting a 40-degree ambient lasts longer.",
          ],
        },
      {
        heading: "The signs of an ending, sorted by what they cost to ignore",
        paragraphs: [
          "Not every symptom is a death notice, but they are not equal either. Sorted by what happens if you do nothing, the list becomes a decisions table rather than a worry list.",
        ],
        table: {
          head: ["Sign", "What it means", "If you ignore it"],
          rows: [
            ["Rust through the casing or the drain pan", "The chassis is finished, whatever the compressor does", "Water in the wall, then a ceiling repair"],
            ["Compressor drawing high current", "It is failing, and it takes the breaker with it", "A trip that becomes a fire risk"],
            ["A third repair in two years", "The unit is now a monthly cost", "You pay for the fourth and the fifth"],
            ["Gas that disappears twice a season", "An unrepaired leak, not a topping-up habit", "Compressor damage from low charge"],
            ["Cooling fine, noise new", "Wear in a bearing or a loose mount", "A seized fan, and a bigger bill"],
            ["Yellowed, brittle casing", "Sun and age, cosmetic only", "Nothing — but it tells you the rest is old too"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Julat yang jujur, dan mengapa ia julat",
          paragraphs: [
            "Unit dinding di bilik tidur Malaysia, diservis mengikut jadual, dengan pemasangan betul dan saliran yang dibersihkan: sepuluh hingga lima belas tahun adalah biasa dan lima belas lebih bukan jarang. Unit yang sama dipasang tanpa vakum, dalam bilik dengan saliran tersumbat dan tiada rutin penapis, akan menjadi besi buruk dalam lima tahun.",
            "Sebaran itu bukan pemasaran. Ia perbezaan antara mesin yang diminta melakukan kerjanya dan mesin yang diminta melakukan kerjanya sambil bergelut dengan empat perkara serentak. Empat perkara itulah fokus halaman ini.",
            "Yang benar-benar benar ialah kompressor jarang menjadi perkara pertama yang gagal, itulah sebabnya frasa 'kompressor dah rosak' biasanya penerangan gejala dan bukan diagnosis.",
          ],
        },
        {
          heading: "Satu: kapasitor, perkara termurah yang membunuh kompressor",
          paragraphs: [
            "Kapasitor jalan membantu motor kompressor bermula dan berjalan. Ia silinder kecil yang berharga sangat sedikit untuk diganti, dan ia melencong keluar toleransi dengan usia dan haba. Apabila ia melencong, kompressor menarik arus permulaan lebih tinggi, berjalan lebih panas, dan akhirnya enggan bermula.",
            "Peringkat terakhir itulah apabila kebanyakan orang menelefon, dan pada masa itu kompressor mungkin sudah rosak akibat berbulan-bulan permulaan yang keras. Ia kegagalan paling biasa yang boleh dielakkan dalam bidang ini: alat ganti murah, diperiksa dalam tiga puluh saat dengan meter, diganti dalam dua puluh minit.",
            "Jika juruteknik anda tidak memeriksa kapasitor semasa servis, tanya mengapa. Ia ada dalam senarai semak atas sebab.",
          ],
        },
        {
          heading: "Dua: saliran, dan siling yang dirosakkannya",
          paragraphs: [
            "Saliran tersumbat tidak merosakkan kompressor, tetapi ia merosakkan bangunan, dan dalam kondominium itu boleh berharga lebih daripada unit itu. Air mencari papan eternit, cornice, belakang almari dan jiran di bawah.",
            "Versi lebih halus ialah saliran yang separa clear selama bertahun-tahun. Dulang kekal basah, dulang berkarat pada sambungan, dan hari ia berlubang anda ada kebocoran yang tiada berapa kali pembersihan boleh baiki.",
            "Membersihkan saliran ialah kerja lima minit yang dilakukan sebagai sebahagian daripada servis. Tidak melakukannya ialah cara kos penyelenggaraan menjadi kos pengubahsuaian.",
          ],
        },
        {
          heading: "Tiga: salutan gegelung, dan apa yang pencuci menghakis lakukan padanya",
          paragraphs: [
            "Gegelung moden membawa salutan hidrofilik biru yang menumpahkan kondensat dan menahan kakisan. Pencuci alkali atau asid kuat menanggalkannya. Gegelung masih kelihatan bersih selepas itu, itulah sebabnya tiada siapa mengaitkan keduanya, dan kemudian ia mula terkakis dari tepi sirip ke dalam.",
            "Ini salah satu daripada sedikit tempat di mana cucian 'lebih kuat' lebih buruk daripada yang lebih lembut. Pencuci selamat gegelung yang digunakan dengan betul melakukan tugasnya; yang agresif membeli anda gegelung bersih dan hayat lebih pendek.",
            "Jika sesebuah syarikat mengiklankan 'cucian asid' sebagai perkhidmatan premium, itu maklumat.",
          ],
        },
        {
          heading: "Empat: tabiat — menjalankannya dengan penapis tersumbat",
          paragraphs: [
            "Penapis tersumbat melaparkan gegelung daripada udara. Gegelung menjadi lebih sejuk daripada sepatutnya, ia berais, dan unit berkitar pendek. Kompressor berjalan lebih lama bagi setiap jam penyejukan dan minyak dalam sistem berhijrah jauh dari tempat ia perlu berada.",
            "Tiada satu pun daripada ini mengumumkan dirinya. Unit masih menyejuk — kurang sedikit setiap bulan — dan kegagalan, apabila tiba, dikaitkan dengan usia.",
            "Inilah sebabnya membasuh penapis setiap dua hingga empat minggu ialah tindakan penyelenggaraan pulangan tertinggi yang tersedia untuk anda, dan ia tidak memerlukan kos selain masa.",
          ],
        },
        {
          heading: "Pembaikan yang sepatutnya membuat anda mengganti",
          paragraphs: [
            "Ada ambang di mana pembaikan berhenti masuk akal, dan ia wajar dinamakan: apabila kos pembaikan melebihi kira-kira satu pertiga daripada unit baharu yang dipasang, dan mesin berusia lebih lapan tahun.",
            "Penggantian kompressor pada unit lama biasanya melepasi garis itu. Begitu juga papan inverter pada unit berusia dua belas tahun, kerana papannya mahal dan seluruh mesin tidak menjadi lebih muda.",
            "Yang tidak melepasi: kapasitor, motor kipas, termistor, dulang saliran, PCB pada unit lebih baharu. Semua itu wajar dibuat, dan syarikat yang menyebut penggantian untuk kapasitor yang gagal tidak sedang mendiagnosis.",
          ],
        },
        {
          heading: "Apa yang sebenarnya memanjangkan hayat, mengikut kesan",
          paragraphs: [
            "Pemasangan betul dahulu — vakum, cas mengikut berat, flare diketatkan dengan tork. Segala-gala yang lain mengikut daripadanya, dan tiada satu pun daripadanya boleh dipulihkan kemudian.",
            "Kemudian rutin penapis, kerana ia kerap dan percuma. Kemudian servis mengikut jadual yang dibenarkan penggunaan anda. Kemudian membaiki kebocoran apabila dijumpai dan bukan menambah gas. Kemudian tidak menjalankan unit dengan tingkap terbuka, yang bukan tip memanjangkan hayat tetapi tip mengurangkan bil.",
            "Dan satu yang khusus untuk iklim ini: jauhkan unit luaran daripada air bertakung dan daripada matahari jika boleh. Kondenser di tempat teduh lebih mudah membuang haba, dan kompressor yang tidak bergelut dengan persekitaran 40 darjah bertahan lebih lama.",
          ],
        },
      {
        heading: "Tanda-tanda penghujung, disusun mengikut kos mengabaikannya",
        paragraphs: [
          "Bukan setiap simptom ialah notis kematian, tetapi ia juga tidak sama berat. Disusun mengikut apa yang berlaku jika anda tidak berbuat apa-apa, senarai ini menjadi jadual keputusan dan bukan senarai kebimbangan.",
        ],
        table: {
          head: ["Tanda", "Apa maksudnya", "Jika diabaikan"],
          rows: [
            ["Karat menembusi selongsong atau dulang saliran", "Casis sudah tamat, apa pun kompressor buat", "Air dalam dinding, kemudian pembaikan siling"],
            ["Kompressor menarik arus tinggi", "Ia sedang gagal, dan ia membawa pemutus bersama", "Trip yang menjadi risiko kebakaran"],
            ["Pembaikan ketiga dalam dua tahun", "Unit kini kos bulanan", "Anda membayar yang keempat dan kelima"],
            ["Gas hilang dua kali semusim", "Kebocoran yang tidak dibaiki, bukan tabiat tambah gas", "Kerosakan kompressor akibat cas rendah"],
            ["Sejuk baik, bunyi baharu", "Haus pada galas atau tapak longgar", "Kipas tersekat, dan bil lebih besar"],
            ["Selongsong menguning dan rapuh", "Matahari dan usia, kosmetik sahaja", "Tiada — tetapi ia memberitahu bahawa yang lain juga tua"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "诚实的区间，以及为什么它是一个区间",
          paragraphs: [
            "马来西亚一间卧室里的壁挂机，按排期保养、安装正确、排水通着：十到十五年很正常，超过十五年也不少见。同一台机，没抽真空就装上去，房间排水堵着、滤网从不洗 —— 五年就进废铁堆。",
            "这个跨度不是营销话术。它是「一台机器被要求干它的活」和「一台机器被要求干它的活，同时还要跟四样东西搏斗」之间的差别。这一页讲的就是那四样。",
            "真正成立的一件事是：压缩机很少是第一个坏的东西 —— 所以「压缩机坏了」这句话，通常是在描述症状，不是在下诊断。",
          ],
        },
        {
          heading: "一、电容 —— 最便宜、却最能杀掉压缩机的零件",
          paragraphs: [
            "运行电容帮压缩机电机启动和运转。它是很小的一个圆柱体，换起来花不了多少钱，但会随年龄和温度漂出容差。一漂，压缩机的启动电流就更大、运行更热，最后干脆起不来。",
            "大多数人是在最后那个阶段才打电话的，而那时压缩机可能已经被几个月的艰难启动打伤了。这是这一行里最常见的、可以避免的失效：一个便宜的零件，用万用表三十秒能测，二十分钟能换。",
            "如果您的技师保养时不查电容，问一句为什么。它出现在那张清单上是有原因的。",
          ],
        },
        {
          heading: "二、排水 —— 以及它毁掉的那片天花板",
          paragraphs: [
            "排水堵不伤压缩机，但它伤房子 —— 在一套公寓里，那可能比机器本身还贵。水会去找石膏板、找檐口、找衣柜背板、找楼下的邻居。",
            "更阴的一种是「半通了好几年」。接水盘一直湿着，在接缝处生锈，等到锈穿的那天，您得到的是一个怎么通都通不好的漏水。",
            "通排水是保养里顺手五分钟的事。不做，就是把一笔保养费变成一笔装修费。",
          ],
        },
        {
          heading: "三、盘管涂层 —— 以及强效清洁剂对它做了什么",
          paragraphs: [
            "现代盘管有一层蓝色亲水涂层，用来排水、抗腐蚀。强碱或强酸清洁剂会把它洗掉。洗完盘管看起来还挺干净 —— 这就是没人把两者联系起来的原因 —— 然后它开始从翅片边缘往里锈。",
            "这是少数几个「洗得更猛反而更糟」的地方之一。用对盘管安全的清洁剂、按规矩用，活就干完了；用猛的，您换来的是一次干净的清洗和更短的寿命。",
            "如果一家公司把「酸洗」当高端服务来推销，那本身就是信息。",
          ],
        },
        {
          heading: "四、习惯 —— 滤网堵着还在开",
          paragraphs: [
            "滤网一堵，盘管就缺风。盘管变得比该有的更冷、结冰、机器开始短循环。每个制冷小时里压缩机要跑更久，而系统里的油会离开它该在的地方。",
            "这些都不吭声。机器还在制冷 —— 只是每个月少一点 —— 而等到失效来临，账都算到「用久了」头上。",
            "这就是为什么每两到四周洗一次滤网，是您手边回报最高的保养动作，而且除了时间不花别的。",
          ],
        },
        {
          heading: "哪种维修反而该让您换机",
          paragraphs: [
            "有一条线，过了修就不划算了，值得说出来：当维修费超过「新机连同安装」的大约三分之一，而机器已经八年以上。",
            "老机换压缩机通常就越过这条线。十二年机的变频板也是 —— 板子贵，而机器其余部分并不会变年轻。",
            "没越线的：电容、风扇电机、热敏电阻、接水盘、较新机上的电路板。这些都值得做；而给一个坏电容报换机的公司，不是在诊断。",
          ],
        },
        {
          heading: "真正延长寿命的，按效果排序",
          paragraphs: [
            "第一是装对 —— 抽真空、按重量充注、喇叭口按扭矩拧紧。其他一切都在这之后，而且没一样能事后补救。",
            "然后是滤网习惯，因为频率高、又不花钱。然后是按您使用强度该有的间隔做保养。然后是发现漏点就修，而不是加气。然后是不开着窗开机 —— 那倒不算延寿建议，算省电建议。",
            "还有一条是这个气候特有的：能让室外机不泡在积水里、不暴晒就尽量做到。阴处的冷凝器更容易排热，而一台不用跟 40 度环境搏斗的压缩机，活得更久。",
          ],
        },
      {
        heading: "「快到头了」的信号，按「不理它要付什么」排序",
        paragraphs: [
          "不是每个症状都是判决书，但它们也不等重。按「放着不管会怎样」来排，这张单就从「担心清单」变成「决策表」。",
        ],
        table: {
          head: ["信号", "它意味着", "放着不管"],
          rows: [
            ["机壳或接水盘锈穿", "底盘已经完了，压缩机再好也没用", "水进墙，然后修天花"],
            ["压缩机电流偏高", "它正在坏，而且会把电闸一起带走", "跳闸变成火灾风险"],
            ["两年内第三次维修", "这台机器已经是每月支出", "您会付第四次和第五次"],
            ["一季漏两次气", "是没修的漏，不是「习惯性加气」", "低压运转把压缩机弄坏"],
            ["制冷还好，多了个声音", "轴承磨损或脚垫松了", "风机卡死，账单更大"],
            ["机壳发黄变脆", "日晒和年纪，只是外观", "没什么 —— 但它说明其他部分也老了"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["servicing", "repair"],
      problems: ["notCooling", "compressor"],
    },
  faqs: {
    en: [
      {
        question: "How long does a split unit actually last in Malaysia?",
        answer: "There is no honest single number, and any page that prints one is guessing. What decides it is the drain staying clear, the coil being washed, the outdoor unit having airflow, and whether the unit is ever run with a blocked filter. A well-kept unit outlives a newer neglected one.",
      },
      {
        question: "Should I replace before it fails?",
        answer: "Only when a sign on the list above is already present — rust through the chassis, a compressor drawing high current, or a third repair in two years. Replacing a healthy eight-year-old unit because a calendar says so is spending money to feel organised.",
      },
      {
        question: "Does a wash extend life, or just comfort?",
        answer: "Both, and the life part is the less obvious one. A blocked coil raises the compressor current and its running temperature, which is exactly what shortens a compressor life. The comfort is what you notice; the years are what you do not.",
      },
      {
        question: "Does a more expensive unit really last longer in Malaysia's humidity?",
        answer:
          "Not by itself. Humidity attacks every brand equally; what separates them is how well the unit was installed and whether the coil was kept clean. A cheap unit serviced properly outlasts a premium one that never was.",
      },
      {
        question: "Is ten years a realistic expectation for a split unit?",
        answer:
          "For a well-maintained unit in a bedroom, yes. For a restaurant or a unit running ten hours a day, expect closer to six or seven before a major part fails.",
      },
    ],
    ms: [
      {
        question: "Berapa lama unit split sebenarnya bertahan di Malaysia?",
        answer: "Tiada satu angka yang jujur, dan mana-mana halaman yang mencetak satu angka sedang meneka. Yang menentukannya ialah saliran kekal jelas, gegelung dicuci, unit luaran mendapat aliran udara, dan sama ada unit pernah dijalankan dengan penapis tersumbat. Unit terjaga mengatasi unit lebih baharu yang diabaikan.",
      },
      {
        question: "Patutkah saya mengganti sebelum ia gagal?",
        answer: "Hanya apabila tanda dalam senarai di atas sudah ada — karat menembusi casis, kompressor menarik arus tinggi, atau pembaikan ketiga dalam dua tahun. Mengganti unit lapan tahun yang sihat kerana kalendar berkata begitu ialah membelanjakan wang untuk rasa teratur.",
      },
      {
        question: "Adakah cucian memanjangkan hayat, atau hanya keselesaan?",
        answer: "Kedua-duanya, dan bahagian hayat itu yang kurang jelas. Gegelung tersumbat menaikkan arus kompressor dan suhu operasinya, iaitu tepat apa yang memendekkan hayat kompressor. Keselesaan ialah apa yang anda perasan; tahun-tahunnya ialah apa yang anda tidak perasan.",
      },
      {
        question: "Adakah unit lebih mahal benar-benar tahan lebih lama dalam kelembapan Malaysia?",
        answer:
          "Bukan dengan sendirinya. Kelembapan menyerang setiap jenama sama rata; yang membezakan ialah sebaik mana unit dipasang dan sama ada gegelung dijaga bersih. Unit murah yang diservis betul mengatasi unit premium yang tidak pernah diservis.",
      },
      {
        question: "Adakah sepuluh tahun jangkaan realistik untuk unit split?",
        answer:
          "Untuk unit terjaga di bilik tidur, ya. Untuk restoran atau unit yang berjalan sepuluh jam sehari, jangkakan lebih dekat enam atau tujuh tahun sebelum bahagian utama gagal.",
      },
    ],
    zh: [
      {
        question: "马来西亚的分体机到底能用多久？",
        answer: "没有一个诚实的单一数字，任何印出一个数字的页面都在猜。决定它的是：排水是否一直通畅、盘管是否在洗、室外机有没有风、以及有没有人带着堵住的滤网在开机。养得好的旧机，会赢过被放着的新机。",
      },
      {
        question: "该不该在它坏之前就换？",
        answer: "只有上面那张表里的信号已经出现时才该 —— 机壳锈穿、压缩机电流偏高、两年内第三次维修。因为「日历说该换了」而换掉一台健康的八年机，是花钱买一种「有条理」的感觉。",
      },
      {
        question: "洗机是延长寿命，还是只是舒服？",
        answer: "两者都是，而「寿命」这半边不太明显。盘管堵住会推高压缩机电流和运转温度 —— 那正是缩短压缩机寿命的东西。舒服是您感觉得到的，那些年数是您感觉不到的。",
      },
      {
        question: "在马来西亚的湿度里，贵一点的机器真的更耐久吗？",
        answer:
          "不是自动的。湿度对每个品牌一视同仁；拉开差距的是装得好不好、翅片有没有保持干净。便宜机装对了、按时保养，会比从没保养过的高价机更耐用。",
      },
      {
        question: "分体机用十年是现实预期吗？",
        answer:
          "卧室里保养得好的机器，是。餐厅或一天跑十小时的机器，大件出问题前大概六年到七年。",
      },
    ],
  },
  },
  {
    slug: "aircond-brands-malaysia-what-matters",
    categoryKey: "guides",
    category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
    title: {
      en: "Air-cond brands in Malaysia: what actually separates them, and what a ranking will not tell you",
      ms: "Jenama aircond di Malaysia: apa yang sebenarnya membezakan, dan apa yang tidak diberitahu oleh senarai kedudukan",
      zh: "马来西亚的空调品牌：真正拉开差距的是什么，以及排行榜不会告诉您的事",
    },
    excerpt: {
      en: "We install these units every week and we do not sell them, so here is the honest version: no brand wins, and four things matter more than the badge.",
      ms: "Kami memasang unit ini setiap minggu dan kami tidak menjualnya, jadi ini versi jujurnya: tiada jenama menang, dan empat perkara lebih penting daripada lencananya.",
      zh: "我们每周都在装这些机器，但我们不卖机器 —— 所以这是老实的版本：没有哪个品牌赢，有四件事比那个标更重要。",
    },
    date: "2026-12-01",
    differentiator: {
      en:
        "This page is the method: what to check on the label, what a warranty really covers and where showroom claims fall apart. For the shortlist of brands, start with the brands guide.",
      ms:
        "Halaman ini kaedahnya: apa yang perlu diperiksa pada label, apa yang sebenarnya diliputi waranti, dan di mana dakwaan bilik pameran gugur. Untuk senarai jenama, mulakan dengan panduan jenama.",
      zh:
        "这页讲方法：标签上要看什么、保修实际保什么、展示厅的说法在哪里站不住脚。要看品牌清单，请从品牌指南开始。",
    },
    readingMinutes: 6,
    image: {
      src: "/blog/aircond-brands-malaysia-what-matters.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A row of unbranded wall-mounted air conditioners on a showroom wall with a shopper looking on",
        ms: "Deretan aircond dinding tanpa jenama di dinding bilik pameran dengan pembeli memerhati",
        zh: "展厅墙上一排无品牌挂机，一位顾客站在前面看",
      },
    },
    body: {
      en: [
        {
          heading: "Why we will not publish a ranking",
          paragraphs: [
            "Every 'best air-cond brand 2026' list you will read is written by someone selling air-conditioners, and the winner is usually the one with the best margin or the best affiliate rate. You can find those lists anywhere. What you cannot easily find is the thing that actually determines whether your unit is still working in year eight.",
            "We install and service units rather than stock them, so we have no inventory to move. What we do have is a view from the inside: which brands come back for the same repair, which ones are impossible to get parts for, and which ones quietly outlast their price tag.",
            "This page is that view, stripped of the fiction that one badge is best for everyone.",
          ],
        },
        {
          heading: "The maintenance partner that makes a brand good or bad",
          paragraphs: [
            "The single biggest determinant of how a brand treats you is not the brand. It is who services it locally and whether the parts network is deep or shallow. A mid-priced brand with a well-stocked local distributor beats a premium brand whose board has to be ordered and takes three weeks.",
            "Ask this before you buy: if the inverter board fails in year five, how long is the wait, and roughly what does it cost? A shop that answers in specifics is selling you something durable. One that says 'don't worry, got warranty' is answering a different question.",
            "This is also why a brand can be excellent in the Klang Valley and frustrating in a small town. The badge is the same; the network is not.",
          ],
        },
        {
          heading: "Efficiency: read the label, not the brochure",
          paragraphs: [
            "Malaysia's MEPS label carries a star rating and a CSPF figure. Those are the only efficiency numbers with a regulatory basis behind them, and they are directly comparable between brands.",
            "A five-star unit costs more up front and less to run. Whether that pays back depends on your run hours — the same arithmetic as the inverter question. High-use rooms: pay for the stars. Guest rooms: do not.",
            "What no brochure will tell you is the efficiency at part load, which is where a bedroom spends most of its life. Ask for the rated input power in watts alongside the rated cooling capacity; the ratio is what you actually pay for.",
          ],
        },
        {
          heading: "Refrigerant, because it decides your future servicing",
          paragraphs: [
            "R32 is the current default for new domestic units in Malaysia. R410A is still widely installed and still supported. R22 is legacy — units using it are ageing out and the refrigerant is increasingly expensive and restricted.",
            "R32 carries a mild flammability classification. That does not make a correctly installed unit dangerous, but it does mean the installation and the servicing should be done by someone who knows the difference. It is also mildly more efficient per kilogram, which is why the industry moved.",
            "If you are buying, buy R32 unless there is a specific reason not to. If you are servicing, know what is in your machine before anyone opens it — it is printed on the outdoor rating plate.",
          ],
        },
        {
          heading: "Noise, and the number nobody quotes",
          paragraphs: [
            "Indoor sound levels vary by several decibels between brands at the same capacity, and a few decibels is a perceptible difference in a bedroom at night. It is quoted in the technical sheet and almost never in the showroom.",
            "Outdoor unit noise matters more than people think in terrace housing, where the condenser sits near a neighbour's wall or a bedroom window two metres away. A quieter outdoor unit is worth paying for if the alternative is a complaint.",
            "Ask for both figures. If a salesperson cannot find them, that tells you how technical the sale is going to be.",
          ],
        },
        {
          heading: "The four things that outrank the brand",
          paragraphs: [
            "One: correct sizing in BTU for the room, calculated rather than guessed from floor area alone. Two: an installation that includes a proper vacuum and a charge by weight. Three: a drain that goes somewhere sensible. Four: a service schedule appropriate to how hard the unit works.",
            "Get those four right and a mid-market unit will serve you for a decade. Get them wrong and a premium unit will fail early and you will blame the badge.",
            "We have replaced Daikins installed without a vacuum and we have watched Acsons run for twelve years on a good install and a filter routine. That sentence is the whole page.",
          ],
        },
        {
          heading: "How to actually choose",
          paragraphs: [
            "Set your budget, then pick two or three models within it whose rated capacity matches your room and whose MEPS stars are acceptable. Check parts availability and service turnaround for each locally. Check the indoor and outdoor noise figures. Check the warranty terms properly — what is covered, for how long, and what voids it.",
            "Then choose the installer, because that is the decision that actually determines the outcome. Ask the five questions from our installation cost guide: pipe length, insulation spec, drain route, vacuum and commissioning, and old unit disposal.",
            "A good installer will tell you when a cheaper unit is the right call for your room. A bad one will tell you whatever closes the sale.",
          ],
        },
      {
        heading: "Five questions that change what the brand costs you",
        paragraphs: [
          "Two brands at the same price can cost very different amounts over eight years. These are the questions that reveal the difference, and all five can be asked in a showroom without any technical knowledge.",
        ],
        table: {
          head: ["Question", "The answer that costs you less", "The answer that costs more later"],
          rows: [
            ["Does this workshop stock the board for this model?", "Yes, or it can name the lead time", "We order it when needed"],
            ["How many technicians are trained on this brand?", "More than one crew", "One person, who may be on leave"],
            ["Which refrigerant, and is it available here?", "R32 or R410A, stocked locally", "A gas that has to be ordered in"],
            ["Who registers the warranty, and when?", "They do, on the day, with a copy", "You post it in, and find out later you did not"],
            ["Which parts fail most on this model?", "A named part, and its price", "They all fail sometimes"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Mengapa kami tidak akan menerbitkan senarai kedudukan",
          paragraphs: [
            "Setiap senarai 'jenama aircond terbaik 2026' yang anda baca ditulis oleh seseorang yang menjual penghawa dingin, dan pemenangnya biasanya yang mempunyai margin terbaik atau kadar afiliasi terbaik. Anda boleh mencari senarai itu di mana-mana. Apa yang sukar dicari ialah perkara yang sebenarnya menentukan sama ada unit anda masih berfungsi pada tahun kelapan.",
            "Kami memasang dan menyelenggara unit dan bukan menyimpannya, jadi kami tiada inventori untuk dihabiskan. Apa yang kami ada ialah pandangan dari dalam: jenama mana yang kembali untuk pembaikan yang sama, yang mana mustahil untuk mendapatkan alat ganti, dan yang mana senyap-senyap melebihi harga lencananya.",
            "Halaman ini ialah pandangan itu, tanpa fiksyen bahawa satu lencana terbaik untuk semua orang.",
          ],
        },
        {
          heading: "Rakan penyelenggaraan yang menjadikan jenama baik atau buruk",
          paragraphs: [
            "Penentu terbesar bagaimana sesebuah jenama melayan anda bukanlah jenamanya. Ia ialah siapa yang menyelenggarakannya secara tempatan dan sama ada rangkaian alat gantinya dalam atau cetek. Jenama harga pertengahan dengan pengedar tempatan yang menyimpan stok mengalahkan jenama premium yang papannya perlu ditempah dan mengambil tiga minggu.",
            "Tanya ini sebelum membeli: jika papan inverter gagal pada tahun kelima, berapa lama menunggu, dan lebih kurang berapa kosnya? Kedai yang menjawab dengan spesifik sedang menjual sesuatu yang tahan lama. Yang berkata 'jangan risau, ada waranti' sedang menjawab soalan lain.",
            "Ini juga sebabnya sesebuah jenama boleh cemerlang di Lembah Klang dan mengecewakan di bandar kecil. Lencananya sama; rangkaiannya tidak.",
          ],
        },
        {
          heading: "Kecekapan: baca label, bukan risalah",
          paragraphs: [
            "Label MEPS Malaysia membawa penarafan bintang dan angka CSPF. Itu satu-satunya angka kecekapan yang mempunyai asas kawal selia di belakangnya, dan ia boleh dibandingkan terus antara jenama.",
            "Unit lima bintang berharga lebih di hadapan dan kurang untuk dijalankan. Sama ada ia berbaloi bergantung pada jam operasi anda — aritmetik yang sama seperti soalan inverter. Bilik penggunaan tinggi: bayar untuk bintangnya. Bilik tetamu: jangan.",
            "Apa yang tiada risalah akan beritahu anda ialah kecekapan pada beban separa, iaitu tempat bilik tidur menghabiskan sebahagian besar hayatnya. Minta kuasa masukan berkadar dalam watt bersama kapasiti penyejukan berkadar; nisbahnya itulah yang anda sebenarnya bayar.",
          ],
        },
        {
          heading: "Refrigeran, kerana ia menentukan servis masa depan anda",
          paragraphs: [
            "R32 ialah lalai semasa untuk unit domestik baharu di Malaysia. R410A masih dipasang secara meluas dan masih disokong. R22 ialah warisan — unit yang menggunakannya semakin menua dan refrigerannya semakin mahal serta terhad.",
            "R32 membawa klasifikasi mudah terbakar yang ringan. Itu tidak menjadikan unit yang dipasang dengan betul berbahaya, tetapi ia bermakna pemasangan dan servisnya wajar dilakukan oleh seseorang yang tahu bezanya. Ia juga sedikit lebih cekap setiap kilogram, itulah sebabnya industri beralih.",
            "Jika anda membeli, beli R32 melainkan ada sebab khusus untuk tidak. Jika anda menyelenggara, ketahui apa yang ada dalam mesin anda sebelum sesiapa membukanya — ia tercetak pada plat penarafan unit luaran.",
          ],
        },
        {
          heading: "Bunyi, dan angka yang tiada siapa sebut",
          paragraphs: [
            "Tahap bunyi dalaman berbeza beberapa desibel antara jenama pada kapasiti yang sama, dan beberapa desibel ialah perbezaan yang dapat dirasai di bilik tidur pada waktu malam. Ia disebut dalam helaian teknikal dan hampir tidak pernah di bilik pameran.",
            "Bunyi unit luaran lebih penting daripada yang difikirkan orang dalam perumahan teres, di mana kondenser duduk berhampiran dinding jiran atau tingkap bilik tidur dua meter jauhnya. Unit luaran yang lebih senyap wajar dibayar jika alternatifnya ialah aduan.",
            "Minta kedua-dua angka. Jika jurujual tidak dapat mencarinya, itu memberitahu anda betapa teknikalnya jualan itu akan berlaku.",
          ],
        },
        {
          heading: "Empat perkara yang mengatasi jenama",
          paragraphs: [
            "Satu: saiz betul dalam BTU untuk bilik itu, dikira dan bukan diteka daripada keluasan lantai semata-mata. Dua: pemasangan yang termasuk vakum betul dan cas mengikut berat. Tiga: saliran yang menuju ke tempat yang wajar. Empat: jadual servis yang sesuai dengan betapa kerasnya unit itu bekerja.",
            "Betulkan keempat-empat itu dan unit harga pertengahan akan melayani anda sedekad. Salahkannya dan unit premium akan gagal awal dan anda akan menyalahkan lencananya.",
            "Kami telah menggantikan Daikin yang dipasang tanpa vakum dan kami telah melihat Acson beroperasi dua belas tahun dengan pemasangan yang baik dan rutin penapis. Ayat itu ialah keseluruhan halaman ini.",
          ],
        },
        {
          heading: "Cara sebenarnya memilih",
          paragraphs: [
            "Tetapkan bajet anda, kemudian pilih dua atau tiga model dalamnya yang kapasiti beradarnya sepadan dengan bilik anda dan bintang MEPS-nya boleh diterima. Periksa ketersediaan alat ganti dan masa pusingan servis bagi setiap satu secara tempatan. Periksa angka bunyi dalaman dan luaran. Periksa terma waranti dengan betul — apa yang dilindungi, berapa lama, dan apa yang membatalkannya.",
            "Kemudian pilih pemasangnya, kerana itulah keputusan yang sebenarnya menentukan hasilnya. Tanya lima soalan daripada panduan kos pemasangan kami: panjang paip, spesifikasi penebat, laluan saliran, vakum dan pentauliahan, dan pelupusan unit lama.",
            "Pemasang yang baik akan memberitahu anda apabila unit lebih murah ialah pilihan yang betul untuk bilik anda. Yang buruk akan memberitahu anda apa sahaja yang menutup jualan.",
          ],
        },
      {
        heading: "Lima soalan yang mengubah kos jenama untuk anda",
        paragraphs: [
          "Dua jenama pada harga sama boleh berharga sangat berbeza sepanjang lapan tahun. Ini soalan yang mendedahkan perbezaannya, dan kelima-limanya boleh ditanya di bilik pameran tanpa pengetahuan teknikal.",
        ],
        table: {
          head: ["Soalan", "Jawapan yang lebih murah untuk anda", "Jawapan yang lebih mahal kemudian"],
          rows: [
            ["Adakah bengkel ini menyimpan papan untuk model ini?", "Ya, atau ia boleh menyebut masa pesanan", "Kami pesan apabila perlu"],
            ["Berapa juruteknik dilatih untuk jenama ini?", "Lebih daripada satu krew", "Seorang, yang mungkin bercuti"],
            ["Refrigeran mana, dan adakah ia tersedia di sini?", "R32 atau R410A, disimpan secara tempatan", "Gas yang perlu dipesan masuk"],
            ["Siapa mendaftar waranti, dan bila?", "Mereka, pada hari itu, dengan salinan", "Anda pos sendiri, dan tahu kemudian ia tidak dibuat"],
            ["Bahagian mana paling kerap gagal pada model ini?", "Bahagian yang dinamakan, dan harganya", "Semuanya gagal kadang-kadang"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "为什么我们不出一份排行榜",
          paragraphs: [
            "您会读到的每一份「2026 最佳空调品牌」榜单，都是卖空调的人写的，而冠军通常是毛利最好、或者返佣最高的那个。那种榜单到处都是。您不容易找到的，是真正决定「第八年这台机还转不转」的那件事。",
            "我们是装机、修机的，不囤货，所以没有库存要清。我们有的是从里面看出去的视角：哪些品牌老是回来修同一个地方、哪些根本拿不到零件、哪些悄悄比它的价钱更耐。",
            "这一页就是这个视角，去掉「有一个标对所有人都最好」这个虚构。",
          ],
        },
        {
          heading: "决定一个品牌好坏的，是它的维保伙伴",
          paragraphs: [
            "一个品牌怎么对待您，最大的决定因素不是品牌，而是本地谁在修它、零件网络是深还是浅。一个价格中等、但本地代理有现货的品牌，打赢一个变频板要订、等三周的高端品牌。",
            "买之前问这一句：如果第五年变频板坏了，要等多久，大概多少钱？能给出具体数字的店，卖的是耐用的东西。回答「放心啦有保修」的，是在回答另一个问题。",
            "这也是为什么一个品牌可以在巴生谷很行、在小镇很郁闷。标是一样的，网络不是。",
          ],
        },
        {
          heading: "能效：看标签，不看宣传单",
          paragraphs: [
            "马来西亚的 MEPS 标签上有星级和 CSPF 数值。那是唯一有法规依据撑着的能效数字，而且品牌之间可以直接比。",
            "五星机前期贵、运行便宜。划不划算取决于您的运行小时 —— 跟变频那个算式一样。高频使用的房间：为星数付钱。客房：不用。",
            "宣传单不会告诉您的是「部分负荷下的能效」—— 而卧室一生大部分时间都在部分负荷上。跟他要额定输入功率（瓦特）和额定制冷量放在一起；那个比值才是您真正付钱的东西。",
          ],
        },
        {
          heading: "冷媒：它决定您将来的保养",
          paragraphs: [
            "R32 是马来西亚新家用机的现行默认。R410A 仍大量安装、仍有支持。R22 是遗留 —— 用它机器在老化，而冷媒越来越贵、越来越受限。",
            "R32 的易燃分类是轻微的。这不代表装对了的机器危险，但它意味着安装和保养该由懂这个区别的人来做。它每公斤的效率也略高，这就是行业转过去的原因。",
            "要买，就买 R32，除非有具体理由不买。要保养，在任何人拆机之前先弄清里面是什么 —— 它印在室外机铭牌上。",
          ],
        },
        {
          heading: "噪音，以及没人报的那个数",
          paragraphs: [
            "在同样匹数下，各品牌室内机的噪音差好几个分贝，而在夜里的卧室里，几分贝是听得出来的差别。规格书里有，展厅里几乎没有。",
            "室外机噪音在排屋里比人们以为的更重要 —— 冷凝器就在邻居墙边，或者两米外的卧室窗下。如果替代方案是一次投诉，那台更安静的室外机值得付钱。",
            "两个数字都跟他要。如果销售找不到，那也说明了这场买卖会有多技术。",
          ],
        },
        {
          heading: "排在品牌前面的四件事",
          paragraphs: [
            "一、按房间算对的 BTU，而不是只按地面积猜。二、一次包含正经抽真空和按重量充注的安装。三、排水排去一个说得过去的地方。四、一份跟机器使用强度匹配的保养排期。",
            "这四样做对，一台中端机能用十年。做坏了，一台高端机会提前报废，而您会去怪那个标。",
            "我们换掉过没抽真空就装上的大金，也看着 Acson 靠一个好安装加一个滤网习惯跑了十二年。这一句就是整页。",
          ],
        },
        {
          heading: "到底怎么挑",
          paragraphs: [
            "先定预算，然后在预算里选两三款：额定制冷量与房间匹配、MEPS 星数能接受。逐个查本地的零件供应和维修周转。查室内和室外的噪音数字。把保修条款看仔细 —— 保什么、保多久、什么情况失效。",
            "然后挑安装的人，因为那才是真正决定结果的决策。问我们那篇安装成本指南里的五个问题：管长、保温规格、排水走向、抽真空与调试、旧机清运。",
            "好的安装师傅会在「您这个房间其实用便宜机就对了」的时候告诉您。坏的会讲任何能成交的话。",
          ],
        },
      {
        heading: "五个问题，改变这个品牌最终让您花多少钱",
        paragraphs: [
          "同样价钱的两个品牌，八年下来花费可以差很远。这五个问题能把差别问出来，而且全部不需要技术知识，在展厅里就能问。",
        ],
        table: {
          head: ["问题", "让您花更少的回答", "以后让您花更多的回答"],
          rows: [
            ["你们备这个型号的电板吗？", "备，或者能说出订货周期", "要用的时候再订"],
            ["有几个技师受过这个品牌的培训？", "不止一组人", "就一个，而他在休假"],
            ["用哪种冷媒？本地有货吗？", "R32 或 R410A，本地有库存", "要另外订进来的那种气"],
            ["保修谁去登记？什么时候？", "他们当天登记，给您一份", "您自己寄，后来才发现没寄成"],
            ["这个型号最常坏哪个部件？", "说得出具体部件和价钱", "什么都有可能坏"],
          ],
        },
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
        question: "Do the big three brands really differ that much?",
        answer: "Less than the marketing suggests, and more than the price list suggests. What differs most is the dealer and the parts shelf behind it — which is why two identical units can have very different eight-year costs depending on who sold them.",
      },
      {
        question: "Is a brand with fewer dealers a risk?",
        answer: "Not a risk in quality, but a risk in time: a board that takes two weeks to arrive means two weeks without cooling. On a single unit in a bedroom that is an inconvenience; across forty units in an office it is a business decision.",
      },
      {
        question: "Should the warranty length decide the purchase?",
        answer: "It should be one of four things you compare, not the first. Length means little if the claim needs a board that is not stocked, and much if the brand replaces parts without argument. Ask what actually happens when a claim is made.",
      },
      {
        question: "Which single spec matters most on the nameplate?",
        answer:
          "Capacity in BTU, then the refrigerant. Capacity decides whether the room can be cooled at all; the refrigerant decides what servicing will cost you in five years' time.",
      },
      {
        question: "Is a longer warranty always better?",
        answer:
          "Only if it covers the parts that fail. Ask what the compressor cover is, what it excludes, and who performs the work under it. A long warranty serviced by nobody local is a leaflet.",
      },
    ],
    ms: [
      {
        question: "Adakah tiga jenama besar benar-benar berbeza sebanyak itu?",
        answer: "Kurang daripada yang pemasaran cadangkan, dan lebih daripada yang senarai harga cadangkan. Yang paling berbeza ialah peniaga dan rak alat ganti di belakangnya — sebab itulah dua unit yang serupa boleh ada kos lapan tahun yang sangat berbeza bergantung pada siapa yang menjualnya.",
      },
      {
        question: "Adakah jenama dengan peniaga lebih sedikit satu risiko?",
        answer: "Bukan risiko pada kualiti, tetapi risiko pada masa: papan yang mengambil dua minggu untuk tiba bermakna dua minggu tanpa penyejukan. Pada satu unit di bilik tidur itu menyusahkan; pada empat puluh unit di pejabat ia keputusan perniagaan.",
      },
      {
        question: "Patutkah tempoh waranti menentukan pembelian?",
        answer: "Ia patut menjadi satu daripada empat perkara yang anda bandingkan, bukan yang pertama. Tempoh tidak bermakna jika tuntutan memerlukan papan yang tidak disimpan, dan sangat bermakna jika jenama mengganti alat tanpa berhujah. Tanya apa yang benar-benar berlaku apabila tuntutan dibuat.",
      },
      {
        question: "Spesifikasi mana paling penting pada plat nama?",
        answer:
          "Kapasiti dalam BTU, kemudian refrigeran. Kapasiti menentukan sama ada bilik boleh disejukkan; refrigeran menentukan kos servis dalam lima tahun.",
      },
      {
        question: "Adakah waranti lebih panjang sentiasa lebih baik?",
        answer:
          "Hanya jika ia meliputi bahagian yang rosak. Tanya apa perlindungan kompresor, apa yang dikecualikan, dan siapa melakukan kerja di bawahnya. Waranti panjang yang tiada sesiapa tempatan menyokongnya hanyalah risalah.",
      },
    ],
    zh: [
      {
        question: "三大品牌真的有差那么多吗？",
        answer: "比宣传说的少，比价目表说的多。差别最大的其实是经销商和它背后的零件货架 —— 这也是为什么两台一模一样的机器，八年花费可以因为「谁卖的」而差很远。",
      },
      {
        question: "经销商少的品牌是不是风险？",
        answer: "不是质量风险，是时间风险：一块电板要等两周，就是两周没冷气。卧室里一台，那是麻烦；办公室里四十台，那就是经营决策。",
      },
      {
        question: "该让保修期长短决定买哪台吗？",
        answer: "它该是比较的四件事之一，不是第一件。索赔时要等一块没备货的电板，期限长短意义不大；品牌换件不啰嗦，期限就很有意义。问清楚「真的索赔起来会发生什么」。",
      },
      {
        question: "铭牌上哪一项最要紧？",
        answer:
          "先是 BTU 匹数，然后是冷媒。匹数决定房间能不能冷下来；冷媒决定五年后保养要花你多少钱。",
      },
      {
        question: "保修期越长越好吗？",
        answer:
          "只有在它覆盖会坏的部件时才是。问清楚压缩机保多久、除外什么、由谁施工。本地没人接的长保修，只是一张传单。",
      },
    ],
  },
  },
  {
    slug: "aircond-dismantle-and-relocate",
    categoryKey: "guides",
    category: { en: "Installation", ms: "Pemasangan", zh: "安装" },
    title: {
      en: "Dismantling and relocating an air-cond: what survives the move and what does not",
      ms: "Membuka dan memindahkan aircond: apa yang selamat dipindah dan apa yang tidak",
      zh: "拆机与移机：什么搬得走，什么搬不走",
    },
    excerpt: {
      en: "Moving house is when most units are lost — not to damage, but to refrigerant that was vented instead of recovered. Here is how to move one properly.",
      ms: "Berpindah rumah ialah apabila kebanyakan unit hilang — bukan kerana rosak, tetapi kerana refrigeran dilepaskan dan bukan dipulihkan. Ini cara memindahkannya dengan betul.",
      zh: "搬家是大多数机组报废的时候 —— 不是摔坏，而是冷媒被放掉、而不是回收。以下是怎么正经搬一台。",
    },
    date: "2026-12-01",
    readingMinutes: 5,
    image: {
      src: "/blog/aircond-dismantle-and-relocate.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "Two technicians carrying a padded indoor unit to a lorry with coiled pipes and a toolbox on the ground",
        ms: "Dua juruteknik membawa unit dalaman berbungkus ke lori dengan paip bergulung dan kotak alat di lantai",
        zh: "两名技师把包好的室内机抬上小货车，地上是盘管和工具箱",
      },
    },
    body: {
      en: [
        {
          heading: "The single mistake that decides everything",
          paragraphs: [
            "When a unit is disconnected, the refrigerant in it has to go somewhere. There are two ways: recovered into the outdoor unit by running the compressor with the service valves closed — a pump-down — or vented to atmosphere by simply cutting the pipes.",
            "Venting is faster, needs no gauges, and is what happens when a mover quotes you a flat price for 'dismantle and reinstall'. The unit arrives at the new house empty. It is then charged by guesswork, or not charged at all, and it never cools as well as it did.",
            "A pump-down takes ten minutes. It is also the difference between a unit that moves with its factory charge intact and one that has to be re-charged by someone estimating how much it lost. Ask for it by name. If the answer is 'no need one lah, small unit', that is the answer.",
          ],
        },
        {
          heading: "What is reusable and what is not",
          paragraphs: [
            "The indoor unit: reusable if the coil and blower are sound, and worth a chemical wash before it is reinstalled because a moved unit is already open.",
            "The outdoor unit: reusable, and this is the part worth protecting. Keep it upright during transport — laying a compressor on its side lets oil migrate into the suction line, and an installer who does not let it stand for a few hours before running will shorten its life.",
            "The copper pipe: almost never worth reusing. It is bent, cut and re-flared at both ends, and re-flaring a pipe that has already been flared once is where leaks start. New pipe is a modest cost against a leak you cannot find later.",
            "The bracket and drain hose: replace them. They cost little and they are the two items most likely to fail on a second installation.",
          ],
        },
        {
          heading: "The pipe run at the new place is the real cost",
          paragraphs: [
            "The installation at the destination is a new installation in every way that matters. The pipe run will be a different length, so the charge will be different. The drain will go somewhere else. The electrical point is a different point.",
            "This is where a 'relocation' price is usually understated. If the new room is further from the outdoor position than the old one was, the pipe run is longer, and a system that was charged for four metres will be wrong at seven.",
            "Give the mover the destination layout before they quote. A price quoted without knowing the new pipe length is a price for the easy half of the job.",
          ],
        },
        {
          heading: "Timing: do not leave it to moving day",
          paragraphs: [
            "The worst possible schedule is dismantling on the morning of the move while the lorry is waiting. Pump-down, disassembly, wrapping and carrying take time, and pressure to hurry produces shortcuts.",
            "Dismantle a day before if you can, and keep the outdoor unit upright and the pipe ends sealed with tape so nothing crawls in. Reinstall a day or two after you arrive, once the room is clear and the new position is decided.",
            "If the gap has to be longer, that is fine — a correctly pumped-down unit can sit for weeks. What it cannot survive is being left with open pipe ends in a dusty store room.",
          ],
        },
        {
          heading: "When relocating is the wrong answer",
          paragraphs: [
            "If the unit is over eight years old, the arithmetic often does not work. Dismantle, transport, new pipe, new bracket, reinstall and commissioning add up to a meaningful fraction of a new installed unit — and you are doing all that to keep an old compressor.",
            "The exception is an expensive or high-capacity unit in good condition, where the salvage value clearly exceeds the move. In that case it is worth doing properly, with recovery rather than venting.",
            "The second exception is a rental move where the unit belongs to you and is under three years old. Then it is almost always worth moving rather than buying again.",
          ],
        },
        {
          heading: "The questions worth asking before you book",
          paragraphs: [
            "Will you pump down the refrigerant into the outdoor unit, or vent it? Will you supply new copper pipe and a new bracket, or reuse? What is the included pipe length at the destination, and what is the per-metre charge beyond it? Is the electrical point already there, and is the electrician included? Will you vacuum and commission at the new location?",
            "A company that answers all six in a written quote is quoting a relocation. One that answers with a single price per unit is quoting a lift-and-drop, and you will find out which one it was when the unit is cold for three weeks and then is not.",
          ],
        },
      {
        heading: "The day, in the order it has to happen",
        paragraphs: [
          "A relocation is not a removal followed by an installation; it is one job with a sequence, and the gas is the thing that makes the sequence non-negotiable. Six stages, and the third one is where cheap jobs go wrong.",
        ],
        table: {
          head: ["Stage", "What is done", "What skipping it costs"],
          rows: [
            ["Gas recovery", "Refrigerant pumped back or recovered into a cylinder", "A full charge at the new place, and a vented system"],
            ["Isolation and capping", "Power off, pipe ends sealed immediately", "Moisture in the line set, which becomes acid"],
            ["Pipe removal", "Bent, not kinked, and coiled to a radius", "A kinked line is a restriction nobody can see"],
            ["Transport", "Upright, strapped, oil left settled", "Compressor oil in the wrong place, then a seized unit"],
            ["Reinstall", "New flare joints, bracket checked, drain re-run", "Reused flares leak, usually within weeks"],
            ["Vacuum and test", "Evacuated, charged to length, run and watched", "An unexplained shortfall in cooling that nobody owns"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Kesilapan tunggal yang menentukan segala-galanya",
          paragraphs: [
            "Apabila unit diputuskan, refrigeran di dalamnya mesti pergi ke suatu tempat. Ada dua cara: dipulihkan ke dalam unit luaran dengan menjalankan kompressor sementara injap servis ditutup — pump-down — atau dilepaskan ke atmosfera dengan hanya memotong paip.",
            "Melepaskan lebih cepat, tidak perlu tolok, dan itulah yang berlaku apabila pemindah menyebut harga rata untuk 'buka dan pasang semula'. Unit tiba di rumah baharu dalam keadaan kosong. Ia kemudian diisi secara tekaan, atau tidak diisi langsung, dan ia tidak pernah menyejuk sebaik sebelumnya.",
            "Pump-down mengambil sepuluh minit. Ia juga perbezaan antara unit yang berpindah dengan cas kilangnya utuh dan unit yang perlu diisi semula oleh seseorang yang menganggarkan berapa banyak ia hilang. Mintalah dengan namanya. Jika jawapannya 'tak perlu lah, unit kecil', itulah jawapannya.",
          ],
        },
        {
          heading: "Apa yang boleh diguna semula dan apa yang tidak",
          paragraphs: [
            "Unit dalaman: boleh diguna semula jika gegelung dan blower baik, dan wajar dicuci kimia sebelum dipasang semula kerana unit yang dipindah sudah terbuka.",
            "Unit luaran: boleh diguna semula, dan inilah bahagian yang wajar dilindungi. Kekalkan ia menegak semasa pengangkutan — meletakkan kompressor mengiring membolehkan minyak berhijrah ke laluan sedutan, dan pemasang yang tidak membiarkannya berdiri beberapa jam sebelum beroperasi akan memendekkan hayatnya.",
            "Paip tembaga: hampir tidak pernah wajar diguna semula. Ia dibengkokkan, dipotong dan di-flare semula di kedua-dua hujung, dan mem-flare semula paip yang sudah di-flare sekali ialah tempat kebocoran bermula. Paip baharu ialah kos sederhana berbanding kebocoran yang anda tidak dapat jumpa kemudian.",
            "Braket dan hos saliran: gantikan. Ia berharga sedikit dan ia dua item yang paling mungkin gagal pada pemasangan kedua.",
          ],
        },
        {
          heading: "Laluan paip di tempat baharu ialah kos sebenar",
          paragraphs: [
            "Pemasangan di destinasi ialah pemasangan baharu dalam segala hal yang penting. Laluan paip akan berbeza panjangnya, jadi casnya akan berbeza. Saliran akan menuju ke tempat lain. Titik elektrik ialah titik berbeza.",
            "Di sinilah harga 'pemindahan' biasanya dinyatakan terlalu rendah. Jika bilik baharu lebih jauh dari kedudukan luaran berbanding bilik lama, laluan paip lebih panjang, dan sistem yang dicas untuk empat meter akan salah pada tujuh meter.",
            "Berikan susun atur destinasi kepada pemindah sebelum mereka menyebut harga. Harga yang disebut tanpa mengetahui panjang paip baharu ialah harga untuk separuh kerja yang mudah.",
          ],
        },
        {
          heading: "Masa: jangan serahkan kepada hari berpindah",
          paragraphs: [
            "Jadual yang paling teruk ialah membuka pada pagi hari berpindah sementara lori menunggu. Pump-down, buka, balut dan angkut mengambil masa, dan tekanan untuk mempercepat menghasilkan jalan pintas.",
            "Buka sehari lebih awal jika boleh, dan kekalkan unit luaran menegak serta hujung paip ditaip supaya tiada apa merangkak masuk. Pasang semula sehari atau dua selepas anda tiba, setelah bilik lapang dan kedudukan baharu diputuskan.",
            "Jika jurangnya perlu lebih panjang, itu baik — unit yang dipam-down dengan betul boleh duduk berminggu-minggu. Yang ia tidak dapat tanggung ialah dibiarkan dengan hujung paip terbuka dalam bilik simpan berhabuk.",
          ],
        },
        {
          heading: "Bila memindahkan ialah jawapan yang salah",
          paragraphs: [
            "Jika unit berusia lebih lapan tahun, aritmetiknya selalunya tidak berbaloi. Buka, angkut, paip baharu, braket baharu, pasang semula dan pentauliahan bertambah menjadi sebahagian bermakna daripada unit baharu yang dipasang — dan anda melakukan semua itu untuk mengekalkan kompressor lama.",
            "Pengecualiannya ialah unit mahal atau berkapsiti tinggi dalam keadaan baik, di mana nilai sisa jelas melebihi kos pemindahan. Dalam kes itu wajar dilakukan dengan betul, dengan pemulihan dan bukan pelepasan.",
            "Pengecualian kedua ialah pemindahan sewa di mana unit itu milik anda dan berusia bawah tiga tahun. Maka hampir selalu wajar dipindah daripada dibeli semula.",
          ],
        },
        {
          heading: "Soalan yang wajar ditanya sebelum menempah",
          paragraphs: [
            "Adakah anda akan pam-down refrigeran ke dalam unit luaran, atau melepaskannya? Adakah anda membekalkan paip tembaga dan braket baharu, atau guna semula? Apakah panjang paip termasuk di destinasi, dan berapakah caj setiap meter melebihi itu? Adakah titik elektrik sudah ada, dan adakah juruelektrik termasuk? Adakah anda akan vakum dan tauliahkan di lokasi baharu?",
            "Syarikat yang menjawab keenam-enamnya dalam sebut harga bertulis sedang menyebut harga pemindahan. Yang menjawab dengan satu harga setiap unit sedang menyebut harga angkat-dan-letak, dan anda akan tahu yang mana apabila unit sejuk tiga minggu dan kemudian tidak.",
          ],
        },
      {
        heading: "Hari itu, mengikut urutan yang mesti berlaku",
        paragraphs: [
          "Pemindahan bukan penanggalan diikuti pemasangan; ia satu kerja dengan urutan, dan gas ialah perkara yang menjadikan urutan itu tidak boleh dirunding. Enam peringkat, dan yang ketiga ialah tempat kerja murah silap.",
        ],
        table: {
          head: ["Peringkat", "Apa yang dibuat", "Kos melangkaunya"],
          rows: [
            ["Pemulihan gas", "Refrigeran dipam balik atau dipulihkan ke silinder", "Cas penuh di tempat baharu, dan sistem yang dilepaskan"],
            ["Pengasingan dan penutupan", "Kuasa dimatikan, hujung paip ditutup serta-merta", "Kelembapan dalam set paip, yang menjadi asid"],
            ["Penanggalan paip", "Dibengkokkan, bukan dipatah, dan digulung pada jejari", "Paip terpatah ialah sekatan yang tiada siapa nampak"],
            ["Pengangkutan", "Menegak, diikat, minyak dibiarkan mendap", "Minyak kompressor di tempat salah, kemudian unit tersekat"],
            ["Pemasangan semula", "Sambungan flare baharu, braket diperiksa, saliran dijalankan semula", "Flare guna semula bocor, biasanya dalam beberapa minggu"],
            ["Vakum dan ujian", "Divakum, dicas mengikut panjang, dijalankan dan diperhati", "Kekurangan penyejukan yang tiada siapa bertanggungjawab"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "决定一切的那一个错误",
          paragraphs: [
            "机器一拆开，里面的冷媒总得去哪。两条路：关住检修阀、让压缩机把冷媒收回室外机 —— 这叫收氟；或者干脆剪断管子，直接放掉。",
            "放掉更快、不用表，而且当搬运工给您一个「拆装」的打包价时，通常就是这么干的。机器到了新房子是空的。然后有人凭感觉给它充，或者干脆不充 —— 从此它再也没有以前那么凉。",
            "收氟要十分钟。它也是「一台带着出厂充注量搬过去的机器」和「一台得让别人估算损失了多少、再重新充的机器」之间的差别。把这个词说出口。如果回答是「不用啦，小机而已」—— 那就是回答。",
          ],
        },
        {
          heading: "哪些能留下，哪些留下就是坑",
          paragraphs: [
            "室内机：盘管和风轮没烂就能用，而且重装之前值得做一次化学清洗 —— 反正已经拆开了。",
            "室外机：能用，而且是最值得保护的一块。运输时保持直立 —— 把压缩机侧躺会让油跑进吸气管，而装上去之前不让它立几个小时就开机的，会缩短它的寿命。",
            "铜管：几乎永远不值得复用。它被弯过、切断过、两头重新扩口 —— 而在一根已经扩过口的管子上再扩一次，正是漏点开始的地方。新管那点钱，比起一个您后来找不到的漏点，便宜得多。",
            "支架和排水管：换掉。它们不贵，而且是最容易在第二次安装里出问题的两样。",
          ],
        },
        {
          heading: "新地址的管路才是真成本",
          paragraphs: [
            "目的地那一次安装，在所有要紧的方面都是一次新安装。管长不一样，充注量就不一样。排水去另一个地方。电气点是另一个点。",
            "「移机」的价钱通常就是在这里被报低了。如果新房间离室外机位比原来远，管路就长；一台按四米充注的系统，在七米上就是错的。",
            "报价前把新房的布局给搬运方。不知道新管长的报价，是在给这场活里容易的那一半定价。",
          ],
        },
        {
          heading: "时间：别留给搬家那天",
          paragraphs: [
            "最糟的排法，是搬家当天早上、卡车在楼下等的时候才拆。收氟、拆机、包扎、搬运都要时间，而「赶一赶」的压力就是抄近路的来源。",
            "能提前一天拆就提前一天；拆下来的室外机保持直立，管口用胶带封住，别让东西爬进去。到了新家、房间清空、位置定了，再隔一两天装。",
            "如果中间空档必须更长，那没关系 —— 收氟收得对的机器可以放几周。它扛不住的，是管口敞着放在一间有灰的储藏室里。",
          ],
        },
        {
          heading: "什么时候移机是错的选择",
          paragraphs: [
            "机器超过八年，这笔账通常就不划算。拆、运、新管、新支架、重装加调试，加起来已经是「新机连装」的一大部分 —— 而您做这一切，只是为了留住一台老压缩机。",
            "例外是昂贵或大匹数的机器、状态又好，残值明显高过搬运成本。那种情况下值得认真做，用回收而不是放掉。",
            "第二个例外是租约到期、机器是您的、且不满三年。那时候移机几乎总是比重新买划算。",
          ],
        },
        {
          heading: "预约前值得问的六句",
          paragraphs: [
            "冷媒是收回室外机，还是放掉？铜管和支架是新供，还是复用？目的地含多少米管，超出每米多少钱？电气点是否已有、电工费是否包含？新地址会不会抽真空并做调试？",
            "六个都答得出来、且写在报价里的公司，是在给移机定价。只答「一台多少钱」的，是在给「抬起来放下」定价 —— 而您会在机器凉了三周、然后不凉的那天，弄清是哪一种。",
          ],
        },
      {
        heading: "那一天，必须按这个顺序来",
        paragraphs: [
          "移机不是「先拆，再装」，而是一件有顺序的活，而冷媒正是让这个顺序不能随便改的东西。六个阶段，第三阶段就是便宜工程翻车的地方。",
        ],
        table: {
          head: ["阶段", "做什么", "跳过它的代价"],
          rows: [
            ["回收冷媒", "把冷媒泵回或回收进钢瓶", "到新地方要整机充注，而且系统被放空了"],
            ["断电与封口", "断电，管口马上封住", "管里进水汽，最后变成酸"],
            ["拆管", "弯，不能折，按半径盘好", "折了的管是一处没人看得见的节流"],
            ["运输", "直立、绑好，让机油沉回去", "压缩机油跑到不该去的地方，然后卡死"],
            ["重装", "新做喇叭口、检查支架、重走排水", "沿用旧喇叭口会漏，通常几周内"],
            ["抽真空与试机", "抽空、按长度充注、开机盯着看", "冷量不足，谁都不认"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["installation", "repair"],
      problems: ["notCooling", "waterLeaking"],
    },
  faqs: {
    en: [
      {
        question: "Can the same gas be reused after a move?",
        answer: "Yes, and that is the point of recovering it: the refrigerant goes back into the same system at the new place, topped up for the new pipe length. A crew that cuts the pipes and says it will be recharged later has already lost the gas you paid for.",
      },
      {
        question: "Does a relocation ever cost more than a new installation?",
        answer: "It can, when the new pipe run is longer, the old bracket does not suit the new wall, or the unit is being moved twice in a year. The honest comparison is the relocation quote against a new unit at the new place — and the age of the unit settles most of those.",
      },
      {
        question: "How long can a dismantled unit sit before it is reinstalled?",
        answer: "Weeks, if the ends are sealed and it is stored upright and dry. Months, in a humid store room with open pipe ends, is how a working unit becomes a compressor replacement.",
      },
      {
        question: "Can the same line set be reused at the new place?",
        answer:
          "Rarely. The pipe is cut to the old run, and bending it again often kinks or cracks it. Price a new line set unless the new site happens to need the same length and the old pipe is still soft.",
      },
      {
        question: "Does the gas travel with the unit?",
        answer:
          "It can, if the technician pumps it down into the outdoor unit and closes the valves before disconnecting. Without that step the unit arrives empty and needs a full charge, which is a different price.",
      },
    ],
    ms: [
      {
        question: "Bolehkah gas yang sama digunakan semula selepas berpindah?",
        answer: "Boleh, dan itulah tujuan pemulihannya: refrigeran kembali ke sistem yang sama di tempat baharu, ditambah mengikut panjang paip baharu. Krew yang memotong paip dan berkata ia akan dicas kemudian sudah kehilangan gas yang anda bayar.",
      },
      {
        question: "Adakah pemindahan pernah lebih mahal daripada pemasangan baharu?",
        answer: "Boleh, apabila laluan paip baharu lebih panjang, braket lama tidak sesuai dengan dinding baharu, atau unit dipindahkan dua kali dalam setahun. Perbandingan jujur ialah sebut harga pemindahan berbanding unit baharu di tempat baharu — dan usia unit menyelesaikan kebanyakannya.",
      },
      {
        question: "Berapa lama unit yang ditanggalkan boleh disimpan sebelum dipasang semula?",
        answer: "Beberapa minggu, jika hujungnya ditutup dan disimpan menegak serta kering. Berbulan-bulan, di stor lembap dengan hujung paip terbuka, ialah cara unit yang berfungsi menjadi penggantian kompressor.",
      },
      {
        question: "Bolehkah set paip yang sama digunakan semula di tempat baru?",
        answer:
          "Jarang. Paip dipotong mengikut laluan lama, dan membengkokkannya semula sering memicit atau meretakkannya. Anggarkan set paip baru melainkan tapak baru memerlukan panjang yang sama dan paip lama masih lembut.",
      },
      {
        question: "Adakah gas bergerak bersama unit?",
        answer:
          "Boleh, jika juruteknik mengepamnya ke unit luar dan menutup injap sebelum mencabut. Tanpa langkah itu unit tiba kosong dan perlu isian penuh, yang harganya berbeza.",
      },
    ],
    zh: [
      {
        question: "移机之后，冷媒还能再用吗？",
        answer: "能，这正是回收的意义：冷媒回到新址的同一套系统里，按新的管长补足。上来就剪管、说「到时候再加」的班组，已经把您付过钱的冷媒放掉了。",
      },
      {
        question: "移机会不会比新装还贵？",
        answer: "会 —— 新管更长、旧支架不适合新墙、或者一年内要搬两次的时候。诚实的比较是「移机报价」对「新址装一台新机」，而多数情况下，机龄会把这个问题定了。",
      },
      {
        question: "拆下来的机器能放多久再装？",
        answer: "几周没问题，前提是管口封好、直立、干燥存放。在潮湿的储藏室里、管口敞着放几个月，就是把一台还能用的机器变成一次压缩机更换。",
      },
      {
        question: "原来的管路能拿到新家再用吗？",
        answer:
          "很少能。管子是按旧路线裁的，再弯一次常常压扁或裂开。除非新址正好同长度、旧管也还软，否则按新管路报价。",
      },
      {
        question: "冷媒会跟着机器一起搬吗？",
        answer:
          "可以，前提是技师在拆管前把冷媒收进室外机并关阀。少了这一步，机器到手是空的，要重新充注，那是另一个价钱。",
      },
    ],
  },
  },
  {
    slug: "aircond-electricity-cost-malaysia",
    categoryKey: "energy",
    category: { en: "Energy saving", ms: "Penjimatan tenaga", zh: "省电" },
    title: {
      en: "What your air-cond actually costs to run, and the eight changes that move the bill",
      ms: "Berapa sebenarnya kos menjalankan aircond anda, dan lapan perubahan yang menggerakkan bil",
      zh: "空调到底耗多少钱，以及真正能改变账单的八个改动",
    },
    excerpt: {
      en: "You do not need a calculator app. Four numbers — capacity, hours, tariff and star rating — get you within ten percent, and then the habits decide the rest.",
      ms: "Anda tidak perlukan aplikasi kalkulator. Empat angka — kapasiti, jam, tarif dan penarafan bintang — membawa anda dalam sepuluh peratus, dan kemudian tabiat menentukan selebihnya.",
      zh: "您不需要什么计算器 App。四个数 —— 匹数、小时、电价、星级 —— 就能算到一成以内，剩下的由习惯决定。",
    },
    date: "2026-12-01",
    readingMinutes: 5,
    image: {
      src: "/blog/aircond-electricity-cost-malaysia.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A domestic electricity meter with a paper bill and calculator on the table below",
        ms: "Meter elektrik domestik dengan bil kertas dan kalkulator di atas meja di bawahnya",
        zh: "墙上的家用电表，桌上有纸质账单和计算器",
      },
    },
    body: {
      en: [
        {
          heading: "The four numbers that matter",
          paragraphs: [
            "An air-cond's running cost is its input power in kilowatts, multiplied by the hours it runs, multiplied by your tariff. Everything else is a modifier.",
            "Input power is on the outdoor unit's rating plate, in watts, and it is not the same as cooling capacity. A 1.5HP unit might be rated around 1,200W of input for roughly 12,000 BTU of cooling. Use the plate figure, not the horsepower.",
            "Tariff: domestic rates are tiered, so the marginal rate matters more than the average. If you are already in the top tier, every additional kilowatt-hour costs the highest rate — which is exactly where air-conds live.",
            "Hours is the number people get wrong most often, because they forget the hours they are asleep and the hours the unit runs in a room nobody is in.",
          ],
        },
        {
          heading: "The two changes that cost nothing",
          paragraphs: [
            "Raise the setpoint. Every degree you move it up reduces consumption by a meaningful few percent. 24 is comfortable for most people in this climate, and 22 is not twice as comfortable — it is a compressor that never stops.",
            "Use the timer and the sleep function. A unit running from midnight to seven at a lower setpoint, in a room where the occupants are asleep and the outdoor temperature is falling, is doing unnecessary work. Set it to raise the temperature after two hours.",
            "Together those two are usually the largest single reduction available, and they cost nothing but a change of habit.",
          ],
        },
        {
          heading: "The three maintenance changes",
          paragraphs: [
            "Clean the filter every two to four weeks. A blocked filter starves the coil, the coil ices, the unit runs longer per cooling hour, and the electricity goes into fighting itself.",
            "Clear the drain and keep the coil clean. Biofilm on the coil acts as insulation between the air and the refrigerant — which is the opposite of what a heat exchanger is for. A fouled coil can cost a double-digit percentage of efficiency.",
            "Clear the condenser. An outdoor unit boxed against a wall, or buried under leaves, recirculates its own hot air and loses capacity at exactly the time of day you need it.",
          ],
        },
        {
          heading: "The two equipment decisions",
          paragraphs: [
            "Right-size the unit. An undersized unit runs continuously and never reaches setpoint, so it consumes more than a correctly sized one while delivering less. Oversizing costs more up front and short-cycles, which wastes energy in a different way.",
            "Choose the efficiency you will actually benefit from. The MEPS star rating and CSPF figure are the comparable numbers. Paying for five stars makes sense in a room that runs eight hours a night and not in a guest room.",
          ],
        },
        {
          heading: "What is not worth doing",
          paragraphs: [
            "Running the unit at 16 degrees to 'cool the room faster' does not cool it faster. It runs at full output until the thermostat is satisfied either way; you only pay for the extra hour it takes to climb back up.",
            "Turning the unit off and on repeatedly during the day is worse than leaving it running in a room you will return to within the hour, because the restart is the expensive part and the room has to be cooled from scratch.",
            "Buying a 'power saver' plug-in device. It does not interact with your air-cond's compressor, and there is no mechanism by which it could.",
          ],
        },
        {
          heading: "The thing nobody says about blankets",
          paragraphs: [
            "If your household regularly needs a blanket under a 22-degree setpoint, the unit is not the problem and neither is the tariff. Somebody has decided that cold equals comfortable, and that decision is costing the most per month of anything in this list.",
            "The most common version of this in Malaysia is a unit in a sealed bedroom at maximum fan and minimum temperature, all night, in a house whose occupants then complain about the bill. The fix is a setpoint change and a fan on the ceiling, in that order.",
            "It is also worth saying that a well-maintained unit at 25 degrees feels better than a fouled one at 20, because a clean coil dehumidifies properly and a fouled one just moves air around.",
          ],
        },
        {
          heading: "How to find your own biggest item",
          paragraphs: [
            "Take your last three bills and note the difference between the coolest and coolest-dry months. That gap is mostly air-cond. Then look at which units run the most hours: usually one bedroom, and usually the oldest unit in the house.",
            "Replace or service that one first. The cheapest intervention is always the highest-hour unit, because every percentage of efficiency you recover is multiplied by the most hours in the house.",
            "If you want the number rather than the direction: input watts × hours × tariff, from the rating plate. It will be within about ten percent, which is close enough to decide what to do.",
          ],
        },
      {
        heading: "Four lines on your bill, and what to do with them",
        paragraphs: [
          "You do not need to learn the tariff structure to control a bill. Four lines carry almost all the information, and three of them are on the page you already have.",
        ],
        table: {
          head: ["Line", "What it tells you", "What to do with it"],
          rows: [
            ["Total kWh for the month", "Whether anything changed at all", "Compare with the same month last year, not last month"],
            ["Total amount divided by kWh", "Your blended rate, the only rate worth using", "Put that figure into any estimate you make"],
            ["The change against last month", "Whether a change you made had an effect", "Wait two full months before judging"],
            ["The block your usage sits in", "How much each extra kWh costs you now", "This is why the last hour of the night is the expensive one"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Empat angka yang penting",
          paragraphs: [
            "Kos operasi aircond ialah kuasa masukannya dalam kilowatt, didarab dengan jam ia beroperasi, didarab dengan tarif anda. Selebihnya ialah pengubah suai.",
            "Kuasa masukan ada pada plat penarafan unit luaran, dalam watt, dan ia tidak sama dengan kapasiti penyejukan. Unit 1.5HP mungkin dinilai sekitar 1,200W masukan untuk kira-kira 12,000 BTU penyejukan. Gunakan angka plat, bukan kuda kuasa.",
            "Tarif: kadar domestik berperingkat, jadi kadar marginal lebih penting daripada purata. Jika anda sudah berada dalam tingkat tertinggi, setiap kilowatt-jam tambahan berharga kadar tertinggi — iaitu tepat di mana aircond berada.",
            "Jam ialah angka yang paling kerap disalahkan orang, kerana mereka lupa jam mereka tidur dan jam unit beroperasi dalam bilik yang tiada orang.",
          ],
        },
        {
          heading: "Dua perubahan yang tidak memerlukan kos",
          paragraphs: [
            "Naikkan setpoint. Setiap darjah anda menaikkannya mengurangkan penggunaan beberapa peratus yang bermakna. 24 selesa bagi kebanyakan orang dalam iklim ini, dan 22 bukan dua kali lebih selesa — ia kompressor yang tidak pernah berhenti.",
            "Gunakan pemasa dan fungsi tidur. Unit yang beroperasi dari tengah malam hingga tujuh pada setpoint lebih rendah, dalam bilik yang penghuninya tidur dan suhu luar menurun, sedang melakukan kerja yang tidak perlu. Tetapkan ia menaikkan suhu selepas dua jam.",
            "Bersama-sama, kedua-duanya biasanya pengurangan tunggal terbesar yang tersedia, dan ia tidak memerlukan kos selain perubahan tabiat.",
          ],
        },
        {
          heading: "Tiga perubahan penyelenggaraan",
          paragraphs: [
            "Cuci penapis setiap dua hingga empat minggu. Penapis tersumbat melaparkan gegelung, gegelung berais, unit beroperasi lebih lama bagi setiap jam penyejukan, dan elektrik pergi untuk bergelut dengan dirinya sendiri.",
            "Bersihkan saliran dan pastikan gegelung bersih. Biofilm pada gegelung bertindak sebagai penebat antara udara dan refrigeran — iaitu bertentangan dengan tujuan penukar haba. Gegelung kotor boleh menelan peratusan dua digit kecekapan.",
            "Bersihkan kondenser. Unit luaran yang terkurung pada dinding, atau tertimbus di bawah daun, mengitar semula udara panasnya sendiri dan kehilangan kapasiti tepat pada waktu anda memerlukannya.",
          ],
        },
        {
          heading: "Dua keputusan peralatan",
          paragraphs: [
            "Saizkan unit dengan betul. Unit kurang saiz beroperasi berterusan dan tidak pernah mencapai setpoint, jadi ia menggunakan lebih daripada unit bersaiz betul sambil memberikan kurang. Terlebih saiz berharga lebih di hadapan dan berkitar pendek, yang membazir tenaga dengan cara berbeza.",
            "Pilih kecekapan yang anda benar-benar akan nikmati. Penarafan bintang MEPS dan angka CSPF ialah angka yang boleh dibandingkan. Membayar untuk lima bintang wajar dalam bilik yang beroperasi lapan jam semalam dan tidak dalam bilik tetamu.",
          ],
        },
        {
          heading: "Apa yang tidak wajar dilakukan",
          paragraphs: [
            "Menjalankan unit pada 16 darjah untuk 'menyejukkan bilik lebih cepat' tidak menyejukkannya lebih cepat. Ia beroperasi pada output penuh sehingga termostat puas sama ada, anda hanya membayar untuk jam tambahan untuk naik semula.",
            "Menghidup-matikan unit berulang kali sepanjang hari lebih buruk daripada membiarkannya beroperasi dalam bilik yang anda akan kembali dalam satu jam, kerana permulaan semula ialah bahagian mahal dan bilik perlu disejukkan dari awal.",
            "Membeli alat 'penjimat kuasa' cucuk. Ia tidak berinteraksi dengan kompressor aircond anda, dan tiada mekanisme yang membolehkannya.",
          ],
        },
        {
          heading: "Perkara yang tiada siapa sebut tentang selimut",
          paragraphs: [
            "Jika isi rumah anda kerap memerlukan selimut pada setpoint 22 darjah, unit itu bukan masalahnya dan tarif juga bukan. Seseorang telah memutuskan bahawa sejuk sama dengan selesa, dan keputusan itu paling mahal sebulan daripada apa-apa dalam senarai ini.",
            "Versi paling biasa di Malaysia ialah unit dalam bilik tertutup pada kipas maksimum dan suhu minimum, sepanjang malam, dalam rumah yang penghuninya kemudian mengeluh tentang bil. Penyelesaiannya ialah perubahan setpoint dan kipas siling, mengikut urutan itu.",
            "Wajar juga dikatakan bahawa unit yang diselenggara dengan baik pada 25 darjah terasa lebih baik daripada yang kotor pada 20 darjah, kerana gegelung bersih menyahlembap dengan betul dan yang kotor hanya menggerakkan udara.",
          ],
        },
        {
          heading: "Cara mencari item terbesar anda sendiri",
          paragraphs: [
            "Ambil tiga bil terakhir anda dan catat perbezaan antara bulan paling sejuk dan paling kering. Jurang itu kebanyakannya aircond. Kemudian lihat unit mana yang beroperasi paling banyak jam: biasanya satu bilik tidur, dan biasanya unit paling lama dalam rumah.",
            "Ganti atau servis yang itu dahulu. Intervensi termurah sentiasa unit dengan jam tertinggi, kerana setiap peratus kecekapan yang anda pulihkan didarab dengan jam terbanyak dalam rumah.",
            "Jika anda mahukan angkanya dan bukan arah: watt masukan × jam × tarif, daripada plat penarafan. Ia akan berada dalam kira-kira sepuluh peratus, cukup dekat untuk memutuskan apa yang perlu dilakukan.",
          ],
        },
      {
        heading: "Empat baris pada bil anda, dan apa yang perlu dibuat dengannya",
        paragraphs: [
          "Anda tidak perlu mempelajari struktur tarif untuk mengawal bil. Empat baris membawa hampir semua maklumat, dan tiga daripadanya ada pada halaman yang anda sudah pegang.",
        ],
        table: {
          head: ["Baris", "Apa yang ia beritahu", "Apa yang perlu dibuat"],
          rows: [
            ["Jumlah kWj bulan itu", "Sama ada apa-apa berubah langsung", "Bandingkan dengan bulan sama tahun lepas, bukan bulan lepas"],
            ["Jumlah amaun dibahagi kWj", "Kadar campuran anda, satu-satunya kadar yang wajar digunakan", "Masukkan angka itu ke dalam mana-mana anggaran anda"],
            ["Perubahan berbanding bulan lepas", "Sama ada perubahan anda berkesan", "Tunggu dua bulan penuh sebelum menilai"],
            ["Blok penggunaan anda berada", "Berapa kos setiap kWj tambahan sekarang", "Inilah sebabnya jam terakhir pada malam itu yang paling mahal"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "真正重要的四个数",
          paragraphs: [
            "一台空调的运行成本 = 输入功率（千瓦）× 运行小时 × 您的电价。其他一切都是修正项。",
            "输入功率印在室外机铭牌上，单位是瓦特，它跟制冷量不是一回事。一台 1.5 匹的机器，大约 12,000 BTU 制冷量，输入功率可能标 1,200W 左右。用铭牌的数，不要用匹数。",
            "电价：家用是阶梯电价，所以「边际电价」比「平均电价」更重要。如果您已经在最高那档，每多一度电都是按最高价算 —— 而空调恰恰住在那儿。",
            "小时是最常被算错的一项，因为大家忘了自己睡着的那几个小时，也忘了机器在一个没人的房间里还开着的那几个小时。",
          ],
        },
        {
          heading: "两个不花钱的改动",
          paragraphs: [
            "把设定温度调高。每调高一摄氏度，能耗就减少几个百分点，实实在在。在这种气候里 24 度对大多数人是舒服的，而 22 度不是「舒服一倍」—— 是一台永不停机的压缩机。",
            "用定时和睡眠功能。半夜到早上七点、房间里的睡着、室外温度还在往下走，机器却按更低的设定温度跑 —— 那是在做没必要做的工作。设成两小时后自动升温。",
            "这两条加起来，通常就是您手边最大的一笔削减，而代价只是改个习惯。",
          ],
        },
        {
          heading: "三个保养层面的改动",
          paragraphs: [
            "每两到四周洗一次滤网。滤网一堵，盘管缺风、结冰、每个制冷小时要多跑，电就耗在跟自己较劲上。",
            "通排水、保持盘管干净。盘管上的生物膜相当于在空气和冷媒之间加了一层保温 —— 正好和换热器该干的事相反。一个脏盘管能吃掉两位数的能效。",
            "清冷凝器。被墙围死的、或者被落叶埋住的室外机，把自己吹出去的热风又吸回来，恰好在您最需要它的时段掉制冷量。",
          ],
        },
        {
          heading: "两个设备层面的决定",
          paragraphs: [
            "匹数配对。配小了会一直跑、永远达不到设定温度，于是它比一台配对的机耗得更多、给得更少。配大了更贵、还会短循环，那是另一种浪费。",
            "选一个您真能用上的能效。MEPS 星级和 CSPF 是可以横比的数字。为五星付钱，在一间每晚跑八小时的房间里说得通，在客房说不通。",
          ],
        },
        {
          heading: "不值得做的事",
          paragraphs: [
            "把温度调到 16 度「让房间凉得更快」—— 并不会更快。不管设几度，它都是满输出跑到温控器满足；您只是为它爬回来多付了一小时的钱。",
            "白天反复开开关关，比「一小时内就回来、让它开着」更费 —— 因为重启才是贵的那一段，而且房间得从头凉一遍。",
            "买那种插座的「省电器」。它跟您空调的压缩机没有任何交互，也不存在任何机制能让它起作用。",
          ],
        },
        {
          heading: "关于「盖被子」没人说出口的那句话",
          paragraphs: [
            "如果您家经常在 22 度设定下还要盖被子，那问题不在机器，也不在电价。是有人认定了「冷就等于舒服」，而那个认定，是这份清单里每月最贵的一项。",
            "在马来西亚最常见的样子是：密闭卧室、最大风速、最低温度、整夜 —— 然后住户抱怨电费。解法是先改设定温度、再加一台吊扇，就这个顺序。",
            "还有一句值得说：一台保养良好的机器在 25 度，比一台脏机器在 20 度更舒服 —— 因为干净的盘管在正经除湿，脏的只是在搅空气。",
          ],
        },
        {
          heading: "怎么找出您自己最大的那一项",
          paragraphs: [
            "拿最近三张账单，记下最凉的那个月和最干的那个月差多少。那个差额大部分是空调。然后看哪几台机跑得最久：通常是一间卧室，而且通常是家里最老的那台。",
            "先把那一台换掉或者保养好。最便宜的一步永远是「小时数最高的那台机」，因为您找回来的每一个百分点能效，都要乘以全屋最多的小时数。",
            "如果您要一个数而不是一个方向：铭牌上的输入瓦特 × 小时 × 电价。误差大约一成以内 —— 足够用来决定该做什么了。",
          ],
        },
      {
        heading: "账单上的四行，各自拿来做什么",
        paragraphs: [
          "控制账单，不需要先学会电价结构。四行就装了几乎全部信息，其中三行就在您手上这张单里。",
        ],
        table: {
          head: ["那一行", "它告诉您什么", "拿它做什么"],
          rows: [
            ["当月总千瓦时", "到底有没有变化", "跟去年同月比，不是跟上个月比"],
            ["总金额 ÷ 千瓦时", "您的混合电价 —— 唯一值得用的那个价", "把这个数放进您做的任何估算里"],
            ["跟上月的变化", "您做的改变有没有见效", "等满两个月再判断"],
            ["您落在哪一档用量", "现在每多用一度电要多少钱", "这就是「夜里最后一小时最贵」的原因"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["servicing", "maintenance"],
      problems: ["notCooling", "weakAirflow"],
    },
  faqs: {
    en: [
      {
        question: "Why compare with the same month last year?",
        answer: "Because weather, school holidays and occupancy move a bill more than most changes you can make. Twelve months is the only comparison that holds the season still, and even then a new fridge or a new baby will show up in it.",
      },
      {
        question: "Is my bill calculated at one rate for everything?",
        answer: "For most domestic accounts it is a stepped structure, so the rate on the last block is higher than the first. That is why an extra hour of air-cond at night costs more than the same hour in a low-usage month, and why a blended rate is the honest figure to estimate with.",
      },
      {
        question: "Does the tariff change often enough to matter?",
        answer: "It changes when the regulator announces it, which is not often, but your blended rate changes every month with your usage. Read it off the bill each time rather than using last year number.",
      },
      {
        question: "Does a 1.0 HP unit always use exactly 746 watts?",
        answer:
          "No. That is the mechanical rating; the input power on the nameplate is higher, and an inverter varies it with load. Use the input figure, not the horsepower.",
      },
      {
        question: "Why is my bill higher in the same month every year?",
        answer:
          "Weather, guests, and the tier: the same hours cost more once the household crosses into a higher block. Compare kWh, not ringgit, when you are trying to find a change.",
      },
    ],
    ms: [
      {
        question: "Kenapa bandingkan dengan bulan sama tahun lepas?",
        answer: "Kerana cuaca, cuti sekolah dan penghunian menggerakkan bil lebih daripada kebanyakan perubahan yang anda boleh buat. Dua belas bulan ialah satu-satunya perbandingan yang menahan musim, dan walaupun begitu peti sejuk baharu atau bayi baharu akan muncul di dalamnya.",
      },
      {
        question: "Adakah bil saya dikira pada satu kadar untuk semuanya?",
        answer: "Bagi kebanyakan akaun domestik ia struktur berperingkat, jadi kadar pada blok terakhir lebih tinggi daripada yang pertama. Itulah sebabnya sejam tambahan aircond pada malam berharga lebih daripada jam sama pada bulan penggunaan rendah, dan sebabnya kadar campuran ialah angka jujur untuk membuat anggaran.",
      },
      {
        question: "Adakah tarif berubah cukup kerap untuk penting?",
        answer: "Ia berubah apabila pengawal selia mengumumkannya, yang tidak kerap, tetapi kadar campuran anda berubah setiap bulan dengan penggunaan anda. Bacalah daripada bil setiap kali dan bukan daripada angka tahun lepas.",
      },
      {
        question: "Adakah unit 1.0 HP sentiasa menggunakan tepat 746 watt?",
        answer:
          "Tidak. Itu kadaran mekanikal; kuasa masukan pada plat nama lebih tinggi, dan inverter mengubahnya mengikut beban. Guna angka masukan, bukan kuasa kuda.",
      },
      {
        question: "Kenapa bil saya lebih tinggi pada bulan yang sama setiap tahun?",
        answer:
          "Cuaca, tetamu, dan blok tarif: jam yang sama lebih mahal apabila isi rumah melangkau ke blok lebih tinggi. Bandingkan kWh, bukan ringgit, apabila anda cuba mengesan perubahan.",
      },
    ],
    zh: [
      {
        question: "为什么要跟去年同月比？",
        answer: "因为天气、学校假期和入住情况对账单的影响，比您能做的大多数改变都大。十二个月是唯一能把季节「按住」的比较方式；即便这样，新买的冰箱或新生的宝宝也会出现在里面。",
      },
      {
        question: "我的电费是不是全部按同一个价算？",
        answer: "多数家用账户是阶梯结构，最后一档的单价高于第一档。这就是为什么夜里多开一小时，比在低用量月份开同一小时贵；也是为什么做估算该用混合电价。",
      },
      {
        question: "电价会不会常变到值得关注？",
        answer: "监管宣布时才会变，不算频繁；但您的混合电价每个月都随用量在变。每次都从账单上读，不要用去年的数字。",
      },
      {
        question: "1.0 匹的机器一定正好用 746 瓦吗？",
        answer:
          "不是。那是机械功率；铭牌上的输入功率更高，变频还会随负荷变化。用输入功率的数字，不要用匹数换算。",
      },
      {
        question: "为什么每年同一个月电费都更高？",
        answer:
          "天气、来客，还有阶梯：跨进更高的一档，同样的小时数就更贵。要找出变化，比 kWh，不要比令吉。",
      },
    ],
  },
  },
  {
    slug: "commercial-aircond-amc-malaysia",
    categoryKey: "commercial",
    category: { en: "Commercial", ms: "Komersial", zh: "商用" },
    title: {
      en: "Air-cond maintenance contracts for Malaysian businesses: what an AMC should actually contain",
      ms: "Kontrak penyelenggaraan aircond untuk perniagaan Malaysia: apa yang sepatutnya ada dalam AMC",
      zh: "马来西亚商家的空调维保合同：一份 AMC 到底该包含什么",
    },
    excerpt: {
      en: "Most AMCs are priced per unit per visit and say almost nothing about response times. Here is the eight-clause checklist that separates a contract from a promise.",
      ms: "Kebanyakan AMC dihargakan setiap unit setiap lawatan dan hampir tidak menyebut tentang masa respons. Ini senarai semak lapan klausa yang membezakan kontrak daripada janji.",
      zh: "大多数 AMC 是按「每台每次」计价，而对响应时间几乎只字不提。这是把合同和口头承诺分开的八条清单。",
    },
    date: "2026-12-01",
    readingMinutes: 5,
    image: {
      src: "/blog/commercial-aircond-amc-malaysia.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A technician on a ladder servicing a ceiling cassette in an office with a service logbook on a desk",
        ms: "Juruteknik di atas tangga menservis kaset siling di pejabat dengan buku log servis di atas meja",
        zh: "技师站在梯子上保养办公室的天花卡式机，桌上放着保养记录簿",
      },
    },
    body: {
      en: [
        {
          heading: "Why a business needs a different contract from a house",
          paragraphs: [
            "A failed unit at home is an uncomfortable night. A failed unit in a shop, a clinic or an office is lost trading hours, a refund, or a customer who does not come back. The cost of the failure is not the repair — it is the downtime.",
            "That changes what you are buying. You are not buying cleaning visits. You are buying a bound on how long a failure can last, and the cleaning visits are how that bound is achieved.",
            "Most contracts sold in Malaysia are the reverse: a number of visits at a unit price, with the failure response left vague. That is a cleaning subscription, not maintenance.",
          ],
        },
        {
          heading: "Clause one: a unit register, not a unit count",
          paragraphs: [
            "The contract should list every indoor and outdoor unit by location, capacity, refrigerant and age. Without that register, 'twelve units' becomes a negotiation on the day something breaks, and nobody can say which twelve.",
            "The register is also your replacement plan. When a unit reaches the point where repairs exceed a third of replacement, the register is what lets you budget for it in the next financial year rather than in an emergency.",
            "If a contractor will not produce a register in the first month, they are not going to produce records later either.",
          ],
        },
        {
          heading: "Clause two: a defined visit scope per unit type",
          paragraphs: [
            "'General servicing' means nothing contractually. The schedule should state what happens to a wall unit, what happens to a cassette, what happens to a ducted unit, and how many of each are covered.",
            "It should also state the exclusions explicitly: refrigerant is not included as a routine item, chemical washes are condition-based and quoted separately, and parts are extra. A contract that claims to include everything is either overpriced or will not be honoured.",
            "The clearest version we have seen lists the twelve service items from our maintenance checklist against each unit type and ticks them off per visit.",
          ],
        },
        {
          heading: "Clause three: response times, with a number in them",
          paragraphs: [
            "'Priority response' is not a commitment. 'Attend within four working hours for a unit serving a public area, next working day for back-of-house' is.",
            "Tier the units by criticality in the register — customer-facing, staff-facing, storage — and tie a response time to each tier. That is the clause that decides whether the contract was worth buying.",
            "Also specify what counts as an emergency and what happens out of hours. A clinic at 9pm is different from an office at 9pm, and the contract should know that.",
          ],
        },
        {
          heading: "Clause four: the records you will actually receive",
          paragraphs: [
            "Every visit should produce a per-unit record: date, technician, what was done, temperatures measured, pressures read, and anything observed that is degrading.",
            "Ask to see a sample report before signing. If the sample is a one-line invoice, that is what you will get for twelve months, and you will have no evidence base when you need to argue about a failing unit.",
            "The records are also how you hold the contractor to the response clause. A log of failures with no record of attendance is a log of a contract not being delivered.",
          ],
        },
        {
          heading: "Clause five: what happens at the end",
          paragraphs: [
            "Two things: the handover of records, and the state the equipment is left in. A contract that ends with units in worse condition than they started has been a rental, not maintenance.",
            "Include an end-of-term condition report, and make the records the client's property. It costs a contractor nothing to agree and tells you a lot about whether they intended to keep them.",
          ],
        },
        {
          heading: "Clause six: price escalation and what is not covered",
          paragraphs: [
            "A fixed price for three years on a fleet of ageing units is not a bargain — it is a contract that will be renegotiated or abandoned. State the review mechanism and the assumptions behind it.",
            "List the exclusions plainly: refrigerant, major components, electrical works beyond the isolator, and anything caused by water ingress, power surges or building works. Getting those in writing prevents the argument that arrives with the first large bill.",
          ],
        },
        {
          heading: "Clause seven and eight: consumables and access",
          paragraphs: [
            "Consumables — filters, drain hoses, insulation, tape — add up across a large fleet. Decide whether they are included, capped, or reimbursed at cost, and write it down.",
            "Access is the clause everyone forgets and every contractor loses money on. State who provides keys, lift bookings, permits, escorts and out-of-hours access, and what happens to the visit if access fails. A service that cannot happen because nobody was there to open the door is a visit you will still be billed for, unless the contract says otherwise.",
          ],
        },
      {
        heading: "The register, field by field",
        paragraphs: [
          "Every commercial contract we have seen fail, failed on a register that was really just a count. A count tells you forty units exist. A register tells you which one is due, which one has already had two repairs this year, and which one is being kept alive out of habit.",
        ],
        table: {
          head: ["Field", "Why it earns its place", "Without it"],
          rows: [
            ["Unit ID and location", "A fault is reported by room, not by a nameplate nobody can see", "The crew walks the floor looking for the unit"],
            ["Model and capacity", "Parts are ordered before the visit", "One visit to diagnose, another to fit"],
            ["Install date", "Age drives the replace-or-repair call", "Old units are repaired until the budget surprises someone"],
            ["Refrigerant type", "Correct gas, correct pressure, no mixing", "A top-up with whatever is in the van"],
            ["Last wash and next due", "The schedule runs itself", "Servicing happens when somebody complains"],
            ["Repair history", "Three repairs in a year is a replacement case", "The same unit is patched a fourth time"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Mengapa perniagaan perlukan kontrak berbeza daripada rumah",
          paragraphs: [
            "Unit yang gagal di rumah ialah malam yang tidak selesa. Unit yang gagal di kedai, klinik atau pejabat ialah jam perdagangan yang hilang, bayaran balik, atau pelanggan yang tidak kembali. Kos kegagalan bukan pembaikannya — ia masa henti.",
            "Itu mengubah apa yang anda beli. Anda tidak membeli lawatan cucian. Anda membeli had berapa lama sesuatu kegagalan boleh bertahan, dan lawatan cucian ialah cara had itu dicapai.",
            "Kebanyakan kontrak yang dijual di Malaysia sebaliknya: beberapa lawatan pada harga unit, dengan respons kegagalan dibiarkan kabur. Itu langganan cucian, bukan penyelenggaraan.",
          ],
        },
        {
          heading: "Klausa satu: daftar unit, bukan bilangan unit",
          paragraphs: [
            "Kontrak wajar menyenaraikan setiap unit dalaman dan luaran mengikut lokasi, kapasiti, refrigeran dan usia. Tanpanya, 'dua belas unit' menjadi perundingan pada hari sesuatu rosak, dan tiada siapa boleh menyebut dua belas yang mana.",
            "Daftar itu juga pelan penggantian anda. Apabila unit mencapai tahap di mana pembaikan melebihi satu pertiga penggantian, daftar itulah yang membolehkan anda membajetkannya pada tahun kewangan berikutnya dan bukan dalam kecemasan.",
            "Jika kontraktor tidak akan menghasilkan daftar pada bulan pertama, mereka juga tidak akan menghasilkan rekod kemudian.",
          ],
        },
        {
          heading: "Klausa dua: skop lawatan yang ditentukan bagi setiap jenis unit",
          paragraphs: [
            "'Servis am' tidak bermaksud apa-apa dari segi kontrak. Jadual wajar menyatakan apa yang berlaku pada unit dinding, apa yang berlaku pada cassette, apa yang berlaku pada unit berdukting, dan berapa banyak setiap satu diliputi.",
            "Ia juga wajar menyatakan pengecualian secara jelas: refrigeran tidak termasuk sebagai item rutin, cucian kimia berdasarkan keadaan dan disebut harga berasingan, dan alat ganti adalah tambahan. Kontrak yang mendakwa meliputi segala-galanya sama ada terlebih harga atau tidak akan ditunaikan.",
            "Versi paling jelas yang kami lihat menyenaraikan dua belas item servis daripada senarai semak penyelenggaraan kami terhadap setiap jenis unit dan menandakannya setiap lawatan.",
          ],
        },
        {
          heading: "Klausa tiga: masa respons, dengan angka di dalamnya",
          paragraphs: [
            "'Respons keutamaan' bukan komitmen. 'Hadir dalam empat jam bekerja bagi unit yang melayani kawasan awam, hari bekerja berikutnya untuk belakang rumah' ialah komitmen.",
            "Kelompokkan unit mengikut kepentingan dalam daftar — menghadap pelanggan, menghadap kakitangan, simpanan — dan ikat masa respons pada setiap kelompok. Itulah klausa yang menentukan sama ada kontrak itu berbaloi dibeli.",
            "Nyatakan juga apa yang dikira kecemasan dan apa yang berlaku di luar waktu. Klinik pada 9 malam berbeza daripada pejabat pada 9 malam, dan kontrak wajar tahu itu.",
          ],
        },
        {
          heading: "Klausa empat: rekod yang anda benar-benar akan terima",
          paragraphs: [
            "Setiap lawatan wajar menghasilkan rekod setiap unit: tarikh, juruteknik, apa yang dibuat, suhu yang diukur, tekanan yang dibaca, dan apa-apa yang diperhatikan sedang merosot.",
            "Minta melihat contoh laporan sebelum menandatangani. Jika contohnya invois satu baris, itulah yang anda akan terima selama dua belas bulan, dan anda tiada asas bukti apabila perlu berhujah tentang unit yang gagal.",
            "Rekod itu juga cara anda memegang kontraktor pada klausa respons. Log kegagalan tanpa rekod kehadiran ialah log kontrak yang tidak ditunaikan.",
          ],
        },
        {
          heading: "Klausa lima: apa yang berlaku pada akhirnya",
          paragraphs: [
            "Dua perkara: penyerahan rekod, dan keadaan peralatan ditinggalkan. Kontrak yang berakhir dengan unit dalam keadaan lebih teruk daripada permulaan ialah penyewaan, bukan penyelenggaraan.",
            "Sertakan laporan keadaan akhir tempoh, dan jadikan rekod sebagai hak milik pelanggan. Ia tidak memerlukan kos untuk dipersetujui dan ia memberitahu anda banyak tentang sama ada mereka berniat menyimpannya.",
          ],
        },
        {
          heading: "Klausa enam: kenaikan harga dan apa yang tidak diliputi",
          paragraphs: [
            "Harga tetap untuk tiga tahun bagi sekumpulan unit yang menua bukan tawaran hebat — ia kontrak yang akan dirunding semula atau ditinggalkan. Nyatakan mekanisme semakan dan andaian di belakangnya.",
            "Senaraikan pengecualian dengan jelas: refrigeran, komponen utama, kerja elektrik melebihi pengasing, dan apa-apa yang disebabkan oleh kemasukan air, lonjakan kuasa atau kerja bangunan. Mendapatkannya secara bertulis menghalang hujah yang datang bersama bil besar pertama.",
          ],
        },
        {
          heading: "Klausa tujuh dan lapan: bahan guna habis dan akses",
          paragraphs: [
            "Bahan guna habis — penapis, hos saliran, penebat, pita — bertambah di seluruh armada besar. Putuskan sama ada ia termasuk, dihadkan, atau dibayar balik pada kos, dan tuliskan.",
            "Akses ialah klausa yang semua orang lupa dan setiap kontraktor kerugian. Nyatakan siapa menyediakan kunci, tempahan lif, permit, iringan dan akses luar waktu, dan apa yang berlaku pada lawatan jika akses gagal. Servis yang tidak dapat berlaku kerana tiada siapa hadir membuka pintu ialah lawatan yang anda tetap akan dibilkan, melainkan kontrak menyatakan sebaliknya.",
          ],
        },
      {
        heading: "Daftar unit, medan demi medan",
        paragraphs: [
          "Setiap kontrak komersial yang kami lihat gagal, gagal pada daftar yang sebenarnya hanya kiraan. Kiraan memberitahu anda empat puluh unit wujud. Daftar memberitahu anda yang mana satu hampir tiba masanya, yang mana sudah dua pembaikan tahun ini, dan yang mana dikekalkan kerana kebiasaan.",
        ],
        table: {
          head: ["Medan", "Kenapa ia wajar ada", "Tanpanya"],
          rows: [
            ["ID unit dan lokasi", "Kerosakan dilaporkan mengikut bilik, bukan pelekat yang tiada siapa nampak", "Krew berjalan seluruh lantai mencari unit itu"],
            ["Model dan kapasiti", "Alat dipesan sebelum lawatan", "Satu lawatan mendiagnosis, satu lagi memasang"],
            ["Tarikh pemasangan", "Usia menentukan keputusan ganti atau baiki", "Unit lama dibaiki sehingga bajet mengejutkan seseorang"],
            ["Jenis refrigeran", "Gas betul, tekanan betul, tiada pencampuran", "Tambah dengan apa sahaja yang ada dalam van"],
            ["Cucian terakhir dan seterusnya", "Jadual berjalan sendiri", "Servis berlaku apabila ada yang mengadu"],
            ["Sejarah pembaikan", "Tiga pembaikan setahun ialah kes penggantian", "Unit sama ditampal kali keempat"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "为什么商家需要的合同跟住宅不一样",
          paragraphs: [
            "家里一台机坏了，是一个不舒服的晚上。店里、诊所里、办公室里一台机坏了，是损失的营业小时、是一次退款、是一个不再回来的客户。故障的代价不是修理费 —— 是停机。",
            "这就改变了您在买什么。您买的不是清洗次数，您买的是「一次故障最长能持续多久」的那条上限；清洗，只是达成那条上限的手段。",
            "马来西亚市面上卖的大多数合同正好相反：若干次上门、一个单价，故障响应含糊带过。那是清洗订阅，不是维保。",
          ],
        },
        {
          heading: "第一条：要有设备台账，不是「十二台」",
          paragraphs: [
            "合同应该按位置、匹数、冷媒、机龄逐台列出每一台室内机和室外机。没有这本台账，「十二台」在出事那天就变成一场谈判，而且没人说得出是哪十二台。",
            "台账也是您的换机计划。当某台机到了「维修费超过换机三分之一」的那条线，台账就是让您把它排进下个财年预算、而不是排进一次急事的东西。",
            "如果承包方第一个月拿不出台账，他们以后也不会拿得出记录。",
          ],
        },
        {
          heading: "第二条：按机组类型写清每次上门做什么",
          paragraphs: [
            "「常规保养」在合同上什么都不是。排期该写明：壁挂机做什么、嵌入式做什么、风管机做什么，各有多少台被覆盖。",
            "也该明写排除项：冷媒不作为常规项、化学清洗按状况触发并另行报价、零件另计。声称「什么都包」的合同，要么贵了，要么做不到。",
            "我们见过最清楚的一版，是把我们那份 12 项保养清单按机组类型逐条列出，每次上门逐项打勾。",
          ],
        },
        {
          heading: "第三条：响应时间，里面要有数字",
          paragraphs: [
            "「优先响应」不是承诺。「服务公共区域的机组四小时内到场、后场机组次个工作日到场」才是。",
            "在台账里按紧要程度给机组分级 —— 面向顾客、面向员工、仓储 —— 然后每一级挂一个响应时间。这一条才决定这份合同买得值不值。",
            "还要写明什么算急事、非营业时间怎么办。晚上九点的诊所和晚上九点的办公室不是一回事，合同该知道。",
          ],
        },
        {
          heading: "第四条：您实际会收到的记录",
          paragraphs: [
            "每次上门都该产出逐台记录：日期、技师、做了什么、测得的温度、读取的压力，以及任何观察到正在退化的地方。",
            "签字之前先要一份样张。如果样张是一行字的发票，那您接下来十二个月拿到的就是这个；等到要为一台快坏的机器争论时，您手上没有任何证据。",
            "记录也是您拿响应条款去约束承包方的方式。一堆故障、却没有到场记录 —— 那记录的是「合同没被执行」。",
          ],
        },
        {
          heading: "第五条：结束时怎么办",
          paragraphs: [
            "两件事：记录移交，和设备交回时的状态。一份合同如果结束时设备比开始时更糟，那是租赁，不是维保。",
            "加一条期末状态报告，并把记录定为客户财产。承包方答应这两条不花一分钱，而这恰好能告诉您他原本打不打算保存记录。",
          ],
        },
        {
          heading: "第六条：调价机制，以及不含什么",
          paragraphs: [
            "一群老机器、锁定三年的固定价，不是捡便宜 —— 那是一份迟早要被重谈或者被放弃的合同。写明复核机制和它背后的假设。",
            "把排除项列清楚：冷媒、主要部件、隔离开关以外的电气工程，以及进水、电涌、装修施工造成的任何问题。写进去，就能避免第一张天价账单带来的那场争吵。",
          ],
        },
        {
          heading: "第七条和第八条：耗材与进出",
          paragraphs: [
            "耗材 —— 滤网、排水管、保温、胶带 —— 在一个大车队上会累成一笔钱。决定是包含、封顶、还是按成本实报，然后写下来。",
            "进出，是所有人都忘、每个承包方都亏钱的那一条。写明谁提供钥匙、电梯预约、许可、陪同、非营业时间进出；以及进场失败时那次上门怎么算。一次因为没人开门而做不成的保养，按默认您还是会被收费 —— 除非合同写了不是。",
          ],
        },
      {
        heading: "把台账一格一格写清楚",
        paragraphs: [
          "我们见过的商用合约失败，全都败在「台账其实只是一个数量」上。数量只告诉你有四十台；台账告诉您哪一台该做了、哪一台今年已经修了两次、哪一台只是被习惯养着。",
        ],
        table: {
          head: ["字段", "它凭什么占一格", "没有它的后果"],
          rows: [
            ["机号与位置", "故障是按房间报的，不是按没人看得见的铭牌", "班组满层楼找那台机器"],
            ["型号与匹数", "零件在上门之前就能订", "一趟来诊断，另一趟来装"],
            ["安装日期", "机龄决定「修还是换」", "旧机修到预算突然爆掉为止"],
            ["冷媒种类", "对的气、对的压力、不混用", "车里有什么就加什么"],
            ["上次清洗与下次到期", "排期自己跑起来", "有人投诉了才做保养"],
            ["维修记录", "一年修三次就是换机案", "同一台机器被补第四次"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["commercial", "maintenance"],
      problems: ["notCooling", "tripping"],
    },
  faqs: {
    en: [
      {
        question: "Do we need one register per building or one per tenancy?",
        answer: "Per building, with the tenancy named in the location field. That way a unit that changes hands keeps its history, and the incoming tenant inherits a machine with a record rather than a mystery. It also settles the argument about who broke what.",
      },
      {
        question: "Who keeps the register up to date?",
        answer: "The contractor should, as part of the contract, and it should be handed over as a file you own — not a system you can only read while the contract is active. If the register disappears when the contractor does, it was never yours.",
      },
      {
        question: "Is a register overkill for twelve units?",
        answer: "Twelve units is where it starts paying: at that size, one failed compressor is a visible line in the year, and the difference between repairing and replacing is usually decided by the history rather than the fault of the day.",
      },
      {
        question: "What should a commercial AMC include that a home one does not?",
        answer:
          "Response times in writing, a report per visit, access arrangements for after-hours work, and a named contact. A commercial contract without those is a residential contract with a bigger number.",
      },
      {
        question: "Is a per-unit price always fairer than a lump sum?",
        answer:
          "It is easier to audit. A per-unit rate lets you check the invoice against the register; a lump sum hides which units were actually seen, which is exactly what a renewal argument turns on.",
      },
    ],
    ms: [
      {
        question: "Perlukah satu daftar bagi setiap bangunan atau setiap penyewaan?",
        answer: "Setiap bangunan, dengan penyewaan dinamakan dalam medan lokasi. Dengan cara itu unit yang bertukar tangan mengekalkan sejarahnya, dan penyewa baharu mewarisi mesin dengan rekod dan bukan misteri. Ia juga menyelesaikan pertikaian tentang siapa merosakkan apa.",
      },
      {
        question: "Siapa yang mengemas kini daftar itu?",
        answer: "Kontraktor patut, sebagai sebahagian kontrak, dan ia mesti diserahkan sebagai fail yang anda miliki — bukan sistem yang hanya boleh dibaca semasa kontrak aktif. Jika daftar hilang apabila kontraktor pergi, ia tidak pernah menjadi milik anda.",
      },
      {
        question: "Adakah daftar berlebihan untuk dua belas unit?",
        answer: "Dua belas unit ialah saiz ia mula berbaloi: pada saiz itu, satu kompressor gagal ialah baris yang kelihatan dalam tahun itu, dan perbezaan antara membaiki dan mengganti biasanya ditentukan sejarah dan bukan kerosakan hari itu.",
      },
      {
        question: "Apa yang AMC komersial patut sertakan yang AMC rumah tidak?",
        answer:
          "Masa tindak balas secara bertulis, laporan setiap lawatan, aturan akses untuk kerja selepas waktu, dan kenalan bernama. Kontrak komersial tanpa itu ialah kontrak kediaman dengan angka lebih besar.",
      },
      {
        question: "Adakah harga per unit sentiasa lebih adil daripada jumlah sekaligus?",
        answer:
          "Ia lebih mudah diaudit. Kadar per unit membolehkan anda menyemak invois dengan daftar; jumlah sekaligus menyembunyikan unit mana yang benar-benar dilihat, dan itulah yang menentukan perbahasan pembaharuan.",
      },
    ],
    zh: [
      {
        question: "台账该按楼建一份，还是按租户各一份？",
        answer: "按楼建一份，把租户写在「位置」字段里。这样换租户时机器保留历史，新租户接手的是有记录的机器，不是一台谜。它也顺手解决了「是谁弄坏的」这场争论。",
      },
      {
        question: "谁来更新台账？",
        answer: "该是承包方，而且写进合约；交付时它必须是一份您拥有的文件，而不是「合约在才读得到」的系统。如果承包方一走台账就消失，那它从来不是您的。",
      },
      {
        question: "十二台机器，做台账是不是过度了？",
        answer: "十二台正是它开始回本的地方：这个规模上，一台压缩机坏掉在整年里是显眼的一笔，而「修还是换」通常由历史决定，不由当天那个故障决定。",
      },
      {
        question: "商用合约该有什么是家用合约没有的？",
        answer:
          "书面的响应时限、每次上门的报告、非办公时间的进场安排，以及具名联系人。没有这些的「商用合约」，只是数字大一点的住宅合约。",
      },
      {
        question: "按台计价一定比包干价公平吗？",
        answer:
          "至少更容易核对。按台能拿发票去对清单；包干价把「到底看了哪几台」藏起来，而续约时争的正是这一条。",
      },
    ],
  },
  },
  {
    slug: "aircond-after-flood-or-renovation",
    categoryKey: "maintenance",
    category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
    title: {
      en: "Air-cond after a flood or a renovation: the two jobs that look similar and are not",
      ms: "Aircond selepas banjir atau renovasi: dua kerja yang kelihatan serupa tetapi tidak sama",
      zh: "水灾之后、装修之后的空调：两件看着像、其实完全不是一回事的活",
    },
    excerpt: {
      en: "A flooded unit and a dust-filled unit both need urgent attention, but only one of them should be switched on at all before it is cleaned. Getting them confused costs a compressor.",
      ms: "Unit yang dibanjiri dan unit yang penuh habuk kedua-duanya perlukan perhatian segera, tetapi hanya satu daripadanya wajar dihidupkan sebelum dicuci. Mengelirukan keduanya membebankan kompressor.",
      zh: "被水泡过的机器和满是灰尘的机器都需要马上处理，但其中只有一种可以「洗之前先开一下」。搞混了，代价是一个压缩机。",
    },
    date: "2026-12-01",
    readingMinutes: 5,
    image: {
      src: "/blog/aircond-after-flood-or-renovation.jpg",
      width: 1200,
      height: 630,
      alt: {
        en: "A flood-damaged wall-mounted air conditioner with its cover open, water stains and a tideline below",
        ms: "Unit aircond dinding rosak banjir dengan penutup terbuka, kesan air dan garis lumpur di bawahnya",
        zh: "泡过水的挂机打开外壳，下方墙面留有水渍和泥线",
      },
    },
    body: {
      en: [
        {
          heading: "The rule that matters in the first five minutes",
          paragraphs: [
            "A unit that has been submerged or had water through its casing must not be powered on. Not to test it, not briefly, not 'just to see'. Water in the electrical compartment, in the motor windings or on the board will short, and energising it turns a cleanable machine into a replacement.",
            "A unit in a room that has just been renovated is the opposite: it should keep running if it can, with the filter checked daily, because construction dust is the active problem and airflow through a filter is better than dust settling into a static coil.",
            "Two opposite instructions for two events that people experience as 'the same kind of mess'. Getting them the wrong way round is the most expensive mistake in this page.",
          ],
        },
        {
          heading: "Flood: what water actually damages",
          paragraphs: [
            "If water reached only the indoor unit's casing and not the electrical box, the machine is often recoverable: casing, blower, coil and drain pan cleaned and dried, insulation replaced, board inspected for corrosion. That is a full strip-down, not a wash.",
            "If water reached the outdoor unit's electrical compartment, the assessment changes. The compressor sits in oil; water in the crankcase emulsifies it, and an emulsified lubricant destroys bearings. Capacitors and contactors in a flooded compartment are usually scrap.",
            "If the unit was submerged for more than a day in muddy water, the honest answer is usually replacement — and the insurance claim is easier to make with a written assessment than with an opinion.",
          ],
        },
        {
          heading: "Flood: the copper and the insulation",
          paragraphs: [
            "Water does not damage copper directly, but it destroys the insulation around it and the lagging that keeps it dry. Wet lagging on a copper line is a corrosion cell, and the pipe pits from the outside in over the following year.",
            "Any run that was submerged should have its insulation replaced, not dried. Drying leaves moisture inside the foam where you cannot see it, and the symptoms arrive months later as a leak you cannot locate.",
            "The same applies to the drain: a flooded drain line is full of silt, and silt sets like concrete once it dries.",
          ],
        },
        {
          heading: "Flood: what we will not do",
          paragraphs: [
            "We will not 'just clean it and try'. A machine that has been under water and is switched on to see whether it works may arc, and the failure is not always confined to the unit.",
            "We will not certify a flooded unit as safe over the phone. An assessment needs the casing open and the electrical compartment inspected.",
            "And we will not quote a repair before the insurance question is settled if the machine is a write-off — you should not pay twice.",
          ],
        },
        {
          heading: "Renovation: dust is the lesser problem",
          paragraphs: [
            "Construction dust is fine, abrasive and gets everywhere. It coats the coil, loads the blower, and packs into the drain pan where it combines with condensate into a paste that sets.",
            "The bigger problem is what happens to the unit's own materials. Solvent-based paint fumes and cement dust are both corrosive to coil coatings and to aluminium fins. A unit that runs throughout a renovation ends up with a coil that looks clean at the face and is pitted underneath.",
            "The practical answer is to cover the indoor unit during heavy work, run it as little as possible in the dusty phases, and book a full chemical wash when the work is finished rather than a basic service.",
          ],
        },
        {
          heading: "Renovation: the drain is where it fails first",
          paragraphs: [
            "Builders move drains. A hose that was rerouted during a renovation may now run uphill, may terminate in a wall cavity, or may have been cut and rejoined with tape. The first symptom is usually water on a newly painted wall, which is the worst possible surface to discover it on.",
            "Ask whoever did the work where the air-cond drain now goes. If nobody can answer, that is why the wash after a renovation should include a drain trace and a flow test, not just a coil clean.",
          ],
        },
        {
          heading: "What to do, in order",
          paragraphs: [
            "After a flood: switch off at the isolator, photograph everything for the insurer, do not run anything, and get an assessment with the casing open. Then decide repair or replace on the written assessment.",
            "After a renovation: keep the filters clean during the work, cover the indoor units, do not run them in the dustiest phase if you can avoid it, and book a chemical wash rather than a service when the work ends.",
            "In both cases, the visit that matters is the first one — the one where somebody opens the machine rather than quoting from the doorway.",
          ],
        },
      {
        heading: "What water reaches, and what survives it",
        paragraphs: [
          "A flooded unit is not one decision. Water ruins some parts in hours and leaves others untouched, and the difference decides whether the unit is dried, rebuilt or replaced.",
        ],
        table: {
          head: ["Part", "What water does", "Verdict"],
          rows: [
            ["Control board", "Corrosion on the tracks, sometimes hidden under lacquer", "Replace if it was submerged, not just splashed"],
            ["Fan motor", "Water in the bearing, rust starting within days", "Dry and test; replace if it grumbles"],
            ["Insulation on the copper", "Soggy lagging holds water against the pipe", "Replace the lagging, always"],
            ["Copper and flares", "Mud in the joints, then a leak", "Flush and re-flare, do not just wipe"],
            ["Compressor", "Water in the oil if the casing was submerged", "Replace — an oil change is not possible on a sealed unit"],
            ["Casing and bracket", "Rust that starts at the seams and the bolt holes", "Clean, treat, and check the bracket before reuse"],
          ],
        },
      },
      ],
      ms: [
        {
          heading: "Peraturan yang penting dalam lima minit pertama",
          paragraphs: [
            "Unit yang tenggelam atau dilalui air pada selongsongnya tidak boleh dihidupkan. Bukan untuk menguji, bukan sebentar, bukan 'sekadar nak lihat'. Air dalam ruang elektrik, dalam belitan motor atau pada papan akan memintas, dan memberi tenaga menjadikan mesin yang boleh dicuci sebagai pengganti.",
            "Unit dalam bilik yang baru direnovasi sebaliknya: ia wajar terus beroperasi jika boleh, dengan penapis diperiksa setiap hari, kerana habuk pembinaan ialah masalah aktif dan aliran udara melalui penapis lebih baik daripada habuk mendap ke dalam gegelung pegun.",
            "Dua arahan bertentangan untuk dua peristiwa yang orang alami sebagai 'kekotoran yang sama jenis'. Terbalikkan keduanya dan itulah kesilapan paling mahal di halaman ini.",
          ],
        },
        {
          heading: "Banjir: apa yang sebenarnya dirosakkan air",
          paragraphs: [
            "Jika air hanya sampai ke selongsong unit dalaman dan bukan kotak elektrik, mesin itu sering boleh dipulihkan: selongsong, blower, gegelung dan dulang saliran dicuci dan dikeringkan, penebat diganti, papan diperiksa untuk kakisan. Itu buka-penuh, bukan cucian.",
            "Jika air sampai ke petak elektrik unit luaran, penilaian berubah. Kompressor duduk dalam minyak; air dalam karter mengemulsikan minyak itu, dan pelincir beremulsi memusnahkan bearing. Kapasitor dan kontaktor dalam petak yang dibanjiri biasanya besi buruk.",
            "Jika unit tenggelam lebih daripada sehari dalam air berlumpur, jawapan jujurnya biasanya penggantian — dan tuntutan insurans lebih mudah dibuat dengan penilaian bertulis daripada dengan pendapat.",
          ],
        },
        {
          heading: "Banjir: tembaga dan penebat",
          paragraphs: [
            "Air tidak merosakkan tembaga secara langsung, tetapi ia memusnahkan penebat di sekelilingnya dan lapisan yang menjaganya kering. Lapisan basah pada talian tembaga ialah sel kakisan, dan paip berlubang dari luar ke dalam sepanjang tahun berikutnya.",
            "Mana-mana laluan yang tenggelam wajar penebatnya diganti, bukan dikeringkan. Mengeringkan meninggalkan kelembapan di dalam busa di tempat yang anda tidak nampak, dan gejalanya tiba berbulan-bulan kemudian sebagai kebocoran yang anda tidak dapat mengesan.",
            "Perkara sama berlaku pada saliran: talian saliran yang dibanjiri penuh lumpur, dan lumpur mengeras seperti simen apabila kering.",
          ],
        },
        {
          heading: "Banjir: apa yang kami tidak akan lakukan",
          paragraphs: [
            "Kami tidak akan 'cucikan sahaja dan cuba'. Mesin yang telah berada di bawah air dan dihidupkan untuk melihat sama ada ia berfungsi mungkin memercik, dan kegagalan tidak selalu terbatas pada unit itu.",
            "Kami tidak akan mengesahkan unit yang dibanjiri sebagai selamat melalui telefon. Penilaian memerlukan selongsong dibuka dan petak elektrik diperiksa.",
            "Dan kami tidak akan menyebut harga pembaikan sebelum persoalan insurans diselesaikan jika mesin itu kerugian total — anda tidak wajar membayar dua kali.",
          ],
        },
        {
          heading: "Renovasi: habuk ialah masalah yang lebih kecil",
          paragraphs: [
            "Habuk pembinaan halus, melelas dan masuk ke mana-mana. Ia menyaluti gegelung, membebani blower, dan memadat ke dalam dulang saliran di mana ia bergabung dengan kondensat menjadi pes yang mengeras.",
            "Masalah lebih besar ialah apa yang berlaku pada bahan unit itu sendiri. Wap cat berasaskan pelarut dan habuk simen kedua-duanya menghakis pada salutan gegelung dan pada sirip aluminium. Unit yang beroperasi sepanjang renovasi berakhir dengan gegelung yang kelihatan bersih di muka dan berlubang di bawahnya.",
            "Jawapan praktikal ialah menutup unit dalaman semasa kerja berat, mengurangkan operasinya dalam fasa berhabuk, dan menempah cucian kimia penuh apabila kerja selesai dan bukan servis biasa.",
          ],
        },
        {
          heading: "Renovasi: saliran ialah tempat ia gagal dahulu",
          paragraphs: [
            "Pembina memindahkan saliran. Hos yang dialihkan semasa renovasi mungkin kini menaik, mungkin berakhir dalam rongga dinding, atau mungkin dipotong dan disambung semula dengan pita. Gejala pertama biasanya air pada dinding yang baru dicat, iaitu permukaan paling teruk untuk menemuinya.",
            "Tanya sesiapa yang melakukan kerja itu ke mana saliran aircond sekarang pergi. Jika tiada siapa dapat menjawab, itulah sebabnya cucian selepas renovasi wajar termasuk jejak saliran dan ujian aliran, bukan hanya mencuci gegelung.",
          ],
        },
        {
          heading: "Apa yang perlu dilakukan, mengikut urutan",
          paragraphs: [
            "Selepas banjir: matikan pada pengasing, gambar semuanya untuk penanggung insurans, jangan jalankan apa-apa, dan dapatkan penilaian dengan selongsong terbuka. Kemudian putuskan baiki atau ganti berdasarkan penilaian bertulis.",
            "Selepas renovasi: pastikan penapis bersih semasa kerja, tutup unit dalaman, jangan jalankannya dalam fasa paling berhabuk jika boleh dielakkan, dan tempah cucian kimia dan bukan servis apabila kerja tamat.",
            "Dalam kedua-dua kes, lawatan yang penting ialah yang pertama — yang di mana seseorang membuka mesin dan bukan menyebut harga dari pintu.",
          ],
        },
      {
        heading: "Apa yang air sampai, dan apa yang terselamat",
        paragraphs: [
          "Unit yang dibanjiri bukan satu keputusan. Air merosakkan sesetengah bahagian dalam beberapa jam dan membiarkan yang lain tidak tersentuh, dan perbezaan itu menentukan sama ada unit dikeringkan, dibina semula atau diganti.",
        ],
        table: {
          head: ["Bahagian", "Apa yang air lakukan", "Keputusan"],
          rows: [
            ["Papan kawalan", "Karat pada trek, kadangkala tersembunyi di bawah lakuer", "Ganti jika ia tenggelam, bukan hanya terpercik"],
            ["Motor kipas", "Air dalam galas, karat bermula dalam beberapa hari", "Keringkan dan uji; ganti jika berbunyi"],
            ["Penebat pada tembaga", "Lapisan basah menahan air pada paip", "Ganti lapisan itu, selalu"],
            ["Tembaga dan flare", "Lumpur dalam sambungan, kemudian kebocoran", "Kumbah dan flare semula, jangan hanya dilap"],
            ["Kompressor", "Air dalam minyak jika casis tenggelam", "Ganti — tukar minyak tidak mungkin pada unit tertutup"],
            ["Selongsong dan braket", "Karat bermula pada sambungan dan lubang bolt", "Cuci, rawat, dan periksa braket sebelum guna semula"],
          ],
        },
      },
      ],
      zh: [
        {
          heading: "头五分钟里唯一重要的一条",
          paragraphs: [
            "被泡过、或者水进过外壳的机器，绝对不能通电。不是为了测、不是为了试一下、不是「就看看还能不能转」。电气腔、电机绕组、电路板上的水会短路，而通电会把一台本来能洗干净的机器变成一台要换的机器。",
            "刚装修完的房间里的机器正好相反：能开就继续开着，滤网每天查 —— 因为施工粉尘才是当下活跃的问题，让空气穿过滤网，好过让灰沉进一个不动的盘管里。",
            "两件在人们体验上都叫「一团脏」的事，处理方向完全相反。搞反了，就是这一页里最贵的一个错误。",
          ],
        },
        {
          heading: "水灾：水到底毁了什么",
          paragraphs: [
            "如果水只到了室内机外壳、没进电气盒，机器通常是救得回来的：外壳、风轮、盘管、接水盘洗清吹干，保温换新，电路板查腐蚀。那是一次整体拆解，不是一次清洗。",
            "如果水进了室外机的电气腔，评估就变了。压缩机坐在油里；曲轴箱进水会让油乳化，而乳化后的润滑油会毁掉轴承。被淹过的电气腔里的电容和接触器，基本就是废件。",
            "如果在泥水里泡了一天以上，老实的答案通常是换新 —— 而一份书面评估比一句「我觉得」，更容易拿去理赔。",
          ],
        },
        {
          heading: "水灾：铜管与保温",
          paragraphs: [
            "水不直接伤铜，但它毁掉铜外面的保温，也毁掉那层让铜保持干燥的东西。湿掉的保温棉裹着铜管，就是一个腐蚀电池，接下来一年里管子从外往里被点穿。",
            "任何被泡过的管段，保温都该换，而不是「吹干」。吹干会把水分留在泡棉里您看不见的地方，而症状会在几个月后以「一个找不到的漏点」出现。",
            "排水也一样：被淹过的排水管里全是淤泥，而淤泥一干，硬得像水泥。",
          ],
        },
        {
          heading: "水灾：我们不会做的事",
          paragraphs: [
            "我们不会「先洗洗试试」。一台泡过水的机器，为了「看看能不能用」而通电，可能会打弧 —— 而失效不一定只留在那台机器里。",
            "我们不会在电话里把一台泡过水的机器认定为安全。评估要把外壳打开、把电气腔看过。",
            "如果这台机是报废级别，而保险还没谈妥，我们不会先报一个维修价 —— 您不该付两次钱。",
          ],
        },
        {
          heading: "装修：粉尘反而是小的那个问题",
          paragraphs: [
            "施工粉尘很细、有磨蚀性、无孔不入。它糊住盘管、压住风轮、挤进接水盘，在那儿跟冷凝水混成一块会硬化的浆。",
            "更大的问题是机器自己的材料吃了什么。溶剂型油漆的挥发物和水泥粉尘，对盘管涂层和铝翅片都有腐蚀性。装修全程开着的那台机，最后会是一台「表面看着干净、底下已经点蚀」的盘管。",
            "实际的做法是：大工程期间把室内机盖住、粉尘最大的阶段尽量别开、工程结束订一次完整的化学清洗而不是普通保养。",
          ],
        },
        {
          heading: "装修：先出问题的往往是排水",
          paragraphs: [
            "施工的人会挪排水。装修期间改过道的软管，现在可能在上坡、可能末端塞进了墙腔、可能被剪断又用胶带接回去。第一个症状通常是一面刚刷好的墙上出现水痕 —— 那是最糟糕的发现面。",
            "去问做那项工程的人：空调排水现在去哪了？如果没人答得出来，那就是为什么「装修后的清洗」该包含一次排水走向追查和水流测试，而不只是洗盘管。",
          ],
        },
        {
          heading: "该做什么，按顺序",
          paragraphs: [
            "水灾之后：在隔离开关处断电、为保险拍照存证、什么都别开、要一次开着外壳做的评估。然后依据书面评估决定修还是换。",
            "装修之后：施工期间保持滤网干净、把室内机盖住、粉尘最大的阶段尽量别开、工程结束时订化学清洗而不是保养。",
            "两种情况里，最重要的都是第一次上门 —— 那次有人把机器打开看，而不是站在门口报价。",
          ],
        },
      {
        heading: "水能到哪儿，什么能活下来",
        paragraphs: [
          "泡过水的机器不是一个决定，而是一串决定。水几小时内毁掉某些部件，又完全碰不到另一些；这个差别决定机器是「吹干」、「重建」还是「换掉」。",
        ],
        table: {
          head: ["部件", "水对它做了什么", "结论"],
          rows: [
            ["控制电板", "线路锈蚀，有时藏在三防漆底下", "泡过水就换，不能只是溅到"],
            ["风扇马达", "轴承进水，几天内开始生锈", "吹干再测；响就换"],
            ["铜管上的保温", "吸了水的保温贴着管子不放", "一定换掉"],
            ["铜管与喇叭口", "接头里进泥，然后漏", "冲洗并重做喇叭口，不是擦一擦"],
            ["压缩机", "机壳泡过，油里进水", "换 —— 封闭式机组没法换油"],
            ["机壳与支架", "锈从接缝和螺栓孔开始", "清洗、处理，再用前检查支架"],
          ],
        },
      },
      ],
    },
    related: {
      services: ["chemicalWash", "chemicalOverhaul"],
      problems: ["waterLeaking", "badSmell"],
    },
  faqs: {
    en: [
      {
        question: "Our unit was only splashed, not submerged. Can we just run it?",
        answer: "Not before it is opened and dried. A splash reaches the board and the terminals, and running it wet is how a cheap drying job becomes a board replacement. Isolate, open, dry, then test — in that order, on the same visit.",
      },
      {
        question: "The ceiling was wet above the unit. Who checks that?",
        answer: "The air-cond technician checks the unit; the ceiling board, the wiring above it and the plaster are a separate job, usually the management office or a contractor. Photograph both before either is touched, because an insurer will ask which caused which.",
      },
      {
        question: "Is a flooded unit worth repairing at all?",
        answer: "If the compressor casing was submerged, no — the oil is contaminated and cannot be changed on a sealed unit. If only the indoor unit got wet, often yes: a board, a motor and new lagging is cheaper than a replacement, and the copper can be saved.",
      },
      {
        question: "The unit was submerged. Can it be dried out and used?",
        answer:
          "The electronics and the motor bearings usually cannot. A unit that sat in floodwater needs the board, the motor and the insulation checked, and often the honest answer is replacement rather than a repair that fails in a month.",
      },
      {
        question: "After renovation dust, is a filter clean enough?",
        answer:
          "No. Renovation dust settles on the blower and the pan and coats the coil. A filter rinse leaves the rest of it, which is why the smell and the weak airflow come back within days.",
      },
    ],
    ms: [
      {
        question: "Unit kami hanya terpercik, bukan tenggelam. Bolehkah kami terus jalankannya?",
        answer: "Tidak sebelum ia dibuka dan dikeringkan. Percikan sampai ke papan dan terminal, dan menjalankannya basah ialah cara kerja pengeringan murah menjadi penggantian papan. Asingkan, buka, keringkan, kemudian uji — mengikut urutan itu, dalam lawatan yang sama.",
      },
      {
        question: "Siling di atas unit basah. Siapa yang memeriksanya?",
        answer: "Juruteknik aircond memeriksa unit; papan siling, pendawaian di atasnya dan lepa ialah kerja berasingan, biasanya pejabat pengurusan atau kontraktor. Gambar kedua-duanya sebelum mana-mana disentuh, kerana penanggung insurans akan bertanya mana menyebabkan mana.",
      },
      {
        question: "Adakah unit yang dibanjiri berbaloi dibaiki langsung?",
        answer: "Jika casis kompressor tenggelam, tidak — minyaknya tercemar dan tidak boleh ditukar pada unit tertutup. Jika hanya unit dalaman basah, selalunya ya: papan, motor dan lapisan baharu lebih murah daripada penggantian, dan tembaganya boleh diselamatkan.",
      },
      {
        question: "Unit telah ditenggelami air. Boleh dikeringkan dan digunakan?",
        answer:
          "Elektronik dan galas motor biasanya tidak. Unit yang direndam air banjir memerlukan papan, motor dan penebatan diperiksa, dan selalunya jawapan jujurnya ialah penggantian daripada pembaikan yang gagal dalam sebulan.",
      },
      {
        question: "Selepas habuk renovasi, cukupkah penapis dicuci?",
        answer:
          "Tidak. Habuk renovasi mendap pada blower dan dulang serta menyaluti gegelung. Membilas penapis meninggalkan selebihnya, sebab itulah bau dan aliran lemah kembali dalam beberapa hari.",
      },
    ],
    zh: [
      {
        question: "我们的机器只是被水溅到，没泡水，能直接开吗？",
        answer: "打开、吹干之前不行。水花会到电板和端子，带电湿着跑，就是「便宜吹干」升级成「换电板」的路径。断电、打开、吹干、再测 —— 顺序如此，最好同一趟做完。",
      },
      {
        question: "机器上方的天花湿了，谁来看？",
        answer: "冷气技师看机器；天花板块、上面的电线和灰泥是另一件事，通常归管理处或装修承包。两边都动之前先拍照，因为保险会问「哪个导致哪个」。",
      },
      {
        question: "泡过水的机器还值得修吗？",
        answer: "压缩机壳泡过水，不值得 —— 油被污染，封闭机组换不了油。只有室内机进水，往往值得：一块电板、一个马达、新保温，比换机便宜，铜管还能救。",
      },
      {
        question: "机器被水淹过，晾干还能用吗？",
        answer:
          "电路和电机轴承通常不行。泡过洪水的机器要查主板、电机和绝缘，诚实的答案往往是换机，而不是修完一个月又坏。",
      },
      {
        question: "装修灰之后，洗滤网就够了吗？",
        answer:
          "不够。装修灰会沉在风轮和接水盘上、糊在翅片上。冲滤网把其余的都留下了 —— 这就是味道和风弱几天内又回来的原因。",
      },
    ],
  },
  },
];

/**
 * Every guide on the site.
 *
 * `legacyPosts` is the first batch (kept in this file because it was written as
 * one coherent set); everything since lives in `lib/content/posts/<slug>.ts`,
 * one file per post, aggregated by `lib/content/posts/index.ts`. Splitting them
 * that way means adding a guide touches exactly one small file.
 */
export const posts: BlogPost[] = [...legacyPosts, ...expansionPosts];

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);

/* ── Categories ──────────────────────────────────────────────────────────── */

/**
 * Category descriptors, derived from the posts themselves.
 *
 * The key is stable and always English (`lib/i18n/routes.ts` builds the URL
 * from it), but the label is taken from the posts so a category can never
 * exist without a name in all three languages. Order is editorial: the scanner
 * reads the list by what a visitor is most likely to want next, not by size.
 */
const categoryOrder = [
  "maintenance",
  "troubleshooting",
  "guides",
  "pricing",
  "energy",
  "technical",
  "commercial",
];

export interface BlogCategory {
  key: string;
  label: Record<"en" | "ms" | "zh", string>;
  /**
   * What the topic page is called in a search result.
   *
   * `label` is a navigation word ("Pricing", "Technical"); on its own it tells a
   * searcher nothing and competes with nobody. This is the phrase the page
   * actually wants to rank for.
   */
  seoTitle: Record<"en" | "ms" | "zh", string>;
  /** One line explaining what belongs in this category. */
  blurb: Record<"en" | "ms" | "zh", string>;
  posts: BlogPost[];
}

const categoryBlurbs: Record<string, Record<"en" | "ms" | "zh", string>> = {
  maintenance: {
    en: "What to clean, when, and what a service should actually include.",
    ms: "Apa yang perlu dicuci, bila, dan apa yang sepatutnya termasuk dalam servis.",
    zh: "该洗什么、什么时候洗，以及一次保养到底该包含什么。",
  },
  troubleshooting: {
    en: "Diagnosing a fault before you book anyone — and the codes worth reading.",
    ms: "Mendiagnosis kerosakan sebelum menempah sesiapa — dan kod yang wajar dibaca.",
    zh: "叫人之前先自己判断故障 —— 以及那些值得读出来的码。",
  },
  guides: {
    en: "Buying, sizing, installing and relocating: the decisions that last a decade.",
    ms: "Membeli, menyaiiz, memasang dan memindahkan: keputusan yang bertahan sedekad.",
    zh: "选购、配匹数、安装与移机：那些管用十年的决定。",
  },
  pricing: {
    en: "What things cost, what the quote includes, and where cheap goes wrong.",
    ms: "Berapa kosnya, apa yang termasuk dalam sebut harga, dan di mana murah menjadi salah.",
    zh: "要花多少钱、报价包含什么，以及「便宜」在哪一步出错。",
  },
  energy: {
    en: "Running costs and the changes that actually move the bill.",
    ms: "Kos operasi dan perubahan yang benar-benar menggerakkan bil.",
    zh: "运行成本，以及真正能改变账单的那些改动。",
  },
  technical: {
    en: "Refrigerant, pressure, and the engineering behind the advice.",
    ms: "Refrigeran, tekanan, dan kejuruteraan di sebalik nasihat.",
    zh: "冷媒、压力，以及那些建议背后的工程原理。",
  },
  commercial: {
    en: "Offices, shops and contracts — where downtime costs more than the repair.",
    ms: "Pejabat, kedai dan kontrak — di mana masa henti lebih mahal daripada pembaikan.",
    zh: "办公室、店铺与合同 —— 在那里，停机比修理更贵。",
  },
};

const categorySeoTitles: Record<string, Record<"en" | "ms" | "zh", string>> = {
  maintenance: {
    en: "Air-cond servicing and maintenance guides",
    ms: "Panduan servis & penyelenggaraan aircond",
    zh: "空调保养与清洗指南",
  },
  troubleshooting: {
    en: "Air-cond fault diagnosis guides",
    ms: "Panduan diagnosis kerosakan aircond",
    zh: "空调故障诊断指南",
  },
  guides: {
    en: "Air-cond buying, sizing and installation guides",
    ms: "Panduan beli, saiz dan pemasangan aircond",
    zh: "空调选购、选型与安装指南",
  },
  pricing: {
    en: "What air-cond work costs in Malaysia",
    ms: "Kos kerja aircond di Malaysia",
    zh: "马来西亚空调费用指南",
  },
  energy: {
    en: "Air-cond electricity cost and savings",
    ms: "Kos elektrik dan penjimatan aircond",
    zh: "空调用电成本与省电",
  },
  technical: {
    en: "Refrigerant and pressure, explained",
    ms: "Refrigeran, tekanan dan kejuruteraan aircond",
    zh: "冷媒、压力与空调工程",
  },
  commercial: {
    en: "Commercial air-cond and contract guides",
    ms: "Panduan aircond komersial dan kontrak",
    zh: "商用空调与合同指南",
  },
};

export const categories: BlogCategory[] = categoryOrder
  .map((key) => {
    const list = posts.filter((post) => post.categoryKey === key);
    const first = list[0];
    if (!first) return null;
    return {
      key,
      label: first.category,
      seoTitle: categorySeoTitles[key] ?? first.category,
      blurb: categoryBlurbs[key] ?? first.category,
      posts: list,
    };
  })
  .filter((category): category is BlogCategory => category !== null);

export const categoryByKey = Object.fromEntries(
  categories.map((category) => [category.key, category]),
) as Record<string, BlogCategory>;

export function getCategory(key: string): BlogCategory | undefined {
  return categoryByKey[key];
}

/* ── Pagination ───────────────────────────────────────────────────────────── */

/**
 * The index used to ship every card on one page: 83 articles, images included,
 * 592 KB of HTML for a reader who wanted the newest ten. Twenty-four to a page
 * keeps the first screen about one topic cluster and still lets a crawler walk
 * the whole archive through the numbered links.
 */
export const POSTS_PER_PAGE = 24;

/** Newest first. Shared by the index, the category hubs and the sitemap. */
export const postsNewestFirst: BlogPost[] = [...posts].sort((a, b) =>
  a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug < b.slug ? -1 : 1,
);

export const blogPageCount = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

export function postsForPage(page: number): BlogPost[] {
  const index = Math.min(Math.max(page, 1), blogPageCount) - 1;
  return postsNewestFirst.slice(index * POSTS_PER_PAGE, index * POSTS_PER_PAGE + POSTS_PER_PAGE);
}
