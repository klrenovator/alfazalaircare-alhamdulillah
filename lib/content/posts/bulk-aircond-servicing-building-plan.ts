import type { BlogPost } from "@/lib/content/types";

/**
 * The commercial gap in the guide library: we explain the bulk *price*, and we
 * explain what a service visit contains, but nothing explained how a
 * sixty-unit job is actually run — access, lift bookings, tenant notices,
 * per-unit records. That is the part a building manager is judged on, and the
 * part that decides whether a quotation turns into a one-day job or a month of
 * return visits.
 *
 * Figures match `lib/pricing/bulk.ts` (50–99 tier: RM 96 / RM 128 on the
 * 1.0–1.5 HP band; 20–49: RM 102 / RM 136). If the ladder changes, this file
 * changes with it.
 */
const post: BlogPost = {
  slug: "bulk-aircond-servicing-building-plan",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "How to plan a whole-building air-cond service (60 units, three days)",
    ms: "Cara merancang servis aircond seluruh bangunan (60 unit, tiga hari)",
    zh: "整栋楼的空调保养怎么排（60 台，三天）",
  },
  excerpt: {
    en: "A 60-unit job is won at the door, not at the coil. The schedule, the tenant notice, and the per-unit record that makes the next visit cheaper.",
    ms: "Kerja 60 unit dimenangi di pintu, bukan di gegelung. Jadual, notis penyewa, dan rekod seunit yang menjadikan lawatan seterusnya lebih murah.",
    zh: "60 台的工程成败在门口，不在盘管：排期、住户通知，以及让下一次更便宜的单机记录。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/bulk-aircond-servicing-building-plan.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician with a clipboard standing in a condominium corridor beside a row of wall-mounted air-cond units",
      ms: "Juruteknik dengan papan klip berdiri di koridor kondominium di sebelah deretan unit aircond dinding",
      zh: "技师拿着记录板站在公寓走廊里，旁边是一排壁挂式空调",
    },
  },
  body: {
    en: [
      {
        heading: "A building job fails at the door, not at the panel",
        paragraphs: [
          "Every large servicing job we have watched go wrong went wrong in the same place: the corridor. Not the coil, not the gas charge, not the compressor. The ten minutes a technician stands outside a unit he cannot reach, because the tenant is at work, the key is at the guardhouse, and the lift booking starts at nine. Multiply that by sixty and the day is gone before the first panel is open.",
          "So a serious plan starts with access and works backwards to cleaning. The cleaning is the part we control. Access is the part that decides whether sixty units take one long day, three ordinary days, or come back next month — and it is almost entirely a decision the building makes before we arrive.",
        ],
      },
      {
        heading: "What sixty units cost, and why splitting the job costs more",
        paragraphs: [
          "Our quantity ladder is published rather than negotiated, which makes the arithmetic checkable. Sixty wall-mounted units on the 1.0–1.5 HP band fall in the 50–99 tier, which takes 20% off: RM 96 per unit for a normal service, RM 128 for a chemical wash. One visit for the whole building is RM 5,760; the same building's chemical wash is RM 7,680.",
          "Committees regularly propose splitting sixty units into three jobs of twenty to \"get the better rate\". It does the opposite. Twenty units sits one tier lower at 15% — RM 102 and RM 136 — so the same sixty units cost RM 6,120 instead of RM 5,760, with three mobilisations instead of one and three sets of records to reconcile at the end.",
        ],
        table: {
          head: ["Units", "Normal service", "Chemical wash", "60 units, normal", "60 units, wash"],
          rows: [
            ["20–49 per job", "RM 102", "RM 136", "3 jobs: RM 6,120", "3 jobs: RM 8,160"],
            ["50–99 per job", "RM 96", "RM 128", "1 job: RM 5,760", "1 job: RM 7,680"],
          ],
        },
      },
      {
        heading: "Three days on the whiteboard",
        paragraphs: [
          "A sixty-unit building — say a serviced residence with wall units in the bedrooms and cassettes in the common areas — is scheduled in three blocks, not one. Two days for the units that can be opened, one for the ones that could not, plus the cassette work that needs the ceiling panel off and a platform under it.",
          "The third day is not padding. It is the return list, and it is always longer than the committee expects: twelve or fifteen units on a typical first year. Booking it in advance is the difference between one orderly service and three separate trips, each with its own travel and its own argument about who was supposed to be home.",
        ],
        table: {
          head: ["Day", "Where", "Units", "What the building has to arrange"],
          rows: [
            ["Day 1", "Floors 1–8 and common areas", "22", "Keys at guardhouse, tenant notices posted"],
            ["Day 2", "Floors 9–16", "24", "Same, plus balcony access"],
            ["Day 3", "Return list and cassettes with ceiling access", "14", "Management present, platform or ladder"],
          ],
        },
      },
      {
        heading: "The notice tenants actually read",
        paragraphs: [
          "A notice in the lift three days ahead, in every language the building uses, does more for the schedule than any amount of chasing on the morning itself. It needs to answer the five questions people actually ask, in the order they ask them.",
        ],
        bullets: [
          "The date and the window, floor by floor — not \"sometime next week\".",
          "Who will enter the unit, and whether a management staff member will accompany them.",
          "What to clear: the floor under the indoor unit, the balcony or ledge outside it, and anything hanging in front of the panel.",
          "That water will drip from the indoor unit while it is washed, so the floor below should be cleared or covered.",
          "A number to call if the tenant cannot be home, and what happens to that unit if nobody answers.",
        ],
      },
      {
        heading: "The record that makes the next visit cheaper",
        paragraphs: [
          "Every unit gets a line: location, type, capacity, what was done, what was found, and a photograph. Not a summary of the building — a sheet per unit. Sixty lines is one page of a file, and it becomes the most useful document the building owns after the first service.",
          "It answers the questions that would otherwise cost another visit. Which units were chemically washed last year and which were only rinsed. Which three have a drain that is already slow and will eventually stain a ceiling. Which cassette has a condensate pump that is audibly on its way out. Which units were installed after the original survey, so the count in the contract no longer matches the building.",
        ],
      },
      {
        heading: "Where buildings actually lose money at this scale",
        paragraphs: [
          "None of these is exotic. All of them are cheaper to prevent during a scheduled visit than to discover afterwards.",
        ],
        bullets: [
          "Cassette condensate pumps: one blocked pump stains a ceiling tile, and the repair becomes a ceiling job as well as an air-cond job.",
          "Panels refitted badly: a rattle that was not there before the service, and no record of who touched it last.",
          "Filters rinsed but coil never washed: the unit looks serviced in the logbook and cools a little worse every year.",
          "A count that drifted: 54 units on the contract and 61 in the building, discovered at the invoice rather than at the survey.",
        ],
      },
      {
        heading: "What we ask before we quote a building",
        paragraphs: [
          "Six answers decide both the price and the schedule. Without them, any figure is a guess wearing a quotation's clothes — and a guess that gets corrected on site is the reason building jobs run over.",
        ],
        bullets: [
          "Unit count by type and capacity: wall-mounted, cassette, ceiling-suspended, floor-standing.",
          "Access hours, and whether any part of the job needs evenings or a weekend.",
          "Lift booking rules, parking, and where the van can stand without blocking a ramp.",
          "Ceiling access for cassettes: panel type, void height, and whether a platform is required.",
          "Which water and power points the crew may use, and who authorises them.",
          "Who signs off each unit, and who receives the report afterwards.",
        ],
      },
      {
        heading: "If you are writing the tender, put this in it",
        paragraphs: [
          "A tender that asks for a price per unit and nothing else will be answered by three suppliers quoting three different scopes, and the cheapest will win for the wrong reason. Ask for the same things every bidder: units by type and capacity, visits per year, what a visit includes, how access is handled, what the record looks like, and what is excluded.",
          "That way the comparison is between scopes rather than between headline rates, and the building's committee can defend the decision at the next AGM with a document instead of a memory.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kerja bangunan gagal di pintu, bukan di panel",
        paragraphs: [
          "Setiap kerja servis besar yang kami lihat tersasar, tersasar di tempat yang sama: koridor. Bukan gegelung, bukan cas gas, bukan kompressor. Sepuluh minit juruteknik berdiri di luar unit yang tidak dapat dimasuki, kerana penyewa bekerja, kunci ada di pondok pengawal, dan tempahan lif bermula pukul sembilan. Darabkan dengan enam puluh dan hari itu habis sebelum panel pertama dibuka.",
          "Jadi pelan yang serius bermula dengan akses dan bergerak ke belakang menuju kerja mencuci. Kerja mencuci ialah bahagian yang kami kawal. Akses ialah bahagian yang menentukan sama ada enam puluh unit mengambil satu hari panjang, tiga hari biasa, atau kembali bulan depan — dan ia hampir sepenuhnya keputusan bangunan sebelum kami tiba.",
        ],
      },
      {
        heading: "Kos enam puluh unit, dan mengapa memecahkan kerja jadi lebih mahal",
        paragraphs: [
          "Tangga kuantiti kami diterbitkan, bukan dirunding, jadi kiraannya boleh disemak. Enam puluh unit dinding pada jalur 1.0–1.5 HP jatuh dalam lapisan 50–99, yang memberi diskaun 20%: RM 96 seunit untuk servis biasa, RM 128 untuk cucian kimia. Satu lawatan untuk seluruh bangunan ialah RM 5,760; cucian kimia bangunan yang sama ialah RM 7,680.",
          "Jawatankuasa kerap mencadangkan supaya enam puluh unit dipecahkan kepada tiga kerja dua puluh unit untuk \"mendapat kadar lebih baik\". Ia berlaku sebaliknya. Dua puluh unit berada satu lapisan lebih rendah pada 15% — RM 102 dan RM 136 — jadi enam puluh unit yang sama berharga RM 6,120 dan bukan RM 5,760, dengan tiga pengerahan berbanding satu dan tiga set rekod untuk diselaraskan pada akhirnya.",
        ],
        table: {
          head: ["Unit", "Servis biasa", "Cucian kimia", "60 unit, biasa", "60 unit, cucian"],
          rows: [
            ["20–49 setiap kerja", "RM 102", "RM 136", "3 kerja: RM 6,120", "3 kerja: RM 8,160"],
            ["50–99 setiap kerja", "RM 96", "RM 128", "1 kerja: RM 5,760", "1 kerja: RM 7,680"],
          ],
        },
      },
      {
        heading: "Tiga hari di papan putih",
        paragraphs: [
          "Bangunan enam puluh unit — contohnya kediaman berkhidmat dengan unit dinding di bilik tidur dan cassette di kawasan umum — dijadualkan dalam tiga blok, bukan satu. Dua hari untuk unit yang boleh dibuka, satu hari untuk yang tidak dapat dibuka, termasuk kerja cassette yang memerlukan panel siling ditanggalkan dan platform di bawahnya.",
          "Hari ketiga bukan tambahan kosong. Ia ialah senarai pulang, dan ia sentiasa lebih panjang daripada jangkaan jawatankuasa: dua belas hingga lima belas unit pada tahun pertama yang biasa. Menempahnya lebih awal ialah perbezaan antara satu servis yang teratur dan tiga lawatan berasingan, masing-masing dengan perjalanan sendiri dan pertikaian sendiri tentang siapa yang sepatutnya ada di rumah.",
        ],
        table: {
          head: ["Hari", "Di mana", "Unit", "Apa yang bangunan perlu aturkan"],
          rows: [
            ["Hari 1", "Tingkat 1–8 dan kawasan umum", "22", "Kunci di pondok pengawal, notis penyewa ditampal"],
            ["Hari 2", "Tingkat 9–16", "24", "Sama, tambah akses balkoni"],
            ["Hari 3", "Senarai pulang dan cassette dengan akses siling", "14", "Pihak pengurusan hadir, platform atau tangga"],
          ],
        },
      },
      {
        heading: "Notis yang benar-benar dibaca penyewa",
        paragraphs: [
          "Notis di dalam lif tiga hari lebih awal, dalam setiap bahasa yang digunakan bangunan itu, memberi lebih banyak manfaat kepada jadual daripada apa-apa pengejaran pada pagi itu sendiri. Ia perlu menjawab lima soalan yang orang benar-benar tanya, mengikut urutan mereka bertanya.",
        ],
        bullets: [
          "Tarikh dan waktu, tingkat demi tingkat — bukan \"minggu depan entah bila\".",
          "Siapa yang akan masuk ke unit, dan sama ada kakitangan pengurusan akan menemani.",
          "Apa yang perlu dikosongkan: lantai di bawah unit dalam, balkoni atau birai di luarnya, dan apa-apa yang tergantung di hadapan panel.",
          "Bahawa air akan menitis dari unit dalam semasa dicuci, jadi lantai di bawahnya perlu dikosongkan atau ditutup.",
          "Nombor untuk dihubungi jika penyewa tidak dapat berada di rumah, dan apa yang berlaku kepada unit itu jika tiada sesiapa menjawab.",
        ],
      },
      {
        heading: "Rekod yang menjadikan lawatan seterusnya lebih murah",
        paragraphs: [
          "Setiap unit mendapat satu baris: lokasi, jenis, kapasiti, apa yang dibuat, apa yang ditemui, dan satu gambar. Bukan ringkasan bangunan — satu helaian per unit. Enam puluh baris ialah satu halaman fail, dan ia menjadi dokumen paling berguna yang dimiliki bangunan selepas servis pertama.",
          "Ia menjawab soalan yang jika tidak, memerlukan satu lagi lawatan. Unit mana yang dicuci kimia tahun lalu dan mana yang hanya dibilas. Tiga unit mana yang salirannya sudah perlahan dan akhirnya akan mengotorkan siling. Cassette mana yang pam kondensatnya sudah mula berbunyi. Unit mana yang dipasang selepas tinjauan asal, sehingga kiraan dalam kontrak tidak lagi sepadan dengan bangunan.",
        ],
      },
      {
        heading: "Di mana bangunan sebenarnya kerugian pada skala ini",
        paragraphs: [
          "Tiada satu pun daripada ini yang luar biasa. Semuanya lebih murah dicegah semasa lawatan berjadual daripada ditemui kemudian.",
        ],
        bullets: [
          "Pam kondensat cassette: satu pam tersumbat mengotorkan kepingan siling, dan pembaikannya menjadi kerja siling selain kerja aircond.",
          "Panel dipasang semula dengan buruk: bunyi yang tidak ada sebelum servis, dan tiada rekod siapa yang menyentuhnya kali terakhir.",
          "Penapis dibilas tetapi gegelung tidak pernah dicuci: unit kelihatan sudah diservis dalam buku log dan menyejuk sedikit lebih teruk setiap tahun.",
          "Kiraan yang tersasar: 54 unit dalam kontrak dan 61 dalam bangunan, ditemui pada invois dan bukan semasa tinjauan.",
        ],
      },
      {
        heading: "Apa yang kami tanya sebelum menyebut harga untuk sesebuah bangunan",
        paragraphs: [
          "Enam jawapan menentukan harga dan jadual. Tanpanya, mana-mana angka ialah tekaan yang memakai pakaian sebut harga — dan tekaan yang dibetulkan di lokasi ialah punca kerja bangunan melebihi jadual.",
        ],
        bullets: [
          "Bilangan unit mengikut jenis dan kapasiti: dinding, cassette, gantung siling, berdiri lantai.",
          "Waktu akses, dan sama ada mana-mana bahagian kerja memerlukan waktu petang atau hujung minggu.",
          "Peraturan tempahan lif, tempat letak kereta, dan di mana van boleh berhenti tanpa menyekat jalan.",
          "Akses siling untuk cassette: jenis panel, ketinggian ruang siling, dan sama ada platform diperlukan.",
          "Titik air dan kuasa yang boleh digunakan kru, dan siapa yang membenarkannya.",
          "Siapa yang menandatangani penerimaan setiap unit, dan siapa yang menerima laporan selepas itu.",
        ],
      },
      {
        heading: "Jika anda menulis tender, masukkan perkara ini",
        paragraphs: [
          "Tender yang hanya meminta harga seunit akan dijawab oleh tiga pembekal yang menyebut tiga skop berbeza, dan yang termurah akan menang atas sebab yang salah. Mintalah perkara yang sama daripada setiap pembida: unit mengikut jenis dan kapasiti, lawatan setahun, apa yang termasuk dalam satu lawatan, cara akses diuruskan, rupa bentuk rekod, dan apa yang dikecualikan.",
          "Dengan cara itu perbandingan ialah antara skop, bukan antara kadar utama, dan jawatankuasa bangunan boleh mempertahankan keputusan itu pada AGM akan datang dengan dokumen, bukan dengan ingatan.",
        ],
      },
    ],
    zh: [
      {
        heading: "整栋楼的工程失败在门口，不在面板上",
        paragraphs: [
          "我们见过的每一个出问题的大工程，都出在同一个地方：走廊。不是盘管，不是冷媒，也不是压缩机。而是技师站在进不去的门前的那十分钟 —— 住户上班去了，钥匙在保安亭，电梯预约九点才开始。乘以六十，这一天在拆开第一块面板之前就已经结束了。",
          "所以认真的计划从「进得去」开始，倒推回清洗。清洗是我们能控制的部分；能不能进去，几乎完全由大楼在我们到达之前决定，它决定六十台是花一整天、三个正常工作日，还是拖到下个月再来。",
        ],
      },
      {
        heading: "六十台的价钱，以及为什么拆单更贵",
        paragraphs: [
          "我们的数量阶梯是公开的，不是谈出来的，所以算术可以核对。六十台 1.0–1.5 HP 壁挂机落在 50–99 台区间，折扣 20%：常规保养每台 RM 96，化学清洗 RM 128。整栋一次保养是 RM 5,760；同一栋楼的化学清洗是 RM 7,680。",
          "委员会常提议把六十台拆成三次、每次二十台，为了「拿到更好的价」。结果相反。二十台落在低一档、只有 15% —— RM 102 与 RM 136 —— 同样六十台变成 RM 6,120 而不是 RM 5,760，还要三次出动而不是一次，三套记录事后对账。",
        ],
        table: {
          head: ["台数", "常规保养", "化学清洗", "60 台常规", "60 台清洗"],
          rows: [
            ["每次 20–49 台", "RM 102", "RM 136", "3 次：RM 6,120", "3 次：RM 8,160"],
            ["每次 50–99 台", "RM 96", "RM 128", "1 次：RM 5,760", "1 次：RM 7,680"],
          ],
        },
      },
      {
        heading: "白板上的三天",
        paragraphs: [
          "六十台的大楼 —— 比如卧室是壁挂机、公共区域是天花机的服务式住宅 —— 排成三个时段，不是一个。两天给能打开的机子，一天给打不开的，再加上天花机需要拆面板、架平台的作业。",
          "第三天不是凑数。那是回访清单，而且永远比委员会预期更长：第一年通常十二到十五台。提前把它排进去，差别就在于一次有序的保养，还是三次各自出行、各自争论「那天谁该在家」的往返。",
        ],
        table: {
          head: ["日期", "范围", "台数", "大楼需要安排什么"],
          rows: [
            ["第一天", "1–8 楼与公共区域", "22", "钥匙放保安亭，张贴住户通知"],
            ["第二天", "9–16 楼", "24", "同上，另加阳台进出"],
            ["第三天", "回访清单与需上天花的机子", "14", "管理处在场，平台或梯具"],
          ],
        },
      },
      {
        heading: "住户真的会看的通知",
        paragraphs: [
          "提前三天贴在电梯里、用大楼使用的每种语言写的通知，比当天早上任何催促都管用。它要按人们提问的顺序，回答五个问题。",
        ],
        bullets: [
          "日期与时段，按楼层写清楚 —— 不是「下周某天」。",
          "谁会进入单位，管理处是否会陪同。",
          "需要清空什么：室内机下方的地面、外侧的阳台或平台，以及面板前悬挂的物品。",
          "清洗时室内机会滴水，下方地面要清空或遮盖。",
          "住户无法在家时打哪个电话，以及无人应门时这台机子怎么处理。",
        ],
      },
      {
        heading: "让下一次更便宜的那份记录",
        paragraphs: [
          "每台机一行：位置、机型、匹数、做了什么、发现什么、一张照片。不是整栋的总结，而是一台一页。六十行就是一页档案，第一次保养之后，它会成为大楼最有用的文件。",
          "它回答那些否则要再跑一趟的问题：去年哪些机子做了化学清洗，哪些只是冲了水；哪三台的排水已经变慢，迟早会弄脏天花板；哪台天花机的冷凝水泵已经开始有声音；哪些机子是原勘察之后才装的，所以合同上的台数已经对不上。",
        ],
      },
      {
        heading: "大楼在这个规模上真正亏钱的地方",
        paragraphs: [
          "这些都不稀奇，但每一条在计划中的保养里预防，都比事后发现便宜。",
        ],
        bullets: [
          "天花机冷凝水泵：一台泵堵了会弄脏一块天花板，维修就变成天花板工程加空调工程。",
          "面板装回不好：保养前没有的异响，而且没人记得上次是谁动的。",
          "只冲滤网不洗盘管：记录本上写着已保养，制冷效果却一年比一年差。",
          "台数漂移：合同写 54 台、楼里 61 台，在发票时才被发现，而不是在勘察时。",
        ],
      },
      {
        heading: "为大楼报价之前，我们会问什么",
        paragraphs: [
          "六个答案决定价格和排期。没有它们，任何数字都是穿着报价外衣的猜测 —— 而在现场被修正的猜测，正是大楼工程拖期的原因。",
        ],
        bullets: [
          "按机型与匹数的台数：壁挂、天花、吊顶、座地。",
          "可施工时段，是否需要晚间或周末作业。",
          "电梯预约规定、停车位置，以及工程车能停在哪里而不挡道。",
          "天花机的天花检修条件：面板类型、夹层高度、是否需要平台。",
          "施工队可使用的水电点位，以及由谁批准。",
          "每台机由谁验收，报告之后交给谁。",
        ],
      },
      {
        heading: "如果你在写招标文件，把这些写进去",
        paragraphs: [
          "只要求「每台多少钱」的招标，会收到三家不同范围的报价，而最便宜的会以错误的理由中标。对每个投标人问同样的事：按机型与匹数的台数、每年几次、一次包含什么、进出如何安排、记录长什么样、什么不包含。",
          "这样比较的是范围而不是标价，委员会在下一次业主大会上也能够用文件而不是记忆来为决定辩护。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can sixty units really be done in one day?",
        answer:
          "With two crews, on a building where every door opens, yes — but no serious plan assumes that. One crew with full access does around twenty-five wall units or twelve to fifteen cassettes in a working day, because a chemical wash needs water, a drain-down and a test run. We schedule the return list from the start rather than discovering it on the last afternoon.",
      },
      {
        question: "Do you charge per unit or per day?",
        answer:
          "Per unit, from the published quantity ladder, with the count and the tier written on the quotation. Access equipment — a platform, a gondola, a scissor lift — is quoted separately and approved before work starts, never added afterwards.",
      },
      {
        question: "What happens to units nobody could open?",
        answer:
          "They go on the return list with the unit number and the reason, and the building decides whether to book a return visit. We do not quietly bill them as done, and we do not assume the tenant will be home next time.",
      },
      {
        question: "Can you work at night so the building is not disturbed?",
        answer:
          "Yes, where management allows it and the lift and water are available. Out-of-hours work is quoted separately because it costs more to run a crew then, and because mall and office rules usually require approval and a nominated escort.",
      },
      {
        question: "How long does the report take?",
        answer:
          "The per-unit sheet is written on site and handed over at the end of each day's block, with photographs. A sixty-unit building gets sixty lines, not a paragraph saying the service was completed.",
      },
    ],
    ms: [
      {
        question: "Bolehkah enam puluh unit disiapkan dalam satu hari?",
        answer:
          "Dengan dua kru, di bangunan yang setiap pintunya terbuka, boleh — tetapi tiada pelan serius menganggap begitu. Satu kru dengan akses penuh menyiapkan sekitar dua puluh lima unit dinding atau dua belas hingga lima belas cassette dalam satu hari bekerja, kerana cucian kimia memerlukan air, saliran dan ujian jalan. Kami menjadualkan senarai pulang dari awal, bukan menemukannya pada petang terakhir.",
      },
      {
        question: "Caj dikira seunit atau sehari?",
        answer:
          "Seunit, mengikut tangga kuantiti yang diterbitkan, dengan kiraan dan lapisan ditulis pada sebut harga. Peralatan akses — platform, gondola, lif gunting — disebut harga berasingan dan diluluskan sebelum kerja bermula, tidak pernah ditambah kemudian.",
      },
      {
        question: "Apa berlaku kepada unit yang tiada siapa dapat buka?",
        answer:
          "Ia masuk senarai pulang dengan nombor unit dan sebabnya, dan bangunan memutuskan sama ada mahu menempah lawatan susulan. Kami tidak mengenakan caj secara senyap seolah-olah sudah siap, dan kami tidak menganggap penyewa akan ada di rumah kali berikutnya.",
      },
      {
        question: "Bolehkah kerja dibuat pada waktu malam supaya bangunan tidak terganggu?",
        answer:
          "Boleh, jika pengurusan membenarkan dan lif serta air tersedia. Kerja di luar waktu biasa disebut harga berasingan kerana kos menggerakkan kru ketika itu lebih tinggi, dan kerana peraturan pusat beli-belah dan pejabat biasanya memerlukan kelulusan serta pengiring yang dilantik.",
      },
      {
        question: "Berapa lama laporan disiapkan?",
        answer:
          "Helaian seunit ditulis di lokasi dan diserahkan pada akhir setiap blok harian, bersama gambar. Bangunan enam puluh unit mendapat enam puluh baris, bukan satu perenggan yang menyatakan servis telah selesai.",
      },
    ],
    zh: [
      {
        question: "六十台真的能一天做完吗？",
        answer:
          "两班人、而且每扇门都开得了的话，可以 —— 但没有任何严肃的计划建立在「每扇门都开」上。一班人在完全可进的情况下，一个工作日大约做二十五台壁挂机，或十二到十五台天花机，因为化学清洗需要水、需要排水、需要试机。回访清单我们一开始就排，而不是到最后一天下午才发现。",
      },
      {
        question: "收费按台还是按天？",
        answer:
          "按台，依公开的数量阶梯计价，台数与档位都写在报价单上。施工设备 —— 平台、吊篮、剪叉升降机 —— 另行报价并在开工前确认，绝不在事后追加。",
      },
      {
        question: "打不开的机子怎么办？",
        answer:
          "会以机号与原因列入回访清单，由大楼决定是否另约一次。我们不会悄悄按已完工计费，也不假设下次住户一定在家。",
      },
      {
        question: "可以夜间施工，避免打扰大楼吗？",
        answer:
          "管理处允许、电梯与水源可用时可以。非正常时段的作业另行报价，因为那时调派班组的成本更高，也因为商场与办公楼的规定通常需要审批和指定陪同人员。",
      },
      {
        question: "报告多久能拿到？",
        answer:
          "单机记录在现场填写，每个时段结束时连同照片一并交回。六十台的大楼会拿到六十行，而不是一句「保养已完成」。",
      },
    ],
  },
  related: {
    services: ["commercial", "maintenance"],
    problems: ["notCooling", "waterLeaking"],
    posts: [
      "bulk-aircond-servicing-malaysia",
      "commercial-hvac-maintenance",
      "aircond-scope-of-work-tender",
    ],
  },
};

export default post;
