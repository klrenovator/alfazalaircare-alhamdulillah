import type { AreaContent } from "@/lib/content/types";

/**
 * Selangor expansion, batch four: the Ampang Jaya side, the remaining
 * Petaling townships and the western edge of Shah Alam.
 */

export const pandanIndah: AreaContent = {
  slug: "pandan-indah",
  kind: "town",
  name: { en: "Pandan Indah", ms: "Pandan Indah", zh: "班登英达" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Ampang Jaya", ms: "Ampang Jaya", zh: "安邦再也" },
  headline: {
    en: "Air-Cond Service in Pandan Indah",
    ms: "Servis Aircond di Pandan Indah",
    zh: "班登英达空调服务",
  },
  summary: {
    en: "Shop rows stacked with food businesses and apartment blocks behind them, so the same street asks for a grease overhaul and a bedroom wash.",
    ms: "Deretan kedai penuh perniagaan makanan dan blok apartmen di belakangnya, jadi jalan yang sama meminta overhaul minyak dan cucian bilik tidur.",
    zh: "塞满餐饮的店屋排，后面就是公寓楼 —— 同一条街，既要油垢大修，也要卧室清洗。",
  },
  intro: {
    en: [
      "Pandan Indah is one of the busiest commercial grids on the Ampang side. The shop rows carry restaurants, cafés, clinics and tuition centres in long stacks, and behind them sit the apartment blocks that house the people who use them. It is dense, it is cheap to rent in, and everything runs long hours.",
      "The air-conditioning market follows that pattern exactly. Ground-floor and first-floor commercial units need degreasing, not dusting; the apartments need ordinary washing but get it rarely, because the tenants change and nobody owns the filter. A single visit to this area can involve both, which is why we ask what the unit sits above before quoting.",
      "Parking is the constraint that shapes every booking. The commercial streets are double-parked from mid-morning, the loading bays are contested, and a van that stops for an hour makes enemies. We plan short stops and carry equipment in rather than holding a bay.",
    ],
    ms: [
      "Pandan Indah ialah salah satu grid komersial paling sibuk di sebelah Ampang. Deretan kedai memuatkan restoran, kafe, klinik dan pusat tuisyen dalam timbunan panjang, dan di belakangnya terletak blok apartmen yang menempatkan penggunanya. Ia padat, sewanya murah, dan semuanya beroperasi jam panjang.",
      "Pasaran penghawa dingin mengikut corak itu tepat. Unit komersial tingkat bawah dan tingkat satu memerlukan penyahgrisan, bukan penyingkiran habuk; apartmen memerlukan cucian biasa tetapi jarang mendapatkannya, kerana penyewa bertukar dan tiada siapa memiliki penapis. Satu lawatan ke kawasan ini boleh melibatkan kedua-duanya, sebab itulah kami bertanya unit itu berada di atas apa sebelum menyebut harga.",
      "Parkir ialah kekangan yang membentuk setiap tempahan. Jalan komersial berganda parkir dari pertengahan pagi, ruang memuat dipertikaikan, dan van yang berhenti sejam mencipta musuh. Kami merancang berhenti singkat dan mengusung peralatan masuk dan bukan memegang ruang.",
    ],
    zh: [
      "班登英达是安邦这一侧最繁忙的商业网格之一。店屋排里一层层叠着餐厅、咖啡馆、诊所和补习中心，后面就是住着这些客人的公寓楼。密集、租金便宜、什么都开很久。",
      "冷气市场完全跟着这个模式走。地面层和一楼的商业单位要的是去油，不是除灰；公寓需要普通清洗，却很少做到，因为租客换来换去，没人认领那块滤网。来一趟这个区可能两种都有，所以我们报价前会先问机组装在什么店的上方。",
      "限制一切的是停车。商业街从上午中段就开始双重停车，上落货位有人抢，一辆车停一小时就结仇。我们安排短停、把器材搬进去，而不是占着车位。",
    ],
  },
  buildings: {
    en: [
      "Three- and four-storey shop-lots with F&B on the ground floor",
      "Apartment blocks behind the commercial rows, mostly two and three bedrooms",
      "Low-cost flats with external corridors and no lift",
      "Small office suites above the shops, used by clinics and agencies",
      "A few newer mid-rise blocks on redeveloped plots",
    ],
    ms: [
      "Lot kedai tiga dan empat tingkat dengan F&B di tingkat bawah",
      "Blok apartmen di belakang deretan komersial, kebanyakannya dua dan tiga bilik",
      "Flat kos rendah dengan koridor luar dan tanpa lif",
      "Suit pejabat kecil di atas kedai, digunakan klinik dan agensi",
      "Beberapa blok sederhana tinggi baharu di plot yang dibangunkan semula",
    ],
    zh: [
      "三四层店屋，地面层是餐饮",
      "商业排后方的公寓楼，多为两房三房",
      "廉价组屋，外部走廊、无升降机",
      "店屋楼上的小办公室，诊所与代理使用",
      "重新开发地块上的几栋新中层楼",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Grease from every direction",
        body: "A unit above a restaurant is breathing oil all day, and a unit in a shop row is doing it with three neighbours cooking. The coil face looks fine and the fins behind it are sealed. Only an overhaul that removes the coil and blower resets this kind of fouling.",
      },
      {
        title: "Flats where nobody owns the filter",
        body: "In the low-cost blocks the tenant changes every year or two and the filter is never washed. When we open the unit, the blower is coated and the drain is half blocked. A cheap clean between tenancies is the whole maintenance plan these units need.",
      },
      {
        title: "Loading bays that cannot be held",
        body: "A one-hour stop in a Pandan Indah shop row blocks a delivery for three businesses. We carry equipment in and keep the van moving, which is why a photo of the unit position saves time on arrival.",
      },
    ],
    ms: [
      {
        title: "Minyak dari setiap arah",
        body: "Unit di atas restoran menghirup minyak sepanjang hari, dan unit dalam deretan kedai melakukannya dengan tiga jiran memasak. Muka gegelung kelihatan baik dan sirip di belakangnya tertutup. Hanya overhaul yang menanggalkan gegelung dan blower dapat mereset kotoran jenis ini.",
      },
      {
        title: "Flat di mana tiada siapa memiliki penapis",
        body: "Dalam blok kos rendah, penyewa bertukar setiap tahun atau dua dan penapis tidak pernah dicuci. Apabila kami buka unit, blower bersalut dan saliran separuh tersumbat. Cucian murah antara tenansi ialah keseluruhan pelan penyelenggaraan yang unit ini perlukan.",
      },
      {
        title: "Ruang memuat yang tidak boleh dipegang",
        body: "Berhenti sejam di deretan kedai Pandan Indah menyekat penghantaran tiga perniagaan. Kami mengusung peralatan masuk dan memastikan van terus bergerak, sebab itulah gambar kedudukan unit menjimatkan masa ketika tiba.",
      },
    ],
    zh: [
      {
        title: "四面八方的油",
        body: "餐厅上方的机组整天吸油，店屋排里的机组还要加上三家邻居在煮。盘管表面看起来没问题，后面的翅片已经封死。只有把盘管和风轮拆下来的大修，才清得掉这种程度的积垢。",
      },
      {
        title: "没人认领滤网的组屋",
        body: "廉价楼里租客一两年一换，滤网从没洗过。我们打开时风轮糊了一层、排水堵了一半。换租客之间做一次便宜清洗，就是这些机组所需要的全部保养计划。",
      },
      {
        title: "占不住的上落货位",
        body: "在班登英达店屋排停一小时，就挡住三家商户的送货。我们把器材搬进去、让车一直动；也正是这个原因，一张机组位置的照片能省下到场后的时间。",
      },
    ],
  },
  access: {
    en: [
      "Commercial streets are double-parked from mid-morning; a 8am or after-4pm slot is the only calm window.",
      "Shop-lot units above restaurants need the tenant's agreement to switch off; give us their contact, not the landlord's.",
      "Low-cost flats have no lift, so the floor number decides the length of the visit.",
      "Rear service lanes are shared and narrow — we carry in rather than hold a bay.",
    ],
    ms: [
      "Jalan komersial berganda parkir dari pertengahan pagi; slot 8 pagi atau selepas 4 petang ialah satu-satunya tetingkap tenang.",
      "Unit lot kedai di atas restoran memerlukan persetujuan penyewa untuk mematikan; berikan nombor mereka dan bukan tuan tanah.",
      "Flat kos rendah tiada lif, jadi nombor tingkat menentukan tempoh lawatan.",
      "Lorong servis belakang dikongsi dan sempit — kami mengusung masuk dan bukan memegang ruang.",
    ],
    zh: [
      "商业街从上午中段起就双重停车；早上八点或下午四点后是唯一安静的窗口。",
      "餐厅楼上的店屋单位要租客同意才停得下来；请给租客电话，不是房东的。",
      "廉价组屋没有电梯，楼层数字决定这趟多久。",
      "后巷共用又窄 —— 我们把器材搬进去，不占车位。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Pandan Indah shop unit still smells after a wash. What is left to do?",
        answer:
          "A chemical overhaul. A wash reaches the coil face; the grease that smells sits between the fins and inside the blower housing. An overhaul removes both, strips them and reassembles — a longer visit, priced separately, and the only version that deals with a unit sitting above a kitchen.",
      },
      {
        question: "Can you service an apartment and a shop unit in one visit?",
        answer:
          "Yes, if they are close together and the timing works. We often pair a commercial unit at 8am with an apartment block at 11am, because the shop row is quiet before the lunch trade and the flats have people home later. Tell us both addresses when you book.",
      },
    ],
    ms: [
      {
        question: "Unit kedai saya di Pandan Indah masih berbau selepas cucian. Apa lagi yang tinggal?",
        answer:
          "Overhaul kimia. Cucian sampai ke muka gegelung; minyak yang berbau berada di antara sirip dan di dalam selongsong blower. Overhaul menanggalkan kedua-duanya, membersihkan dan memasang semula — lawatan lebih panjang, disebut berasingan, dan satu-satunya versi yang menangani unit di atas dapur.",
      },
      {
        question: "Bolehkah anda menservis apartmen dan unit kedai dalam satu lawatan?",
        answer:
          "Boleh, jika jaraknya dekat dan masanya sesuai. Kami sering menggabungkan unit komersial pada 8 pagi dengan blok apartmen pada 11 pagi, kerana deretan kedai tenang sebelum waktu makan tengah hari dan flat ada orang di rumah kemudian. Beritahu kedua-dua alamat semasa menempah.",
      },
    ],
    zh: [
      {
        question: "我在班登英达的店屋单位洗完还有味道，接下来能做什么？",
        answer:
          "做化学大修。清洗只到盘管表面；有味道的油在翅片之间和风轮壳里。大修把两者拆下来清洗再装回 —— 工时更长、单独报价，也是唯一能处理「装在厨房上方」这个问题的做法。",
      },
      {
        question: "公寓和店屋单位能一趟做完吗？",
        answer:
          "可以，如果位置近、时间搭得上。我们常把早上八点的商业单位和十一点的公寓楼排在一起，因为店屋排在午市前最安静，组屋则是晚一点才有人在家。预约时两个地址都给我们。",
      },
    ],
  },
  nearby: ["ampang", "ampang-jaya", "cheras", "pandan-perdana", "kuala-lumpur-city"],
  postcodes: ["55100"],
  confirmed: true,
};

