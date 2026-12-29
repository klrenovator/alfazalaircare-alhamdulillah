import type { BlogPost } from "@/lib/content/types";

/**
 * A system decision, not a brand one. The point of this page is that only one of
 * the two has an approved per-unit price in this business, and why that is a
 * feature of ducted work rather than a gap in our price list.
 */
const post: BlogPost = {
  slug: "ceiling-cassette-vs-ducted",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
  title: {
    en: "Cassette or ducted? What your ceiling decides before the brand does",
    ms: "Cassette atau ducted? Apa yang siling anda tentukan sebelum jenama",
    zh: "卡式机还是风管机？在挑牌子之前，天花已经替您决定了",
  },
  excerpt: {
    en: "One has a published per-unit price and a panel you can reach. The other needs a survey, a duct route and access panels you will regret skipping. This is how to know which one your room is.",
    ms: "Satu ada harga seunit yang diterbitkan dan panel yang boleh dicapai. Satu lagi perlukan tinjauan, laluan duct dan panel akses yang anda akan sesali jika dilangkau. Ini cara tahu bilik anda yang mana.",
    zh: "一台有公布的单台价、有够得着的面板；另一台要先勘测、要管路、要检修口 —— 省掉检修口是要后悔的。这是判断您的房间属于哪一种的方法。",
  },
  differentiator: {
    en: "The brand comparisons argue about which machine to hang. This one argues about whether a machine should be in a ceiling panel at all, or behind ductwork — and why only one of those two has a per-unit price we can quote before a survey.",
    ms: "Perbandingan jenama bertengkar tentang mesin mana untuk digantung. Yang ini mempersoalkan sama ada mesin patut berada pada panel siling, atau di sebalik kerja duct — dan mengapa hanya satu daripadanya mempunyai harga seunit yang boleh disebut sebelum tinjauan.",
    zh: "品牌对比争的是挂哪一台机器；这一篇问的是：机器到底该露在天花面板上，还是藏在风管后面 —— 以及为什么只有其中一种能在勘测前报出单台价。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/ceiling-cassette-vs-ducted.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Cutaway drawing of a plaster ceiling: a cassette grille on one side, a hidden ducted fan coil feeding two linear diffusers on the other",
      ms: "Lukisan keratan siling plaster: gril cassette di satu sisi, gegelung ducted tersembunyi menyuap dua diffuser linear di sisi lain",
      zh: "石膏天花的剖视图：一边是卡式机面板，另一边是藏在里面、接到两个线性风口的风管机",
    },
  },
  body: {
    en: [
      {
        heading: "Two answers to the same question",
        paragraphs: [
          "Both systems cool a room from above the ceiling, and from the sofa they are equally invisible. Under the plaster they are completely different jobs: a cassette is one box with a grille you can reach, a fan and a coil inside it, and four louvres that throw air in four directions. A ducted system is that same coil, hidden, with a fan pushing air down a length of insulated duct to grilles wherever the room happens to need them.",
          "The choice is usually made by whoever is drawing the ceiling, often before the air-cond contractor is called. That is a mistake in both directions: a cassette is specified into a ceiling that then has no access panel, and a ducted system is designed into a room where a cassette would have cooled better for half the trouble.",
        ],
      },
      {
        heading: "Only one of them has a published price",
        paragraphs: [
          "This is the practical difference that surprises people. A cassette has an approved row in our price list, by capacity and unit type, and servicing and chemical wash are quoted from it without a survey: RM 160 for a 1.0–1.5 HP cassette, RM 200 at 2.0–2.5 HP, RM 230 at 3.0–3.5 HP.",
          "Ducted work has no approved per-unit row, and we will not pretend otherwise. Two rooms with identical floor area can need different duct lengths, different static pressure, a different number of access panels and a different diffuser count, so the job is surveyed and quoted per project, in writing, with the duct route drawn. A per-unit figure for ducted work would be a number we would have to change the moment we saw the ceiling.",
          "That is not evasion. It is the same reason a doctor will not price surgery from a photograph: the parts that change the price are the ones you cannot see yet.",
        ],
      },
      {
        heading: "Access decides the ten-year cost",
        paragraphs: [
          "A cassette needs a void deep enough for the body, a drain that can fall or a pump that can lift, and — the part people skip — an access panel next to it so that the pump, the drain tray and the filter can be reached without cutting plaster. Without that panel, every future visit starts with a conversation about the ceiling.",
          "A ducted system needs all of that plus access to the coil, to the filter grille, and to the duct joints. We regularly find ducted installations where the return-air grille was sealed during a renovation, or where there is no filter grille at all; the coil then fouls from the inside out and airflow drops for years without anyone noticing where it went.",
          "Both systems are cheap to maintain when they are reachable, and expensive to maintain when they are not — and the expense is labour, which is charged on every visit for the life of the building.",
        ],
        bullets: [
          "Cassette: one access panel beside the unit, minimum, sized so a hand and a drain tray can come out.",
          "Ducted: access to the coil, the filter grille and every joint that could leak. Mark them on the ceiling plan before the plaster goes up.",
          "Either way: the drain route matters more than the brand. A cassette with a shallow fall and a ducted unit with the same problem both end up as a ceiling stain.",
        ],
      },
      {
        heading: "Comfort and noise, honestly",
        paragraphs: [
          "A cassette throws air four ways from a single point and is easy to balance by adjusting the louvres; in a square room it is the tidier answer. Its weakness is a room with a low ceiling, where the throw lands on people rather than circulating.",
          "A ducted system puts the air where the diffusers are, which is better for a long room, an L-shaped shop floor or a space with a bulkhead in the middle. Its weakness is that the fan has to push through ductwork, so static pressure has to be designed — and a system designed on guesswork is noisy at the diffuser even when the machine is quiet.",
          "Neither is quieter by nature. Both are quiet when the unit is correctly sized, mounted on a proper bracket or hanger, and the room's airflow is balanced. Both are noisy when the unit is oversized and short-cycles, or when a duct has been squeezed into a space too small for it.",
        ],
      },
      {
        heading: "What goes wrong on each",
        paragraphs: [
          "On cassettes, the recurring faults are the ones we write about everywhere: a blocked drain line, a failed condensate pump or a stuck float switch, and a coil that has never been chemically washed. Add brittle panel clips on older units — taken off twice a year for a decade, they eventually crack, and a rattling panel is a panel that was forced.",
          "On ducted systems, the faults are structural before they are mechanical: a sagging duct run that collects condensate, a joint taped rather than sealed, a diffuser that whistles because the static pressure was never checked, and a coil nobody can see that has been starving the room of air for years. The machine itself is often the last thing at fault.",
          "That asymmetry matters when you are deciding. With a cassette, a competent technician can see most of the system in one visit. With ducted, an inspection is a job in itself, and it is the reason we ask for the ceiling plan and the access points before quoting either.",
        ],
      },
      {
        heading: "How to choose, in the order that actually matters",
        paragraphs: [
          "First, the ceiling: measure the usable void, find where the drain can go, and decide where the access panels will be. Second, the room: is it square and open, or long, divided, or full of glass? Third, the budget: a cassette is a known per-unit figure, ducted is a project.",
          "If the room is one open volume, the ceiling is deep enough and the drain can fall, a cassette is usually the better value — one box, published price, reachable parts. If the room is long, divided, or the interior design calls for linear diffusers, ducted is the right answer and the money should go into the design of the ductwork rather than into the badge on the machine.",
          "Either way, ask for the access panel in the drawing. It is the cheapest line on the whole job and the one that decides what the next ten years of servicing costs.",
        ],
      },
      {
        heading: "The two systems side by side",
        paragraphs: [
          "Where they genuinely differ, without a preference dressed up as a fact.",
        ],
        table: {
          head: ["What matters", "Ceiling cassette", "Ducted system"],
          rows: [
            ["Price before a survey", "Approved per-unit row by capacity", "Quoted per project after a survey"],
            ["Servicing price", "RM 160 / RM 200 / RM 230 by band", "Depends on access and diffuser count"],
            ["What must exist", "Void depth, drain or pump, one access panel", "Coil access, filter grille, sealed joints, balanced diffusers"],
            ["Best room", "Square, open, single volume", "Long, divided, or design-led ceilings"],
            ["Typical fault", "Drain blockage, pump, float switch, dirty coil", "Sagging duct, taped joints, sealed grille, static pressure"],
            ["What we check first", "Drain flow and pump under load", "Return-air grille and duct joints"],
          ],
        },
      },
      {
        heading: "What either one costs to own",
        paragraphs: [
          "Set the equipment price aside for a moment: over ten years the servicing and the access are the bigger number, on both systems.",
        ],
        bullets: [
          "Cassette servicing: RM 160 at 1.0–1.5 HP, RM 200 at 2.0–2.5 HP, RM 230 at 3.0–3.5 HP, twice a year, from the published row.",
          "Cassette chemical wash: RM 190, RM 230 and RM 270 on the same bands — the line that decides whether the coil lasts five years or twelve.",
          "Ducted servicing: quoted after a survey, because the diffusers, the access and the duct length set the time; ask for that figure in writing before the installation is signed off.",
          "Access panels: the cheapest item in the job and the one that keeps every future visit short. A cassette without one adds labour to every service for a decade.",
          "Duct repairs: a sagging or leaking run is a repair you pay for once if it is found early, and repeatedly if the ceiling was closed over it.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua jawapan kepada soalan yang sama",
        paragraphs: [
          "Kedua-dua sistem menyejukkan bilik dari atas siling, dan dari sofa keduanya sama tidak kelihatan. Di bawah plaster, kerja mereka sama sekali berbeza: cassette ialah satu kotak dengan gril yang boleh dicapai, kipas dan gegelung di dalamnya, dan empat louvre yang menyembur udara ke empat arah. Sistem ducted ialah gegelung yang sama, tersembunyi, dengan kipas menolak udara melalui duct bertebat ke gril di mana-mana ruang memerlukannya.",
          "Pilihan ini biasanya dibuat oleh orang yang melukis siling, selalunya sebelum kontraktor aircond dipanggil. Itu kesilapan pada kedua-dua arah: cassette ditetapkan ke dalam siling yang kemudiannya tiada panel akses, dan sistem ducted direka ke dalam bilik yang sepatutnya lebih sejuk dengan cassette pada separuh kesusahan.",
        ],
      },
      {
        heading: "Hanya satu daripadanya mempunyai harga diterbitkan",
        paragraphs: [
          "Inilah perbezaan praktikal yang mengejutkan orang. Cassette mempunyai baris yang diluluskan dalam senarai harga kami, mengikut kapasiti dan jenis unit, dan servis serta cuci kimia disebut daripadanya tanpa tinjauan: RM 160 untuk cassette 1.0–1.5 HP, RM 200 pada 2.0–2.5 HP, RM 230 pada 3.0–3.5 HP.",
          "Kerja ducted tiada baris seunit yang diluluskan, dan kami tidak akan berpura-pura sebaliknya. Dua bilik dengan keluasan lantai sama boleh memerlukan panjang duct berbeza, tekanan statik berbeza, bilangan panel akses berbeza dan bilangan diffuser berbeza, jadi kerja itu ditinjau dan disebut harga setiap projek, secara bertulis, dengan laluan duct dilukis. Angka seunit untuk kerja ducted ialah angka yang terpaksa kami ubah sebaik melihat silingnya.",
          "Itu bukan pengelakan. Ia sebab yang sama mengapa doktor tidak menetapkan harga pembedahan daripada sekeping gambar: bahagian yang mengubah harga ialah bahagian yang belum dapat dilihat.",
        ],
      },
      {
        heading: "Akses menentukan kos sepuluh tahun",
        paragraphs: [
          "Cassette memerlukan ruang cukup dalam untuk badannya, saliran yang boleh menurun atau pam yang boleh mengangkat, dan — bahagian yang orang langkau — panel akses di sebelahnya supaya pam, dulang saliran dan penapis boleh dicapai tanpa memotong plaster. Tanpa panel itu, setiap lawatan akan datang bermula dengan perbualan tentang siling.",
          "Sistem ducted memerlukan semua itu serta akses ke gegelung, ke gril penapis, dan ke setiap sambungan duct. Kami kerap menemui pemasangan ducted yang gril udara baliknya ditutup semasa renovasi, atau langsung tiada gril penapis; gegelung kemudian kotor dari dalam ke luar dan aliran udara menurun bertahun-tahun tanpa sesiapa perasan ke mana perginya.",
          "Kedua-dua sistem murah diselenggara apabila boleh dicapai, dan mahal apabila tidak — dan kosnya ialah tenaga kerja, yang dicaj pada setiap lawatan sepanjang hayat bangunan.",
        ],
        bullets: [
          "Cassette: sekurang-kurangnya satu panel akses di sebelah unit, cukup besar untuk tangan dan dulang saliran keluar.",
          "Ducted: akses ke gegelung, gril penapis dan setiap sambungan yang boleh bocor. Tandakan pada pelan siling sebelum plaster dipasang.",
          "Kedua-duanya: laluan saliran lebih penting daripada jenama. Cassette dengan cerun cetek dan unit ducted dengan masalah sama, kedua-duanya berakhir sebagai kesan siling.",
        ],
      },
      {
        heading: "Keselesaan dan bunyi, secara jujur",
        paragraphs: [
          "Cassette menyembur udara ke empat arah dari satu titik dan mudah diseimbangkan dengan melaras louvre; dalam bilik segi empat, ia jawapan yang lebih kemas. Kelemahannya ialah bilik bersiling rendah, di mana semburannya terkena orang dan bukan bersirkulasi.",
          "Sistem ducted meletakkan udara di tempat diffuser berada, yang lebih baik untuk bilik panjang, lantai kedai berbentuk L atau ruang yang bersekat di tengah. Kelemahannya ialah kipas perlu menolak melalui duct, jadi tekanan statik mesti direka — dan sistem yang direka secara tekaan berbunyi bising di diffuser walaupun mesinnya senyap.",
          "Tiada satu pun lebih senyap secara semula jadi. Kedua-duanya senyap apabila unit bersaiz betul, dipasang pada braket atau hanger yang betul, dan aliran udara bilik diseimbangkan. Kedua-duanya bising apabila unit terlebih besar dan berbasikal pendek, atau apabila duct dihimpit ke ruang yang terlalu kecil untuknya.",
        ],
      },
      {
        heading: "Apa yang rosak pada setiap satu",
        paragraphs: [
          "Pada cassette, kerosakan berulang ialah yang kami tulis di merata tempat: saliran tersumbat, pam kondensat rosak atau suis apungan tersangkut, dan gegelung yang tidak pernah dicuci kimia. Tambah klip panel rapuh pada unit lama — ditanggalkan dua kali setahun selama sedekad, akhirnya retak, dan panel yang bergetar ialah panel yang dipaksa.",
          "Pada sistem ducted, kerosakan lebih bersifat struktur sebelum mekanikal: laluan duct yang melendut dan mengumpul kondensat, sambungan yang dipita dan bukan dikedap, diffuser yang bersiul kerana tekanan statik tidak pernah diperiksa, dan gegelung yang tiada siapa nampak dan telah lama menahan udara daripada bilik. Mesin itu sendiri selalunya yang terakhir bersalah.",
          "Asimetri itu penting semasa membuat pilihan. Dengan cassette, juruteknik cekap boleh melihat sebahagian besar sistem dalam satu lawatan. Dengan ducted, pemeriksaan itu satu kerja tersendiri, dan itulah sebab kami minta pelan siling dan titik akses sebelum memberi sebut harga sama ada.",
        ],
      },
      {
        heading: "Cara memilih, mengikut urutan yang sebenarnya penting",
        paragraphs: [
          "Pertama, siling: ukur ruang berguna, cari ke mana saliran boleh pergi, dan tentukan di mana panel akses. Kedua, bilik: adakah ia segi empat dan terbuka, atau panjang, bersekat, atau penuh kaca? Ketiga, bajet: cassette ialah angka seunit yang diketahui, ducted ialah projek.",
          "Jika bilik itu satu ruang terbuka, siling cukup dalam dan saliran boleh menurun, cassette biasanya nilai yang lebih baik — satu kotak, harga diterbitkan, alat ganti yang boleh dicapai. Jika bilik panjang, bersekat, atau reka bentuk dalamannya meminta diffuser linear, ducted ialah jawapan yang betul dan wang itu wajar pergi ke reka bentuk kerja duct dan bukan ke jenama pada mesin.",
          "Sama ada pilihan mana, mintalah panel akses dalam lukisan. Ia baris paling murah dalam seluruh kerja itu dan yang menentukan kos servis sepuluh tahun akan datang.",
        ],
      },
      {
        heading: "Dua sistem bersebelahan",
        paragraphs: [
          "Di mana mereka benar-benar berbeza, tanpa keutamaan yang disamarkan sebagai fakta.",
        ],
        table: {
          head: ["Apa yang penting", "Cassette siling", "Sistem ducted"],
          rows: [
            ["Harga sebelum tinjauan", "Baris seunit diluluskan mengikut kapasiti", "Disebut harga setiap projek selepas tinjauan"],
            ["Harga servis", "RM 160 / RM 200 / RM 230 mengikut kelas", "Bergantung pada akses dan bilangan diffuser"],
            ["Apa yang mesti ada", "Kedalaman ruang, saliran atau pam, satu panel akses", "Akses gegelung, gril penapis, sambungan dikedap, diffuser diseimbangkan"],
            ["Bilik terbaik", "Segi empat, terbuka, satu ruang", "Panjang, bersekat, atau siling berunsur reka bentuk"],
            ["Kerosakan biasa", "Saliran tersumbat, pam, suis apungan, gegelung kotor", "Duct melendut, sambungan dipita, gril ditutup, tekanan statik"],
            ["Apa yang kami periksa dahulu", "Aliran saliran dan pam di bawah beban", "Gril udara balik dan sambungan duct"],
          ],
        },
      },
      {
        heading: "Kos memiliki mana-mana satu",
        paragraphs: [
          "Ketepikan harga peralatan seketika: dalam sepuluh tahun, servis dan akses ialah angka yang lebih besar, pada kedua-dua sistem.",
        ],
        bullets: [
          "Servis cassette: RM 160 pada 1.0–1.5 HP, RM 200 pada 2.0–2.5 HP, RM 230 pada 3.0–3.5 HP, dua kali setahun, daripada baris diterbitkan.",
          "Cuci kimia cassette: RM 190, RM 230 dan RM 270 pada kelas yang sama — baris yang menentukan sama ada gegelung bertahan lima tahun atau dua belas.",
          "Servis ducted: disebut selepas tinjauan, kerana diffuser, akses dan panjang duct menentukan masa; mintalah angka itu secara bertulis sebelum pemasangan ditandatangani.",
          "Panel akses: item paling murah dalam kerja itu dan yang memendekkan setiap lawatan akan datang. Cassette tanpanya menambah tenaga kerja pada setiap servis selama sedekad.",
          "Pembaikan duct: laluan yang melendut atau bocor ialah pembaikan yang dibayar sekali jika ditemui awal, dan berulang jika siling ditutup di atasnya.",
        ],
      },
    ],
    zh: [
      {
        heading: "同一个问题的两种答案",
        paragraphs: [
          "两种系统都从天花上方吹凉房间，坐在沙发上看都看不见。但在石膏板里面，它们完全是两种工程：卡式机是一个箱子，有够得着的面板，里面是风机和盘管，四片导风板往四个方向送风。风管机是同一套盘管藏起来，风机把风推进一段保温风管，送到房间需要的位置。",
          "画天花的人通常在空调承包商到场之前就决定了这件事。两个方向都会出错：卡式机被定进一个后来没有检修口的天花；或者明明卡式机更省事、更凉，却设计成风管机。",
        ],
      },
      {
        heading: "只有其中一种有公布的价格",
        paragraphs: [
          "这是最让人意外的实际差别。卡式机在我们的价目表里有核定的一行，按冷量和机型，保养与化学清洗不必勘测就能报：1.0–1.5 匹卡式机 RM 160、2.0–2.5 匹 RM 200、3.0–3.5 匹 RM 230。",
          "风管工程没有核定的单台价，我们也不会假装有。两个面积一样的房间，风管长度、静压、检修口数量和风口数量都可能不同，所以这类工程要勘测后按项目报价，书面写清，管路画出来。给风管机一个单台价，就是我们一看到天花就必须改口的数字。",
          "这不是推托。理由跟医生不会看一张照片就报手术价一样：改变价格的，正是还看不见的那部分。",
        ],
      },
      {
        heading: "进场条件决定十年的成本",
        paragraphs: [
          "卡式机需要足够深的天花放机身、能自然下坡的排水或者一台能提水的泵，以及最常被省掉的那一项 —— 旁边一个检修口，让泵、接水盘和滤网不必割石膏就能够到。没有那个口，往后每一次上门都从天花的讨论开始。",
          "风管机除了这些，还要够得着盘管、滤网和每一处风管接口。我们经常遇到装修时把回风滤网封掉的，或者根本没有滤网；盘管就从里往外堵，风量一年一年掉，谁也不知道掉哪儿去了。",
          "两种系统，够得着就便宜，够不着就贵 —— 而贵的那部分是人工，楼还在用的每一天都要付。",
        ],
        bullets: [
          "卡式机：机旁至少一个检修口，尺寸要够一只手加一个接水盘出来。",
          "风管机：盘管、滤网、以及每一处可能漏风的接口都要留口。在石膏板封上之前，先在天花图上标出来。",
          "两种都一样：排水走向比牌子重要。坡不够的卡式机和同样问题的风管机，最后都是一块天花板水印。",
        ],
      },
      {
        heading: "舒适与噪音，照实说",
        paragraphs: [
          "卡式机从一个点往四个方向送风，调导风板就能配平；方正的房间用它更利落。它的弱点是天花低，送风直接打到人身上，而不是在房间里循环。",
          "风管机把风送到风口所在的位置，长条形房间、L 形店面、中间有吊梁的空间更适合。它的弱点是风机要顶着风管吹，所以静压必须设计过 —— 靠估做出来的系统，机器再安静，风口也会响。",
          "没有哪一种天生更安静。机器配得对、吊架做得正、房间风量配平过，两种都安静；机器配大了频繁启停，或者风管被塞进太小的空间，两种都吵。",
        ],
      },
      {
        heading: "各自会坏什么",
        paragraphs: [
          "卡式机反复出现的，就是我们到处在写的那些：排水堵、冷凝水泵坏或浮子开关卡住、从来没做过化学清洗的盘管。再加一条老机器的面板卡扣 —— 一年拆两次、连做十年，最后会脆裂；会响的面板是被硬掰过的面板。",
          "风管机的问题，先是结构、后才是机械：风管下垂积水、接口只用胶带没用密封、静压从没量过所以风口会叫、以及一块没人看见的盘管已经好几年掐着房间的风量。机器本身往往是最后才被怪罪的那一个。",
          "这个不对称在选择时很关键。卡式机，一个熟练技师一次上门就能看到大半个系统；风管机，检查本身就是一件工程，这也是我们两种都先要天花图和检修点的原因。",
        ],
      },
      {
        heading: "怎么选，按真正重要的顺序",
        paragraphs: [
          "第一看天花：量可用的深度、找排水能去哪儿、定检修口位置。第二看房间：方正通透，还是长条形、被隔断、或者全是玻璃？第三看预算：卡式机是已知的单台价，风管机是一个项目。",
          "如果房间是一个通透的空间、天花够深、排水能下坡，卡式机通常更划算 —— 一个箱子、公布价、零件够得着。如果房间长、被隔断，或者室内设计要用线性风口，风管机才是对的答案，而钱应该花在风管设计上，不是花在机器上的商标。",
          "不管选哪一种，在图里把检修口要出来。它是整个工程里最便宜的一行，也是决定往后十年保养花多少钱的那一行。",
        ],
      },
      {
        heading: "两种系统并排看",
        paragraphs: [
          "真正不一样的几处，不把偏好说成事实。",
        ],
        table: {
          head: ["看重的点", "天花卡式机", "风管系统"],
          rows: [
            ["勘测前的价格", "按冷量的核定单台价", "勘测后按项目报价"],
            ["保养价", "按档 RM 160 / RM 200 / RM 230", "看进场条件和风口数量"],
            ["必须具备", "天花深度、排水或泵、一个检修口", "盘管可达、滤网、密封接口、风口配平"],
            ["最适合的房间", "方正、通透、单一空间", "长条、被隔断、或天花要配合设计"],
            ["常见故障", "排水堵、泵、浮子开关、脏盘管", "风管下垂、接口只用胶带、滤网被封、静压不对"],
            ["我们先查什么", "带负荷时的排水流量和泵", "回风滤网与风管接口"],
          ],
        },
      },
      {
        heading: "两种系统养起来各要多少钱",
        paragraphs: [
          "先把设备价放一边：十年下来，两种系统里数额更大的都是保养和进场条件。",
        ],
        bullets: [
          "卡式机保养：1.0–1.5 匹 RM 160、2.0–2.5 匹 RM 200、3.0–3.5 匹 RM 230，一年两次，照公布的那一行。",
          "卡式机化学清洗：同一批档位 RM 190、RM 230、RM 270 —— 决定盘管活五年还是十二年的就是这一行。",
          "风管机保养：勘测后报价，因为风口、进场条件和风管长度决定工时；在安装签收之前，先把那个数字要到书面上。",
          "检修口：整个工程里最便宜的一项，也是让往后每次上门都变短的一项。没有它的卡式机，十年里每次保养都要多付人工。",
          "风管维修：下垂或漏风的管段，早发现只付一次；天花板先封上了，就要反复付。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can you give me a ducted price per unit like a cassette?",
        answer:
          "No, and any contractor who does is guessing. Ducted work is quoted per project after a survey because duct length, static pressure, diffuser count and access panels change the labour — two rooms with the same floor area can differ by thousands. A cassette, by contrast, has an approved per-unit row by capacity.",
      },
      {
        question: "Which one is cheaper to run?",
        answer:
          "Servicing is the number that matters, and on a cassette it is published: RM 160, RM 200 or RM 230 by band, twice a year. On ducted it depends on how many diffusers and how good the access is. Running cost also depends on whether the coil can be cleaned — a ducted system with no filter access will lose airflow quietly and run longer for the same cooling.",
      },
      {
        question: "My ducted unit is weak. Is the machine worn out?",
        answer:
          "Usually not. The first three things we check are the return-air grille (sealed during a renovation?), the duct joints (taped rather than sealed?), and the coil (never cleaned because nobody could reach it). A machine is the last suspect when a ducted system underperforms.",
      },
      {
        question: "Do I need an access panel for a cassette?",
        answer:
          "Yes, and it should be in the ceiling drawing before the plaster goes up. Without one, the pump, the float switch, the drain tray and the filter can only be reached by cutting plaster — which means every future visit costs more, and small faults get left until they become ceiling stains.",
      },
      {
        question: "Which is better for a restaurant or a shop?",
        answer:
          "It depends on the ceiling and the layout, not on fashion. An open square floor with a deep void is usually better served by cassettes, which are cheaper to maintain and have a published price. A long or divided floor with design-led ceilings suits ducted, provided the filter grille and the access panels are designed in from the start.",
      },
    ],
    ms: [
      {
        question: "Bolehkah anda beri harga ducted seunit seperti cassette?",
        answer:
          "Tidak, dan mana-mana kontraktor yang berbuat begitu sedang meneka. Kerja ducted disebut harga setiap projek selepas tinjauan kerana panjang duct, tekanan statik, bilangan diffuser dan panel akses mengubah tenaga kerja — dua bilik dengan keluasan lantai sama boleh berbeza ribuan. Cassette, sebaliknya, mempunyai baris seunit yang diluluskan mengikut kapasiti.",
      },
      {
        question: "Mana lebih murah untuk dijalankan?",
        answer:
          "Servis ialah angka yang penting, dan pada cassette ia diterbitkan: RM 160, RM 200 atau RM 230 mengikut kelas, dua kali setahun. Pada ducted ia bergantung pada bilangan diffuser dan sebaik mana aksesnya. Kos penggunaan juga bergantung pada sama ada gegelung boleh dicuci — sistem ducted tanpa akses penapis akan kehilangan aliran udara secara senyap dan berjalan lebih lama untuk penyejukan yang sama.",
      },
      {
        question: "Unit ducted saya lemah. Adakah mesinnya sudah haus?",
        answer:
          "Biasanya tidak. Tiga perkara pertama yang kami periksa ialah gril udara balik (ditutup semasa renovasi?), sambungan duct (dipita dan bukan dikedap?), dan gegelung (tidak pernah dicuci kerana tiada siapa dapat mencapainya?). Mesin ialah suspek terakhir apabila sistem ducted kurang berfungsi.",
      },
      {
        question: "Adakah saya perlu panel akses untuk cassette?",
        answer:
          "Ya, dan ia sepatutnya ada dalam pelan siling sebelum plaster dipasang. Tanpanya, pam, suis apungan, dulang saliran dan penapis hanya boleh dicapai dengan memotong plaster — bermakna setiap lawatan akan datang menelan kos lebih, dan kerosakan kecil dibiarkan sehingga menjadi kesan siling.",
      },
      {
        question: "Mana lebih baik untuk restoran atau kedai?",
        answer:
          "Ia bergantung pada siling dan susun atur, bukan fesyen. Lantai segi empat terbuka dengan ruang dalam biasanya lebih baik dilayan cassette, yang lebih murah diselenggara dan mempunyai harga diterbitkan. Lantai panjang atau bersekat dengan siling berunsur reka bentuk sesuai untuk ducted, dengan syarat gril penapis dan panel akses direka sejak awal.",
      },
    ],
    zh: [
      {
        question: "风管机能不能像卡式机那样给个单台价？",
        answer:
          "不能，给了就是在猜。风管工程要勘测后按项目报价，因为风管长度、静压、风口数量和检修口都会改变工时 —— 两个面积一样的房间，差几千块很正常。卡式机反过来有按冷量核定的单台价。",
      },
      {
        question: "哪一种用起来更便宜？",
        answer:
          "要紧的是保养的钱，卡式机是公布的：按档 RM 160、RM 200 或 RM 230，一年两次。风管机看风口数量和进场条件好不好。运行费还要看盘管能不能洗 —— 没有滤网通道的风管系统会悄悄掉风量，为了同样的凉，机器开得更久。",
      },
      {
        question: "我的风管机风很弱，是不是机器老了？",
        answer:
          "通常不是。我们先查三样：回风滤网（装修时有没有被封？）、风管接口（是不是只用胶带没用密封？）、盘管（是不是因为够不着，从来没洗过？）。风管系统不给力的时候，机器是最后一个嫌疑对象。",
      },
      {
        question: "卡式机真的需要检修口吗？",
        answer:
          "需要，而且应该在石膏板封上之前就画进天花图里。没有它，泵、浮子开关、接水盘和滤网就只能割石膏才够得着 —— 意味着往后每次上门都更贵，小毛病一直拖到变成天花板水印。",
      },
      {
        question: "餐厅或店铺用哪一种更好？",
        answer:
          "看天花和格局，不看流行。方正通透、天花够深的空间，卡式机通常更合适：养起来便宜，价格也是公布的。长条形或被隔断、天花要配合设计的，适合风管机 —— 前提是滤网和检修口从一开始就设计进去。",
      },
    ],
  },
  related: {
    services: ["installation", "chemicalWash", "servicing"],
    problems: ["weakAirflow", "waterLeaking", "drainPump"],
    posts: ["mitsubishi-electric-vs-daikin", "acson-vs-york", "inverter-vs-non-inverter-aircond"],
  },
};

export default post;
