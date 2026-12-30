import type { BlogPost } from "@/lib/content/types";

/**
 * Seasonal cluster, 3 of 8 — Hari Raya Aidilfitri.
 *
 * The angle is the two directions of travel: what happens to an empty house for
 * eight days in March, and what a house with forty visitors in three days needs
 * that a house with four did not.
 */
const post: BlogPost = {
  slug: "hari-raya-aircond-before-you-balik-kampung",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Hari Raya 2027: what to do with the air-cond before balik kampung, and what to expect on return",
    ms: "Hari Raya 2027: apa perlu buat dengan aircond sebelum balik kampung, dan apa yang dijangka apabila pulang",
    zh: "2027 开斋节：回乡前空调该怎么处理，回来后又会遇到什么",
  },
  excerpt: {
    en: "An empty house for eight days in March, in the wettest part of the year. The five-minute shutdown that prevents a stained ceiling, and the three faults that greet you when you open the door.",
    ms: "Rumah kosong lapan hari pada Mac, dalam bahagian tahun yang paling basah. Penutupan lima minit yang mengelakkan siling berbintik, dan tiga kerosakan yang menyambut anda apabila pintu dibuka.",
    zh: "三月最潮湿的时节，房子空上八天。花五分钟做的关机动作能避免天花板留下水渍，而开门时会迎接您的是三种故障。",
  },
  date: "2026-12-01",
  pricesChecked: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/hari-raya-aircond-before-you-balik-kampung.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A quiet apartment living room with a wall-mounted air-cond switched off, luggage by the door and ketupat hanging in the corner",
      ms: "Ruang tamu apartmen yang sunyi dengan unit aircond dinding dimatikan, bagasi di pintu dan ketupat tergantung di penjuru",
      zh: "安静的公寓客厅，壁挂空调已经关掉，门边放着行李，角落里挂着马来粽",
    },
  },
  body: {
    en: [
      {
        heading: "The calendar, briefly",
        paragraphs: [
          "Hari Raya Aidilfitri 2027 is expected on Wednesday 10 March, with Thursday 11 March as the second day and a third day on Friday 12 March in Melaka only. The date is confirmed by the moon sighting on the evening of Monday 8 March, so it can still move a day earlier. Ramadan is expected to begin on Monday 8 February.",
          "The school break wraps around it — 6 to 14 March in most states, 5 to 13 March in Kedah, Kelantan and Terengganu — which is why the drive out starts on the Friday or Saturday before and the drive back lands on the weekend after. An apartment in Mont Kiara is typically empty for six to nine days.",
        ],
      },
      {
        heading: "Why Ramadan is the better window to book",
        paragraphs: [
          "The fortnight before Raya is the second-busiest of the year, after Chinese New Year. But the middle of Ramadan is quiet: households are fasting, routines are early, and a wash booked in the first ten days of Ramadan gets a slot without an argument.",
          "If you want the unit cleaned before the open house, the useful booking window is 10–28 February. By 1 March, you are in repair-only territory, same as the CNY fortnight.",
        ],
      },
      {
        heading: "Before you leave: five minutes that matter",
        paragraphs: [
          "The unit should not be left wet. Switch it to fan-only mode for twenty to thirty minutes before you turn it off — that dries the coil and the drain pan, and it is the difference between a machine that smells of nothing when you return and one that smells of the last week of March.",
          "Wash the filters and put them back dry. A damp filter left in a closed room for eight days is a mould culture, and you will smell it before you see it.",
          "Pour a litre of water into the drain pan and watch it leave. This is the one check that prevents the worst outcome: a drain that was already half-blocked, a week of no one noticing, and a ceiling stain directly above the bed. The house being empty does not stop the water; it only delays the discovery.",
          "Then switch the isolator off, or leave the unit on standby — either is fine. What is not fine is leaving a timer set to come on at 7pm for guests who are not there, in a room whose drain you have not tested.",
        ],
      },
      {
        heading: "Half of Malaysia is away, and the weather does not care",
        paragraphs: [
          "March is inter-monsoon: heavy afternoon storms, lightning, and rainwater running down walls. The two failures that arrive during a week of storms are a tripped breaker on the first night back, and an outdoor unit that has been standing in water.",
          "A tripped breaker after a week away is usually a surge event rather than a fault in the unit. Reset it once. If it trips again immediately, leave it off and get it looked at — a second reset is how a small board fault becomes a compressor claim.",
          "The outdoor unit should be on a bracket or a pad with 10–15 cm of clearance, and the drain hose should run downhill. If the hose ends in a puddle at the base of the wall, the water has nowhere to go and comes back up the pipe. Bracket pricing is RM 50 for the standard wall bracket and RM 85 for the heavy-duty one; that is often the whole fix.",
        ],
      },
      {
        heading: "The first hour back: three smells and one sound",
        paragraphs: [
          "Go through these before you decide anything, because four of the five have a cheap answer and one does not.",
        ],
        bullets: [
          "Musty for ten minutes then clean — that is the room, not the unit. Open the windows and let it air.",
          "Musty and it stays musty — the coil and blower are carrying mould. This needs a wash, not a spray; aerosol products cover the smell for about a week.",
          "A wet patch on the ceiling, or water running down the wall beside the unit — the drain. Switch it off at the isolator, put a container under it, and book a visit. Do not keep running it to \"see if it clears\".",
          "A unit that starts and stops every few minutes — check the filter first, then the outdoor unit's airflow. Short cycling in a freshly reopened house is far more often a blocked filter than a gas problem.",
          "Completely dead, no display, no beep — the breaker, then the remote's batteries, then the board. The board repair is RM 250–450 for a minor fault and RM 650–1,500 for an inverter board, so the order of checks matters.",
        ],
      },
      {
        heading: "If you are the one hosting",
        paragraphs: [
          "A rumah terbuka turns a living room into a room with forty people in it over three days, and the unit that was adequate for four will hold 26–27°C at best. That is not a fault, and no amount of gas will change it.",
          "What does help: wash the filters on the morning of each big day, keep the outdoor unit clear, and run the unit continuously rather than switching it off between groups — a unit that restarts every hour spends its best effort on the room's heat load instead of the people in it.",
          "If you are adding a unit for a room that will be used by guests, the installation lead time is the constraint, not the price. A standard wall-unit installation is RM 360 for 1.0–1.5 HP, RM 420 for 2.0–2.5 HP and RM 460 for 3.0–3.5 HP, with bracket and piping quoted separately from the same list. Book it three weeks out, not the week of.",
        ],
        table: {
          head: ["Job", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Basic service, wall unit", "RM 120", "RM 140", "RM 170"],
            ["Chemical wash, wall unit", "RM 160", "RM 210", "RM 250"],
            ["Drain cleared during a service", "included", "included", "included"],
            ["Drain pump replacement", "RM 350–550", "RM 350–550", "RM 350–550"],
            ["Wall bracket, standard / heavy-duty", "RM 50 / RM 85", "RM 50 / RM 85", "RM 50 / RM 85"],
          ],
        },
      },
      {
        heading: "And if it waits until after Raya",
        paragraphs: [
          "A unit that needs a wash can wait a fortnight. Nothing in a dirty coil gets worse in a way that costs more money — it gets worse in a way that costs one more wash.",
          "A unit that is dripping, tripping, or making a noise it did not make before should not wait, because those three are the ones where a cheap visit becomes an expensive one. Our diagnostic visit is RM 120, and it is absorbed into a same-visit repair.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kalendar, secara ringkas",
        paragraphs: [
          "Hari Raya Aidilfitri 2027 dijangka pada Rabu 10 Mac, dengan Khamis 11 Mac sebagai hari kedua dan hari ketiga pada Jumaat 12 Mac di Melaka sahaja. Tarikhnya disahkan melalui rukyah hilal pada malam Isnin 8 Mac, jadi ia masih boleh bergerak sehari lebih awal. Ramadan dijangka bermula Isnin 8 Februari.",
          "Cuti sekolah mengelilinginya — 6 hingga 14 Mac di kebanyakan negeri, 5 hingga 13 Mac di Kedah, Kelantan dan Terengganu — sebab itulah perjalanan keluar bermula Jumaat atau Sabtu sebelumnya dan perjalanan pulang tiba pada hujung minggu selepasnya. Sebuah apartmen di Mont Kiara biasanya kosong enam hingga sembilan hari.",
        ],
      },
      {
        heading: "Mengapa Ramadan ialah tetingkap lebih baik untuk menempah",
        paragraphs: [
          "Dua minggu sebelum Raya ialah yang kedua tersibuk dalam setahun, selepas Tahun Baru Cina. Tetapi pertengahan Ramadan sunyi: isi rumah berpuasa, rutin awal, dan cucian yang ditempah dalam sepuluh hari pertama Ramadan mendapat slot tanpa berdebat.",
          "Jika anda mahu unit dicuci sebelum rumah terbuka, tetingkap tempahan yang berguna ialah 10–28 Februari. Menjelang 1 Mac, anda berada dalam wilayah pembaikan sahaja, sama seperti dua minggu Tahun Baru Cina.",
        ],
      },
      {
        heading: "Sebelum bertolak: lima minit yang penting",
        paragraphs: [
          "Unit tidak patut ditinggalkan basah. Tukar ke mod kipas sahaja selama dua puluh hingga tiga puluh minit sebelum dimatikan — itu mengeringkan gegelung dan dulang saliran, dan itulah perbezaan antara mesin yang berbau tiada apa apabila anda pulang dan yang berbau minggu terakhir Mac.",
          "Cuci penapis dan pasang semula dalam keadaan kering. Penapis lembap yang ditinggalkan dalam bilik tertutup selama lapan hari ialah kultur kulat, dan anda akan menghidunya sebelum melihatnya.",
          "Tuang satu liter air ke dalam dulang saliran dan perhatikan ia keluar. Ini satu-satunya pemeriksaan yang mengelakkan hasil terburuk: saliran yang sudah separuh tersumbat, seminggu tiada siapa perasan, dan kesan siling tepat di atas katil. Rumah kosong tidak menghentikan air; ia hanya melambatkan penemuan.",
          "Kemudian matikan isolator, atau biarkan unit pada sedia — kedua-duanya tidak mengapa. Yang tidak mengapa ialah meninggalkan pemasa yang menyala pada 7 malam untuk tetamu yang tiada, di bilik yang salirannya belum diuji.",
        ],
      },
      {
        heading: "Separuh Malaysia pergi, cuaca tidak peduli",
        paragraphs: [
          "Mac ialah monsun antara: ribut petang yang lebat, kilat, dan air hujan mengalir di dinding. Dua kerosakan yang tiba semasa seminggu ribut ialah pemutus yang terpelantik pada malam pertama pulang, dan unit luar yang berdiri dalam air.",
          "Pemutus yang terpelantik selepas seminggu pergi biasanya peristiwa lonjakan, bukan kerosakan pada unit. Set semula sekali. Jika ia terpelantik semula serta-merta, biarkan mati dan dapatkan pemeriksaan — set semula kali kedua ialah cara kerosakan papan kecil menjadi tuntutan kompressor.",
          "Unit luar sepatutnya berada di atas braket atau tapak dengan ruang 10–15 cm, dan hos saliran menurun ke bawah. Jika hos berakhir dalam lopak di pangkal dinding, air tiada tempat pergi dan naik semula ke paip. Harga braket ialah RM 50 untuk braket dinding standard dan RM 85 untuk yang tugas berat; selalunya itulah keseluruhan pembaikannya.",
        ],
      },
      {
        heading: "Jam pertama pulang: tiga bau dan satu bunyi",
        paragraphs: [
          "Lalui ini sebelum membuat keputusan, kerana empat daripada lima ada jawapan murah dan satu tidak.",
        ],
        bullets: [
          "Hapak sepuluh minit kemudian segar — itu biliknya, bukan unitnya. Buka tingkap dan biarkan ia berudara.",
          "Hapak dan kekal hapak — gegelung dan blower membawa kulat. Ini perlu cucian, bukan semburan; produk aerosol menutup bau selama kira-kira seminggu.",
          "Kesan basah pada siling, atau air mengalir di dinding sebelah unit — saliran. Matikan pada isolator, letakkan bekas di bawahnya, dan tempah lawatan. Jangan terus jalankan \"untuk lihat sama ada ia hilang\".",
          "Unit yang hidup dan mati setiap beberapa minit — periksa penapis dahulu, kemudian aliran udara unit luar. Kitaran pendek di rumah yang baru dibuka jauh lebih kerap penapis tersumbat daripada masalah gas.",
          "Mati sepenuhnya, tiada paparan, tiada bip — pemutus, kemudian bateri alat kawalan, kemudian papan. Pembaikan papan ialah RM 250–450 untuk kerosakan kecil dan RM 650–1,500 untuk papan inverter, jadi urutan pemeriksaan penting.",
        ],
      },
      {
        heading: "Jika anda tuan rumah",
        paragraphs: [
          "Rumah terbuka menukar ruang tamu menjadi bilik dengan empat puluh orang sepanjang tiga hari, dan unit yang memadai untuk empat orang akan kekal pada 26–27°C paling baik. Itu bukan kerosakan, dan berapa banyak gas pun tidak mengubahnya.",
          "Yang membantu: cuci penapis pada pagi setiap hari besar, pastikan unit luar lapang, dan jalankan unit secara berterusan dan bukan dimatikan antara kumpulan tetamu — unit yang mula semula setiap jam menghabiskan usaha terbaiknya pada beban haba bilik, bukan pada orang di dalamnya.",
          "Jika anda menambah unit untuk bilik yang akan digunakan tetamu, masa pemasangan ialah kekangan, bukan harga. Pemasangan unit dinding standard ialah RM 360 untuk 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP dan RM 460 untuk 3.0–3.5 HP, dengan braket dan paip disebut berasingan daripada senarai yang sama. Tempah tiga minggu lebih awal, bukan pada minggu itu.",
        ],
        table: {
          head: ["Kerja", "1.0–1.5 HP", "2.0–2.5 HP", "3.0–3.5 HP"],
          rows: [
            ["Servis biasa, unit dinding", "RM 120", "RM 140", "RM 170"],
            ["Cuci kimia, unit dinding", "RM 160", "RM 210", "RM 250"],
            ["Saliran dibersihkan semasa servis", "termasuk", "termasuk", "termasuk"],
            ["Ganti pam saliran", "RM 350–550", "RM 350–550", "RM 350–550"],
            ["Braket dinding, standard / tugas berat", "RM 50 / RM 85", "RM 50 / RM 85", "RM 50 / RM 85"],
          ],
        },
      },
      {
        heading: "Dan jika ia boleh menunggu selepas Raya",
        paragraphs: [
          "Unit yang perlu dicuci boleh menunggu dua minggu. Tiada apa pada gegelung kotor yang menjadi lebih teruk dengan cara yang menelan belanja lebih — ia menjadi lebih teruk dengan cara yang menelan satu cucian tambahan.",
          "Unit yang menitis, terpelantik, atau berbunyi yang tidak ada sebelumnya tidak patut menunggu, kerana tiga itu ialah yang menjadikan lawatan murah menjadi mahal. Lawatan diagnostik kami RM 120, dan ia diserap ke dalam pembaikan pada lawatan yang sama.",
        ],
      },
    ],
    zh: [
      {
        heading: "先把日期弄清楚",
        paragraphs: [
          "2027 年开斋节预计在 3 月 10 日（星期三），3 月 11 日（星期四）是第二天，马六甲另有 3 月 12 日（星期五）第三天。日期以 3 月 8 日（星期一）晚上的观月为准，所以仍可能提前一天。斋戒月预计从 2 月 8 日开始。",
          "学校假期正好把它包在中间 —— 多数州属 3 月 6 日至 14 日，吉打、吉兰丹与登嘉楼 3 月 5 日至 13 日 —— 所以出城在之前的周五或周六，回程落在之后的周末。Mont Kiara 的公寓一般会空上六到九天。",
        ],
      },
      {
        heading: "为什么斋戒月才是比较好的预约窗口",
        paragraphs: [
          "开斋节前两周是全年第二忙，仅次于农历新年。但斋戒月中段很静：家里在封斋，作息提前，斋戒月头十天订的清洗，不用争就有档期。",
          "想在开放门户之前把机器洗好的话，有用的预约窗口是 2 月 10 日至 28 日。到 3 月 1 日，就只剩维修能排 —— 和农历新年前两周一样。",
        ],
      },
      {
        heading: "出门前：值得花的那五分钟",
        paragraphs: [
          "机器不该带着水离开。关机前切到送风模式吹二十到三十分钟 —— 盘管和接水盘会干，这就是回来时一台什么味道都没有、另一台全是三月最后一周味道的分别。",
          "把滤网洗好、晾干再装回。湿滤网在密闭房间里放八天，就是一个霉菌培养皿，您会先闻到它，才看到它。",
          "往接水盘倒一升水，看它流走。这是唯一能挡掉最坏结果的检查：排水本来就半塞、一周没人发现、然后床正上方的天花板出现水渍。房子空着并不会让水停下，只会让您晚一点发现。",
          "然后把隔离开关关掉，或者留在待机 —— 都可以。不可以的是设了晚上七点的定时，给不在家的客人，而且那间房的排水还没试过。",
        ],
      },
      {
        heading: "半个马来西亚都出门了，天气不管这些",
        paragraphs: [
          "三月是季风交替期：午后雷雨大、闪电多、雨水沿墙往下流。一周风雨之后进门的两种故障，是回来第一晚就跳闸，和室外机泡在水里。",
          "离家一周后跳闸，通常是浪涌，不是机器坏。复位一次；如果立刻又跳，就让它关着，安排检查 —— 复位第二次，是小电路板故障变成压缩机索赔的常见路径。",
          "室外机应该装在架子上或基座上，四周留 10–15 厘米，排水管向下倾斜。如果管子末端泡在墙脚的积水里，水没有去处，就会沿管倒灌。标准墙架 RM 50、重载架 RM 85，很多时候整个修法就是这一个支架。",
        ],
      },
      {
        heading: "回来的第一个小时：三种味道，一种声音",
        paragraphs: [
          "在做任何决定之前先过一遍，因为五项里有四项的答案很便宜，只有一项不是。",
        ],
        bullets: [
          "霉味十分钟后散掉 —— 那是房间，不是机器。开窗通风就好。",
          "霉味不散 —— 盘管和风轮里带着霉。这要清洗，不要喷剂；气雾产品只能盖住大约一个星期。",
          "天花板有水渍，或者机器旁边的墙在流水 —— 排水。在隔离开关处关掉，下面放个容器，然后预约上门。不要继续开着「看会不会自己好」。",
          "机器每隔几分钟启停一次 —— 先看滤网，再看室外机出风。刚重新启用的房子里，短循环远比缺气更常见的原因是滤网堵了。",
          "完全没反应，没显示、没提示音 —— 先看电闸，再看遥控器电池，最后才是电路板。小修 RM 250–450、变频板 RM 650–1,500，所以检查顺序值钱。",
        ],
      },
      {
        heading: "如果您是主办的那一家",
        paragraphs: [
          "开放门户把客厅变成三天里进出四十个人的房间，够四个人用的机器，最好也只能压在 26–27°C。那不是故障，加多少气都改变不了。",
          "真正有用的是：每个大日子的早上洗一次滤网、让室外机周围保持空旷、让机器连续运转而不是在两批客人之间关掉 —— 每小时重启一次的机器，力气都花在房间的热负荷上，而不是花在人身上。",
          "如果是为客房加一台机器，卡住的是安装档期，不是价格。标准壁挂机安装 1.0–1.5 匹 RM 360、2.0–2.5 匹 RM 420、3.0–3.5 匹 RM 460，支架与铜管按同一份价目另计。提前三周订，不要等到那一周。",
        ],
        table: {
          head: ["工程", "1.0–1.5 匹", "2.0–2.5 匹", "3.0–3.5 匹"],
          rows: [
            ["壁挂机普通保养", "RM 120", "RM 140", "RM 170"],
            ["壁挂机化学清洗", "RM 160", "RM 210", "RM 250"],
            ["保养时疏通排水", "已包含", "已包含", "已包含"],
            ["更换排水泵", "RM 350–550", "RM 350–550", "RM 350–550"],
            ["墙架，标准 / 重载", "RM 50 / RM 85", "RM 50 / RM 85", "RM 50 / RM 85"],
          ],
        },
      },
      {
        heading: "如果等开斋节后再做也行",
        paragraphs: [
          "只差一次清洗的机器可以等两周。脏盘管不会以更贵的方式变坏 —— 它变坏的方式，只是多一次清洗的费用。",
          "会滴水、会跳闸、会发出以前没有的声音的机器不该等，因为这三样正是「便宜的上门」变成「昂贵的维修」的地方。我们的检查上门是 RM 120，当天修好就并入维修费。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Should I switch the air-cond off at the isolator before leaving for a week?",
        answer:
          "Either off at the isolator or left on standby is fine, provided the coil has been dried in fan mode and the drain has been tested. What matters is not leaving a timer running for an empty room, and not leaving a unit that was already dripping.",
      },
      {
        question: "The house was empty for eight days and now the unit smells. Do I need a wash?",
        answer:
          "If the smell clears within ten minutes of running, air the room and leave it. If it stays, the mould is on the coil and in the blower housing, and a chemical wash at RM 160–250 for a wall unit is the job that removes it rather than covering it.",
      },
      {
        question: "The breaker tripped on the first night back. Is the unit damaged?",
        answer:
          "Probably not. A week of March storms means surges, and one reset is normal. If it trips again straight away, stop resetting and get it checked — repeated resets are how a board fault becomes a compressor problem.",
      },
      {
        question: "Can I get a unit installed before Raya if I book now?",
        answer:
          "Three weeks ahead, usually yes; the week of, usually no. The installation price is unchanged by the season — RM 360 for a 1.0–1.5 HP wall unit — but the slot is what runs out, and the bracket and piping are quoted from the same published list.",
      },
      {
        question: "Is it cheaper to service during Ramadan?",
        answer:
          "The price is the same all year. What is different is availability: the first ten days of Ramadan are quiet, and the fortnight before Raya is not. Booking early buys you the date you want, not a discount.",
      },
    ],
    ms: [
      {
        question: "Patutkah saya matikan aircond pada isolator sebelum pergi seminggu?",
        answer:
          "Sama ada dimatikan pada isolator atau dibiarkan sedia, tidak mengapa, asalkan gegelung telah dikeringkan dalam mod kipas dan saliran telah diuji. Yang penting ialah tidak meninggalkan pemasa berjalan untuk bilik kosong, dan tidak meninggalkan unit yang sudah menitis.",
      },
      {
        question: "Rumah kosong lapan hari dan sekarang unit berbau. Perlukah cucian?",
        answer:
          "Jika bau hilang dalam sepuluh minit selepas dijalankan, buka tingkap dan biarkan. Jika kekal, kulat ada pada gegelung dan dalam selongsong blower, dan cucian kimia RM 160–250 untuk unit dinding ialah kerja yang menghilangkannya dan bukan menutupnya.",
      },
      {
        question: "Pemutus terpelantik pada malam pertama pulang. Unit rosak?",
        answer:
          "Berkemungkinan tidak. Seminggu ribut Mac bermakna lonjakan, dan satu set semula adalah normal. Jika ia terpelantik semula terus, berhenti menekan dan dapatkan pemeriksaan — set semula berulang ialah cara kerosakan papan menjadi masalah kompressor.",
      },
      {
        question: "Boleh pasang unit sebelum Raya jika saya tempah sekarang?",
        answer:
          "Tiga minggu lebih awal, biasanya boleh; pada minggu itu, biasanya tidak. Harga pemasangan tidak berubah dengan musim — RM 360 untuk unit dinding 1.0–1.5 HP — tetapi slot yang habis, dan braket serta paip disebut daripada senarai yang sama.",
      },
      {
        question: "Adakah lebih murah untuk servis semasa Ramadan?",
        answer:
          "Harganya sama sepanjang tahun. Yang berbeza ialah ketersediaan: sepuluh hari pertama Ramadan sunyi, dua minggu sebelum Raya tidak. Menempah awal membeli tarikh yang anda mahu, bukan diskaun.",
      },
    ],
    zh: [
      {
        question: "出门一周前，要不要把空调的隔离开关关掉？",
        answer:
          "关隔离、或留待机都可以，前提是用送风把盘管吹干、排水也试过。真正要紧的是别给空房间留一个定时，也别把一台本来就在滴水的机器丢下不管。",
      },
      {
        question: "房子空了八天，回来机器有味道。要清洗吗？",
        answer:
          "开机十分钟内味道散掉，就开窗通风、放着不管。味道留着，霉就在盘管和风轮壳里，壁挂机 RM 160–250 的化学清洗才是把它去掉、而不是盖住的做法。",
      },
      {
        question: "回来第一晚就跳闸，机器坏了吗？",
        answer:
          "多半没有。三月的风雨意味着一周的浪涌，复位一次是正常的。如果立刻又跳，就别再按，安排检查 —— 反复复位，是电路板故障变成压缩机问题的常见路径。",
      },
      {
        question: "现在预约，开斋节前能装上一台吗？",
        answer:
          "提前三周通常可以，那一周通常不行。安装价不随季节变 —— 1.0–1.5 匹壁挂机 RM 360 —— 会用完的是档期，支架和铜管按同一份公布价目另计。",
      },
      {
        question: "斋戒月期间保养比较便宜吗？",
        answer:
          "全年同价。不一样的是档期：斋戒月头十天很空，开斋节前两周不空。早点订，买到的是您要的日期，不是折扣。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "installation"],
    problems: ["badSmell", "waterLeaking", "tripping"],
    posts: ["aircond-mould-prevention", "aircond-tripping-breaker", "how-often-to-service-aircond"],
  },
};

export default post;