export const pandanPerdana: AreaContent = {
  slug: "pandan-perdana",
  kind: "subtown",
  name: { en: "Pandan Perdana", ms: "Pandan Perdana", zh: "班登柏兰岭" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Ampang Jaya", ms: "Ampang Jaya", zh: "安邦再也" },
  headline: {
    en: "Air-Cond Service in Pandan Perdana",
    ms: "Servis Aircond di Pandan Perdana",
    zh: "班登柏兰岭空调服务",
  },
  summary: {
    en: "Quiet residential streets behind the Pandan commercial belt — 1990s terraces and flats where the units are old and the wiring is older.",
    ms: "Jalan kediaman tenang di belakang jalur komersial Pandan — teres dan flat 1990-an di mana unitnya lama dan pendawaiannya lebih lama.",
    zh: "班登商业带后方的安静住宅街 —— 1990 年代排屋与组屋，机组旧，电线更旧。",
  },
  intro: {
    en: [
      "Pandan Perdana is the residential pocket that sits behind the shops, and it feels like a different place. Terraces from the early 1990s, several flat blocks, a mosque, schools and a wet market — the ordinary furniture of a Malaysian neighbourhood, with the commercial strip a few minutes away.",
      "The units here are mostly first or second replacements, which means the mountings and pipe routes have already been reused at least once. That is where the trouble usually is: a bracket designed for a 1.0 HP carrying a 1.5 HP, a flare joint made on top of an old one, a drain that has been extended twice.",
      "The housing blocks also carry a lot of extended families, so a single house may run three units for most of the day. Loads like that make the electricity supply the limiting factor, and the complaint that brings us out is usually a main that trips when everything starts together.",
    ],
    ms: [
      "Pandan Perdana ialah poket kediaman di belakang kedai, dan rasanya seperti tempat lain. Teres dari awal 1990-an, beberapa blok flat, sebuah masjid, sekolah dan pasar basah — perabot biasa kejiranan Malaysia, dengan jalur komersial beberapa minit jauhnya.",
      "Unit di sini kebanyakannya penggantian pertama atau kedua, bermakna pendakap dan laluan paip sudah digunakan semula sekurang-kurangnya sekali. Di situlah masalah biasanya: pendakap untuk 1.0 HP memikul 1.5 HP, sambungan flare dibuat di atas yang lama, saliran yang telah dipanjangkan dua kali.",
      "Blok perumahan juga memuatkan banyak keluarga besar, jadi satu rumah boleh menjalankan tiga unit hampir sepanjang hari. Beban sebegitu menjadikan bekalan elektrik faktor pengehad, dan aduan yang membawa kami datang biasanya pemutus utama yang melompat apabila semuanya bermula serentak.",
    ],
    zh: [
      "班登柏兰岭是躲在店屋后面的住宅口袋，感觉像另一个地方。1990 年代初的排屋、几栋组屋、一间清真寺、学校和湿巴刹 —— 马来西亚社区的标准配置，商业带就在几分钟外。",
      "这里的机多是第一次或第二次更换，也就是说支架和管路至少被沿用过一次。麻烦通常就在那里：按 1.0 HP 做的支架扛着 1.5 HP、新的喇叭口接在旧的上面、排水接过两次。",
      "这些住宅楼里住着不少大家庭，一栋房子一天大半时间开着三台机。这样的负荷让供电变成瓶颈，把我们叫来的投诉通常是「全部一起开就跳」。",
    ],
  },
  buildings: {
    en: [
      "Early 1990s terraces, mostly two-storey with a rear extension",
      "Four-storey walk-up flats with external corridors",
      "Shophouses on the perimeter road with workshops and food",
      "A few semi-Ds on the corner plots",
      "School and community buildings in the middle of the neighbourhood",
    ],
    ms: [
      "Teres awal 1990-an, kebanyakannya dua tingkat dengan sambungan belakang",
      "Flat rumah bertingkat empat tingkat dengan koridor luar",
      "Lot kedai di jalan perimeter dengan bengkel dan makanan",
      "Beberapa semi-D di plot penjuru",
      "Bangunan sekolah dan komuniti di tengah kejiranan",
    ],
    zh: [
      "1990 年代初排屋，多为两层带后院扩建",
      "四层无升降机组屋，外部走廊",
      "外围道路的店屋，工坊与饮食",
      "转角地块上的几间半独立",
      "社区中部的学校与社区建筑",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Brackets reused one size too small",
        body: "A 1.5 HP condenser on a bracket that was put up for a 1.0 HP will hold for a while and then start to pull. The first symptom is a noise at night, the second is a fall. Any replacement here starts with a look at the mounting, not the machine.",
      },
      {
        title: "Old boards with new loads",
        body: "Three units plus a heater plus a pump on a 1990s board is normal in these houses, and the main trips when they start together. Staggering start times helps; a dedicated circuit and a correctly rated breaker is the real fix.",
      },
      {
        title: "Drains extended twice",
        body: "Every extension adds another length of pipe, and each joint is a place for a leak. Two extensions in, the run has almost no fall and the water sits. Replacing the whole run is often cheaper than the third repair on the same joint.",
      },
    ],
    ms: [
      {
        title: "Pendakap digunakan semula satu saiz terlalu kecil",
        body: "Kondenser 1.5 HP pada pendakap yang dipasang untuk 1.0 HP akan bertahan seketika dan kemudian mula tercabut. Gejala pertama bunyi pada waktu malam, kedua kejatuhan. Sebarang penggantian di sini bermula dengan melihat pendakap, bukan mesin.",
      },
      {
        title: "Papan lama dengan beban baharu",
        body: "Tiga unit ditambah pemanas air ditambah pam pada papan 1990-an adalah biasa di rumah ini, dan pemutus utama melompat apabila semuanya bermula serentak. Menjarakkan waktu mula membantu; litar khusus dan pemutus berkadar betul ialah pembetulan sebenar.",
      },
      {
        title: "Saliran dipanjangkan dua kali",
        body: "Setiap sambungan menambah satu panjang paip, dan setiap sambungan ialah tempat kebocoran. Selepas dua sambungan, laluan hampir tiada kecerunan dan air bertakung. Mengganti seluruh laluan selalunya lebih murah daripada pembaikan ketiga pada sambungan yang sama.",
      },
    ],
    zh: [
      {
        title: "沿用了一号小的支架",
        body: "装在当初为 1.0 HP 做的支架上的 1.5 HP 冷凝器，能撑一阵，然后开始被拉出来。第一个征兆是夜里的声音，第二个是掉下来。这里换机都从看支架开始，不是看机器。",
      },
      {
        title: "老电箱扛新负荷",
        body: "这些房子三台机加热水器加抽水泵，全压在一块 1990 年代的电箱上，一起启动就跳。错开启动时间有帮助；专用回路和额定正确的断路器才是真解。",
      },
      {
        title: "接过两次的排水",
        body: "每次扩建就接一段管，每个接头都是一个可能漏水的地方。接过两次之后，管路几乎没有坡度，水就积着。整段换掉，往往比同一个接头修第三次便宜。",
      },
    ],
  },
  access: {
    en: [
      "Residential streets are quiet on weekdays but short on parking; the market area is busy early.",
      "Walk-up flats have no lift, so the floor number decides the length of the visit.",
      "Terraces often have a locked rear gate — confirm access the day before.",
      "If the house has been extended twice, a photo of the outdoor unit position saves time on arrival.",
    ],
    ms: [
      "Jalan kediaman tenang pada hari bekerja tetapi parkir terhad; kawasan pasar sibuk awal.",
      "Flat tanpa lif tiada lif, jadi nombor tingkat menentukan tempoh lawatan.",
      "Teres sering mempunyai pintu belakang berkunci — sahkan akses sehari sebelum.",
      "Jika rumah telah diperluas dua kali, gambar kedudukan unit luar menjimatkan masa ketika tiba.",
    ],
    zh: [
      "工作日住宅街很安静，但车位少；巴刹一带清早就忙。",
      "无电梯组屋没电梯，楼层数字决定这趟多久。",
      "排屋的后院门常常上锁 —— 前一天确认怎么进。",
      "房子扩建过两次的话，一张室外机位置的照片能省下到场后的时间。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My Pandan Perdana main trips when all three units start. What do you recommend?",
        answer:
          "First a look at the board, because a 1990s board carrying three units, a heater and a pump is the usual cause. The options are staggering start times, moving the largest unit to a dedicated circuit, or upgrading the supply. Replacing the breaker with a larger one is not on that list.",
      },
      {
        question: "The bracket on my wall was reused for a bigger unit. Is that safe?",
        answer:
          "Not always. Brackets are rated, and a 1.5 HP condenser is heavier and vibrates more than the 1.0 HP it replaced. We check the anchors and the arm, and if the fixing is into a rendered wall with shallow plugs we recommend replacing the bracket rather than the unit.",
      },
    ],
    ms: [
      {
        question: "Pemutus utama saya di Pandan Perdana melompat apabila ketiga-tiga unit bermula. Apa saranan anda?",
        answer:
          "Pertama, lihat papan, kerana papan 1990-an yang memikul tiga unit, pemanas air dan pam ialah punca biasa. Pilihannya ialah menjarakkan waktu mula, memindahkan unit terbesar ke litar khusus, atau menaik taraf bekalan. Mengganti pemutus dengan yang lebih besar tiada dalam senarai itu.",
      },
      {
        question: "Pendakap di dinding saya digunakan semula untuk unit lebih besar. Selamatkah?",
        answer:
          "Tidak selalunya. Pendakap mempunyai kadar, dan kondenser 1.5 HP lebih berat serta bergetar lebih daripada 1.0 HP yang digantikannya. Kami memeriksa penambat dan lengan, dan jika pengikat masuk ke dinding berlepa dengan plug cetek, kami mencadangkan mengganti pendakap dan bukan unit.",
      },
    ],
    zh: [
      {
        question: "我在班登柏兰岭的家，三台机一起开就跳总闸，怎么办？",
        answer:
          "先看电箱，因为 1990 年代的电箱扛三台机、一台热水器和一个泵，就是常见原因。选项是错开启动、把最大的那台移到专用回路，或加大供电。把断路器换更大，不在这个清单里。",
      },
      {
        question: "我墙上的支架是给更小的机用的，沿用安全吗？",
        answer:
          "不一定。支架有承重等级，1.5 HP 的冷凝器比它换掉的 1.0 HP 更重、震得也更厉害。我们会查锚栓和摆臂；如果打进抹灰墙、胀塞又浅，我们建议换支架，而不是换机组。",
      },
    ],
  },
  nearby: ["pandan-indah", "ampang", "ampang-jaya", "cheras", "kuala-lumpur-city"],
  postcodes: ["55300"],
  confirmed: true,
};

