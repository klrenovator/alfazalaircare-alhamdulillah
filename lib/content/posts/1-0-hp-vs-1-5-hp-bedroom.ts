import type { BlogPost } from "@/lib/content/types";

/**
 * 1.0 HP versus 1.5 HP for a bedroom. The price gap on the list is small; the
 * consequence of getting it wrong is not, because the unit that is too small
 * never stops running.
 */
const post: BlogPost = {
  slug: "1-0-hp-vs-1-5-hp-bedroom",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "1.0 HP or 1.5 HP for a bedroom? The difference is RM 20 a service and a compressor's life",
    ms: "1.0 HP atau 1.5 HP untuk bilik tidur? Bezanya RM 20 setiap servis dan usia kompresor",
    zh: "卧室装 1.0 HP 还是 1.5 HP？差的是每次保养 RM 20，和压缩机的寿命",
  },
  excerpt: {
    en: "On our price list the two bands are RM 20 apart to service and RM 60 apart to install. On the wall, one of them never switches off. Here is how to size a bedroom properly.",
    ms: "Dalam senarai harga kami, dua julat itu berbeza RM 20 untuk servis dan RM 60 untuk pemasangan. Di dinding, salah satunya tidak pernah berhenti. Inilah cara menentukan saiz bilik tidur dengan betul.",
    zh: "在我们的价目表上，两个档位保养只差 RM 20、安装差 RM 60；但挂到墙上以后，其中一个一直停不下来。卧室到底该配多大，这一篇讲清楚。",
  },
  differentiator: {
    en: "The HP and room size guide gives you the BTU table. This is the decision behind the two most common bedroom bands: what changes for the customer between 1.0 HP and 1.5 HP on the invoice, on the bill and on the compressor, once the room is a real KL bedroom rather than a floor plan.",
    ms: "Panduan HP dan saiz bilik memberi anda jadual BTU. Ini keputusan di sebalik dua julat bilik tidur paling biasa: apa yang berubah bagi pelanggan antara 1.0 HP dan 1.5 HP pada invois, pada bil dan pada kompresor, apabila bilik itu bilik tidur KL sebenar dan bukan pelan lantai.",
    zh: "匹数与房间面积那篇给的是 BTU 对照表。这一篇讲的是最常见的两个卧室档位背后的选择：当房间是一间真正的吉隆坡卧室、而不是一张平面图时，1.0 HP 和 1.5 HP 在单上、在电费上、在压缩机上到底差什么。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/1-0-hp-vs-1-5-hp-bedroom.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Two wall-mounted indoor units of different sizes side by side above a bed in a small Kuala Lumpur bedroom",
      ms: "Dua unit dinding berlainan saiz bersebelahan di atas katil dalam bilik tidur kecil di Kuala Lumpur",
      zh: "吉隆坡一间小卧室的床上方，并排挂着两台大小不同的壁挂室内机",
    },
  },
  body: {
    en: [
      {
        heading: "What the two numbers actually mean",
        paragraphs: [
          "The horsepower printed on a box is a marketing class, not a measurement. What matters is the cooling capacity in BTU per hour: a unit sold as 1.0 HP is usually around 9,000 BTU/h, and one sold as 1.5 HP is usually around 12,000 BTU/h. Brands differ by a few hundred BTU inside the same class, which is why the plate on the unit is worth reading before you compare two models.",
          "A bedroom needs capacity for three things: the volume of air, the heat coming through the walls and windows, and the heat the room's occupants and appliances add. In a KL apartment the second one dominates, and it is decided by orientation and floor level rather than by the size of the room alone.",
          "Our own guidance is deliberately plain about it: 120 sq ft, mid-floor, no direct afternoon sun is a 9,000 BTU/h job — a 1.0 HP class unit. 180 sq ft with one west-facing wall is 12,000 BTU/h, and if it is on the top floor under a hot roof, look at 13,000–15,000 instead.",
        ],
      },
      {
        heading: "The invoice difference is small",
        paragraphs: [
          "On our published list, the two bands sit next to each other. Normal servicing is RM 120 for a 1.0–1.5 HP wall unit and RM 140 for 2.0–2.5 HP, so a bedroom in either of the two smallest classes is serviced at the same price. A chemical wash is RM 160 and RM 210. Installation is RM 360 and RM 420. Copper pipe, if a long run is needed, is RM 23 and RM 27 per foot.",
          "That is the whole financial difference between owning a 1.0 HP and a 1.5 HP bedroom unit on our list: RM 60 more to install, RM 50 more to wash, and nothing extra to service. It is not a decision worth agonising over on price. It is a decision worth getting right on capacity, because the cost of choosing too small does not appear as a line item — it appears as a unit that runs all night.",
        ],
      },
      {
        heading: "What happens when the unit is too small",
        paragraphs: [
          "An undersized unit does not fail. It never finishes. The room takes an hour to reach the set temperature instead of fifteen minutes, so the compressor runs continuously, the bill rises, and the machine spends its life at full load instead of cycling. Over five years that is a compressor that has done the work of fifteen.",
          "There is a second effect that people notice but rarely connect to sizing: a unit that never reaches setpoint also never runs the long, low cycle that removes humidity properly. The room feels clammy at 24°C even though the thermostat says 24°C. That is not a gas problem and it is not a dirty coil — it is a machine being asked to do more than it can.",
          "Oversizing has its own cost, and it is smaller: a 1.5 HP unit in a 100 sq ft room reaches temperature quickly, switches off, and repeats, which dehumidifies less and wears the compressor's start circuit more. In practice the mistake we see most in bedrooms is undersizing, not oversizing, because the smaller unit is cheaper at the counter.",
        ],
        bullets: [
          "Too small: runs continuously, never quite reaches setpoint, higher bill, shorter compressor life.",
          "Too large: short cycles, less dehumidification, more start-stop wear.",
          "The bedroom mistake in KL is almost always the first one.",
        ],
      },
      {
        heading: "How to decide the band in five minutes",
        paragraphs: [
          "Measure the room in square feet, then adjust for the three things that matter in this climate: afternoon sun on a wall or window, top floor under a roof, and whether the room opens into another space that is also cooled. Each of those pushes you up a class.",
          "A 120 sq ft interior bedroom with a shaded window is a 1.0 HP room. A 120 sq ft room with a west-facing wall at 4pm is not — that is a 1.5 HP job, because the wall is delivering heat for three hours exactly when the room is being used. A 180 sq ft room is 1.5 HP whatever the orientation, and on the top floor it is at the top of that class or beyond.",
          "If the answer lands between two classes, go up. The extra RM 60 on installation and RM 50 on a wash is a small price against a machine that runs eight hours without stopping, and it is the one choice on this list you cannot correct later without buying another unit.",
        ],
        table: {
          head: ["What it looks like", "1.0 HP class", "1.5 HP class"],
          rows: [
            ["Typical capacity", "Around 9,000 BTU/h", "Around 12,000 BTU/h"],
            ["Room it suits", "Up to about 120 sq ft, shaded, mid-floor", "About 120–180 sq ft, or any west-facing bedroom"],
            ["Normal service on our list", "RM 120 (1.0–1.5 HP band)", "RM 120 (1.0–1.5 HP band)"],
            ["Installation on our list", "RM 360", "RM 420"],
            ["Chemical wash", "RM 160", "RM 210"],
            ["Copper pipe, per foot", "RM 23", "RM 27"],
            ["If you choose it wrongly", "Runs all night, clammy room, short compressor life", "Short cycles, slightly less dehumidifying"],
          ],
        },
      },
      {
        heading: "What to ask before you sign",
        paragraphs: [
          "The sizing conversation is short if you make the installer put it in writing: the room's measurements, the orientation, the floor, and the capacity they are proposing. A quotation that names only the horsepower has not been sized, it has been guessed.",
          "Then ask one more question: what happens if it is not enough? A supplier who will swap a class within the first weeks is telling you they sized it properly. One who will not, is telling you to do the arithmetic yourself — which is what the table above is for.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa maksud dua angka itu",
        paragraphs: [
          "Kuasa kuda yang tercetak pada kotak ialah kelas pemasaran, bukan ukuran. Yang penting ialah kapasiti penyejukan dalam BTU sejam: unit yang dijual sebagai 1.0 HP biasanya sekitar 9,000 BTU/j, dan yang dijual sebagai 1.5 HP biasanya sekitar 12,000 BTU/j. Jenama berbeza beberapa ratus BTU dalam kelas yang sama, sebab itu plat pada unit patut dibaca sebelum membandingkan dua model.",
          "Bilik tidur memerlukan kapasiti untuk tiga perkara: isipadu udara, haba yang masuk melalui dinding dan tingkap, dan haba daripada penghuni serta peralatan. Di flat KL, yang kedua mendominasi, dan ia ditentukan oleh orientasi dan aras lantai, bukan saiz bilik semata-mata.",
          "Panduan kami sendiri jelas tentangnya: 120 kaki persegi, pertengahan tingkat, tiada matahari petang langsung ialah kerja 9,000 BTU/j — unit kelas 1.0 HP. 180 kaki persegi dengan satu dinding menghadap barat ialah 12,000 BTU/j, dan jika di tingkat atas di bawah bumbung panas, lihat 13,000–15,000.",
        ],
      },
      {
        heading: "Beza pada invois kecil",
        paragraphs: [
          "Dalam senarai kami yang diterbitkan, dua julat itu bersebelahan. Servis biasa RM 120 untuk unit dinding 1.0–1.5 HP dan RM 140 untuk 2.0–2.5 HP, jadi bilik tidur dalam mana-mana dua kelas terkecil diservis pada harga yang sama. Cuci kimia RM 160 dan RM 210. Pemasangan RM 360 dan RM 420. Paip tembaga, jika laluan panjang diperlukan, RM 23 dan RM 27 setiap kaki.",
          "Itulah keseluruhan perbezaan kewangan antara memiliki unit bilik tidur 1.0 HP dan 1.5 HP dalam senarai kami: RM 60 lebih untuk memasang, RM 50 lebih untuk mencuci, dan tiada tambahan untuk servis. Ia bukan keputusan yang perlu dirunsingkan dari segi harga. Ia keputusan yang perlu betul dari segi kapasiti, kerana kos memilih terlalu kecil tidak muncul sebagai baris invois — ia muncul sebagai unit yang berjalan sepanjang malam.",
        ],
      },
      {
        heading: "Apa berlaku apabila unit terlalu kecil",
        paragraphs: [
          "Unit yang terlalu kecil tidak gagal. Ia tidak pernah selesai. Bilik mengambil satu jam untuk mencapai suhu yang ditetapkan dan bukan lima belas minit, jadi kompresor berjalan berterusan, bil naik, dan mesin menghabiskan hayatnya pada beban penuh dan bukan berbasikal. Dalam lima tahun, itu kompresor yang telah melakukan kerja lima belas tahun.",
          "Ada kesan kedua yang orang perasan tetapi jarang kaitkan dengan saiz: unit yang tidak pernah mencapai titik tetap juga tidak pernah menjalani kitaran panjang dan perlahan yang membuang kelembapan dengan betul. Bilik terasa lembap pada 24°C walaupun termostat menyebut 24°C. Itu bukan masalah gas dan bukan gegelung kotor — itu mesin yang diminta melakukan lebih daripada kemampuannya.",
          "Terlalu besar ada kosnya sendiri, dan ia lebih kecil: unit 1.5 HP dalam bilik 100 kaki persegi mencapai suhu dengan cepat, berhenti, dan berulang, yang mengurangkan penyahlembapan dan lebih memakai litar mula kompresor. Dalam praktiknya kesilapan yang paling kerap kami lihat di bilik tidur ialah terlalu kecil, bukan terlalu besar, kerana unit lebih kecil lebih murah di kaunter.",
        ],
        bullets: [
          "Terlalu kecil: berjalan berterusan, tidak pernah betul-betul mencapai titik tetap, bil lebih tinggi, hayat kompresor lebih pendek.",
          "Terlalu besar: kitaran pendek, kurang penyahlembapan, lebih banyak haus mula-henti.",
          "Kesilapan bilik tidur di KL hampir selalu yang pertama.",
        ],
      },
      {
        heading: "Cara menentukan julat dalam lima minit",
        paragraphs: [
          "Ukur bilik dalam kaki persegi, kemudian laraskan untuk tiga perkara yang penting dalam iklim ini: matahari petang pada dinding atau tingkap, tingkat atas di bawah bumbung, dan sama ada bilik terbuka ke ruang lain yang juga disejukkan. Setiap satu menaikkan anda satu kelas.",
          "Bilik tidur dalam 120 kaki persegi dengan tingkap berlorek ialah bilik 1.0 HP. Bilik 120 kaki persegi dengan dinding menghadap barat pada jam 4 petang bukan — itu kerja 1.5 HP, kerana dinding itu menyampaikan haba selama tiga jam tepat ketika bilik digunakan. Bilik 180 kaki persegi ialah 1.5 HP apa pun orientasinya, dan di tingkat atas ia di hujung atas kelas itu atau melebihinya.",
          "Jika jawapannya jatuh antara dua kelas, naik. RM 60 tambahan untuk pemasangan dan RM 50 untuk cucian ialah harga kecil berbanding mesin yang berjalan lapan jam tanpa berhenti, dan ia satu-satunya pilihan dalam senarai ini yang tidak boleh dibetulkan kemudian tanpa membeli unit lain.",
        ],
        table: {
          head: ["Rupanya begini", "Kelas 1.0 HP", "Kelas 1.5 HP"],
          rows: [
            ["Kapasiti biasa", "Sekitar 9,000 BTU/j", "Sekitar 12,000 BTU/j"],
            ["Bilik yang sesuai", "Sehingga kira-kira 120 kaki persegi, berlorek, pertengahan tingkat", "Kira-kira 120–180 kaki persegi, atau mana-mana bilik menghadap barat"],
            ["Servis biasa dalam senarai kami", "RM 120 (julat 1.0–1.5 HP)", "RM 120 (julat 1.0–1.5 HP)"],
            ["Pemasangan dalam senarai kami", "RM 360", "RM 420"],
            ["Cuci kimia", "RM 160", "RM 210"],
            ["Paip tembaga, setiap kaki", "RM 23", "RM 27"],
            ["Jika salah pilih", "Berjalan sepanjang malam, bilik lembap, hayat kompresor pendek", "Kitaran pendek, sedikit kurang penyahlembapan"],
          ],
        },
      },
      {
        heading: "Apa perlu ditanya sebelum tandatangan",
        paragraphs: [
          "Perbualan tentang saiz menjadi singkat jika anda meminta pemasang menulisnya: ukuran bilik, orientasi, aras lantai, dan kapasiti yang dicadangkan. Sebut harga yang hanya menyebut kuasa kuda belum disaizkan, ia diteka.",
          "Kemudian tanya satu lagi soalan: apa berlaku jika ia tidak cukup? Pembekal yang akan menukar kelas dalam minggu pertama memberitahu anda dia menyizkan dengan betul. Yang tidak akan, memberitahu anda supaya membuat kiraan sendiri — dan itulah gunanya jadual di atas.",
        ],
      },
    ],
    zh: [
      {
        heading: "那两个数字到底是什么意思",
        paragraphs: [
          "盒子上印的匹数是营销档位，不是测量值。真正要紧的是每小时多少 BTU 的制冷量：标 1.0 HP 的机器通常约 9,000 BTU/h，标 1.5 HP 的通常约 12,000 BTU/h。同一个档位里，不同牌子会差几百 BTU —— 所以比较两台机器之前，先读机身上的铭牌。",
          "卧室需要的冷量来自三件事：空气体积、从墙和窗进来的热，以及人和电器带来的热。在吉隆坡的公寓，第二项占大头，而它由朝向和楼层决定，不是单看房间面积。",
          "我们自己的说法很直：120 平方英尺、中层、下午不直晒，就是 9,000 BTU/h 的活 —— 1.0 HP 档。180 平方英尺、有一面西晒墙，是 12,000 BTU/h；如果在顶层、头顶是热屋顶，就往 13,000–15,000 看。",
        ],
      },
      {
        heading: "单上的差价很小",
        paragraphs: [
          "在我们公布的价目表上，两个档位挨着。普通保养：壁挂 1.0–1.5 HP 是 RM 120，2.0–2.5 HP 是 RM 140 —— 所以最小两个档位的卧室，保养同价。化学清洗 RM 160 和 RM 210。安装 RM 360 和 RM 420。需要长管路时，铜管每尺 RM 23 和 RM 27。",
          "这就是我们表上「1.0 HP 卧室机」和「1.5 HP 卧室机」的全部金钱差别：安装贵 RM 60，清洗贵 RM 50，保养一分不多。所以这不是一张该纠结价钱的单；这是必须在能力上选对的一张单 —— 因为选小了的代价不会出现在某一行里，它会出现在一台整夜不停的机器上。",
        ],
      },
      {
        heading: "机器太小会发生什么",
        paragraphs: [
          "能力不足的机器不是坏掉，而是永远做不完。房间要一小时才到设定温度，而不是十五分钟，于是压缩机一直跑、电费上去，机器一辈子在满负荷工作，而不是走走停停。五年下来，这台压缩机干的是十五年的话。",
          "还有一个客人感觉得到、却很少联想到匹数的后果：到不了设定温度的机器，也不会进入那种又长又轻的循环，除湿自然做不好。恒温器显示 24°C，房间却闷黏。这不是气的问题，也不是盘管脏 —— 是一台被要求做超过它能力的事的机器。",
          "配大了也有代价，但更小：100 平方英尺的房间装 1.5 HP，很快就到温、停机、再来一遍，除湿反而少，压缩机启动电路也磨损更多。现实里我们在卧室见到最多的错是配小，不是配大 —— 因为小台在柜台更便宜。",
        ],
        bullets: [
          "配小：一直跑、到不了设定温度、电费高、压缩机寿命短。",
          "配大：短循环、除湿差一点、启停磨损更多。",
          "吉隆坡卧室的错，几乎总是第一种。",
        ],
      },
      {
        heading: "五分钟内定档位",
        paragraphs: [
          "先量房间多少平方英尺，再按这个气候里真正要紧的三件事调整：下午的西晒、顶层的热屋顶、房间是否连着另一个也在吹冷气的空间。每一条都把您往上推一档。",
          "120 平方英尺、窗有遮荫的内间卧室是 1.0 HP 的房间。同样是 120 平方英尺、但下午四点有一面西晒墙 —— 不是，那是 1.5 HP 的活，因为那面墙正好在房间被使用的三小时里持续放热。180 平方英尺不管朝向都是 1.5 HP，在顶层就在这个档的上限或以上。",
          "答案刚好落在两个档中间时，往上选。安装多 RM 60、清洗多 RM 50，换一台不会连跑八小时不停的机器，这钱很小；而且这是本单里唯一一个日后不改买新机就改不回来的选择。",
        ],
        table: {
          head: ["长什么样", "1.0 HP 档", "1.5 HP 档"],
          rows: [
            ["常见能力", "约 9,000 BTU/h", "约 12,000 BTU/h"],
            ["适合的房间", "约 120 平方英尺以内、有遮荫、中层", "约 120–180 平方英尺，或任何西晒卧室"],
            ["我们价目表的普通保养", "RM 120（1.0–1.5 HP 档）", "RM 120（1.0–1.5 HP 档）"],
            ["我们价目表的安装", "RM 360", "RM 420"],
            ["化学清洗", "RM 160", "RM 210"],
            ["铜管每尺", "RM 23", "RM 27"],
            ["选错了会怎样", "整夜跑、房间闷黏、压缩机寿命短", "短循环、除湿稍差"],
          ],
        },
      },
      {
        heading: "签字之前问什么",
        paragraphs: [
          "只要您要求对方写下来，配几匹的对话就很短：房间尺寸、朝向、楼层、建议的能力。一份只写匹数、不写这些的报价，不是量过，是猜的。",
          "再问一句：如果不够怎么办？愿意在头几周内换档的供应商，是在告诉您他量对了；不愿意的，是在告诉您自己算 —— 上面那张表就是给您自己算的。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is 1.0 HP enough for a 120 sq ft bedroom?",
        answer: "Yes, if it is an interior room with a shaded window and not on the top floor — 9,000 BTU/h covers that. The same 120 sq ft with a west-facing wall, or directly under a hot roof, is a 1.5 HP job, because the heat coming through the wall is the load, not the room's size.",
      },
      {
        question: "How much more does a 1.5 HP cost to run?",
        answer: "A 1.5 HP unit uses more electricity per hour than a 1.0 HP one, but it also reaches setpoint faster. In a room that genuinely needs 1.5 HP, the larger unit usually runs less overall than an undersized 1.0 HP that never switches off. In a room that only needs 1.0 HP, the 1.5 HP unit short-cycles.",
      },
      {
        question: "What is the price difference on your list?",
        answer: "Installation is RM 360 for the 1.0–1.5 HP band against RM 420 for 2.0–2.5 HP, chemical wash is RM 160 against RM 210, and normal servicing is RM 120 for both, since a 1.5 HP wall unit still falls in the 1.0–1.5 HP service band. Copper pipe is RM 23 and RM 27 per foot.",
      },
      {
        question: "My room is 140 sq ft. Which one?",
        answer: "It depends on the wall it faces. 140 sq ft with no afternoon sun is comfortably a 1.0 HP room; 140 sq ft with one west-facing wall is a 1.5 HP room, and on the top floor you would look at the top of that band. When the answer falls between classes, go up.",
      },
      {
        question: "Does a bigger unit cool faster?",
        answer: "It reaches the set temperature faster, which is not the same as cooling better. A unit that is too large for the room reaches temperature, stops, and restarts repeatedly — less dehumidifying and more start-stop wear. Sizing is about matching the room's load, not about buying the biggest machine that fits the bracket.",
      },
    ],
    ms: [
      {
        question: "Adakah 1.0 HP cukup untuk bilik tidur 120 kaki persegi?",
        answer: "Cukup, jika ia bilik dalaman dengan tingkap berlorek dan bukan di tingkat atas — 9,000 BTU/j meliputi itu. 120 kaki persegi yang sama dengan dinding menghadap barat, atau terus di bawah bumbung panas, ialah kerja 1.5 HP, kerana haba melalui dinding itulah bebannya, bukan saiz bilik.",
      },
      {
        question: "Berapa lebih kos untuk menjalankan 1.5 HP?",
        answer: "Unit 1.5 HP menggunakan lebih elektrik sejam daripada 1.0 HP, tetapi ia juga mencapai suhu lebih cepat. Dalam bilik yang memang perlukan 1.5 HP, unit lebih besar biasanya berjalan kurang keseluruhannya berbanding 1.0 HP yang terlalu kecil dan tidak pernah berhenti. Dalam bilik yang hanya perlukan 1.0 HP, unit 1.5 HP berbasikal pendek.",
      },
      {
        question: "Apakah beza harga dalam senarai anda?",
        answer: "Pemasangan RM 360 untuk julat 1.0–1.5 HP berbanding RM 420 untuk 2.0–2.5 HP, cuci kimia RM 160 berbanding RM 210, dan servis biasa RM 120 untuk kedua-duanya, kerana unit dinding 1.5 HP masih dalam julat servis 1.0–1.5 HP. Paip tembaga RM 23 dan RM 27 setiap kaki.",
      },
      {
        question: "Bilik saya 140 kaki persegi. Yang mana?",
        answer: "Bergantung pada dinding yang dihadapinya. 140 kaki persegi tanpa matahari petang selesa sebagai bilik 1.0 HP; 140 kaki persegi dengan satu dinding menghadap barat ialah bilik 1.5 HP, dan di tingkat atas anda akan lihat hujung atas julat itu. Apabila jawapannya jatuh antara kelas, naik.",
      },
      {
        question: "Adakah unit lebih besar menyejukkan lebih cepat?",
        answer: "Ia mencapai suhu lebih cepat, yang bukan sama dengan menyejukkan lebih baik. Unit yang terlalu besar untuk bilik mencapai suhu, berhenti, dan mula semula berulang kali — kurang penyahlembapan dan lebih haus mula-henti. Saiz ialah tentang memadankan beban bilik, bukan membeli mesin terbesar yang muat pada braket.",
      },
    ],
    zh: [
      {
        question: "120 平方英尺的卧室，1.0 HP 够吗？",
        answer: "够 —— 前提是内间、窗有遮荫、又不在顶层，9,000 BTU/h 罩得住。同样的 120 平方英尺，如果一面西晒、或正在热屋顶下面，就是 1.5 HP 的活：负荷来自墙传进来的热，不是房间的面积。",
      },
      {
        question: "1.5 HP 的运行费贵多少？",
        answer: "1.5 HP 每小时用电确实比 1.0 HP 多，但它到温也更快。在真正需要 1.5 HP 的房间里，大台整体跑的时间通常比一台永远停不下来的小台还少；在只需要 1.0 HP 的房间里，1.5 HP 会频繁启停。",
      },
      {
        question: "你们价目表上差多少钱？",
        answer: "安装 1.0–1.5 HP 档 RM 360、2.0–2.5 HP 档 RM 420；化学清洗 RM 160 对 RM 210；普通保养两者都是 RM 120，因为 1.5 HP 壁挂仍属 1.0–1.5 HP 的保养档。铜管每尺 RM 23 和 RM 27。",
      },
      {
        question: "我的房间 140 平方英尺，选哪台？",
        answer: "看它朝哪边。140 平方英尺、下午不直晒，1.0 HP 绰绰有余；140 平方英尺、一面西晒，就是 1.5 HP，在顶层还要看这个档的上限。答案落在两档中间时，往上选。",
      },
      {
        question: "机器大一点，冷得更快吗？",
        answer: "它到温更快，但这不等于更凉。对房间来说过大的机器会到温、停机、反复重来 —— 除湿更少、启停磨损更多。配匹数配的是房间的负荷，不是买一台支架上放得下的最大的机器。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing", "chemicalWash"],
    problems: ["undersizedUnit", "notCooling", "highBill"],
    posts: ["aircond-hp-room-size-guide", "single-split-vs-multi-split"],
  },
};

export default post;
