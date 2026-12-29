import type { Faq } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n/config";

/**
 * Topic pages carried a list of posts and nothing else: a label as the h1, a
 * one-line blurb, and 250–660 words of excerpts. That is a category archive,
 * not a page anyone lands on from a search result.
 *
 * Each topic here gets a short intro that says what belongs in it and to whom,
 * plus three questions a reader actually asks while deciding what to do. The
 * text is topic-specific: nothing in this file can be swapped onto another
 * topic without becoming wrong.
 */
export interface BlogCategoryCopy {
  intro: Record<Locale, string[]>;
  faqs: Record<Locale, Faq[]>;
  /** Optional: what the reader will actually find in this topic, six lines. */
  scope?: Record<Locale, { title: string; items: string[] }>;
}

export const blogCategoryCopy: Record<string, BlogCategoryCopy> = {
  maintenance: {
    intro: {
      en: [
        "Heat and humidity mean an air-cond in Malaysia collects mould faster than the same machine almost anywhere else it is sold. A unit that still blows cold can be losing a third of its capacity to a fouled coil and a furred blower wheel.",
        "These guides cover what a wash actually does, how often a unit in this climate really needs one, and which steps of a service are cosmetic.",
      ],
      ms: [
        "Panas dan kelembapan bermakna aircond di Malaysia mengumpul kulat lebih cepat daripada mesin yang sama di hampir mana-mana tempat lain ia dijual. Unit yang masih bertiup sejuk boleh kehilangan sepertiga kapasitinya akibat gegelung kotor dan roda blower berkerak.",
        "Panduan ini menerangkan apa yang sebenarnya dilakukan oleh cucian, berapa kerap unit di iklim ini benar-benar memerlukannya, dan langkah mana dalam servis yang hanya kosmetik.",
      ],
      zh: [
        "又热又潮，同一台机器放在马来西亚，积霉的速度几乎比别处都快。还在吹冷风的机器，盘管脏了、风轮结了垢，冷量可能已经少掉三分之一。",
        "这几篇讲清洗到底做了什么、这种气候下一台机器多久真的需要一次，以及一次保养里哪些步骤只是做样子。",
      ],
    },
    faqs: {
      en: [
        {
          question: "How often should an air-cond be serviced in Malaysia?",
          answer:
            "Every three to four months for a bedroom unit in daily use, and every two to three months for a shop, restaurant or office running twelve hours a day. Stretching it further costs more in electricity than the service would have cost.",
        },
        {
          question: "What should a chemical wash include?",
          answer:
            "Coil cleaned, blower wheel removed and washed, drain pan and drain line flushed, filter washed, and the unit pressure-tested afterwards. A wash that leaves the blower wheel in place is a rinse, not a chemical wash.",
        },
        {
          question: "Is a general service enough?",
          answer:
            "If the coil is already fouled, no. A general service keeps a clean unit clean; it will not lift the mould and scale that a chemical wash removes, and paying for both in the wrong order is how the bill doubles.",
        },
      ],
      ms: [
        {
          question: "Berapa kerap aircond perlu diservis di Malaysia?",
          answer:
            "Setiap tiga hingga empat bulan untuk unit bilik tidur yang digunakan setiap hari, dan setiap dua hingga tiga bulan untuk kedai, restoran atau pejabat yang beroperasi dua belas jam sehari. Melanjutkan tempoh itu menelan kos elektrik lebih besar daripada kos servis itu sendiri.",
        },
        {
          question: "Apa yang perlu termasuk dalam cucian kimia?",
          answer:
            "Gegelung dibersihkan, roda blower ditanggalkan dan dicuci, dulang dan paip saliran dibilas, penapis dicuci, dan unit diuji tekanan selepas itu. Cucian yang membiarkan roda blower di tempatnya hanyalah bilasan.",
        },
        {
          question: "Adakah servis biasa sudah cukup?",
          answer:
            "Jika gegelung sudah kotor, tidak. Servis biasa mengekalkan unit yang bersih; ia tidak mengangkat kulat dan kerak yang dibuang oleh cucian kimia, dan membayar kedua-duanya mengikut urutan salah itulah cara bil berganda.",
        },
      ],
      zh: [
        {
          question: "在马来西亚，空调多久保养一次？",
          answer:
            "每天使用的卧室机三到四个月一次；一天开十二小时的店铺、餐厅或办公室两到三个月一次。再往后拖，多付的电费比一次保养还贵。",
        },
        {
          question: "化学清洗应该包含什么？",
          answer:
            "盘管清洗、风轮拆下清洗、接水盘与排水管冲通、滤网清洗，之后做压力测试。风轮不拆的所谓化学清洗只是冲一冲。",
        },
        {
          question: "普通保养够不够？",
          answer:
            "盘管已经脏了就不够。普通保养是让干净的机器保持干净；它带不走化学清洗才去掉的霉和垢，顺序错了分两次付钱，账单就是这样翻倍的。",
        },
      ],
    },
  },

  troubleshooting: {
    intro: {
      en: [
        "A unit that runs but does not cool is usually one of seven things, and most of them can be narrowed down before anyone is booked. The light pattern, the noise and whether the outdoor unit is running all point somewhere specific.",
        "These pages explain the symptoms, the codes worth reading, and the point at which a repair stops being worth the money.",
      ],
      ms: [
        "Unit yang hidup tetapi tidak sejuk biasanya salah satu daripada tujuh perkara, dan kebanyakannya boleh disempitkan sebelum sesiapa ditempah. Corak lampu, bunyi, dan sama ada unit luar berjalan semuanya menunjuk ke arah tertentu.",
        "Halaman ini menerangkan gejala, kod yang wajar dibaca, dan titik di mana pembaikan tidak lagi berbaloi dengan wangnya.",
      ],
      zh: [
        "会转但不冷的机器，通常是七种原因之一，而且大多数在预约之前就能缩小范围。灯的闪法、声音、室外机有没有在跑，都指向具体的地方。",
        "这几篇讲症状、值得读出来的故障码，以及修到哪一步就不值得再花钱。",
      ],
    },
    faqs: {
      en: [
        {
          question: "What does a blinking timer light mean?",
          answer:
            "On most inverter splits it is a stored fault code, not a timer setting. Count the blinks or photograph the code and it can be read against the brand's table before the visit, which is often what decides whether it is a sensor or a board.",
        },
        {
          question: "Can I keep using a unit that is leaking water?",
          answer:
            "Short term, with a bucket, but the water comes from a blocked drain or a frozen coil and both get worse. Continuing to run it risks water in the ceiling and a wet wall, which costs more than the drain clearing would have.",
        },
        {
          question: "When is a repair not worth it?",
          answer:
            "When the compressor or the inverter board has failed on a unit past eight years, the bill is usually about half the price of a new unit. We give both figures and the reasoning rather than choosing for you.",
        },
      ],
      ms: [
        {
          question: "Apa maksud lampu pemasa berkelip?",
          answer:
            "Pada kebanyakan split inverter ia kod kerosakan tersimpan, bukan tetapan pemasa. Kira bilangan kelip atau ambil gambar kod itu dan ia boleh dibaca dengan jadual jenama sebelum lawatan — selalunya itulah yang menentukan sama ada sensor atau papan.",
        },
        {
          question: "Bolehkah saya terus menggunakan unit yang bocor air?",
          answer:
            "Jangka pendek, dengan baldi, tetapi air itu datang dari saliran tersumbat atau gegelung beku dan kedua-duanya bertambah buruk. Meneruskannya berisiko air di siling dan dinding basah, yang lebih mahal daripada kerja membersihkan saliran.",
        },
        {
          question: "Bila pembaikan tidak lagi berbaloi?",
          answer:
            "Apabila kompresor atau papan inverter gagal pada unit melebihi lapan tahun, bilnya biasanya kira-kira separuh harga unit baharu. Kami beri kedua-dua angka dan alasannya, bukan memilih untuk anda.",
        },
      ],
      zh: [
        {
          question: "定时灯一直闪是什么意思？",
          answer:
            "多数变频机上是存起来的故障码，不是定时设定。数一数闪几下，或把码拍下来，上门前就能对照品牌表读出含义 —— 往往就凭这一步分清是传感器还是电路板。",
        },
        {
          question: "漏水还能继续开吗？",
          answer:
            "短期放个桶可以，但水来自排水堵塞或盘管结冰，两样都会越来越糟。继续开有把水漏进天花、泡湿墙面的风险，那比通一次排水贵得多。",
        },
        {
          question: "什么时候不值得修？",
          answer:
            "用超过八年的机器，压缩机或变频板坏了，费用通常是新机的一半左右。我们会把两个数字和理由都给出来，不替您决定。",
        },
      ],
    },
  },

  guides: {
    intro: {
      en: [
        "The decisions made in one afternoon — capacity, pipe route, where the outdoor unit sits — set the next ten years of running cost and repairs. A unit that is slightly too small, or a drain with no fall, keeps charging you long after the invoice is paid.",
        "These guides are written from the jobs where that choice went wrong, and from what it cost to put right.",
      ],
      ms: [
        "Keputusan yang dibuat dalam satu petang — kapasiti, laluan paip, lokasi unit luar — menentukan kos operasi dan pembaikan sepuluh tahun akan datang. Unit yang sedikit terlalu kecil, atau saliran tanpa kecerunan, terus menagih anda lama selepas invois dijelaskan.",
        "Panduan ini ditulis daripada kerja-kerja di mana pilihan itu tersilap, dan berapa kos untuk membetulkannya.",
      ],
      zh: [
        "一个下午定下的事 —— 匹数、管线路由、室外机位置 —— 决定接下来十年的电费与维修。匹数略小一点，或排水没有坡度，付完账单之后它还在继续跟您收钱。",
        "这些指南是从选错了的那些工程里写出来的，也写了纠正它要多少钱。",
      ],
    },
    faqs: {
      en: [
        {
          question: "How do I size a unit for a room?",
          answer:
            "Roughly 1.0 HP for a standard bedroom, 1.5 HP where afternoon sun comes through the window, and 2.0–2.5 HP for a living room. Ceiling height and glass area matter as much as floor area.",
        },
        {
          question: "Wall-mounted or ceiling cassette?",
          answer:
            "Wall-mounted unless the room is a shop, office or hall with a plaster ceiling. Cassettes cool more evenly and sit flush in a ceiling, but the ceiling work is a separate cost that a wall unit never needs.",
        },
        {
          question: "Does where the outdoor unit goes matter?",
          answer:
            "More than most people expect. Shade, airflow and pipe length decide how hard the compressor works, and copper beyond the allowance in each job is charged per foot at a published rate.",
        },
      ],
      ms: [
        {
          question: "Bagaimana menentukan saiz unit untuk bilik?",
          answer:
            "Kira-kira 1.0 HP untuk bilik tidur standard, 1.5 HP jika matahari petang masuk melalui tingkap, dan 2.0–2.5 HP untuk ruang tamu. Ketinggian siling dan luas kaca sama penting dengan luas lantai.",
        },
        {
          question: "Unit dinding atau cassette siling?",
          answer:
            "Unit dinding kecuali ruang itu kedai, pejabat atau dewan dengan siling plaster. Cassette menyejukkan lebih sekata dan kemas pada siling, tetapi kerja siling ialah kos berasingan yang tidak diperlukan oleh unit dinding.",
        },
        {
          question: "Adakah lokasi unit luar penting?",
          answer:
            "Lebih daripada yang disangka. Teduhan, aliran udara dan panjang paip menentukan betapa kuat kompresor bekerja, dan tembaga melebihi elaun setiap kerja dicaj sekaki pada kadar diterbitkan.",
        },
      ],
      zh: [
        {
          question: "房间的匹数怎么定？",
          answer:
            "标准卧室大约 1.0 匹；下午西晒进屋的窗边 1.5 匹；客厅 2.0–2.5 匹。层高与玻璃面积和地面积一样重要。",
        },
        {
          question: "壁挂机还是天花卡式机？",
          answer:
            "除非是店铺、办公室或石膏天花的厅堂，否则用壁挂机。卡式机吹得更均匀、嵌在天花上也更整齐，但天花工程是另外一笔费用，壁挂机从来不需要。",
        },
        {
          question: "室外机装在哪里要紧吗？",
          answer:
            "比多数人以为的更要紧。遮阴、通风与管长决定压缩机多费力，超出每项工作配额的铜管按公布价按尺另计。",
        },
      ],
    },
  },

  pricing: {
    intro: {
      en: [
        "Every figure on this site comes from one price list: per unit, per capacity, agreed before the work starts. That is why a 1.5 HP chemical wash costs the same in Mont Kiara as it does in Klang, and why the number on the quotation is the number on the invoice.",
        "These pages explain the published rates, the allowances built into each one, and which extras are charged at a published price rather than invented on site.",
        "One thing this topic refuses to do is quote a range. A range is what a contractor writes when the price depends on how the visit goes, and it is why two neighbours with the same 1.5 HP unit can be charged differently for the same job. Every figure here is a single number attached to a capacity band and a job type, and the extras that could move it are listed with their own published price before anyone picks up a spanner.",
      ],
      ms: [
        "Setiap angka di laman ini datang daripada satu senarai harga: setiap unit, setiap kapasiti, dipersetujui sebelum kerja bermula. Sebab itu cucian kimia 1.5 HP berharga sama di Mont Kiara dan di Klang, dan sebab itu angka pada sebut harga ialah angka pada invois.",
        "Halaman ini menerangkan kadar diterbitkan, elaun yang terbina dalam setiap satu, dan lebihan mana yang dicaj pada harga diterbitkan dan bukan dicipta di tapak.",
        "Satu perkara yang topik ini enggan lakukan ialah menyebut julat harga. Julat ialah apa yang ditulis kontraktor bila harga bergantung pada bagaimana lawatan berjalan, dan sebab itu dua jiran dengan unit 1.5 HP yang sama boleh dicaj berbeza untuk kerja yang sama. Setiap angka di sini ialah satu nombor yang terikat pada kelas kapasiti dan jenis kerja, dan lebihan yang boleh mengubahnya disenaraikan dengan harga diterbitkannya sendiri sebelum sesiapa mengangkat sepana.",
      ],
      zh: [
        "本站每一个数字都来自同一份价目表：按台、按匹数，开工前讲定。所以 1.5 匹化学清洗在满家乐和在巴生是同一个价钱，所以报价单上的数字就是发票上的数字。",
        "这几页讲公布的价格、每一项里已经包含的配额，以及哪些超出部分是按公布价收、而不是现场随口开价。",
        "这个专题坚持不给区间价。区间价是承包方在「看现场再说」时写的，也是为什么同样一台 1.5 匹，隔壁两家能被收出两个价。这里的每个数字都钉在一个冷量档和一种工程上；会动到数字的超出部分，在有人动手之前就按公布价一条条列清楚。",
      ],
    },
    scope: {
      en: {
        title: "What a reader gets from these pricing guides",
        items: [
          "The published rate for every capacity band, wall-mounted and cassette, in one table with no asterisks",
          "Which extras are charged at a published figure and which are simply not done",
          "How the bulk tiers are applied — 5% at five units, up to 25% at a hundred",
          "Why an address and a brand never change the figure, and what actually does",
          "What a quotation states before work starts, so the invoice cannot surprise you",
          "The difference between a service, a chemical wash and an overhaul, priced as three separate jobs",
        ],
      },
      ms: {
        title: "Apa yang pembaca dapat daripada panduan harga ini",
        items: [
          "Kadar diterbitkan bagi setiap kelas kapasiti, dinding dan cassette, dalam satu jadual tanpa nota kaki",
          "Lebihan mana yang dicaj pada angka diterbitkan dan mana yang langsung tidak dibuat",
          "Bagaimana lapisan pukal dikenakan — 5% pada lima unit, sehingga 25% pada seratus",
          "Mengapa alamat dan jenama tidak pernah mengubah angka, dan apa yang sebenarnya mengubahnya",
          "Apa yang dinyatakan dalam sebut harga sebelum kerja bermula, supaya invois tidak mengejutkan",
          "Perbezaan antara servis, cuci kimia dan overhaul, yang disebut sebagai tiga kerja berasingan",
        ],
      },
      zh: {
        title: "这些价格文章能读到什么",
        items: [
          "每个冷量档、壁挂与卡式的公布价，一张表看完，不带星号",
          "哪些超出部分按公布价收，哪些我们根本不做",
          "批量档位怎么套 —— 五台 5%，一百台到 25%",
          "为什么地址和牌子改不了数字，真正改数字的是什么",
          "开工前报价单上会写清什么，发票才不会变脸",
          "普通保养、化学清洗与翻修的区别，按三件不同的工程各报各的价",
        ],
      },
    },
    faqs: {
      en: [
        {
          question: "Are your prices fixed before the work starts?",
          answer:
            "Yes. The price list is per unit and per capacity, so a 1.5 HP chemical wash is one figure wherever the unit is. Anything beyond the allowance is quoted at the published rate and agreed before the work continues.",
        },
        {
          question: "Why is a chemical wash more than a general service?",
          answer:
            "It takes longer, uses chemicals and needs the blower wheel removed. A general service is a clean and a check; a chemical wash removes what has bonded to the coil, which a rinse cannot shift.",
        },
        {
          question: "What is never included in the price?",
          answer:
            "Copper, drain pipe and brackets beyond the allowance in each job, and any part that has to be replaced. Each is quoted from the published rate and agreed before anything is added to the bill.",
        },
        {
          question: "Can you price a job from a photo?",
          answer:
            "For a normal service or a chemical wash on a wall-mounted unit, yes — the price depends on capacity and unit type, and both are visible on the indoor unit's label. For a cassette in a finished ceiling, or anything already dripping or tripping, a photo cannot show the access or the fault, so the visit is quoted after a look and the diagnosis is written down before work starts.",
        },
      ],
      ms: [
        {
          question: "Adakah harga anda tetap sebelum kerja bermula?",
          answer:
            "Ya. Senarai harga adalah setiap unit dan setiap kapasiti, jadi cucian kimia 1.5 HP ialah satu angka di mana-mana unit itu berada. Apa-apa melebihi elaun disebut harga pada kadar diterbitkan dan dipersetujui sebelum kerja diteruskan.",
        },
        {
          question: "Mengapa cucian kimia lebih mahal daripada servis biasa?",
          answer:
            "Ia mengambil masa lebih lama, menggunakan bahan kimia dan memerlukan roda blower ditanggalkan. Servis biasa ialah cucian dan pemeriksaan; cucian kimia membuang yang sudah melekat pada gegelung, yang tidak dapat dibuang oleh bilasan.",
        },
        {
          question: "Apa yang tidak pernah termasuk dalam harga?",
          answer:
            "Tembaga, paip saliran dan braket melebihi elaun setiap kerja, serta mana-mana alat ganti yang perlu diganti. Setiap satu disebut harga pada kadar diterbitkan dan dipersetujui sebelum ia ditambah ke bil.",
        },
        {
          question: "Bolehkah anda menetapkan harga kerja daripada foto?",
          answer:
            "Untuk servis biasa atau cucian kimia pada unit dinding, boleh — harga bergantung pada kapasiti dan jenis unit, dan kedua-duanya kelihatan pada label unit dalam. Untuk cassette dalam siling yang sudah siap, atau apa-apa yang sudah menitis atau trip, foto tidak dapat menunjukkan akses atau kerosakan, jadi lawatan disebut harga selepas ditinjau dan diagnosis ditulis sebelum kerja bermula.",
        },
      ],
      zh: [
        {
          question: "开工前价格是固定的吗？",
          answer:
            "是。价目表按台、按匹数，所以 1.5 匹化学清洗在哪里都是同一个数字。超出配额的部分按公布价先报，谈定之后再继续施工。",
        },
        {
          question: "为什么化学清洗比普通保养贵？",
          answer:
            "时间更长、要用药剂、风轮要拆。普通保养是清洗加检查；化学清洗去掉的是已经咬在盘管上的东西，冲是冲不掉的。",
        },
        {
          question: "哪些永远不含在价格里？",
          answer:
            "每项工作配额以外的铜管、排水管与挂架，以及任何需要更换的零件。每一笔都按公布价另报，加进账单之前先谈定。",
        },
        {
          question: "只看照片能报价吗？",
          answer:
            "壁挂机的普通保养或化学清洗可以 —— 价格看冷量和机型，两个都在室内机标签上。已经做好的天花里的天花机、或者已经在滴水跳电的，照片看不出进出条件，也看不出故障，所以先看现场再报，而且诊断要在开工前写下来。",
        },
      ],
    },
  },

  energy: {
    intro: {
      en: [
        "A 1.0 HP inverter unit in Kuala Lumpur runs on a few sen an hour. The same unit with a fouled coil, a blocked filter and a setpoint of 22°C can cost several times that, and the bill is blamed on the tariff rather than the machine.",
        "These pages separate the changes that actually move the bill from the ones that only feel as though they should.",
        "The numbers in these guides come from nameplate ratings, published tariffs and measurements taken on site, in that order — not from a manufacturer's marketing claim about saving up to some percentage. Where a figure depends on how a room is used, the guide says so and gives both cases, because a bedroom that runs eight hours and a shop-lot that runs twelve have almost nothing in common once the compressor starts cycling.",
      ],
      ms: [
        "Unit inverter 1.0 HP di Kuala Lumpur berjalan dengan beberapa sen sejam. Unit yang sama dengan gegelung kotor, penapis tersumbat dan suhu 22°C boleh menelan beberapa kali ganda, dan bil itu disalahkan pada tarif dan bukan pada mesin.",
        "Halaman ini memisahkan perubahan yang benar-benar mengubah bil daripada yang hanya terasa sepatutnya.",
        "Angka dalam panduan ini datang daripada plat nama, tarif diterbitkan dan ukuran di tapak, mengikut urutan itu — bukan daripada dakwaan pemasaran pengeluar tentang penjimatan sehingga sesuatu peratus. Di mana angka bergantung pada cara bilik digunakan, panduan menyatakannya dan memberi kedua-dua kes, kerana bilik tidur yang berjalan lapan jam dan kedai yang berjalan dua belas jam hampir tiada persamaan sebaik kompresor mula berbasikal.",
      ],
      zh: [
        "吉隆坡一台 1.0 匹变频机一小时只花几分钱。同一台机器，盘管脏了、滤网堵了、温度设在 22°C，可以贵上好几倍 —— 而账单往往被怪到电价头上，不是机器。",
        "这几页把真正能改变电费的做法，和只是感觉应该有用的做法分开。",
        "这些文章里的数字，来源顺序是：铭牌、公布电价、现场实测 —— 不是厂家「最高可省多少百分比」的广告话。凡是要看房间怎么用的数字，文章会把两种情况都写出来：卧室开八小时，店铺开十二小时，压缩机一开始循环，两台机器就几乎没有共同点。",
      ],
    },
    scope: {
      en: {
        title: "What these energy guides measure",
        items: [
          "What a single split actually draws per hour at each capacity band, from the nameplate rather than a guess",
          "Why an inverter saves money in a bedroom and much less in a hall that runs all day",
          "The set-point that costs the most — and why 16°C cools no faster than 24°C",
          "How a fouled coil quietly adds to the bill before anyone notices the room is warm",
          "What a dirty outdoor coil does to consumption in a service yard with no airflow",
          "Which habits change a bill more than a new unit does, ranked in ringgit",
        ],
      },
      ms: {
        title: "Apa yang diukur oleh panduan tenaga ini",
        items: [
          "Berapa yang ditarik oleh satu split setiap jam pada setiap kelas kapasiti, daripada plat nama dan bukan tekaan",
          "Mengapa inverter menjimatkan di bilik tidur dan jauh kurang di dewan yang berjalan sepanjang hari",
          "Tetapan suhu yang paling mahal — dan mengapa 16°C tidak menyejukkan lebih cepat daripada 24°C",
          "Bagaimana gegelung kotor menambah bil secara senyap sebelum sesiapa perasan bilik sudah panas",
          "Apa yang dilakukan gegelung luar yang kotor terhadap penggunaan di laman servis tanpa aliran udara",
          "Tabiat mana yang mengubah bil lebih daripada unit baharu, disusun mengikut ringgit",
        ],
      },
      zh: {
        title: "这些省电文章量的是什么",
        items: [
          "每个冷量档的壁挂机每小时实际耗电，看铭牌，不靠估",
          "为什么变频在卧室省钱，在大厅整天开着就没那么省",
          "最贵的那个设定温度 —— 以及为什么 16°C 并不比 24°C 凉得快",
          "盘管脏了，账单是先悄悄涨上去的，等有人觉得热已经晚了",
          "室外盘管脏、维修天井又没有风，耗电会变成什么样",
          "哪些习惯比换新机更能改账单，按马币排给你看",
        ],
      },
    },
    faqs: {
      en: [
        {
          question: "What temperature should I set?",
          answer:
            "24°C is the usual compromise. Each degree lower adds roughly 5–8% to the running cost, and once humidity is handled the room rarely feels better for it.",
        },
        {
          question: "Does servicing really lower the bill?",
          answer:
            "Yes. A fouled evaporator coil cuts capacity, so the compressor runs longer to reach the same setpoint. A clean coil delivers the same cooling in less compressor time, which is where the saving comes from.",
        },
        {
          question: "Is an inverter unit cheaper to run?",
          answer:
            "In a room cooled for hours at a stretch, yes. For twenty minutes a day the saving is small enough that the purchase price and the correct capacity matter more than the efficiency label.",
        },
        {
          question: "Will a new inverter unit pay for itself?",
          answer:
            "Only if the old unit is genuinely inefficient and the room is used for long hours. A 1.0 HP non-inverter in a bedroom that runs eight hours a night can be cheaper to keep than to replace, particularly once installation, bracket and piping are counted. The guides in this topic show the arithmetic for both cases rather than assuming the newer machine always wins.",
        },
      ],
      ms: [
        {
          question: "Suhu berapa yang patut saya tetapkan?",
          answer:
            "24°C ialah tolak ansur biasa. Setiap darjah lebih rendah menambah kira-kira 5–8% kepada kos operasi, dan setelah kelembapan dikawal bilik jarang terasa lebih baik kerananya.",
        },
        {
          question: "Adakah servis benar-benar menurunkan bil?",
          answer:
            "Ya. Gegelung penyejat yang kotor mengurangkan kapasiti, jadi kompresor berjalan lebih lama untuk mencapai suhu yang sama. Gegelung bersih memberi penyejukan sama dengan masa kompresor lebih pendek — di situlah penjimatannya.",
        },
        {
          question: "Adakah unit inverter lebih murah digunakan?",
          answer:
            "Di ruang yang disejukkan berjam-jam, ya. Untuk dua puluh minit sehari penjimatannya cukup kecil sehingga harga belian dan kapasiti yang betul lebih penting daripada label kecekapan.",
        },
        {
          question: "Adakah unit inverter baharu akan membayar balik kosnya?",
          answer:
            "Hanya jika unit lama benar-benar tidak cekap dan bilik digunakan untuk jam yang panjang. Unit bukan inverter 1.0 HP di bilik tidur yang berjalan lapan jam semalam boleh lebih murah dikekalkan daripada diganti, terutamanya apabila pemasangan, braket dan paip dikira. Panduan dalam topik ini menunjukkan kiraannya untuk kedua-dua kes, bukan menganggap mesin baharu sentiasa menang.",
        },
      ],
      zh: [
        {
          question: "温度应该设多少？",
          answer:
            "24°C 是常见的折中。每低一度，运行成本大约多 5–8%；而湿度处理好之后，房间很少真的因为那几度更舒服。",
        },
        {
          question: "保养真的能省电吗？",
          answer:
            "能。蒸发器盘管脏了冷量下降，压缩机要跑更久才到同一个温度。盘管干净，同样的冷量用更短的压缩机时间 —— 省下来的就是这里。",
        },
        {
          question: "变频机真的更省电吗？",
          answer:
            "一次开好几个小时的空间，是。一天只开二十分钟，省下的钱小到不如先看购机价和匹数选对没选对。",
        },
        {
          question: "换新变频机，省下的电费够回本吗？",
          answer:
            "只有当旧机真的效率低、而且房间每天开很久的时候才够。卧室里一台 1.0 匹定频机，每晚开八小时，留着往往比换掉便宜 —— 尤其把安装、挂架、铜管都算进去。这个专题的文章把两种情况都算给你看，不假定新机一定赢。",
        },
      ],
    },
  },

  technical: {
    intro: {
      en: [
        "R32, R410A, superheat, suction pressure — the vocabulary of the trade, explained for the person paying for it. None of it is secret; most of it is on the nameplate of the outdoor unit.",
        "These pages are for readers who want to know what the technician is looking at, why the reading matters, and when a number is being used to sell something rather than diagnose it.",
        "Nothing here is written to make a repair sound difficult enough to need us, and nothing is written to make it sound easy enough to try at home. A guide that names a part also says how it was proved faulty, which instrument proved it and what a false reading looks like — because the expensive mistakes on split systems are usually made by replacing the part that was suspected rather than the one that was measured.",
      ],
      ms: [
        "R32, R410A, superheat, tekanan sedutan — istilah dalam bidang ini, diterangkan untuk orang yang membayarnya. Tiada satu pun rahsia; kebanyakannya tertulis pada plat nama unit luar.",
        "Halaman ini untuk pembaca yang ingin tahu apa yang dilihat oleh juruteknik, mengapa bacaan itu penting, dan bila sesuatu angka digunakan untuk menjual dan bukan untuk mendiagnosis.",
        "Tiada apa di sini ditulis untuk menjadikan pembaikan kelihatan cukup sukar sehingga perlu kami, dan tiada apa ditulis supaya kelihatan cukup mudah untuk dicuba di rumah. Panduan yang menamakan alat ganti juga menyatakan bagaimana ia dibuktikan rosak, alat mana yang membuktikannya dan bagaimana bacaan palsu kelihatan — kerana kesilapan mahal pada sistem split biasanya berlaku dengan menukar alat yang disyaki, bukan yang diukur.",
      ],
      zh: [
        "R32、R410A、过热度、回气压力 —— 行内话，讲给付钱的人听。这些都不是秘密，大部分就写在室外机的铭牌上。",
        "这几篇写给想知道师傅在看什么、那个读数为什么重要，以及什么时候一个数字是用来卖东西而不是用来查故障的读者。",
        "这里没有一段是为了把维修写得难到非找我们不可，也没有一段是为了写得简单到可以自己在家试。凡是点名某个零件的文章，都会说清它怎么被证明坏了、用哪件仪器证明、读数假的时候长什么样 —— 分体机最贵的错误，通常是换掉了「怀疑的」那个零件，而不是「量出来的」那个。",
      ],
    },
    scope: {
      en: {
        title: "What these technical guides cover",
        items: [
          "How a split circuit actually works, from the outdoor board to the indoor fan, in plain language",
          "What each pressure reading means and which ones a technician should refuse to guess at",
          "Why a gas top-up without a leak test is money spent twice",
          "How to read flashing and blinking codes as a starting point rather than a verdict",
          "The measurements that separate a weak compressor from a blocked capillary",
          "Which faults a homeowner can safely check, and the three that must not be touched",
        ],
      },
      ms: {
        title: "Apa yang diliputi panduan teknikal ini",
        items: [
          "Bagaimana litar split berfungsi, dari papan luar ke kipas dalam, dalam bahasa biasa",
          "Apa maksud setiap bacaan tekanan dan bacaan mana yang juruteknik tidak patut teka",
          "Mengapa tambah gas tanpa ujian kebocoran ialah wang dibelanjakan dua kali",
          "Cara membaca kod berkelip sebagai titik mula, bukan keputusan",
          "Ukuran yang memisahkan kompresor lemah daripada kapilari tersumbat",
          "Kerosakan mana yang boleh diperiksa sendiri oleh pemilik, dan tiga yang tidak boleh disentuh",
        ],
      },
      zh: {
        title: "这些技术文章讲什么",
        items: [
          "分体机电路怎么走，从室外板到室内风机，用白话讲",
          "每个压力读数代表什么，哪些读数是技师不该猜的",
          "为什么不做查漏就补雪种，是同一笔钱花两次",
          "闪灯代码怎么当一个起点来读，而不是当判决",
          "哪些测量能把「压缩机弱」和「毛细管堵」分开",
          "哪些故障屋主可以安全自检，哪三种绝对不能碰",
        ],
      },
    },
    faqs: {
      en: [
        {
          question: "Which refrigerant does my unit use?",
          answer:
            "R32 on most units sold here since around 2018, R410A before that, and R22 on anything older than about fifteen years. The nameplate on the outdoor unit states it, and the two are never mixed.",
        },
        {
          question: "What does low gas pressure mean?",
          answer:
            "Either a leak or an undercharge at installation. Pressure alone does not tell you which; a leak test and a look at the flare joints do, and that is the work being quoted when a technician says 'check for leak'.",
        },
        {
          question: "Can I top up gas without finding the leak?",
          answer:
            "You can, but it will leak again at the same rate. A top-up without a leak test buys a few weeks, and the second visit costs exactly what the first one did.",
        },
        {
          question: "Can I use these guides to diagnose my own unit?",
          answer:
            "Up to a point, and the guides say where that point is. Filter, airflow, drain and set-point checks are safe and often enough. Anything involving the outdoor board, refrigerant, capacitors or mains wiring is not a homeowner job in Malaysia, and a guide that pretended otherwise would be doing the reader damage — so those sections describe what the technician is looking for, not how to do it yourself.",
        },
      ],
      ms: [
        {
          question: "Gas apa yang digunakan oleh unit saya?",
          answer:
            "R32 pada kebanyakan unit yang dijual di sini sejak sekitar 2018, R410A sebelum itu, dan R22 pada unit melebihi kira-kira lima belas tahun. Plat nama pada unit luar menyatakannya, dan kedua-duanya tidak sekali-kali dicampur.",
        },
        {
          question: "Apa maksud tekanan gas rendah?",
          answer:
            "Sama ada kebocoran atau kurang cas semasa pemasangan. Tekanan sahaja tidak memberitahu yang mana; ujian kebocoran dan pemeriksaan sambungan flare akan menentukannya, dan itulah kerja yang disebut harga sebagai 'periksa kebocoran'.",
        },
        {
          question: "Bolehkah saya tambah gas tanpa mencari kebocoran?",
          answer:
            "Boleh, tetapi ia akan bocor semula pada kadar yang sama. Penambahan tanpa ujian kebocoran membeli beberapa minggu, dan lawatan kedua menelan kos yang sama seperti yang pertama.",
        },
        {
          question: "Bolehkah saya guna panduan ini untuk mendiagnosis unit saya sendiri?",
          answer:
            "Sehingga satu tahap, dan panduan menyatakan di mana tahap itu. Semakan penapis, aliran udara, saliran dan tetapan suhu selamat dan selalunya memadai. Apa-apa yang melibatkan papan luar, gas, kapasitor atau pendawaian utama bukan kerja pemilik rumah di Malaysia, dan panduan yang berpura-pura sebaliknya akan memudaratkan pembaca — jadi bahagian itu menerangkan apa yang juruteknik cari, bukan cara melakukannya sendiri.",
        },
      ],
      zh: [
        {
          question: "我的机器用什么雪种？",
          answer:
            "2018 年前后起在这里卖的多是 R32，之前是 R410A，超过大约十五年的多是 R22。室外机铭牌上写着，而且两种从来不能混用。",
        },
        {
          question: "压力低说明什么？",
          answer:
            "要么漏，要么装机时充不够。光看压力分不出是哪一种；打压找漏点、看喇叭口才知道 —— 报价里写「查漏」指的就是这道工序。",
        },
        {
          question: "找不到漏点可以先加雪种吗？",
          answer:
            "可以，但它会按同样的速度再漏。不找漏点就加，只买到几个星期，第二次上门还是同样的钱。",
        },
        {
          question: "这些文章能用来自己判断故障吗？",
          answer:
            "到某一步为止可以，文章也写清那一步在哪里。滤网、风量、排水、设定温度这几项自检是安全的，往往也够用。涉及室外板、雪种、电容或市电接线的，在马来西亚不是屋主该做的活；假装可以的文章是在害读者 —— 所以那几段写的是技师在看什么，不是教你自己动手。",
        },
      ],
    },
  },

  commercial: {
    intro: {
      en: [
        "In a shop or an office, an air-cond that stops is a closed counter, not an inconvenience. The machines are cassettes and high walls, the ceilings are plaster, and the work has to fit around opening hours rather than the other way round.",
        "These pages cover cassettes, maintenance contracts and the pricing that goes with running a fleet of units across more than one site. Ducted and concealed systems, VRV and VRF are outside what we do.",
      ],
      ms: [
        "Di kedai atau pejabat, aircond yang berhenti bermakna kaunter tertutup, bukan sekadar kesulitan. Mesinnya cassette dan dinding tinggi, silingnya plaster, dan kerja mesti disesuaikan dengan waktu operasi dan bukan sebaliknya.",
        "Halaman ini merangkumi cassette, kontrak penyelenggaraan dan harga untuk mengendalikan sekumpulan unit di lebih daripada satu tapak. Sistem ducted dan tersorok, VRV dan VRF di luar bidang kami.",
      ],
      zh: [
        "在店铺或办公室，空调一停就是柜台关了，不只是不方便。用的是天花机与壁挂机，天花是石膏的，工程要配合营业时间，而不是反过来。",
        "这几页讲天花机、保养合约，以及一个场地以上的整批机器怎么算钱。风管机与隐藏式系统、VRV 与 VRF 不在我们范围内。",
      ],
    },
    faqs: {
      en: [
        {
          question: "How is a maintenance contract priced?",
          answer:
            "Per unit per visit, on the same published rates as a single job, with the bulk installation tiers applying when several units are installed or replaced at one site. The schedule is agreed in writing before the first visit.",
        },
        {
          question: "Can a cassette go into a ceiling that is already finished?",
          answer:
            "Usually yes, if the void is deep enough for the body and the drain can fall to a discharge point. If it cannot, the ceiling and pipe route change, and that is quoted as a separate line rather than discovered on the day.",
        },
        {
          question: "Can one invoice cover several branches?",
          answer:
            "Yes. Fleet work is quoted per branch but billed together, and the bulk tiers still apply when several units go in at one location. Each branch keeps its own written quotation.",
        },
      ],
      ms: [
        {
          question: "Bagaimana kontrak penyelenggaraan dinilai?",
          answer:
            "Setiap unit setiap lawatan, pada kadar diterbitkan yang sama seperti kerja tunggal, dengan lapisan pemasangan pukal dikenakan apabila beberapa unit dipasang atau diganti di satu tapak. Jadualnya dipersetujui secara bertulis sebelum lawatan pertama.",
        },
        {
          question: "Bolehkah cassette dipasang pada siling yang sudah siap?",
          answer:
            "Selalunya boleh, jika ruang siling cukup dalam untuk badan unit dan saliran boleh mengalir ke titik buangan. Jika tidak, siling dan laluan paip berubah, dan itu disebut sebagai baris berasingan dan bukan ditemui pada hari kerja.",
        },
        {
          question: "Bolehkah satu invois meliputi beberapa cawangan?",
          answer:
            "Boleh. Kerja armada disebut harga mengikut cawangan tetapi dibilkan bersama, dan lapisan pukal masih dikenakan apabila beberapa unit dipasang di satu lokasi. Setiap cawangan mengekalkan sebut harga bertulisnya sendiri.",
        },
      ],
      zh: [
        {
          question: "保养合约怎么计价？",
          answer:
            "按台、按次数，用与单次工程相同的公布价；同一个场地装或换多台时，批量安装档位照样适用。时间表在第一次上门前书面约定。",
        },
        {
          question: "已经做好的天花能装卡式机吗？",
          answer:
            "多半可以，只要天花里的空间够放机身、排水能流向排放点。不够的话，天花与管路做法会变，报价里单列一行，而不是到现场才发现。",
        },
        {
          question: "一张发票能覆盖几个分店吗？",
          answer:
            "可以。连锁的工程按分店计价、合并开票；同一个场地装多台时批量档位仍然适用。每个分店都有自己的书面报价。",
        },
      ],
    },
  },
};
