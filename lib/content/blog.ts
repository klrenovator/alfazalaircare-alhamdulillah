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
    related: {
      services: ["installation"],
      problems: ["notCooling"],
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
    related: {
      services: ["chemicalWash", "chemicalOverhaul"],
      problems: ["badSmell"],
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
    related: {
      services: ["gasTopUp", "repair"],
      problems: ["notCooling"],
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
      en: "The RM99 job and the RM160 job are not the same job at two prices. Here is exactly where each one stops, so you can tell which one you are being quoted for.",
      ms: "Kerja RM99 dan kerja RM160 bukan kerja yang sama pada dua harga. Ini dengan tepat di mana setiap satu berhenti, supaya anda tahu yang mana satu disebut harga kepada anda.",
      zh: "RM99 的活和 RM160 的活，不是同一件事的两个价钱。以下是两者各自停在哪儿，让您看得出对方报的是哪一项。",
    },
    date: "2026-12-01",
    readingMinutes: 8,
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
          ],
        },
        {
          heading: "What a chemical wash adds",
          paragraphs: [
            "A chemical wash exposes the coil front and back and the blower wheel, applies a coil-safe chemical, lets it dwell, and rinses at controlled pressure with a shield and drainage bag in place. The runoff goes into a bag, not down your wall or onto your floor.",
            "It also cleans the parts that a service only wipes: the inside of the blower housing, the drain pan's interior surface, the trough under the coil where biofilm accumulates fastest because that is where condensate pools.",
            "The measurable difference is airflow. A fouled blower wheel can lose a third of its airflow while still sounding normal, because the dust coats every blade evenly and the wheel stays balanced. Only a wash — or an overhaul — gets that back. A service cannot, because the wheel is inside a housing.",
          ],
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
          ],
        },
        {
          heading: "Apa yang cucian kimia tambah",
          paragraphs: [
            "Cucian kimia mendedahkan gegelung depan dan belakang serta roda blower, menyapu bahan kimia selamat gegelung, membiarkannya bertindak, dan membilas pada tekanan terkawal dengan perisai dan beg saliran dipasang. Air buangan masuk ke beg, bukan ke dinding atau lantai anda.",
            "Ia juga mencuci bahagian yang hanya dilap oleh servis: bahagian dalam perumahan blower, permukaan dalam dulang saliran, dan alur di bawah gegelung tempat biofilm paling cepat terkumpul kerana di situlah kondensat bertakung.",
            "Perbezaan yang boleh diukur ialah aliran udara. Roda blower yang kotor boleh kehilangan satu pertiga aliran udaranya sambil bunyinya masih normal, kerana habuk menyaluti setiap bilah secara sekata dan roda kekal seimbang. Hanya cucian — atau overhaul — dapat memulihkannya. Servis tidak boleh, kerana roda itu di dalam selongsong.",
          ],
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
          ],
        },
        {
          heading: "化学清洗多做了什么",
          paragraphs: [
            "化学清洗把盘管正反面和风轮露出来，涂上对盘管安全的药剂、静置，然后加挡水罩与集水袋在受控压力下冲洗。污水进袋子，不会顺着您的墙或流到地上。",
            "它还清洗了常规保养只能擦一擦的部分：风轮腔体内壁、接水盘内表面、以及盘管下方那道槽 —— 冷凝水在那里积存，所以生物膜长得最快。",
            "可测量的差别是风量。脏风轮可以掉三分之一的送风量，声音却仍然正常，因为灰是均匀糊在每片扇叶上的，风轮保持平衡。只有清洗 —— 或大修 —— 才能把它拿回来。常规保养做不到，因为风轮在腔体里。",
          ],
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
    readingMinutes: 9,
    body: {
      en: [
        {
          heading: "The distinction nobody explains at booking",
          paragraphs: [
            "A basic service is a cleaning task with some measurements attached. It removes what has accumulated on the surfaces the technician can reach, checks that the drain flows, and confirms the machine starts and runs. That is a maintenance job, and on a unit whose only problem was dust, it fixes the problem.",
            "It is not a diagnosis. A service does not tell you whether the compressor is weak, whether the system is undercharged, whether the thermistor reads correctly at 26 degrees, or whether the unit was ever the right capacity for the room. Those are different tests, done with different instruments, and most service prices do not include them.",
            "So when a unit is still not cold an hour after the technician leaves, the usual cause is not that the service was done badly. It is that the service was never going to solve that particular fault, and nobody said so before booking.",
          ],
        },
        {
          heading: "One: the fault was never a cleaning problem",
          paragraphs: [
            "This is the most common reason and the least satisfying. The unit was cleaned correctly and it is still warm because the fault is mechanical or electrical: a failing capacitor that stops the compressor starting reliably, a thermistor reading high so the unit thinks the room is colder than it is, a control board not energising the outdoor unit, a compressor that has lost compression.",
            "A technician doing a service may notice some of these — a compressor that hums without starting is hard to miss — but the job he was booked for does not include proving them. If your complaint is performance rather than dirt, say so at booking so the visit is priced as a diagnostic instead.",
          ],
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
        },
        {
          heading: "Satu: kerosakan itu memang bukan masalah kebersihan",
          paragraphs: [
            "Ini punca paling biasa dan paling tidak memuaskan. Unit dicuci dengan betul dan ia masih hangat kerana kerosakannya mekanikal atau elektrik: kapasitor yang lemah sehingga kompressor tidak bermula dengan konsisten, termistor yang membaca tinggi sehingga unit menyangka bilik lebih sejuk daripada sebenarnya, papan kawalan yang tidak memberi tenaga kepada unit luaran, kompressor yang telah hilang mampatan.",
            "Juruteknik yang membuat servis mungkin perasan sebahagian daripadanya — kompressor yang berdengung tanpa bermula sukar dilepaskan — tetapi kerja yang ditempah tidak termasuk membuktikannya. Jika aduan anda tentang prestasi dan bukan kotoran, nyatakan semasa tempahan supaya lawatan dihargakan sebagai diagnostik.",
          ],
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
        },
        {
          heading: "一、这个故障本来就不是清洁问题",
          paragraphs: [
            "这是最常见、也最让人不甘心的原因。机器被正确清洗了，却依然不冷，因为故障是机械或电气的：电容衰弱导致压缩机启动不可靠；热敏电阻读数偏高，让机器以为房间比实际更凉；控制板不给室外机供电；压缩机已经失去压缩能力。",
            "做保养的技师可能会注意到其中一部分 —— 压缩机嗡嗡响却不启动很难被忽略 —— 但这不是他接的活。如果您的诉求是性能而不是脏，预约时就说清楚，让这次上门按诊断计价。",
          ],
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
  },
];

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);
