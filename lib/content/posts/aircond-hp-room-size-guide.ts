import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-hp-room-size-guide",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
  title: {
    en: "What HP for which room? A Malaysian room-by-room guide",
    ms: "Berapa HP untuk bilik apa? Panduan bilik demi bilik Malaysia",
    zh: "哪个房间用几匹？马来西亚房间对照指南",
  },
  excerpt: {
    en: "The same HP means different BTU on different brands, and the same room needs different sizing depending on which way it faces. Here is how to get it right the first time.",
    ms: "HP yang sama bermakna BTU berbeza pada jenama berbeza, dan bilik yang sama memerlukan saiz berbeza bergantung arah hadapnya. Ini cara mendapatkannya betul kali pertama.",
    zh: "同样的匹数，在不同牌子是不同的 BTU；同一个房间，朝向不同也需要不同匹数。这是第一次就选对的方法。",
  },
  date: "2026-11-30",
  differentiator: {
    en:
      "This is the lookup table: room size and usage straight to a capacity. If you want the arithmetic behind it — BTU per HP, ceiling height, west-facing glass — the BTU sizing page has it.",
    ms:
      "Ini jadual rujukan: saiz bilik dan penggunaannya terus kepada kapasiti. Jika anda mahu kiraannya — BTU per HP, ketinggian siling, kaca menghadap barat — halaman saiz BTU ada.",
    zh:
      "这是查表页：房间大小与用途直接对到匹数。想看背后的算法 —— 每匹 BTU、层高、西晒玻璃 —— 请到 BTU 计算那篇。",
  },
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-hp-room-size-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A measuring tape laid across a bedroom floor with a notebook showing room dimensions",
      ms: "Pita pengukur dibentangkan di lantai bilik tidur dengan buku nota menunjukkan dimensi bilik",
      zh: "卷尺铺在卧室地板上，旁边笔记本写着房间尺寸",
    },
  },
  body: {
    en: [
      {
        heading: "First, stop trusting the HP on the box",
        paragraphs: [
          "HP is a marketing number. What cools a room is BTU per hour, and the conversion is not standardised across brands: one brand's 1.5 HP may be labelled 12,000 BTU/h, another's may be 11,700, and a third's \"1.5 HP\" class model may sit slightly higher again.",
          "The number to trust is on the nameplate and in the brochure — cooling capacity in BTU/h. Compare that, not the badge.",
        ],
      },
      {
        heading: "The rule for a normal Malaysian room",
        paragraphs: [
          "Roughly 60 BTU per square foot at a standard ceiling height of about 2.7 m. That is the starting point, not the answer — every adjustment below changes it.",
          "The common sizes fall out of it: 9,000 BTU/h for a small bedroom, 12,000 for a standard bedroom, 18,000 for a master bedroom or a small living room, 24,000 for a larger living area.",
        ],
      },
      {
        heading: "Room by room, with the corrections applied",
        paragraphs: [
          "Bedroom, 100–120 sq ft, mid-floor, no direct afternoon sun: 9,000 BTU/h — a 1.0 HP class unit. This is the most common bedroom in Malaysian apartments and the one most often oversized.",
          "Master bedroom, 150–180 sq ft, one west-facing wall: 12,000 BTU/h, and if it is on the top floor under a hot roof, consider 13,000–15,000 instead.",
          "Living room, 250–300 sq ft, open to a corridor or a dining area: 18,000–24,000 BTU/h. If it connects openly to other spaces, no rule of thumb survives — the air you cool leaves the room.",
          "Study or small room, under 100 sq ft, usually daytime use: 9,000 BTU/h. If it has a lot of equipment or a server, add capacity for the heat the equipment makes.",
        ],
      },
      {
        heading: "The five corrections that matter",
        paragraphs: [
          "Afternoon sun on a west-facing wall: add about 10%. Top floor under a hot roof: add 10–20%. More than two people regularly in the room: add about 10% per extra person. Large single-glazed windows: add for the glass area, not the floor area.",
          "And ceiling height: a 3.5 m ceiling in an old shophouse or a loft holds far more air than 2.7 m, and the rule of thumb assumes 2.7.",
        ],
      },
      {
        heading: "Why oversizing is not a safety margin",
        paragraphs: [
          "A unit that is too large cools the air before it has time to remove moisture. The room reaches the setpoint quickly, the compressor stops, humidity climbs, and you end up with a room that is cold and clammy at the same time — the \"air-cond cold but sticky\" complaint.",
          "It also short-cycles: more starts per hour, more wear on the compressor, and, on an inverter, less time in the efficient part-load range that you paid for.",
        ],
      },
      {
        heading: "If you are between two sizes",
        paragraphs: [
          "Take the larger one only if the corrections above genuinely apply — a hot wall, a top floor, a crowd. Otherwise take the smaller, run it slightly longer at a moderate setpoint, and let it dehumidify properly.",
          "And if the room is open to other spaces, or has a glass wall, get a heat-load calculation rather than a rule of thumb. That is the only honest answer for a space that is not really a box.",
        ],
      },
      {
        heading: "Typical Malaysian rooms, already worked out",
        paragraphs: [
          "Most people are not sizing a hypothetical room, they are sizing the bedroom in a specific kind of property. These are the rooms we are actually asked about, with the corrections already applied — a west-facing condo bedroom is not the same purchase as an interior terrace room of the same area.",
        ],
        table: {
          head: ["The room", "Typical area", "HP to buy"],
          rows: [
            ["Condo bedroom, interior wall", "110–140 sq ft", "1.0 HP"],
            ["Condo bedroom, west-facing glass", "110–140 sq ft", "1.0–1.5 HP"],
            ["Terrace master bedroom, top floor", "160–200 sq ft", "1.5 HP"],
            ["Terrace living room, open to stairs", "300–400 sq ft", "2.0 HP"],
            ["Condo living and dining, glass wall", "400–500 sq ft", "2.0–2.5 HP"],
            ["Shop-lot first floor, open frontage", "600–800 sq ft", "3.0 HP or two units"],
          ],
        },
      },
      {
        heading: "If you already bought the wrong size",
        paragraphs: [
          "It happens, and it is rarely worth replacing a working unit. Four things recover most of the comfort without buying anything — try them in this order before you spend on a new machine.",
        ],
        bullets: [
          "Close the door to the corridor and to the bathroom; an open door is the cheapest half-horsepower you will ever add.",
          "Shade the west-facing glass before 4pm — a blind or a film does more than a bigger unit on an afternoon peak.",
          "Raise the fan speed and lower the setpoint by one degree for the first twenty minutes, then set it back to 24 °C.",
          "Have the coil washed; a fouled coil in a correctly sized unit behaves exactly like an undersized one.",
        ],
      },
      {
        heading: "Two corrections people always forget",
        paragraphs: [
          "The floor-area rule is a starting point, and two things routinely move it by half a horsepower. Both cost nothing to check and both are visible from the doorway.",
        ],
        bullets: [
          "Ceiling height: a 3.5 m condo living room holds about a third more air than the same area at 2.7 m.",
          "Heat from next door: an open kitchen, a corridor, or a room above a shop needs more capacity than its own four walls suggest.",
          "Sun on the outdoor unit: a condenser in direct afternoon sun loses capacity you paid for, so shade or relocate it whichever size you buy.",
        ],
      },
    ],
    ms: [
      {
        heading: "Pertama, berhenti percaya HP pada kotak",
        paragraphs: [
          "HP ialah angka pemasaran. Yang menyejukkan bilik ialah BTU sejam, dan penukarannya tidak diseragamkan merentas jenama: 1.5 HP satu jenama mungkin dilabel 12,000 BTU/j, jenama lain 11,700, dan model kelas \"1.5 HP\" jenama ketiga mungkin sedikit lebih tinggi.",
          "Angka yang boleh dipercayai ada pada plat nama dan dalam brosur — kapasiti penyejukan dalam BTU/j. Bandingkan itu, bukan lencananya.",
        ],
      },
      {
        heading: "Peraturan untuk bilik Malaysia biasa",
        paragraphs: [
          "Kira-kira 60 BTU setiap kaki persegi pada ketinggian siling standard sekitar 2.7 m. Itu titik permulaan, bukan jawapan — setiap pelarasan di bawah mengubahnya.",
          "Saiz biasa terbit daripadanya: 9,000 BTU/j untuk bilik tidur kecil, 12,000 untuk bilik tidur standard, 18,000 untuk bilik tidur utama atau ruang tamu kecil, 24,000 untuk ruang tamu lebih besar.",
        ],
      },
      {
        heading: "Bilik demi bilik, dengan pelarasan",
        paragraphs: [
          "Bilik tidur, 100–120 kaki persegi, tingkat pertengahan, tiada matahari petang terus: 9,000 BTU/j — unit kelas 1.0 HP. Ini bilik tidur paling biasa di apartmen Malaysia dan yang paling kerap terlebih saiz.",
          "Bilik tidur utama, 150–180 kaki persegi, satu dinding menghadap barat: 12,000 BTU/j, dan jika di tingkat atas bawah bumbung panas, pertimbangkan 13,000–15,000.",
          "Ruang tamu, 250–300 kaki persegi, terbuka ke koridor atau ruang makan: 18,000–24,000 BTU/j. Jika ia bersambung terbuka ke ruang lain, tiada petua yang bertahan — udara yang anda sejukkan meninggalkan bilik.",
          "Bilik belajar atau bilik kecil, bawah 100 kaki persegi, biasanya siang hari: 9,000 BTU/j. Jika banyak peralatan atau pelayan, tambah kapasiti untuk haba yang peralatan itu hasilkan.",
        ],
      },
      {
        heading: "Lima pelarasan yang penting",
        paragraphs: [
          "Matahari petang pada dinding menghadap barat: tambah kira-kira 10%. Tingkat atas bawah bumbung panas: tambah 10–20%. Lebih dua orang kerap dalam bilik: tambah kira-kira 10% setiap orang tambahan. Tingkap kaca tunggal besar: tambah untuk luas kaca, bukan luas lantai.",
          "Dan ketinggian siling: siling 3.5 m di rumah kedai lama atau loteng menyimpan jauh lebih banyak udara daripada 2.7 m, sedangkan petua itu menganggap 2.7 m.",
        ],
      },
      {
        heading: "Kenapa terlebih saiz bukan jaminan keselamatan",
        paragraphs: [
          "Unit yang terlalu besar menyejukkan udara sebelum ia sempat membuang kelembapan. Bilik mencapai setpoint dengan cepat, kompressor berhenti, kelembapan naik, dan anda berakhir dengan bilik yang sejuk dan lembap pada masa yang sama — aduan \"aircond sejuk tetapi melekit\".",
          "Ia juga berkitar pendek: lebih banyak permulaan sejam, lebih banyak kehausan pada kompressor, dan pada inverter, kurang masa dalam julat beban separa cekap yang anda bayar.",
        ],
      },
      {
        heading: "Jika anda antara dua saiz",
        paragraphs: [
          "Ambil yang lebih besar hanya jika pelarasan di atas benar-benar terpakai — dinding panas, tingkat atas, orang ramai. Jika tidak, ambil yang lebih kecil, jalankan sedikit lebih lama pada setpoint sederhana, dan biarkan ia menyahlembapkan dengan betul.",
          "Dan jika bilik terbuka ke ruang lain, atau mempunyai dinding kaca, dapatkan pengiraan beban haba daripada petua. Itu satu-satunya jawapan jujur untuk ruang yang bukan benar-benar kotak.",
        ],
      },
      {
        heading: "Bilik biasa di Malaysia, sudah dikira",
        paragraphs: [
          "Kebanyakan orang bukan mengira bilik hipotesis, mereka mengira bilik tidur dalam jenis rumah tertentu. Ini bilik yang benar-benar ditanya kepada kami, dengan pembetulan sudah digunakan — bilik kondominium menghadap barat bukan pembelian yang sama dengan bilik teres dalaman yang sama luas.",
        ],
        table: {
          head: ["Biliknya", "Luas biasa", "HP untuk dibeli"],
          rows: [
            ["Bilik kondominium, dinding dalaman", "110–140 kaki persegi", "1.0 HP"],
            ["Bilik kondominium, kaca menghadap barat", "110–140 kaki persegi", "1.0–1.5 HP"],
            ["Bilik utama teres, tingkat atas", "160–200 kaki persegi", "1.5 HP"],
            ["Ruang tamu teres, terbuka ke tangga", "300–400 kaki persegi", "2.0 HP"],
            ["Ruang tamu dan makan kondominium, dinding kaca", "400–500 kaki persegi", "2.0–2.5 HP"],
            ["Tingkat satu kedai, bahagian hadapan terbuka", "600–800 kaki persegi", "3.0 HP atau dua unit"],
          ],
        },
      },
      {
        heading: "Jika anda sudah beli saiz yang salah",
        paragraphs: [
          "Ia berlaku, dan jarang berbaloi mengganti unit yang masih berfungsi. Empat perkara memulihkan sebahagian besar keselesaan tanpa membeli apa-apa — cuba mengikut urutan ini sebelum berbelanja pada mesin baharu.",
        ],
        bullets: [
          "Tutup pintu ke koridor dan ke bilik air; pintu terbuka ialah tambahan setengah kuasa kuda paling murah yang akan anda dapat.",
          "Lindungi kaca menghadap barat sebelum jam 4 petang — langsir atau filem melakukan lebih daripada unit lebih besar pada waktu puncak petang.",
          "Naikkan kelajuan kipas dan turunkan suhu satu darjah untuk dua puluh minit pertama, kemudian set semula ke 24 °C.",
          "Cuci gegelung; gegelung kotor dalam unit bersaiz betul berkelakuan tepat seperti unit yang terlalu kecil.",
        ],
      },
      {
        heading: "Dua pembetulan yang selalu dilupakan",
        paragraphs: [
          "Peraturan luas lantai ialah titik permulaan, dan dua perkara biasa mengubahnya sebanyak setengah kuasa kuda. Kedua-duanya percuma untuk diperiksa dan kedua-duanya kelihatan dari pintu.",
        ],
        bullets: [
          "Tinggi siling: ruang tamu kondominium 3.5 m memuatkan kira-kira satu pertiga lebih banyak udara daripada luas yang sama pada 2.7 m.",
          "Haba dari sebelah: dapur terbuka, koridor, atau bilik di atas kedai memerlukan kapasiti lebih daripada yang dicadangkan oleh empat dindingnya sendiri.",
          "Matahari pada unit luaran: kondenser di bawah matahari petang langsung kehilangan kapasiti yang anda bayar, jadi lindungi atau pindahkannya apa pun saiz yang anda beli.",
        ],
      },
    ],
    zh: [
      {
        heading: "先别再相信盒子上的「匹」",
        paragraphs: [
          "「匹」是营销数字。真正让房间变凉的是每小时 BTU，而这个换算在各牌子之间并不统一：某个牌子的 1.5 匹标 12,000 BTU/h，另一个标 11,700，第三个的「1.5 匹级」可能又高一点。",
          "要信的是铭牌和宣传册上的数字 —— 制冷量 BTU/h。比这个，别比那个标。",
        ],
      },
      {
        heading: "马来西亚普通房间的简则",
        paragraphs: [
          "层高约 2.7 米时，每平方英尺大约 60 BTU。这是起点，不是答案 —— 下面每一条修正都会改变它。",
          "常见尺寸由此得出：小卧房 9,000 BTU/h、标准卧房 12,000、主卧或小客厅 18,000、较大的客厅 24,000。",
        ],
      },
      {
        heading: "一间一间看，把修正加进去",
        paragraphs: [
          "卧房 100–120 平方英尺、中层、下午不直晒：9,000 BTU/h，也就是 1.0 匹级。这是马来西亚公寓最常见的卧室，也是最常被买大的那一间。",
          "主卧 150–180 平方英尺、有一面朝西：12,000 BTU/h；若在顶层、屋顶很烫，考虑 13,000–15,000。",
          "客厅 250–300 平方英尺、连着走廊或饭厅：18,000–24,000 BTU/h。若它跟其它空间是敞开的，任何简则都不成立 —— 您吹凉的空气会流走。",
          "书房或小房间，100 平方英尺以下、多为白天使用：9,000 BTU/h。设备多或有机柜的，要按设备发热再加。",
        ],
      },
      {
        heading: "真正重要的五条修正",
        paragraphs: [
          "朝西的墙下午晒：加约 10%。顶层、屋顶烫：加 10–20%。房里长期超过两个人：每多一人约加 10%。大面积单层玻璃：按玻璃面积加，不按地板面积加。",
          "还有层高：老店屋或阁楼 3.5 米的层高，装下的空气远比 2.7 米多，而简则假设的是 2.7 米。",
        ],
      },
      {
        heading: "为什么买大不是「留余量」",
        paragraphs: [
          "机器太大，会在来得及除湿之前就把空气吹冷。房间很快到温、压缩机停、湿度爬升，结果是一间又冷又黏的房间 —— 也就是那句「冷气冷，但黏黏的」。",
          "它还会短循环：每小时启动次数更多、压缩机磨损更多；变频机则更少时间待在那个您付了钱的、高效的部分负载区间。",
        ],
      },
      {
        heading: "如果刚好卡在两个尺寸之间",
        paragraphs: [
          "只有上面那几条真的成立（西晒、顶层、人多）时，才取大的。否则取小的，用适中的温度多跑一会儿，让它把湿气好好抽掉。",
          "如果房间跟其它空间相通，或有整面玻璃墙 —— 请做热负荷计算，别用简则。对一个「不是盒子」的空间，那是唯一诚实的答案。",
        ],
      },
      {
        heading: "马来西亚的常见房间，已经帮您算好",
        paragraphs: [
          "大多数人不是在算一个假想的房间，而是在算某种房子里的那间卧室。下面是我们真正被问到的房型，修正项已经算进去 —— 同样是面积，朝西的公寓卧室和内陆的排屋房间不是同一个选择。",
        ],
        table: {
          head: ["房间", "常见面积", "该买的匹数"],
          rows: [
            ["公寓卧室，内墙", "110–140 平方英尺", "1.0 匹"],
            ["公寓卧室，朝西玻璃", "110–140 平方英尺", "1.0–1.5 匹"],
            ["排屋主卧，顶楼", "160–200 平方英尺", "1.5 匹"],
            ["排屋客厅，连着楼梯", "300–400 平方英尺", "2.0 匹"],
            ["公寓客厅连饭厅，整面玻璃", "400–500 平方英尺", "2.0–2.5 匹"],
            ["店屋一楼，正面敞开", "600–800 平方英尺", "3.0 匹或两台"],
          ],
        },
      },
      {
        heading: "已经买错匹数怎么办",
        paragraphs: [
          "这很常见，而为了这一点就把还能用的机器换掉，几乎都不值得。四件事能找回大部分舒适度，而且不用买任何东西 —— 花钱换新机之前，按这个顺序先试。",
        ],
        bullets: [
          "把通往走廊和浴室的门关上；一扇开着的门，是您能拿到最便宜的那半匹。",
          "下午四点前把朝西的玻璃遮起来 —— 一片帘或一层膜，在下午高峰比一台更大的机器更有用。",
          "前二十分钟把风量调高、温度调低一度，之后调回 24 °C。",
          "先把盘管洗了；匹数够但盘管脏的机器，表现和匹数不足一模一样。",
        ],
      },
      {
        heading: "两个总被忘掉的修正",
        paragraphs: [
          "面积法则只是起点，而有两件事经常把它挪动半匹。两样都不用花钱查，站在门口就看得见。",
        ],
        bullets: [
          "层高：3.5 米的公寓客厅，比同面积 2.7 米层高多装了约三分之一的空气。",
          "隔壁来的热：开放式厨房、走廊，或在店铺楼上的房间，需要的制冷量比它自己那四面墙所说的大。",
          "室外机晒太阳：下午直晒下的冷凝器会白白丢掉您付了钱的制冷量 —— 不管买多大，都要遮起来或换位置。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "weakAirflow"],
  },
  faqs: {
    en: [
      {
        question: "Is 1.0 HP really enough for a condo master bedroom?",
        answer: "For a 140 sq ft master with an interior wall and ordinary glazing, yes. Once the wall faces west or the room sits under the roof, the same bedroom needs 1.5 HP to hold 24 °C at 4pm — and that is the difference people are feeling when they say a 1.0 HP unit ‘used to be cold’.",
      },
      {
        question: "My unit is too small. Can I run it constantly instead of replacing it?",
        answer: "Running it constantly does not create capacity that is not there; it just runs flat out, ices up more readily and wears the compressor faster. Shade, closed doors and a clean coil will recover some comfort. Two units, or one correctly sized unit, is the only real fix.",
      },
      {
        question: "Do these figures work for a shop-lot?",
        answer: "Only as a starting point. A shop-lot has an open frontage, a door that opens every minute and often cooking heat, so the floor-area rule breaks badly. Over 600 sq ft with an open front, plan for two units or get a heat-load calculation rather than trusting a table.",
      },
      {
        question: "Is a bigger unit always the safer choice?",
        answer:
          "No. Oversizing cools too fast, then cycles: the room gets cold, the compressor stops, the humidity stays high and the unit wears out faster. Match the room, then round up only when there is real cause.",
      },
      {
        question: "Does the room's use matter as much as its size?",
        answer:
          "More, sometimes. A 120 sq ft room with two people and a computer needs less than the same room with six people and a west-facing window. Count the people and the glass, not only the floor area.",
      },
    ],
    ms: [
      {
        question: "Adakah 1.0 HP benar-benar cukup untuk bilik utama kondominium?",
        answer: "Untuk bilik utama 140 kaki persegi dengan dinding dalaman dan kaca biasa, ya. Sebaik dindingnya menghadap barat atau bilik itu di bawah bumbung, bilik yang sama perlukan 1.5 HP untuk kekal 24 °C pada jam 4 petang — dan itulah perbezaan yang orang rasa apabila mereka berkata unit 1.0 HP ‘dulu sejuk’.",
      },
      {
        question: "Unit saya terlalu kecil. Bolehkah saya jalankan berterusan daripada menggantikannya?",
        answer: "Menjalankannya berterusan tidak mencipta kapasiti yang tiada; ia hanya berjalan pada tahap penuh, lebih mudah berais dan menghauskan kompressor lebih cepat. Lindungan, pintu tertutup dan gegelung bersih akan memulihkan sedikit keselesaan. Dua unit, atau satu unit bersaiz betul, ialah penyelesaian sebenar.",
      },
      {
        question: "Adakah angka ini sesuai untuk kedai?",
        answer: "Hanya sebagai titik permulaan. Kedai mempunyai bahagian hadapan terbuka, pintu yang dibuka setiap minit dan kerap haba memasak, jadi peraturan luas lantai gagal teruk. Melebihi 600 kaki persegi dengan hadapan terbuka, rancang dua unit atau dapatkan pengiraan beban haba daripada mempercayai jadual.",
      },
      {
        question: "Adakah unit lebih besar sentiasa pilihan lebih selamat?",
        answer:
          "Tidak. Terlalu besar menyejukkan terlalu cepat lalu berkitar: bilik sejuk, kompresor berhenti, kelembapan kekal tinggi dan unit lebih cepat haus. Padankan bilik, kemudian bundarkan ke atas hanya jika ada sebab sebenar.",
      },
      {
        question: "Adakah penggunaan bilik sama penting dengan saiznya?",
        answer:
          "Kadang-kadang lebih. Bilik 120 kaki persegi dengan dua orang dan satu komputer perlu kurang daripada bilik sama dengan enam orang dan tingkap menghadap barat. Kira orang dan kaca, bukan hanya luas lantai.",
      },
    ],
    zh: [
      {
        question: "公寓主卧 1.0 匹真的够吗？",
        answer: "140 平方英尺、内墙、普通玻璃的主卧，够。一旦那面墙朝西，或房间在屋顶下面，同一个房间要在下午四点维持 24 °C 就得 1.5 匹 —— 这就是大家说「以前 1.0 匹很冷」时真正感受到的差别。",
      },
      {
        question: "匹数不够，可以一直开着代替换机吗？",
        answer: "一直开不会变出本来没有的制冷量，只会全速运转、更容易结冰、压缩机磨得更快。遮阳、关门、洗盘管能找回一点舒适。两台机器，或一台匹数正确的机器，才是真正的解法。",
      },
      {
        question: "这些数字适用于店屋吗？",
        answer: "只能当起点。店屋正面敞开、门一分钟开一次，还常有厨房热源，面积法则在这里失效得很厉害。600 平方英尺以上又敞开正面，请按两台规划，或做一次热负荷计算，而不是相信一张表。",
      },
      {
        question: "买大一点总是更保险吗？",
        answer:
          "不是。匹数过大降温太快，然后反复起停：房间冷了、压缩机停了、湿度还高，机器反而更快磨损。先对上房间，真有理由才往上取。",
      },
      {
        question: "房间的使用方式真的和面积一样重要吗？",
        answer:
          "有时更重要。120 平方尺、两个人一台电脑，比同样面积六个人加西晒窗要小。要算人数和玻璃，不只看楼面面积。",
      },
    ],
  },
  };

export default post;
