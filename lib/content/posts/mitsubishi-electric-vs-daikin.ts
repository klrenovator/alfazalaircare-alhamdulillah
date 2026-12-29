import type { BlogPost } from "@/lib/content/types";

/**
 * Both are premium brands, so the generic "which is better" answer is useless.
 * This one is written from the cassette side of the business — the interiors
 * where these two actually compete in the Klang Valley — and from what the two
 * machines look like at year eight, which is when the pump, the board and the
 * parts shelf start to matter more than the brochure.
 */
const post: BlogPost = {
  slug: "mitsubishi-electric-vs-daikin",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
  title: {
    en: "Mitsubishi Electric or Daikin? The cassette question, not the brochure one",
    ms: "Mitsubishi Electric atau Daikin? Soalan cassette, bukan soalan brosur",
    zh: "三菱电机还是大金？要问的是卡式机，不是宣传单",
  },
  excerpt: {
    en: "Both are premium and both are reliable. The difference shows up in ceilings: drain pumps, board prices and which one a technician in your building can keep alive at year eight.",
    ms: "Kedua-duanya kelas atas dan kedua-duanya boleh diharap. Bezanya muncul pada siling: pam saliran, harga papan kawalan, dan mana satu yang boleh dikekalkan juruteknik di bangunan anda pada tahun kelapan.",
    zh: "两个都是高端、都耐用。真正的差别在天花板上：排水泵、电板价格，以及第八年时，您楼里的技师能养得起哪一台。",
  },
  differentiator: {
    en: "The Daikin-versus-Panasonic guide weighs two brands sold mainly as wall splits; this one is about the two brands that dominate cassette and ducted interiors, where the drain pump and the ceiling void decide more than the compressor does.",
    ms: "Panduan Daikin-lawan-Panasonic menimbang dua jenama yang dijual terutamanya sebagai split dinding; yang ini tentang dua jenama yang menguasai bahagian dalam cassette dan ducted, di mana pam saliran dan ruang siling menentukan lebih daripada kompresor.",
    zh: "大金对松下那篇比的是以壁挂为主的两种机器；这一篇比的是在卡式机与风管机空间里占主导的两个牌子 —— 在那里，决定成败的是排水泵和天花空间，不是压缩机。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 7,
  image: {
    src: "/blog/mitsubishi-electric-vs-daikin.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A ceiling cassette in a plaster ceiling with its panel open, showing the condensate pump and drain tray inside",
      ms: "Cassette siling dalam siling plaster dengan panelnya terbuka, menunjukkan pam kondensat dan dulang saliran di dalamnya",
      zh: "石膏天花里的卡式机面板打开，露出里面的冷凝水泵与接水盘",
    },
  },
  body: {
    en: [
      {
        heading: "Why this comparison starts at the ceiling",
        paragraphs: [
          "In a Malaysian apartment, these two brands are usually asked to do the same job: one wall-mounted unit cooling a bedroom from eleven at night until seven in the morning. In an office, a clinic or a shop-lot, they are asked to do something harder — sit in a plaster ceiling, lift condensate up and out, and keep working while the room below stays open for business.",
          "That second job is where the two brands genuinely diverge, and it is the part of the market where we are called in most often for both of them. So this guide is not a verdict on which badge is better. It is a walk through what is different when the machine is in a ceiling, and what those differences cost you between year five and year ten.",
          "Prices are not part of the difference. Our servicing and chemical-wash rates are set per unit by capacity and unit type, never by brand — a 1.0–1.5 HP cassette is RM 160 for a service and RM 190 for a chemical wash whichever name is on the panel.",
        ],
      },
      {
        heading: "The cassette bodies are not built the same way",
        paragraphs: [
          "Mitsubishi Electric's cassette range is designed around a slimmer body with an integrated condensate pump as standard on most of the range sold here. That is the reason it turns up so often in buildings with shallow ceiling voids and long drain runs: the pump is not an afterthought bolted on, it is part of the design, and the lift height is published rather than estimated.",
          "Daikin's cassettes are just as common commercially, but the pump arrangement and the panel design differ by series, and on the units we see, the drain path is more often the thing that decides whether the cassette fits a given void at all. When a void is genuinely tight, the Mitsubishi body is frequently the one that goes in without a bulkhead.",
          "Neither is better in the abstract. In a building with 300 mm of usable void and a discharge point eight metres away, one of them fits and the other needs a redesign of the ceiling — and that is a construction cost, not an air-cond cost.",
        ],
      },
      {
        heading: "The drain pump is the part that fails first on both",
        paragraphs: [
          "Across both brands, and across every cassette we have opened, the single most common non-cosmetic failure is the condensate pump or its float switch. The compressor is usually fine. The coil is usually dirty. It is the pump that stops, the tray that fills, and the ceiling board that stains.",
          "The difference is what happens next. A Mitsubishi pump is a serviceable part with a wide independent supply in the Klang Valley; a technician can often replace it without disturbing the refrigeration circuit. On older Daikin cassette series, the pump sits deeper in the body, and access is slower — the same fault, an hour longer on site.",
          "This is why our advice for either brand is the same and is not about the badge: ask, before the ceiling closes, where the pump is and how it comes out. A cassette whose pump cannot be reached without cutting plaster is a cassette that gets serviced late for the rest of its life.",
        ],
        bullets: [
          "Year one to three: wash the filter monthly, flush the drain pan twice a year. Pump faults are rare this early on either brand.",
          "Year four to six: the float switch is the first thing to check when water appears where it should not. It is a cheap part and it is not the compressor.",
          "Year seven onward: on both brands the pump, the fan bearing and the board are the three parts that will be quoted. Ask which one is being quoted before agreeing to anything.",
        ],
      },
      {
        heading: "Boards, parts and the price of a proprietary circuit",
        paragraphs: [
          "Both brands use proprietary control boards, and on both a board is the most expensive single part a cassette will ever need. The practical difference is not the price of the part — it is how many of them exist in the country and who is allowed to sell you one.",
          "Daikin has the deepest independent parts channel in Malaysia; that is not a marketing claim, it is the reason a twelve-year-old Daikin cassette can still be repaired in a week in most towns. Mitsubishi Electric parts are well supported in the Klang Valley but the independent range is narrower, so an unusual series can mean an order rather than a shelf pickup.",
          "For a building manager, that translates into a single question worth asking before purchase: if this board fails in year nine, is the machine still worth the board, or is the honest answer a new cassette? On the entry-level cassettes of both brands, once a quote passes roughly half the price of a new unit, replacement is the recommendation we give — and we give it before the work, not after.",
        ],
      },
      {
        heading: "What we actually repair on each",
        paragraphs: [
          "From our own job sheets rather than from brochures: on Mitsubishi Electric cassettes the recurring items are drain pumps, float switches and, on older units, the indoor fan motor. On Daikin cassettes it is blocked drains, fan bearings on long-serving units, and boards on older inverter series.",
          "Both brands suffer identically from the two things that kill air-conditioners in this climate: a coil that is never chemically washed, and an outdoor unit boxed into a service yard with no airflow. We have replaced compressors on both, and in nearly every case the unit had been running against a fouled coil for years before anyone called.",
          "There is also a servicing detail that matters more on cassettes than on wall units: the panel clips. Taken off and refitted twice a year for ten years, the clips on either brand eventually go brittle, and a panel that rattles is a panel that was forced. A technician who knows the clip sequence on your model is worth more than a discount on the visit.",
        ],
      },
      {
        heading: "What each is good for, plainly",
        paragraphs: [
          "If the building is a commercial interior with finished ceilings, long drain runs and a manager who needs the pump to be a serviceable part, Mitsubishi Electric cassettes are the easier machine to own, and that is the reason we see so many of them above reception areas and clinic waiting rooms.",
          "If the building has a mixed fleet — splits in the offices, cassettes in the hall, units of several ages — Daikin is usually the easier fleet to keep running, because the parts channel means fewer units sitting dead waiting for an order.",
          "For a single residential cassette over a living area, either is a good machine and the deciding factor should be the void depth and the drain route, both of which can be measured before you buy. Both need the same wash on the same schedule, and neither will survive being ignored.",
        ],
      },
      {
        heading: "The same comparison in one table",
        paragraphs: [
          "If you only want the five practical differences, this is them — with the caveat that a table cannot see your ceiling. The two rows that decide most real installations are the first and the second.",
        ],
        table: {
          head: ["What matters", "Mitsubishi Electric", "Daikin"],
          rows: [
            ["Cassette body in a shallow void", "Slimmer body, integrated pump on most of the range", "Varies by series; the drain route often decides the fit"],
            ["Drain pump as a serviceable part", "Widest independent supply in the Klang Valley", "Serviceable, slower access on older series"],
            ["Parts channel across Malaysia", "Well supported in the Klang Valley, narrower range", "Deepest independent channel in the country"],
            ["What we repair most", "Pumps, float switches, older fan motors", "Blocked drains, fan bearings, older boards"],
            ["Servicing and wash price", "By band, never by brand", "By band, never by brand"],
            ["Both fail from", "A coil never washed; a sealed service yard", "A coil never washed; a sealed service yard"],
          ],
        },
      },
      {
        heading: "The costs that are in neither brochure",
        paragraphs: [
          "An installed cassette costs more than the box in ways that are identical on both brands, and the numbers are ours: the visit, the wash, the access, and the one part that eventually goes. What differs is how long each of those takes on your ceiling.",
        ],
        bullets: [
          "Servicing: a 1.0–1.5 HP cassette is RM 160, a 2.0–2.5 HP RM 200, a 3.0–3.5 HP RM 230 — the same on either brand, and the same in every area we cover.",
          "Chemical wash: RM 190, RM 230 and RM 270 on the same three bands. This is the line that decides whether the coil lasts; skipping it is the most expensive saving available.",
          "Access: a cassette above a finished ceiling with no access panel adds time to every visit for the life of the unit. An access panel costs far less than the labour it saves over ten years.",
          "Parts: a pump and a float switch are cheap; a board and a fan motor are not. Knowing which is being quoted — on either brand — is worth more than any brand argument.",
          "Installation: a proper vacuum, a nitrogen pressure test and a drain with real fall. Done badly, both brands fail inside two years, and the manufacturer's warranty will not cover it.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mengapa perbandingan ini bermula di siling",
        paragraphs: [
          "Di apartmen Malaysia, kedua-dua jenama ini biasanya diminta melakukan kerja yang sama: satu unit dinding menyejukkan bilik tidur dari pukul sebelas malam hingga tujuh pagi. Di pejabat, klinik atau kedai, mereka diminta melakukan yang lebih sukar — duduk dalam siling plaster, mengangkat air kondensat ke atas dan keluar, dan terus bekerja sementara ruang di bawahnya dibuka untuk perniagaan.",
          "Kerja kedua itulah tempat kedua-dua jenama benar-benar berbeza, dan di situlah kami paling kerap dipanggil untuk kedua-duanya. Jadi panduan ini bukan penghakiman tentang jenama mana lebih baik. Ia satu penelusuran tentang apa yang berbeza apabila mesin berada dalam siling, dan apa kos perbezaan itu antara tahun kelima dan tahun kesepuluh.",
          "Harga bukan sebahagian daripada perbezaan. Kadar servis dan cuci kimia kami ditetapkan setiap unit mengikut kapasiti dan jenis unit, tidak pernah mengikut jenama — cassette 1.0–1.5 HP ialah RM 160 untuk servis dan RM 190 untuk cuci kimia, apa pun nama pada panelnya.",
        ],
      },
      {
        heading: "Badan cassette tidak dibina dengan cara yang sama",
        paragraphs: [
          "Julat cassette Mitsubishi Electric direka pada badan lebih nipis dengan pam kondensat terbina dalam sebagai standard pada kebanyakan julat yang dijual di sini. Itulah sebab ia begitu kerap muncul di bangunan dengan ruang siling cetek dan laluan saliran panjang: pam bukan tambahan yang diskru kemudian, ia sebahagian daripada reka bentuk, dan ketinggian angkatnya diterbitkan dan bukan dianggarkan.",
          "Cassette Daikin sama biasa dalam bangunan komersial, tetapi susunan pam dan reka bentuk panelnya berbeza mengikut siri, dan pada unit yang kami lihat, laluan saliran lebih kerap menjadi perkara yang menentukan sama ada cassette itu muat dalam sesuatu ruang. Bila ruang benar-benar ketat, badan Mitsubishi selalunya yang masuk tanpa perlu bulkhead.",
          "Tiada satu pun lebih baik secara abstrak. Dalam bangunan dengan 300 mm ruang berguna dan titik buangan lapan meter jauhnya, satu daripadanya muat dan satu lagi memerlukan siling direka semula — dan itu kos pembinaan, bukan kos aircond.",
        ],
      },
      {
        heading: "Pam saliran ialah bahagian yang rosak dahulu pada kedua-duanya",
        paragraphs: [
          "Merentas kedua-dua jenama, dan merentas setiap cassette yang kami buka, kegagalan bukan kosmetik yang paling biasa ialah pam kondensat atau suis apungannya. Kompressor biasanya elok. Gegelung biasanya kotor. Pam yang berhenti, dulang yang penuh, dan papan siling yang berbekas.",
          "Bezanya ialah apa yang berlaku selepas itu. Pam Mitsubishi ialah alat ganti yang boleh diservis dengan bekalan bebas yang luas di Lembah Klang; juruteknik selalunya boleh menggantikannya tanpa mengusik litar penyejukan. Pada siri cassette Daikin yang lebih lama, pam duduk lebih dalam di dalam badan, dan aksesnya lebih lambat — kerosakan yang sama, sejam lebih lama di lokasi.",
          "Sebab itu nasihat kami untuk kedua-dua jenama adalah sama dan bukan tentang jenama: tanya, sebelum siling ditutup, di mana pam itu dan bagaimana ia dikeluarkan. Cassette yang pamnya tidak dapat dicapai tanpa memotong plaster ialah cassette yang lewat diservis sepanjang hayatnya.",
        ],
        bullets: [
          "Tahun satu hingga tiga: cuci penapis setiap bulan, kumbah dulang saliran dua kali setahun. Kerosakan pam jarang berlaku seawal ini pada kedua-dua jenama.",
          "Tahun empat hingga enam: suis apungan ialah perkara pertama yang diperiksa bila air muncul di tempat yang tidak sepatutnya. Ia alat murah dan ia bukan kompressor.",
          "Tahun tujuh dan seterusnya: pada kedua-dua jenama, pam, galas kipas dan papan ialah tiga alat yang akan disebut harga. Tanya yang mana satu disebut sebelum bersetuju.",
        ],
      },
      {
        heading: "Papan, alat ganti dan harga litar proprietari",
        paragraphs: [
          "Kedua-dua jenama menggunakan papan kawalan proprietari, dan pada kedua-duanya papan ialah alat tunggal paling mahal yang akan diperlukan sebuah cassette. Perbezaan praktikalnya bukan harga alat itu — tetapi berapa banyak yang ada di negara ini dan siapa yang dibenarkan menjualnya kepada anda.",
          "Daikin mempunyai saluran alat ganti bebas paling dalam di Malaysia; itu bukan dakwaan pemasaran, itulah sebabnya cassette Daikin berusia dua belas tahun masih boleh dibaiki dalam seminggu di kebanyakan bandar. Alat ganti Mitsubishi Electric disokong baik di Lembah Klang tetapi julat bebasnya lebih sempit, jadi siri yang luar biasa boleh bermakna pesanan dan bukan ambilan dari rak.",
          "Bagi pengurus bangunan, itu bermakna satu soalan yang wajar ditanya sebelum membeli: jika papan ini rosak pada tahun kesembilan, adakah mesin itu masih berbaloi dengan papan baharu, atau jawapan jujurnya ialah cassette baharu? Pada cassette peringkat masuk kedua-dua jenama, sebaik sebut harga melepasi kira-kira separuh harga unit baharu, penggantian ialah cadangan kami — dan kami beri sebelum kerja, bukan selepasnya.",
        ],
      },
      {
        heading: "Apa yang sebenarnya kami baiki pada setiap satu",
        paragraphs: [
          "Daripada helaian kerja kami sendiri dan bukan brosur: pada cassette Mitsubishi Electric, item berulang ialah pam saliran, suis apungan dan, pada unit lama, motor kipas dalam. Pada cassette Daikin, ia saliran tersumbat, galas kipas pada unit yang lama berkhidmat, dan papan pada siri inverter lama.",
          "Kedua-dua jenama menderita sama rata daripada dua perkara yang membunuh aircond dalam iklim ini: gegelung yang tidak pernah dicuci kimia, dan unit luar yang terkurung dalam laman servis tanpa aliran udara. Kami telah mengganti kompresor pada kedua-duanya, dan hampir setiap kali unit itu telah berjalan melawan gegelung kotor bertahun-tahun sebelum ada yang menelefon.",
          "Ada juga satu butiran servis yang lebih penting pada cassette berbanding unit dinding: klip panel. Ditanggalkan dan dipasang semula dua kali setahun selama sepuluh tahun, klip pada mana-mana jenama akhirnya menjadi rapuh, dan panel yang bergetar ialah panel yang dipaksa. Juruteknik yang tahu urutan klip model anda lebih bernilai daripada diskaun pada lawatan.",
        ],
      },
      {
        heading: "Setiap satu baik untuk apa, secara terus",
        paragraphs: [
          "Jika bangunan itu ruang komersial dengan siling siap, laluan saliran panjang dan pengurus yang mahu pam menjadi alat yang boleh diservis, cassette Mitsubishi Electric ialah mesin yang lebih mudah dimiliki, dan itulah sebab kami melihat begitu banyak di atas ruang penerimaan dan bilik menunggu klinik.",
          "Jika bangunan mempunyai armada bercampur — split di pejabat, cassette di dewan, unit pelbagai usia — Daikin biasanya armada yang lebih mudah dikekalkan, kerana saluran alat gantinya bermakna lebih sedikit unit terbaring menunggu pesanan.",
          "Untuk satu cassette kediaman di atas ruang tamu, kedua-duanya mesin yang baik dan faktor penentunya sepatutnya kedalaman ruang siling dan laluan saliran, yang kedua-duanya boleh diukur sebelum anda membeli. Kedua-duanya memerlukan cucian yang sama pada jadual yang sama, dan tiada satu pun akan bertahan jika diabaikan.",
        ],
      },
      {
        heading: "Perbandingan yang sama dalam satu jadual",
        paragraphs: [
          "Jika anda hanya mahu lima perbezaan praktikal, inilah dia — dengan peringatan bahawa jadual tidak dapat melihat siling anda. Dua baris yang menentukan kebanyakan pemasangan sebenar ialah yang pertama dan kedua.",
        ],
        table: {
          head: ["Apa yang penting", "Mitsubishi Electric", "Daikin"],
          rows: [
            ["Badan cassette dalam ruang cetek", "Badan lebih nipis, pam terbina pada kebanyakan julat", "Berbeza mengikut siri; laluan saliran sering menentukan muat"],
            ["Pam saliran sebagai alat boleh diservis", "Bekalan bebas paling luas di Lembah Klang", "Boleh diservis, akses lebih lambat pada siri lama"],
            ["Saluran alat ganti seluruh Malaysia", "Disokong baik di Lembah Klang, julat lebih sempit", "Saluran bebas paling dalam di negara ini"],
            ["Apa yang paling kerap kami baiki", "Pam, suis apungan, motor kipas lama", "Saliran tersumbat, galas kipas, papan lama"],
            ["Harga servis dan cuci", "Mengikut kelas kapasiti, bukan jenama", "Mengikut kelas kapasiti, bukan jenama"],
            ["Kedua-duanya rosak kerana", "Gegelung tidak pernah dicuci; laman servis tertutup", "Gegelung tidak pernah dicuci; laman servis tertutup"],
          ],
        },
      },
      {
        heading: "Kos yang tiada dalam mana-mana brosur",
        paragraphs: [
          "Cassette yang telah dipasang menelan kos lebih daripada kotaknya dengan cara yang sama pada kedua-dua jenama, dan angkanya milik kami: lawatan, cucian, akses, dan satu alat yang akhirnya rosak. Yang berbeza ialah berapa lama setiap satu mengambil masa pada siling anda.",
        ],
        bullets: [
          "Servis: cassette 1.0–1.5 HP ialah RM 160, 2.0–2.5 HP RM 200, 3.0–3.5 HP RM 230 — sama pada kedua-dua jenama, dan sama di setiap kawasan yang kami liputi.",
          "Cuci kimia: RM 190, RM 230 dan RM 270 pada tiga kelas yang sama. Inilah baris yang menentukan sama ada gegelung bertahan; melangkaunya ialah penjimatan paling mahal yang ada.",
          "Akses: cassette di atas siling siap tanpa panel akses menambah masa pada setiap lawatan sepanjang hayat unit. Panel akses jauh lebih murah daripada tenaga kerja yang dijimatkannya dalam sepuluh tahun.",
          "Alat ganti: pam dan suis apungan murah; papan dan motor kipas tidak. Mengetahui yang mana satu disebut harga — pada mana-mana jenama — lebih bernilai daripada sebarang pertengkaran jenama.",
          "Pemasangan: vakum yang betul, ujian tekanan nitrogen dan saliran dengan cerun sebenar. Dibuat teruk, kedua-dua jenama gagal dalam dua tahun, dan waranti pengeluar tidak akan melindunginya.",
        ],
      },
    ],
    zh: [
      {
        heading: "为什么这篇对比从天花板开始",
        paragraphs: [
          "在马来西亚的公寓里，这两个牌子通常被要求做同一件事：一台壁挂机从晚上十一点吹到早上七点。在办公室、诊所或店铺，它们被要求做更难的事 —— 藏进石膏天花里、把冷凝水往上提再排走，而且楼下还在营业的时候不能停。",
          "真正拉开差别的，就是第二件事，而我们在两边最常被叫去的也是这种现场。所以这篇不是「哪个牌子更好」的判决书，而是把机器进了天花板之后的不同之处走一遍，以及这些差别在第五年到第十年之间要花多少钱。",
          "价格不在差别之列。我们的保养与化学清洗按台、按冷量和机型定价，从不按牌子 —— 1.0–1.5 匹卡式机，保养 RM 160、化学清洗 RM 190，面板上写谁的名字都一样。",
        ],
      },
      {
        heading: "卡式机的机身，造法并不相同",
        paragraphs: [
          "三菱电机的卡式机系列，机身更薄，而且本地卖的大部分型号都标配内置冷凝水泵。这也是它为什么常出现在天花空间浅、排水路又长的楼里：泵不是后来硬加上去的附件，而是设计的一部分，扬程是写出来的，不是估出来的。",
          "大金的卡式机在商业楼里一样常见，但泵的布置和面板做法按系列而变；在我们经手的机器上，排水路径更常成为「这台卡式机到底装不装得进这个空间」的决定因素。天花真的紧的时候，往往三菱的机身放得进去，不用另外加吊顶盒。",
          "抽象地说谁都不比谁强。一个只有 300 毫米可用空间、排放点却在八米外的楼里，一台装得进，另一台要改天花 —— 那是装修的钱，不是空调的钱。",
        ],
      },
      {
        heading: "两个牌子最先坏的，都是排水泵",
        paragraphs: [
          "不分牌子，凡是我们拆开过的卡式机，最常见的非外观性故障就是冷凝水泵或它的浮子开关。压缩机通常没事，盘管通常是脏的，出事的是泵：泵停了、接水盘满了、天花板起水印。",
          "差别在之后发生什么。三菱的泵是可维修零件，巴生谷独立供应很广，技师往往不用碰冷媒回路就能换掉。大金较老的卡式系列，泵藏得更深，拆装慢一些 —— 同一个故障，多花一小时。",
          "所以我们对两个牌子的建议是同一句话，而且跟牌子无关：在天花封板之前先问清楚，泵在哪里、怎么拿出来。泵够不着的卡式机，往后一辈子都是被拖延保养的卡式机。",
        ],
        bullets: [
          "第一到第三年：滤网每月洗，接水盘每年冲两次。这个阶段两个牌子的泵都很少出事。",
          "第四到第六年：不该出水的地方出水，第一个查浮子开关。它是便宜零件，不是压缩机。",
          "第七年起：两个牌子都会报到泵、风轮轴承和电板这三样。答应之前先问清报的是哪一样。",
        ],
      },
      {
        heading: "电板、零件，以及专用电路的价格",
        paragraphs: [
          "两个牌子都用专用控制板，而且对两边来说，电板都是卡式机一生中最贵的单个零件。实际的差别不在零件本身的价格，而在这个国家里存了多少块、以及谁可以卖给您。",
          "大金在马来西亚的独立零件渠道最深；这不是广告词，而是一台十二岁的大金卡式机，在多数城市还能一周内修好的原因。三菱电机的零件在巴生谷支援不错，但独立渠道的范围窄一些，冷门系列往往要订货，而不是架上拿。",
          "对楼宇管理者来说，这化成买之前值得问的一句话：如果这块板在第九年坏了，这台机器还值不值得换板，还是诚实的答案是换一台卡式机？在两个牌子的入门卡式机上，一旦报价超过新机价的一半左右，我们给的建议就是换 —— 而且是动手前给，不是事后。",
        ],
      },
      {
        heading: "我们实际在这两个牌子上修什么",
        paragraphs: [
          "按我们自己的工单，不看宣传单：三菱电机卡式机反复出现的是排水泵、浮子开关，以及老机型的室内风机马达。大金卡式机是排水堵塞、长年服役机的风轮轴承，以及老变频系列的电板。",
          "在这个气候里能杀死空调的两件事，两个牌子一样躲不过：从来不洗的盘管，和被封在维修天井里、没有风的室外机。两边的压缩机我们都换过，而几乎每一次，那台机器都已经顶着脏盘管跑了好几年才有人打电话来。",
          "还有一个在卡式机上比壁挂机更要紧的保养细节：面板卡扣。一年拆装两次、连做十年，任何牌子的卡扣最后都会变脆；会响的面板，是被硬掰过的面板。熟悉您那个型号卡扣顺序的技师，比一次打折的上门值钱。",
        ],
      },
      {
        heading: "各自适合什么，直说",
        paragraphs: [
          "如果那是一间做好的天花、排水路又长、管理者希望泵是可修零件的商业空间，三菱电机的卡式机是更好养的一台 —— 这也是我们在前台、诊所候诊区上方看到那么多三菱的原因。",
          "如果楼里是混合机队 —— 办公室壁挂、大厅卡式、各种年份都有 —— 大金通常是更好维持的一支队伍，因为零件渠道意味着更少机器躺着等订货。",
          "如果只是住宅客厅上方一台卡式机，两个都是好机器，决定因素应该是天花深度和排水走向，而这两样在买之前就量得出来。两个牌子都要在同一时间表上做同样的清洗，谁也撑不住被放着不管。",
        ],
      },
      {
        heading: "同一组对比，一张表看完",
        paragraphs: [
          "如果您只想要那五个实际差别，就是下面这些 —— 附带一句：表格看不见您的天花。真正决定多数现场安装的，是前两行。",
        ],
        table: {
          head: ["看重的点", "三菱电机", "大金"],
          rows: [
            ["浅天花的机身", "机身更薄，多数型号内置泵", "按系列而变；排水走向常决定装不装得进"],
            ["泵是否可维修", "巴生谷独立供应最广", "可维修，老系列拆装较慢"],
            ["全马零件渠道", "巴生谷支援好，范围较窄", "全国独立渠道最深"],
            ["我们最常修什么", "泵、浮子开关、老机风轮马达", "排水堵塞、风轮轴承、老电板"],
            ["保养与清洗价格", "按冷量档，不按牌子", "按冷量档，不按牌子"],
            ["两者共同的死因", "盘管从不洗；天井被封死", "盘管从不洗；天井被封死"],
          ],
        },
      },
      {
        heading: "两份宣传单里都没有的成本",
        paragraphs: [
          "装好的一台卡式机，花费远不止那个箱子，而两个牌子在这几项上一模一样，数字是我们的：上门、清洗、进场条件，以及最后一定会坏的那一个零件。不同的是，每一项在您的天花上要花多久。",
        ],
        bullets: [
          "保养：1.0–1.5 匹卡式机 RM 160、2.0–2.5 匹 RM 200、3.0–3.5 匹 RM 230 —— 两个牌子一样，我们覆盖的每个区也一样。",
          "化学清洗：同一批档位 RM 190、RM 230、RM 270。决定盘管能活多久的就是这一行；省掉它，是所有省钱方式里最贵的。",
          "进场：天花做好了却没有检修口，往后每一次上门都要多花时间。一个检修口的钱，远少于它十年省下的人工。",
          "零件：泵和浮子开关便宜，电板和风机马达不便宜。知道报价报的是哪一个 —— 不管什么牌子 —— 比任何牌子之争都有用。",
          "安装：该抽的真空、该做的氮气保压、该有的排水坡度。做差了，两个牌子都在两年内出事，而原厂保修不赔这个。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Do you service both brands at the same price?",
        answer:
          "Yes. Servicing and chemical wash are priced per unit by capacity and unit type, never by brand. A 1.0–1.5 HP cassette is RM 160 for a service and RM 190 for a chemical wash whether it is Mitsubishi Electric or Daikin, and the price is the same in every area we cover.",
      },
      {
        question: "Which one is easier to repair in Malaysia?",
        answer:
          "Daikin, on average, because the independent parts channel is wider and a garage-shop board or fan motor is more likely to be on a shelf. Mitsubishi Electric is well supported in the Klang Valley, and its drain pump is the easier of the two to replace — so which brand is 'easier' depends on which part has failed.",
      },
      {
        question: "My cassette is dripping into the ceiling. Is it the brand's fault?",
        answer:
          "Almost never. On both brands the cause is a blocked drain line, a failed pump or a stuck float switch, and all three are maintenance items. A ceiling stain is the first sign anyone notices; by then the tray has usually been overflowing for weeks, which is why we ask for two visits a year rather than one.",
      },
      {
        question: "Is a Mitsubishi Electric cassette worth the extra over a cheaper brand?",
        answer:
          "It is worth it when the building has a shallow void, a long drain run or a manager who needs the unit back in service the same week — those are the situations where the slimmer body and the pump design pay for themselves. In a large, deep ceiling with easy access, a cheaper cassette on a proper maintenance schedule will also last, and it is honest to say so.",
      },
      {
        question: "Can the pump be replaced without taking the whole cassette down?",
        answer:
          "On most of the units we see, yes — the pump and float switch are reachable from below with the panel and the drain tray out, and the refrigeration circuit is not opened. If the pump sits behind a fixed bulkhead or the access panel was never installed, the job becomes a ceiling job, which is why we ask for photos of the void before quoting.",
      },
    ],
    ms: [
      {
        question: "Adakah anda servis kedua-dua jenama pada harga yang sama?",
        answer:
          "Ya. Servis dan cuci kimia dihargakan setiap unit mengikut kapasiti dan jenis unit, tidak pernah mengikut jenama. Cassette 1.0–1.5 HP ialah RM 160 untuk servis dan RM 190 untuk cuci kimia, sama ada Mitsubishi Electric atau Daikin, dan harganya sama di setiap kawasan yang kami liputi.",
      },
      {
        question: "Mana lebih mudah dibaiki di Malaysia?",
        answer:
          "Daikin, secara purata, kerana saluran alat ganti bebasnya lebih luas dan papan atau motor kipas lebih mungkin ada di rak. Mitsubishi Electric disokong baik di Lembah Klang, dan pam salirannya lebih mudah diganti antara keduanya — jadi jenama mana yang 'lebih mudah' bergantung pada alat mana yang rosak.",
      },
      {
        question: "Cassette saya menitis ke siling. Adakah itu salah jenama?",
        answer:
          "Hampir tidak pernah. Pada kedua-dua jenama puncanya ialah laluan saliran tersumbat, pam rosak atau suis apungan tersangkut, dan ketiga-tiganya item penyelenggaraan. Kesan siling ialah tanda pertama yang disedari; ketika itu dulang biasanya sudah melimpah berminggu-minggu, sebab itu kami minta dua lawatan setahun dan bukan satu.",
      },
      {
        question: "Adakah cassette Mitsubishi Electric berbaloi bayaran lebih berbanding jenama murah?",
        answer:
          "Ia berbaloi bila bangunan mempunyai ruang siling cetek, laluan saliran panjang, atau pengurus yang perlukan unit kembali beroperasi pada minggu yang sama — itulah keadaan di mana badan lebih nipis dan reka bentuk pam membayar balik kosnya. Dalam siling besar dan dalam dengan akses mudah, cassette lebih murah dengan jadual penyelenggaraan yang betul juga akan bertahan, dan jujur untuk mengatakan begitu.",
      },
      {
        question: "Bolehkah pam diganti tanpa menurunkan seluruh cassette?",
        answer:
          "Pada kebanyakan unit yang kami lihat, boleh — pam dan suis apungan boleh dicapai dari bawah dengan panel dan dulang saliran ditanggalkan, dan litar penyejukan tidak dibuka. Jika pam berada di belakang bulkhead tetap atau panel akses tidak pernah dipasang, kerja itu menjadi kerja siling, sebab itu kami minta gambar ruang siling sebelum memberi sebut harga.",
      },
    ],
    zh: [
      {
        question: "两个牌子的保养价一样吗？",
        answer:
          "一样。保养和化学清洗按台、按冷量和机型定价，从不按牌子。1.0–1.5 匹卡式机，不论三菱电机还是大金，保养 RM 160、化学清洗 RM 190，而且我们覆盖的每个区都是同一个价。",
      },
      {
        question: "在马来西亚哪个更好修？",
        answer:
          "平均来说是大金，因为独立零件渠道更宽，电板或风机马达更容易在架上找到。三菱电机在巴生谷支援也不错，而且它的排水泵是两者中更好换的 —— 所以「哪个更好修」，要看坏的是哪个零件。",
      },
      {
        question: "我的卡式机往天花板滴水，是牌子的问题吗？",
        answer:
          "几乎从不是。两个牌子的原因都是排水管堵、泵坏或浮子开关卡住，三样都是保养项目。天花板水印是第一个被看见的迹象；到那时候，接水盘通常已经溢了好几周 —— 这也是我们要求一年两次、而不是一次的原因。",
      },
      {
        question: "三菱电机的卡式机，值不值得比便宜牌子贵那么多？",
        answer:
          "当天花浅、排水路长、或者管理者要求同一周内恢复使用，它值 —— 那些情况下，更薄的机身和泵的设计会自己把钱赚回来。天花又高又深、进出也容易的话，一台便宜卡式机配上正确的保养时间表同样能用很久，这话我们照实说。",
      },
      {
        question: "不把整台卡式机拆下来，能换泵吗？",
        answer:
          "我们经手的大多数机器可以 —— 拆面板和接水盘，从下方就够得到泵和浮子开关，冷媒回路不用打开。如果泵藏在固定的吊顶盒后面，或者当初根本没装检修口，那就变成天花板工程了；所以我们报价前会先要天花空间照片。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "repair"],
    problems: ["waterLeaking", "drainPump"],
    posts: ["daikin-vs-panasonic", "acson-vs-york", "ceiling-cassette-vs-ducted"],
  },
};

export default post;
