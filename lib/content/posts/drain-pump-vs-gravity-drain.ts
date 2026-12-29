import type { BlogPost } from "@/lib/content/types";

/**
 * Drain pump versus gravity drain — a cassette installation decision, priced
 * from the approved list (pump installation RM 400, replacement RM 350–550).
 */
const post: BlogPost = {
  slug: "drain-pump-vs-gravity-drain",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Drain pump or gravity drain? The decision that decides whether your ceiling gets stained",
    ms: "Pam saliran atau saliran graviti? Keputusan yang menentukan sama ada siling anda dikotori",
    zh: "装排水泵还是靠重力排水？这个决定决定了您家天花会不会留水印",
  },
  excerpt: {
    en: "A cassette sits inches above the ceiling board, so the water usually has to be lifted. A pump costs RM 400 to install and RM 350–550 to replace — and it is the part most likely to put a stain on your ceiling.",
    ms: "Cassette berada beberapa inci di atas papan siling, jadi air biasanya perlu diangkat. Pam berharga RM 400 untuk dipasang dan RM 350–550 untuk diganti — dan ia bahagian yang paling mungkin mengotorkan siling anda.",
    zh: "卡式机离天花板只有几寸，水通常得往上打。装泵 RM 400、换泵 RM 350–550 —— 而它正是最可能在天花上留水印的那个零件。",
  },
  differentiator: {
    en: "The drain-pump failure page tells you what to do when the pump has already gone. This is the earlier decision: whether the installation needs a pump at all, what the ceiling has to give up to avoid one, and why a pump is a maintenance item rather than a one-off fitting.",
    ms: "Halaman kegagalan pam saliran memberitahu apa perlu dibuat apabila pam sudah rosak. Ini keputusan lebih awal: sama ada pemasangan memerlukan pam langsung, apa siling perlu korbankan untuk mengelakkannya, dan mengapa pam ialah item penyelenggaraan dan bukan pemasangan sekali sahaja.",
    zh: "排水泵故障那篇讲的是泵已经坏了怎么办。这一篇讲的是更早的决定：这次安装到底要不要泵、为了不装泵天花要让出什么，以及为什么泵是保养项目而不是一次性配件。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/drain-pump-vs-gravity-drain.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Inside a ceiling void: a cassette's shallow drain pan with a small condensate pump beside it and a flexible drain hose running to the wall",
      ms: "Di dalam ruang siling: dulang saliran cetek sebuah cassette dengan pam kondensat kecil di sebelahnya dan hos saliran fleksibel menuju ke dinding",
      zh: "天花空间里：卡式机浅浅的接水盘旁边一台小冷凝水泵，一条软排水管通向墙边",
    },
  },
  body: {
    en: [
      {
        heading: "Why a wall unit and a cassette are not the same problem",
        paragraphs: [
          "A wall-mounted indoor unit hangs about two metres up, and its drain outlet can fall all the way to a floor trap or an outdoor discharge. Gravity does the work, nothing can fail, and the only maintenance is keeping the pipe clear.",
          "A ceiling cassette sits in a grid with the pan a few centimetres above the ceiling board. There is no fall available inside the void, so the condensate has to be lifted to a discharge point — usually into the same drainage route as the building's other condensate, or through the wall to the outside. That lift is what a drain pump does.",
          "Sometimes the ceiling layout allows a gravity route: a cassette at the edge of a soffit, a discharge through the wall at pan level, or a void deep enough to fall to a floor trap. When that is possible, a gravity drain is strictly better, because it has no moving part to fail.",
        ],
      },
      {
        heading: "What the pump costs, and what it costs later",
        paragraphs: [
          "Installing a drain pump is RM 400 on our list, as a job. Replacing a failed one is RM 350–550, depending on the pump and how much of the ceiling has to be opened to reach it. Both figures are per job, not per unit, and both are separate from the installation row for the cassette itself — RM 390 to RM 650 depending on the band.",
          "The number that matters is not the RM 400. It is the second number, and the third. A pump in a greasy shophouse ceiling, running through a pan that is not cleaned often enough, is the part we replace most often on cassette systems. It does not fail dramatically; it gets slower, then it stops lifting, and then the pan overflows onto the ceiling board.",
          "That is why the pump is tested at every service, not just when there is a complaint. A wash on our list is RM 190–370 for a cassette and includes that test; the replacement, if needed, is quoted separately.",
        ],
        bullets: [
          "Pump installation: RM 400 per job on our list.",
          "Pump replacement: RM 350–550 per job, and it may need the ceiling opened.",
          "Cassette installation itself: RM 390 / 450 / 520 / 580 / 650 by band.",
          "A gravity drain has no equivalent line, because there is nothing to fail.",
        ],
      },
      {
        heading: "What a gravity drain needs from the ceiling",
        paragraphs: [
          "For condensate to run without a pump, the pan outlet has to be above the discharge point, and the pipe has to fall continuously from the cassette to it. In a flat with a plaster ceiling and a bathroom a few metres away, that is usually impossible: the ceiling void is not deep enough to give the fall, and the route crosses beams.",
          "Where it is possible, it is usually because the cassette is near an external wall with a discharge at pan height, or because the ceiling was designed with a bulkhead that gives the drop. Those are decisions made at the drawing stage, not after the cassette is hung. If you are renovating and want a pump-free ceiling, say so before the ceiling goes up.",
          "There is a middle option worth knowing: a cassette can sometimes drain by gravity to a point inside the same void and then use a small pump only for the last lift. That reduces the head the pump works against, and it is a better arrangement than lifting the full distance — but it still leaves a pump in the system.",
        ],
      },
      {
        heading: "What happens when the pump fails, in order",
        paragraphs: [
          "The first sign is usually nothing. The pump still runs but lifts less, so a little water stays in the pan and the pan's film gets wetter. The second sign is a gurgling or a trickle at the grille when the unit stops. The third sign is a water mark on the ceiling board, and by then the damage is in the plaster, not the machine.",
          "This is why we would rather replace a pump that is testing slow than wait for it to stop. The pump is RM 350–550; a stained ceiling board, cut out and replaced and repainted, is usually more, and it happens directly above whatever is under the cassette — a bed, a desk, a shop counter.",
          "If your cassette has been staining the ceiling on and off, do not start with a wash. Start with the pan and the pump, because a clean coil cannot stop a pan that will not empty.",
        ],
        table: {
          head: ["What decides", "Drain pump", "Gravity drain"],
          rows: [
            ["Where the pan sits", "A few centimetres above the ceiling board", "Same, but with a fall available to a discharge"],
            ["Fitting cost on our list", "RM 400 to install", "No pump line; part of the installation route"],
            ["Replacement cost", "RM 350–550 per job", "None — no moving part"],
            ["What can fail", "The pump, and the pan it sits in", "A blocked pipe only"],
            ["Maintenance", "Tested at every wash; keep the pan clean", "Keep the pipe clear"],
            ["Worst case", "Pan overflows onto the ceiling board", "Pipe blocks, water backs up into the pan"],
            ["When it is the only option", "Most flats, most shophouses, most retrofit ceilings", "Cassette near an external wall, or a designed bulkhead with fall"],
          ],
        },
      },
      {
        heading: "What to ask at quotation stage",
        paragraphs: [
          "These questions separate an installer who has thought about the ceiling from one who fits a pump by default because it is quicker.",
        ],
        bullets: [
          "Is a pump included in this quotation, and at which line — RM 400 installation, or a replacement?",
          "Is there any route with fall to a discharge, and if not, what would it cost to create one?",
          "Where does the discharge go — the building's condensate route, a floor trap, or through the wall?",
          "If the pump fails in year two, how is it reached — through the panel, or does the ceiling have to be opened?",
          "Is the pan being cleaned as part of the service, or only the coil?",
        ],
      },
    ],
    ms: [
      {
        heading: "Mengapa unit dinding dan cassette bukan masalah yang sama",
        paragraphs: [
          "Unit dinding tergantung kira-kira dua meter tinggi, dan alur keluar salirannya boleh jatuh sepanjang jalan ke lantai atau ke luar. Graviti melakukan kerja, tiada apa boleh gagal, dan satu-satunya penyelenggaraan ialah memastikan paip tidak tersumbat.",
          "Cassette siling duduk dalam grid dengan dulang beberapa sentimeter di atas papan siling. Tiada kejatuhan tersedia di dalam ruang, jadi kondensat perlu diangkat ke titik pembuangan — biasanya ke laluan saliran yang sama dengan kondensat bangunan, atau menembusi dinding ke luar. Angkatan itulah yang dilakukan pam saliran.",
          "Kadangkala susun atur siling membenarkan laluan graviti: cassette di tepi soffit, pembuangan menembusi dinding pada paras dulang, atau ruang cukup dalam untuk jatuh ke lantai. Apabila itu mungkin, saliran graviti lebih baik, kerana tiada bahagian bergerak untuk gagal.",
        ],
      },
      {
        heading: "Berapa kos pam, dan berapa kos kemudian",
        paragraphs: [
          "Memasang pam saliran ialah RM 400 dalam senarai kami, sebagai satu kerja. Mengganti yang gagal RM 350–550, bergantung pada pam dan berapa banyak siling perlu dibuka untuk mencapainya. Kedua-dua angka itu setiap kerja, bukan setiap unit, dan kedua-duanya berasingan daripada baris pemasangan cassette itu sendiri — RM 390 hingga RM 650 mengikut julat.",
          "Angka yang penting bukan RM 400. Ia angka kedua, dan ketiga. Pam dalam siling kedai berminyak, berjalan melalui dulang yang tidak cukup kerap dicuci, ialah bahagian yang paling kerap kami ganti pada sistem cassette. Ia tidak gagal secara dramatik; ia menjadi perlahan, kemudian berhenti mengangkat, dan kemudian dulang melimpah ke papan siling.",
          "Sebab itu pam diuji pada setiap servis, bukan hanya apabila ada aduan. Cucian dalam senarai kami RM 190–370 untuk cassette dan termasuk ujian itu; penggantian, jika perlu, disebut berasingan.",
        ],
        bullets: [
          "Pemasangan pam: RM 400 setiap kerja dalam senarai kami.",
          "Penggantian pam: RM 350–550 setiap kerja, dan siling mungkin perlu dibuka.",
          "Pemasangan cassette itu sendiri: RM 390 / 450 / 520 / 580 / 650 mengikut julat.",
          "Saliran graviti tiada baris setara, kerana tiada apa untuk gagal.",
        ],
      },
      {
        heading: "Apa yang saliran graviti perlukan daripada siling",
        paragraphs: [
          "Untuk kondensat mengalir tanpa pam, alur keluar dulang mesti berada di atas titik pembuangan, dan paip mesti jatuh berterusan dari cassette ke situ. Dalam flat dengan siling plaster dan bilik air beberapa meter jauhnya, itu biasanya mustahil: ruang siling tidak cukup dalam untuk memberi kejatuhan, dan laluannya melintasi rasuk.",
          "Di tempat ia mungkin, biasanya kerana cassette berhampiran dinding luar dengan pembuangan pada paras dulang, atau kerana siling direka dengan bulkhead yang memberi kejatuhan itu. Itu keputusan peringkat lukisan, bukan selepas cassette digantung. Jika anda sedang renovasi dan mahu siling tanpa pam, sebut sebelum siling dipasang.",
          "Ada pilihan tengah yang wajar diketahui: cassette kadangkala boleh menyalir secara graviti ke satu titik dalam ruang yang sama dan kemudian menggunakan pam kecil hanya untuk angkatan terakhir. Itu mengurangkan kepala yang dilawan pam, dan ia susunan lebih baik daripada mengangkat jarak penuh — tetapi ia tetap meninggalkan pam dalam sistem.",
        ],
      },
      {
        heading: "Apa berlaku apabila pam gagal, mengikut urutan",
        paragraphs: [
          "Tanda pertama biasanya tiada apa-apa. Pam masih berjalan tetapi mengangkat kurang, jadi sedikit air tinggal dalam dulang dan filem dulang menjadi lebih basah. Tanda kedua ialah bunyi bergelugut atau titisan di gril apabila unit berhenti. Tanda ketiga ialah kesan air pada papan siling, dan pada masa itu kerosakan sudah pada plaster, bukan mesin.",
          "Sebab itu kami lebih suka mengganti pam yang diuji perlahan daripada menunggu ia berhenti. Pam RM 350–550; papan siling yang dikotori, dipotong dan diganti serta dicat semula, biasanya lebih, dan ia berlaku tepat di atas apa sahaja di bawah cassette — katil, meja, kaunter kedai.",
          "Jika cassette anda mengotorkan siling sekali-sekala, jangan mula dengan cucian. Mula dengan dulang dan pam, kerana gegelung bersih tidak dapat menghentikan dulang yang tidak mahu kosong.",
        ],
        table: {
          head: ["Apa yang menentukan", "Pam saliran", "Saliran graviti"],
          rows: [
            ["Kedudukan dulang", "Beberapa sentimeter di atas papan siling", "Sama, tetapi ada kejatuhan ke pembuangan"],
            ["Kos pemasangan dalam senarai kami", "RM 400 untuk memasang", "Tiada baris pam; sebahagian laluan pemasangan"],
            ["Kos penggantian", "RM 350–550 setiap kerja", "Tiada — tiada bahagian bergerak"],
            ["Apa yang boleh gagal", "Pam, dan dulang tempat ia duduk", "Paip tersumbat sahaja"],
            ["Penyelenggaraan", "Diuji setiap cucian; pastikan dulang bersih", "Pastikan paip tidak tersumbat"],
            ["Kes terburuk", "Dulang melimpah ke papan siling", "Paip tersumbat, air balik ke dulang"],
            ["Bila ia satu-satunya pilihan", "Kebanyakan flat, kedai, siling retrofit", "Cassette berhampiran dinding luar, atau bulkhead direka dengan kejatuhan"],
          ],
        },
      },
      {
        heading: "Apa perlu ditanya pada peringkat sebut harga",
        paragraphs: [
          "Soalan ini memisahkan pemasang yang memikirkan siling daripada yang memasang pam secara lalai kerana lebih cepat.",
        ],
        bullets: [
          "Adakah pam termasuk dalam sebut harga ini, dan pada baris mana — pemasangan RM 400, atau penggantian?",
          "Adakah ada laluan dengan kejatuhan ke pembuangan, dan jika tiada, berapa kos untuk menciptanya?",
          "Ke mana pembuangannya — laluan kondensat bangunan, perangkap lantai, atau menembusi dinding?",
          "Jika pam gagal pada tahun kedua, bagaimana ia dicapai — melalui panel, atau siling perlu dibuka?",
          "Adakah dulang dicuci sebagai sebahagian servis, atau hanya gegelung?",
        ],
      },
    ],
    zh: [
      {
        heading: "为什么壁挂机和卡式机不是同一个问题",
        paragraphs: [
          "壁挂室内机装在两米高的地方，排水口可以一路往下落到地漏或室外。重力干活，没有会坏的东西，唯一要做的就是别让管子堵。",
          "卡式机吊在龙骨里，接水盘离天花板只有几厘米。天花空间里没有落差可用，所以冷凝水必须被抬到排放点 —— 通常是接进大楼的冷凝水管，或者穿墙到外面。抬水这个动作，就是排水泵。",
          "有时候天花布局允许重力排水：卡式机装在吊顶边、排水从盘面高度穿墙出去，或者空间够深、能自然落到地漏。这种情况出现时，重力排水一定更好 —— 因为没有会动的零件。",
        ],
      },
      {
        heading: "泵要多少钱，之后又要多少钱",
        paragraphs: [
          "装一台排水泵，我们表上是每个工程 RM 400。换一台坏的 RM 350–550，看泵的型号和要开多少天花才够得到。这两个数都是按工程算，不是按台，而且都在卡式机本身的安装行（按档 RM 390 到 RM 650）之外。",
          "真正要紧的不是那 RM 400，是第二个数、第三个数。装在有油烟的店屋天花里、泡在没洗干净的接水盘里的泵，是我们在卡式系统上换得最多的零件。它不是一下坏掉：先变慢，然后抬不动，然后盘一溢，水就上到天花板。",
          "所以我们每次保养都测泵，而不是等到有投诉。卡式机清洗我们表上是 RM 190–370，含这道测试；真要换，另外报价。",
        ],
        bullets: [
          "装泵：我们表上每个工程 RM 400。",
          "换泵：每个工程 RM 350–550，可能需要开天花。",
          "卡式机安装本身：按档 RM 390 / 450 / 520 / 580 / 650。",
          "重力排水没有对应的一行，因为没有东西会坏。",
        ],
      },
      {
        heading: "重力排水要向天花要什么",
        paragraphs: [
          "要让冷凝水不靠泵流走，盘的排水口必须高于排放点，而且管子要从卡式机一路往下斜。在石膏天花、洗手间又在几米外的公寓里，这通常做不到：天花空间不够深，给不出那个坡度，而且路线要跨梁。",
          "能做得到，通常是因为卡式机靠近外墙、排放口就在盘面高度，或者天花设计时留了带落差的吊边。那是画图阶段定的，不是卡式机吊上去之后才定。您如果在装修、想要一个不用泵的天花，要在封板之前说。",
          "还有一个值得知道的折中：卡式机有时可以在同一空间内靠重力排到一个点，最后一段才用小泵抬。这样泵要顶的扬程小了，比全程抬是更好的做法 —— 但系统里还是有一台泵。",
        ],
      },
      {
        heading: "泵坏的时候，会按顺序发生什么",
        paragraphs: [
          "第一个信号通常什么都没有。泵还在转，但抬得少了，盘里留一点水，盘表面的膜更湿。第二个信号是停机时风栅那里有咕噜声或滴水声。第三个信号是天花板上的水印 —— 到那时候，坏的是石膏板，不是机器。",
          "所以我们宁愿在测出泵变慢的时候换掉，也不愿等它停。泵 RM 350–550；一块脏了的天花板，要割、要换、要重新刷漆，通常更贵，而且它就发生在卡式机正下方那张床、那张桌、那个柜台上。",
          "如果您的卡式机时不时弄脏天花，别从清洗开始，从接水盘和泵开始 —— 再干净的盘管，也拦不住一个排不空的盘。",
        ],
        table: {
          head: ["看什么", "排水泵", "重力排水"],
          rows: [
            ["接水盘的位置", "离天花板几厘米", "一样，但有落差通到排放点"],
            ["我们表上的安装费", "装一台 RM 400", "没有泵这一行；属于安装路线的一部分"],
            ["更换费用", "每个工程 RM 350–550", "没有 —— 没有会动的零件"],
            ["会坏的是", "泵，和它待着的盘", "只有管子堵"],
            ["保养", "每次清洗都测；盘要洗干净", "把管子通好"],
            ["最坏情况", "盘溢到天花板", "管子堵，水倒回盘里"],
            ["什么时候是唯一选择", "大部分公寓、店屋、后装天花", "卡式机靠外墙，或者设计时留了落差的吊边"],
          ],
        },
      },
      {
        heading: "报价阶段该问什么",
        paragraphs: [
          "下面这几句，能把「想过天花的安装商」和「顺手装个泵比较快」的分开。",
        ],
        bullets: [
          "这份报价里含泵吗，算在哪一行 —— 装泵 RM 400，还是换泵？",
          "有没有一条有落差通到排放点的路线？没有的话，做出来要多少钱？",
          "水排去哪里 —— 大楼冷凝水管、地漏，还是穿墙出去？",
          "第二年泵坏了怎么够得到 —— 拆面板就行，还是天花要开？",
          "保养时接水盘洗不洗，还是只洗盘管？",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Does every ceiling cassette need a drain pump?",
        answer: "Most do, because the pan sits only a few centimetres above the ceiling board and there is no fall inside the void. A cassette near an external wall, or one installed under a bulkhead designed to give a drop, can drain by gravity — and that is worth arranging before the ceiling goes up.",
      },
      {
        question: "How much does it cost to install or replace one?",
        answer: "Installing a pump is RM 400 per job on our list; replacing a failed one is RM 350–550, depending on the pump and how much ceiling has to be opened. Both are separate from the cassette installation row, which runs RM 390–650 by band.",
      },
      {
        question: "Why does my cassette drip only sometimes?",
        answer: "Intermittent dripping is usually a pump that has slowed rather than failed, or a pan outlet that is partly blocked by biofilm. It is also the stage where the repair is cheapest — a pump replacement rather than a stained ceiling board. Ask for the pump to be tested, not just the coil washed.",
      },
      {
        question: "Can I convert a cassette to gravity drain later?",
        answer: "Only if the ceiling void can give a continuous fall to a discharge point. In most flats it cannot, and the fix would mean re-routing the ceiling, which costs more than a pump. If the pump is failing repeatedly, the honest answer is usually a better pump and a properly cleaned pan, not a conversion.",
      },
      {
        question: "Does a drain pump use much electricity?",
        answer: "A condensate pump is a small motor that runs for a few seconds at a time, so its consumption is negligible against the condensing unit. The cost of a pump is in the part and the access, not in the electricity.",
      },
    ],
    ms: [
      {
        question: "Adakah setiap cassette siling perlukan pam saliran?",
        answer: "Kebanyakannya, kerana dulang hanya beberapa sentimeter di atas papan siling dan tiada kejatuhan dalam ruang. Cassette berhampiran dinding luar, atau yang dipasang di bawah bulkhead yang direka memberi kejatuhan, boleh menyalir secara graviti — dan itu wajar diatur sebelum siling dipasang.",
      },
      {
        question: "Berapa kos memasang atau menggantinya?",
        answer: "Memasang pam ialah RM 400 setiap kerja dalam senarai kami; mengganti yang gagal RM 350–550, bergantung pada pam dan berapa banyak siling perlu dibuka. Kedua-duanya berasingan daripada baris pemasangan cassette, iaitu RM 390–650 mengikut julat.",
      },
      {
        question: "Mengapa cassette saya menitis hanya sekali-sekala?",
        answer: "Titisan berselang-seli biasanya pam yang menjadi perlahan dan bukan gagal, atau alur keluar dulang yang tersumbat sebahagian oleh biofilem. Ia juga peringkat paling murah untuk dibaiki — penggantian pam dan bukan papan siling yang dikotori. Minta pam diuji, bukan hanya gegelung dicuci.",
      },
      {
        question: "Bolehkah saya tukar cassette kepada saliran graviti kemudian?",
        answer: "Hanya jika ruang siling boleh memberi kejatuhan berterusan ke titik pembuangan. Di kebanyakan flat tidak boleh, dan pembaikannya bermakna laluan siling baharu, yang lebih mahal daripada pam. Jika pam gagal berulang kali, jawapan jujur biasanya pam lebih baik dan dulang yang betul-betul dicuci, bukan penukaran.",
      },
      {
        question: "Adakah pam saliran menggunakan banyak elektrik?",
        answer: "Pam kondensat ialah motor kecil yang berjalan beberapa saat sekali, jadi penggunaannya boleh diabaikan berbanding unit kondensasi. Kos pam ada pada alat ganti dan akses, bukan pada elektrik.",
      },
    ],
    zh: [
      {
        question: "每台卡式机都必须装排水泵吗？",
        answer: "大多数要，因为接水盘只比天花板高几厘米，天花空间里没有落差。靠外墙的卡式机，或者装在专门留了落差的吊边下面，可以靠重力排水 —— 而这值得在封板之前安排好。",
      },
      {
        question: "装一台或换一台要多少钱？",
        answer: "装泵我们表上是每个工程 RM 400；换一台坏的 RM 350–550，看泵的型号和要开多少天花。两者都在卡式机安装行（按档 RM 390–650）之外。",
      },
      {
        question: "为什么我的卡式机只是偶尔滴水？",
        answer: "间歇滴水通常是泵变慢了、还没完全坏，或者盘排水口被生物膜堵了一部分。这也正是修起来最便宜的时候 —— 换一台泵，而不是换一块被弄脏的天花板。要让他们测泵，不是只洗盘管。",
      },
      {
        question: "以后可以把卡式机改成重力排水吗？",
        answer: "只有当天花空间能给出连续落差通到排放点才行。多数公寓做不到，改的代价是重做天花路线，比一台泵贵。泵反复坏，老实的答案通常是一台更好的泵加上真正洗干净的接水盘，而不是改管路。",
      },
      {
        question: "排水泵很耗电吗？",
        answer: "冷凝水泵是个小马达，一次只转几秒钟，跟压缩机比可以忽略。泵的成本在零件和接近性上，不在电。",
      },
    ],
  },
  related: {
    services: ["installation", "commercial", "chemicalWash"],
    problems: ["ceilingStain", "waterLeaking", "drainPump"],
    posts: ["cassette-wash-vs-overhaul", "single-split-vs-multi-split"],
  },
};

export default post;
