import type { BlogPost } from "@/lib/content/types";

/**
 * Technical guide — the two invisible steps of a good installation.
 *
 * A customer cannot see the difference between an install that was vacuumed and
 * one that was not, until year three. This is the page that makes the invisible
 * step visible, without turning into a lecture on refrigeration practice.
 */
const post: BlogPost = {
  slug: "aircond-vacuum-and-nitrogen",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "The two steps you cannot see on installation day: nitrogen and vacuum",
    ms: "Dua langkah yang tidak kelihatan pada hari pemasangan: nitrogen dan vakum",
    zh: "安装当天看不见的两步：氮气与抽真空",
  },
  excerpt: {
    en: "A new unit can be fitted in three hours and still be ruined by what was left inside the pipes. Moisture and air are the two things a vacuum removes — and the reason a unit that never got one loses its compressor in year three.",
    ms: "Unit baharu boleh dipasang dalam tiga jam dan masih dibinasakan oleh apa yang tertinggal di dalam paip. Lembapan dan udara ialah dua perkara yang dikeluarkan oleh vakum — dan sebabnya unit yang tidak pernah divakum kehilangan kompressornya pada tahun ketiga.",
    zh: "新机三小时就能装好，却可能被留在管子里的东西毁掉。水分和空气，是抽真空要拿掉的两样东西 —— 也是没抽过真空的机器在第三年烧掉压缩机的原因。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-vacuum-and-nitrogen.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A vacuum pump and manifold gauge set connected to the service ports of a newly installed outdoor air-conditioner unit on a balcony",
      ms: "Pam vakum dan set tolok manifold disambungkan ke port servis unit penghawa dingin luar yang baru dipasang di balkoni",
      zh: "阳台上新装的空调室外机，检修口接着真空泵和压力表组",
    },
  },
  body: {
    en: [
      {
        heading: "The install looks finished. The pipes may not be clean.",
        paragraphs: [
          "A split system arrives with its refrigerant sealed inside the outdoor unit and its pipes open to the air. Between those two facts sits the part of the job nobody photographs: the lines have to be joined, pressure-tested, emptied of air and moisture, and only then charged.",
          "Skip that, and the unit will still run on day one. It cools, it is quiet, the invoice is paid. What was left inside — nitrogen-displacing air is fine, but air and water are not — begins a reaction that ends with a compressor, usually in year two or three, usually outside the workmanship warranty.",
          "This is the reason the cheapest installation and the most expensive one can look identical from the sofa. The difference is an hour of a pump running and a bottle of nitrogen, and neither leaves a mark on the wall.",
        ],
      },
      {
        heading: "What moisture does inside a sealed loop",
        paragraphs: [
          "Refrigeration oil and water are not friends. Moisture in the circuit reacts with the oil and the refrigerant to form acids, and those acids attack the varnish on the compressor windings. The winding fails, the compressor is condemned, and the fault looks electrical — because by then it is.",
          "Water also freezes. The expansion device is the coldest point in the loop, and a droplet of moisture arriving there can freeze into a plug, which is why a system with a badly installed line can ice at the outdoor unit while the indoor coil is clear.",
          "And there is a third contaminant that comes from the installer's own torch. Brazing copper in air oxidises the inside of the pipe into black copper oxide flakes. Those flakes travel, and they block a capillary tube or an electronic expansion valve with something no gauge will diagnose cleanly. Flowing nitrogen through the pipe while it is brazed prevents the oxide forming at all.",
        ],
      },
      {
        heading: "The four steps, in order",
        paragraphs: [
          "Nitrogen purge while brazing: the pipe is filled with dry nitrogen so the inside cannot oxidise. It costs the installer a regulator and a bottle, and it is the difference between a clean bore and a pipe full of soot.",
          "Pressure test: the joined system is pressurised with dry nitrogen — not with refrigerant — and left to stand. If the pressure holds, the joints are sound. If it drops, there is a leak to find now, on an empty system, rather than in six months with gas in it.",
          "Vacuum: a pump pulls the circuit down to a deep vacuum, boiling off any moisture left in the pipes. This is not a two-minute formality at the end of the day; on a small split it is measured in tens of minutes, and the pump's job is to remove water, not to look busy.",
          "Hold and charge: the vacuum is isolated and watched. A gauge that creeps back up means there is still moisture or still a leak. Only a system that holds is charged — and it is charged by weight or by measured subcooling, not by \"that feels about right\".",
        ],
        table: {
          head: ["Step", "What it removes", "What it protects"],
          rows: [
            ["Nitrogen purge while brazing", "Copper oxide flakes from the inside of the pipe", "The capillary tube or expansion valve, months later"],
            ["Pressure test with dry nitrogen", "Nothing — it proves the joints hold", "A leak found now, not after the wall is made good"],
            ["Deep vacuum", "Air and moisture in the lines", "The compressor oil and windings — RM 450–800 if it fails"],
            ["Vacuum hold test", "Confirms both of the above", "The gas charge at RM 3 per PSI, which should not be needed for years"],
          ],
        },
      },
      {
        heading: "What you can actually watch on the day",
        paragraphs: [
          "You do not need to understand subcooling to check this. A vacuum pump is a small blue or red machine with hoses; a manifold gauge set is a pair of dials; a nitrogen regulator is a bottle with a gauge on top. If none of that appears on installation day, ask when the lines are going to be evacuated.",
          "The honest answer includes time. A three-hour installation of a single wall unit includes the pump running for a good part of it, and the technician should be willing to show you the gauge holding after the pump is switched off.",
          "The answer that should worry you is the old shortcut: opening the service valve to let a little refrigerant out and \"push the air out\". That is not a vacuum. It leaves the moisture exactly where it was and adds a gas top-up to the invoice.",
        ],
      },
      {
        heading: "How a skipped vacuum shows up later",
        paragraphs: [
          "Year one, nothing. Year two, a system that cools a little less than it used to, with clean filters and a clean coil, and no leak found on test. Year three, an icing pattern at the outdoor unit, or a compressor that trips on start, or oil that comes out black when a repair is finally opened.",
          "The failure is not a single dramatic event, which is why it is hard to attribute. By the time the compressor is condemned, the installation is long finished, the technician who did it may be gone, and the workmanship warranty — one month on our work — has no bearing on a fault that took 30 months to surface.",
          "This is also why an extended compressor warranty from a manufacturer rarely helps a badly installed unit: the warranty covers the part, and the cause is in the pipework the manufacturer never saw.",
        ],
      },
      {
        heading: "What it costs, and what it does not",
        paragraphs: [
          "The vacuum and the nitrogen purge are not extra rows. They are inside the installation row: RM 360, RM 420 or RM 460 for a wall unit by capacity band, RM 390 to RM 650 for a cassette. Nothing on our list bills them separately, because they are not optional steps — they are the installation.",
          "What is genuinely extra is the pipe and the materials: copper at RM 23–35 a foot by band, insulation RM 9 a foot, casing RM 15, wire RM 12. A long run costs more and takes longer to evacuate, which is one of the reasons the extra pipe is priced by length rather than bundled.",
          "And what it cannot be priced at is a system flush after the fact. There is no row for it, because it is not a service we sell on a domestic split — once the acid has reached the windings, the honest answer is a compressor at RM 450–800, or a new unit.",
        ],
      },
      {
        heading: "One question for the quotation stage",
        paragraphs: [
          "Ask: \"will the lines be pressure-tested with nitrogen and vacuumed before charging, and how long will the pump run?\" A supplier who installs properly answers without hesitation and may tell you the pump time is not something they can promise in minutes, because it depends on the run and the weather.",
          "A supplier who says the gas pressure will push the air out has told you what the next three years look like. It is not a negotiation about price; it is a description of a different job.",
          "It also gives you something to check at the end: ask for the pressure test result and the vacuum hold on the job sheet. If the answer is a shrug, the installation row was paid for a job that was not done.",
        ],
      },
    ],
    ms: [
      {
        heading: "Pemasangan nampak siap. Paipnya mungkin tidak bersih.",
        paragraphs: [
          "Sistem split tiba dengan refrigeran termeterai di dalam unit luar dan paipnya terbuka kepada udara. Di antara dua fakta itu terletak bahagian kerja yang tiada siapa bergambar: talian perlu disambung, diuji tekanan, dikosongkan udara dan lembapan, dan hanya selepas itu diisi.",
          "Langkau itu, dan unit tetap berjalan pada hari pertama. Ia menyejukkan, ia senyap, invois dibayar. Apa yang tertinggal di dalam — udara yang disesarkan nitrogen tidak mengapa, tetapi udara dan air tidak — memulakan tindak balas yang berakhir dengan kompressor, biasanya pada tahun kedua atau ketiga, biasanya di luar jaminan kerja.",
          "Inilah sebabnya pemasangan termurah dan termahal boleh kelihatan serupa dari sofa. Bezanya sejam pam berjalan dan sebotol nitrogen, dan tiada satu pun meninggalkan kesan pada dinding.",
        ],
      },
      {
        heading: "Apa yang lembapan lakukan dalam gelung tertutup",
        paragraphs: [
          "Minyak penyejukan dan air bukan kawan. Lembapan dalam litar bertindak balas dengan minyak dan refrigeran membentuk asid, dan asid itu menyerang varnis pada gegelung wayar kompressor. Wayar gagal, kompressor dihukum, dan kerosakan kelihatan elektrik — kerana pada masa itu ia memang elektrik.",
          "Air juga membeku. Alat pengembangan ialah titik paling sejuk dalam gelung, dan setitis lembapan yang tiba di situ boleh membeku menjadi penyumbat, sebab itulah sistem dengan talian yang dipasang buruk boleh berais di unit luar sedangkan gegelung dalaman bersih.",
          "Dan ada bahan pencemar ketiga yang datang daripada torch pemasang sendiri. Membraz tembaga di udara mengoksidakan bahagian dalam paip menjadi kepingan oksida tembaga hitam. Kepingan itu bergerak, dan ia menyumbat tiub kapilari atau injap pengembangan elektronik dengan sesuatu yang tiada tolok dapat mendiagnosis dengan bersih. Mengalirkan nitrogen melalui paip semasa ia dibraz menghalang oksida itu terbentuk sama sekali.",
        ],
      },
      {
        heading: "Empat langkah, mengikut urutan",
        paragraphs: [
          "Sesaran nitrogen semasa membraz: paip diisi dengan nitrogen kering supaya bahagian dalam tidak boleh teroksida. Ia memerlukan pengatur dan botol pada pemasang, dan ia ialah perbezaan antara laluan bersih dan paip penuh jelaga.",
          "Ujian tekanan: sistem yang telah disambung ditekan dengan nitrogen kering — bukan dengan refrigeran — dan dibiarkan berdiri. Jika tekanan bertahan, sambungannya kukuh. Jika ia turun, ada kebocoran untuk dicari sekarang, pada sistem kosong, dan bukan dalam enam bulan dengan gas di dalamnya.",
          "Vakum: pam menarik litar ke vakum dalam, mendidihkan sebarang lembapan yang tinggal dalam paip. Ini bukan formaliti dua minit di penghujung hari; pada split kecil ia diukur dalam puluhan minit, dan tugas pam ialah membuang air, bukan kelihatan sibuk.",
          "Tahan dan isi: vakum diasingkan dan diperhati. Tolok yang merangkak naik bermakna masih ada lembapan atau masih ada kebocoran. Hanya sistem yang bertahan diisi — dan ia diisi mengikut berat atau subcooling yang diukur, bukan \"rasa macam betul\".",
        ],
        table: {
          head: ["Langkah", "Apa yang dibuang", "Apa yang dilindungi"],
          rows: [
            ["Sesaran nitrogen semasa membraz", "Kepingan oksida tembaga dari dalam paip", "Tiub kapilari atau injap pengembangan, berbulan kemudian"],
            ["Ujian tekanan dengan nitrogen kering", "Tiada — ia membuktikan sambungan kukuh", "Kebocoran ditemui sekarang, bukan selepas dinding siap"],
            ["Vakum dalam", "Udara dan lembapan dalam talian", "Minyak dan gegelung wayar kompressor — RM 450–800 jika gagal"],
            ["Ujian tahan vakum", "Mengesahkan kedua-duanya", "Cas gas pada RM 3 per PSI, yang tidak sepatutnya perlu bertahun-tahun"],
          ],
        },
      },
      {
        heading: "Apa yang sebenarnya boleh anda tonton pada hari itu",
        paragraphs: [
          "Anda tidak perlu memahami subcooling untuk memeriksa ini. Pam vakum ialah mesin kecil biru atau merah dengan hos; set tolok manifold ialah sepasang dail; pengatur nitrogen ialah botol dengan tolok di atasnya. Jika tiada satu pun muncul pada hari pemasangan, tanya bila talian akan dikosongkan.",
          "Jawapan jujur termasuk masa. Pemasangan tiga jam untuk satu unit dinding termasuk pam berjalan sebahagian besar daripadanya, dan juruteknik wajar bersedia menunjukkan tolok yang bertahan selepas pam dimatikan.",
          "Jawapan yang patut merisaukan anda ialah jalan pintas lama: membuka injap servis untuk membiarkan sedikit refrigeran keluar dan \"menolak udara keluar\". Itu bukan vakum. Ia meninggalkan lembapan tepat di tempatnya dan menambah tambahan gas pada invois.",
        ],
      },
      {
        heading: "Bagaimana vakum yang dilangkau muncul kemudian",
        paragraphs: [
          "Tahun satu, tiada apa. Tahun dua, sistem yang menyejukkan sedikit kurang daripada dahulu, dengan penapis bersih dan gegelung bersih, dan tiada kebocoran ditemui dalam ujian. Tahun tiga, corak berais di unit luar, atau kompressor yang terpadam semasa mula, atau minyak yang keluar hitam apabila pembaikan akhirnya dibuka.",
          "Kegagalan itu bukan satu peristiwa dramatik, sebab itulah ia sukar dikaitkan. Apabila kompressor dihukum, pemasangan sudah lama siap, juruteknik yang melakukannya mungkin sudah tiada, dan jaminan kerja — satu bulan pada kerja kami — tidak terpakai pada kerosakan yang mengambil 30 bulan untuk muncul.",
          "Inilah juga sebabnya jaminan kompressor lanjutan daripada pengeluar jarang membantu unit yang dipasang buruk: jaminan meliputi bahagiannya, dan puncanya berada dalam paip yang tidak pernah dilihat pengeluar.",
        ],
      },
      {
        heading: "Apa kosnya, dan apa tidak",
        paragraphs: [
          "Vakum dan sesaran nitrogen bukan baris tambahan. Ia di dalam baris pemasangan: RM 360, RM 420 atau RM 460 untuk unit dinding mengikut jalur kapasiti, RM 390 hingga RM 650 untuk cassette. Tiada apa dalam senarai kami mengenakannya secara berasingan, kerana ia bukan langkah pilihan — ia ialah pemasangannya.",
          "Yang benar-benar tambahan ialah paip dan bahan: tembaga RM 23–35 sekaki mengikut jalur, penebat RM 9 sekaki, selongsong RM 15, wayar RM 12. Laluan panjang berharga lebih dan mengambil masa lebih lama untuk divakum, dan itulah salah satu sebab paip tambahan dihargakan mengikut panjang dan bukan dibundel.",
          "Dan yang tidak dapat dihargakan ialah pembilasan sistem selepas kejadian. Tiada baris untuknya, kerana ia bukan servis yang kami jual pada split domestik — apabila asid sudah sampai ke gegelung wayar, jawapan jujur ialah kompressor pada RM 450–800, atau unit baharu.",
        ],
      },
      {
        heading: "Satu soalan untuk peringkat sebut harga",
        paragraphs: [
          "Tanya: \"adakah talian akan diuji tekanan dengan nitrogen dan divakum sebelum diisi, dan berapa lama pam akan berjalan?\" Pembekal yang memasang dengan betul menjawab tanpa teragak-agak dan mungkin memberitahu bahawa masa pam bukan sesuatu yang boleh dijanjikan dalam minit, kerana ia bergantung pada laluan dan cuaca.",
          "Pembekal yang berkata tekanan gas akan menolak udara keluar telah memberitahu anda rupa tiga tahun akan datang. Ia bukan rundingan tentang harga; ia penerangan tentang kerja yang berbeza.",
          "Ia juga memberi anda sesuatu untuk diperiksa di akhir: minta keputusan ujian tekanan dan tahan vakum pada helaian kerja. Jika jawapannya angkat bahu, baris pemasangan telah dibayar untuk kerja yang tidak dibuat.",
        ],
      },
    ],
    zh: [
      {
        heading: "装完了，管子未必干净",
        paragraphs: [
          "分体机出厂时冷媒封在室外机里，管子是对着空气敞开的。这两件事之间，就是没人拍照的那一段：管路要接、要试压、要把空气和水分排掉，然后才能充注。",
          "跳过这一段，机器第一天照样转。会冷、安静、发票照付。但留在管子里的东西 —— 用氮气推走的空气没问题，空气和水不行 —— 会开始一场反应，结局通常是第二或第三年的一台压缩机，而且通常不在施工保修范围内。",
          "这就是为什么最便宜的安装和最贵的安装，从沙发上看起来一模一样。差别是一个小时的空泵和一瓶氮气，两样都不会在墙上留下痕迹。",
        ],
      },
      {
        heading: "水分在密闭回路里做什么",
        paragraphs: [
          "冷冻油和水不是朋友。回路里的水分与油、冷媒反应生成酸，酸去腐蚀压缩机漆包线的漆膜。线烧了，压缩机被判死，故障看起来是电气问题 —— 到那时候它确实是。",
          "水还会结冰。节流装置是整个回路最冷的地方，一滴水到了那里能冻成一个塞子，这就是为什么管路装得不好的机器，室外机会结冰，而室内盘管干干净净。",
          "还有第三样污染物，来自安装师傅自己的焊枪。铜管在空气里钎焊，管内壁会氧化成黑色的氧化铜碎屑。碎屑会流动，会堵住毛细管或电子膨胀阀，而且是任何压力表都诊断不干净的堵。焊接时管内通流动氮气，氧化物根本不会生成。",
        ],
      },
      {
        heading: "四个步骤，按顺序",
        paragraphs: [
          "焊接时通氮：管内充干燥氮气，内壁就无法氧化。这要安装方多一个减压阀和一瓶气，换来的是干净的管腔，而不是一管子煤灰。",
          "试压：接好的系统用干燥氮气打压 —— 不是用冷媒 —— 然后静置。压力守得住，接头就是好的；压力掉了，就得现在找漏，在一个空系统上找，而不是半年后带着冷媒找。",
          "抽真空：真空泵把回路抽到深度真空，把管里残留的水分沸出来。这不是收工前两分钟走个形式；小分体机要按几十分钟算，泵的任务是把水抽走，不是看起来在忙。",
          "保真空后充注：关掉泵、隔离真空、盯表。表针往回爬，说明还有水，或者还有漏。守得住的系统才充注 —— 而且按重量或实测过冷度充，不靠「差不多吧」。",
        ],
        table: {
          head: ["步骤", "拿掉什么", "保护什么"],
          rows: [
            ["焊接时通氮", "管内壁的氧化铜碎屑", "几个月后的毛细管或膨胀阀"],
            ["干燥氮气试压", "什么都不拿 —— 它证明接头不漏", "现在就找到漏，而不是墙补好以后"],
            ["深度抽真空", "管路里的空气和水分", "压缩机油和漆包线 —— 坏了是 RM 450–800"],
            ["保真空测试", "确认上面两件事", "每 PSI RM 3 的冷媒，本来好几年都不该动"],
          ],
        },
      },
      {
        heading: "当天您真正能看到的",
        paragraphs: [
          "不需要懂过冷度也能查这件事。真空泵是一台带管子的蓝或红色小机器；压力表组是两只表；氮气减压阀是瓶子上带表。安装那天这些一样都没出现，就问一句：管路什么时候抽真空。",
          "诚实的回答里包含时间。单台壁挂机三小时的安装，泵要跑掉其中一大截，而且师傅应该愿意在关泵之后给您看表是守住的。",
          "该担心的回答是那句老捷径：开一点检修阀让冷媒冲出来「把空气顶出去」。那不是抽真空。水分原封不动留在原地，账单上还多一笔冷媒。",
        ],
      },
      {
        heading: "省掉的那次真空，后来怎么显现",
        paragraphs: [
          "第一年，什么都没有。第二年，滤网干净、盘管干净、测漏也测不出，但就是没以前冷。第三年，室外机出现结冰的花样，或者压缩机启动即跳，或者终于拆开维修时，油是黑的。",
          "它不是一个戏剧性的事件，所以很难归因。等压缩机被判死，安装早就结束，当初装的师傅可能已经不在了；而施工保修 —— 我们这边是一个月 —— 管不了一个三十个月才浮出来的故障。",
          "这也是为什么厂家给的压缩机延长保修，救不了一台装坏的机器：保修保的是那个零件，而病因在厂家从没见过的管路里。",
        ],
      },
      {
        heading: "要花什么，不花什么",
        paragraphs: [
          "抽真空和通氮不是额外的行。它们在安装那一行里面：壁挂机按档位 RM 360 / 420 / 460，天花机 RM 390–650。我们价目上没有任何一项单独收这个钱，因为它们不是可选项 —— 它们就是安装本身。",
          "真正另算的是管和材料：铜管按档位每尺 RM 23–35、保温每尺 RM 9、管槽 RM 15、电线 RM 12。管路长，花费更高、抽真空也更久，这也是为什么加长管按长度计价，而不是打包。",
          "没法事后定价的是系统冲洗。价目上没有这一行，因为我们不在家用分体机上卖这项服务 —— 酸一旦到了漆包线，诚实的答案是 RM 450–800 的压缩机，或者换机。",
        ],
      },
      {
        heading: "报价阶段问一句就够",
        paragraphs: [
          "问：「管路会不会用氮气试压、充注前抽真空？泵要跑多久？」装得规矩的供应商会直接回答，也可能说明泵的时长没法按分钟保证，要看管路长度和天气。",
          "说「用冷媒压力把空气顶出去」的那家，已经把您未来三年描述清楚了。这不是在谈价钱，这是在描述另一个活。",
          "它还给了您一个收尾时可以核的东西：要试压结果和保真空记录。如果答案是耸肩，那笔安装费买的是一个没做的活。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How long should the vacuum pump run on a normal house install?",
        answer:
          "Tens of minutes on a small split, and longer on a long run or in humid weather, because the pump is removing water rather than just air. The number that matters is not minutes — it is that the gauge holds after the pump stops.",
      },
      {
        question: "Is opening the valve to let gas push the air out the same thing?",
        answer:
          "No, and it is the opposite of a vacuum. It leaves the moisture in the pipes, wastes refrigerant and adds a gas charge to the invoice. A system charged this way can run for two years before the damage shows.",
      },
      {
        question: "Does the installation price include the vacuum?",
        answer:
          "Yes — it is inside the installation row, RM 360–460 for a wall unit and RM 390–650 for a cassette by band. No published row bills it separately, because it is not an optional extra; it is the installation.",
      },
      {
        question: "How would I know my unit was installed without one?",
        answer:
          "There is no test that proves it directly. The pattern is a unit that cools slightly less each year with clean filters and no leak found, then icing at the outdoor unit or a compressor that trips on start. By then the cause is inside the loop.",
      },
      {
        question: "Can a system be flushed and saved later?",
        answer:
          "Not as a priced service from us, and not reliably once acid has reached the windings. There is no flush row on our list; the honest options on a domestic split at that point are a compressor repair at RM 450–800 or a new unit.",
      },
    ],
    ms: [
      {
        question: "Berapa lama pam vakum patut berjalan pada pemasangan rumah biasa?",
        answer:
          "Puluhan minit pada split kecil, dan lebih lama pada laluan panjang atau cuaca lembap, kerana pam membuang air dan bukan sekadar udara. Angka yang penting bukan minit — tetapi tolok yang bertahan selepas pam berhenti.",
      },
      {
        question: "Adakah membuka injap untuk membiarkan gas menolak udara keluar sama?",
        answer:
          "Tidak, dan ia bertentangan dengan vakum. Ia meninggalkan lembapan dalam paip, membazirkan refrigeran dan menambah cas gas pada invois. Sistem yang diisi begitu boleh berjalan dua tahun sebelum kerosakan muncul.",
      },
      {
        question: "Adakah harga pemasangan termasuk vakum?",
        answer:
          "Ya — ia di dalam baris pemasangan, RM 360–460 untuk unit dinding dan RM 390–650 untuk cassette mengikut jalur. Tiada baris diterbitkan mengenakannya berasingan, kerana ia bukan tambahan pilihan; ia ialah pemasangannya.",
      },
      {
        question: "Bagaimana saya tahu unit saya dipasang tanpa vakum?",
        answer:
          "Tiada ujian yang membuktikannya secara langsung. Coraknya ialah unit yang menyejukkan sedikit kurang setiap tahun dengan penapis bersih dan tiada kebocoran ditemui, kemudian berais di unit luar atau kompressor yang terpadam semasa mula. Pada masa itu puncanya sudah di dalam gelung.",
      },
      {
        question: "Bolehkah sistem dibilas dan diselamatkan kemudian?",
        answer:
          "Bukan sebagai servis berharga daripada kami, dan tidak boleh diharap apabila asid sudah sampai ke gegelung wayar. Tiada baris bilasan dalam senarai kami; pilihan jujur pada split domestik ketika itu ialah pembaikan kompressor RM 450–800 atau unit baharu.",
      },
    ],
    zh: [
      {
        question: "一般住宅安装，真空泵要跑多久？",
        answer:
          "小分体机按几十分钟算；管路长或天气潮，要更久，因为泵抽的是水，不只是空气。要紧的不是分钟数 —— 是关泵之后表守不守得住。",
      },
      {
        question: "开阀让冷媒把空气顶出去，是一回事吗？",
        answer:
          "不是，而且正好相反。水分原样留在管里，冷媒白费，账单上还多一笔冷媒。这样充注的系统，可能跑两年才显出问题。",
      },
      {
        question: "安装价里含抽真空吗？",
        answer:
          "含 —— 在安装那一行里面，壁挂机按档位 RM 360–460，天花机 RM 390–650。公布价目没有任何一项单独收这个，因为这不是可选项，这就是安装。",
      },
      {
        question: "怎么知道我家机器装的时候没抽？",
        answer:
          "没有哪个检测能直接证明。它的样子是：滤网干净、测不出漏，但年年比上一年差一点；然后室外机结冰，或者压缩机启动即跳。到那时病因已经在回路里面了。",
      },
      {
        question: "以后冲洗系统还能救回来吗？",
        answer:
          "我们不当成一项收费服务做，而且酸到了漆包线就没法可靠地救。价目上没有冲洗这一行；家用分体到那一步，诚实的选项是 RM 450–800 修压缩机，或换机。",
      },
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["notCooling", "compressor"],
    posts: ["aircond-installation-checklist", "aircond-installation-mistakes", "aircond-gas-leak-check"],
  },
};

export default post;
