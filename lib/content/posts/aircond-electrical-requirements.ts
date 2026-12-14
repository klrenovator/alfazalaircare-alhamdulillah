import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-electrical-requirements",
  categoryKey: "guides",
  category: { en: "Installation", ms: "Pemasangan", zh: "安装" },
  title: {
    en: "What an air-cond needs from your wiring — breaker, cable, earth",
    ms: "Apa yang aircond perlukan daripada pendawaian anda — pemutus, kabel, bumi",
    zh: "冷气对电线的要求 —— 断路器、线径、接地",
  },
  excerpt: {
    en: "A dedicated circuit, a correctly sized breaker, a cable that can carry the current to the end of the run, and an earth. Old houses often have none of the four.",
    ms: "Litar khusus, pemutus bersaiz betul, kabel yang mampu membawa arus hingga hujung larian, dan bumi. Rumah lama selalunya tiada keempat-empatnya.",
    zh: "独立回路、选型正确的断路器、能撑到线路末端的线径，以及接地。老房子常常四样都没有。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-electrical-requirements.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An electrician testing a consumer unit with a multimeter while air-cond cables run to a new breaker",
      ms: "Juruteknik elektrik menguji papan agihan dengan multimeter sementara kabel aircond menuju ke pemutus baharu",
      zh: "电工用万用表测试配电箱，冷气电缆接到新的断路器上",
    },
  },
  body: {
    en: [
      {
        heading: "Why the air-cond gets its own circuit",
        paragraphs: [
          "An air-cond is a motor load with a high starting current. On its own circuit with its own breaker, a fault trips one breaker and the rest of the house stays on — and the cable is sized for that one load instead of sharing.",
          "In older Malaysian houses it is very common to find the air-cond tapped into the lighting or the general power circuit. That works until something else on the same circuit starts at the same moment, and then the whole house goes dark.",
        ],
      },
      {
        heading: "The breaker is not the only number that matters",
        paragraphs: [
          "A 1.0–1.5 HP wall unit is typically installed on a 16 A circuit with 2.5 mm² copper cable, but the figure to follow is the one on the unit's nameplate and in its manual — models differ, and an inverter's starting current is not the same as a fixed-speed unit's.",
          "Cable size and length go together. A long run of thin cable drops voltage at the far end, the compressor draws more current to compensate, and the cable gets warm. That is why a socket at the end of a twenty-metre extension-style run is a bad idea for an air-cond, even if the breaker is correct.",
        ],
      },
      {
        heading: "The earth, and the device that saves you",
        paragraphs: [
          "The unit's casing must be earthed. On a metal-cased appliance in a humid country, an earth fault without earthing means the casing can become live, and the person who touches it completes the circuit.",
          "An RCD (residual current device) on the circuit is what turns that from a shock into a trip. If your board has none, that is a conversation with an electrician, not with an air-cond technician.",
        ],
      },
      {
        heading: "Old houses: four things worth checking before you buy the unit",
        paragraphs: [
          "Whether there is a spare way in the board for a new breaker. Whether the existing wiring is copper or the older aluminium, which behaves differently at terminals and loosens over time. Whether there is an earth at all — many pre-1980s houses were wired without one. And whether the incoming supply can carry another load on top of what is already there.",
          "None of these is an air-cond problem, and all of them decide whether the installation is a two-hour job or a two-trade job.",
        ],
      },
      {
        heading: "Surges: the Malaysian version",
        paragraphs: [
          "Lightning is common here, and the electronics in an inverter — the control board, the sensors, the communication between indoor and outdoor units — are the parts that fail first after a surge. A board is one of the most expensive repairs on an inverter.",
          "A surge protector at the board, and a proper earth, is cheaper than one board replacement. It will not stop a direct strike, but most damage comes from induced surges on the supply, not from a direct hit.",
        ],
      },
      {
        heading: "Warning signs in the existing wiring",
        paragraphs: [
          "A plug or socket that is warm to the touch, a scorch mark, a burning smell near an outlet, lights that dim when the compressor starts, or a breaker that trips at the same time every evening. Each of those is a connection that is carrying more than it should.",
          "Stop using the unit and get an electrician. A loose terminal is a fire that starts inside a wall, and it does not announce itself twice.",
        ],
      },
      {
        heading: "Who does what, and what to ask",
        paragraphs: [
          "The air-cond installer connects the unit to the point; the electrician provides the circuit, the breaker and the earth. Ask, before booking: is there a dedicated circuit, what size is the breaker, is the cable copper, and is there an earth.",
          "Ours includes the interconnection wiring between the indoor and outdoor unit within the standard seven-foot run. A new circuit from the board is electrical work and is quoted separately — which is honest, and much better than discovering it at 5 pm.",
        ],
      },
      {
        heading: "What the installer must confirm, and what he must not guess",
        paragraphs: [
          "The manual for your model states the cable size, the breaker rating and the earth requirement. Every item below is a check, not an opinion, and each one has a way of being verified before the unit is switched on.",
        ],
        table: {
          head: ["Item", "What confirming it looks like", "What guessing looks like"],
          rows: [
            ["Dedicated circuit", "A breaker that serves the air-cond and nothing else", "Tapping into the socket ring"],
            ["Breaker rating", "Matches the manual, not the old unit", "Whatever was in the box already"],
            ["Cable size", "Sized to the run length and the current", "Reusing whatever cable is in the wall"],
            ["Isolator", "Within reach of the outdoor unit", "Only a breaker in another room"],
            ["Earth continuity", "Tested with a meter, and recorded", "It is earthed because the plug has three pins"],
            ["RCD protection", "Present on the circuit where the house has one", "Assumed, never tested"],
          ],
        },
      },
      {
        heading: "Photograph these for the electrician",
        paragraphs: [
          "If the wiring needs work before installation — and in older terrace houses it often does — a set of photographs saves a site visit and prevents a surprise on the day.",
        ],
        bullets: [
          "The consumer unit with the cover open, showing the breaker labels.",
          "The existing air-cond point, including the cable entry and any trunking.",
          "The route from the board to the outdoor unit position.",
          "Any extension lead, multi-plug or adaptor currently feeding an air-cond.",
          "The unit nameplate once it is delivered, so the figures can be checked against the circuit.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kenapa aircond mendapat litar sendiri",
        paragraphs: [
          "Aircond ialah beban motor dengan arus permulaan tinggi. Pada litar sendiri dengan pemutus sendiri, satu kerosakan melantikkan satu pemutus dan seluruh rumah kekal menyala — dan kabel disaizkan untuk satu beban itu, bukan dikongsi.",
          "Di rumah lama Malaysia, sangat biasa menemui aircond diambil daripada litar lampu atau litar kuasa am. Ia berfungsi sehingga sesuatu yang lain pada litar sama bermula pada saat yang sama, dan seluruh rumah menjadi gelap.",
        ],
      },
      {
        heading: "Pemutus bukan satu-satunya angka yang penting",
        paragraphs: [
          "Unit dinding 1.0–1.5 HP biasanya dipasang pada litar 16 A dengan kabel tembaga 2.5 mm², tetapi angka yang perlu diikuti ialah yang tercetak pada plat nama dan manual unit — model berbeza, dan arus permulaan inverter tidak sama dengan unit kelajuan tetap.",
          "Saiz kabel dan panjangnya bergandingan. Larian panjang kabel nipis menjatuhkan voltan di hujung, kompressor menarik arus lebih untuk mengimbangi, dan kabel menjadi panas. Sebab itulah soket di hujung larian dua puluh meter bukan idea baik untuk aircond, walaupun pemutusnya betul.",
        ],
      },
      {
        heading: "Bumi, dan peranti yang menyelamatkan anda",
        paragraphs: [
          "Selongsong unit mesti dibumikan. Pada perkakas berselongsong logam di negara lembap, kerosakan tanpa pembumian bermakna selongsong boleh menjadi hidup, dan orang yang menyentuhnya melengkapkan litar.",
          "RCD (peranti arus baki) pada litar itulah yang mengubahnya daripada renjatan kepada pelantikan. Jika papan anda tiada, itu perbualan dengan juruelektrik, bukan dengan juruteknik aircond.",
        ],
      },
      {
        heading: "Rumah lama: empat perkara wajar disemak sebelum membeli unit",
        paragraphs: [
          "Sama ada ada ruang kosong pada papan agihan untuk pemutus baharu. Sama ada pendawaian sedia ada tembaga atau aluminium lama, yang berkelakuan berbeza pada terminal dan longgar dengan usia. Sama ada pembumian wujud langsung — banyak rumah pra-1980-an didawaikan tanpanya. Dan sama ada bekalan masuk mampu menanggung beban tambahan di atas apa yang sudah ada.",
          "Tiada satu pun daripada ini masalah aircond, dan semuanya menentukan sama ada pemasangan itu kerja dua jam atau kerja dua bidang.",
        ],
      },
      {
        heading: "Lonjakan: versi Malaysia",
        paragraphs: [
          "Kilat biasa di sini, dan elektronik dalam inverter — papan kawalan, sensor, komunikasi antara unit dalaman dan luaran — ialah bahagian yang gagal dahulu selepas lonjakan. Papan ialah antara pembaikan termahal pada inverter.",
          "Pelindung lonjakan pada papan agihan, dan pembumian yang betul, lebih murah daripada satu penggantian papan. Ia tidak akan menghalang sambaran terus, tetapi kebanyakan kerosakan datang daripada lonjakan teraruh pada bekalan, bukan sambaran terus.",
        ],
      },
      {
        heading: "Tanda amaran pada pendawaian sedia ada",
        paragraphs: [
          "Plag atau soket yang hangat disentuh, kesan terbakar, bau terbakar berhampiran alur keluar, lampu yang malap apabila kompressor bermula, atau pemutus yang melantik pada waktu yang sama setiap petang. Setiap satu ialah sambungan yang membawa lebih daripada sepatutnya.",
          "Hentikan penggunaan unit dan panggil juruelektrik. Terminal longgar ialah kebakaran yang bermula di dalam dinding, dan ia tidak memberi amaran dua kali.",
        ],
      },
      {
        heading: "Siapa buat apa, dan apa yang perlu ditanya",
        paragraphs: [
          "Pemasang aircond menyambung unit ke titik; juruelektrik menyediakan litar, pemutus dan bumi. Tanya sebelum menempah: ada litar khusus ke tidak, berapa saiz pemutus, kabel tembaga ke tidak, dan ada bumi ke tidak.",
          "Kerja kami termasuk pendawaian penyambung antara unit dalaman dan luaran dalam larian tujuh kaki standard. Litar baharu dari papan agihan ialah kerja elektrik dan disebut harga berasingan — itu jujur, dan jauh lebih baik daripada menemuinya pada pukul 5 petang.",
        ],
      },
      {
        heading: "Apa yang pemasang mesti sahkan, dan apa yang tidak boleh diteka",
        paragraphs: [
          "Manual model anda menyatakan saiz kabel, kadaran pemutus dan keperluan pembumian. Setiap item di bawah ialah semakan, bukan pendapat, dan setiap satu ada cara disahkan sebelum unit dihidupkan.",
        ],
        table: {
          head: ["Item", "Mengesahkannya kelihatan seperti", "Meneka kelihatan seperti"],
          rows: [
            ["Litar berasingan", "Pemutus yang menyajikan aircond dan tiada yang lain", "Menyambung ke litar soket sedia ada"],
            ["Kadaran pemutus", "Sepadan dengan manual, bukan unit lama", "Apa sahaja yang sudah ada dalam kotak"],
            ["Saiz kabel", "Mengikut panjang laluan dan arus", "Menggunakan semula kabel yang ada dalam dinding"],
            ["Pengasing", "Dalam jangkauan unit luaran", "Hanya pemutus di bilik lain"],
            ["Kesinambungan bumi", "Diuji dengan meter, dan direkodkan", "Ia dibumikan kerana plag ada tiga pin"],
            ["Perlindungan RCD", "Ada pada litar jika rumah memilikinya", "Diandaikan, tidak pernah diuji"],
          ],
        },
      },
      {
        heading: "Gambar ini untuk juruelektrik",
        paragraphs: [
          "Jika pendawaian perlu kerja sebelum pemasangan — dan di rumah teres lama ia selalu begitu — satu set gambar menjimatkan lawatan tapak dan mengelakkan kejutan pada hari itu.",
        ],
        bullets: [
          "Unit pengguna dengan penutup terbuka, menunjukkan label pemutus.",
          "Titik aircond sedia ada, termasuk kemasukan kabel dan mana-mana trunking.",
          "Laluan dari papan ke kedudukan unit luaran.",
          "Mana-mana sambungan, multi-plug atau penyesuai yang sedang memberi kuasa kepada aircond.",
          "Pelekat unit setelah ia dihantar, supaya angkanya boleh disemak terhadap litar.",
        ],
      },
    ],
    zh: [
      {
        heading: "为什么冷气要有自己的回路",
        paragraphs: [
          "冷气是电机负载，启动电流大。走独立回路、独立断路器，出了故障只跳一个开关，其余照常 —— 而且线径是照这一个负载选的，不用跟别人分。",
          "在马来西亚的老房子里，很常见冷气是从照明或普通插座回路里接出来的。平常没事，直到同一回路上另一样东西同时启动，全屋就黑了。",
        ],
      },
      {
        heading: "断路器不是唯一重要的数字",
        paragraphs: [
          "1.0–1.5 匹壁挂机通常用 16 A 回路、2.5 mm² 铜线，但真正要跟的是机身铭牌和说明书上的数字 —— 机型不同，变频机的启动电流也和定频不一样。",
          "线径和长度是一对。细线拉长，末端电压就掉，压缩机为了补回来会多抽电流，线就发热。所以哪怕断路器选对了，二十米长的插座线也不适合接冷气。",
        ],
      },
      {
        heading: "接地，和那个救命的装置",
        paragraphs: [
          "机壳必须接地。在潮湿国家、金属外壳的电器上，没有接地时一出漏电，外壳就带电压，碰到的人就成了回路。",
          "回路上的 RCD（漏电断路器）就是把「触电」变成「跳闸」的那个东西。如果您的配电箱没有，该找电工谈，不是找冷气师傅。",
        ],
      },
      {
        heading: "老房子：买机器前值得查的四件事",
        paragraphs: [
          "配电箱里还有没有一个空位装新断路器。现有线是铜的、还是更老的铝线（铝在端子上的表现不同，久了会松）。到底有没有接地 —— 很多 1980 年前盖的房子根本没做。以及进线容量还能不能再扛一台。",
          "这些都不是冷气的问题，但它们决定了安装是「两小时的活」，还是「两个工种的活」。",
        ],
      },
      {
        heading: "电涌：马来西亚的版本",
        paragraphs: [
          "这里雷电多，而变频机里的电子件 —— 控制板、传感器、室内外机之间的通讯 —— 是电涌之后最先坏的。换一块板，是变频机最贵的修理之一。",
          "配电箱加一个电涌保护器、接地做对，比换一块板便宜。它挡不住直接雷击，但多数损坏来自供电线上的感应电涌，不是直接命中。",
        ],
      },
      {
        heading: "现有线路上的警号",
        paragraphs: [
          "插头或插座摸起来温温的、有焦痕、插座附近有烧焦味、压缩机启动时灯会暗一下、或者断路器每天傍晚同一时间跳。每一个都代表一个接头在扛超出它该扛的电流。",
          "停用，找电工。松掉的端子是「在墙里开始的火」，它不会警告第二次。",
        ],
      },
      {
        heading: "谁做什么，该问什么",
        paragraphs: [
          "冷气师傅把机器接到点位；电工提供回路、断路器和接地。预约前就问：有没有独立回路、断路器多大、线是铜的吗、有没有接地。",
          "我们的安装包含标准七英尺范围内室内外机的连接线。从配电箱拉的新回路属于电气工程，另行报价 —— 这才是诚实的做法，比下午五点才发现好得多。",
        ],
      },
      {
        heading: "安装方必须核实什么，什么不许猜",
        paragraphs: [
          "您机型的说明书写着线径、断路器规格和接地要求。下面每一项都是「核实」，不是「意见」，而且每一件在通电之前都有办法验。",
        ],
        table: {
          head: ["项目", "核实的样子", "靠猜的样子"],
          rows: [
            ["独立回路", "那个断路器只供冷气，不供别的", "从插座回路上接一条过来"],
            ["断路器规格", "照说明书，不是照旧机", "盒子里原来是什么就用什么"],
            ["线径", "按线路长度和电流选", "把墙里原有的线拿来用"],
            ["隔离开关", "在室外机够得到的地方", "只有另一个房间里的电闸"],
            ["接地连续性", "用表测过，并且记录", "插头有三个脚，所以肯定接地"],
            ["漏电保护", "家里有的话，该回路要有", "假设有，从没测过"],
          ],
        },
      },
      {
        heading: "这几张照片给电工看",
        paragraphs: [
          "如果装之前线路要先做 —— 老排屋里经常如此 —— 一组照片能省掉一次上门看场地，也能避免当天出意外。",
        ],
        bullets: [
          "打开盖的配电箱，拍清断路器的标签。",
          "现有的冷气点位，包括进线口和明管。",
          "从配电箱到室外机位置的路线。",
          "目前正在喂冷气的任何延长线、排插或转换头。",
          "机器到了之后拍铭牌，好把数字对着回路核一遍。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["tripping", "notTurningOn"],
  },
  faqs: {
    en: [
      {
        question: "Can a 1.0HP unit run on a normal 13A socket?",
        answer: "On paper some small units can, and in practice a socket circuit shared with a kettle is how breakers start tripping. The manual states the requirement for your model; a dedicated circuit with an isolator is the arrangement that does not depend on what else is switched on in the house.",
      },
      {
        question: "Do I need an electrician as well as an installer?",
        answer: "If the point already exists and the breaker matches, no. If cable has to be run, a new breaker fitted or the earth checked, yes — and it is cheaper to have that done deliberately than to have an installer improvise it.",
      },
      {
        question: "The old unit worked on this wiring for years. Why is it a problem now?",
        answer: "Because a new unit may draw more, and because wiring ages: insulation hardens, terminals loosen and heat. A circuit that carried a smaller load for a decade can still fail its first month with a larger one, which is why the check happens before, not after.",
      },
      {
        question: "My unit is only 1.0 HP, does it still need its own circuit?",
        answer:
          "Yes. A dedicated circuit is about the fault path, not the load: on a shared circuit the air-cond's start-up surge trips everything else and the wiring heats with whatever else is running. Capacity sizes the cable, not whether the circuit exists.",
      },
      {
        question: "What does the earth wire actually do?",
        answer:
          "It gives fault current a low-resistance path back to the board so the breaker trips instead of the casing going live. Without it an RCD cannot protect you, and on a metal-cased outdoor unit that is the difference between a trip and a shock.",
      },
    ],
    ms: [
      {
        question: "Bolehkah unit 1.0HP berjalan pada soket 13A biasa?",
        answer: "Di atas kertas sesetengah unit kecil boleh, dan dalam praktiknya litar soket yang dikongsi dengan cerek ialah cara pemutus mula melantik. Manual menyatakan keperluan untuk model anda; litar berasingan dengan pengasing ialah susunan yang tidak bergantung pada apa lagi yang dihidupkan di rumah.",
      },
      {
        question: "Perlukah saya juruelektrik selain pemasang?",
        answer: "Jika titik sudah ada dan pemutus sepadan, tidak. Jika kabel perlu ditarik, pemutus baharu dipasang atau bumi diperiksa, ya — dan lebih murah dibuat dengan sengaja daripada dibiarkan pemasang mereka-reka.",
      },
      {
        question: "Unit lama berfungsi pada pendawaian ini bertahun-tahun. Kenapa ia masalah sekarang?",
        answer: "Kerana unit baharu mungkin menarik lebih banyak arus, dan kerana pendawaian menua: penebat mengeras, terminal longgar dan panas. Litar yang membawa beban lebih kecil selama sedekad masih boleh gagal pada bulan pertama dengan beban lebih besar, sebab itulah pemeriksaan dibuat sebelum, bukan selepas.",
      },
      {
        question: "Unit saya hanya 1.0 HP, masih perlu litar sendiri?",
        answer:
          "Ya. Litar khas adalah tentang laluan kerosakan, bukan beban: pada litar kongsi, lonjakan permulaan aircond mengetipkan peralatan lain dan wayar turut panas dengan beban lain. Kapasiti menentukan saiz kabel, bukan sama ada litar itu perlu.",
      },
      {
        question: "Apa fungsi sebenar wayar bumi?",
        answer:
          "Ia memberi arus kerosakan laluan rendah rintangan kembali ke papan supaya pemutus trip, bukan selongsong menjadi hidup. Tanpanya RCD tidak dapat melindungi anda, dan pada unit luar berselongsong logam itulah beza antara trip dan kejutan.",
      },
    ],
    zh: [
      {
        question: "1.0 匹的机器能用普通 13A 插座吗？",
        answer: "纸面上有些小机器可以；现实里，一条和电热水壶共用的插座回路，就是跳闸的开始。说明书会写您这台机型的要求；带隔离开关的独立回路，才是不用看家里还开着什么的那种做法。",
      },
      {
        question: "除了安装师傅，还需要电工吗？",
        answer: "点位本来就有、断路器也对得上，就不需要。要拉线、要加断路器、要查接地，就需要 —— 而且刻意做一次，比让安装师傅临场凑要便宜。",
      },
      {
        question: "旧机在这套线路上用了好多年，为什么现在成问题？",
        answer: "因为新机可能更吃电，也因为线路会老：绝缘变硬、端子松了会发热。一条扛了十年小负荷的回路，换上大负荷后第一个月照样可能出事 —— 所以检查要在装之前，不在之后。",
      },
      {
        question: "只是 1.0 匹，还需要独立回路吗？",
        answer:
          "需要。独立回路管的是故障路径，不是负载：并用的回路上，空调启动的冲击会把别的东西一起跳掉，电线也会随其他负载发热。匹数决定线径，不决定这条回路该不该存在。",
      },
      {
        question: "地线到底起什么作用？",
        answer:
          "它给故障电流一条低电阻的路回到配电箱，让开关跳闸，而不是让外壳带电。没有它漏电保护也保不了你；对金属外壳的室外机，这就是跳闸与触电的区别。",
      },
    ],
  },
  };

export default post;
