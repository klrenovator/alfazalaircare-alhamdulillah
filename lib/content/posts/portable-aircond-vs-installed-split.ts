import type { BlogPost } from "@/lib/content/types";

/**
 * Comparison, 28 of 30 — a portable unit against an installed split.
 *
 * The honest version of this comparison is not price, because we do not install
 * or service portable units and have no rows for them. It is the room where
 * nobody will drill: what a hose can and cannot do, and where the boundary of
 * what we take actually sits.
 */
const post: BlogPost = {
  slug: "portable-aircond-vs-installed-split",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Portable unit or an installed split? The hose decides, not the price",
    ms: "Unit mudah alih atau split terpasang? Hos yang menentukan, bukan harga",
    zh: "移动冷气还是装好的分体机？决定的是那根排气管，不是价钱",
  },
  excerpt: {
    en: "A portable unit is a machine plus a hose that has to leave the room — and the air it pushes out comes straight back in through the same gap. Where that matters, and the rented room where it is still the only option.",
    ms: "Unit mudah alih ialah mesin ditambah hos yang perlu keluar dari bilik — dan udara yang ditolaknya keluar masuk semula melalui celah yang sama. Di mana itu penting, dan bilik sewaan di mana ia masih satu-satunya pilihan.",
    zh: "移动冷气是一台机器加一根必须伸出房间的排气管 —— 而它排出去的风，会从同一个缝里直接回来。什么时候这件事要紧，以及什么情况下它仍是出租房唯一的选择。",
  },
  differentiator: {
    en: "Cooling capacity is not the difference — the exhaust is. A portable unit has to push its hot air through a duct and out of the room, and every cubic metre it pushes out is a cubic metre of hot corridor air pulled back in. A split moves that heat outside through a sealed pipe, and needs a hole in a wall to do it.",
    ms: "Kapasiti penyejukan bukan perbezaannya — ekzosnya. Unit mudah alih perlu menolak udara panasnya melalui saluran keluar dari bilik, dan setiap meter padu yang ditolaknya keluar ialah satu meter padu udara koridor panas yang ditarik masuk. Split memindahkan haba itu ke luar melalui paip tertutup, dan memerlukan lubang di dinding untuk berbuat demikian.",
    zh: "差别不在冷量，在排气。移动机必须把热风通过管子推出房间，而它推出去的每一立方米，都会从同一条缝里换回一立方米的热走廊空气。分体机通过封闭的铜管把热搬到室外，代价是墙上要有一个洞。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/portable-aircond-vs-installed-split.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A portable floor-standing air-cond with its exhaust hose propped through a slightly open window, next to a wall-mounted split unit",
      ms: "Aircond mudah alih berdiri lantai dengan hos ekzosnya disandarkan pada tingkap yang terbuka sedikit, di sebelah unit split dinding",
      zh: "一台立式移动冷气，排气管架在微开的窗缝里，旁边是一台壁挂分体机",
    },
  },
  body: {
    en: [
      {
        heading: "The physics nobody mentions in the shop",
        paragraphs: [
          "A split unit moves heat from inside to outside through a sealed copper circuit, and it does that without moving any air between the two sides. The indoor air stays indoors; only heat leaves.",
          "A portable unit does something different. It cools air, and to get rid of the heat it blows hot air down a fabric or plastic duct out of a window or a door gap. That exhaust has to go somewhere, and the room has to let replacement air back in — otherwise the room would be at negative pressure.",
          "The air it pulls back in comes from the corridor, the balcony or the next room, and in a Malaysian afternoon that air is 32°C. So the machine works against itself: it cools one part of the room while dragging hot air in through the same gap the hose is sitting in. That is why a portable unit rated at the same BTU as a split feels weaker, and why it is noisy — the compressor and the fan are in the room with you.",
        ],
      },
      {
        heading: "What a portable unit is genuinely good for",
        paragraphs: [
          "It needs no drilling, no bracket, no outdoor unit, no building approval and no landlord's permission for anything except a window being slightly open. That is not a small thing in a market where a lot of people rent, and where the alternative is nothing at all.",
          "It moves. A student's room this year, a different room next year; a home office that is only hot in the afternoon; a room that becomes a bedroom for two weeks when family visit. A split cannot follow you.",
          "And it is the honest answer for a room where the wall is glass, or the only outdoor position is a shared corridor, or the tenancy is six months. We would rather someone be cool with a hose than buy a split they are not allowed to install.",
        ],
      },
      {
        heading: "The rental question, which is the real one",
        paragraphs: [
          "Most of the time this comparison is actually \"can I install anything here?\" In a condo, a split installation usually needs the building's approval for the outdoor unit position, and the standard conditions are a bracket, a drain route that does not drip on a neighbour, and no unit hanging over a walkway.",
          "If the answer is yes, the split wins on every measure that matters after the first week: quieter, more even, cheaper to run for the same cooling, and no hose to refit every time you open the window.",
          "If the answer is no — the landlord refuses, the building will not approve a bracket, or the tenancy is too short to be worth it — then the portable unit is not a compromise, it is the correct answer, and the job is to pick the least bad one: a twin-duct model if you can find it, a window kit rather than a dangling hose, and a room that can be closed while it runs.",
        ],
      },
      {
        heading: "Where the two are not interchangeable at all",
        paragraphs: [
          "A portable unit is a temporary answer to a temporary problem. It is not a substitute for a bedroom split in a home you own, and it is not something to run for eight hours a night for years: the noise, the hose and the negative pressure all get worse the longer you live with them.",
          "It is also not something we install or service. Our scope is wall-mounted, cassette and ceiling-suspended systems — we do not install, repair or service portable or window units, and there are no rows for them in the price list, so there is no number here to compare.",
          "That is a boundary, not a judgement: the machines are sold and supported by the shops that sell them, and a portable unit that stops cooling is a warranty conversation with that shop rather than a service visit from us.",
        ],
        table: {
          head: ["The decision", "Portable unit", "Installed split"],
          rows: [
            ["Drilling or approval needed", "None — a window gap", "Bracket, outdoor position, often building approval"],
            ["Where the heat goes", "Out of a duct, hot air back in through the same gap", "Outside, through a sealed pipe"],
            ["Noise", "Compressor in the room with you", "Compressor outside"],
            ["Same rated capacity feels", "Weaker — it is fighting its own exhaust", "As rated"],
            ["Moves with you", "Yes", "Relocation is RM 530–690 for a wall unit"],
            ["Installation cost", "Purchase only — we do not install them", "RM 360–460, plus bracket RM 50–85 and any plug point at RM 150"],
            ["Servicing", "Not work we take", "RM 120–170 a visit, RM 160–250 a wash"],
            ["Right when", "No permission to drill, or a tenancy under a year", "You own the room or have approval, and want it for years"],
          ],
        },
      },
      {
        heading: "If you are going to live with a portable unit",
        paragraphs: [
          "Seal the window kit properly. A hose hanging out of an open window gives away most of what the machine produces; a proper panel with the duct through it keeps the room closer to neutral pressure.",
          "Run it with the room closed and in one place. Moving it around daily makes the sealing worse each time, and a portable unit that is wheeled between rooms is a portable unit that never seals.",
          "Set expectations at 24–25°C, not 18°C. The machine will run continuously at a low setpoint and the room will still be a few degrees warmer than the same room with a split — that is the exhaust, not a fault.",
          "And empty the condensate. Most of these units collect water that has to be drained or evaporated, and a unit that has been running all night on a full tank stops cooling and starts dripping.",
        ],
      },
      {
        heading: "If you are going to install a split instead",
        paragraphs: [
          "Get the outdoor position agreed before you buy the machine. The common failure in a condo is a unit bought on a weekend promotion and then refused a bracket position, and the return is the expensive part.",
          "Budget the lines, not just the unit: installation is RM 360–460 for a wall unit depending on capacity, a standard bracket is RM 50 or a heavy-duty one RM 85, copper is RM 23–32 a foot depending on the band, and an additional plug point, if there is not one near the position, is RM 150.",
          "And if it is a rented room and the landlord is undecided, the honest middle option is a split with an approved bracket and a drain that goes somewhere sensible — not a hose through a window that the next tenant inherits.",
        ],
      },
    ],
    ms: [
      {
        heading: "Fizik yang tiada siapa sebut di kedai",
        paragraphs: [
          "Unit split memindahkan haba dari dalam ke luar melalui litar tembaga tertutup, dan ia berbuat demikian tanpa memindahkan apa-apa udara antara kedua-dua bahagian. Udara dalaman kekal di dalam; hanya haba keluar.",
          "Unit mudah alih melakukan sesuatu yang lain. Ia menyejukkan udara, dan untuk membuang haba ia meniup udara panas melalui saluran fabrik atau plastik keluar dari tingkap atau celah pintu. Ekzos itu perlu pergi ke suatu tempat, dan bilik perlu membenarkan udara pengganti masuk semula — jika tidak bilik akan bertekanan negatif.",
          "Udara yang ditarik masuk semula datang dari koridor, balkoni atau bilik sebelah, dan pada petang Malaysia udara itu 32°C. Jadi mesin itu bekerja melawan dirinya sendiri: ia menyejukkan sebahagian bilik sambil menyeret udara panas masuk melalui celah yang sama tempat hos itu duduk. Itulah sebab unit mudah alih dengan BTU yang sama terasa lebih lemah, dan sebab ia bising — kompressor dan kipasnya berada dalam bilik bersama anda.",
        ],
      },
      {
        heading: "Apa yang unit mudah alih benar-benar baik untuk",
        paragraphs: [
          "Ia tidak memerlukan penggerudian, braket, unit luar, kelulusan bangunan atau kebenaran tuan rumah untuk apa-apa selain tingkap yang terbuka sedikit. Itu bukan perkara kecil dalam pasaran di mana ramai orang menyewa, dan di mana pilihannya ialah tiada apa-apa langsung.",
          "Ia boleh berpindah. Bilik pelajar tahun ini, bilik lain tahun depan; pejabat rumah yang hanya panas pada waktu petang; bilik yang menjadi bilik tidur dua minggu apabila keluarga berkunjung. Split tidak boleh mengikut anda.",
          "Dan ia jawapan jujur untuk bilik yang dindingnya kaca, atau satu-satunya kedudukan luar ialah koridor kongsi, atau penyewaannya enam bulan. Kami lebih suka seseorang sejuk dengan hos daripada membeli split yang tidak dibenarkan dipasang.",
        ],
      },
      {
        heading: "Soalan sewaan, yang sebenarnya soalan sebenar",
        paragraphs: [
          "Selalunya perbandingan ini sebenarnya \"bolehkah saya memasang apa-apa di sini?\" Di kondominium, pemasangan split biasanya memerlukan kelulusan bangunan untuk kedudukan unit luar, dan syarat standardnya ialah braket, laluan saliran yang tidak menitis pada jiran, dan tiada unit tergantung di laluan pejalan kaki.",
          "Jika jawapannya ya, split menang pada setiap ukuran yang penting selepas minggu pertama: lebih senyap, lebih sekata, lebih murah dijalankan untuk penyejukan yang sama, dan tiada hos untuk dipasang semula setiap kali anda membuka tingkap.",
          "Jika jawapannya tidak — tuan rumah menolak, bangunan tidak meluluskan braket, atau penyewaan terlalu singkat untuk berbaloi — maka unit mudah alih bukan kompromi, ia jawapan yang betul, dan tugasnya ialah memilih yang paling kurang buruk: model dua saluran jika ada, kit tingkap dan bukan hos tergantung, dan bilik yang boleh ditutup semasa ia berjalan.",
        ],
      },
      {
        heading: "Di mana kedua-duanya langsung tidak boleh ditukar ganti",
        paragraphs: [
          "Unit mudah alih ialah jawapan sementara untuk masalah sementara. Ia bukan pengganti split bilik tidur di rumah yang anda miliki, dan ia bukan sesuatu untuk dijalankan lapan jam semalam selama bertahun-tahun: bunyi, hos dan tekanan negatif semuanya menjadi lebih teruk semakin lama anda hidup dengannya.",
          "Ia juga bukan sesuatu yang kami pasang atau servis. Skop kami ialah sistem dinding, cassette dan siling tergantung — kami tidak memasang, membaiki atau menservis unit mudah alih atau unit tingkap, dan tiada baris untuknya dalam senarai harga, jadi tiada nombor di sini untuk dibandingkan.",
          "Itu sempadan, bukan penghakiman: mesin itu dijual dan disokong oleh kedai yang menjualnya, dan unit mudah alih yang berhenti menyejukkan ialah perbualan waranti dengan kedai itu dan bukan lawatan servis daripada kami.",
        ],
        table: {
          head: ["Keputusan", "Unit mudah alih", "Split terpasang"],
          rows: [
            ["Penggerudian atau kelulusan", "Tiada — celah tingkap", "Braket, kedudukan luar, selalunya kelulusan bangunan"],
            ["Ke mana haba pergi", "Keluar melalui saluran, udara panas masuk semula melalui celah sama", "Ke luar, melalui paip tertutup"],
            ["Bunyi", "Kompressor dalam bilik bersama anda", "Kompressor di luar"],
            ["Kapasiti sama terasa", "Lebih lemah — ia melawan ekzosnya sendiri", "Seperti kadar"],
            ["Boleh berpindah", "Ya", "Penempatan semula RM 530–690 untuk unit dinding"],
            ["Kos pemasangan", "Beli sahaja — kami tidak memasangnya", "RM 360–460, ditambah braket RM 50–85 dan titik plag RM 150 jika perlu"],
            ["Servis", "Bukan kerja yang kami ambil", "RM 120–170 selawatan, RM 160–250 secucian"],
            ["Betul apabila", "Tiada kebenaran menggerudi, atau penyewaan bawah setahun", "Anda memiliki bilik itu atau ada kelulusan, dan mahu ia bertahun-tahun"],
          ],
        },
      },
      {
        heading: "Jika anda akan hidup dengan unit mudah alih",
        paragraphs: [
          "Tutup kit tingkap dengan betul. Hos yang tergantung pada tingkap terbuka membuang sebahagian besar apa yang mesin hasilkan; panel yang betul dengan saluran melaluinya mengekalkan bilik lebih dekat kepada tekanan neutral.",
          "Jalankan dengan bilik tertutup dan di satu tempat. Mengalihkannya setiap hari menjadikan penutup lebih teruk setiap kali, dan unit mudah alih yang ditolak antara bilik ialah unit yang tidak pernah kedap.",
          "Tetapkan jangkaan pada 24–25°C, bukan 18°C. Mesin akan berjalan berterusan pada suhu rendah dan bilik tetap beberapa darjah lebih panas daripada bilik yang sama dengan split — itu ekzosnya, bukan kerosakan.",
          "Dan kosongkan kondensat. Kebanyakan unit ini mengumpul air yang perlu dialirkan atau disejat, dan unit yang berjalan sepanjang malam dengan tangki penuh berhenti menyejukkan dan mula menitis.",
        ],
      },
      {
        heading: "Jika anda akan memasang split",
        paragraphs: [
          "Dapatkan persetujuan kedudukan luar sebelum anda membeli mesin. Kegagalan biasa di kondominium ialah unit dibeli semasa promosi hujung minggu dan kemudian ditolak kedudukan braket, dan pemulangannya bahagian yang mahal.",
          "Bajetkan talian, bukan hanya unit: pemasangan RM 360–460 untuk unit dinding bergantung pada kapasiti, braket standard RM 50 atau tugas berat RM 85, tembaga RM 23–32 sekaki bergantung pada julat, dan titik plag tambahan jika tiada berhampiran kedudukan itu ialah RM 150.",
          "Dan jika ia bilik sewaan dan tuan rumah belum putus, pilihan tengah yang jujur ialah split dengan braket yang diluluskan dan saliran yang pergi ke tempat yang wajar — bukan hos melalui tingkap yang diwarisi penyewa seterusnya.",
        ],
      },
    ],
    zh: [
      {
        heading: "店里不会讲的物理",
        paragraphs: [
          "分体机通过一套封闭的铜路把热从室内搬到室外，而且两侧之间不搬任何空气。室内空气留在室内，走的只有热。",
          "移动机做的是另一件事。它把空气吹冷，为了把热排掉，就把热风顺着布管或塑料管从窗户、门缝推出去。那股排气总得有地方去，房间也必须让补风进来 —— 否则房间会变成负压。",
          "补进来的风来自走廊、阳台或隔壁，马来西亚的下午那是 32°C。于是机器跟自己较劲：一边把一个区域吹凉，一边从管子旁边那道缝里把热风拖回来。这就是为什么同等 BTU 的移动机感觉更弱，也是它吵的原因 —— 压缩机和风扇就在您身边。",
        ],
      },
      {
        heading: "移动机真正擅长的事",
        paragraphs: [
          "它不需要打孔、不需要支架、不需要室外机、不需要大楼审批，也不需要屋主同意 —— 除了允许窗户开一条缝。在一个很多人租房的市场里，这不是小事；而另一种选择，往往是什么都没有。",
          "它能搬。今年这间学生房、明年另一间；只有下午会热的家庭办公室；家人来住两周时才当卧室的房间。分体机跟不走。",
          "而且，如果房间是整面玻璃墙、唯一能放室外机的地方是共用走廊、或者租约只剩半年 —— 它也是诚实的答案。我们宁可让人用一根管子凉爽，也不愿卖一台不允许装的机器。",
        ],
      },
      {
        heading: "租房的问题，才是真问题",
        paragraphs: [
          "大多数时候，这道比较其实是：「这里到底能不能装？」在公寓里，装分体机通常要大楼批准室外机位置，标准条件是有支架、排水不能滴到邻居、不能悬在走道上。",
          "答案是「能」，那分体机在第一周之后每一样都赢：更安静、更均匀、同样冷量更省电、开窗时不用重新装管子。",
          "答案是「不能」—— 屋主不肯、大楼不给支架位置、或者租期短到不值得 —— 那移动机就不是妥协，而是正确答案；这时要做的是挑最不糟的那台：有双管的更好、用窗户套板而不是吊着一根管子、运行时房间要能关起来。",
        ],
      },
      {
        heading: "两者完全不能互换的地方",
        paragraphs: [
          "移动机是给临时问题的临时答案。它不是自住卧室分体机的替代品，也不是可以每晚开八小时、开好几年的东西：噪音、管子、负压，住得越久越明显。",
          "它也不是我们安装或保养的。我们的范围是壁挂、天花和吊顶悬挂系统 —— 不安装、不维修、不保养移动机或窗机，价目表里也没有它们的行，所以这里没有可比的数字。",
          "这是一条边界，不是评判：那类机器由卖它的店销售和支持，一台不冷的移动机，该找的是那家店的保固，而不是我们的上门。",
        ],
        table: {
          head: ["要定的事", "移动机", "装好的分体机"],
          rows: [
            ["要打孔或审批", "不用，一条窗缝", "支架、室外位置，通常还要大楼批准"],
            ["热去哪里", "顺管子出去，热风又从同一条缝回来", "通过封闭铜管到室外"],
            ["噪音", "压缩机就在房间里", "压缩机在室外"],
            ["同样额定冷量感觉", "更弱，它在跟自己的排气较劲", "如额定量"],
            ["能搬走", "能", "移位壁挂机 RM 530–690"],
            ["安装费", "只买机器，我们不安装", "RM 360–460，另加支架 RM 50–85，需要时插座 RM 150"],
            ["保养", "我们不接这类活", "每次 RM 120–170，清洗 RM 160–250"],
            ["什么时候对", "无权打孔，或租期不到一年", "房间是您的、或已获批准，而且要住很多年"],
          ],
        },
      },
      {
        heading: "如果就是要和移动机一起过",
        paragraphs: [
          "把窗户套板封好。管子吊在敞开的窗上，机器产出的一大半就白费了；用带管孔的套板，房间才接近常压。",
          "关着门、固定一个位置用。每天推来推去，每一次密封都比上次差；在房间之间推来推去的移动机，永远密封不好。",
          "把期待放在 24–25°C，不要 18°C。设得低，机器会一直跑，而房间还是比装分体机的那间热几度 —— 那是排气的问题，不是故障。",
          "记得倒水。这类机器大多会集水，需要排掉或蒸发；满水箱开一整夜，它就不冷了，开始滴水。",
        ],
      },
      {
        heading: "如果决定装分体机",
        paragraphs: [
          "买机器之前，先把室外位置谈下来。公寓里常见的翻车是周末促销买了机器，然后支架位置被拒 —— 退货那一段才是贵的。",
          "预算要算管线，不只算机器：壁挂机安装按匹数 RM 360–460，标准支架 RM 50、重载 RM 85，铜管按匹数每尺 RM 23–32，如果附近没有插座，加一个点位 RM 150。",
          "如果是出租房、屋主还在犹豫，诚实的中间方案是：装分体机，用获批的支架，排水走到合理的地方 —— 而不是拉一根管子出窗，留给下一个租客。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why does a portable unit rated the same BTU feel weaker than a split?",
        answer:
          "Because it exhausts air. Every cubic metre of hot air it pushes out through the duct has to be replaced, and the replacement comes from a corridor or balcony at 30°C+. A split moves heat, not air, so its capacity is not spent fighting its own exhaust.",
      },
      {
        question: "Do you install or service portable units?",
        answer:
          "No. Our scope is wall-mounted, cassette and ceiling-suspended systems. There are no rows for portable or window units in the price list, so we would rather say that plainly than quote a number we do not stand behind.",
      },
      {
        question: "My landlord will not allow drilling. What are my options?",
        answer:
          "A portable unit is the honest one, with the window sealed by a proper kit. The next best is asking whether a bracket on an approved outdoor position would be acceptable — some landlords agree once the drain route and the bracket are specified.",
      },
      {
        question: "What does a split cost to install in a rented room?",
        answer:
          "RM 360 for a 1.0–1.5 HP wall unit, RM 420 for 2.0–2.5 HP, plus a bracket at RM 50 or RM 85, copper at RM 23–27 a foot and possibly a plug point at RM 150. Get the outdoor position approved first — that is the step that fails.",
      },
      {
        question: "Can a portable unit be moved between rooms every day?",
        answer:
          "It can, but each move breaks the seal on the window kit, and the seal is most of what makes the machine work. If it has to move, seal it properly each time rather than leaving the hose hanging out of an open window.",
      },
    ],
    ms: [
      {
        question: "Mengapa unit mudah alih dengan BTU sama terasa lebih lemah daripada split?",
        answer:
          "Kerana ia mengeluarkan udara. Setiap meter padu udara panas yang ditolaknya keluar melalui saluran perlu diganti, dan penggantinya datang dari koridor atau balkoni pada 30°C ke atas. Split memindahkan haba, bukan udara, jadi kapasitinya tidak dihabiskan melawan ekzosnya sendiri.",
      },
      {
        question: "Adakah anda memasang atau menservis unit mudah alih?",
        answer:
          "Tidak. Skop kami ialah sistem dinding, cassette dan siling tergantung. Tiada baris untuk unit mudah alih atau unit tingkap dalam senarai harga, jadi kami lebih suka menyatakannya terus daripada menyebut nombor yang kami tidak pertanggungjawabkan.",
      },
      {
        question: "Tuan rumah saya tidak membenarkan penggerudian. Apa pilihan saya?",
        answer:
          "Unit mudah alih ialah yang jujur, dengan tingkap dimeterai oleh kit yang betul. Pilihan seterusnya ialah bertanya sama ada braket pada kedudukan luar yang diluluskan boleh diterima — sesetengah tuan rumah bersetuju apabila laluan saliran dan braket dinyatakan.",
      },
      {
        question: "Berapa kos memasang split di bilik sewaan?",
        answer:
          "RM 360 untuk unit dinding 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP, ditambah braket RM 50 atau RM 85, tembaga RM 23–27 sekaki dan mungkin titik plag RM 150. Dapatkan kelulusan kedudukan luar dahulu — di situlah langkah yang gagal.",
      },
      {
        question: "Bolehkah unit mudah alih dialihkan antara bilik setiap hari?",
        answer:
          "Boleh, tetapi setiap kali dialihkan meterai pada kit tingkap terputus, dan meterai itulah sebahagian besar yang menjadikan mesin itu berfungsi. Jika ia perlu berpindah, meterai semula dengan betul setiap kali dan bukan membiarkan hos tergantung pada tingkap terbuka.",
      },
    ],
    zh: [
      {
        question: "同样 BTU 的移动机，为什么比分体机弱？",
        answer:
          "因为它在往外排气。它通过管子推出去的每一立方米热风都要补回来，而补进来的是 30°C 以上的走廊或阳台空气。分体机搬的是热，不是空气，所以它的冷量不会花在跟自己的排气较劲上。",
      },
      {
        question: "你们安装或保养移动机吗？",
        answer:
          "不。我们的范围是壁挂、天花和吊顶悬挂系统。价目表里没有移动机或窗机的行，所以我们宁可直说，也不报一个自己不负责的数字。",
      },
      {
        question: "屋主不让打孔，我有什么选择？",
        answer:
          "诚实的答案是一台移动机，窗户用正经的套板封起来。次一个选择，是问屋主能不能接受装在被批准的室外位置的支架 —— 有些屋主在排水路线和支架写清楚之后就答应了。",
      },
      {
        question: "出租房装分体机要多少钱？",
        answer:
          "壁挂机 1.0–1.5 匹 RM 360、2.0–2.5 匹 RM 420，另加支架 RM 50 或 RM 85、铜管每尺 RM 23–27，可能还有插座 RM 150。先把室外位置批下来 —— 卡住的通常是这一步。",
      },
      {
        question: "移动机可以每天在房间之间搬吗？",
        answer:
          "可以，但每搬一次就破坏一次窗户套板的密封，而密封正是这台机器能起作用的大半原因。一定要搬，就每次重新封好，而不是让管子吊在开着的窗上。",
      },
    ],
  },
  related: {
    services: ["installation", "residential"],
    problems: ["undersizedUnit", "noisy"],
    posts: ["condo-aircond-installation-rules", "aircond-installation-cost-guide", "aircond-hp-room-size-guide"],
  },
};

export default post;