export const tropicana: AreaContent = {
  slug: "tropicana",
  kind: "subtown",
  name: { en: "Tropicana", ms: "Tropicana", zh: "丽阳" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Tropicana",
    ms: "Servis Aircond di Tropicana",
    zh: "丽阳空调服务",
  },
  summary: {
    en: "Gated bungalows and high-rise towers on the Sungai Buloh side, where a big house means a multi-split system with long runs and concealed pipework.",
    ms: "Banglo berpagar dan menara tinggi di sebelah Sungai Buloh, di mana rumah besar bermakna sistem multi-split dengan laluan panjang dan paip tersembunyi.",
    zh: "双溪毛糯这一侧的围篱独立屋与高楼 —— 大房子意味着多联系统、长管路和暗装管线。",
  },
  intro: {
    en: [
      "Tropicana is a mixed, gated township: bungalows on generous plots in the older phases, then townhouses and towers as the land ran out. It is close enough to Kota Damansara and the LDP that most households commute, which means weekday visits usually meet an empty house.",
      "The technical story here is scale. A bungalow of 5,000 square feet may have six or seven indoor units fed by two or three condensers, and the pipework runs through ceilings, bulkheads and sometimes two storeys. When one room underperforms, the cause is almost always in the branch piping or the condenser, not in the room itself.",
      "Concealment is the other theme. Because the frontage matters, outdoor units are boxed, screened or pushed into a service yard with a wall on two sides. The systems work, but they work hot, and the compressor life that gets lost is invisible until it is expensive.",
    ],
    ms: [
      "Tropicana ialah bandar berpagar bercampur: banglo di plot lapang dalam fasa lama, kemudian rumah bandar dan menara apabila tanah habis. Ia cukup dekat dengan Kota Damansara dan LDP sehingga kebanyakan isi rumah berulang-alik, bermakna lawatan hari bekerja biasanya bertemu rumah kosong.",
      "Kisah teknikalnya di sini ialah skala. Banglo 5,000 kaki persegi mungkin mempunyai enam atau tujuh unit dalaman yang disuap dua atau tiga kondenser, dan paipnya melalui siling, rasuk dan kadang-kadang dua tingkat. Apabila satu bilik kurang berprestasi, puncanya hampir selalu pada paip cawangan atau kondenser, bukan bilik itu.",
      "Penyembunyian ialah tema yang lain. Kerana hadapan rumah penting, unit luar dikotak, diskrin atau ditolak ke halaman servis dengan dinding pada dua sisi. Sistem berfungsi, tetapi ia berfungsi panas, dan hayat kompresor yang hilang tidak kelihatan sehingga mahal.",
    ],
    zh: [
      "丽阳是混合的围篱城镇：早期是地块宽敞的独立屋，土地用完之后变成城市屋和高楼。它离哥打白沙罗和 LDP 都近，多数家庭要通勤，所以工作日上门常常遇到空屋。",
      "这里的技术主题是规模。5000 平方英尺的独立屋可能有六七台室内机、由两三个冷凝器供，管路穿天花、穿假梁，有时还跨两层。某一间不冷时，原因几乎总在支管或冷凝器，而不是那间房。",
      "另一个主题是藏。门面要紧，所以室外机被装箱、做屏风，或推进两边靠墙的杂役院。系统能跑，但是热着跑，损失的压缩机寿命在变成账单之前看不见。",
    ],
  },
  buildings: {
    en: [
      "Bungalows on large plots with multi-split systems and concealed pipework",
      "Townhouses and cluster homes with a condenser per two units",
      "High-rise towers with single ledges and screened outdoor units",
      "Clubhouse facilities with cassette units in the function rooms",
      "A commercial centre with clinics and restaurants on the ground floor",
    ],
    ms: [
      "Banglo di plot besar dengan sistem multi-split dan paip tersembunyi",
      "Rumah bandar dan rumah kluster dengan satu kondenser bagi dua unit",
      "Menara tinggi dengan birai tunggal dan unit luar berskrin",
      "Kemudahan rumah kelab dengan unit kaset di bilik fungsi",
      "Pusat komersial dengan klinik dan restoran di tingkat bawah",
    ],
    zh: [
      "大地块独立屋，多联系统、暗装管路",
      "城市屋与围篱式住宅，两台室内机共一个冷凝器",
      "高楼，单条平台、室外机加屏风",
      "会所设施，多功能室用嵌入式机组",
      "商业中心，地面层是诊所与餐厅",
    ],
  },
  localIssues: {
    en: [
      {
        title: "Multi-split branches with no extra charge",
        body: "In a six-unit house the furthest branch can be twenty-five metres from the condenser. Without additional refrigerant that branch always runs warm, and the room gets blamed. We test branch pressure before suggesting anything more expensive.",
      },
      {
        title: "Condensers in screened service yards",
        body: "A condenser with two walls and a screen is recirculating its own heat. It will still cool, just never well, and the compressor pays for it. Spacing, a deflector or a relocation fixes it; a bigger gas charge only hides it.",
      },
      {
        title: "Gated access for every trade",
        body: "Guard registration, a resident's authorisation and a named technician list are standard here. A crew that arrives without them loses the slot. We confirm the requirements when booking rather than at the barrier.",
      },
    ],
    ms: [
      {
        title: "Cawangan multi-split tanpa cas tambahan",
        body: "Dalam rumah enam unit, cawangan terjauh boleh berjarak dua puluh lima meter dari kondenser. Tanpa refrigeran tambahan cawangan itu sentiasa panas, dan biliknya dipersalahkan. Kami menguji tekanan cawangan sebelum mencadangkan apa-apa yang lebih mahal.",
      },
      {
        title: "Kondenser di halaman servis berskrin",
        body: "Kondenser dengan dua dinding dan skrin mengitar semula habanya sendiri. Ia masih menyejuk, cuma tidak pernah baik, dan kompresor membayarnya. Jarak, pemesong atau pengalihan menyelesaikannya; cas gas lebih banyak hanya menyembunyikannya.",
      },
      {
        title: "Akses berpagar untuk setiap tukang",
        body: "Pendaftaran pengawal, kebenaran penduduk dan senarai juruteknik bernama adalah standard di sini. Krew yang tiba tanpanya kehilangan slot. Kami mengesahkan keperluan semasa menempah dan bukan di penghadang.",
      },
    ],
    zh: [
      {
        title: "没补雪种的多联支路",
        body: "六台机的房子，最远支路离冷凝器可以二十五米。不补雪种，那条支路永远偏热，然后房间被怪罪。建议更贵的方案之前，我们会先测支路压力。",
      },
      {
        title: "加了屏风的杂役院",
        body: "两面墙加屏风，冷凝器在吸自己的热气。它还能制冷，只是永远不好，压缩机替它买单。拉开距离、加导流或移位能解决；多加雪种只是把它藏起来。",
      },
      {
        title: "每个工种都要过闸",
        body: "保安登记、住户授权、指定技师名单，在这里都是标准。没带这些的队伍就是丢了这一单。我们在预约时就确认要求，而不是到栏杆前才问。",
      },
    ],
  },
  access: {
    en: [
      "Every precinct requires guard registration and, in most, a resident's authorisation for a contractor vehicle.",
      "Large plots mean long carries; confirm whether the van can reach the unit or stops at the guardhouse.",
      "Screened or boxed outdoor units need panels removed; tell us the type so the right tools come along.",
      "Weekday daytime the houses are empty — early or weekend slots book first.",
    ],
    ms: [
      "Setiap precinct memerlukan pendaftaran pengawal dan, pada kebanyakan, kebenaran penduduk untuk kenderaan kontraktor.",
      "Plot besar bermakna usungan jauh; sahkan sama ada van boleh sampai ke unit atau berhenti di pondok pengawal.",
      "Unit luar berskrin atau berkotak memerlukan panel ditanggalkan; beritahu jenisnya supaya alat yang betul dibawa.",
      "Siang hari bekerja rumah kosong — slot awal atau hujung minggu cepat ditempah.",
    ],
    zh: [
      "每个小区都要保安登记，多数还要住户授权承包商车辆。",
      "地块大，搬运远；先确认货车能不能到机组，还是只能停在守卫亭。",
      "加了屏风或箱子的室外机要拆面板；告诉我们类型，好带对工具。",
      "工作日白天家里没人 —— 清早或周末的时段最先被订走。",
    ],
  },
  faqs: {
    en: [
      {
        question: "One bedroom in my Tropicana bungalow never cools. Is the unit broken?",
        answer:
          "Usually not. In a multi-split, the furthest branch has the longest pipe and loses the most if refrigerant was never topped up, and a kinked line during installation causes the same symptom. We test the branch pressure and the coil temperature before recommending a replacement.",
      },
      {
        question: "Can the screen around my outdoor unit be changed?",
        answer:
          "Yes, and on most of these houses it should be. A condenser needs free air on two sides; a tight screen or a boxed yard starves it. We can advise on a modified panel or a relocation, and either is usually cheaper than the compressor it is currently shortening.",
      },
    ],
    ms: [
      {
        question: "Satu bilik tidur di banglo Tropicana saya tidak pernah sejuk. Unit rosak?",
        answer:
          "Biasanya tidak. Dalam multi-split, cawangan terjauh mempunyai paip terpanjang dan paling banyak kehilangan jika refrigeran tidak pernah ditambah, dan talian terlipat semasa pemasangan menyebabkan gejala sama. Kami menguji tekanan cawangan dan suhu gegelung sebelum mencadangkan penggantian.",
      },
      {
        question: "Bolehkah skrin di sekeliling unit luar saya diubah?",
        answer:
          "Boleh, dan pada kebanyakan rumah ini ia patut diubah. Kondenser memerlukan udara bebas pada dua sisi; skrin ketat atau halaman berkotak melaparkannya. Kami boleh nasihatkan panel yang diubah suai atau pengalihan, dan mana-mana lebih murah daripada kompresor yang sedang dipendekkan hayatnya.",
      },
    ],
    zh: [
      {
        question: "我丽阳独立屋里有一间卧房一直不冷，是机组坏了吗？",
        answer:
          "通常不是。多联系统里最远的支路管最长，如果当初没补雪种，损失也最大；安装时把管折扁也会有同样症状。换新之前，我们会先测支路压力和盘管温度。",
      },
      {
        question: "室外机外面的屏风能改吗？",
        answer:
          "能，而且这些房子多数都该改。冷凝器至少两面要自由进风；太密的屏风或装箱的院子会让它缺风。我们可以建议改面板或移位，两者通常都比它现在正在缩短寿命的那颗压缩机便宜。",
      },
    ],
  },
  nearby: ["kota-damansara", "bandar-utama", "mutiara-damansara", "sungai-buloh", "petaling-jaya"],
  postcodes: ["47410"],
  confirmed: true,
};

