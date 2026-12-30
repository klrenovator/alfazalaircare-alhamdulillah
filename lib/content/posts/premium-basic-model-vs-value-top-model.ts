import type { BlogPost } from "@/lib/content/types";

/**
 * Comparison, 27 of 30 — a premium brand's entry model against a value brand's
 * top model, at roughly the same price.
 *
 * The argument is not which brand is better. It is that the two machines spend
 * the same money on different things: one on the parts channel, the other on
 * features — and our board prices are where that difference finally shows up on
 * an invoice.
 */
const post: BlogPost = {
  slug: "premium-basic-model-vs-value-top-model",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Same price: a premium brand's basic model, or a value brand's top model?",
    ms: "Harga sama: model asas jenama premium, atau model teratas jenama nilai?",
    zh: "同样的价钱：大牌的入门款，还是小牌的顶配？",
  },
  excerpt: {
    en: "At the same price the two machines are not spending your money on the same thing. One buys a parts channel you can still use in year eight; the other buys features that are the first to fail — and our board rows show what that costs.",
    ms: "Pada harga yang sama, kedua-dua mesin tidak membelanjakan wang anda pada perkara yang sama. Satu membeli saluran alat ganti yang masih boleh digunakan pada tahun kelapan; satu lagi membeli ciri yang paling dahulu rosak — dan baris papan kami menunjukkan kosnya.",
    zh: "同样的价钱，两台机器把钱花在不同的地方。一台买的是第八年还用得上的零件渠道；另一台买的是最先坏的那些功能 —— 我们的电路板价目说明了这笔账。",
  },
  differentiator: {
    en: "The decision is not the badge, it is what the money bought: a premium entry model buys parts availability and a board somebody can still supply in year eight, a value top model buys features — and the feature is the part that fails first, at RM 350–1,500.",
    ms: "Keputusannya bukan lambang, tetapi apa yang wang itu beli: model asas premium membeli ketersediaan alat ganti dan papan yang masih boleh dibekalkan pada tahun kelapan, model teratas nilai membeli ciri — dan ciri itulah bahagian yang rosak dahulu, pada RM 350–1,500.",
    zh: "要定的不是那个牌子，而是这笔钱买到了什么：大牌入门款买的是零件供应，第八年还有人供板；小牌顶配买的是功能 —— 而功能恰恰是最先坏的那一部分，代价 RM 350–1,500。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/premium-basic-model-vs-value-top-model.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Two wall-mounted air-cond indoor units side by side on a white wall, one plain and one with a display panel and extra vents",
      ms: "Dua unit dalaman aircond dinding bersebelahan di dinding putih, satu polos dan satu dengan panel paparan serta bolong tambahan",
      zh: "白墙上一左一右两台壁挂冷气室内机，一台素净、一台带显示屏和额外风口",
    },
  },
  body: {
    en: [
      {
        heading: "The same RM 2,000 buys two different bets",
        paragraphs: [
          "Walk into a shop at a mid-range budget and two machines will sit next to each other at almost the same price: a well-known brand's entry-level 1.5 HP, and a less-known brand's top-of-range 1.5 HP with a display, wifi, an ioniser and a higher efficiency label.",
          "Both will cool a bedroom. The question is which one is still cheap to own in year five, and the answer is decided less by the badge than by what each machine's price was spent on.",
          "One manufacturer spent it on a parts channel: the board, the fan motor, the drain design and the size of the local inventory. The other spent it on features, because features are what sells in that price band.",
        ],
      },
      {
        heading: "What the premium entry model actually buys you",
        paragraphs: [
          "The first thing is a part number that still exists in year eight. This matters because of the single most expensive routine failure on a split unit: the board. When an inverter board goes, an OEM replacement is RM 550–1,000 and an inverter board RM 650–1,500, against a universal board at RM 350–550. A universal board is a compromise — some functions do not come back, and the remote may not match — so being able to buy the original is worth real money.",
          "The second is familiarity. A technician who has taken the same casing apart fifty times finds the fault faster and breaks fewer clips doing it, and an entry model of a common brand is the machine most technicians know.",
          "The third is boring and underrated: the drain pan shape and the blower housing on a mainstream chassis are easier to clean, which means every wash reaches more of the unit. That is a genuine difference between models and it never appears on a specification sheet.",
        ],
      },
      {
        heading: "What the value top model actually buys you",
        paragraphs: [
          "It buys features, and some of them are good: a higher efficiency band genuinely reduces running cost for a bedroom that runs eight hours a night, and a better filter arrangement is worth having in a haze season.",
          "It also buys features that fail first. A display panel, a wifi module and a swing motor are extra electrical parts inside the indoor unit, and they are the parts we are called out for: a flap or swing motor is RM 150–250, a fan blade RM 150–350, a thermistor RM 150–200. None of them stops the unit cooling, and all of them cost money to put right.",
          "The honest case for the value top model is the one nobody advertises: if the unit is going into a rental, if the tenancy is three years, or if the machine may be replaced when the room is renovated, then features now are worth more than a parts channel in year eight you will never reach.",
        ],
      },
      {
        heading: "The repair rows, which is where the argument becomes arithmetic",
        paragraphs: [
          "Our list prices the work, not the machine, so the comparison below is about what each choice costs when something goes wrong — not about which brand is better built, which is a claim we cannot verify from a service van.",
          "A board is the big line: RM 250–450 to repair a minor fault, RM 450–650 major, RM 550–1,000 for an OEM replacement, RM 650–1,500 for inverter. The gap between a repair and a replacement is where the parts channel earns its price. Where an original board cannot be bought, the choice collapses to a repair or a universal board at RM 350–550.",
          "The smaller parts are similar across brands, because they are standard components: capacitor RM 180–230, contactor RM 180–250, relay RM 150–200, indoor or outdoor fan motor RM 550–1,050. Nobody should choose a brand on the price of a capacitor.",
        ],
        table: {
          head: ["What you are choosing between", "Premium entry model", "Value top model"],
          rows: [
            ["Where the price went", "Parts channel, chassis, service familiarity", "Features, efficiency label, display, wifi"],
            ["Board in year eight", "More likely still available as OEM (RM 550–1,000)", "More likely repair or universal (RM 250–550)"],
            ["Inverter board, if fitted", "RM 650–1,500", "RM 650–1,500"],
            ["Extra electrics that can fail", "Fewer", "Display, wifi module, swing motor (RM 150–250)"],
            ["A wash reaches", "Mainstream chassis, easier pan and blower", "Depends on the model, not the badge"],
            ["A technician's familiarity", "High on a common entry model", "Lower on a new top model"],
            ["Best when", "You keep the unit 8–10 years", "You keep it 3 years, or it is a rental"],
            ["Worst when", "You wanted features and will not use them", "The board fails in year four and there is no OEM part"],
          ],
        },
      },
      {
        heading: "Three questions that decide it faster than a spec sheet",
        paragraphs: [
          "How long will this machine be in the room? Eight years or more and the parts channel pays for itself the first time a board goes. Three years and it never gets tested.",
          "Is the outdoor unit in an awkward place? A high ledge, a rear-facing service yard or a position that needs a ladder makes every repair more expensive regardless of brand, and makes \"repair rather than replace\" the more valuable option.",
          "Will the room be used at night, for years? That is where the higher efficiency band actually pays, and it is the one feature worth paying for. Wifi and a display are not.",
        ],
      },
      {
        heading: "What we will not tell you",
        paragraphs: [
          "We will not tell you which brand lasts longest. We service wall, cassette and ceiling-suspended units across the brands sold here, and the failures we see are dominated by installation quality and cleaning history rather than by the name on the casing. A well-installed value unit that is washed every year outlives a badly installed premium one that is not.",
          "We will not sell you the machine either. Our list prices installation at RM 360–460 for a wall unit, the servicing at RM 120–170 and the repairs by part, so the decision above is one you make at the shop with the rows in front of you.",
          "And we will not quote a repair on the phone for a board fault. PCB diagnosis is RM 150 because the fault has to be located before anybody can say whether a repair at RM 250–450 or a replacement is the right answer.",
        ],
      },
    ],
    ms: [
      {
        heading: "RM 2,000 yang sama membeli dua pertaruhan berbeza",
        paragraphs: [
          "Masuk ke kedai dengan bajet pertengahan dan dua mesin akan duduk bersebelahan pada harga yang hampir sama: 1.5 HP peringkat masuk jenama terkenal, dan 1.5 HP tertinggi jenama kurang terkenal dengan paparan, wifi, pengion dan label kecekapan lebih tinggi.",
          "Kedua-duanya akan menyejukkan bilik tidur. Persoalannya ialah mana yang masih murah untuk dimiliki pada tahun kelima, dan jawapannya kurang ditentukan oleh lambang berbanding apa yang dibeli oleh harga setiap mesin.",
          "Satu pengeluar membelanjakannya pada saluran alat ganti: papan, motor kipas, reka bentuk saliran dan saiz inventori tempatan. Yang lain membelanjakannya pada ciri, kerana ciri itulah yang menjual dalam julat harga itu.",
        ],
      },
      {
        heading: "Apa yang model asas premium sebenarnya beli",
        paragraphs: [
          "Yang pertama ialah nombor alat ganti yang masih wujud pada tahun kelapan. Ini penting kerana kegagalan rutin paling mahal pada unit split: papan. Apabila papan inverter rosak, penggantian OEM ialah RM 550–1,000 dan papan inverter RM 650–1,500, berbanding papan universal RM 350–550. Papan universal ialah kompromi — sesetengah fungsi tidak kembali, dan alat kawalan mungkin tidak sepadan — jadi keupayaan membeli yang asli bernilai wang sebenar.",
          "Yang kedua ialah kebiasaan. Juruteknik yang telah membuka selongsong yang sama lima puluh kali menemui kerosakan lebih cepat dan mematahkan klip yang lebih sedikit, dan model asas jenama biasa ialah mesin yang paling banyak dikenali juruteknik.",
          "Yang ketiga membosankan dan dipandang rendah: bentuk dulang saliran dan selongsong blower pada casis arus perdana lebih mudah dicuci, bermakna setiap cucian sampai ke lebih banyak bahagian unit. Itu perbezaan sebenar antara model dan ia tidak pernah muncul dalam helaian spesifikasi.",
        ],
      },
      {
        heading: "Apa yang model teratas nilai sebenarnya beli",
        paragraphs: [
          "Ia membeli ciri, dan sesetengahnya bagus: jalur kecekapan lebih tinggi benar-benar mengurangkan kos operasi untuk bilik tidur yang berjalan lapan jam semalam, dan susunan penapis yang lebih baik berbaloi dalam musim jerebu.",
          "Ia juga membeli ciri yang rosak dahulu. Panel paparan, modul wifi dan motor swing ialah bahagian elektrik tambahan di dalam unit dalaman, dan itulah bahagian yang kami dipanggil: motor flap atau swing RM 150–250, bilah kipas RM 150–350, termistor RM 150–200. Tiada satu pun menghentikan penyejukan, dan semuanya berharga wang untuk dibetulkan.",
          "Kes jujur untuk model teratas nilai ialah yang tiada siapa iklankan: jika unit itu masuk ke rumah sewa, jika penyewaan tiga tahun, atau jika mesin mungkin diganti apabila bilik diubah suai, maka ciri sekarang lebih bernilai daripada saluran alat ganti pada tahun kelapan yang tidak akan anda capai.",
        ],
      },
      {
        heading: "Baris pembaikan, di sinilah perbandingan menjadi kiraan",
        paragraphs: [
          "Senarai kami meletakkan harga kerja, bukan mesin, jadi perbandingan di bawah ialah tentang kos setiap pilihan apabila sesuatu rosak — bukan tentang jenama mana yang dibina lebih baik, iaitu dakwaan yang tidak dapat kami sahkan dari van servis.",
          "Papan ialah baris besar: RM 250–450 untuk membaiki kerosakan kecil, RM 450–650 besar, RM 550–1,000 untuk penggantian OEM, RM 650–1,500 untuk inverter. Jurang antara pembaikan dan penggantian di situlah saluran alat ganti memperoleh harganya. Di mana papan asli tidak dapat dibeli, pilihan menyusut kepada pembaikan atau papan universal pada RM 350–550.",
          "Bahagian kecil hampir sama antara jenama, kerana ia komponen standard: kapasitor RM 180–230, kontaktor RM 180–250, relay RM 150–200, motor kipas dalaman atau luaran RM 550–1,050. Tiada siapa patut memilih jenama berdasarkan harga kapasitor.",
        ],
        table: {
          head: ["Antara apa yang anda pilih", "Model asas premium", "Model teratas nilai"],
          rows: [
            ["Ke mana harga itu pergi", "Saluran alat ganti, casis, kebiasaan servis", "Ciri, label kecekapan, paparan, wifi"],
            ["Papan pada tahun kelapan", "Lebih cenderung masih ada sebagai OEM (RM 550–1,000)", "Lebih cenderung pembaikan atau universal (RM 250–550)"],
            ["Papan inverter, jika ada", "RM 650–1,500", "RM 650–1,500"],
            ["Elektrik tambahan yang boleh rosak", "Lebih sedikit", "Paparan, modul wifi, motor swing (RM 150–250)"],
            ["Cucian sampai ke", "Casis arus perdana, dulang dan blower lebih mudah", "Bergantung pada model, bukan lambang"],
            ["Kebiasaan juruteknik", "Tinggi pada model asas biasa", "Lebih rendah pada model teratas baharu"],
            ["Terbaik apabila", "Anda simpan unit 8–10 tahun", "Anda simpan 3 tahun, atau ia sewaan"],
            ["Terburuk apabila", "Anda mahukan ciri dan tidak menggunakannya", "Papan rosak pada tahun keempat dan tiada alat ganti OEM"],
          ],
        },
      },
      {
        heading: "Tiga soalan yang menentukan lebih cepat daripada helaian spesifikasi",
        paragraphs: [
          "Berapa lama mesin ini akan berada di bilik itu? Lapan tahun atau lebih dan saluran alat ganti membayar dirinya pada kali pertama papan rosak. Tiga tahun dan ia tidak pernah diuji.",
          "Adakah unit luar di tempat yang menyusahkan? Birai tinggi, halaman servis menghadap belakang atau kedudukan yang memerlukan tangga menjadikan setiap pembaikan lebih mahal tanpa mengira jenama, dan menjadikan \"baiki dan bukan ganti\" pilihan yang lebih bernilai.",
          "Adakah bilik itu akan digunakan pada malam hari, bertahun-tahun? Di situlah jalur kecekapan lebih tinggi benar-benar membayar, dan itulah satu-satunya ciri yang berbaloi dibayar. Wifi dan paparan tidak.",
        ],
      },
      {
        heading: "Apa yang kami tidak akan beritahu anda",
        paragraphs: [
          "Kami tidak akan memberitahu jenama mana paling tahan lama. Kami menservis unit dinding, cassette dan siling tergantung merentas jenama yang dijual di sini, dan kegagalan yang kami lihat lebih didominasi oleh kualiti pemasangan dan sejarah pembersihan daripada nama pada selongsong. Unit nilai yang dipasang baik dan dicuci setiap tahun mengatasi unit premium yang dipasang teruk dan tidak dijaga.",
          "Kami juga tidak akan menjual mesinnya kepada anda. Senarai kami meletakkan harga pemasangan RM 360–460 untuk unit dinding, servis RM 120–170 dan pembaikan mengikut bahagian, jadi keputusan di atas dibuat di kedai dengan baris itu di hadapan anda.",
          "Dan kami tidak akan menyebut harga pembaikan di telefon untuk kerosakan papan. Diagnostik PCB ialah RM 150 kerana kerosakan perlu dicari sebelum sesiapa boleh berkata sama ada pembaikan RM 250–450 atau penggantian ialah jawapan yang betul.",
        ],
      },
    ],
    zh: [
      {
        heading: "同样的 RM 2,000，买的是两种赌注",
        paragraphs: [
          "拿着中等预算走进店里，会有两台机器并排摆着、价格几乎一样：知名品牌的入门 1.5 匹，和不太知名品牌的顶配 1.5 匹 —— 带显示屏、Wi-Fi、负离子和更高等级的能效标签。",
          "两台都能让卧室凉。问题是到第五年，哪一台养起来还便宜；而这件事，比起那个牌子，更取决于那笔钱被花在了哪里。",
          "有一家把成本花在零件渠道上：电路板、风扇马达、排水设计和本地库存的规模。另一家把成本花在功能上 —— 因为在这个价位，功能才好卖。",
        ],
      },
      {
        heading: "大牌入门款真正买到的东西",
        paragraphs: [
          "第一样，是第八年还存在的零件编号。这之所以重要，是因为分体机最贵的常规故障就是电路板：变频板坏掉，原厂换新 RM 550–1,000、变频板 RM 650–1,500，而通用板 RM 350–550。通用板是折中 —— 有些功能回不来，遥控器也未必对得上，所以「买得到原厂的」是真的值钱。",
          "第二样是熟悉程度。同一个机壳拆过五十次的技师，找故障更快、掰断的卡扣更少；而常见品牌的入门型号，正好是技师最熟的那一台。",
          "第三样很无聊、也很被低估：主流机型的接水盘形状和风轮壳体更好洗，意味着每一次清洗都能洗到更多地方。这是型号之间真实存在的差别，而它永远不会出现在规格表上。",
        ],
      },
      {
        heading: "小牌顶配真正买到的东西",
        paragraphs: [
          "它买的是功能，而有些功能是真的好：更高等级的能效，对一个每晚跑八小时的卧室确实省电；更好的滤网结构，在烟霾季有它的价值。",
          "它也买到最先坏的功能。显示屏、Wi-Fi 模块、摆风马达，都是室内机里多出来的电气件，而它们正是我们被叫去修的东西：导风板或摆风马达 RM 150–250、风叶 RM 150–350、热敏电阻 RM 150–200。这些没有一样会让机器不冷，每一样修起来都要钱。",
          "支持小牌顶配的诚实理由，是广告里不会写的那个：如果机器装进出租房、如果租约只有三年、如果房间下一次装修时机器本来就打算换掉 —— 那么现在的功能，比一个您根本用不到的第八年零件渠道更值。",
        ],
      },
      {
        heading: "维修价目，这里是争论变成算术的地方",
        paragraphs: [
          "我们的价目定的是工，不是机器，所以下面比较的是「坏掉之后每种选择要花多少」，不是「哪个牌子做得更好」—— 后者是我们在维修车上无法验证的说法。",
          "最大的一笔是电路板：小修 RM 250–450、大修 RM 450–650、原厂换新 RM 550–1,000、变频板 RM 650–1,500。「修」和「换」之间的那段落差，正是零件渠道兑现价值的地方。买不到原厂板时，选择就塌缩成修，或者 RM 350–550 的通用板。",
          "小零件在各品牌之间差价不大，因为它们是标准件：电容 RM 180–230、接触器 RM 180–250、继电器 RM 150–200、室内或室外风扇马达 RM 550–1,050。没有人该用一颗电容的价钱来选品牌。",
        ],
        table: {
          head: ["您要选的是", "大牌入门款", "小牌顶配款"],
          rows: [
            ["钱花在哪儿", "零件渠道、机壳、技师熟悉度", "功能、能效等级、显示屏、Wi-Fi"],
            ["第八年的电路板", "更可能还有原厂板（RM 550–1,000）", "更可能只能修或用通用板（RM 250–550）"],
            ["变频板（若有）", "RM 650–1,500", "RM 650–1,500"],
            ["会坏的额外电气件", "较少", "显示屏、Wi-Fi 模块、摆风马达（RM 150–250）"],
            ["清洗能洗到哪儿", "主流机壳，接水盘与风轮更好洗", "看型号，不看牌子"],
            ["技师的熟悉程度", "常见入门款，很高", "新款顶配，较低"],
            ["最适合", "打算用 8–10 年", "打算用 3 年，或者是出租房"],
            ["最不适合", "想要功能却用不上", "第四年板坏，而没有原厂件"],
          ],
        },
      },
      {
        heading: "三个比规格表更快定案的问题",
        paragraphs: [
          "这台机器会在那个房间待多久？八年以上，第一次板坏就把零件渠道的钱赚回来了；三年，这条永远测不到。",
          "室外机的位置难不难搞？高台、朝后的服务阳台、或者要架梯子才够得着的位置，会让每一次维修都更贵，也让「修而不是换」成为更有价值的选择。",
          "那个房间会不会一年一年地晚上都用？那才是更高能效等级真正兑现的地方，也是唯一值得付钱的功能。Wi-Fi 和显示屏不是。",
        ],
      },
      {
        heading: "我们不会告诉您的事",
        paragraphs: [
          "我们不会说哪个牌子最耐用。我们保养本地在售各品牌的壁挂、天花和吊顶悬挂机，看到的故障主要由安装质量和清洗历史决定，而不是机壳上的名字。装得好、每年洗一次的小牌，比装得差、从不保养的大牌活得久。",
          "我们也不卖机器。价目上，壁挂机安装 RM 360–460、保养 RM 120–170、维修按零件计价，所以上面这个决定，是您拿着这些数字在店里做的。",
          "我们也不会在电话里为电路板故障报价。电路板检查是 RM 150，因为得先找到故障，才有人能说清：RM 250–450 的修，还是换，才是对的答案。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Does a premium brand really last longer?",
        answer:
          "Not reliably enough to decide on. Installation quality and cleaning history dominate what we see. What a premium entry model buys more reliably is parts availability — an OEM board in year eight instead of a universal one.",
      },
      {
        question: "How much does a board actually cost when it fails?",
        answer:
          "Minor repair RM 250–450, major repair RM 450–650, universal replacement RM 350–550, OEM replacement RM 550–1,000, inverter board RM 650–1,500. The diagnosis that tells you which of those applies is RM 150.",
      },
      {
        question: "Are wifi and an ioniser worth paying for?",
        answer:
          "Rarely on repair grounds — they are extra electrical parts that fail first. Buy them if you will use them, and buy the higher efficiency band if the room runs every night for years, because that is the one feature that pays back.",
      },
      {
        question: "Which is better for a rental property?",
        answer:
          "The value top model, usually. A three-year tenancy never reaches the year where the parts channel matters, and a tenant is more impressed by a display than by a chassis. Keep the invoice, and keep the servicing on a schedule.",
      },
      {
        question: "Can you tell me which brand has the fewest failures?",
        answer:
          "No — we do not have the data to say it honestly, and the failure rate we see is confounded by who installed each unit and how often it is washed. We will tell you which parts are expensive on a given model, which is a fact we can check from the price list.",
      },
    ],
    ms: [
      {
        question: "Adakah jenama premium benar-benar lebih tahan lama?",
        answer:
          "Tidak cukup boleh dipercayai untuk dijadikan asas keputusan. Kualiti pemasangan dan sejarah pembersihan lebih mendominasi apa yang kami lihat. Yang lebih boleh diharap dibeli model asas premium ialah ketersediaan alat ganti — papan OEM pada tahun kelapan dan bukan universal.",
      },
      {
        question: "Berapa kos papan apabila ia rosak?",
        answer:
          "Pembaikan kecil RM 250–450, pembaikan besar RM 450–650, penggantian universal RM 350–550, penggantian OEM RM 550–1,000, papan inverter RM 650–1,500. Diagnostik yang menentukan yang mana satu berkenaan ialah RM 150.",
      },
      {
        question: "Adakah wifi dan pengion berbaloi dibayar?",
        answer:
          "Jarang atas alasan pembaikan — ia bahagian elektrik tambahan yang rosak dahulu. Beli jika anda akan menggunakannya, dan beli jalur kecekapan lebih tinggi jika bilik itu berjalan setiap malam bertahun-tahun, kerana itulah satu-satunya ciri yang membayar balik.",
      },
      {
        question: "Mana lebih baik untuk hartanah sewa?",
        answer:
          "Model teratas nilai, biasanya. Penyewaan tiga tahun tidak pernah sampai ke tahun di mana saluran alat ganti penting, dan penyewa lebih tertarik pada paparan daripada casis. Simpan invois, dan kekalkan servis mengikut jadual.",
      },
      {
        question: "Boleh beritahu jenama mana paling sedikit kerosakan?",
        answer:
          "Tidak — kami tiada data untuk menyatakannya dengan jujur, dan kadar kerosakan yang kami lihat dicemari oleh siapa yang memasang setiap unit dan berapa kerap ia dicuci. Kami akan beritahu bahagian mana yang mahal pada model tertentu, kerana itu fakta yang boleh kami semak daripada senarai harga.",
      },
    ],
    zh: [
      {
        question: "大牌真的更耐用吗？",
        answer:
          "不足以用来做决定。我们看到的情况，主要由安装质量和清洗历史决定。大牌入门款更可靠地买到的是零件供应 —— 第八年还有原厂板，而不是通用板。",
      },
      {
        question: "电路板坏掉到底要多少钱？",
        answer:
          "小修 RM 250–450、大修 RM 450–650、通用板换新 RM 350–550、原厂板 RM 550–1,000、变频板 RM 650–1,500。说清您属于哪一种的检查，是 RM 150。",
      },
      {
        question: "Wi-Fi 和负离子值得付钱吗？",
        answer:
          "从维修角度很少值得 —— 它们是最先坏的额外电气件。您会用就买；房间每晚都用、一用多年，就买更高能效那一档，因为那是唯一会回本的功能。",
      },
      {
        question: "出租房选哪一台？",
        answer:
          "通常是小牌顶配。三年租约永远走不到零件渠道重要的那一年，而租客更容易被显示屏打动，而不是机壳。把发票留着，按时保养。",
      },
      {
        question: "能告诉我哪个牌子故障最少吗？",
        answer:
          "不能 —— 我们没有能诚实这么说出来的数据，而且我们看到的故障率，被「谁装的」和「洗得多勤」混在一起。我们能告诉您某个型号哪几个零件贵，因为那是可以从价目表里查出来的事实。",
      },
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["pcb", "notCooling"],
    posts: ["aircond-brands-malaysia-what-matters", "best-aircond-brands-malaysia-2026", "pcb-repair-vs-replace"],
  },
};

export default post;
