import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "diy-cleaning-vs-chemical-wash",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "What you can clean yourself, and what needs a chemical wash",
    ms: "Apa yang boleh anda cuci sendiri, dan apa yang perlu cucian kimia",
    zh: "哪些可以自己洗，哪些必须做化学清洗",
  },
  excerpt: {
    en: "Filters, casing and the visible drain pan are a fifteen-minute job you should do. The coil and the blower wheel are not — and the spray cans sold for them can do real damage.",
    ms: "Penapis, selongsong dan dulang takungan yang kelihatan ialah kerja lima belas minit yang wajar anda buat. Gegelung dan roda blower bukan — dan semburan yang dijual untuknya boleh merosakkan.",
    zh: "滤网、外壳、看得见的接水盘，是您十五分钟就该做的事。盘管和风轮不是 —— 而市面上卖的那些喷剂，真的会弄坏东西。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/diy-cleaning-vs-chemical-wash.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A homeowner rinsing an air-cond filter at a bathroom tap beside a professional chemical wash kit with a sprayer and coil brush",
      ms: "Pemilik rumah membilas penapis aircond di paip bilik air di sebelah kit cucian kimia profesional dengan penyembur dan berus gegelung",
      zh: "屋主在浴室水龙头下冲洗冷气滤网，旁边是专业化学清洗的工具：喷壶和盘管刷",
    },
  },
  body: {
    en: [
      {
        heading: "The fifteen minutes that are genuinely yours",
        paragraphs: [
          "Two things repay DIY effort almost completely: the filters, and the casing. Filters every three to four weeks, rinsed from the clean side under a tap and dried before they go back. Casing wiped with a damp cloth, with the power off.",
          "While the filters are out, look at the coil behind them. If you can see light through the fins, it is not badly blocked yet. If it looks grey and furry, no amount of home cleaning will reach it.",
        ],
      },
      {
        heading: "What you can safely reach",
        paragraphs: [
          "The visible part of the drain pan can be wiped, and the drain outlet can be checked for standing water. A drain line that ends somewhere you can see can be checked for flow.",
          "Beyond that, everything else involves opening refrigerant lines, moving a blower wheel or getting water near a control board — and those are the three ways a DIY clean ends with a repair bill larger than the service would have been.",
        ],
      },
      {
        heading: "The spray cans: why professionals dislike them",
        paragraphs: [
          "Foaming coil cleaners sold for home use are usually caustic and are meant to be rinsed off thoroughly. In a wall unit, the rinse water goes into the drain pan and the wall, and any residue left on the coil attracts dust faster than before.",
          "Worse, the spray lands on the blower wheel and the electronics housing. A wet control board is an expensive board. That is why a proper chemical wash takes the unit down or covers it, not sprays upwards into it.",
        ],
      },
      {
        heading: "The blower wheel is the real reason to call someone",
        paragraphs: [
          "The blower — the cylindrical fan behind the coil — is where the smell and most of the lost airflow live. Its blades collect a mat of dust that holds moisture, and it cannot be cleaned in place: it has to come out, or be cleaned with the unit open and the electronics protected.",
          "A filter-only routine never touches it. This is why a unit can be \"cleaned every month\" and still smell and still blow weakly after two years.",
        ],
      },
      {
        heading: "When DIY is enough, and when it is not",
        paragraphs: [
          "DIY is enough if the unit is under two years old, airflow is still strong, there is no smell, and the filters have been kept clean. Keep doing it — you are delaying the first paid visit, not avoiding it.",
          "Call someone when: the airflow has visibly dropped, there is a musty smell that returns within days of cleaning the filters, water drips anywhere, the coil is visibly matted, or a year has passed since the last chemical wash. Those are all signs the problem is behind the filter.",
        ],
      },
      {
        heading: "The chemistry of why water alone stops working",
        paragraphs: [
          "Kitchen grease, skin oils and the biofilm that grows on a wet coil are not water-soluble. A rinse shifts dust; it does not dissolve the film that has bonded the dust to the fins. That is the difference between a wash and a chemical wash, and it is why the same coil can look \"clean\" and still perform badly.",
          "Once a year is the ordinary rhythm for a Malaysian home. Twice if the unit runs every night in a closed room, if there are pets, or if you live beside a construction site.",
        ],
      },
      {
        heading: "What a DIY clean actually reaches",
        paragraphs: [
          "DIY is not a cheaper version of a chemical wash; it is a different subset of the work. Knowing which subset is the difference between saving RM 160 and creating a RM 400 problem — the two most common outcomes of a home job that goes one step too far.",
        ],
        table: {
          head: ["The part", "DIY can reach it", "What it needs"],
          rows: [
            ["Filter screens", "Yes, easily", "Rinse monthly, dry before refitting"],
            ["Louvre and front panel", "Yes", "Damp cloth, no solvents"],
            ["Coil front face", "Partly, with a spray and a soft brush", "A chemical wash if the fins are grey"],
            ["Blower wheel", "No — it is behind the coil", "Wash with the wheel removed"],
            ["Drain pan and line", "No", "Flush under pressure from the outlet"],
            ["Outdoor coil", "Yes, with a garden hose", "Rinse from inside out, power off"],
          ],
        },
      },
      {
        heading: "If you are going to do it yourself, do these four",
        paragraphs: [
          "There is no shame in a home clean, and most units in Malaysia would be better off if their filters were rinsed monthly. There is also no insurance for water in a control board, so these four are not optional.",
        ],
        bullets: [
          "Switch off at the breaker, not the remote, before any water goes near the unit.",
          "Never spray into the blower opening or the electrical box on the right-hand side.",
          "Use a fan spray and keep 20 cm of distance; a direct jet bends the fins it is aimed at.",
          "Let everything dry for an hour before powering up, and run it on fan first.",
        ],
      },
      {
        heading: "What we find after a home clean",
        paragraphs: [
          "There is a recognisable pattern to units that have been cleaned at home for a year or two, and it is not damage — it is the part of the work that a spray cannot reach.",
        ],
        bullets: [
          "Clean filters on a coil with a grey front face and a black band at the bottom.",
          "A blower wheel with an even film on the leading edge of every blade.",
          "A drain pan with a shallow pool and a waterline mark, which becomes a leak in the next dry month.",
          "A cabinet that is spotless, with the smell still arriving every time the unit starts.",
          "Occasionally, a rusted bracket or a bent fin, from water that was aimed rather than sprayed.",
        ],
      },
    ],
    ms: [
      {
        heading: "Lima belas minit yang benar-benar milik anda",
        paragraphs: [
          "Dua perkara hampir sepenuhnya membalas usaha sendiri: penapis dan selongsong. Penapis setiap tiga hingga empat minggu, dibilas dari sisi bersih di bawah paip dan dikeringkan sebelum dipasang semula. Selongsong dilap dengan kain lembap, dengan kuasa dimatikan.",
          "Semasa penapis dikeluarkan, lihat gegelung di belakangnya. Jika cahaya menembusi sirip, ia belum tersumbat teruk. Jika ia kelihatan kelabu dan berbulu, tiada cucian rumah akan sampai ke situ.",
        ],
      },
      {
        heading: "Apa yang boleh anda capai dengan selamat",
        paragraphs: [
          "Bahagian dulang takungan yang kelihatan boleh dilap, dan alur keluar saliran boleh diperiksa untuk air bertakung. Saluran yang berakhir di tempat yang anda boleh lihat boleh diperiksa alirannya.",
          "Selain itu, semua yang lain melibatkan membuka talian refrigeran, mengalihkan roda blower atau membawa air dekat papan kawalan — dan itulah tiga cara cucian sendiri berakhir dengan bil pembaikan lebih besar daripada servis itu sendiri.",
        ],
      },
      {
        heading: "Semburan berbusa: kenapa juruteknik tidak menggemarinya",
        paragraphs: [
          "Pencuci gegelung berbusa yang dijual untuk kegunaan rumah biasanya kaustik dan perlu dibilas sepenuhnya. Dalam unit dinding, air bilasan masuk ke dulang dan dinding, dan sebarang sisa pada gegelung menarik habuk lebih cepat daripada sebelumnya.",
          "Lebih buruk, semburan itu jatuh pada roda blower dan rumah elektronik. Papan kawalan basah ialah papan yang mahal. Sebab itulah cucian kimia yang betul menurunkan unit atau menutupnya, bukan menyembur ke atas ke dalamnya.",
        ],
      },
      {
        heading: "Roda blower ialah sebab sebenar memanggil orang",
        paragraphs: [
          "Blower — kipas silinder di belakang gegelung — ialah tempat bau dan sebahagian besar aliran udara yang hilang tinggal. Bilahnya mengumpul habuk yang menyimpan kelembapan, dan ia tidak boleh dicuci di tempat: ia mesti dikeluarkan, atau dicuci dengan unit terbuka dan elektronik dilindungi.",
          "Rutin penapis sahaja tidak pernah menyentuhnya. Ini sebabnya unit boleh \"dicuci setiap bulan\" tetapi masih berbau dan masih menghembus lemah selepas dua tahun.",
        ],
      },
      {
        heading: "Bila DIY memadai, dan bila tidak",
        paragraphs: [
          "DIY memadai jika unit bawah dua tahun, aliran udara masih kuat, tiada bau, dan penapis dijaga bersih. Teruskan — anda melambatkan lawatan berbayar pertama, bukan mengelakkannya.",
          "Panggil seseorang apabila: aliran udara jelas menurun, ada bau hapak yang kembali dalam beberapa hari selepas mencuci penapis, air menitis di mana-mana, gegelung jelas berbulu, atau setahun berlalu sejak cucian kimia terakhir. Semuanya tanda masalah berada di belakang penapis.",
        ],
      },
      {
        heading: "Kenapa air sahaja berhenti berkesan",
        paragraphs: [
          "Gris dapur, minyak kulit dan biofilm yang tumbuh pada gegelung basah tidak larut air. Bilasan mengalihkan habuk; ia tidak melarutkan filem yang telah mengikat habuk pada sirip. Itulah perbezaan antara cucian dan cucian kimia, dan itulah sebabnya gegelung yang sama boleh kelihatan \"bersih\" tetapi masih berprestasi buruk.",
          "Setahun sekali ialah rentak biasa untuk rumah Malaysia. Dua kali jika unit berjalan setiap malam dalam bilik tertutup, ada binatang peliharaan, atau anda tinggal di sebelah tapak pembinaan.",
        ],
      },
      {
        heading: "Apa yang sebenarnya dicapai oleh cucian sendiri",
        paragraphs: [
          "DIY bukan versi lebih murah bagi cucian kimia; ia subset kerja yang berbeza. Mengetahui subset mana ialah perbezaan antara menjimatkan RM 160 dan mencipta masalah RM 400 — dua hasil paling biasa daripada kerja rumah yang melangkah satu langkah terlalu jauh.",
        ],
        table: {
          head: ["Bahagian", "DIY boleh capai", "Apa yang diperlukannya"],
          rows: [
            ["Penapis", "Ya, mudah", "Bilas setiap bulan, keringkan sebelum pasang semula"],
            ["Louvre dan panel hadapan", "Ya", "Kain lembap, tanpa pelarut"],
            ["Muka depan gegelung", "Sebahagian, dengan semburan dan berus lembut", "Cucian kimia jika sirip sudah kelabu"],
            ["Roda blower", "Tidak — ia di belakang gegelung", "Cucian dengan roda ditanggalkan"],
            ["Dulang dan saluran saliran", "Tidak", "Kumbahan bertekanan dari alur keluar"],
            ["Gegelung luaran", "Ya, dengan hos taman", "Bilas dari dalam ke luar, kuasa dimatikan"],
          ],
        },
      },
      {
        heading: "Jika anda mahu buat sendiri, buat empat ini",
        paragraphs: [
          "Tiada yang memalukan tentang cucian sendiri, dan kebanyakan unit di Malaysia lebih baik jika penapisnya dibilas setiap bulan. Tiada juga insurans untuk air dalam papan kawalan, jadi empat perkara ini bukan pilihan.",
        ],
        bullets: [
          "Matikan pada pemutus, bukan remote, sebelum air menghampiri unit.",
          "Jangan sesekali menyembur ke bukaan blower atau kotak elektrik di sebelah kanan.",
          "Gunakan semburan kipas dan kekalkan jarak 20 cm; jet terus membengkokkan sirip yang ditujunya.",
          "Biarkan semuanya kering sejam sebelum hidupkan, dan jalankan pada mod kipas dahulu.",
        ],
      },
      {
        heading: "Apa yang kami jumpa selepas cucian sendiri",
        paragraphs: [
          "Ada corak yang boleh dikenali pada unit yang dicuci sendiri selama setahun dua, dan ia bukan kerosakan — ia bahagian kerja yang tidak dapat dicapai oleh semburan.",
        ],
        bullets: [
          "Penapis bersih pada gegelung dengan muka depan kelabu dan jalur hitam di bahagian bawah.",
          "Roda blower dengan filem sekata pada hujung hadapan setiap bilah.",
          "Dulang saliran dengan lopak cetek dan kesan garis air, yang menjadi kebocoran pada bulan kering berikutnya.",
          "Kabinet bersih berkilat, tetapi bau masih datang setiap kali unit bermula.",
          "Kadangkala, braket berkarat atau sirip bengkok, akibat air yang dituju bukan disembur.",
        ],
      },
    ],
    zh: [
      {
        heading: "那十五分钟，真的是您该做的",
        paragraphs: [
          "有两件事，自己做几乎完全划算：滤网和外壳。滤网三到四周一次，从干净那面冲水，晾干再装回。外壳用湿布擦，断电再做。",
          "滤网拿出来时，看一眼后面的盘管。从铝片缝里能透光，说明还没堵死；看起来灰灰毛毛的，家里怎么洗也到不了那里。",
        ],
      },
      {
        heading: "您能安全碰到的范围",
        paragraphs: [
          "看得见的接水盘可以擦，排水出口可以看看有没有积水。排水管如果末端在您看得见的地方，可以看它流不流。",
          "再往里，就得开冷媒管路、动风轮，或者让水靠近控制板 —— 这三样，正是「自己洗一次」最后变成「修一次比洗一次贵」的三种方式。",
        ],
      },
      {
        heading: "那些喷罐：师傅为什么不喜欢",
        paragraphs: [
          "家用盘管泡沫清洁剂多半是碱性，必须彻底冲净。在壁挂机里，冲洗水会流进接水盘和墙里，残留在盘管上的东西，会比以前更快吸灰。",
          "更糟的是，泡沫会喷到风轮和电器盒上。湿了的控制板，就是一块很贵的板。所以正规化学清洗是把机器拆下来或包起来，不是对着里面往上喷。",
        ],
      },
      {
        heading: "风轮，才是该叫人的真正原因",
        paragraphs: [
          "风轮 —— 盘管后面那根圆筒风扇 —— 是味道和大部分流失风量的所在。叶片上积的那层灰会存水，而它没法在原地洗干净：要么拆出来，要么开着机、把电子件保护好再洗。",
          "只洗滤网的日常，永远碰不到它。这就是为什么一台「每个月都在洗」的机器，两年后照样臭、照样吹不动。",
        ],
      },
      {
        heading: "什么时候 DIY 够，什么时候不够",
        paragraphs: [
          "机器不到两年、风还大、不臭、滤网一直干净 —— DIY 够。继续做，您是在推迟第一次付费上门，不是取消它。",
          "该叫人的时候：风明显变小、滤网洗完几天又臭、哪里在滴水、盘管肉眼可见地糊住、或者上次化学清洗已经一年了。这些都是「问题在滤网后面」的信号。",
        ],
      },
      {
        heading: "为什么光用水会慢慢失效",
        paragraphs: [
          "厨房油、皮肤油脂、还有湿盘管上长出来的生物膜，都不溶于水。清水冲走的是灰，溶不掉那层把灰粘在铝片上的膜。这就是「洗」和「化学清洗」的差别，也是一块盘管看起来「很干净」却依然不行的原因。",
          "马来西亚住家，一年一次是普通节奏。房间常关、每晚都跑、有宠物、或住在工地旁边的，一年两次。",
        ],
      },
      {
        heading: "自己洗，到底洗到了什么",
        paragraphs: [
          "DIY 不是化学清洗的便宜版，而是另一组更小的工作。知道这组边界在哪，就是「省下 RM 160」和「弄出 RM 400 的问题」之间的差别 —— 这也是家用清洗多做一步最常见的两种结局。",
        ],
        table: {
          head: ["部位", "DIY 够得着吗", "它真正需要的"],
          rows: [
            ["滤网", "能，很容易", "每月冲洗，装回前先干"],
            ["导风板与面板", "能", "湿布，不要溶剂"],
            ["盘管正面", "部分能，用喷剂加软刷", "翅片发灰就该化学清洗"],
            ["风轮", "不能 —— 它在盘管后面", "拆下风轮再洗"],
            ["接水盘与排水管", "不能", "从出口反向高压疏通"],
            ["室外盘管", "能，用水管", "断电，由内向外冲"],
          ],
        },
      },
      {
        heading: "要自己动手，这四条不能省",
        paragraphs: [
          "自己洗并不丢人，马来西亚大多数机器如果滤网每月冲一次都会好很多。但电板进水没有保险，所以下面四条不是可选项。",
        ],
        bullets: [
          "碰水之前，在电闸处断电，不是用遥控关机。",
          "绝不往风轮开口或右侧电箱里喷。",
          "用扇形水雾，保持 20 厘米距离；直射水柱会把对着的翅片打歪。",
          "通电之前先晾一小时，并且先用送风模式跑一跑。",
        ],
      },
      {
        heading: "自己洗过之后，我们上门看到什么",
        paragraphs: [
          "自己洗过一两年的机器，有一种很好认的样子，而且不是「洗坏了」—— 是喷剂根本够不着的那部分工作。",
        ],
        bullets: [
          "滤网干净，盘管正面发灰，最下面一条是黑的。",
          "风轮每个叶片的前缘都有一层均匀的膜。",
          "接水盘里有浅浅一滩水和水线印，下个旱月就会变成漏水。",
          "外壳擦得发亮，机器一开味道照样来。",
          "偶尔会有锈掉的支架或打歪的翅片，来自「对着冲」而不是「喷」。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["weakAirflow", "badSmell"],
    posts: ["chemical-wash-vs-basic-service", "chemical-wash-vs-overhaul", "wall-mounted-aircond-monthly-check"],
  },
  faqs: {
    en: [
      {
        question: "Can I damage the unit by cleaning it myself?",
        answer: "Yes, in two common ways: water into the control box on the right-hand side, and bent fins from a pressure jet. Both are avoidable with the four rules above, and both are visible only after the damage is done.",
      },
      {
        question: "Does vinegar or a supermarket coil spray work?",
        answer: "It removes surface film and helps for a few weeks, which is better than nothing on a neglected unit. It does not reach the blower wheel or the back of the coil, which is where the smell and the airflow loss actually live.",
      },
      {
        question: "How often should a professional do the job instead?",
        answer: "Once a year for most homes, twice if the unit runs overnight all year or sits near a road or construction. A DIY rinse in between is the right way to use both.",
      },
      {
        question: "Can I use a coil spray without rinsing it out?",
        answer:
          "No. A no-rinse product leaves a film that collects dust faster than bare aluminium. If you cannot rinse, use water and a soft brush on the accessible face only.",
      },
      {
        question: "How do I know the blower wheel needs a professional?",
        answer:
          "Run the unit on low and listen: a pulsing whoosh or a rattle that scales with speed means the wheel is loaded or unbalanced. You cannot reach it properly without removing the casing and the drain pan.",
      },
    ],
    ms: [
      {
        question: "Bolehkah saya merosakkan unit dengan mencuci sendiri?",
        answer: "Boleh, dalam dua cara biasa: air masuk ke kotak kawalan di sebelah kanan, dan sirip bengkok akibat jet tekanan. Kedua-duanya boleh dielakkan dengan empat peraturan di atas, dan kedua-duanya hanya kelihatan selepas kerosakan berlaku.",
      },
      {
        question: "Adakah cuka atau semburan gegelung pasar raya berkesan?",
        answer: "Ia membuang filem permukaan dan membantu untuk beberapa minggu, yang lebih baik daripada tiada pada unit yang diabaikan. Ia tidak sampai ke roda blower atau belakang gegelung, tempat bau dan kehilangan aliran udara sebenarnya berada.",
      },
      {
        question: "Berapa kerap profesional patut buat kerja ini?",
        answer: "Setahun sekali untuk kebanyakan rumah, dua kali jika unit berjalan sepanjang malam sepanjang tahun atau berhampiran jalan raya atau tapak pembinaan. Bilasan DIY di antaranya ialah cara terbaik menggunakan kedua-duanya.",
      },
      {
        question: "Bolehkah saya guna semburan gegelung tanpa membilasnya?",
        answer:
          "Tidak. Produk tanpa bilas meninggalkan lapisan yang mengumpul habuk lebih cepat daripada aluminium kosong. Jika anda tidak boleh membilas, guna air dan berus lembut pada muka yang boleh dicapai sahaja.",
      },
      {
        question: "Bagaimana saya tahu blower perlu juruteknik?",
        answer:
          "Jalankan unit pada kelajuan rendah dan dengar: desiran berdenyut atau detaran yang meningkat dengan kelajuan bermakna blower penuh atau tidak seimbang. Anda tidak boleh mencapainya dengan betul tanpa membuka selongsong dan dulang saliran.",
      },
    ],
    zh: [
      {
        question: "自己洗会把机器弄坏吗？",
        answer: "会，常见两种：水进了右侧电箱，以及高压水柱把翅片打歪。两条都可以用上面的四条规则避免，但都只能在坏掉之后才看得出来。",
      },
      {
        question: "醋或超市卖的盘管喷剂有用吗？",
        answer: "能去掉表面那层膜，顶几周 —— 对没人管的机器总比没有好。它到不了风轮和盘管背面，而气味和风量损失真正就住在那。",
      },
      {
        question: "那专业清洗该多久一次？",
        answer: "多数家庭一年一次；整年整夜开、或靠马路与工地的，两次。中间的 DIY 冲洗，是让两者各发挥作用的方式。",
      },
      {
        question: "翅片清洁剂可以不用水冲吗？",
        answer:
          "不行。免冲产品会留下一层膜，比裸铝更快吸灰。如果冲不了，就只用清水和软刷，处理够得着的那一面。",
      },
      {
        question: "怎么判断风轮需要专业清洗？",
        answer:
          "开低档听：一阵阵的呼呼声，或随转速变大的异响，说明风轮积垢或不平衡。不拆外壳和接水盘，够不到该洗的地方。",
      },
    ],
  },
  };

export default post;
