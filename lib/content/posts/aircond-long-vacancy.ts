import type { BlogPost } from "@/lib/content/types";

/**
 * Maintenance guide — the unit nobody uses.
 *
 * A machine that sits idle for months in Malaysian humidity fails differently
 * from one in daily use: mould, slime in the tray, and sometimes wildlife in
 * the outdoor unit. What to do before locking up, and what to check on return.
 */
const post: BlogPost = {
  slug: "aircond-long-vacancy",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "The empty flat: leaving an air-cond unused for months, and coming back to it",
    ms: "Flat kosong: meninggalkan aircond tidak digunakan berbulan-bulan, dan kembali kepadanya",
    zh: "空置的房子：空调几个月不用，回来时该看什么",
  },
  excerpt: {
    en: "An idle air-cond does not wear out — it grows things. Mould on a damp coil, slime in a tray that never drains, and occasionally a nest in the outdoor unit. An hour before you lock up saves a wash on return.",
    ms: "Aircond yang terbiar tidak haus — ia menumbuhkan benda. Kulat pada gegelung lembap, lendir dalam dulang yang tidak pernah mengalir, dan kadangkala sarang dalam unit luar. Satu jam sebelum anda berkunci menyelamatkan satu cucian apabila pulang.",
    zh: "闲置的空调不会磨损 —— 它会长东西。潮湿盘管上的霉、从来不排空的水盘里的黏液，偶尔还有室外机里的鸟窝鼠窝。锁门前花一小时，回来时省一次清洗。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-long-vacancy.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An empty Malaysian apartment living room with covered furniture and a wall-mounted air-conditioner, dust sheets and shut curtains",
      ms: "Ruang tamu apartmen Malaysia yang kosong dengan perabot bertutup dan penghawa dingin dinding, kain penutup habuk dan langsir tertutup",
      zh: "马来西亚一套空置公寓的客厅，家具盖着布，墙上有空调，窗帘拉着",
    },
  },
  body: {
    en: [
      {
        heading: "Idle is not the same as safe",
        paragraphs: [
          "A split unit in daily use is self-drying to a degree: the fan runs after the compressor stops, the coil warms up, and the tray empties. A unit that is switched off for three months never gets that cycle, and the last thing it did before you left was condense water.",
          "That residual moisture, in a room sealed against dust and rain, is a growth medium. Mould establishes on the coil and the blower wheel within weeks, and the smell is waiting for you when you return — along with a coil that now needs a wash rather than a rinse.",
          "None of this is a defect. It is what happens to a wet box in a hot, humid room that nobody opens, and it is cheap to prevent in the hour before you leave.",
        ],
      },
      {
        heading: "Before you lock up",
        paragraphs: [
          "Run the unit in fan-only mode for half an hour after its last cooling session, with the windows shut. That dries the coil and the tray with the compressor off — the one free thing that prevents most of the mould.",
          "Rinse the filter and let it dry completely before refitting. A damp filter fitted into a unit that will not run for months is a mould starter kit in the easiest possible place for it.",
          "Then switch the unit off at the isolator, and take the batteries out of the remote. Alkaline cells left in a remote for six months leak, and a leaking remote is a replacement rather than a repair.",
        ],
      },
      {
        heading: "What to do about the outdoor unit",
        paragraphs: [
          "Do not wrap it airtight. A plastic bag taped over an outdoor unit traps condensation inside it and holds it against the electrics for months, which is worse than rain. If you want to keep debris out, a loose cover that breathes is the right thing, and leaving it open is not reckless.",
          "Do check the surroundings before you go: a unit sitting on a ledge next to a tree, or with a gap behind it, is a nesting site for birds and rodents over a long absence. Clearing the space reduces the odds; it does not eliminate them.",
          "If the flat will be empty through a monsoon, that is the season when the outdoor unit takes the most water and the indoor one is most likely to grow mould. It is the worst combination for a long vacancy, and it is the one where the pre-departure hour matters most.",
        ],
        table: {
          head: ["Before you leave", "On return", "Why it matters"],
          rows: [
            ["Fan-only for 30 minutes after the last cooling run", "Fan-only for 20 minutes before the first cooling run", "Dries the coil and tray at both ends of the gap"],
            ["Filter rinsed and bone dry", "Filter checked for mould before refitting a new one", "The easiest place for mould to establish"],
            ["Off at the isolator, remote batteries out", "Isolator on, fresh batteries", "No standby draw; no leaking cells"],
            ["Outdoor unit left ventilated, not wrapped", "Check for nests and chewed cable before switching on", "Rodents nest in the casing and chew insulation"],
            ["Drain checked for flow", "Expect a blocked drain — book the service", "Three months of standing water becomes slime"],
          ],
        },
      },
      {
        heading: "Coming back to it",
        paragraphs: [
          "Do not press cool and walk away. Open the front cover, take the filter out and look at the coil with a torch. Grey or black patches, or a musty smell from the casing, mean the unit needs a chemical wash at RM 160–250 before it is used for anything, let alone slept under.",
          "Look inside the outdoor unit through the fan grille, if you can do it safely with the power off: a nest, chewed cable insulation or a strong smell of urine means an animal has been living there, and the unit should be inspected before it is energised. This is not hypothetical in Malaysian flats — it is one of the more common things we find on a first visit after a vacancy.",
          "Then run fan-only for twenty minutes with the windows open. It clears the stale air out of the casing and tells you whether the blower sounds normal before the compressor adds its own noise to the room.",
        ],
      },
      {
        heading: "What it usually costs",
        paragraphs: [
          "A wash after a long vacancy is RM 160–250 for a wall unit, RM 190–370 for a cassette, and it is the normal outcome rather than a failure. A service at RM 120–170 is enough if the unit was washed before you left and the room stayed dry.",
          "A blocked drain is the other common bill, cleared inside that service. If the drain has been standing for months, the tray may need the fuller flush that a wash includes — and if the water found a way out through a ceiling, that repair is not an air-cond row at all.",
          "The expensive outcome is the one nobody plans for: chewed wiring or a corroded board after animal ingress, which is a repair at parts prices rather than a service. That is why the check before switching on is worth the ten minutes.",
        ],
      },
      {
        heading: "If the flat will be empty for years, not months",
        paragraphs: [
          "For a very long vacancy — an inherited flat, a house waiting for a sale — the honest advice is to have the unit washed, run it dry, isolate it and leave it. Do not disconnect the pipework unless the unit is being removed; an empty circuit open to air is a worse problem than a wet one.",
          "And if the property is being prepared for a sale or a tenancy, book the wash before the viewing rather than after. A unit that smells of a closed room is the first thing a viewer notices in a Malaysian flat, and it is a RM 160–250 fix rather than a reason to negotiate.",
        ],
      },
    ],
    ms: [
      {
        heading: "Terbiar bukan bermakna selamat",
        paragraphs: [
          "Unit split yang digunakan setiap hari mengeringkan dirinya sedikit sebanyak: kipas berjalan selepas kompressor berhenti, gegelung menjadi panas, dan dulang kosong. Unit yang dimatikan selama tiga bulan tidak pernah mendapat kitaran itu, dan perkara terakhir yang dilakukannya sebelum anda pergi ialah mengkondensasi air.",
          "Kelembapan sisa itu, dalam bilik yang dimeterai daripada habuk dan hujan, ialah medium pertumbuhan. Kulat bertapak pada gegelung dan roda blower dalam beberapa minggu, dan baunya menunggu anda apabila pulang — bersama gegelung yang kini perlukan cucian dan bukan bilasan.",
          "Tiada satu pun daripada ini kecacatan. Ia apa yang berlaku kepada kotak basah dalam bilik panas dan lembap yang tiada siapa buka, dan ia murah untuk dicegah dalam sejam sebelum anda pergi.",
        ],
      },
      {
        heading: "Sebelum anda berkunci",
        paragraphs: [
          "Jalankan unit dalam mod kipas sahaja selama setengah jam selepas sesi penyejukan terakhir, dengan tingkap tertutup. Itu mengeringkan gegelung dan dulang tanpa kompressor — satu-satunya perkara percuma yang menghalang sebahagian besar kulat.",
          "Bilas penapis dan biarkan kering sepenuhnya sebelum memasangnya semula. Penapis lembap yang dipasang ke dalam unit yang tidak akan beroperasi berbulan-bulan ialah kit permulaan kulat di tempat paling mudah.",
          "Kemudian matikan unit pada isolator, dan keluarkan bateri daripada alat kawalan. Sel alkali yang ditinggalkan dalam alat kawalan selama enam bulan bocor, dan alat kawalan yang bocor ialah penggantian dan bukan pembaikan.",
        ],
      },
      {
        heading: "Apa yang perlu dibuat dengan unit luar",
        paragraphs: [
          "Jangan balutnya kedap udara. Beg plastik yang dipita pada unit luar memerangkap kondensasi di dalamnya dan memegangnya pada elektrik berbulan-bulan, yang lebih teruk daripada hujan. Jika anda mahu menghalang serpihan, penutup longgar yang bernafas ialah perkara yang betul, dan membiarkannya terbuka bukan cuai.",
          "Periksa persekitarannya sebelum anda pergi: unit di birai bersebelahan pokok, atau dengan celah di belakangnya, ialah tempat bersarang burung dan tikus sepanjang ketiadaan panjang. Mengosongkan ruang mengurangkan kemungkinan; ia tidak menghapuskannya.",
          "Jika flat akan kosong sepanjang monsun, itulah musim unit luar menerima paling banyak air dan unit dalaman paling cenderung menumbuhkan kulat. Ia gabungan terburuk untuk ketiadaan panjang, dan ia yang paling memerlukan sejam sebelum berlepas itu.",
        ],
        table: {
          head: ["Sebelum anda pergi", "Apabila pulang", "Mengapa ia penting"],
          rows: [
            ["Mod kipas 30 minit selepas penyejukan terakhir", "Mod kipas 20 minit sebelum penyejukan pertama", "Mengeringkan gegelung dan dulang di kedua-dua hujung jurang"],
            ["Penapis dibilas dan kering sepenuhnya", "Penapis diperiksa untuk kulat sebelum memasang yang baharu", "Tempat paling mudah untuk kulat bertapak"],
            ["Mati pada isolator, bateri alat kawalan dikeluarkan", "Isolator dihidupkan, bateri baharu", "Tiada beban siap sedia; tiada sel bocor"],
            ["Unit luar dibiarkan berudara, tidak dibalut", "Periksa sarang dan kabel terkunyah sebelum dihidupkan", "Tikus bersarang dalam selongsong dan mengkunyah penebat"],
            ["Saliran diperiksa mengalir", "Jangkakan saliran tersumbat — tempah servis", "Air bertakung tiga bulan menjadi lendir"],
          ],
        },
      },
      {
        heading: "Kembali kepadanya",
        paragraphs: [
          "Jangan tekan sejuk dan beredar. Buka penutup depan, keluarkan penapis dan lihat gegelung dengan lampu suluh. Tampalan kelabu atau hitam, atau bau hapak daripada selongsong, bermakna unit perlukan cucian kimia RM 160–250 sebelum ia digunakan untuk apa-apa, apatah lagi untuk tidur di bawahnya.",
          "Lihat ke dalam unit luar melalui jeriji kipas, jika anda boleh melakukannya dengan selamat dengan kuasa dimatikan: sarang, penebat kabel terkunyah atau bau air kencing kuat bermakna haiwan telah tinggal di situ, dan unit wajar diperiksa sebelum dialirkan elektrik. Ini bukan hipotesis di flat Malaysia — ia antara perkara biasa yang kami temui pada lawatan pertama selepas ketiadaan.",
          "Kemudian jalankan mod kipas dua puluh minit dengan tingkap terbuka. Ia mengeluarkan udara basi daripada selongsong dan memberitahu anda sama ada blower berbunyi normal sebelum kompressor menambah bunyinya sendiri.",
        ],
      },
      {
        heading: "Apa yang biasanya dibayar",
        paragraphs: [
          "Cucian selepas ketiadaan panjang ialah RM 160–250 untuk unit dinding, RM 190–370 untuk cassette, dan ia hasil biasa dan bukan kegagalan. Servis RM 120–170 memadai jika unit dicuci sebelum anda pergi dan bilik kekal kering.",
          "Saliran tersumbat ialah bil biasa yang lain, dibersihkan dalam servis itu. Jika saliran telah bertakung berbulan-bulan, dulang mungkin perlukan bilasan penuh yang termasuk dalam cucian — dan jika air menemui jalan keluar melalui siling, pembaikan itu langsung bukan baris aircond.",
          "Hasil mahal ialah yang tiada siapa rancang: pendawaian terkunyah atau papan berkarat selepas kemasukan haiwan, iaitu pembaikan pada harga alat ganti dan bukan servis. Sebab itulah pemeriksaan sebelum menghidupkan itu bernilai sepuluh minit.",
        ],
      },
      {
        heading: "Jika flat kosong bertahun-tahun, bukan berbulan",
        paragraphs: [
          "Untuk ketiadaan sangat panjang — flat warisan, rumah menunggu jualan — nasihat jujurnya ialah cucikan unit, jalankan sehingga kering, asingkan dan tinggalkan. Jangan putuskan paip kecuali unit akan dibuang; litar kosong yang terbuka kepada udara ialah masalah lebih teruk daripada yang basah.",
          "Dan jika hartanah sedang disediakan untuk jualan atau penyewaan, tempah cucian sebelum tontonan dan bukan selepasnya. Unit yang berbau bilik tertutup ialah perkara pertama yang dilihat penonton di flat Malaysia, dan ia pembaikan RM 160–250 dan bukan sebab untuk berunding.",
        ],
      },
    ],
    zh: [
      {
        heading: "闲置不等于安全",
        paragraphs: [
          "天天用的分体机多少会自己吹干：压缩机停了风扇还转，盘管回温，水盘排空。停了三个月的那台，从来没走过这个流程，而它在你离开前做的最后一件事，是凝水。",
          "这点残余水分，在一个挡住灰尘也挡住风雨的房间里，就是培养基。几周之内霉就在盘管和风轮上扎根，等你回来时味道已经在那儿了 —— 还附带一块现在需要清洗而不是冲洗的盘管。",
          "这些都不是缺陷。那是一个湿盒子待在一间没人开窗的热房间里的必然结果，而在你离开前那一小时里，防住它很便宜。",
        ],
      },
      {
        heading: "锁门之前",
        paragraphs: [
          "最后一次制冷之后，关窗，用送风模式再跑半小时。压缩机不工作、只靠风扇，把盘管和水盘吹干 —— 这是唯一不花钱、又能挡掉大部分霉的做法。",
          "把滤网冲干净，完全晾干再装回去。湿滤网装进一台几个月不用的机器，是把霉菌的起跑线放在最容易的地方。",
          "然后在隔离器上断电，把遥控器的电池取出来。碱性电池在遥控器里放半年会漏液，漏过液的遥控器只能换，不能修。",
        ],
      },
      {
        heading: "室外机怎么处理",
        paragraphs: [
          "不要密封包起来。拿塑料袋把室外机裹上、用胶带封死，里面会积冷凝水，几个月贴在电气部分上，比淋雨更糟。想挡杂物，用透气的松盖；就这样敞着也不算疏忽。",
          "走之前看一眼周围：机器搁在台子上、旁边有树、或者背后有缝，长时间空置就成了鸟和老鼠的筑巢点。清空那一圈能降低概率，但降不到零。",
          "如果房子空着要过整个季风季，那正是室外机进水最多、室内机最容易长霉的季节。那是长期空置最糟的组合，也是最需要离开前那一小时的情形。",
        ],
        table: {
          head: ["离开前", "回来时", "为什么"],
          rows: [
            ["最后一次制冷后用送风跑 30 分钟", "第一次制冷前先用送风跑 20 分钟", "在空置的两头都把盘管和水盘吹干"],
            ["滤网冲净、彻底晾干", "装新滤网前先检查有没有霉", "最容易长霉的地方"],
            ["隔离器断电、遥控器电池取出", "合上隔离器、换新电池", "没有待机耗电，也没有漏液"],
            ["室外机保持通风，不包裹", "通电前检查有没有窝和咬破的线", "老鼠在机壳里筑巢、咬绝缘层"],
            ["检查排水是否通畅", "预期排水已堵 —— 直接约保养", "三个月死水会变成黏液"],
          ],
        },
      },
      {
        heading: "回来之后",
        paragraphs: [
          "别一按制冷就走开。打开前面板，取出滤网，用灯照盘管。灰或黑的斑块、机壳里透出霉味，都说明这台需要 RM 160–250 的化学清洗才能用，更别说在上面睡觉。",
          "断电之后、在安全的前提下，从风扇格栅往里看：有窝、电线绝缘被咬、或者一股强烈的尿味，说明有动物住过，通电前应该先检查。这在马来西亚公寓里不是假设 —— 是我们空置后第一次上门最常见的情况之一。",
          "然后用送风模式开二十分钟、开着窗。把机壳里的陈气排出去，也让你在压缩机加入之前，先听清风轮的声音正不正常。",
        ],
      },
      {
        heading: "一般要花多少",
        paragraphs: [
          "长期空置后洗一次，壁挂机 RM 160–250、天花机 RM 190–370，这是正常结果，不是失败。如果你走之前洗过、房间又保持干燥，RM 120–170 的一次保养就够。",
          "另一张常见账单是排水堵塞，在那次保养里通开。如果水已经积了几个月，水盘可能要洗那次才有的彻底冲洗 —— 而如果水已经找到路从天花板出去，那笔修补根本不是空调的账。",
          "最贵的是没人预算的那种：动物进入后咬线、板子腐蚀，那是按零件价算的维修，不是一次保养。这就是「通电前先看一眼」值那十分钟的原因。",
        ],
      },
      {
        heading: "如果房子要空几年，不是几个月",
        paragraphs: [
          "空很久 —— 继承的房子、等着卖的屋子 —— 诚实的建议是：洗一次、吹干、断电、留着。除非要拆走，不要拆管；一个敞开着通向空气的空回路，比一个潮的回路更麻烦。",
          "如果这套房子是在准备出售或出租，清洗要约在看房之前，而不是之后。在马来西亚的公寓里，一间「关久了的味道」是看房人第一件注意到的事，而它是一次 RM 160–250 的维修，不是杀价的理由。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Should I cover the outdoor unit while the flat is empty?",
        answer:
          "With a loose, breathable cover at most — never an airtight plastic sheet. Wrapping it traps condensation against the electrics for months, which is worse than rain. Leaving it open and clear of debris is acceptable.",
      },
      {
        question: "Do I need a service before leaving, or after coming back?",
        answer:
          "Both, and they are different jobs. Before: a rinse and a fan-only dry-out. After: a wash if there is any mould smell, plus a check for nests or chewed cable before the unit is energised.",
      },
      {
        question: "The unit smells musty after months away. Is a wash enough?",
        answer:
          "Usually yes — a chemical wash at RM 160–250 removes the mould from the coil and blower. If the smell returns within weeks, the room's ventilation is the next thing to look at, not a second wash.",
      },
      {
        question: "Can animals really get into an outdoor unit?",
        answer:
          "Regularly, in Malaysian flats — birds and rodents nest in the casing, and chewed cable insulation is one of the more common findings on a first visit after a long vacancy. Check with the power off before energising.",
      },
      {
        question: "Should I disconnect the pipework if the flat will be empty for years?",
        answer:
          "No, unless the unit is being removed. A sealed circuit holding its charge is fine; an open one admits air and moisture and has to be evacuated and recharged when the unit is recommissioned.",
      },
    ],
    ms: [
      {
        question: "Patutkah saya menutup unit luar semasa flat kosong?",
        answer:
          "Paling jauh dengan penutup longgar yang bernafas — jangan sekali-kali helaian plastik kedap udara. Membalutnya memerangkap kondensasi pada elektrik berbulan-bulan, yang lebih teruk daripada hujan. Membiarkannya terbuka dan bebas serpihan boleh diterima.",
      },
      {
        question: "Perlukah servis sebelum pergi, atau selepas pulang?",
        answer:
          "Kedua-duanya, dan ia kerja berbeza. Sebelum: bilasan dan pengeringan mod kipas. Selepas: cucian jika ada bau kulat, ditambah pemeriksaan sarang atau kabel terkunyah sebelum unit dialirkan elektrik.",
      },
      {
        question: "Unit berbau hapak selepas berbulan-bulan tiada. Cukupkah cucian?",
        answer:
          "Biasanya ya — cucian kimia RM 160–250 membuang kulat daripada gegelung dan blower. Jika bau kembali dalam beberapa minggu, pengudaraan bilik ialah perkara seterusnya untuk dilihat, bukan cucian kedua.",
      },
      {
        question: "Bolehkah haiwan benar-benar masuk ke unit luar?",
        answer:
          "Kerap, di flat Malaysia — burung dan tikus bersarang dalam selongsong, dan penebat kabel terkunyah ialah antara penemuan biasa pada lawatan pertama selepas ketiadaan panjang. Periksa dengan kuasa dimatikan sebelum menghidupkan.",
      },
      {
        question: "Patutkah saya memutuskan paip jika flat kosong bertahun-tahun?",
        answer:
          "Tidak, kecuali unit akan dibuang. Litar tertutup yang menyimpan casnya tidak mengapa; yang terbuka menerima udara dan lembapan dan perlu divakum serta diisi semula apabila unit dihidupkan kembali.",
      },
    ],
    zh: [
      {
        question: "房子空着的时候，室外机要不要罩起来？",
        answer:
          "最多用一个透气的松盖 —— 绝不要用密封塑料布。包起来会几个月把冷凝水捂在电气部分上，比淋雨更糟。敞着、周围清干净，是可以接受的。",
      },
      {
        question: "保养该在离开前做，还是回来再做？",
        answer:
          "两头都要，而且是两件不同的事。走之前：冲滤网、送风吹干。回来之后：有霉味就做清洗，通电前先查有没有窝和咬破的线。",
      },
      {
        question: "离开几个月后有霉味，洗一次够吗？",
        answer:
          "通常够 —— RM 160–250 的化学清洗会把盘管和风轮上的霉去掉。如果几周内味道又回来，下一个要看的是房间通风，不是再洗一次。",
      },
      {
        question: "动物真的会钻到室外机里吗？",
        answer:
          "在马来西亚公寓里经常发生 —— 鸟和老鼠在机壳里筑巢，咬破电线绝缘层，是长期空置后第一次上门最常见的发现之一。通电前，断电先查。",
      },
      {
        question: "空几年的话，要把管路拆掉吗？",
        answer:
          "不用，除非机器要搬走。封着的回路带着自己的冷媒没问题；敞开的回路会进空气和水分，重新启用时要抽真空再充注。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["mouldInUnit", "badSmell", "waterLeaking"],
    posts: ["aircond-mould-prevention", "how-often-to-service-aircond", "aircond-used-home-checklist"],
  },
};

export default post;
