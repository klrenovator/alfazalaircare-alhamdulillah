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
  readingMinutes: 7,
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
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "weakAirflow"],
  },
};

export default post;
