import type { BlogPost } from "@/lib/content/types";

/**
 * Energy guide — the fan, and when it is the whole answer.
 *
 * A ceiling fan draws tens of watts; a split unit draws the better part of a
 * kilowatt. That gap decides which machine runs at 7pm in most Malaysian homes,
 * and it is worth being deliberate about.
 */
const post: BlogPost = {
  slug: "ceiling-fan-vs-aircond-cost",
  categoryKey: "energy",
  category: { en: "Energy", ms: "Tenaga", zh: "能耗" },
  title: {
    en: "Ceiling fan or air-cond: what each one is actually buying you",
    ms: "Kipas siling atau aircond: apa yang sebenarnya dibeli oleh setiap satu",
    zh: "吊扇还是空调：各自到底在给您买什么",
  },
  excerpt: {
    en: "A ceiling fan draws tens of watts and moves air; a split unit draws the better part of a kilowatt and removes heat. Neither replaces the other, and the most expensive habit in a Malaysian home is running the wrong one.",
    ms: "Kipas siling menarik puluhan watt dan menggerakkan udara; unit split menarik hampir sekilowatt dan membuang haba. Tiada satu menggantikan yang lain, dan tabiat termahal di rumah Malaysia ialah menjalankan yang salah.",
    zh: "吊扇几十瓦，动的是空气；分体机将近一千瓦，搬的是热。谁也替代不了谁，而马来西亚家庭里最贵的习惯，是用错了那一个。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/ceiling-fan-vs-aircond-cost.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A ceiling fan turning above a living room sofa in a Malaysian apartment, with a wall-mounted air-conditioner switched off in the background",
      ms: "Kipas siling berpusing di atas sofa ruang tamu apartmen Malaysia, dengan penghawa dingin dinding yang dimatikan di latar belakang",
      zh: "马来西亚公寓客厅沙发上方的吊扇在转，背景里一台壁挂空调关着",
    },
  },
  body: {
    en: [
      {
        heading: "Two machines doing different jobs",
        paragraphs: [
          "A fan does not cool air. It moves it, and moving air across skin increases the evaporation that makes you feel cooler at the same temperature. The thermometer does not move; you do, and that is the whole of it.",
          "An air-cond removes heat from the room and puts it outside, and in this climate it also removes water. That is a different service, paid for at a different order of magnitude: a ceiling fan draws tens of watts, while a 1.0 HP split running flat out draws the better part of a kilowatt.",
          "So the question is never \"which is cheaper\" in the abstract. It is which of the two services the room actually needs at that hour — and for a lot of Malaysian evenings, the answer is the fan.",
        ],
      },
      {
        heading: "When the fan is enough",
        paragraphs: [
          "When the room is a couple of degrees above comfortable and the air is still. That is the classic evening in a Malaysian living room: 28 °C at 8pm with no breeze, where a fan on medium makes the room usable and the air-cond would be cooling a room that is already close to acceptable.",
          "When the occupant is moving around and will not be in the room all night. A fan suits a kitchen, a corridor, a study at 5pm; an air-cond suits a bed.",
          "When the humidity is not the problem. A fan cannot remove water, so a room that feels clammy at 27 °C will still feel clammy with the fan on — that is the case where only the machine helps, and it is worth knowing the difference before deciding.",
        ],
      },
      {
        heading: "When only the air-cond will do",
        paragraphs: [
          "Afternoon heat. At 33 °C with the sun on the wall, a fan moves hot air around the room; it does not make it cooler than the air outside. The room needs heat removed, and that is the machine's job.",
          "Humidity. In the wet season a room can be 26 °C and unpleasant, and the thing that fixes it is dehumidification — a fan makes it slightly more bearable and no drier.",
          "Sleeping. A fan on the body all night is fine for some and drying for others, and the noise is a factor. For most people a bedroom at 25 °C with the air-cond and a fan on low is the best combination, and it uses less than the air-cond alone at 22 °C.",
        ],
        table: {
          head: ["The moment", "Fan alone", "Air-cond alone", "Both, set sensibly"],
          rows: [
            ["Evening living room, 28 °C", "Usually enough", "Overcooling a room you sit in for two hours", "Air-cond 25 °C plus fan on low"],
            ["Bedroom overnight", "Fine in cool weather, drying for some", "25 °C is comfortable; 22 °C is waste", "25 °C plus fan on low — the cheapest comfortable night"],
            ["Afternoon, 33 °C, sun on the wall", "Moves hot air; does not cool it", "The only thing that works", "Air-cond, and shade the glass"],
            ["Wet season, 26 °C and clammy", "No drier, slightly more bearable", "Dry mode or cool mode removes the water", "Air-cond first, fan afterwards"],
            ["Kitchen while cooking", "Good — and it also clears steam", "Fighting the cooker", "Fan, with the air-cond off"],
          ],
        },
      },
      {
        heading: "The combination that costs least",
        paragraphs: [
          "Air-cond at 25 °C with a ceiling fan on low is the cheapest comfortable night in a Malaysian bedroom, and it beats air-cond at 22 °C with no fan on both comfort and running cost. The fan lets the machine stop earlier, and every degree you do not chase is worth several per cent of the compressor's running cost.",
          "The order matters: set the temperature first, then add air movement, then decide whether the fan alone would have done. The reverse — fan on high and the setpoint at 18 °C — is the most expensive way to be cold.",
          "And the fan direction matters. In an air-conditioned room, a fan that pushes air straight down onto the bed feels colder at a higher setpoint, which is the effect you want. A fan that pulls air up and circulates it gently suits rooms where the air-cond is doing the cooling and you only want mixing.",
        ],
      },
      {
        heading: "What people get wrong",
        paragraphs: [
          "Running the air-cond and the fan together at 16 °C, believing the fan makes the machine work less. It does not; the compressor runs until the setpoint is reached, and 16 °C in a hot room may never be reached. The fan only helps if you raise the number.",
          "Closing the room and running the fan alone in the afternoon, then concluding the fan is useless. It is not useless; it is being asked to do work it cannot do, in the hours when only refrigeration will help.",
          "And buying a bigger air-cond because the fan was not enough at 4pm. If the fan was the wrong tool for the hour, a bigger machine is the wrong answer to the wrong question.",
        ],
      },
      {
        heading: "A simple rule for the week",
        paragraphs: [
          "Daytime before five, and any room where people are moving through: fan, unless the room is humid and stuffy, in which case the machine for a short period. After five, bedrooms: air-cond at 25 °C with the fan on low.",
          "Overnight, every night: the same, and check the filter monthly, because a matted filter is a fixed penalty on every one of those nights. The electricity guides on this site carry the arithmetic on tariff; this page is about which machine runs at all.",
          "And once a season, run the fan alone for an evening and see whether it is enough. Most households find that two or three evenings a week do not need the air-cond — which is a real saving made by a deliberate choice rather than a gadget.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua mesin melakukan kerja berbeza",
        paragraphs: [
          "Kipas tidak menyejukkan udara. Ia menggerakkannya, dan udara bergerak merentasi kulit meningkatkan penyejatan yang membuatkan anda terasa lebih sejuk pada suhu yang sama. Termometer tidak berubah; anda berubah, dan itulah keseluruhannya.",
          "Aircond membuang haba dari bilik dan meletakkannya di luar, dan dalam iklim ini ia juga membuang air. Itu perkhidmatan berbeza, dibayar pada gandaan berbeza: kipas siling menarik puluhan watt, manakala split 1.0 HP berjalan penuh menarik hampir sekilowatt.",
          "Jadi soalannya tidak pernah \"mana lebih murah\" secara abstrak. Ia perkhidmatan mana yang bilik itu benar-benar perlukan pada jam itu — dan bagi banyak petang Malaysia, jawapannya ialah kipas.",
        ],
      },
      {
        heading: "Bila kipas memadai",
        paragraphs: [
          "Apabila bilik dua tiga darjah di atas selesa dan udaranya tenang. Itulah petang klasik ruang tamu Malaysia: 28 °C pada 8 malam tanpa bayu, di mana kipas pada kelajuan sederhana menjadikan bilik boleh digunakan dan aircond hanya akan menyejukkan bilik yang sudah hampir memadai.",
          "Apabila penghuni bergerak dan tidak akan berada di bilik itu sepanjang malam. Kipas sesuai untuk dapur, koridor, bilik belajar pada 5 petang; aircond sesuai untuk katil.",
          "Apabila kelembapan bukan masalahnya. Kipas tidak boleh membuang air, jadi bilik yang terasa melekit pada 27 °C akan tetap melekit dengan kipas — itulah kes di mana hanya mesin membantu, dan wajar diketahui perbezaannya sebelum memutuskan.",
        ],
      },
      {
        heading: "Bila hanya aircond boleh",
        paragraphs: [
          "Bahang petang. Pada 33 °C dengan matahari pada dinding, kipas menggerakkan udara panas di sekeliling bilik; ia tidak menjadikannya lebih sejuk daripada udara di luar. Bilik perlukan haba dibuang, dan itu tugas mesin.",
          "Kelembapan. Pada musim hujan bilik boleh 26 °C dan tidak menyenangkan, dan perkara yang membaikinya ialah penyahlembapan — kipas menjadikannya sedikit lebih tertahan dan tidak lebih kering.",
          "Tidur. Kipas pada badan sepanjang malam baik untuk sesetengah orang dan mengeringkan untuk yang lain, dan bunyi ialah faktor. Bagi kebanyakan orang, bilik tidur pada 25 °C dengan aircond dan kipas pada kelajuan rendah ialah gabungan terbaik, dan ia menggunakan kurang daripada aircond sahaja pada 22 °C.",
        ],
        table: {
          head: ["Detiknya", "Kipas sahaja", "Aircond sahaja", "Kedua-duanya, ditetapkan wajar"],
          rows: [
            ["Ruang tamu petang, 28 °C", "Biasanya memadai", "Menyejukkan berlebihan bilik yang anda duduki dua jam", "Aircond 25 °C dengan kipas perlahan"],
            ["Bilik tidur semalaman", "Baik dalam cuaca sejuk, mengeringkan bagi sesetengah", "25 °C selesa; 22 °C membazir", "25 °C dengan kipas perlahan — malam selesa termurah"],
            ["Petang, 33 °C, matahari pada dinding", "Menggerakkan udara panas; tidak menyejukkannya", "Satu-satunya yang berkesan", "Aircond, dan lorekkan kaca"],
            ["Musim hujan, 26 °C dan melekit", "Tidak lebih kering, sedikit lebih tertahan", "Mod kering atau sejuk membuang air", "Aircond dahulu, kipas kemudian"],
            ["Dapur semasa memasak", "Bagus — dan ia juga menyapu wap", "Melawan dapur", "Kipas, dengan aircond dimatikan"],
          ],
        },
      },
      {
        heading: "Gabungan yang paling murah",
        paragraphs: [
          "Aircond pada 25 °C dengan kipas siling perlahan ialah malam selesa termurah di bilik tidur Malaysia, dan ia mengalahkan aircond pada 22 °C tanpa kipas dari segi keselesaan dan kos operasi. Kipas membolehkan mesin berhenti lebih awal, dan setiap darjah yang anda tidak kejar bernilai beberapa peratus kos operasi kompressor.",
          "Urutannya penting: tetapkan suhu dahulu, kemudian tambah pergerakan udara, kemudian tentukan sama ada kipas sahaja sudah memadai. Sebaliknya — kipas laju dengan titik set 18 °C — ialah cara termahal untuk menjadi sejuk.",
          "Dan arah kipas penting. Dalam bilik berhawa dingin, kipas yang menolak udara terus ke bawah ke katil terasa lebih sejuk pada titik set lebih tinggi, iaitu kesan yang anda mahu. Kipas yang menarik udara ke atas dan mengedarnya perlahan sesuai untuk bilik di mana aircond melakukan penyejukan dan anda hanya mahu pencampuran.",
        ],
      },
      {
        heading: "Apa yang orang salah faham",
        paragraphs: [
          "Menjalankan aircond dan kipas serentak pada 16 °C, percaya kipas membuat mesin bekerja kurang. Ia tidak; kompressor berjalan sehingga titik set dicapai, dan 16 °C dalam bilik panas mungkin tidak pernah dicapai. Kipas hanya membantu jika anda menaikkan angka itu.",
          "Menutup bilik dan menjalankan kipas sahaja pada waktu petang, kemudian menyimpulkan kipas tidak berguna. Ia bukan tidak berguna; ia diminta melakukan kerja yang tidak mampu dilakukannya, pada jam hanya penyejukan yang membantu.",
          "Dan membeli aircond lebih besar kerana kipas tidak memadai pada 4 petang. Jika kipas alat yang salah untuk jam itu, mesin lebih besar ialah jawapan salah kepada soalan salah.",
        ],
      },
      {
        heading: "Peraturan mudah untuk seminggu",
        paragraphs: [
          "Siang sebelum pukul lima, dan mana-mana bilik yang orang lalu-lalang: kipas, kecuali bilik lembap dan hapak, dan dalam kes itu mesin untuk tempoh singkat. Selepas pukul lima, bilik tidur: aircond pada 25 °C dengan kipas perlahan.",
          "Semalaman, setiap malam: sama, dan periksa penapis bulanan, kerana penapis berlapis ialah penalti tetap pada setiap malam itu. Panduan elektrik di laman ini membawa kira-kira tarif; halaman ini tentang mesin mana yang berjalan langsung.",
          "Dan sekali semusim, jalankan kipas sahaja selama satu petang dan lihat sama ada ia memadai. Kebanyakan isi rumah mendapati dua tiga petang seminggu tidak perlukan aircond — penjimatan sebenar yang datang daripada pilihan yang sengaja dan bukan gajet.",
        ],
      },
    ],
    zh: [
      {
        heading: "两台机器，做两件事",
        paragraphs: [
          "风扇不降温。它动的是空气，让空气流过皮肤、加快蒸发，于是同样的温度，您觉得更凉。温度计没动，是您动了 —— 全部就是这些。",
          "空调把热从房间搬出去，在这个气候里它同时还拿掉水。那是另一种服务，价格差一个量级：吊扇几十瓦，1.0 匹分体机全速跑要接近一千瓦。",
          "所以问题从来不是抽象的「哪个便宜」，而是那个钟点、那个房间，到底需要哪一种服务 —— 而在很多马来西亚的傍晚，答案是风扇。",
        ],
      },
      {
        heading: "什么时候风扇就够",
        paragraphs: [
          "房间只比舒服高两三度、空气又是静止的时候。这就是马来西亚客厅最典型的晚上：八点 28 °C、没有风，把风扇开到中档，房间就能待人了，这时候开空调，是在给一间已经差不多合格的房间降温。",
          "人在走动、不会在房间里待整晚的时候。风扇适合厨房、走廊、下午五点的书房；空调适合床。",
          "潮气不是问题的日子里。风扇拿不掉水，所以 27 °C 但黏糊糊的房间，开着风扇还是黏 —— 那种情况只有机器管用，而这一点值得在决定之前分清楚。",
        ],
      },
      {
        heading: "什么时候只有空调行",
        paragraphs: [
          "下午的热。33 °C、太阳晒在墙上，风扇只是把热空气搅匀，它没办法比室外空气更凉。房间需要把热搬走，那是机器的活。",
          "湿度。雨季房间可以 26 °C 又难受，能治它的是除湿 —— 风扇让它稍微好受一点，不会更干。",
          "睡觉。整夜吹在身上，有人受得了，有人被吹干，噪声也是个因素。对大多数人来说，卧室 25 °C 开空调加低档风扇是最好的组合，而且比单开 22 °C 空调更省。",
        ],
        table: {
          head: ["什么时刻", "只开风扇", "只开空调", "两个都开、设得合理"],
          rows: [
            ["傍晚客厅，28 °C", "通常够用", "给一间只坐两小时的房间过度降温", "空调 25 °C 加低档风扇"],
            ["卧室过夜", "凉快天气可以，有些人会被吹干", "25 °C 就舒服；22 °C 是浪费", "25 °C 加低档风扇 —— 最便宜的舒服夜晚"],
            ["下午 33 °C、太阳晒墙", "搅动热空气，不降温", "唯一有效的", "开空调，顺便把玻璃遮住"],
            ["雨季 26 °C 又黏", "不会更干，只是稍微好受", "除湿或制冷都能把水拿走", "先开空调，之后用风扇"],
            ["做饭时的厨房", "好 —— 顺便把蒸汽赶走", "跟灶台对着干", "开风扇，空调关着"],
          ],
        },
      },
      {
        heading: "最省钱的那个组合",
        paragraphs: [
          "空调 25 °C 配低档吊扇，是马来西亚卧室里最便宜的舒服夜晚；无论舒服还是电费，都胜过 22 °C 不开风扇。风扇让机器更早停机，而每少追一度，就省下压缩机运行成本的几个百分点。",
          "顺序要紧：先定温度，再加空气流动，然后判断光靠风扇行不行。反过来 —— 风扇开最大、设定 18 °C —— 是最贵的「冷」。",
          "风向也要紧。空调房里，风扇往下吹到床上，在更高的设定温度下就觉得凉，这正是要的效果；把风往上抽、让空气轻轻打圈，适合空调负责降温、您只要空气混匀的房间。",
        ],
      },
      {
        heading: "人们常搞错的",
        paragraphs: [
          "空调和风扇一起开、温度设 16 °C，以为风扇能让机器少干活。不会 —— 压缩机跑到设定值为止，而热房间里的 16 °C 可能永远到不了。只有把数字往上调，风扇才帮得上忙。",
          "下午关起房间只开风扇，然后下结论说风扇没用。它不是没用；是有人在只靠制冷才行的那几个小时里，让它干它干不了的活。",
          "还有因为下午四点风扇不够，就去换一台更大的空调。如果风扇在那个钟点是错的工具，那更大的机器就是对错误问题给出的错误答案。",
        ],
      },
      {
        heading: "一周的简单规则",
        paragraphs: [
          "五点以前的白天、以及人来人往的房间：风扇，除非房间又潮又闷，那种情况开一小段机器。五点以后、卧室：空调 25 °C 配低档风扇。",
          "每天过夜：一样，而且每月查滤网，因为结毡的滤网是那些夜晚上一笔固定罚款。这个站的能耗指南写的是电价的算术；这一页讲的是到底哪台机器在转。",
          "每季挑一个傍晚只开风扇，看看够不够。多数家庭会发现，一周有两三个傍晚不需要空调 —— 这是靠有意识的选择省下来的，不是靠买什么小玩意。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is a ceiling fan really that much cheaper to run?",
        answer:
          "Yes — a fan draws tens of watts against the better part of a kilowatt for a 1.0 HP split running flat out. The catch is that the fan only moves air; it removes no heat and no moisture.",
      },
      {
        question: "Does a fan make the air-cond cheaper to run?",
        answer:
          "Only if it lets you raise the setpoint. Air-cond at 25 °C plus a fan on low is cheaper and more comfortable than 22 °C with no fan. A fan at 16 °C changes nothing about the compressor.",
      },
      {
        question: "Why does the fan not help on a humid day?",
        answer:
          "Because the discomfort is water, not temperature. Moving air makes you feel slightly better for a moment, but the room stays damp until a machine condenses the moisture out on its coil.",
      },
      {
        question: "Can I sleep with only a fan?",
        answer:
          "Many people do in the cooler months. Two things to watch: a fan blowing directly on you all night is drying for some, and it does nothing about a room that is hot at 2am because the walls released the day's heat.",
      },
      {
        question: "Should I run the fan and the air-cond together?",
        answer:
          "Usually yes, on a low speed and with the setpoint at 24–25 °C — the combination is the cheapest comfortable night. Running both with the setpoint at 18 °C is the expensive way to arrive at the same feeling.",
      },
    ],
    ms: [
      {
        question: "Adakah kipas siling benar-benar jauh lebih murah untuk dijalankan?",
        answer:
          "Ya — kipas menarik puluhan watt berbanding hampir sekilowatt untuk split 1.0 HP berjalan penuh. Perangkapnya ialah kipas hanya menggerakkan udara; ia tidak membuang haba dan tidak membuang kelembapan.",
      },
      {
        question: "Adakah kipas menjadikan aircond lebih murah dijalankan?",
        answer:
          "Hanya jika ia membolehkan anda menaikkan titik set. Aircond pada 25 °C ditambah kipas perlahan lebih murah dan lebih selesa daripada 22 °C tanpa kipas. Kipas pada 16 °C tidak mengubah apa-apa pada kompressor.",
      },
      {
        question: "Mengapa kipas tidak membantu pada hari lembap?",
        answer:
          "Kerana ketidakselesaannya air, bukan suhu. Udara bergerak membuatkan anda terasa sedikit lebih baik seketika, tetapi bilik kekal lembap sehingga mesin mengkondensasi kelembapan keluar pada gegelungnya.",
      },
      {
        question: "Bolehkah saya tidur dengan kipas sahaja?",
        answer:
          "Ramai orang melakukannya pada bulan lebih sejuk. Dua perkara untuk diperhatikan: kipas yang meniup terus pada anda sepanjang malam mengeringkan bagi sesetengah orang, dan ia tidak melakukan apa-apa tentang bilik yang panas pada 2 pagi kerana dinding melepaskan haba hari itu.",
      },
      {
        question: "Patutkah saya menjalankan kipas dan aircond serentak?",
        answer:
          "Biasanya ya, pada kelajuan rendah dan dengan titik set 24–25 °C — gabungan itu ialah malam selesa termurah. Menjalankan kedua-duanya dengan titik set 18 °C ialah cara mahal untuk sampai pada rasa yang sama.",
      },
    ],
    zh: [
      {
        question: "吊扇真的便宜那么多吗？",
        answer:
          "真的 —— 风扇几十瓦，1.0 匹分体机全速是接近一千瓦。代价是风扇只动空气：不搬热、不去湿。",
      },
      {
        question: "开风扇能让空调更省吗？",
        answer:
          "只有当它让您把设定温度调高时才成立。空调 25 °C 加低档风扇，比 22 °C 不开风扇又省又舒服。设定 16 °C 时开风扇，对压缩机没有任何影响。",
      },
      {
        question: "潮天风扇为什么不管用？",
        answer:
          "因为难受的是水，不是温度。空气流动能让人瞬间好受一点，但房间一直是潮的，直到有台机器把水凝到盘管上拿走。",
      },
      {
        question: "只开风扇能睡吗？",
        answer:
          "凉季很多人这么睡。两点要注意：整夜直吹对有些人是「吹干」的；而且凌晨两点房间热，是因为墙在放白天的热，风扇帮不上。",
      },
      {
        question: "风扇和空调要不要一起开？",
        answer:
          "通常要，开低档、设定 24–25 °C —— 这个组合是最便宜的舒服夜晚。两个都开、设定 18 °C，是花大钱得到同一种感觉。",
      },
    ],
  },
  related: {
    services: ["servicing", "maintenance"],
    problems: ["highBill"],
    posts: ["reduce-aircond-electricity-bill", "sleep-mode-and-timer", "aircond-electricity-cost-per-hour"],
  },
};

export default post;
