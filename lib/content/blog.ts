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
    readingMinutes: 8,
    body: {
      en: [
        {
          heading: "What the blinking actually means",
          paragraphs: [
            "The control board in your indoor unit runs a self-test continuously. When a sensor reads outside its expected range, or a component does not respond when commanded, or an outdoor unit fails to talk to an indoor unit, the board stores a code and blinks a lamp. The blink is not the fault. It is the machine telling you it has already diagnosed something and wants you to read it.",
            "This matters because the code narrows the search enormously. A technician who arrives without the code tests everything; a technician who arrives with it tests one subsystem. That is the difference between a half-hour visit and a two-hour visit, and it usually shows up in the bill.",
            "It also protects you from a specific kind of bad advice: 'the board is spoiled, RM800'. A board is one of the last things that fails. Most codes point at a sensor or a motor that costs a fraction of that.",
          ],
        },
        {
          heading: "Getting the code out of the machine",
          paragraphs: [
            "Most modern wall units store the last code and will show it on demand. The usual method is a button combination on the remote held for around five seconds while pointing at the unit — commonly the timer-cancel or the fan-speed plus temperature pair. The indoor display then shows a two-character alphanumeric code, sometimes followed by a second one.",
            "Daikin units typically show codes like A5, C4, U0 or H6. Panasonic units generally use an H or F prefix followed by two digits, such as H11 or F90. Mitsubishi and Acson differ again. Because the mapping varies by model and generation, treat any code you read on a forum as a hint and confirm it against your own model's service manual or the sticker inside the indoor unit's front panel.",
            "If your remote has no code function, count the blinks. Many units blink a set number of times, pause, then repeat. The count and the pause pattern are the code. Photograph or film it — a video is far easier to interpret than a description over the phone.",
          ],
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
        },
        {
          heading: "What you can safely do before the technician arrives",
          paragraphs: [
            "Four things, and no more. Switch the unit off at the isolator and back on after a minute — a genuine transient fault clears, and a real fault comes straight back. Check the remote is not locked or in a mode that looks like a fault. Confirm the outdoor unit has power at its own isolator, because a tripped outdoor supply trips nothing indoors and reads exactly like a board failure.",
            "Look at the drain. A unit that has overflowed onto the wall may blink as a secondary symptom if water has reached a connector or the float switch, and that is a cheap fix if you catch it early.",
            "What not to do: do not open the indoor unit's electrical cover, do not reset the breaker repeatedly hoping it holds, and do not let anyone talk you into a board replacement before the code has been read and the sensor values measured. Those three are how people spend RM800 on a RM120 fault.",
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
            "Ia juga melindungi anda daripada sejenis nasihat buruk: 'papan rosak, RM800'. Papan ialah antara komponen terakhir yang gagal. Kebanyakan kod menunjuk kepada penderia atau motor yang berharga sebahagian kecil daripada itu.",
          ],
        },
        {
          heading: "Mengeluarkan kod daripada mesin",
          paragraphs: [
            "Kebanyakan unit dinding moden menyimpan kod terakhir dan akan menunjukkannya atas permintaan. Kaedah biasa ialah gabungan butang pada alat kawalan yang ditekan sekitar lima saat sambil menghalakannya ke unit — lazimnya butang batal pemasa atau pasangan kelajuan kipas dengan suhu. Paparan dalaman kemudian menunjukkan kod alfanumerik dua aksara, kadangkala diikuti dengan satu lagi.",
            "Unit Daikin lazimnya menunjukkan kod seperti A5, C4, U0 atau H6. Unit Panasonic umumnya menggunakan awalan H atau F diikuti dua digit, seperti H11 atau F90. Mitsubishi dan Acson berbeza lagi. Kerana pemetaannya berbeza mengikut model dan generasi, anggap apa-apa kod yang anda baca di forum sebagai petunjuk dan sahkan dengan manual servis model anda sendiri atau pelekat di dalam panel hadapan unit dalaman.",
            "Jika alat kawalan anda tiada fungsi kod, kira kelipannya. Banyak unit berkelip beberapa kali, berhenti, kemudian mengulanginya. Bilangan dan corak jeda itulah kodnya. Ambil gambar atau rakam video — video jauh lebih mudah ditafsirkan daripada penerangan melalui telefon.",
          ],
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
        },
        {
          heading: "Apa yang boleh anda lakukan dengan selamat sebelum juruteknik tiba",
          paragraphs: [
            "Empat perkara, tidak lebih. Matikan unit pada pengasing dan hidupkan semula selepas seminit — kerosakan sementara yang tulen akan hilang, dan kerosakan sebenar akan kembali serta-merta. Periksa alat kawalan tidak terkunci atau dalam mod yang kelihatan seperti kerosakan. Sahkan unit luaran mempunyai bekalan kuasa pada pengasingnya sendiri, kerana bekalan luaran yang trip tidak men-trip apa-apa di dalam dan kelihatan tepat seperti kegagalan papan.",
            "Lihat saliran. Unit yang telah melimpah ke dinding mungkin berkelip sebagai gejala sekunder jika air telah sampai ke penyambung atau suis pelampung, dan itu pembaikan murah jika anda perasan awal.",
            "Apa yang tidak patut dilakukan: jangan buka penutup elektrik unit dalaman, jangan reset pemutus litar berulang kali berharap ia bertahan, dan jangan biarkan sesiapa meyakinkan anda menggantikan papan sebelum kod dibaca dan nilai penderia diukur. Ketiga-tiganya ialah cara orang membelanjakan RM800 untuk kerosakan RM120.",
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
            "它还保护您不被一种特定的坏建议坑到：「板子坏了，RM800」。控制板是最不容易坏的部件之一。大多数码指向的，是一个传感器或一个电机 —— 价钱只有那的零头。",
          ],
        },
        {
          heading: "怎么把码读出来",
          paragraphs: [
            "大多数现代壁挂机会保存最后一个码，并按需显示。常见做法是对着机器按住遥控器上的一组按键约五秒 —— 通常是「取消定时」键，或者风速加上温度的按键组合。室内机显示屏随后会给出一个两位的字母数字码，有时后面还跟第二个。",
            "大金（Daikin）通常显示 A5、C4、U0、H6 这类码。松下（Panasonic）一般用 H 或 F 开头加两位数字，例如 H11 或 F90。三菱和 Acson 又不同。因为映射随机型和代数而变，您在网上看来的任何码都只当线索，务必对照您自己机型的维修手册，或室内机前面板内侧那张贴纸确认。",
            "如果遥控器没有读码功能，就数闪烁次数。很多机器会闪固定次数、停顿、再重复。次数和停顿的节奏就是码。拍照或录视频 —— 视频比电话里口述好理解太多。",
          ],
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
        },
        {
          heading: "技师来之前，您可以安全地做四件事",
          paragraphs: [
            "就四件，不要再多了。在隔离开关处断电，一分钟后重新上电 —— 真正的瞬时故障会消失，真正的故障会立刻回来。检查遥控器有没有被锁住或处在看起来像故障的模式。确认室外机在它自己的隔离开关处有电，因为室外供电跳了而室内什么都没跳，看起来和板子坏了完全一样。",
            "看看排水。已经溢到墙上的机器，如果水碰到了接头或浮子开关，也可能作为次生症状闪灯 —— 早发现的话这是个便宜的修法。",
            "不该做的：不要打开室内机的电气盖板、不要反复复位断路器指望它能撑住、也不要让任何人在码还没读出来、传感器还没测之前说服您换板子。这三件事，就是人们花 RM800 修一个 RM120 故障的方法。",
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
    readingMinutes: 8,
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
      ],
    },
    related: {
      services: ["installation", "servicing"],
      problems: ["notCooling"],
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
    readingMinutes: 7,
    body: {
      en: [
        {
          heading: "Why the checklist matters more than the price",
          paragraphs: [
            "Two companies quote RM99 for a wall unit. One spends an hour and does twelve things. The other spends twenty minutes, washes the filter and wipes the casing. Both call it 'general servicing' and both are technically telling the truth, because the term has no agreed meaning.",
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
      ],
      ms: [
        {
          heading: "Mengapa senarai semak lebih penting daripada harga",
          paragraphs: [
            "Dua syarikat menyebut RM99 untuk satu unit dinding. Satu menghabiskan sejam dan melakukan dua belas perkara. Satu lagi menghabiskan dua puluh minit, membasuh penapis dan mengelap selongsong. Kedua-duanya memanggilnya 'servis am' dan kedua-duanya secara teknikal bercakap benar, kerana istilah itu tiada maksud yang dipersetujui.",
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
      ],
      zh: [
        {
          heading: "为什么清单比价钱更重要",
          paragraphs: [
            "两家公司对一台壁挂机都报 RM99。一家花一小时做十二件事；另一家花二十分钟，洗个滤网、擦个外壳。两家都叫它「常规保养」，而两家在技术上都没有说谎 —— 因为这个说法根本没有公认的含义。",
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
      ],
    },
    related: {
      services: ["servicing", "maintenance"],
      problems: ["weakAirflow", "badSmell"],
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
    readingMinutes: 9,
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
      ],
    },
    related: {
      services: ["gasTopUp", "repair"],
      problems: ["notCooling"],
    },
  },
];

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);
