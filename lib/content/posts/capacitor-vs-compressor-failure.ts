import type { BlogPost } from "@/lib/content/types";

/**
 * Capacitor versus compressor: the cheapest part in the outdoor unit and the
 * most expensive assumption in the trade. Prices from the approved list.
 */
const post: BlogPost = {
  slug: "capacitor-vs-compressor-failure",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Dead aircond? It is usually a RM 180 capacitor, not a RM 800 compressor",
    ms: "Aircond mati? Biasanya kapasitor RM 180, bukan kompresor RM 800",
    zh: "空调不制冷？多半是 RM 180 的电容，不是 RM 800 的压缩机",
  },
  excerpt: {
    en: "A failed capacitor stops the compressor and the fan from starting, and from inside the room it looks exactly like a dead compressor. The order the two are checked in decides what you pay.",
    ms: "Kapasitor yang gagal menghalang kompresor dan kipas daripada bermula, dan dari dalam bilik ia kelihatan sama seperti kompresor mati. Urutan pemeriksaan keduanya menentukan apa yang anda bayar.",
    zh: "电容坏了，压缩机和风扇都起不动；从房间里看，跟压缩机死了几乎没有区别。先查哪一个，决定了您付多少钱。",
  },
  differentiator: {
    en: "The not-cooling page ranks the causes and the tripping page covers the breaker. This one is about a single fork in the diagnosis: the outdoor unit will not run, and there are two very different bills waiting on the other side of it — a part that costs RM 180–230, or a repair that starts at RM 450.",
    ms: "Halaman tidak-sejuk menyusun puncanya dan halaman trip meliputi pemutus litar. Yang ini tentang satu cabang dalam diagnosis: unit luar tidak mahu berjalan, dan ada dua bil sangat berbeza menanti di seberangnya — alat ganti RM 180–230, atau pembaikan bermula RM 450.",
    zh: "不冷那篇排的是原因，跳闸那篇讲的是断路器。这一篇讲诊断里的一道岔口：室外机不转，而岔口那边等着两张完全不同的单 —— 一个 RM 180–230 的零件，或者一项 RM 450 起的维修。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/capacitor-vs-compressor-failure.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An open outdoor unit electrical cover showing a cylindrical run capacitor beside the contactor, with a multimeter probe touching its terminals",
      ms: "Penutup elektrik unit luar yang terbuka menunjukkan kapasitor silinder di sebelah kontaktor, dengan probe multimeter menyentuh terminalnya",
      zh: "打开室外机电气盖，接触器旁边是一只圆柱形运转电容，万用表表笔搭在它的接线端上",
    },
  },
  body: {
    en: [
      {
        heading: "The symptom that looks the same from both sides",
        paragraphs: [
          "The room stops cooling. The indoor unit is running, the display is on, the louvre is open, and the air coming out is room temperature. Outside, the outdoor unit is either silent or humming for a few seconds and then clicking off.",
          "From the room, that is one symptom. From the outdoor unit, it is three or four different faults with very different prices, and the two most common ones sit at opposite ends of the list. A run capacitor that has lost its capacitance cannot start the compressor or the fan motor, so nothing turns and the unit protects itself. A compressor that has failed internally shows almost exactly the same thing from the outside.",
          "The difference is a measurement, not an opinion. A capacitor has a printed rating — say 25 µF — and a technician with a capacitance meter can read what it actually holds in under a minute. If it reads 8 µF, the part is finished and the compressor was never the problem.",
        ],
        bullets: [
          "Capacitor replacement on our list: RM 180–230 per job.",
          "Contactor replacement: RM 180–250 · relay: RM 150–200 · isolator: RM 150–280.",
          "Compressor repair: RM 450–800 per job, before any refrigerant or pipe work.",
          "Diagnosis: no-cooling RM 120 · advanced electrical RM 150 · inverter system RM 180.",
        ],
      },
      {
        heading: "Why the cheap part fails first",
        paragraphs: [
          "A run capacitor is an electrolytic component sitting in the hottest part of the machine, in a casing that bakes in the afternoon sun. Its job is to give the motor the phase shift it needs to start and to keep running efficiently. Heat, voltage spikes and age all reduce its capacitance, and it degrades slowly before it fails outright.",
          "That slow degradation is why a failing capacitor is often felt before it is diagnosed: the unit struggles to start on a hot afternoon, the outdoor fan turns slowly, the lights flicker when the compressor kicks in, or the unit trips the breaker after running for a while. Those are all symptoms of a motor working against a weak start, not of a dead compressor.",
          "The consequence for a customer is simple: when the outdoor unit will not run, the cheap parts should be tested first, because they fail more often and cost a fraction. A technician who names a compressor before measuring a capacitor has skipped the step that decides the invoice.",
        ],
      },
      {
        heading: "What a proper diagnosis looks like on site",
        paragraphs: [
          "It takes minutes and it is all measurable. The technician isolates the supply, opens the electrical cover, and starts with the capacitor: read the printed rating, discharge it, measure it. Then the contactor — is it pulling in, are the contacts burnt, is the coil open? Then the windings of the compressor and the fan motor, and the supply voltage at the unit.",
          "Only after those readings does the compressor become a suspect, and even then the next step is not replacement. It is checking the start circuit, the thermal overload, and the pressures once the machine is running. A compressor that is genuinely seized or shorted to earth is a much rarer finding than a capacitor at a third of its rated value.",
          "This is also why we price a diagnosis separately. RM 120 for a no-cooling diagnosis or RM 150 for advanced electrical work is what pays for the readings; it is not a fee for guessing, and it is credited against the repair in the quotation you receive.",
        ],
      },
      {
        heading: "Where the expensive answer is genuinely right",
        paragraphs: [
          "Sometimes the compressor is the fault. The honest signs are specific rather than atmospheric: the windings read open or short to earth, the machine trips the breaker instantly rather than after a few seconds, or it runs but cannot build pressure at all. Those are compressor findings, and on a machine over about ten years old the arithmetic usually points at replacement rather than repair — compressor repair is RM 450–800, and the unit it is going into is already old.",
          "The other genuinely expensive path is the inverter board. On an inverter unit, a board that has failed will not drive the compressor, and the outdoor fan may still run — which makes it look like a compressor problem to anyone who has not measured. Inverter board replacement is RM 650–1,500 on our list, with diagnosis at RM 180. That is the third candidate, and it is worth naming so that nobody assumes the cheapest answer is always the right one.",
        ],
        table: {
          head: ["What you see", "Most likely", "Cost on our list"],
          rows: [
            ["Outdoor fan humming, not turning; compressor silent", "Run capacitor", "RM 180–230"],
            ["Unit starts, then trips after a few minutes", "Capacitor, contactor or supply", "RM 180–250 · diagnosis RM 150"],
            ["Contactor clicks but nothing happens", "Contactor contacts or compressor windings", "RM 180–250, then measurement"],
            ["Outdoor fan runs, compressor does not, unit is an inverter", "Inverter board", "RM 650–1,500 · diagnosis RM 180"],
            ["Trips the breaker instantly, windings shorted", "Compressor", "RM 450–800, or a new unit"],
            ["Lights dim when the compressor starts", "Capacitor or supply voltage", "RM 180–230 · diagnosis RM 150"],
          ],
        },
      },
      {
        heading: "What to ask before anyone quotes a compressor",
        paragraphs: [
          "The sentence to listen for is not the price, it is the order. A diagnosis that begins with a measurement of the capacitor and the contactor is a diagnosis. One that begins with a recommendation is a quote looking for a reason.",
        ],
        bullets: [
          "What did the capacitor measure against its printed rating?",
          "What did the compressor windings read, and was the reading taken cold?",
          "Was the supply voltage checked at the unit, not at the socket?",
          "Is the diagnosis fee credited against the repair, in writing?",
          "If the compressor is the finding, what is the unit's age — and would a repair be better than a replacement?",
        ],
      },
    ],
    ms: [
      {
        heading: "Gejala yang kelihatan sama dari kedua-dua belah",
        paragraphs: [
          "Bilik berhenti sejuk. Unit dalam berjalan, paparan hidup, louvre terbuka, dan udara yang keluar bersuhu bilik. Di luar, unit luar sama ada senyap atau berdengung beberapa saat kemudian berklik mati.",
          "Dari bilik, itu satu gejala. Dari unit luar, ia tiga atau empat kerosakan berbeza dengan harga sangat berbeza, dan dua yang paling biasa berada di hujung bertentangan senarai. Kapasitor larian yang hilang kapasitansinya tidak dapat memulakan kompresor atau motor kipas, jadi tiada yang berputar dan unit melindungi dirinya. Kompresor yang gagal dalamannya menunjukkan hampir perkara yang sama dari luar.",
          "Bezanya ialah ukuran, bukan pendapat. Kapasitor ada penarafan tercetak — katakan 25 µF — dan juruteknik dengan meter kapasitans boleh membaca apa yang sebenarnya dipegangnya dalam kurang seminit. Jika ia membaca 8 µF, alat itu sudah tamat dan kompresor tidak pernah menjadi masalahnya.",
        ],
        bullets: [
          "Penggantian kapasitor dalam senarai kami: RM 180–230 setiap kerja.",
          "Penggantian kontaktor: RM 180–250 · relay: RM 150–200 · isolator: RM 150–280.",
          "Pembaikan kompresor: RM 450–800 setiap kerja, sebelum sebarang kerja gas atau paip.",
          "Diagnosis: tiada penyejukan RM 120 · elektrik lanjutan RM 150 · sistem inverter RM 180.",
        ],
      },
      {
        heading: "Mengapa bahagian murah gagal dahulu",
        paragraphs: [
          "Kapasitor larian ialah komponen elektrolitik yang duduk di bahagian paling panas mesin, dalam selongsong yang dipanggang matahari petang. Tugasnya memberi motor fasa yang diperlukan untuk bermula dan kekal cekap semasa berjalan. Haba, lonjakan voltan dan usia semuanya mengurangkan kapasitansinya, dan ia merosot perlahan sebelum gagal sepenuhnya.",
          "Kemerosotan perlahan itulah sebabnya kapasitor yang hampir gagal sering dirasai sebelum didiagnosis: unit susah dihidupkan pada petang panas, kipas luar berpusing perlahan, lampu berkelip apabila kompresor mula, atau unit trip pemutus selepas berjalan seketika. Semua itu gejala motor yang bekerja melawan mula yang lemah, bukan kompresor mati.",
          "Kesannya kepada pelanggan mudah: apabila unit luar tidak mahu berjalan, alat ganti murah patut diuji dahulu, kerana ia lebih kerap gagal dan kosnya sebahagian kecil. Juruteknik yang menyebut kompresor sebelum mengukur kapasitor telah melangkau langkah yang menentukan invois.",
        ],
      },
      {
        heading: "Bagaimana diagnosis yang betul kelihatan di tapak",
        paragraphs: [
          "Ia mengambil beberapa minit dan semuanya boleh diukur. Juruteknik memutuskan bekalan, membuka penutup elektrik, dan bermula dengan kapasitor: baca penarafan tercetak, nyahcas, ukur. Kemudian kontaktor — adakah ia menarik, adakah sesentuhnya terbakar, adakah gegelungnya terbuka? Kemudian belitan kompresor dan motor kipas, serta voltan bekalan di unit.",
          "Hanya selepas bacaan itu kompresor menjadi suspek, dan walaupun begitu langkah seterusnya bukan penggantian. Ia memeriksa litar mula, beban haba berlebih, dan tekanan setelah mesin berjalan. Kompresor yang benar-benar tersekat atau terpintas ke bumi lebih jarang ditemui daripada kapasitor pada satu pertiga nilai penarafannya.",
          "Sebab itu kami mengenakan bayaran diagnosis secara berasingan. RM 120 untuk diagnosis tiada penyejukan atau RM 150 untuk kerja elektrik lanjutan ialah bayaran untuk bacaan; ia bukan fi untuk meneka, dan ia dikreditkan terhadap pembaikan dalam sebut harga yang anda terima.",
        ],
      },
      {
        heading: "Bila jawapan mahal itu memang betul",
        paragraphs: [
          "Kadangkala kompresor memang kerosakannya. Tanda jujurnya khusus, bukan kabur: belitan terbaca terbuka atau terpintas ke bumi, mesin trip pemutus serta-merta dan bukan selepas beberapa saat, atau ia berjalan tetapi tidak dapat membina tekanan langsung. Itu penemuan kompresor, dan pada mesin berusia lebih kira-kira sepuluh tahun kiraannya biasanya menunjuk ke penggantian dan bukan pembaikan — pembaikan kompresor RM 450–800, dan unit yang menerimanya sudah tua.",
          "Laluan mahal yang satu lagi benar-benar ialah papan inverter. Pada unit inverter, papan yang gagal tidak akan memacu kompresor, dan kipas luar mungkin masih berjalan — yang menjadikannya kelihatan seperti masalah kompresor kepada sesiapa yang belum mengukur. Penggantian papan inverter RM 650–1,500 dalam senarai kami, dengan diagnosis RM 180. Itulah calon ketiga, dan ia wajar dinamakan supaya tiada siapa menganggap jawapan termurah sentiasa betul.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Paling mungkin", "Kos dalam senarai kami"],
          rows: [
            ["Kipas luar berdengung, tidak berputar; kompresor senyap", "Kapasitor larian", "RM 180–230"],
            ["Unit mula, kemudian trip selepas beberapa minit", "Kapasitor, kontaktor atau bekalan", "RM 180–250 · diagnosis RM 150"],
            ["Kontaktor berklik tetapi tiada apa berlaku", "Sesentuh kontaktor atau belitan kompresor", "RM 180–250, kemudian ukuran"],
            ["Kipas luar berjalan, kompresor tidak, unit inverter", "Papan inverter", "RM 650–1,500 · diagnosis RM 180"],
            ["Trip pemutus serta-merta, belitan terpintas", "Kompresor", "RM 450–800, atau unit baharu"],
            ["Lampu malap apabila kompresor mula", "Kapasitor atau voltan bekalan", "RM 180–230 · diagnosis RM 150"],
          ],
        },
      },
      {
        heading: "Apa perlu ditanya sebelum sesiapa menyebut harga kompresor",
        paragraphs: [
          "Ayat yang perlu didengar bukan harganya, tetapi urutannya. Diagnosis yang bermula dengan ukuran kapasitor dan kontaktor ialah diagnosis. Yang bermula dengan cadangan ialah sebut harga yang mencari alasan.",
        ],
        bullets: [
          "Apa bacaan kapasitor berbanding penarafan tercetaknya?",
          "Apa bacaan belitan kompresor, dan adakah bacaan diambil dalam keadaan sejuk?",
          "Adakah voltan bekalan diperiksa di unit, bukan di soket?",
          "Adakah fi diagnosis dikreditkan terhadap pembaikan, secara bertulis?",
          "Jika kompresor penemuannya, berapa usia unit itu — dan adakah pembaikan lebih baik daripada penggantian?",
        ],
      },
    ],
    zh: [
      {
        heading: "从两边看都一样的症状",
        paragraphs: [
          "房间不冷了。室内机在转、显示屏亮着、导风板开着，吹出来的风是室温。外面，室外机要么一点声音没有，要么响几秒、咔一声停掉。",
          "从房间里看，这是一个症状。从室外机看，这是三四个完全不同的故障、价钱也完全不同，而最常见的两个正好在价目表的两头。运转电容失容，压缩机和风扇马达都起不动，所以什么都不转、机器自我保护；压缩机内部坏了，从外面看几乎一模一样。",
          "区别是测量，不是看法。电容上有印着的容量 —— 比如 25 µF —— 技师拿电容表一分钟就能读出它实际还有多少。读出来 8 µF，就是这个零件完了，压缩机从头到尾都不是问题。",
        ],
        bullets: [
          "我们表上换电容：每个工程 RM 180–230。",
          "换接触器：RM 180–250 · 继电器：RM 150–200 · 隔离开关：RM 150–280。",
          "压缩机维修：每个工程 RM 450–800，还没算冷媒和管路。",
          "诊断：不冷 RM 120 · 进阶电气 RM 150 · 变频系统 RM 180。",
        ],
      },
      {
        heading: "为什么先坏的是便宜那个",
        paragraphs: [
          "运转电容是电解元件，装在机器最热的位置，机壳在下午的太阳下烤着。它的工作是给马达起动和运行所需的相位。热、电压尖峰和年份都会让容量变小，它是慢慢衰减，然后才彻底坏。",
          "正因为它慢慢衰减，很多人在被诊断出来之前已经「感觉到」了：热天的下午特别难启动、室外风扇转得慢、压缩机一起来灯会暗一下、跑一阵就跳闸。这些都是马达顶着虚弱的起动在工作，不是压缩机死了。",
          "对客人的结论很简单：室外机不转，便宜的零件要先测 —— 因为它们坏得更频繁，价钱只是零头。还没量电容就说出「压缩机」的技师，跳过的正是决定这张单的那一步。",
        ],
      },
      {
        heading: "现场一个像样的诊断长什么样",
        paragraphs: [
          "只要几分钟，而且全是可测的。技师断电、打开电气盖，从电容开始：读印着的容量、放电、测量。然后接触器 —— 吸不吸、触点烧没烧、线圈通不通；再然后压缩机和风扇马达的绕组，以及机器处的供电电压。",
          "只有这些读数都做完，压缩机才成为嫌疑对象；就算成了嫌疑，下一步也不是换。是查启动回路、查过热保护、等机器转起来再查压力。真正卡死或对地短路的压缩机，比一个只剩额定值三分之一的电容少见得多。",
          "这也是我们把诊断单列的原因。不冷诊断 RM 120、进阶电气 RM 150，收的是那些读数的钱；不是猜的钱，而且会在您收到的报价里抵扣维修费。",
        ],
      },
      {
        heading: "什么时候贵的那个答案确实是对的",
        paragraphs: [
          "有时候真是压缩机。诚实的那几个迹象很具体，不是气氛：绕组读出来开路或对地短路、一上电瞬间跳闸而不是几秒后跳、或者能转但完全建立不了压力。这些是压缩机的结论；而一台超过十年的机器，账通常指向换机而不是修 —— 压缩机维修 RM 450–800，而它要装进去的那台机器本来就老了。",
          "另一条真正贵的路是变频板。变频机上，板子坏了驱动不了压缩机，室外风扇却可能照转 —— 对没量过的人来说，这看起来就是压缩机的问题。我们表上变频板更换 RM 650–1,500，诊断 RM 180。这是第三个候选，值得点名，免得有人以为最便宜的答案永远是对的。",
        ],
        table: {
          head: ["您看到的现象", "最可能", "我们表上的价钱"],
          rows: [
            ["室外风扇嗡嗡不转；压缩机没声", "运转电容", "RM 180–230"],
            ["开机正常，几分钟后跳闸", "电容、接触器或供电", "RM 180–250 · 诊断 RM 150"],
            ["接触器咔一声但什么都没发生", "接触器触点或压缩机绕组", "RM 180–250，之后靠测量"],
            ["室外风扇转、压缩机不动，是变频机", "变频板", "RM 650–1,500 · 诊断 RM 180"],
            ["一上电就跳闸，绕组短路", "压缩机", "RM 450–800，或者换机"],
            ["压缩机启动时灯变暗", "电容或供电电压", "RM 180–230 · 诊断 RM 150"],
          ],
        },
      },
      {
        heading: "有人报压缩机之前，该问什么",
        paragraphs: [
          "要听的不是价钱，是顺序。从量电容和接触器开始的诊断，叫诊断；从「建议更换」开始的，是一份在找理由的报价。",
        ],
        bullets: [
          "电容量出来是多少，对印着的额定值是多少？",
          "压缩机绕组读数是多少，是冷态测的吗？",
          "供电电压是在机器上量的，还是只量了插座？",
          "诊断费会在维修里抵扣吗，写进报价了吗？",
          "如果结论是压缩机，这台机器几年了 —— 修划算还是换划算？",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How do I know it is the capacitor and not the compressor?",
        answer: "You cannot tell from the room, and neither can a technician without a meter. The capacitor has a printed rating, and measuring it takes under a minute. If it reads far below its rating, the part is the fault. Compressor windings are measured the same way, which is why the diagnosis starts with readings rather than a recommendation.",
      },
      {
        question: "How much is a capacitor replacement?",
        answer: "RM 180–230 per job on our list, for a standard run capacitor. A contactor is RM 180–250, a relay RM 150–200 and an isolator RM 150–280. Diagnosis is RM 120 for a no-cooling call or RM 150 for advanced electrical work, credited against the repair.",
      },
      {
        question: "Why does my aircond trip the breaker instead of just not cooling?",
        answer: "A weak capacitor, a failing contactor or a supply problem can all cause a trip after the unit has run for a while. An instant trip on start-up is more often a shorted compressor or a supply fault. The breaker is telling you the current is wrong, not which part is responsible — that is what the measurements are for.",
      },
      {
        question: "Can a bad capacitor damage the compressor?",
        answer: "Yes, over time. A motor starting against a weak capacitor draws a high current and runs hot, and that shortens the life of the windings. This is why replacing a degraded capacitor is cheaper than waiting: RM 180–230 now against a compressor repair at RM 450–800 later.",
      },
      {
        question: "The technician says the compressor is dead. Should I get a second opinion?",
        answer: "Ask what the windings read and what the capacitor measured. Any competent diagnosis can answer both, and those two numbers decide the conclusion. If nobody measured anything, a second opinion costs less than an unnecessary compressor.",
      },
    ],
    ms: [
      {
        question: "Bagaimana saya tahu ia kapasitor dan bukan kompresor?",
        answer: "Anda tidak boleh tahu dari dalam bilik, dan juruteknik pun tidak tanpa meter. Kapasitor ada penarafan tercetak, dan mengukurnya mengambil kurang seminit. Jika bacaannya jauh di bawah penarafan, alat itu kerosakannya. Belitan kompresor diukur cara yang sama, sebab itu diagnosis bermula dengan bacaan dan bukan cadangan.",
      },
      {
        question: "Berapa kos penggantian kapasitor?",
        answer: "RM 180–230 setiap kerja dalam senarai kami, untuk kapasitor larian standard. Kontaktor RM 180–250, relay RM 150–200 dan isolator RM 150–280. Diagnosis RM 120 untuk panggilan tiada penyejukan atau RM 150 untuk kerja elektrik lanjutan, dikreditkan terhadap pembaikan.",
      },
      {
        question: "Mengapa aircond saya trip pemutus dan bukan sekadar tidak sejuk?",
        answer: "Kapasitor lemah, kontaktor hampir gagal atau masalah bekalan boleh menyebabkan trip selepas unit berjalan seketika. Trip serta-merta ketika mula lebih kerap kompresor terpintas atau kerosakan bekalan. Pemutus memberitahu arusnya salah, bukan bahagian mana yang bertanggungjawab — itulah gunanya ukuran.",
      },
      {
        question: "Bolehkah kapasitor rosak merosakkan kompresor?",
        answer: "Boleh, lama-kelamaan. Motor yang bermula melawan kapasitor lemah menarik arus tinggi dan berjalan panas, dan itu memendekkan hayat belitannya. Sebab itu mengganti kapasitor yang merosot lebih murah daripada menunggu: RM 180–230 sekarang berbanding pembaikan kompresor RM 450–800 kemudian.",
      },
      {
        question: "Juruteknik kata kompresor sudah mati. Patutkah saya minta pendapat kedua?",
        answer: "Tanya apa bacaan belitan dan apa bacaan kapasitor. Diagnosis yang cekap boleh menjawab kedua-duanya, dan dua angka itu menentukan kesimpulannya. Jika tiada siapa mengukur apa-apa, pendapat kedua lebih murah daripada kompresor yang tidak perlu.",
      },
    ],
    zh: [
      {
        question: "怎么知道是电容还是压缩机？",
        answer: "在房间里看不出来，技师不用表也看不出来。电容上印着额定容量，量一下不到一分钟。读数远低于额定值，就是这个零件的问题。压缩机绕组也是同样的量法 —— 所以诊断从读数开始，不是从「建议更换」开始。",
      },
      {
        question: "换电容多少钱？",
        answer: "我们表上标准运转电容每个工程 RM 180–230。接触器 RM 180–250、继电器 RM 150–200、隔离开关 RM 150–280。诊断费：不冷 RM 120、进阶电气 RM 150，会在维修费里抵扣。",
      },
      {
        question: "为什么是跳闸，而不只是不冷？",
        answer: "电容虚弱、接触器快坏、供电有问题，都可能让机器跑一阵之后跳闸。一上电就瞬间跳，更常见的是压缩机短路或供电故障。断路器告诉您电流不对，它不会告诉您是谁的责任 —— 那要靠测量。",
      },
      {
        question: "电容坏了会伤压缩机吗？",
        answer: "时间久了会。马达顶着虚弱的电容起动，电流大、发热高，绕组寿命就短了。所以换掉一个衰减的电容比等它坏便宜：现在 RM 180–230，对以后压缩机维修 RM 450–800。",
      },
      {
        question: "技师说压缩机死了，要不要再找人看？",
        answer: "问他绕组读数是多少、电容量出来是多少。称职的诊断两样都答得出，而这两个数就决定结论。如果谁都没量过任何东西，找第二个人看，比换一台不该换的压缩机便宜。",
      },
    ],
  },
  related: {
    services: ["repair", "servicing", "maintenance"],
    problems: ["compressor", "notCooling", "outdoorNotRunning", "tripping"],
    posts: ["inverter-vs-non-inverter-aircond", "aircond-repair-or-replace"],
  },
};

export default post;
