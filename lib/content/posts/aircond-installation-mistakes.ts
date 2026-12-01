import type { BlogPost } from "@/lib/content/types";

/**
 * Installation faults that only show up 18 months later. Written from the
 * repair side: these are the things we are called back to fix.
 */
const post: BlogPost = {
  slug: "aircond-installation-mistakes",
  categoryKey: "guides",
  category: { en: "Installation", ms: "Pemasangan", zh: "安装" },
  title: {
    en: "Ten installation mistakes that shorten an air-cond's life",
    ms: "Sepuluh kesilapan pemasangan yang memendekkan usia aircond",
    zh: "十个缩短冷气寿命的安装错误",
  },
  excerpt: {
    en: "Most units that fail early were installed badly, not built badly. Here is what a bad install looks like before it turns into a repair bill.",
    ms: "Kebanyakan unit yang rosak awal dipasang dengan buruk, bukan dibina dengan buruk. Ini rupa pemasangan cacat sebelum ia menjadi bil pembaikan.",
    zh: "大多数提早报废的机器，是装坏的，不是造坏的。这是烂安装还没变成账单之前的模样。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-installation-mistakes.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Two installers mounting an indoor air-cond unit on a wall bracket, with copper piping and drain hose visible",
      ms: "Dua pemasang memasang unit aircond dalaman pada braket dinding, paip tembaga dan hos saliran kelihatan",
      zh: "两名安装工人正在把室内冷气机装上墙架，铜管与排水管清晰可见",
    },
  },
  body: {
    en: [
      {
        heading: "The failures that show up in year two, not year one",
        paragraphs: [
          "A badly installed unit still cools on the first day. That is the trap. The faults — a slow drip, a vibration, a coil that ices up every few months — take a year or two to develop, by which time the installer is long gone and the blame is hard to prove.",
          "These ten are the ones we end up repairing. None of them is exotic; all of them are avoidable in an afternoon.",
        ],
      },
      {
        heading: "1. Not vacuuming the line set",
        paragraphs: [
          "New pipes are full of air and moisture. A proper installation pulls a vacuum with a pump and holds it to confirm there is no leak before releasing the refrigerant. Skipping it, or \"flushing\" with refrigerant for thirty seconds, leaves moisture inside the circuit.",
          "Moisture plus refrigerant plus heat forms acid. The acid eats compressor windings from the inside, and the unit dies two years later with a fault nobody can trace back to the install day.",
        ],
      },
      {
        heading: "2. Too little, or too much, refrigerant for the pipe length",
        paragraphs: [
          "Every split unit has a standard pipe length — usually three to five metres — and a charge to match. A run of twelve metres needs additional refrigerant; a run of two metres needs some removed. Neither adjustment happens when the installer just \"connects and opens the valves\".",
          "The symptom is subtle: cooling that is adequate but never quite right, a compressor that runs hot, or a suction pipe that does not sweat the way it should.",
        ],
      },
      {
        heading: "3. A drain line with the wrong fall",
        paragraphs: [
          "Water has to leave the pan by gravity, on a continuous slope, with no section that rises. A drain that goes up over a beam and back down will hold water in the low point, grow slime, and start dripping in six months.",
          "Also check where it discharges. A drain that ends inside a wall, into a planter, or against a neighbour's wall is a problem waiting for a rainy week.",
        ],
      },
      {
        heading: "4. Indoor unit not level",
        paragraphs: [
          "The drain pan is shallow. A unit mounted two degrees off level collects water at one corner and drips from the casing instead of the pipe. On some models the float switch then cuts the compressor at random.",
          "A spirit level takes ten seconds. Ask the installer to show you the bubble.",
        ],
      },
      {
        heading: "5. Outdoor unit boxed into a hot corner",
        paragraphs: [
          "The outdoor unit dumps heat and needs airflow. Its manual specifies clearance — typically 30 cm at the back, more at the front, and open above. Installers under pressure from a JMB or a tight ledge often ignore it.",
          "A condenser that cannot breathe runs hot, draws more current, cools less and ages faster. In a high-rise, this is also the unit your neighbours complain about at midnight.",
        ],
      },
      {
        heading: "6. Bracket and wall fixings that are too light",
        paragraphs: [
          "An indoor unit full of water is heavier than the spec sheet, and it vibrates for eight hours a night for years. Wall plugs into hollow block, or brackets rated for half the load, work fine in year one.",
          "This one is a safety issue, not a comfort issue. If the bracket moves when you press it, it is wrong.",
        ],
      },
      {
        heading: "7. Electrical work that is not on its own circuit",
        paragraphs: [
          "An air-cond should have a dedicated circuit with its own breaker, sized for the starting current. Tapping into a shared lighting circuit is common in renovated houses and is the reason a unit trips the house when the fridge kicks in.",
          "Wire gauge matters as much as the breaker. A long run of undersized cable heats up and is a fire risk long before it trips anything.",
        ],
      },
      {
        heading: "8. Pipe runs that are too long or too high",
        paragraphs: [
          "Beyond the manufacturer's maximum equivalent length, the compressor loses capacity and oil return becomes unreliable — oil pools in the pipe instead of coming back to lubricate the compressor. Vertical rise has its own, stricter limit.",
          "If the only route from the indoor to the outdoor unit is fifteen metres, the honest answer may be a different outdoor position, or a different unit.",
        ],
      },
      {
        heading: "9. No nitrogen purge while brazing",
        paragraphs: [
          "When joints are brazed, the heat oxidises the inside of the copper and leaves black scale. Flowing nitrogen through the pipe during brazing prevents it. Without it, that scale travels to the expansion valve and the compressor.",
          "You cannot check this afterwards. You can ask before: \"do you braze with nitrogen?\" A crew that does will not hesitate.",
        ],
      },
      {
        heading: "10. No commissioning test, no handover",
        paragraphs: [
          "A proper install ends with measurements: suction and discharge pressure, superheat or subcooling, the temperature difference across the indoor coil, and a leak check on every joint. Then the installer shows you the drain running, the remote paired, and the warranty card.",
          "If the job ends with \"okay, done\" and a handshake, you have not seen the unit proven.",
        ],
      },
      {
        heading: "The five rules worth remembering",
        paragraphs: [
          "Vacuum, never flush. Charge for the actual pipe length. Drain by gravity, always down. Give the outdoor unit air. Test with instruments, not with a hand in front of the vent.",
          "None of these adds much to the price of a good installation. All of them add years to the machine — and the difference between a RM250 installation and a RM199 one is usually one of these five.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kerosakan yang muncul pada tahun kedua, bukan tahun pertama",
        paragraphs: [
          "Unit yang dipasang teruk tetap sejuk pada hari pertama. Itulah perangkapnya. Kerosakan — titisan perlahan, getaran, gegelung berais setiap beberapa bulan — mengambil masa setahun dua untuk timbul, dan ketika itu pemasang sudah lama pergi.",
          "Sepuluh perkara ini yang akhirnya kami baiki. Tiada satu pun yang pelik; semuanya boleh dielakkan dalam satu petang.",
        ],
      },
      {
        heading: "1. Tidak vakum sistem paip",
        paragraphs: [
          "Paip baharu penuh udara dan lembapan. Pemasangan betul menyedut vakum dengan pam dan menahannya untuk memastikan tiada kebocoran sebelum gas dilepaskan. Melangkaunya, atau \"membilas\" dengan gas selama tiga puluh saat, meninggalkan lembapan di dalam litar.",
          "Lembapan bersama refrigeran dan haba membentuk asid. Asid memakan belitan kompressor dari dalam, dan unit mati dua tahun kemudian tanpa sesiapa dapat mengesan puncanya.",
        ],
      },
      {
        heading: "2. Gas terlalu sedikit atau terlalu banyak untuk panjang paip",
        paragraphs: [
          "Setiap unit split mempunyai panjang paip standard — biasanya tiga hingga lima meter — dan cas yang sepadan. Larian dua belas meter perlu gas tambahan; larian dua meter perlu sedikit dikeluarkan. Tiada pelarasan berlaku apabila pemasang sekadar \"sambung dan buka injap\".",
          "Gejalanya halus: penyejukan yang cukup tetapi tidak pernah betul-betul kena, kompressor berjalan panas, atau paip sedutan tidak berpeluh seperti sepatutnya.",
        ],
      },
      {
        heading: "3. Saliran dengan kecerunan yang salah",
        paragraphs: [
          "Air mesti keluar dari dulang secara graviti, pada cerun berterusan, tanpa bahagian yang menaik. Saliran yang naik melepasi rasuk kemudian turun semula akan menyimpan air di titik rendah, menumbuhkan lendir, dan mula menitis dalam enam bulan.",
          "Periksa juga ke mana ia dilepaskan. Saliran yang berakhir di dalam dinding, ke dalam pasu, atau ke dinding jiran ialah masalah yang menunggu minggu hujan.",
        ],
      },
      {
        heading: "4. Unit dalaman tidak rata",
        paragraphs: [
          "Dulang takungan itu cetek. Unit yang dipasang dua darjah condong mengumpul air di satu sudut dan menitis dari selongsong, bukan dari paip. Pada sesetengah model, suis pelampung kemudian memutuskan kompressor secara rawak.",
          "Aras spirit mengambil masa sepuluh saat. Minta pemasang tunjukkan gelembungnya.",
        ],
      },
      {
        heading: "5. Unit luar terkurung di sudut panas",
        paragraphs: [
          "Unit luar membuang haba dan memerlukan aliran udara. Manualnya menyatakan ruang lapang — biasanya 30 sm di belakang, lebih di hadapan, dan terbuka di atas. Pemasang yang ditekan oleh JMB atau birai sempit sering mengabaikannya.",
          "Kondenser yang tidak boleh bernafas berjalan panas, menarik arus lebih, menyejukkan kurang dan menua lebih cepat. Di bangunan tinggi, ini juga unit yang jiran anda rungutkan pada tengah malam.",
        ],
      },
      {
        heading: "6. Braket dan pengikat dinding terlalu ringan",
        paragraphs: [
          "Unit dalaman yang penuh air lebih berat daripada helaian spesifikasi, dan ia bergetar lapan jam setiap malam bertahun-tahun. Plag dinding ke blok berongga, atau braket yang dinilai separuh beban, kelihatan baik pada tahun pertama.",
          "Ini isu keselamatan, bukan keselesaan. Jika braket bergerak apabila anda tekan, ia salah.",
        ],
      },
      {
        heading: "7. Kerja elektrik yang tidak pada litar sendiri",
        paragraphs: [
          "Aircond sepatutnya mempunyai litar khusus dengan pemutus sendiri, bersaiz untuk arus permulaan. Mengambil kuasa daripada litar lampu kongsi biasa berlaku di rumah yang diubah suai, dan itulah sebabnya unit terpelantik apabila peti sejuk dihidupkan.",
          "Saiz wayar sama pentingnya dengan pemutus. Larian panjang kabel yang terlalu kecil memanas dan menjadi risiko kebakaran jauh sebelum ia melantikkan apa-apa.",
        ],
      },
      {
        heading: "8. Larian paip terlalu panjang atau terlalu tinggi",
        paragraphs: [
          "Melebihi panjang setara maksimum pengeluar, kompressor kehilangan kapasiti dan pulangan minyak menjadi tidak boleh diharap — minyak terkumpul dalam paip dan tidak kembali melincirkan kompressor. Kenaikan menegak ada hadnya sendiri yang lebih ketat.",
          "Jika satu-satunya laluan dari unit dalaman ke unit luaran ialah lima belas meter, jawapan jujur mungkin kedudukan unit luar yang lain, atau unit yang lain.",
        ],
      },
      {
        heading: "9. Tiada nitrogen semasa menyambung paip",
        paragraphs: [
          "Apabila sambungan dipateri, haba mengoksidakan bahagian dalam tembaga dan meninggalkan kerak hitam. Mengalirkan nitrogen melalui paip semasa memateri menghalangnya. Tanpanya, kerak itu bergerak ke injap pengembangan dan kompressor.",
          "Anda tidak boleh menyemaknya kemudian. Anda boleh bertanya sebelum: \"pateri dengan nitrogen?\" Kru yang biasa tidak akan teragak-agak.",
        ],
      },
      {
        heading: "10. Tiada ujian pentauliahan, tiada penyerahan",
        paragraphs: [
          "Pemasangan betul berakhir dengan ukuran: tekanan sedutan dan luahan, superheat atau subcooling, perbezaan suhu merentasi gegelung dalaman, dan ujian kebocoran pada setiap sambungan. Kemudian pemasang menunjukkan saliran mengalir, remote dipasangkan, dan kad jaminan.",
          "Jika kerja berakhir dengan \"okay, siap\" dan jabat tangan, anda belum melihat unit itu dibuktikan.",
        ],
      },
      {
        heading: "Lima peraturan yang wajar diingat",
        paragraphs: [
          "Vakum, jangan bilas. Cas mengikut panjang paip sebenar. Salirkan secara graviti, sentiasa ke bawah. Beri unit luar udara. Uji dengan alat, bukan dengan tangan di depan lubang angin.",
          "Tiada satu pun daripada ini menambah banyak pada harga pemasangan yang baik. Semuanya menambah tahun pada mesin — dan perbezaan antara pemasangan RM250 dan RM199 biasanya salah satu daripada lima ini.",
        ],
      },
    ],
    zh: [
      {
        heading: "第二年才发作的病，不是第一年",
        paragraphs: [
          "装得很烂的机器，第一天照样会冷。这就是陷阱。慢漏、震动、每隔几个月结一次霜 —— 这些毛病要一两年才长出来，那时候安装的人早就不见了，责任也说不清。",
          "下面这十样，是我们最后要去修的。没有一样罕见，每一样都能在一个下午里避免。",
        ],
      },
      {
        heading: "一、铜管没抽真空",
        paragraphs: [
          "新管子里全是空气和水气。正规安装会用真空泵抽真空，并保持一段时间确认没漏，才放冷媒。省掉这步，或者只「用冷媒吹三十秒」，水气就留在回路里。",
          "水气加冷媒加热，会生成酸。酸从里面啃压缩机的线圈，两年后机器死了，没人查得回安装那天。",
        ],
      },
      {
        heading: "二、冷媒没按管长调整",
        paragraphs: [
          "每台分体机都有标准管长 —— 通常是三到五米 —— 以及对应的充填量。拉十二米要补冷媒，只拉两米要放掉一些。如果师傅只是「接上、开阀」，这两件事一件都不会发生。",
          "症状很轻：冷是冷，但总觉得差一点；压缩机偏热；细管结露不如应有的样子。",
        ],
      },
      {
        heading: "三、排水坡度错了",
        paragraphs: [
          "水要靠重力离开水盘，坡度必须一路向下，中间不能有任何一段往上。排水管翻过横梁再下来，低点就会积水、长黏液，半年后开始滴。",
          "还要看它排去哪里。排在墙里、排在花盆里、排到邻居的墙上 —— 都是在等一个下雨的星期。",
        ],
      },
      {
        heading: "四、室内机没装平",
        paragraphs: [
          "接水盘很浅。机子歪两度，水就往一个角聚，最后从机壳滴下来，而不是从管子走。有些机型还会让浮子开关时不时把压缩机切掉。",
          "一把水平尺十秒钟的事。请师傅把气泡给您看。",
        ],
      },
      {
        heading: "五、室外机被塞进热角落",
        paragraphs: [
          "室外机是排热的，需要风。说明书写明预留空间 —— 背后通常 30 公分、前面更多、上方要开。被管理层或窄檐逼着装的师傅，常常不管这一条。",
          "散热器喘不过气，就发烫、吃电更多、冷得更少、老得更快。在高层公寓，这也正是邻居半夜投诉的那台。",
        ],
      },
      {
        heading: "六、支架和墙塞太单薄",
        paragraphs: [
          "装满水的室内机比规格表上重，而且每晚震八小时、震好多年。打在空心砖上的膨胀塞，或者只标半载荷的支架，第一年看起来完全正常。",
          "这条是安全问题，不是舒适问题。手压一下支架会动，就是错的。",
        ],
      },
      {
        heading: "七、电没走独立回路",
        paragraphs: [
          "冷气应该有独立回路和独立断路器，按启动电流选型。在翻新过的房子里，从照明回路偷电很常见 —— 这就是冰箱一启动整屋跳闸的原因。",
          "线径和断路器一样重要。线太细、拉太长，会发热，在跳闸之前就先有火灾风险。",
        ],
      },
      {
        heading: "八、管路过长或落差过高",
        paragraphs: [
          "超过厂家的最大等效长度，压缩机就掉能力，回油也变不可靠 —— 油积在管里，回不到压缩机去润滑。垂直落差另有一套更严的限值。",
          "如果室内机到室外机只有十五米这一条路，诚实的答案可能是换室外机位置，或者换机型。",
        ],
      },
      {
        heading: "九、烧焊时没走氮气",
        paragraphs: [
          "接管烧焊时，高温会把铜管里面氧化，留下黑色氧化皮。焊的时候让氮气从管里流过，就不会有。没有氮气，这些皮屑会一路跑到膨胀阀和压缩机里。",
          "这事事后验不出来，但可以事前问：「烧焊走氮气吗？」会走的人，不会犹豫。",
        ],
      },
      {
        heading: "十、没有调试数据，没有交接",
        paragraphs: [
          "正规安装是拿数字收尾的：吸排气压力、过热度或过冷度、室内盘管前后温差、每个接头的检漏。然后师傅带您看排水在流、遥控已配对、保固卡交到手上。",
          "如果收尾只有一句「好了」和一个握手，那台机器还没被证明过。",
        ],
      },
      {
        heading: "值得记住的五条",
        paragraphs: [
          "抽真空，别吹管。按实际管长充填。排水靠重力，永远向下。给室外机留风。用仪表验收，不是用手放在出风口前面。",
          "这五条，好安装里一条也加不了多少钱。它们加的是机器的年份 —— 而 RM250 和 RM199 的差别，通常就是这五条里的某一条。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["waterLeaking", "notCooling"],
  },
};

export default post;