export const mutiaraDamansara: AreaContent = {
  slug: "mutiara-damansara",
  kind: "commercial",
  name: { en: "Mutiara Damansara", ms: "Mutiara Damansara", zh: "珍珠白沙罗" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Mutiara Damansara",
    ms: "Servis Aircond di Mutiara Damansara",
    zh: "珍珠白沙罗空调服务",
  },
  summary: {
    en: "A retail and office core with a residential belt behind it, where the working day runs from 10am to 10pm and the quiet hours are the only ones available.",
    ms: "Teras runcit dan pejabat dengan jalur kediaman di belakangnya, di mana hari bekerja berjalan dari 10 pagi hingga 10 malam dan waktu sunyi satu-satunya yang tersedia.",
    zh: "零售与办公核心，后面是住宅带 —— 营业从早上十点到晚上十点，只有安静时段能用。",
  },
  intro: {
    en: [
      "Mutiara Damansara is built around retail and offices, and the air-conditioning runs on the same clock as the tenants. A mall unit is serviced before opening or after closing, an office floor is done floor by floor, and neither can lose cooling during trading hours without a complaint travelling upwards.",
      "Behind the commercial core the condominiums run on a different rhythm. Those are 2000s towers with concealed fan coils, single ledges and pipework now well past fifteen years. Their faults are the quiet ones: a drain joint that weeps into a corridor ceiling, a condenser that vibrates against a bracket with no pad.",
      "The commercial mix also brings grease. Restaurants on the mall perimeter and along the shop rows push cooking vapour into every unit above them, and those coils need degreasing rather than dusting. That is a different job, a different chemical and a different price, and we say which one you are getting.",
    ],
    ms: [
      "Mutiara Damansara dibina di sekitar runcit dan pejabat, dan penghawa dingin berjalan pada jam yang sama dengan penyewa. Unit pusat beli-belah diservis sebelum dibuka atau selepas ditutup, tingkat pejabat dibuat tingkat demi tingkat, dan tiada satu pun boleh kehilangan penyejukan semasa waktu perniagaan tanpa aduan naik ke atas.",
      "Di belakang teras komersial, kondominium berjalan pada rentak berbeza. Itu menara 2000-an dengan gegelung kipas tersembunyi, birai tunggal dan paip yang kini melepasi lima belas tahun. Kerosakannya yang senyap: sambungan saliran yang meresap ke siling koridor, kondenser yang bergetar pada pendakap tanpa pad.",
      "Campuran komersial juga membawa minyak. Restoran di perimeter pusat beli-belah dan di sepanjang deretan kedai menolak wap masakan ke setiap unit di atasnya, dan gegelung itu memerlukan penyahgrisan dan bukan penyingkiran habuk. Itu kerja berbeza, bahan kimia berbeza dan harga berbeza, dan kami nyatakan mana satu yang anda dapat.",
    ],
    zh: [
      "珍珠白沙罗围绕零售与办公建成，冷气跟着租户的时钟走。商场的机组在开门前或打烊后做，办公楼层一层一层做，营业时间谁都不能停冷气，否则投诉会往上走。",
      "商业核心后面的公寓是另一个节奏。那是 2000 年代的高楼，风机盘管藏起来、单条平台、管路已经超过十五年。它们的毛病是安静的：排水接头渗进走廊天花，冷凝器在没有减震垫的支架上震。",
      "商业组合还带来油垢。商场外围和店屋排的餐厅把油烟送进楼上每一台机，那些盘管要去油而不是除灰。这是不同的活、不同的药水、不同的价钱，我们会讲清楚您拿到的是哪一种。",
    ],
  },
  buildings: {
    en: [
      "Retail and F&B units on the mall perimeter, serviced outside trading hours",
      "Office floors in the commercial towers, let by the floor",
      "2000s condominium towers with concealed fan coils and single ledges",
      "Shop rows with clinics and tuition centres above",
      "Serviced residences with a shared outdoor ledge per stack",
    ],
    ms: [
      "Unit runcit dan F&B di perimeter pusat beli-belah, diservis di luar waktu perniagaan",
      "Tingkat pejabat di menara komersial, disewakan mengikut tingkat",
      "Menara kondominium 2000-an dengan gegelung kipas tersembunyi dan birai tunggal",
      "Deretan kedai dengan klinik dan pusat tuisyen di atas",
      "Kediaman berperkhidmatan dengan birai luar kongsi per timbunan",
    ],
    zh: [
      "商场外围的零售与餐饮单位，在非营业时段施工",
      "商业大楼的办公楼层，按层整租",
      "2000 年代公寓高楼，风机盘管隐藏、单条平台",
      "店屋排，楼上是诊所与补习中心",
      "服务式住宅，每个竖向单位共用一条室外机平台",
    ],
  },
  localIssues: {
    en: [
      {
        title: "No downtime allowed",
        body: "A retail unit cannot lose cooling while the shutters are up, so the work happens before 10am or after 10pm. That costs more in scheduling than in labour, and we quote it that way instead of pretending a midday wash is possible.",
      },
      {
        title: "Grease on perimeter restaurant units",
        body: "Cooking vapour from the F&B units coats every coil above and beside them. A standard wash clears the surface and the smell returns within weeks. Degreasing with the coil removed is the only version that holds.",
      },
      {
        title: "Fifteen-year-old drains in the towers",
        body: "The condominium pipework here is at the age where the first joints weep. Because runs sit in service shafts and above corridors, a leak shows up far from the unit. We pressure-test before opening ceilings.",
      },
    ],
    ms: [
      {
        title: "Tiada masa henti dibenarkan",
        body: "Unit runcit tidak boleh kehilangan penyejukan semasa pengatup dibuka, jadi kerja berlaku sebelum 10 pagi atau selepas 10 malam. Itu menelan kos lebih pada penjadualan daripada buruh, dan kami menyebutnya begitu dan bukan berpura-pura cucian tengah hari mungkin.",
      },
      {
        title: "Minyak pada unit restoran perimeter",
        body: "Wap masakan dari unit F&B menyaluti setiap gegelung di atas dan di sebelahnya. Cucian standard membersihkan permukaan dan bau kembali dalam beberapa minggu. Penyahgrisan dengan gegelung ditanggalkan ialah satu-satunya versi yang bertahan.",
      },
      {
        title: "Saliran berusia lima belas tahun di menara",
        body: "Paip kondominium di sini pada usia sambungan pertama meresap. Kerana laluan berada dalam syaf servis dan di atas koridor, kebocoran muncul jauh dari unit. Kami menguji tekanan sebelum membuka siling.",
      },
    ],
    zh: [
      {
        title: "不能停机",
        body: "卷帘拉开的时候零售单位不能没冷气，所以工程排在早上十点前或晚上十点后。这多花的是排期成本而不是工钱，我们照实报，不假装中午能洗。",
      },
      {
        title: "外围餐厅的油垢",
        body: "餐饮单位的油烟会包住上方和旁边的每一片盘管。普通清洗只清表面，几周后味道又回来。把盘管拆下来的去油，才是撑得住的版本。",
      },
      {
        title: "高楼里十五年的排水",
        body: "这里的公寓管路已经到了第一批接头开始渗的年纪。因为走在管井和走廊上方，漏水出现在离机组很远的地方。开天花之前，我们先进打压。",
      },
    ],
  },
  access: {
    en: [
      "Mall and retail units are serviced outside trading hours, usually 7am to 10am or after 10pm.",
      "Commercial towers need a work permit, insurance certificate and a named technician a day ahead.",
      "Loading bays operate on booked slots; a van that overruns blocks the next tenant's delivery.",
      "Residential blocks require lift protection and restrict drilling to weekday hours.",
    ],
    ms: [
      "Unit pusat beli-belah dan runcit diservis di luar waktu perniagaan, biasanya 7 pagi hingga 10 pagi atau selepas 10 malam.",
      "Menara komersial memerlukan permit kerja, sijil insurans dan juruteknik bernama sehari lebih awal.",
      "Ruang memuat beroperasi mengikut slot tempahan; van yang terlebih masa menyekat penghantaran penyewa seterusnya.",
      "Blok kediaman memerlukan perlindungan lif dan mengehadkan penggerudian pada hari bekerja.",
    ],
    zh: [
      "商场与零售单位在非营业时段施工，通常早上七点到十点，或晚上十点后。",
      "商业大楼要工作许可、保险证明和提前一天的指定技师。",
      "上落货位按预约时段运作；货车超时，就挡住下一个租户的送货。",
      "住宅楼要升降机保护，钻孔只准工作日。",
    ],
  },
  faqs: {
    en: [
      {
        question: "Can a mall unit here be serviced during the day?",
        answer:
          "Not without shutting the unit, and that is rarely allowed while the shutters are up. We work 7am to 10am or after 10pm, which is priced as a scheduled job rather than an emergency. Tell us the tenant's opening hours when you book and we will fit the window around them.",
      },
      {
        question: "My office above a restaurant smells of cooking oil. Is a wash enough?",
        answer:
          "Usually not. The smell lives in the coil and the blower housing, not on the surface, so degreasing with the coil removed is the version that lasts. A wash is cheaper and clears it for a few weeks; we will tell you which is worth doing for your unit rather than defaulting to the cheaper one.",
      },
    ],
    ms: [
      {
        question: "Bolehkah unit pusat beli-belah di sini diservis pada siang hari?",
        answer:
          "Tidak tanpa mematikan unit, dan itu jarang dibenarkan semasa pengatup dibuka. Kami bekerja 7 pagi hingga 10 pagi atau selepas 10 malam, yang disebut sebagai kerja berjadual dan bukan kecemasan. Beritahu waktu operasi penyewa semasa menempah dan kami akan menyesuaikan tetingkap.",
      },
      {
        question: "Pejabat saya di atas restoran berbau minyak masakan. Cukupkah cucian?",
        answer:
          "Biasanya tidak. Bau itu tinggal dalam gegelung dan selongsong blower, bukan pada permukaan, jadi penyahgrisan dengan gegelung ditanggalkan ialah versi yang bertahan. Cucian lebih murah dan membersihkannya beberapa minggu; kami akan beritahu mana yang berbaloi untuk unit anda dan bukan terus memilih yang murah.",
      },
    ],
    zh: [
      {
        question: "商场单位白天能做吗？",
        answer:
          "不关机就做不了，而卷帘开着的时候很少批准停机。我们在早上七点到十点，或晚上十点后做，照排程工程报价，不按紧急处理。预约时把租户的营业时间给我们，我们照着排。",
      },
      {
        question: "我餐厅楼上的办公室有油烟味，洗一次够吗？",
        answer:
          "通常不够。味道住在盘管和风轮壳里，不在表面，所以要把盘管拆下来去油才撑得住。清洗更便宜，但只清几周；我们会说哪种对您的单位值得做，而不是默认挑便宜那个。",
      },
    ],
  },
  nearby: ["bandar-utama", "kota-damansara", "petaling-jaya", "damansara", "tropicana"],
  postcodes: ["47800"],
  confirmed: true,
};

