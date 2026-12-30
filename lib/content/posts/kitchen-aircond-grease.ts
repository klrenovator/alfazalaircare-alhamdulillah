import type { BlogPost } from "@/lib/content/types";

/**
 * Maintenance guide — the kitchen unit.
 *
 * Grease is not dust with a different name: it polymerises on a hot coil, glues
 * dust to itself and turns the drain tray into sludge. The cadence follows the
 * cooking, not the calendar.
 */
const post: BlogPost = {
  slug: "kitchen-aircond-grease",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "The kitchen air-cond: why grease makes it a different machine",
    ms: "Aircond dapur: mengapa gris menjadikannya mesin yang berbeza",
    zh: "厨房空调：为什么油污让它变成另一种机器",
  },
  excerpt: {
    en: "Grease does not sit on a coil like dust. It polymerises on the warm fins, glues the next month's dust to itself and turns the drain tray into sludge — which is why a kitchen unit needs washing on a cooking schedule, not an annual one.",
    ms: "Gris tidak duduk pada gegelung seperti habuk. Ia berpolimer pada sirip panas, melekatkan habuk bulan berikutnya pada dirinya dan menukar dulang saliran menjadi lumpur — sebab itulah unit dapur perlu dicuci mengikut jadual memasak, bukan tahunan.",
    zh: "油污不是落在盘管上的灰。它在温热的翅片上聚合，把下一个月的灰粘在自己身上，再把水盘变成污泥 —— 所以厨房机是按「做饭的频率」洗，不是按年洗。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/kitchen-aircond-grease.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A wall-mounted air-conditioner above a kitchen counter and hob, its louvres and casing showing a faint film of cooking grease",
      ms: "Penghawa dingin dinding di atas kaunter dan dapur memasak, louvre dan selongsongnya menunjukkan filem nipis gris masakan",
      zh: "灶台与料理台上方的壁挂空调，出风口和外壳上有一层薄薄的油烟",
    },
  },
  body: {
    en: [
      {
        heading: "Grease is not dust with a different name",
        paragraphs: [
          "Dust on a coil is dry. It sits on the fins, it mats when condensation wets it, and a coil-safe cleaner lifts it. Grease arrives as a vapour, condenses on the warm surfaces it touches, and then does something dust never does: it cures.",
          "Cooking oil that has been heated and re-deposited polymerises into a sticky, varnish-like film. On the louvres it is visible. On the blower wheel it is invisible until the wheel is out of the casing. On the coil it traps every particle that passes afterwards, so the mat forms in a fraction of the time it takes in a bedroom.",
          "That is why the same 1.5 HP wall unit can be fine at twelve months in a bedroom and finished at nine in a kitchen. Nothing about the machine changed. The load did.",
        ],
      },
      {
        heading: "What it does to each part",
        paragraphs: [
          "The coil loses airflow first and surface second. A greasy coil wets unevenly, so condensation does not sheet off it; water sits, dust binds, and the mat that forms is water-resistant. A standard wash timed for a bedroom will not shift it — the coil needs a degreasing stage and often a second pass.",
          "The blower wheel is the part people hear before they see. Grease on the blades changes their balance, so the unit develops a low rumble at low fan speed — and because the wheel is inside the casing, no amount of filter rinsing reaches it.",
          "The drain tray becomes the worst of it. Grease plus condensate plus dust makes a sludge that does not flow, and the outlet narrows until the tray overflows. This is the most common reason a kitchen unit drips, and it is not a gas fault, whatever the neighbour says.",
          "The louvre motor and the swing flap suffer quietly: sticky grease on the flap linkage makes it stick halfway, which reads as a flap fault rather than a cleaning problem.",
        ],
        table: {
          head: ["What you cook", "What the unit sees", "Sensible wash interval"],
          rows: [
            ["Deep frying, wok cooking, regular frying", "Oil vapour every day; the coil cures within months", "Every 6 months, and degreasing each time"],
            ["Daily stir-fry, some frying", "Steady film, slower curing", "Every 6–9 months"],
            ["Boiling, steaming, reheating", "Mostly moisture and dust, little oil", "Annually, like a normal room"],
            ["Commercial kitchen or hawker prep", "Continuous vapour; the coil never fully dries", "3–4 months, or an overhaul when matted"],
            ["Open-plan kitchen and living room", "The living-room half sets the cadence", "Annually, with the kitchen side checked each time"],
          ],
        },
      },
      {
        heading: "Why the drain goes first",
        paragraphs: [
          "A blocked drain in a kitchen is a sludge problem, not a dust problem. Clearing it inside a normal service is RM 120–170 for a wall unit; a chemical wash at RM 160–250 includes the tray and drain flush, which is what a greasy unit actually needs.",
          "If the tray has been overflowing for a while, the pump on a cassette or the drain run itself may be the next cost: a drain pump is RM 350–550 fitted. And the water that has already gone somewhere — a cabinet top, a plasterboard ceiling — is not an air-cond row at all.",
          "The tell is simple: if the water that comes out of the drain when it is cleared is dark and greasy rather than clear, the cadence was wrong, not the machine.",
        ],
      },
      {
        heading: "The extraction hood is doing half the job, or none of it",
        paragraphs: [
          "A working hood over the hob captures a large share of the vapour before it reaches the ceiling, which is where the air-cond is. A hood that is never cleaned, or a recirculating hood with a saturated carbon filter, moves the problem rather than solving it.",
          "The hood is not our work — we do not install or service them — but the placement decision is worth knowing: a unit directly above or beside the hob takes far more grease than one across the room, blowing towards the kitchen and pulling air back out.",
          "Where a kitchen unit must sit close to the cooking, the honest arrangement is a wash cadence that matches the cooking plus a filter rinse monthly, which the occupant can do. The filter is the cheapest grease trap in the room.",
        ],
      },
      {
        heading: "What a kitchen wash includes that a bedroom wash does not",
        paragraphs: [
          "Degreasing before the coil cleaner, because a cleaner applied to cured grease just beads. The blower wheel taken out and cleaned separately, because it cannot be cleaned in place. The tray and drain flushed until the water runs clear. And a check of the louvre linkage, because a sticky flap is a cleaning symptom in this room.",
          "When the coil has already matted, the honest answer is the overhaul row — RM 640, RM 780 or RM 890 for a wall unit by capacity band — rather than a second wash that will not reach the layer under the surface.",
          "What we will not do is sell a kitchen owner an annual contract paced for a bedroom and call it maintenance. The interval in the table above is the interval; a contract that ignores it is selling visits, not cleanliness.",
        ],
      },
      {
        heading: "The monthly habit that changes the cadence",
        paragraphs: [
          "Rinse the filter every month, and wipe the louvres with a damp cloth while it is out. Two minutes, no tools. On a kitchen unit this is not cosmetic: the filter is where the grease lands first, and a saturated filter passes the rest straight to the coil.",
          "Wipe the casing downwards, not upwards, and do not spray cleaner into the louvres. Cleaner that runs into the casing carries grease with it and drips out weeks later, which is the smell people describe as \"the air-cond smells of last night's dinner\".",
          "Then look at the coil through the grille with a torch once a quarter. Silver fins are fine; a brown or grey sheen that does not rinse off is the signal to book the wash early rather than at the calendar date.",
        ],
      },
    ],
    ms: [
      {
        heading: "Gris bukan habuk dengan nama lain",
        paragraphs: [
          "Habuk pada gegelung kering. Ia duduk pada sirip, ia berlapis apabila kondensasi membasahinya, dan pencuci selamat gegelung mengangkatnya. Gris tiba sebagai wap, terkondensasi pada permukaan panas yang disentuhnya, dan kemudian melakukan sesuatu yang habuk tidak pernah lakukan: ia mengeras.",
          "Minyak masakan yang telah dipanaskan dan dimendap semula berpolimer menjadi filem melekit seperti varnis. Pada louvre ia kelihatan. Pada roda blower ia tidak kelihatan sehingga roda itu keluar dari selongsong. Pada gegelung ia memerangkap setiap zarah yang melalui selepasnya, jadi lapisan terbentuk dalam sebahagian kecil masa yang diambil di bilik tidur.",
          "Sebab itulah unit dinding 1.5 HP yang sama boleh baik pada dua belas bulan di bilik tidur dan tamat pada sembilan bulan di dapur. Tiada apa pada mesin berubah. Bebannya berubah.",
        ],
      },
      {
        heading: "Apa yang ia lakukan pada setiap bahagian",
        paragraphs: [
          "Gegelung kehilangan aliran udara dahulu dan permukaan kemudian. Gegelung bergris membasah tidak sekata, jadi kondensasi tidak mengalir daripadanya; air duduk, habuk mengikat, dan lapisan yang terbentuk tahan air. Cucian standard yang dimasa untuk bilik tidur tidak akan mengalihkannya — gegelung perlukan peringkat penyahgrisan dan selalunya pusingan kedua.",
          "Roda blower ialah bahagian yang orang dengar sebelum melihat. Gris pada bilah mengubah keseimbangannya, jadi unit membangunkan bunyi gemuruh rendah pada kelajuan kipas rendah — dan kerana roda itu di dalam selongsong, tiada berapa kali pun penapis dibilas dapat mencapainya.",
          "Dulang saliran menjadi yang paling teruk. Gris ditambah kondensat ditambah habuk menghasilkan lumpur yang tidak mengalir, dan alur keluarnya menyempit sehingga dulang melimpah. Inilah sebab paling biasa unit dapur menitis, dan ia bukan kerosakan gas, apa pun kata jiran.",
          "Motor louvre dan flap ayunan menderita secara senyap: gris melekit pada sambungan flap membuatkannya tersangkut separuh jalan, yang terbaca sebagai kerosakan flap dan bukan masalah pencucian.",
        ],
        table: {
          head: ["Apa yang anda masak", "Apa yang unit lihat", "Selang cucian yang wajar"],
          rows: [
            ["Goreng celup, masak wok, goreng selalu", "Wap minyak setiap hari; gegelung mengeras dalam beberapa bulan", "Setiap 6 bulan, dengan penyahgrisan setiap kali"],
            ["Tumis harian, sedikit gorengan", "Filem berterusan, mengeras lebih perlahan", "Setiap 6–9 bulan"],
            ["Merebus, mengukus, memanaskan semula", "Kebanyakannya kelembapan dan habuk, sedikit minyak", "Setahun sekali, seperti bilik biasa"],
            ["Dapur komersial atau penyediaan gerai", "Wap berterusan; gegelung tidak pernah kering sepenuhnya", "3–4 bulan, atau baik pulih apabila berlapis"],
            ["Dapur terbuka dengan ruang tamu", "Separuh ruang tamu menentukan iramanya", "Setahun sekali, dengan bahagian dapur diperiksa setiap kali"],
          ],
        },
      },
      {
        heading: "Mengapa saliran yang mula-mula gagal",
        paragraphs: [
          "Saliran tersumbat di dapur ialah masalah lumpur, bukan masalah habuk. Membersihkannya dalam servis biasa RM 120–170 untuk unit dinding; cucian kimia RM 160–250 termasuk bilasan dulang dan saliran, iaitu apa yang unit bergris sebenarnya perlukan.",
          "Jika dulang sudah lama melimpah, pam pada cassette atau laluan saliran itu sendiri mungkin kos seterusnya: pam saliran RM 350–550 dipasang. Dan air yang sudah pergi ke suatu tempat — atas kabinet, siling papan gypsum — langsung bukan baris aircond.",
          "Tandanya mudah: jika air yang keluar dari saliran apabila dibersihkan berwarna gelap dan bergris dan bukan jernih, iramanya yang salah, bukan mesinnya.",
        ],
      },
      {
        heading: "Hood penyedut melakukan separuh kerja, atau tiada",
        paragraphs: [
          "Hood yang berfungsi di atas dapur menangkap sebahagian besar wap sebelum ia sampai ke siling, iaitu tempat aircond berada. Hood yang tidak pernah dicuci, atau hood edaran semula dengan penapis karbon tepu, memindahkan masalah dan bukan menyelesaikannya.",
          "Hood bukan kerja kami — kami tidak memasang atau menservisnya — tetapi keputusan peletakan wajar diketahui: unit betul-betul di atas atau di sebelah dapur mengambil gris jauh lebih banyak daripada yang di seberang bilik, meniup ke arah dapur dan menarik udara keluar semula.",
          "Di tempat unit dapur mesti dekat dengan tempat memasak, susunan jujurnya ialah irama cucian yang sepadan dengan masakan ditambah bilasan penapis bulanan, yang boleh dibuat penghuni. Penapis ialah perangkap gris termurah di bilik itu.",
        ],
      },
      {
        heading: "Apa yang cucian dapur lakukan yang cucian bilik tidur tidak",
        paragraphs: [
          "Penyahgrisan sebelum pencuci gegelung, kerana pencuci yang disapu pada gris yang sudah mengeras hanya bergentel. Roda blower dikeluarkan dan dicuci berasingan, kerana ia tidak boleh dicuci di tempat. Dulang dan saliran dibilas sehingga air jernih. Dan pemeriksaan sambungan louvre, kerana flap melekit ialah gejala pencucian di bilik ini.",
          "Apabila gegelung sudah berlapis, jawapan jujurnya ialah baris baik pulih — RM 640, RM 780 atau RM 890 untuk unit dinding mengikut jalur kapasiti — dan bukan cucian kedua yang tidak akan sampai ke lapisan di bawah permukaan.",
          "Apa yang kami tidak akan lakukan ialah menjual kontrak tahunan berirama bilik tidur kepada pemilik dapur dan memanggilnya penyelenggaraan. Selang dalam jadual di atas ialah selangnya; kontrak yang mengabaikannya menjual lawatan, bukan kebersihan.",
        ],
      },
      {
        heading: "Tabiat bulanan yang mengubah irama",
        paragraphs: [
          "Bilas penapis setiap bulan, dan lap louvre dengan kain lembap semasa ia dikeluarkan. Dua minit, tanpa alat. Pada unit dapur ini bukan kosmetik: penapis ialah tempat gris mendarat dahulu, dan penapis tepu menghantar selebihnya terus ke gegelung.",
          "Lap selongsong ke bawah, bukan ke atas, dan jangan sembur pencuci ke dalam louvre. Pencuci yang mengalir ke dalam selongsong membawa gris bersamanya dan menitis keluar berminggu kemudian, iaitu bau yang orang gambarkan sebagai \"aircond berbau makan malam semalam\".",
          "Kemudian lihat gegelung melalui jeriji dengan lampu suluh sekali setiap suku tahun. Sirip perak baik; kilauan coklat atau kelabu yang tidak hilang apabila dibilas ialah isyarat untuk menempah cucian lebih awal daripada tarikh kalendar.",
        ],
      },
    ],
    zh: [
      {
        heading: "油污不是换了个名字的灰",
        paragraphs: [
          "盘管上的灰是干的。它落在翅片上，遇冷凝水才结毡，用盘管清洗剂就能洗掉。油污是以蒸汽来的，凝在它碰到的温热表面上，然后做一件灰永远不会做的事：固化。",
          "加热过又重新沉积的食用油，会聚合成一层像清漆一样的黏膜。在出风口上看得见；在风轮上，不把风轮拆出来就看不见；在盘管上，它把之后经过的每一粒尘都粘住，于是结毡的速度只有卧室的几分之一。",
          "所以同一台 1.5 匹壁挂机，在卧室十二个月还好好的，在厨房九个月就完了。机器没变，负荷变了。",
        ],
      },
      {
        heading: "它对每个部件做了什么",
        paragraphs: [
          "盘管先丢风量，再丢表面积。带油的盘管沾水不匀，凝水挂不住、流不走；水积着，灰粘上来，结成的那层是防水的。按卧室时长安排的普通清洗搬不动它 —— 盘管需要先脱脂，而且常常要洗第二遍。",
          "风轮是「先听到、后看到」的那个部件。叶片上的油改变了动平衡，低速档就有一阵低沉的嗡嗡声；而风轮在机壳里面，冲多少次滤网都够不到它。",
          "水盘是最糟的。油 + 冷凝水 + 灰 = 不流动的污泥，排水口一点点变窄，直到溢水。厨房机漏水最常见的原因就是这个，不管邻居怎么说，它都不是冷媒问题。",
          "导风板电机和摆风机构是安静受害的：摆风连杆上黏住的油让它在半路卡住，看起来像摆风故障，其实是清洗问题。",
        ],
        table: {
          head: ["您怎么做饭", "机器看到什么", "合理的清洗间隔"],
          rows: [
            ["油炸、爆炒、经常煎", "每天都有油蒸汽，盘管几个月内就固化", "每 6 个月，每次都脱脂"],
            ["每天炒菜、偶尔煎炸", "持续成膜，固化较慢", "每 6–9 个月"],
            ["煮、蒸、加热", "主要是水汽和灰，油很少", "一年一次，跟普通房间一样"],
            ["商用厨房或熟食档准备", "蒸汽不断，盘管从来没全干过", "3–4 个月，结毡就做大修"],
            ["开放式厨房连客厅", "客厅那一半决定节奏", "一年一次，每次顺带看厨房那一侧"],
          ],
        },
      },
      {
        heading: "为什么先坏的是排水",
        paragraphs: [
          "厨房的排水堵塞是污泥问题，不是灰尘问题。在普通保养里通开，壁挂机 RM 120–170；化学清洗 RM 160–250 包含水盘与排水冲洗，那才是带油机器真正需要的。",
          "如果水盘已经溢了一段时间，下一个花费可能是天花机的泵或整段排水：装一个排水泵 RM 350–550。而水已经流去的地方 —— 柜顶、石膏天花板 —— 根本不是空调的账。",
          "判断很简单：通开时流出来的水是深色带油的，不是清的，那就是节奏错了，不是机器错了。",
        ],
      },
      {
        heading: "抽油烟机做了一半的活，或者一点没做",
        paragraphs: [
          "灶上方的抽油烟机如果正常，能在油蒸汽到达天花板（空调所在处）之前抓走很大一部分。从来没洗过的油烟机，或者碳滤网饱和的内循环机，只是把问题挪了个位置。",
          "油烟机不是我们的活 —— 我们不装也不修 —— 但落位这件事值得知道：正对或紧贴灶台的机器，吃的油比房间另一侧、朝厨房吹风又把空气抽走的机器多得多。",
          "厨房机非靠近灶台不可的话，诚实的安排是「按做饭频率定清洗周期」加「每月冲滤网」，后者住户自己做。滤网是房间里最便宜的油污捕集器。",
        ],
      },
      {
        heading: "厨房清洗比卧室清洗多做什么",
        paragraphs: [
          "先脱脂再用盘管清洗剂，因为清洗剂抹在已固化的油上只会打滑成珠。风轮拆出来单独洗，因为它没法在原地洗净。水盘和排水冲到水清为止。再查一遍导风连杆，因为这个房间里卡顿的摆风就是清洗的信号。",
          "盘管已经结毡的，诚实的答案是大修那一行 —— 壁挂机按档位 RM 640 / 780 / 890 —— 而不是再洗一次，因为第二次到不了表层下面那一层。",
          "我们不会做的，是把按卧室节奏排的年度合同卖给厨房业主，然后管它叫保养。上面表里的间隔才是间隔；无视它的合同卖的是上门次数，不是干净。",
        ],
      },
      {
        heading: "改变节奏的那个每月习惯",
        paragraphs: [
          "每月冲一次滤网，取下来的时候顺手用湿布擦一遍出风口。两分钟，不用工具。在厨房机上这不是做样子：油最先落在滤网上，滤网饱和了，其余的油就直接去盘管。",
          "外壳往下擦，不要往上；不要往出风口里喷清洁剂。流进机壳的清洁剂带着油一起走，几周后从缝里滴出来 —— 那就是人们说的「空调有昨晚那顿饭的味道」。",
          "然后每季度用灯照一次盘管。翅片银亮没事；有一层冲不掉的褐或灰色，就是该比日历日期更早约洗的信号。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How often should a kitchen air-cond be washed?",
        answer:
          "Every six months if you fry or wok-cook often, six to nine months for daily stir-frying, and annually if the kitchen mostly boils and steams. A commercial or hawker kitchen is three to four months, or an overhaul once the coil has matted.",
      },
      {
        question: "Can I just rinse the filter more often instead?",
        answer:
          "It helps and it is free, but it does not replace the wash. The filter catches what is airborne; the grease that has already cured on the coil and blower wheel needs a degreasing wash, and the blower cannot be cleaned in place.",
      },
      {
        question: "Why does the kitchen unit drip more than the bedroom one?",
        answer:
          "Because the drain tray fills with grease sludge rather than dust, and sludge does not flow. Clearing it inside a service is RM 120–170; a chemical wash at RM 160–250 flushes the tray and drain properly, which is the real fix.",
      },
      {
        question: "Does an extractor hood make a difference to the air-cond?",
        answer:
          "Yes — it removes much of the vapour before it reaches the ceiling unit. We do not install or service hoods, but a working hood plus a monthly filter rinse can move a kitchen unit from six-monthly to annual washing.",
      },
      {
        question: "The unit smells of cooking even when it is off. What is that?",
        answer:
          "Grease film on the coil, blower and casing holding old cooking smells, usually with mould in the same layer. A chemical wash at RM 160–250 removes it; wiping the casing upwards with cleaner makes it worse by pushing grease into the casing.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap aircond dapur patut dicuci?",
        answer:
          "Setiap enam bulan jika anda sering menggoreng atau memasak wok, enam hingga sembilan bulan untuk tumis harian, dan setahun sekali jika dapur kebanyakannya merebus dan mengukus. Dapur komersial atau gerai ialah tiga hingga empat bulan, atau baik pulih apabila gegelung sudah berlapis.",
      },
      {
        question: "Bolehkah saya hanya bilas penapis lebih kerap?",
        answer:
          "Ia membantu dan ia percuma, tetapi ia tidak menggantikan cucian. Penapis menangkap apa yang di udara; gris yang sudah mengeras pada gegelung dan roda blower perlukan cucian penyahgrisan, dan blower tidak boleh dicuci di tempat.",
      },
      {
        question: "Mengapa unit dapur menitis lebih daripada unit bilik tidur?",
        answer:
          "Kerana dulang saliran dipenuhi lumpur gris dan bukan habuk, dan lumpur tidak mengalir. Membersihkannya dalam servis RM 120–170; cucian kimia RM 160–250 membilas dulang dan saliran dengan betul, dan itulah pembaikan sebenarnya.",
      },
      {
        question: "Adakah hood penyedut memberi perbezaan kepada aircond?",
        answer:
          "Ya — ia membuang banyak wap sebelum sampai ke unit siling. Kami tidak memasang atau menservis hood, tetapi hood yang berfungsi ditambah bilasan penapis bulanan boleh mengubah unit dapur daripada cucian enam bulan kepada tahunan.",
      },
      {
        question: "Unit berbau masakan walaupun dimatikan. Apa itu?",
        answer:
          "Filem gris pada gegelung, blower dan selongsong yang menyimpan bau masakan lama, biasanya bersama kulat dalam lapisan yang sama. Cucian kimia RM 160–250 membuangnya; mengelap selongsong ke atas dengan pencuci menjadikannya lebih teruk dengan menolak gris ke dalam selongsong.",
      },
    ],
    zh: [
      {
        question: "厨房空调多久洗一次？",
        answer:
          "常油炸、常爆炒的六个月一次；天天炒菜的六到九个月；主要煮和蒸的一年一次。商用厨房或熟食档三到四个月，盘管一旦结毡就做大修。",
      },
      {
        question: "只多冲几次滤网行不行？",
        answer:
          "有用，而且免费，但替代不了清洗。滤网拦住的是空气里的东西；已经固化在盘管和风轮上的油要脱脂清洗，而风轮没法在原地洗干净。",
      },
      {
        question: "为什么厨房机比卧室机更容易滴水？",
        answer:
          "因为水盘里积的是油泥不是灰，而油泥不会流。在保养里通开是 RM 120–170；化学清洗 RM 160–250 会把水盘和排水一起冲干净，那才是真正的解决。",
      },
      {
        question: "抽油烟机对空调有影响吗？",
        answer:
          "有 —— 它在油蒸汽到达天花板那台机器之前就排掉很大一部分。我们不装也不修油烟机，但一台正常工作的油烟机加每月冲滤网，能把厨房机从半年一洗拉长到一年一洗。",
      },
      {
        question: "关着机也有做饭的味道，那是什么？",
        answer:
          "盘管、风轮和外壳上的油膜存住了旧的油烟味，通常同一层里还有霉。化学清洗 RM 160–250 能去掉；用清洁剂往上擦外壳反而更糟，等于把油推进机壳里。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["badSmell", "weakAirflow", "waterLeaking"],
    posts: ["how-often-to-service-aircond", "chemical-wash-vs-overhaul", "aircond-smelly-causes"],
  },
};

export default post;
