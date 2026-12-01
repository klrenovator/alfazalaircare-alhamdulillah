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
  readingMinutes: 7,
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
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["tripping", "notTurningOn"],
  },
};

export default post;
