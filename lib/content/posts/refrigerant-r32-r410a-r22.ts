import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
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
    posts: ["r22-keep-retrofit-or-replace", "aircond-gas-leak-check", "aircond-gas-topup-myths"],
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
};

export default post;
