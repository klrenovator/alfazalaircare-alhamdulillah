import type { BlogPost } from "@/lib/content/types";

/**
 * The two brands that turn up in shophouses and small commercial premises. This
 * is not a prestige comparison: it is about which one bleeds first where there
 * is cooking vapour, a rusted pan and a contactor that has been arcing for two
 * years — and what each of those costs to put right.
 */
const post: BlogPost = {
  slug: "acson-vs-york",
  categoryKey: "commercial",
  category: { en: "Offices and shop-lots", ms: "Pejabat dan kedai", zh: "办公室与店铺" },
  title: {
    en: "Acson or York in a shop-lot? Which one bleeds first, and what it costs",
    ms: "Acson atau York di kedai? Mana yang rosak dahulu, dan berapa kosnya",
    zh: "店铺里用 Acson 还是 York？谁先坏，修起来多少钱",
  },
  excerpt: {
    en: "Both are cheap to repair and both are common above a shop. The difference is what fails first: grease in an Acson pan, rust in a York one — and how long the repair keeps.",
    ms: "Kedua-duanya murah dibaiki dan kedua-duanya biasa di atas kedai. Bezanya apa yang rosak dahulu: minyak dalam dulang Acson, karat dalam dulang York — dan berapa lama pembaikan itu bertahan.",
    zh: "两个修起来都不贵，也都在店铺天花上常见。差别是先坏什么：Acson 是油垢塞盘，York 是锈穿水盘 —— 以及那次修能撑多久。",
  },
  differentiator: {
    en: "The Daikin and Mitsubishi guide compares premium cassettes on parts depth and pump design. This one compares two volume brands on the two failures that actually stop a shop from trading: a pan full of grease and a pan rusted through.",
    ms: "Panduan Daikin dan Mitsubishi membandingkan cassette kelas atas dari segi kedalaman alat ganti dan reka bentuk pam. Yang ini membandingkan dua jenama volum pada dua kerosakan yang benar-benar menghentikan perniagaan kedai: dulang penuh minyak dan dulang berkarat tembus.",
    zh: "大金与三菱那篇比的是高端卡式机的零件深度与泵设计。这一篇比的是两个走量品牌，比的是真正会让店铺停业的那两种故障：满盘油垢，和锈穿的水盘。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/acson-vs-york.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A shop-lot ceiling cassette above a food counter with its drain tray pulled down, grease visible in the tray",
      ms: "Cassette siling kedai di atas kaunter makanan dengan dulang salirannya diturunkan, minyak kelihatan di dalam dulang",
      zh: "店铺柜台上方的卡式机把接水盘放下来，盘里看得到油垢",
    },
  },
  body: {
    en: [
      {
        heading: "Two brands, one ceiling, very different wear",
        paragraphs: [
          "Acson and York are the two names we meet most often above a shophouse, a small office, a clinic or a restaurant in the Klang Valley. Neither is sold as a premium machine, and neither needs to be: the job is twelve hours of cooling over a counter, six days a week, for as long as the business lasts.",
          "The reason a comparison is worth writing is that they wear out differently in the same building. Put both in a shop-lot kitchen ceiling and one will fill its drain pan with cooking grease, while the other will rust the pan through. Same environment, different failure, different repair, different bill.",
          "Price is not where they differ. Our servicing is charged per unit by capacity and type, never by badge: a 1.0–1.5 HP cassette is RM 160, a 2.0–2.5 HP RM 200, a 3.0–3.5 HP RM 230, on either brand.",
        ],
      },
      {
        heading: "Acson: the pan fills before anything else fails",
        paragraphs: [
          "Acson is the brand we meet most often in commercial premises, usually as a ceiling cassette rather than a wall split. In shop and restaurant installations, the drain pan collects cooking vapour and dust into a sludge that blocks the outlet, and the unit then drips onto the counter below.",
          "That is not a manufacturing fault, and replacing the machine will not fix it. Clearing the pan and the outlet is a bigger job than on a wall unit — the four-way louvres and the panel come off, the pan is cleaned by hand, and the drain is flushed until it runs clear — and it has to be done on every visit, not once a year when someone remembers.",
          "The other Acson pattern we see is a cassette whose return grille was sealed during a renovation. The coil then fouls from the inside out and airflow drops for years without anyone noticing where it went — the shop just gets warmer and the electricity bill climbs before anybody calls. Ducted and concealed systems we do not take, so a ducted Acson is not a job we would quote at all.",
        ],
      },
      {
        heading: "York: the pan rusts through, and then it leaks for good",
        paragraphs: [
          "York units are the quiet workhorse of older shophouses and small offices: simple electrics, cheap parts, and a galvanised drain pan that rusts before anything else fails. Once that pan has pinholes, it cannot be patched reliably from inside the ceiling — a sealant repair holds until the next rainy season and then starts again.",
          "The fix we recommend is to replace the pan with a stainless or plastic one where the model allows, because that is the last time anyone has to do the job. It is more work than a tube of sealant and it is the only version that stays fixed.",
          "The second York pattern is electrical: a cassette that will not start, or starts and trips the breaker. That is usually a pitted contactor or a swollen capacitor, both cheap parts. What matters is what happens after the part is changed — we check the compressor current against its rating, because a contactor that has been arcing often does so because the compressor is drawing more than it should.",
        ],
      },
      {
        heading: "Which one is easier to keep running",
        paragraphs: [
          "On parts, both are local and both are cheap, which is what makes these two brands worth owning commercially. Acson parts are held locally and most repairs are finished in a single visit rather than split across two. York's simple electrics mean the diagnosis is quick and the parts are ordinary — contactors, capacitors, fan motors — rather than proprietary boards.",
          "On labour, Acson cassettes take longer per visit because of the grease: the pan has to be cleaned properly, not wiped. York takes longer the year the pan goes, because that is a replacement rather than a clean.",
          "On premium parts, neither is a risk you need to plan around in the way a proprietary inverter board is: there is no board on the older units, and where there is one, it is not the price of a new cassette.",
        ],
      },
      {
        heading: "The drains decide the invoice, not the badge",
        paragraphs: [
          "In both cases the thing that actually costs a shop money is the drain, and both failures are avoidable with a schedule instead of a reaction. A cassette above a counter that is washed twice a year and has its pan and outlet cleared on each visit does not need a new pan; one that is washed when it drips usually needs both.",
        ],
        bullets: [
          "Restaurant or shop with cooking: pan and outlet cleared on every visit, and the drain flushed until it runs clear — not just the filter rinsed.",
          "Older shophouse: look at the pan, not the coil. A galvanised pan with pinholes is a ceiling stain waiting for a busy week.",
          "Any cassette that trips the breaker: change the contactor or capacitor, then measure the compressor current. A part swapped without that reading is a part that will fail again.",
          "Cassette in a renovated ceiling: find the return grille and confirm it is open. A sealed grille is the reason a coil fouls from the inside.",
        ],
      },
      {
        heading: "What each is good for, plainly",
        paragraphs: [
          "If the premises is a shop-lot, a clinic or a small office with a cassette in a finished ceiling and a manager who wants the same technician on the same schedule, Acson is the sensible default: local parts, single-visit repairs, and a machine whose failure mode you can plan for.",
          "If the building is older, the electrics are simple and the unit is a shophouse cassette that has been there a decade, York is often the cheaper machine to keep alive — provided the pan is dealt with properly rather than sealed, and nobody is surprised when a contactor is the answer.",
          "Neither is the right machine for a ceiling where the return grille was sealed and never reopened. In that case the brand is irrelevant: the installation is the problem, and it is fixed by cutting a proper access panel rather than by choosing a different badge. Ducted work itself is outside what we take.",
        ],
      },
      {
        heading: "The comparison in one table",
        paragraphs: [
          "The five differences that decide most of these jobs. Note that the servicing and wash prices are identical, because they are set by capacity and unit type, not by brand.",
        ],
        table: {
          head: ["What matters", "Acson", "York"],
          rows: [
            ["Where we meet it", "Shop-lots, clinics, small offices — cassette", "Older shophouses and small offices — cassette"],
            ["First failure we see", "Grease sludge blocking the pan outlet", "Galvanised pan rusting through"],
            ["The repair that lasts", "Pan and outlet cleared every visit", "Pan replaced with stainless or plastic"],
            ["Second pattern", "Cassettes with a sealed return grille", "Pitted contactor, swollen capacitor"],
            ["Parts", "Held locally, usually one visit", "Ordinary electrics, cheap parts"],
            ["Service / wash price", "RM 160 / RM 190 at 1.0–1.5 HP", "RM 160 / RM 190 at 1.0–1.5 HP"],
          ],
        },
      },
      {
        heading: "The cost of owning either one for ten years",
        paragraphs: [
          "Commercial air-cond cost is a maintenance number, not a purchase number. On both brands the annual visits are the same price, so the difference over a decade is decided by how many unscheduled repairs the installation generates.",
        ],
        bullets: [
          "Servicing twice a year: RM 160 per cassette at 1.0–1.5 HP, RM 200 at 2.0–2.5 HP, RM 230 at 3.0–3.5 HP. Skipping a visit costs more than the visit.",
          "Chemical wash: RM 190, RM 230 and RM 270 on the same bands. In a kitchen ceiling this is the line that decides whether the coil lasts five years or twelve.",
          "One replaced pan, done properly: cheaper than three ceiling-board repairs and a repaint, and it ends the cycle.",
          "One contactor and capacitor with a current reading: an inexpensive repair that stops a repeat call in the same quarter.",
          "A sealed return grille on a cassette: the most expensive free decision in the building, because the coil pays for it for years.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua jenama, satu siling, kehausan yang sangat berbeza",
        paragraphs: [
          "Acson dan York ialah dua nama yang paling kerap kami temui di atas rumah kedai, pejabat kecil, klinik atau restoran di Lembah Klang. Kedua-duanya tidak dijual sebagai mesin kelas atas, dan kedua-duanya tidak perlu: kerjanya ialah dua belas jam penyejukan di atas kaunter, enam hari seminggu, selagi perniagaan itu bertahan.",
          "Sebab perbandingan ini wajar ditulis ialah kedua-duanya haus dengan cara berbeza dalam bangunan yang sama. Letakkan kedua-duanya di siling dapur kedai, dan satu akan memenuhi dulang salirannya dengan minyak masak, sementara satu lagi akan mengaratkan dulang itu sampai tembus. Persekitaran sama, kerosakan berbeza, pembaikan berbeza, bil berbeza.",
          "Harga bukan tempat keduanya berbeza. Servis kami dicaj setiap unit mengikut kapasiti dan jenis, tidak pernah mengikut jenama: cassette 1.0–1.5 HP ialah RM 160, 2.0–2.5 HP RM 200, 3.0–3.5 HP RM 230, pada mana-mana jenama.",
        ],
      },
      {
        heading: "Acson: dulang penuh sebelum apa-apa lagi rosak",
        paragraphs: [
          "Acson ialah jenama yang paling kerap kami temui di premis komersial, biasanya sebagai cassette siling dan bukan split dinding. Dalam pemasangan kedai dan restoran, dulang saliran mengumpul wap masakan dan habuk menjadi kelodak yang menyumbat alur keluar, dan unit itu kemudian menitis ke kaunter di bawahnya.",
          "Itu bukan kerosakan pembuatan, dan mengganti mesin tidak akan membaikinya. Membersihkan dulang dan alur keluarnya ialah kerja yang lebih besar daripada pada unit dinding — louvre empat arah dan panel ditanggalkan, dulang dibersihkan dengan tangan, dan saliran dikumbah sampai jernih — dan ia mesti dilakukan pada setiap lawatan, bukan sekali setahun bila teringat.",
          "Corak Acson yang kedua yang kami lihat ialah cassette yang gril pemulangannya dimeterai semasa renovasi. Gegelung kemudian kotor dari dalam ke luar dan aliran udara menurun bertahun-tahun tanpa sesiapa perasan ke mana perginya — kedai cuma beransur panas dan bil elektrik naik sebelum ada yang menelefon. Sistem bersalur dan tersorok tidak kami ambil, jadi Acson bersalur bukan kerja yang kami sebut harga.",
        ],
      },
      {
        heading: "York: dulang berkarat tembus, dan selepas itu bocor selamanya",
        paragraphs: [
          "Unit York ialah pekerja senyap rumah kedai lama dan pejabat kecil: elektrik ringkas, alat ganti murah, dan dulang saliran bergalvani yang berkarat sebelum apa-apa lagi rosak. Sebaik dulang itu berlubang halus, ia tidak boleh ditampal dengan boleh dipercayai dari dalam siling — pembaikan dengan pengedap bertahan sehingga musim hujan berikutnya dan kemudian bermula semula.",
          "Pembaikan yang kami syorkan ialah mengganti dulang dengan keluli tahan karat atau plastik jika model membenarkan, kerana itulah kali terakhir sesiapa perlu melakukannya. Ia lebih banyak kerja daripada satu tiub pengedap, dan ia satu-satunya versi yang kekal baik.",
          "Corak York yang kedua ialah elektrik: cassette yang tidak mahu bermula, atau bermula lalu memutuskan pemutus litar. Biasanya kontaktor berlubang atau kapasitor bengkak, kedua-duanya alat murah. Yang penting ialah apa yang berlaku selepas alat ditukar — kami periksa arus kompresor berbanding kadarnya, kerana kontaktor yang berbuat arka sering berbuat begitu kerana kompresor menarik lebih daripada sepatutnya.",
        ],
      },
      {
        heading: "Mana yang lebih mudah dikekalkan berjalan",
        paragraphs: [
          "Dari segi alat ganti, kedua-duanya tempatan dan murah, dan itulah yang menjadikan dua jenama ini wajar dimiliki secara komersial. Alat ganti Acson dipegang tempatan dan kebanyakan pembaikan selesai dalam satu lawatan, bukan terbelah dua. Elektrik York yang ringkas bermakna diagnosis pantas dan alat gantinya biasa — kontaktor, kapasitor, motor kipas — bukan papan proprietari.",
          "Dari segi tenaga kerja, cassette Acson mengambil masa lebih lama setiap lawatan kerana minyak: dulang mesti dibersihkan dengan betul, bukan dilap. York mengambil masa lebih lama pada tahun dulangnya rosak, kerana itu penggantian dan bukan cucian.",
          "Dari segi alat ganti mahal, tiada satu pun yang menjadi risiko yang perlu dirancang seperti papan inverter proprietari: tiada papan pada unit lama, dan jika ada, harganya bukan harga cassette baharu.",
        ],
      },
      {
        heading: "Saliran yang menentukan invois, bukan jenama",
        paragraphs: [
          "Dalam kedua-dua kes, perkara yang sebenarnya menelan wang kedai ialah saliran, dan kedua-dua kegagalan boleh dielakkan dengan jadual dan bukan reaksi. Cassette di atas kaunter yang dicuci dua kali setahun dan dulang serta alur keluarnya dibersihkan pada setiap lawatan tidak memerlukan dulang baharu; yang dicuci hanya bila menitis biasanya memerlukan kedua-duanya.",
        ],
        bullets: [
          "Restoran atau kedai bermasak: dulang dan alur keluar dibersihkan pada setiap lawatan, dan saliran dikumbah sampai jernih — bukan sekadar penapis dibilas.",
          "Rumah kedai lama: lihat dulang, bukan gegelung. Dulang bergalvani berlubang halus ialah kesan siling yang menunggu minggu sibuk.",
          "Mana-mana cassette yang memutuskan pemutus litar: tukar kontaktor atau kapasitor, kemudian ukur arus kompresor. Alat yang ditukar tanpa bacaan itu akan rosak lagi.",
          "Cassette dalam siling yang diubah suai: cari gril pemulangan dan pastikan ia terbuka. Gril yang dimeterai ialah sebab gegelung kotor dari dalam.",
        ],
      },
      {
        heading: "Setiap satu baik untuk apa, secara terus",
        paragraphs: [
          "Jika premis itu kedai, klinik atau pejabat kecil dengan cassette dalam siling siap dan pengurus yang mahu juruteknik sama pada jadual yang sama, Acson ialah pilihan lalai yang wajar: alat ganti tempatan, pembaikan satu lawatan, dan mesin yang mod kegagalannya boleh dirancang.",
          "Jika bangunan itu lebih lama, elektriknya ringkas dan unitnya cassette rumah kedai yang sudah sedekad di situ, York selalunya mesin yang lebih murah dikekalkan hidup — dengan syarat dulangnya diurus dengan betul dan bukan dikedap, dan tiada siapa terkejut apabila kontaktor menjadi jawapannya.",
          "Tiada satu pun mesin yang betul untuk siling yang gril pemulangannya dimeterai dan tidak pernah dibuka semula. Dalam kes itu jenama tidak relevan: pemasangannya masalahnya, dan ia dibaiki dengan memotong panel akses yang betul, bukan dengan memilih jenama lain. Kerja bersalur sendiri di luar bidang kami.",
        ],
      },
      {
        heading: "Perbandingan dalam satu jadual",
        paragraphs: [
          "Lima perbezaan yang menentukan kebanyakan kerja ini. Perhatikan harga servis dan cuci adalah sama, kerana ia ditetapkan mengikut kapasiti dan jenis unit, bukan jenama.",
        ],
        table: {
          head: ["Apa yang penting", "Acson", "York"],
          rows: [
            ["Di mana kami temui", "Kedai, klinik, pejabat kecil — cassette", "Rumah kedai lama dan pejabat kecil — cassette"],
            ["Kerosakan pertama kami lihat", "Kelodak minyak menyumbat alur dulang", "Dulang bergalvani berkarat tembus"],
            ["Pembaikan yang kekal", "Dulang dan alur dibersihkan setiap lawatan", "Dulang diganti dengan keluli tahan karat atau plastik"],
            ["Corak kedua", "Cassette dengan gril pemulangan ditutup", "Kontaktor berlubang, kapasitor bengkak"],
            ["Alat ganti", "Dipegang tempatan, biasanya satu lawatan", "Elektrik biasa, alat murah"],
            ["Harga servis / cuci", "RM 160 / RM 190 pada 1.0–1.5 HP", "RM 160 / RM 190 pada 1.0–1.5 HP"],
          ],
        },
      },
      {
        heading: "Kos memiliki mana-mana satu selama sepuluh tahun",
        paragraphs: [
          "Kos aircond komersial ialah angka penyelenggaraan, bukan angka pembelian. Pada kedua-dua jenama lawatan tahunan berharga sama, jadi perbezaan dalam sedekad ditentukan oleh berapa banyak pembaikan tidak berjadual yang dihasilkan oleh pemasangan itu.",
        ],
        bullets: [
          "Servis dua kali setahun: RM 160 setiap cassette pada 1.0–1.5 HP, RM 200 pada 2.0–2.5 HP, RM 230 pada 3.0–3.5 HP. Melangkau satu lawatan menelan kos lebih besar daripada lawatan itu.",
          "Cuci kimia: RM 190, RM 230 dan RM 270 pada kelas yang sama. Dalam siling dapur, inilah baris yang menentukan sama ada gegelung bertahan lima tahun atau dua belas.",
          "Satu dulang diganti, dibuat dengan betul: lebih murah daripada tiga pembaikan papan siling dan satu kerja cat, dan ia menamatkan kitaran.",
          "Satu kontaktor dan kapasitor dengan bacaan arus: pembaikan murah yang menghentikan panggilan ulang pada suku yang sama.",
          "Gril pemulangan yang dimeterai pada cassette: keputusan percuma paling mahal dalam bangunan, kerana gegelung membayarnya bertahun-tahun.",
        ],
      },
    ],
    zh: [
      {
        heading: "两个牌子、一个天花，磨法却完全不同",
        paragraphs: [
          "在巴生谷，店屋、小办公室、诊所或餐厅天花上最常见的两个名字，就是 Acson 和 York。两个都不是当高端机卖的，也不需要是：它们的工作是在柜台上面吹十二个小时，一周六天，开到生意不做为止。",
          "值得写这篇对比，是因为它们在同一栋楼里坏的方式不一样。两台都放进店铺厨房的天花：一台的接水盘会被油烟糊满，另一台的水盘会锈穿。同样的环境，不同的故障、不同的修法、不同的账单。",
          "差别不在价钱。我们的保养按台、按冷量和机型收，从不看牌子：1.0–1.5 匹卡式机 RM 160、2.0–2.5 匹 RM 200、3.0–3.5 匹 RM 230，两个牌子都一样。",
        ],
      },
      {
        heading: "Acson：盘先满，别的才跟着坏",
        paragraphs: [
          "在商业场所，我们见得最多的就是 Acson，通常是天花机，而不是壁挂。店铺与餐厅的安装里，接水盘会把油烟和灰尘收成一团泥，堵住出水口，机器就往楼下的柜台滴。",
          "这不是制造缺陷，换一台机器也治不好。清盘和清出水口比壁挂机麻烦 —— 四向导风板和面板都要拆，盘要用手刷，排水要冲到见清水为止 —— 而且每次上门都要做，不是想起来才一年做一次。",
          "Acson 的第二种情况是装修时被顺手封掉回风口的天花机。盘管从里往外堵，风量一年一年掉，掉到哪里去了没人知道 —— 店里只是慢慢变热，电费先涨，人才打电话。风管机与隐藏式系统我们不接，所以风管式的 Acson 不在我们报价的范围里。",
        ],
      },
      {
        heading: "York：盘锈穿了，之后就一直漏",
        paragraphs: [
          "York 是旧店屋和小办公室里默默干活的那台：电气简单、零件便宜，最先坏的往往不是机器，而是镀锌的接水盘。一旦盘上出现针孔，在天花里从内侧补是补不牢的 —— 打胶能撑到下一个雨季，然后再来一次。",
          "我们建议的修法，是型号允许就把盘换成不锈钢或塑料的，因为那是最后一次有人需要做这件事。这比一支密封胶费事，但只有这个版本能一直好着。",
          "York 的第二种是电气：卡式机不启动，或者一启动就跳闸。通常是触点烧凹的接触器，或者鼓起来的电容，两个都便宜。要紧的是换完之后做的那一步 —— 我们会把压缩机电流对回额定值，因为会拉弧的接触器，往往是因为压缩机本身吃得太多。",
        ],
      },
      {
        heading: "哪一台更容易一直开着",
        paragraphs: [
          "零件方面，两个都是本地的、都便宜，这正是这两个牌子在商业上值得用的原因。Acson 的零件本地有货，多数维修一趟做完，不用拆成两趟。York 的电气简单，诊断快，零件都是普通货 —— 接触器、电容、风机马达 —— 不是专用电板。",
          "人工方面，Acson 卡式机每次上门都更久，因为油：盘要认认真真刷，不能抹一下就算。York 是在盘坏的那一年更久，因为那是换盘，不是洗盘。",
          "贵零件方面，两个都不像专用变频板那样需要提前规划风险：老机型根本没有板；就算有，也不是一台新卡式机的价钱。",
        ],
      },
      {
        heading: "决定账单的是排水，不是牌子",
        paragraphs: [
          "两边的钱其实都花在排水上，而两种故障都能用时间表避免，不必等出事再救。柜台上面那台一年洗两次、每次连盘带出水口一起清的卡式机，不需要换盘；只在滴水时才洗的那台，通常两样都要。",
        ],
        bullets: [
          "有煮食的餐厅或店铺：每次上门都清盘和出水口，排水冲到见清水 —— 不是只把滤网冲一下。",
          "旧店屋：先看盘，再看盘管。镀锌盘上出现针孔，就是一颗等着旺季爆的天花水渍。",
          "任何跳闸的卡式机：换接触器或电容，然后量压缩机电流。不量就换的零件，还会再坏一次。",
          "翻新过的天花里的天花机：把回风口找出来，确认它是通的。被封住的回风口，就是盘管从里面烂掉的原因。",
        ],
      },
      {
        heading: "各自适合什么，直说",
        paragraphs: [
          "如果那是店屋、诊所或小办公室，卡式机装在做好的天花里，管理者希望同一个技师按同一个时间表来，Acson 是合理的默认：本地零件、一趟修完、故障模式可以预先安排。",
          "如果楼比较老、电气简单、那台机器是十年前的店屋卡式机，York 往往是更便宜能养住的一台 —— 前提是盘认真处理而不是打胶封住，而且有人换接触器的时候您不会意外。",
          "如果回风口被装修封死、之后一直没人打开，两台都不合适。那种情况下牌子无关：问题在安装，修法是开一个像样的检修口，而不是换个牌子。风管工程本身不在我们范围内。",
        ],
      },
      {
        heading: "同一组对比，一张表看完",
        paragraphs: [
          "决定这类工程的就是下面五点。注意保养和清洗的价格一模一样，因为按冷量和机型定，不按牌子。",
        ],
        table: {
          head: ["看重的点", "Acson", "York"],
          rows: [
            ["我们在哪里见到", "店铺、诊所、小办公室 —— 天花机", "旧店屋和小办公室 —— 天花机"],
            ["最常见的第一个故障", "油泥堵住接水盘出水口", "镀锌盘锈穿"],
            ["能一直好的修法", "每次上门清盘清出水口", "换不锈钢或塑料盘"],
            ["第二种情况", "天花机回风口被封", "接触器烧凹、电容鼓起"],
            ["零件", "本地有货，通常一趟", "电气普通，零件便宜"],
            ["保养 / 清洗价", "1.0–1.5 匹 RM 160 / RM 190", "1.0–1.5 匹 RM 160 / RM 190"],
          ],
        },
      },
      {
        heading: "两台机器养十年各要多少钱",
        paragraphs: [
          "商业空调是保养账，不是买入账。两个牌子的年度上门同价，所以十年下来差多少，取决于这套安装生出了多少次计划外的维修。",
        ],
        bullets: [
          "一年两次保养：1.0–1.5 匹每台 RM 160、2.0–2.5 匹 RM 200、3.0–3.5 匹 RM 230。省掉一次上门，比那次上门还贵。",
          "化学清洗：同一批档位 RM 190、RM 230、RM 270。在厨房天花里，这一行决定盘管活五年还是十二年。",
          "换一次盘、做对：比三次补天花板再加一次油漆便宜，而且循环就此结束。",
          "一次接触器加电容，附一次电流测量：便宜的维修，能让同一个季度不再回访。",
          "天花机被封住的回风口：整栋楼里最贵的免费决定，因为盘管要替它付好几年。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Which brand is cheaper to service?",
        answer:
          "Neither — servicing is priced per unit by capacity and unit type, not by brand. A 1.0–1.5 HP cassette is RM 160 on both, a 2.0–2.5 HP RM 200, a 3.0–3.5 HP RM 230. What differs is the number of visits and repairs each installation needs.",
      },
      {
        question: "My Acson cassette drips onto the counter every few months. Is it a lemon?",
        answer:
          "No. In a shop or restaurant the pan collects cooking vapour into a sludge that blocks the outlet, and it comes back if only the filter is rinsed. The fix is to have the pan and the outlet cleared on every visit and the drain flushed until it runs clear — replacing the unit would not change the outcome.",
      },
      {
        question: "Can a rusted York drain pan be sealed instead of replaced?",
        answer:
          "It can be sealed, and it will fail again — usually in the rainy season. A galvanised pan with pinholes cannot be patched reliably from inside a ceiling. We replace it with stainless or plastic where the model allows, which costs more once and ends the cycle.",
      },
      {
        question: "The unit trips the breaker on start-up. Contactor or compressor?",
        answer:
          "Usually a pitted contactor or a swollen capacitor, and both are cheap. But we measure the compressor current against its rating after changing the part, because a contactor that has been arcing is often reacting to a compressor that is drawing too much. A part changed without that reading is a repeat call in the same quarter.",
      },
      {
        question: "Do you handle ducted Acson units too?",
        answer:
          "No. Ducted and concealed systems, VRV and VRF are outside what we do, and there is no published row for them because we do not quote that work. What we do take is the cassette — and on a cassette the first thing we check is the return grille, because a sealed one fouls the coil from the inside for years.",
      },
    ],
    ms: [
      {
        question: "Jenama mana lebih murah untuk diservis?",
        answer:
          "Tiada — servis dihargakan setiap unit mengikut kapasiti dan jenis unit, bukan jenama. Cassette 1.0–1.5 HP ialah RM 160 pada kedua-duanya, 2.0–2.5 HP RM 200, 3.0–3.5 HP RM 230. Yang berbeza ialah bilangan lawatan dan pembaikan yang diperlukan oleh setiap pemasangan.",
      },
      {
        question: "Cassette Acson saya menitis ke kaunter setiap beberapa bulan. Adakah ia unit cacat?",
        answer:
          "Tidak. Di kedai atau restoran, dulang mengumpul wap masakan menjadi kelodak yang menyumbat alur keluar, dan ia berulang jika hanya penapis dibilas. Penyelesaiannya ialah dulang dan alur keluar dibersihkan pada setiap lawatan serta saliran dikumbah sampai jernih — mengganti unit tidak akan mengubah hasilnya.",
      },
      {
        question: "Bolehkah dulang York yang berkarat dikedap dan bukan diganti?",
        answer:
          "Boleh dikedap, dan ia akan gagal lagi — biasanya pada musim hujan. Dulang bergalvani berlubang halus tidak boleh ditampal dengan boleh dipercayai dari dalam siling. Kami gantikannya dengan keluli tahan karat atau plastik jika model membenarkan, yang menelan kos sekali lagi tetapi menamatkan kitaran.",
      },
      {
        question: "Unit memutuskan pemutus litar semasa dihidupkan. Kontaktor atau kompresor?",
        answer:
          "Biasanya kontaktor berlubang atau kapasitor bengkak, dan kedua-duanya murah. Tetapi kami mengukur arus kompresor berbanding kadarnya selepas menukar alat itu, kerana kontaktor yang berbuat arka sering bertindak balas kepada kompresor yang menarik terlalu banyak. Alat yang ditukar tanpa bacaan itu ialah panggilan ulang pada suku yang sama.",
      },
      {
        question: "Adakah anda mengendalikan unit Acson ducted juga?",
        answer:
          "Tidak. Sistem bersalur dan tersorok, VRV dan VRF di luar bidang kami, dan tiada baris diterbitkan kerana kami tidak menyebut harga kerja itu. Yang kami ambil ialah cassette — dan pada cassette perkara pertama yang kami periksa ialah gril pemulangan, kerana gril yang dimeterai mengotorkan gegelung dari dalam bertahun-tahun.",
      },
    ],
    zh: [
      {
        question: "哪个牌子保养更便宜？",
        answer:
          "都不便宜也不更贵 —— 保养按台、按冷量和机型计价，不按牌子。1.0–1.5 匹卡式机两个都是 RM 160，2.0–2.5 匹 RM 200，3.0–3.5 匹 RM 230。真正不一样的是每套安装需要多少次上门、多少次维修。",
      },
      {
        question: "我的 Acson 卡式机每隔几个月就往柜台滴水，是机器本身差吗？",
        answer:
          "不是。店铺或餐厅里，接水盘会把油烟收成泥，堵住出水口；只冲滤网的话，它一定会再来。做法是每次上门都把盘和出水口清干净、排水冲到见清水 —— 换一台机器并不会改变结果。",
      },
      {
        question: "锈掉的 York 水盘能不能打胶封住，不换？",
        answer:
          "能封，但它会再漏，通常是在雨季。镀锌盘出现针孔，在天花里从内侧补是补不牢的。型号允许的话我们换成不锈钢或塑料盘，多花一次，循环就此结束。",
      },
      {
        question: "机器一开机就跳闸，是接触器还是压缩机？",
        answer:
          "通常是触点烧凹的接触器或鼓起来的电容，两个都便宜。但换完之后我们会把压缩机电流对回额定值，因为会拉弧的接触器，往往是在对一台吃得太多的压缩机做出反应。不量就换，同一个季度还要再来一次。",
      },
      {
        question: "风管式 Acson 你们也做吗？",
        answer:
          "不做。风管机与隐藏式系统、VRV 与 VRF 都不在我们范围内，也没有价目行，因为我们不报这类工作。我们做的是天花机 —— 而天花机第一件事就是查回风口，因为回风口被封住，盘管会从里面烂好几年。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "repair", "servicing"],
    problems: ["waterLeaking", "drainPump", "tripping"],
    posts: ["mitsubishi-electric-vs-daikin", "cassette-wash-vs-overhaul", "commercial-vs-residential-aircond-service"],
  },
};

export default post;
