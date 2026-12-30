import type { BlogPost } from "@/lib/content/types";

/**
 * Price guide — the parts list, arranged by symptom.
 *
 * Every replaceable part on our list, with the symptom that usually points at
 * it and the check that should happen first. The point is that a customer can
 * see the price of a part before agreeing to it.
 */
const post: BlogPost = {
  slug: "aircond-parts-repair-price-guide",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Every replaceable air-cond part, what it costs, and which symptom points at it",
    ms: "Setiap bahagian aircond yang boleh diganti, harganya, dan gejala yang menunjukkannya",
    zh: "空调每一个可换零件、它的价格，以及哪个症状指向它",
  },
  excerpt: {
    en: "A capacitor is RM 180–230 and a fan motor is RM 550–1,050, and they can produce the same complaint. The published price of every part, so a quotation names a part rather than a feeling.",
    ms: "Kapasitor RM 180–230 dan motor kipas RM 550–1,050, dan kedua-duanya boleh menghasilkan aduan yang sama. Harga setiap bahagian yang diterbitkan, supaya sebut harga menamakan bahagian dan bukan perasaan.",
    zh: "电容 RM 180–230，风扇马达 RM 550–1,050，而它们可能造成同一句抱怨。每个零件的公布价格 —— 让报价单写出一个零件，而不是一种感觉。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-parts-repair-price-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Air-cond spare parts laid out on a cloth: a round run capacitor, a contactor, a thermistor and a small fan motor",
      ms: "Alat ganti aircond disusun di atas kain: kapasitor bulat, kontaktor, termistor dan motor kipas kecil",
      zh: "布上摊开的空调零件：圆柱形电容、接触器、热敏电阻和一只小风扇马达",
    },
  },
  body: {
    en: [
      {
        heading: "A part has a price; a symptom does not have a cause",
        paragraphs: [
          "This list exists because the two halves of a repair invoice are different kinds of information. The price of a capacitor is a published row — RM 180–230, every time. Which part is at fault is a measurement, and it can only be made at the unit.",
          "So the honest shape of the conversation is: here is what each part costs, here is what your symptom usually points at, and here is the check that comes before the part. The diagnostic visit is RM 120, RM 150 for a PCB fault or an advanced electrical fault, and RM 180 for an inverter system, and it is absorbed into the repair if it is fixed on the same visit.",
          "What we will not do is name a part over the phone and book it. That is how a RM 950 fan motor gets fitted when a RM 200 capacitor was the fault, and the invoice that follows is the one that makes people distrust the trade.",
        ],
      },
      {
        heading: "The cheap group: switching and sensing",
        paragraphs: [
          "Capacitor: RM 180–230. It starts the compressor and the fan motor, and when it fails the compressor hums, trips the breaker or does nothing at all — which looks exactly like a seized compressor. It is the first thing that should be tested on any \"compressor is dead\" call.",
          "Contactor: RM 180–250. Relay: RM 150–200. Both are switches, and both fail by not passing power. A unit with no power at the compressor and a healthy board usually has one of these between them.",
          "Thermistor: RM 150–200. It reads temperature, and a failed one makes the unit behave oddly rather than stop — short cycles, setpoint that is never reached, a display that disagrees with the room.",
          "Isolator: RM 150–280. The switch on the wall. If the unit is completely dead and the breaker is fine, this is the part nobody checks until last.",
        ],
      },
      {
        heading: "The expensive group: motors and blades",
        paragraphs: [
          "Indoor fan motor and outdoor fan motor: RM 550–1,050 each. The blower motor, which is the one inside the indoor unit that moves air across the coil, is RM 350–500. Fan blade: RM 150–350.",
          "These are the rows that decide whether a repair is worth doing. A fan motor at the top of its range on a twelve-year-old unit is often half the value of the machine, and that is the point at which replacement starts to make sense — not because the part is expensive on its own, but because of what else is old around it.",
          "A noisy bearing is the usual cause, and it gets worse slowly: a rumble that appears in the third year of a fan motor's life is a motor that will fail, and the wash that removes an unbalanced dust load on the blower sometimes delays it by a season rather than fixing it.",
        ],
      },
      {
        heading: "Water and refrigerant",
        paragraphs: [
          "Drain pump: RM 350–550, plus RM 400 to install one where there was none. This is the part that stains ceilings, and it is the one cassette owners meet first.",
          "Compressor: RM 450–800. It is the largest single part row and the least often the actual fault, because the capacitor, contactor and board all sit in front of it.",
          "Refrigerant leak repair starts at RM 180 for a minor accessible copper leak and RM 300 for a major one, with a recharge afterwards at RM 3 per PSI for R32 and R410A, RM 2.50 for R22. Gas is not a part and should not be sold as one.",
        ],
        table: {
          head: ["What you notice", "Part usually responsible", "Published price", "Check that comes first"],
          rows: [
            ["Hums, trips the breaker, or will not start", "Capacitor", "RM 180–230", "Test the capacitor before condemning the compressor"],
            ["No power reaching the compressor", "Contactor or relay", "RM 180–250 / RM 150–200", "Check the board is commanding it"],
            ["Short cycles, setpoint never reached", "Thermistor", "RM 150–200", "Filter, airflow, then the sensor"],
            ["Completely dead, breaker fine", "Isolator", "RM 150–280", "Confirm supply at the isolator"],
            ["Rumble or squeal from the indoor unit", "Blower or fan motor", "RM 350–500 / RM 550–1,050", "Clean the blower — an unbalanced wheel also rumbles"],
            ["Weak airflow, motor turning slowly", "Indoor fan motor", "RM 550–1,050", "Filter and coil first"],
            ["Outdoor fan not turning, compressor hot", "Outdoor fan motor", "RM 550–1,050", "Capacitor for that fan"],
            ["Water through a ceiling tile", "Drain pump", "RM 350–550 to replace, RM 400 to fit", "Confirm the drain is clear before the pump"],
            ["No cooling, everything else normal", "Compressor or charge", "RM 450–800 plus gas", "Pressures and current draw"],
          ],
        },
      },
      {
        heading: "Why the same symptom can be two rows 400 ringgit apart",
        paragraphs: [
          "A rumble from the indoor unit can be a dirty blower wheel (a wash, RM 160–250) or a failing bearing in the blower motor (RM 350–500, plus the wash if the wheel comes out anyway). A capacitor and a compressor produce the same hum. A blocked drain and a failed pump both put water where it should not be.",
          "The order of checks is therefore the whole argument for the diagnostic visit: it is not that the parts are unknown, it is that the sequence matters. Testing a blower before replacing a motor, or a capacitor before a compressor, is the difference between a fair invoice and an expensive one.",
          "We will also tell you when a part is not worth fitting. A RM 1,050 outdoor fan motor on a machine with a rusted chassis and a board on its way out is money that would be better spent on the installation rows — RM 360–460 for a wall unit — rather than on keeping a tired machine alive for another eighteen months.",
        ],
      },
      {
        heading: "What we will not do with parts",
        paragraphs: [
          "We will not fit a universal part without saying so. A universal board at RM 350–550 is a legitimate choice and an OEM board at RM 550–1,000 is a better one; either way the invoice names which was fitted.",
          "We will not take the old part away unless you want us to. It is your property, and the simplest proof that a part was changed is the part.",
          "And we will not quote a part from a description. If the symptom could be a capacitor or a motor, we say both and their prices, and the visit decides which one it is.",
        ],
      },
    ],
    ms: [
      {
        heading: "Bahagian ada harga; gejala tiada punca",
        paragraphs: [
          "Senarai ini wujud kerana dua bahagian invois pembaikan ialah dua jenis maklumat yang berbeza. Harga kapasitor ialah baris yang diterbitkan — RM 180–230, setiap kali. Bahagian mana yang bersalah ialah ukuran, dan ia hanya boleh dibuat pada unit itu.",
          "Jadi bentuk perbualan yang jujur ialah: ini harga setiap bahagian, ini apa yang gejala anda biasanya tunjukkan, dan ini pemeriksaan yang datang sebelum bahagian itu. Lawatan diagnostik ialah RM 120, RM 150 untuk kerosakan PCB atau elektrik lanjutan, dan RM 180 untuk sistem inverter, dan ia diserap ke pembaikan jika dibaiki pada lawatan yang sama.",
          "Apa yang kami tidak akan buat ialah menamakan bahagian di telefon dan menempahnya. Itulah cara motor kipas RM 950 dipasang sedangkan kapasitor RM 200 ialah kerosakannya, dan invois yang menyusul itulah yang membuat orang tidak percaya pada bidang ini.",
        ],
      },
      {
        heading: "Kumpulan murah: suis dan penderia",
        paragraphs: [
          "Kapasitor: RM 180–230. Ia memulakan kompressor dan motor kipas, dan apabila ia rosak kompressor berdengung, memutuskan pemutus atau tidak berbuat apa-apa — yang kelihatan sama seperti kompressor tersekat. Ia perkara pertama yang patut diuji pada mana-mana panggilan \"kompressor mati\".",
          "Kontaktor: RM 180–250. Relay: RM 150–200. Kedua-duanya suis, dan kedua-duanya gagal dengan tidak menyalurkan kuasa. Unit tanpa kuasa pada kompressor dengan papan yang sihat biasanya mempunyai salah satunya di antaranya.",
          "Termistor: RM 150–200. Ia membaca suhu, dan yang rosak membuatkan unit berkelakuan pelik dan bukan berhenti — kitaran pendek, suhu tetapan yang tidak pernah dicapai, paparan yang tidak sepadan dengan bilik.",
          "Isolator: RM 150–280. Suis di dinding. Jika unit mati sepenuhnya dan pemutus elok, inilah bahagian yang tiada siapa periksa sehingga terakhir.",
        ],
      },
      {
        heading: "Kumpulan mahal: motor dan bilah",
        paragraphs: [
          "Motor kipas dalaman dan motor kipas luaran: RM 550–1,050 setiap satu. Motor blower, iaitu yang di dalam unit dalaman yang menggerakkan udara melintasi gegelung, ialah RM 350–500. Bilah kipas: RM 150–350.",
          "Inilah baris yang menentukan sama ada pembaikan berbaloi. Motor kipas pada hujung atas julatnya pada unit dua belas tahun selalunya separuh nilai mesin, dan di situlah penggantian mula masuk akal — bukan kerana bahagian itu mahal sendiri, tetapi kerana apa lagi yang tua di sekelilingnya.",
          "Bearing yang bising ialah punca biasa, dan ia menjadi lebih teruk perlahan-lahan: gemuruh yang muncul pada tahun ketiga hayat motor kipas ialah motor yang akan rosak, dan cucian yang membuang beban habuk tidak seimbang pada blower kadangkala melambatkannya satu musim dan bukan membaikinya.",
        ],
      },
      {
        heading: "Air dan refrigeran",
        paragraphs: [
          "Pam saliran: RM 350–550, ditambah RM 400 untuk memasangnya di tempat yang tiada. Ini bahagian yang mengotorkan siling, dan yang paling dahulu ditemui pemilik cassette.",
          "Kompressor: RM 450–800. Ia baris bahagian tunggal terbesar dan paling jarang menjadi kerosakan sebenar, kerana kapasitor, kontaktor dan papan semuanya berada di hadapannya.",
          "Pembaikan kebocoran refrigeran bermula RM 180 untuk kebocoran tembaga kecil yang boleh dicapai dan RM 300 untuk besar, dengan cas semula selepasnya pada RM 3 per PSI untuk R32 dan R410A, RM 2.50 untuk R22. Gas bukan bahagian dan tidak patut dijual sebagai bahagian.",
        ],
        table: {
          head: ["Apa yang anda perasan", "Bahagian biasanya bersalah", "Harga diterbitkan", "Pemeriksaan yang datang dahulu"],
          rows: [
            ["Berdengung, memutuskan pemutus, atau tidak mula", "Kapasitor", "RM 180–230", "Uji kapasitor sebelum menghukum kompressor"],
            ["Tiada kuasa sampai ke kompressor", "Kontaktor atau relay", "RM 180–250 / RM 150–200", "Pastikan papan mengarahkannya"],
            ["Kitaran pendek, suhu tetapan tidak tercapai", "Termistor", "RM 150–200", "Penapis, aliran udara, kemudian penderia"],
            ["Mati sepenuhnya, pemutus elok", "Isolator", "RM 150–280", "Sahkan bekalan pada isolator"],
            ["Gemeruh atau decit dari unit dalaman", "Blower atau motor kipas", "RM 350–500 / RM 550–1,050", "Cuci blower — roda tidak seimbang juga bergemuruh"],
            ["Aliran udara lemah, motor berpusing perlahan", "Motor kipas dalaman", "RM 550–1,050", "Penapis dan gegelung dahulu"],
            ["Kipas luar tidak berpusing, kompressor panas", "Motor kipas luaran", "RM 550–1,050", "Kapasitor untuk kipas itu"],
            ["Air menembusi papan siling", "Pam saliran", "RM 350–550 ganti, RM 400 pasang", "Sahkan saliran lapang sebelum pam"],
            ["Tiada penyejukan, selebihnya normal", "Kompressor atau cas", "RM 450–800 ditambah gas", "Tekanan dan arus"],
          ],
        },
      },
      {
        heading: "Mengapa gejala sama boleh jadi dua baris berbeza RM 400",
        paragraphs: [
          "Gemeruh dari unit dalaman boleh jadi roda blower kotor (cucian, RM 160–250) atau bearing motor blower yang hampir rosak (RM 350–500, ditambah cucian jika roda perlu dikeluarkan). Kapasitor dan kompressor menghasilkan dengung yang sama. Saliran tersumbat dan pam rosak sama-sama meletakkan air di tempat yang salah.",
          "Urutan pemeriksaan kerana itu menjadi keseluruhan hujah untuk lawatan diagnostik: bukan bahagiannya tidak diketahui, tetapi urutannya penting. Menguji blower sebelum mengganti motor, atau kapasitor sebelum kompressor, ialah perbezaan antara invois yang wajar dan yang mahal.",
          "Kami juga akan memberitahu apabila bahagian tidak berbaloi dipasang. Motor kipas luaran RM 1,050 pada mesin dengan casis berkarat dan papan yang hampir rosak ialah wang yang lebih baik dibelanjakan pada baris pemasangan — RM 360–460 untuk unit dinding — daripada menghidupkan mesin letih untuk lapan belas bulan lagi.",
        ],
      },
      {
        heading: "Apa yang kami tidak akan buat dengan bahagian",
        paragraphs: [
          "Kami tidak akan memasang bahagian universal tanpa menyatakannya. Papan universal RM 350–550 ialah pilihan yang sah dan papan OEM RM 550–1,000 lebih baik; sama ada apa pun, invois menamakan yang mana satu dipasang.",
          "Kami tidak akan membawa bahagian lama pergi melainkan anda mahu. Ia hak milik anda, dan bukti paling mudah bahawa bahagian telah diganti ialah bahagian itu.",
          "Dan kami tidak akan menyebut harga bahagian daripada penerangan. Jika gejalanya boleh jadi kapasitor atau motor, kami sebut kedua-duanya dan harganya, dan lawatan yang menentukan yang mana satu.",
        ],
      },
    ],
    zh: [
      {
        heading: "零件有价格；症状没有成因",
        paragraphs: [
          "这份清单之所以存在，是因为维修发票的两半是不同的信息。电容的价格是一个公布的行 —— 每一次都是 RM 180–230。坏的是哪个零件，是一次测量，只能在机器上做。",
          "所以诚实的对话形状是：每个零件多少钱、您的症状通常指向什么、以及换件之前该做哪个检查。检查上门 RM 120，电路板或进阶电路 RM 150，变频系统 RM 180 —— 当天修好，这笔费用就并进维修。",
          "我们不会做的，是电话里点一个零件然后直接下单。RM 950 的风扇马达换上去、而真正坏的是 RM 200 的电容，就是这么发生的；之后那张发票，就是让人不信任这个行业的东西。",
        ],
      },
      {
        heading: "便宜的一组：开关与传感",
        paragraphs: [
          "电容：RM 180–230。它负责启动压缩机和风扇马达；坏掉时压缩机嗡嗡响、跳闸，或者毫无反应 —— 看起来和卡死的压缩机一模一样。任何「压缩机死了」的来电，第一个该测的就是它。",
          "接触器：RM 180–250。继电器：RM 150–200。两者都是开关，坏的方式都是不通电。压缩机没电、而电路板正常，中间通常就是这两个之一。",
          "热敏电阻：RM 150–200。它测温；坏掉后机器行为怪而不是停摆 —— 频繁启停、永远到不了设定温度、显示和房间对不上。",
          "隔离开关：RM 150–280。墙上那个开关。如果机器完全没反应、电闸又是好的，这就是那个大家最后才查的零件。",
        ],
      },
      {
        heading: "贵的一组：马达与风叶",
        paragraphs: [
          "室内风扇马达和室外风扇马达：各 RM 550–1,050。风轮马达（室内机里推动空气过盘管的那只）RM 350–500。风叶：RM 150–350。",
          "这几行决定一次维修值不值得做。一台十二年的机器，风扇马达取到区间上端，往往就是半台机器的钱 —— 替换从这时开始合理，不是因为零件本身贵，而是因为周围其它东西也老了。",
          "轴承响是常见成因，而且是慢慢变坏的：马达第三年出现的隆隆声，就是一只会坏的马达；清洗去掉风轮上不平衡的积灰，有时只是把它往后推一个季节，而不是治好它。",
        ],
      },
      {
        heading: "水与冷媒",
        paragraphs: [
          "排水泵：RM 350–550，原本没有泵的话再加 RM 400 安装。这是弄脏天花板的那个零件，也是天花机业主最先遇到的。",
          "压缩机：RM 450–800。它是最大的单件行，却是最不常真正坏的那个 —— 因为电容、接触器和电路板都排在它前面。",
          "冷媒泄漏维修，铜管小漏可够到 RM 180 起、大漏 RM 300 起，之后重新充注 R32 与 R410A 每 PSI RM 3、R22 每 PSI RM 2.50。冷媒不是零件，也不该当零件卖。",
        ],
        table: {
          head: ["您注意到的", "通常负责的零件", "公布价格", "先做的检查"],
          rows: [
            ["嗡嗡响、跳闸、或者起不来", "电容", "RM 180–230", "判压缩机之前先测电容"],
            ["电没送到压缩机", "接触器或继电器", "RM 180–250 / RM 150–200", "确认电路板有没有下指令"],
            ["频繁启停、到不了设定温度", "热敏电阻", "RM 150–200", "滤网、风量，然后才是传感器"],
            ["完全没反应，电闸正常", "隔离开关", "RM 150–280", "在开关处确认有电"],
            ["室内机发出隆隆或尖叫", "风轮或风扇马达", "RM 350–500 / RM 550–1,050", "先洗风轮 —— 不平衡的风轮也会轰"],
            ["风量弱、马达转得慢", "室内风扇马达", "RM 550–1,050", "先看滤网和盘管"],
            ["室外风扇不转、压缩机很烫", "室外风扇马达", "RM 550–1,050", "先看那只风扇的电容"],
            ["水穿过天花板", "排水泵", "换 RM 350–550，装 RM 400", "换泵之前先确认排水是通的"],
            ["不冷，其它都正常", "压缩机或冷媒量", "RM 450–800 加冷媒", "压力和电流"],
          ],
        },
      },
      {
        heading: "为什么同一个症状会是相差 RM 400 的两行",
        paragraphs: [
          "室内机的隆隆声，可能是风轮脏了（一次清洗，RM 160–250），也可能是风轮马达的轴承在坏（RM 350–500，如果风轮本来就要拆下来，还得加清洗）。电容和压缩机会发出同一种嗡嗡声。排水堵和泵坏，都会把水放到不该在的地方。",
          "所以检查的顺序，就是那次检查上门全部的论点：不是零件不明，而是顺序要紧。先测风轮再换马达、先测电容再换压缩机，是一张公道的发票和一张昂贵的发票之间的差别。",
          "我们也会告诉您，什么时候这个零件不值得装。一台机壳锈了、板也在撑的机器，换一只 RM 1,050 的室外风扇马达，那笔钱花在安装上更值 —— 壁挂机 RM 360–460 —— 而不是让一台累了的机器再撑十八个月。",
        ],
      },
      {
        heading: "在零件上我们不会做的事",
        paragraphs: [
          "装通用件而不说明。通用板 RM 350–550 是正当选择，原厂板 RM 550–1,000 是更好的选择；不论哪种，发票上都会写明装的是哪一种。",
          "不会把旧件带走，除非您要。那是您的东西，而「零件真的换了」最直接的证明，就是那个零件。",
          "也不会凭一句描述给零件报价。如果症状可能是电容也可能是马达，我们两个都说、都报，由那次上门决定是哪一个。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why can a fan motor cost more than a compressor repair?",
        answer:
          "It cannot on our list — a fan motor is RM 550–1,050 and a compressor repair is RM 450–800 — but a motor on a twelve-year-old unit is often half the value of the machine, which is why the motor is the row that most often turns a repair into a replacement.",
      },
      {
        question: "Is the diagnostic fee deducted from the repair?",
        answer:
          "Yes, when the fault is fixed on the same visit. RM 120 for a general fault, RM 150 for a PCB or advanced electrical fault, RM 180 for an inverter system.",
      },
      {
        question: "Can I buy the part myself and have you fit it?",
        answer:
          "We would rather supply and fit it, because a part we did not supply is a part we cannot warrant. If you already have the correct OEM part, tell us the model and we will say on the phone whether we will fit it.",
      },
      {
        question: "Do you keep the old part?",
        answer:
          "No. The old part is yours; we leave it with you unless you ask us to dispose of it. It is also the simplest evidence that the part on the invoice is the part that came out.",
      },
      {
        question: "What if the part is discontinued?",
        answer:
          "Then the choice is a universal replacement at RM 350–550, or a repair of the existing board at RM 250–650, or a new unit. We will say which of those we would take on that machine rather than leaving you to guess.",
      },
    ],
    ms: [
      {
        question: "Mengapa motor kipas boleh berharga lebih daripada pembaikan kompressor?",
        answer:
          "Ia tidak boleh dalam senarai kami — motor kipas RM 550–1,050 dan pembaikan kompressor RM 450–800 — tetapi motor pada unit dua belas tahun selalunya separuh nilai mesin, sebab itulah motor ialah baris yang paling kerap menukar pembaikan menjadi penggantian.",
      },
      {
        question: "Adakah bayaran diagnostik ditolak daripada pembaikan?",
        answer:
          "Ya, apabila kerosakan dibaiki pada lawatan yang sama. RM 120 untuk kerosakan umum, RM 150 untuk PCB atau elektrik lanjutan, RM 180 untuk sistem inverter.",
      },
      {
        question: "Boleh saya beli bahagian sendiri dan anda pasangkan?",
        answer:
          "Kami lebih suka membekal dan memasangnya, kerana bahagian yang kami tidak bekalkan ialah bahagian yang kami tidak boleh jamin. Jika anda sudah ada bahagian OEM yang betul, beritahu model dan kami akan beritahu di telefon sama ada kami akan memasangnya.",
      },
      {
        question: "Adakah anda menyimpan bahagian lama?",
        answer:
          "Tidak. Bahagian lama itu milik anda; kami biarkan dengan anda melainkan anda minta kami buang. Ia juga bukti paling mudah bahawa bahagian pada invois ialah bahagian yang dikeluarkan.",
      },
      {
        question: "Bagaimana jika bahagian itu tidak lagi dikeluarkan?",
        answer:
          "Maka pilihannya ialah penggantian universal pada RM 350–550, atau pembaikan papan sedia ada pada RM 250–650, atau unit baharu. Kami akan beritahu yang mana satu kami akan ambil pada mesin itu dan bukan membiarkan anda meneka.",
      },
    ],
    zh: [
      {
        question: "风扇马达为什么可能比修压缩机还贵？",
        answer:
          "在我们的价目里不会 —— 风扇马达 RM 550–1,050，压缩机维修 RM 450–800 —— 但一台十二年的机器换马达，往往就是半台机器的钱；所以马达这一行，最常把「修」变成「换」。",
      },
      {
        question: "检查费会从维修费里扣吗？",
        answer:
          "当天修好就扣。一般故障 RM 120、电路板或进阶电路 RM 150、变频系统 RM 180。",
      },
      {
        question: "我自己买零件，你们装，可以吗？",
        answer:
          "我们更愿意自供自装，因为不是我们供的件，我们没法保。如果您手上已经有正确的原厂件，把型号告诉我们，电话里就能说装不装。",
      },
      {
        question: "旧零件你们会留下吗？",
        answer:
          "不会。旧件是您的，除非您要我们处理掉，否则就留给您。它也是「发票上的零件就是拆下来的那个」最简单的证明。",
      },
      {
        question: "零件停产了怎么办？",
        answer:
          "那就三选一：RM 350–550 的通用件替换、RM 250–650 修现有电路板，或者换新机。我们会说在这台机器上我们会选哪个，而不是让您去猜。",
      },
    ],
  },
  related: {
    services: ["repair", "chemicalWash"],
    problems: ["pcb", "compressor", "noisy"],
    posts: ["pcb-repair-vs-replace", "capacitor-vs-compressor-failure", "compressor-repair-vs-new-unit"],
  },
};

export default post;
