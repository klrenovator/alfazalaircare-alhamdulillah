import type { BlogPost } from "@/lib/content/types";

/**
 * Guides. Each post is fully translated; the slug is identical across locales
 * so a post keeps one stable identifier (see docs/phase-2 §4.4).
 *
 * Only posts with genuine, verifiable substance ship. No filler, no
 * keyword-stuffed thin content.
 */
export const posts: BlogPost[] = [
  {
    slug: "aircond-hp-btu-sizing",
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
    readingMinutes: 7,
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
      ],
    },
  },
  {
    slug: "chemical-wash-vs-overhaul",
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
    readingMinutes: 5,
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
      ],
    },
  },
  {
    slug: "refrigerant-r32-r410a-r22",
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
    readingMinutes: 6,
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
      ],
    },
  },
];

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);