export const denaiAlam: AreaContent = {
  slug: "denai-alam",
  kind: "subtown",
  name: { en: "Denai Alam", ms: "Denai Alam", zh: "德乃阿南" },
  region: { en: "Selangor", ms: "Selangor", zh: "雪兰莪" },
  parent: { en: "Petaling", ms: "Petaling", zh: "八打灵" },
  headline: {
    en: "Air-Cond Service in Denai Alam",
    ms: "Servis Aircond di Denai Alam",
    zh: "德乃阿南空调服务",
  },
  summary: {
    en: "A phased new township on the Guthrie corridor, where most houses are still inside their first decade and the faults are still the builder's.",
    ms: "Bandar baharu berperingkat di koridor Guthrie, di mana kebanyakan rumah masih dalam dekad pertama dan kerosakannya masih milik pemaju.",
    zh: "Guthrie 走廊上分期落成的新城镇 —— 多数房子还在第一个十年里，毛病还归发展商。",
  },
  intro: {
    en: [
      "Denai Alam was built in phases along the Guthrie Corridor, and the phases still matter. A house handed over in 2012 has already had its defects fixed; one handed over last year has not. Knowing which one you live in changes what we look for first.",
      "The stock is mostly two-storey terraces and cluster homes with two or three units, built to a consistent standard and sold to families moving out from the city. Because the estates are gated, every visit starts at a boom gate with a name on a list.",
      "The recurring problems are the ones that come with fast construction: drains with minimal fall, flare joints that were never leak-tested, and outdoor units mounted hard against a wall so that nobody can reach the coil face. None of them are expensive to fix early and all of them are expensive to find late.",
    ],
    ms: [
      "Denai Alam dibina berperingkat di sepanjang Koridor Guthrie, dan peringkatnya masih penting. Rumah yang diserahkan pada 2012 sudah dibaiki kecacatannya; yang diserahkan tahun lalu belum. Mengetahui yang mana anda diami mengubah apa yang kami cari dahulu.",
      "Stoknya kebanyakannya teres dua tingkat dan rumah kluster dengan dua atau tiga unit, dibina mengikut standard yang konsisten dan dijual kepada keluarga yang berpindah keluar dari bandar. Kerana estetnya berpagar, setiap lawatan bermula di palang dengan nama dalam senarai.",
      "Masalah berulang ialah yang datang dengan pembinaan pantas: saliran dengan kecerunan minimum, sambungan flare yang tidak pernah diuji kebocoran, dan unit luar dipasang rapat ke dinding sehingga tiada siapa dapat mencapai muka gegelung. Semuanya murah dibaiki awal dan mahal ditemui lewat.",
    ],
    zh: [
      "德乃阿南沿着 Guthrie 走廊分期建成，而「第几期」仍然重要。2012 年交屋的房子，瑕疵已经修过了；去年交屋的还没有。知道自己住哪一期，会改变我们先查什么。",
      "房子多是两层排屋与围篱式住宅，配两三台机，标准统一，卖给从市区搬出来的家庭。因为是围篱社区，每一趟都从栏杆和名单上的名字开始。",
      "反复出现的，都是赶工带出来的问题：排水坡度极小、喇叭口从没试漏、室外机贴墙装到没人够得着盘管表面。这些早修都便宜，晚发现都贵。",
    ],
  },
  buildings: {
    en: [
      "Two-storey terraces from the earlier phases, now past their defect period",
      "Newer cluster homes and terraces still inside the defect period",
      "Low-rise apartment blocks near the township entrance",
      "Shophouses on the main spine with clinics and eateries",
      "School and surau buildings with cassette units",
    ],
    ms: [
      "Teres dua tingkat dari fasa awal, kini melepasi tempoh kecacatan",
      "Rumah kluster dan teres baharu yang masih dalam tempoh kecacatan",
      "Blok apartmen rendah berhampiran pintu masuk bandar",
      "Lot kedai di tulang belakang utama dengan klinik dan kedai makan",
      "Bangunan sekolah dan surau dengan unit kaset",
    ],
    zh: [
      "早期阶段的两层排屋，已过缺陷保修期",
      "仍在缺陷保修期内的新围篱式住宅与排屋",
      "城镇入口附近的低层公寓",
      "主轴上店屋，诊所与食店",
      "学校与祈祷室建筑，用嵌入式机组",
    ],
  },
  localIssues: {
    en: [
      {
        title: "New houses, minimal drain fall",
        body: "In the latest phases the commonest defect is a condensate drain laid almost flat to reach the stack quickly. It works until the first hot month. Reported inside the defect period, the builder fixes it; reported in year three, you pay for it.",
      },
      {
        title: "Condensers set hard against a wall",
        body: "Fitting the outdoor unit tight to the wall looks neat and leaves no room to clean the coil face. The unit loses capacity slowly, and nobody notices until the summer it cannot keep up. A bracket extension is a small job that pays for itself.",
      },
      {
        title: "Gated access and empty weekdays",
        body: "Guard registration plus a commuter household means the practical slots are early morning and weekends. Those are the first to go, so booking a few days ahead matters more here than in an open neighbourhood.",
      },
    ],
    ms: [
      {
        title: "Rumah baharu, kecerunan saliran minimum",
        body: "Dalam fasa terkini, kecacatan paling biasa ialah saliran kondensat yang hampir rata untuk cepat sampai ke stok. Ia berfungsi sehingga bulan panas pertama. Dilaporkan dalam tempoh kecacatan, pemaju membaikinya; dilaporkan pada tahun ketiga, anda membayarnya.",
      },
      {
        title: "Kondenser rapat ke dinding",
        body: "Memasang unit luar rapat ke dinding kelihatan kemas dan tidak meninggalkan ruang untuk mencuci muka gegelung. Unit kehilangan kapasiti perlahan-lahan, dan tiada siapa perasan sehingga musim panas ia tidak mampu. Sambungan pendakap ialah kerja kecil yang membayar dirinya.",
      },
      {
        title: "Akses berpagar dan hari bekerja yang kosong",
        body: "Pendaftaran pengawal ditambah isi rumah penumpang bermakna slot praktikal ialah awal pagi dan hujung minggu. Itu yang habis dahulu, jadi menempah beberapa hari lebih awal lebih penting di sini daripada di kejiranan terbuka.",
      },
    ],
    zh: [
      {
        title: "新房，排水坡度极小",
        body: "最新几期最常见的瑕疵是冷凝水排水为了快点接到立管而做得几乎水平。能用，直到第一个热月。在缺陷保修期内报，发展商修；第三年才报，您自己付。",
      },
      {
        title: "贴墙装的冷凝器",
        body: "室外机贴墙装看起来整齐，却完全没留出清洗盘管表面的空间。冷量慢慢掉，没人发现，直到某个夏天它跟不上了。把支架往外延一点，是小工程、自己回本。",
      },
      {
        title: "围篱进出与空荡的工作日",
        body: "保安登记加上通勤家庭，实际能用的时段就是清早和周末。那些最先被订走，所以提前几天预约，在这里比在开放社区更要紧。",
      },
    ],
  },
  access: {
    en: [
      "Guard booms need your unit number, our vehicle plate and sometimes the resident's phone confirmation.",
      "Rear lanes are shared between rows; park where directed rather than blocking a gate.",
      "Newer phases may still have builder access rules in place — check with the management office first.",
      "Weekday daytime the houses are empty; early and weekend slots book first.",
    ],
    ms: [
      "Palang pengawal memerlukan nombor unit anda, plat kenderaan kami dan kadang-kadang pengesahan telefon penduduk.",
      "Lorong belakang dikongsi antara deretan; parkir di tempat yang diarahkan dan bukan menyekat pintu.",
      "Fasa baharu mungkin masih mempunyai peraturan akses pemaju — semak dengan pejabat pengurusan dahulu.",
      "Siang hari bekerja rumah kosong; slot awal dan hujung minggu cepat ditempah.",
    ],
    zh: [
      "保安栏杆要单位号码、我们的车牌，有时还要住户电话确认。",
      "后巷两条排共用；照指示停车，别堵门。",
      "新阶段可能还有发展商的进出规定 —— 先问管理处。",
      "工作日白天家里没人；清早与周末时段最先被订走。",
    ],
  },
  faqs: {
    en: [
      {
        question: "My house is still under the developer's defect period. Should you fix the drain or should they?",
        answer:
          "Report it to them first, then let us document it. If the drain has no fall and the house is inside the defect period, that is the builder's work and you should not be paying for it. We photograph, measure and put it in writing so the claim stands.",
      },
      {
        question: "Can the outdoor unit be moved further from the wall?",
        answer:
          "Usually yes, with a bracket extension or a wall-mount frame. It gives the coil room to breathe and makes future washes possible without leaning out. It is a small job compared with the capacity it recovers, and it needs the management office's approval on most blocks here.",
      },
    ],
    ms: [
      {
        question: "Rumah saya masih dalam tempoh kecacatan pemaju. Patutkah anda baiki saliran atau mereka?",
        answer:
          "Laporkan kepada mereka dahulu, kemudian biarkan kami mendokumenkannya. Jika saliran tiada kecerunan dan rumah masih dalam tempoh kecacatan, itu kerja pemaju dan anda tidak sepatutnya membayarnya. Kami bergambar, mengukur dan menulisnya supaya tuntutan itu kukuh.",
      },
      {
        question: "Bolehkah unit luar dialihkan lebih jauh dari dinding?",
        answer:
          "Biasanya boleh, dengan sambungan pendakap atau rangka dinding. Ia memberi gegelung ruang bernafas dan menjadikan cucian akan datang mungkin tanpa menjenguk keluar. Ia kerja kecil berbanding kapasiti yang dipulihkan, dan ia memerlukan kelulusan pejabat pengurusan pada kebanyakan blok di sini.",
      },
    ],
    zh: [
      {
        question: "我的房子还在发展商缺陷保修期，排水该谁修？",
        answer:
          "先向他们报备，再让我们出文件。排水没有坡度、房子还在保修期内，那是发展商的活，不该由您付钱。我们拍照、量数据、写成记录，索赔才站得住。",
      },
      {
        question: "室外机能挪得离墙远一点吗？",
        answer:
          "通常可以，用加长支架或墙面框架。这样盘管有空间呼吸，以后清洗也不用探身出去。跟它换回的冷量相比，这是个很小的工程，但在这里多数楼栋都需要管理处批准。",
      },
    ],
  },
  nearby: ["bukit-jelutong", "setia-alam", "sungai-buloh", "shah-alam", "bandar-sri-damansara"],
  postcodes: ["40160"],
  confirmed: true,
};
