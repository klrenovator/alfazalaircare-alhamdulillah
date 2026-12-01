import type { BlogPost } from "@/lib/content/types";

/**
 * The price hub. Every other pricing question on the site links here, because
 * six near-identical "how much does it cost" pages compete with each other and
 * none of them rank.
 */
const post: BlogPost = {
  slug: "aircond-service-price-malaysia-2026",
  categoryKey: "pricing",
  category: { en: "Pricing", ms: "Harga", zh: "价格" },
  title: {
    en: "Air-cond service prices in Malaysia 2026: basic, chemical wash and overhaul",
    ms: "Harga servis aircond Malaysia 2026: servis asas, cucian kimia dan overhaul",
    zh: "2026 马来西亚冷气保养价格：基本、化学清洗与大修",
  },
  excerpt: {
    en: "What each of the three service levels actually does, what we charge for it in KL and Selangor, and the four things that move the price up or down.",
    ms: "Apa yang setiap daripada tiga tahap servis sebenarnya buat, berapa kami caj di KL dan Selangor, dan empat perkara yang menaik atau menurunkan harga.",
    zh: "三种保养等级各自在做什么、我们在吉隆坡与雪兰莪的收费，以及会让价格上下浮动的四件事。",
  },
  date: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-service-price-malaysia-2026.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician with a pressure gauge beside a wall-mounted air-cond unit in a Malaysian apartment",
      ms: "Juruteknik dengan tolok tekanan di sebelah unit aircond dinding di apartmen Malaysia",
      zh: "马来西亚公寓里，技师拿着压力表站在壁挂式冷气机旁",
    },
  },
  body: {
    en: [
      {
        heading: "Three services, three prices — because they are three different jobs",
        paragraphs: [
          "A basic service is a clean of the parts you can reach: the filters, the blower wheel, the drain pan and the front casing. The unit stays on the wall and nothing is opened beyond the cover. It removes dust and the biofilm that makes a unit smell, and it restores airflow that has been slowly choked over a year.",
          "A chemical wash goes further. The cover and the drain pan come off, the coil is washed with a chemical that dissolves the grease and slime that water alone will not shift, and the drain line is flushed under pressure. It is the service that fixes a unit which drips, smells, or cools weakly but is not actually broken.",
          "A chemical overhaul is a full strip-down. The indoor unit comes off the wall, the coil is removed from the casing, and the fan, the housing and the drain tray are washed separately. It is the only one of the three that can clear a blocked capillary or clean the back of a coil that has been packed with dust for years.",
        ],
      },
      {
        heading: "What we charge",
        paragraphs: [
          "Our prices are fixed per unit and stated before we start: basic service RM99, chemical wash RM160, chemical overhaul RM220. A gas top-up with R32 is RM130, and a diagnostic visit that ends in no repair is RM88.",
          "Those figures are for a standard wall-mounted unit inside our KL and Selangor coverage. They are the price you pay at the door — not a starting price that grows once the technician is inside your house.",
        ],
      },
      {
        heading: "The four things that move the price",
        paragraphs: [
          "Unit type is the first. A ceiling cassette or a floor-standing unit takes longer to open, has more panels and often needs a ladder and two people, so it costs more than a wall unit. A window unit sits in the middle — awkward to lift out, but simple inside.",
          "Access is the second. An indoor unit above a staircase, behind a wardrobe, or in a room where the outdoor unit is on a ledge four floors up adds time and risk. That is a real cost, and an honest quote should say so before the visit rather than after.",
          "Condition is the third. A unit that has never been chemically washed since installation will take twice as long on the first visit, and the coil may need two passes. Neglect is not free — it is simply paid later, in one bigger bill.",
          "The fourth is what you add on: gas top-up, a new drain hose, replacing a cracked bracket, or an electrical point that has to be made safe. Each is a separate line item, priced separately, so you can say no.",
        ],
      },
      {
        heading: "Why the RM49 advertisement is not the same service",
        paragraphs: [
          "A very cheap advertised price usually buys a rinse of the filters and a wipe of the casing, with the blower wheel untouched. That is not dishonest — it is just a smaller job than you assumed. The honest way to compare is to ask what is removed, whether the coil is washed, and whether the drain line is flushed.",
          "The other common pattern is a low headline price with the difference recovered on site: \"your gas is low\", \"your compressor is weak\". If a technician finds a fault, ask to see it — a pressure reading, a photo of the coil before cleaning, a measurement across the capacitor. A real fault survives being shown to you.",
        ],
      },
      {
        heading: "How often the cheap option is the expensive one",
        paragraphs: [
          "A unit on a twelve-month chemical wash cycle costs less over five years than one that is never washed until the coil clogs and the compressor starts working against a blocked coil. The compressor is the single most expensive part in the system, and it fails from heat and from running long, both of which a blocked coil causes.",
          "For most homes in the Klang Valley — dusty air, units running eight hours a night — a basic service every four to six months with a chemical wash once a year is the cheapest honest schedule. Homes near construction, on a main road, or with pets should shorten that.",
        ],
      },
      {
        heading: "What a written quote should contain",
        paragraphs: [
          "Four things: the service level by name, the number of units and their type, the total including any call-out charge, and what is explicitly not included. If those four are on the message, the price cannot move once the technician arrives without a conversation you agreed to.",
          "Ask for the warranty too. Ours covers the workmanship of the service for fourteen days — if the drain drips again next week, that is our visit, not a new charge.",
        ],
      },
    ],
    ms: [
      {
        heading: "Tiga jenis servis, tiga harga — kerana kerjanya memang berbeza",
        paragraphs: [
          "Servis asas ialah cucian bahagian yang boleh dicapai: penapis, kipas blower, dulang takungan dan penutup hadapan. Unit kekal di dinding dan tiada apa yang dibuka selain penutupnya. Ia membuang habuk dan lapisan lendir yang menyebabkan bau, serta memulihkan aliran udara yang perlahan-lahan tersekat sepanjang tahun.",
          "Cucian kimia pergi lebih jauh. Penutup dan dulang ditanggalkan, gegelung dicuci dengan bahan kimia yang melarutkan minyak dan lendir yang tidak hilang dengan air sahaja, dan saluran air dikumbah dengan tekanan. Inilah servis yang menyelesaikan masalah unit menitis, berbau, atau sejuk lemah tetapi sebenarnya tidak rosak.",
          "Overhaul kimia ialah buka pasang sepenuhnya. Unit dalaman diturunkan dari dinding, gegelung dikeluarkan dari selongsong, dan kipas, rumah kipas serta dulang dicuci berasingan. Hanya servis ini yang boleh membersihkan bahagian belakang gegelung yang sudah bertahun penuh habuk.",
        ],
      },
      {
        heading: "Kadar yang kami kenakan",
        paragraphs: [
          "Harga kami tetap bagi setiap unit dan dimaklumkan sebelum kerja bermula: servis asas RM99, cucian kimia RM160, overhaul kimia RM220. Tambah gas R32 RM130, dan lawatan diagnostik yang berakhir tanpa pembaikan RM88.",
          "Angka itu untuk unit dinding standard dalam kawasan liputan KL dan Selangor kami. Ia harga yang anda bayar di pintu — bukan harga permulaan yang membesar selepas juruteknik masuk ke rumah anda.",
        ],
      },
      {
        heading: "Empat perkara yang mengubah harga",
        paragraphs: [
          "Pertama, jenis unit. Unit cassette siling atau unit berdiri mengambil masa lebih lama untuk dibuka, mempunyai lebih banyak panel dan selalunya perlu tangga serta dua orang. Unit tingkap di tengah-tengah — berat untuk diturunkan, tetapi mudah di dalamnya.",
          "Kedua, akses. Unit dalaman di atas tangga, di belakang almari, atau bilik yang unit luarannya terletak di birai tingkat empat menambah masa dan risiko. Itu kos sebenar, dan sebut harga yang jujur sepatutnya menyatakannya sebelum lawatan, bukan selepas.",
          "Ketiga, keadaan unit. Unit yang tidak pernah dicuci kimia sejak dipasang akan mengambil masa dua kali ganda pada lawatan pertama, dan gegelung mungkin perlu dua kali cucian. Abai tidak percuma — ia hanya dibayar kemudian, dalam satu bil yang lebih besar.",
          "Keempat, kerja tambahan: tambah gas, hos saliran baharu, penggantian braket yang retak, atau titik elektrik yang perlu dijadikan selamat. Setiap satu item berasingan dengan harga berasingan, supaya anda boleh menolaknya.",
        ],
      },
      {
        heading: "Kenapa iklan RM49 bukan servis yang sama",
        paragraphs: [
          "Harga iklan yang terlalu murah biasanya membeli bilasan penapis dan lap penutup sahaja, kipas blower tidak disentuh. Ia bukan tidak jujur — ia cuma kerja yang lebih kecil daripada yang anda sangkakan. Cara membandingkan dengan jujur ialah tanya apa yang ditanggalkan, sama ada gegelung dicuci, dan sama ada saluran air dikumbah.",
          "Corak kedua yang biasa ialah harga tajuk rendah dengan baki dituntut di lokasi: \"gas anda rendah\", \"kompressor anda lemah\". Jika juruteknik menemui kerosakan, minta ditunjukkan — bacaan tekanan, gambar gegelung sebelum dicuci, ukuran pada kapasitor. Kerosakan sebenar tetap kelihatan walaupun anda minta bukti.",
        ],
      },
      {
        heading: "Bila pilihan murah menjadi pilihan mahal",
        paragraphs: [
          "Unit dengan kitaran cucian kimia setiap dua belas bulan lebih murah dalam tempoh lima tahun berbanding unit yang tidak pernah dicuci sehingga gegelung tersumbat dan kompressor terpaksa bekerja melawan gegelung tersekat. Kompressor ialah komponen paling mahal dalam sistem, dan ia rosak kerana panas serta berjalan terlalu lama — dua-dua berpunca daripada gegelung tersumbat.",
          "Bagi kebanyakan rumah di Lembah Klang — udara berdebu, unit berjalan lapan jam setiap malam — servis asas setiap empat hingga enam bulan dengan satu cucian kimia setahun ialah jadual paling murah yang jujur. Rumah berhampiran tapak pembinaan, di tepi jalan besar, atau yang ada binatang peliharaan patut memendekkan tempoh itu.",
        ],
      },
      {
        heading: "Apa yang sepatutnya ada dalam sebut harga bertulis",
        paragraphs: [
          "Empat perkara: nama tahap servis, bilangan unit serta jenisnya, jumlah termasuk sebarang caj panggilan, dan apa yang jelas tidak termasuk. Jika keempat-empatnya ada dalam mesej, harga tidak boleh berubah selepas juruteknik sampai tanpa perbualan yang anda setujui.",
          "Tanya juga tentang jaminan. Kerja kami dijamin empat belas hari — jika saliran menitis lagi minggu depan, itu lawatan kami, bukan caj baharu.",
        ],
      },
    ],
    zh: [
      {
        heading: "三种服务、三个价格 —— 因为本来就是三份不同的工作",
        paragraphs: [
          "基本保养是清洗力所能及的部分：滤网、风轮、接水盘和面板。机器留在墙上，除了外壳什么也不拆。它清掉灰尘和那层让机器发臭的生物膜，也把一年来被慢慢堵住的风量找回来。",
          "化学清洗更进一步。面板和接水盘拆下，盘管用药水冲洗，把水冲不掉的油垢和黏液溶掉，排水管再高压疏通。会滴水、会臭、冷得软绵绵但其实没坏 —— 这类问题正是它解决的。",
          "化学大修是整机拆解。室内机从墙上取下，盘管从机壳里抽出，风轮、风壳和接水盘分开洗。三种服务里只有它能清到盘管背面 —— 那里塞了几年灰尘，正面怎么洗都没用。",
        ],
      },
      {
        heading: "我们的收费",
        paragraphs: [
          "我们的价格按台计算，开工前讲清楚：基本保养 RM99、化学清洗 RM160、化学大修 RM220。加 R32 冷媒 RM130；上门检查后确认无需修理，收 RM88 检测费。",
          "以上是吉隆坡与雪兰莪服务范围内标准壁挂机的价格。这是您在场时实际付的价钱 —— 不是那种师傅进门后才慢慢往上加的「起价」。",
        ],
      },
      {
        heading: "会影响价格的四个因素",
        paragraphs: [
          "第一是机型。天花卡式或座地机拆装更久、面板更多，常要梯子加两个人，所以比壁挂机贵。窗口机在中间 —— 抬出来费力，但里面简单。",
          "第二是现场环境。室内机在楼梯上方、被衣柜挡住，或室外机挂在四楼外墙的窄檐上，都会加时间和风险。这是实实在在的成本，诚实的报价应该在上门前说清楚，而不是到了才讲。",
          "第三是机器状况。装机以来从没做过化学清洗的机器，第一次要花两倍时间，盘管可能得洗两遍。欠下的保养账不会消失，只会合并成一张更大的单。",
          "第四是加项：加冷媒、换排水管、换裂开的支架，或把不安全的老电线处理好。每一项单独列价，您有权逐项说不。",
        ],
      },
      {
        heading: "为什么 RM49 的广告不是同一种服务",
        paragraphs: [
          "超低价广告买到的通常只是冲一冲滤网、擦一擦外壳，风轮碰都没碰。这不算骗人 —— 只是这份工比您以为的小。要比较得公平，就问三件事：拆了什么、盘管洗不洗、排水管通不通。",
          "另一种常见套路是低标价、到现场再找回差价：「您的冷媒不够」「压缩机弱了」。师傅说有故障，就请他证明 —— 看压力表读数、看洗盘管前的照片、量一量电容。真故障不怕被您看见。",
        ],
      },
      {
        heading: "什么时候「便宜」反而最贵",
        paragraphs: [
          "五年算下来，每年做一次化学清洗的机器，比那种从不洗、直到盘管堵死才修的机器更省钱。压缩机是整套系统里最贵的部件，而它坏的原因就两个：过热，和长时间硬撑 —— 两个都来自一个堵住的盘管。",
          "巴生谷大多数住家 —— 空气有尘、机器每晚跑八小时 —— 最省钱又诚实的节奏是：每四到六个月做一次基本保养，一年做一次化学清洗。住在工地旁、大路边或家里有宠物的，要把间隔缩短。",
        ],
      },
      {
        heading: "一份书面报价该有的内容",
        paragraphs: [
          "四项：服务名称、台数与机型、含上门费的总价，以及明确写着「不含」的项目。这四项都在信息里，师傅到了现场价格就动不了 —— 除非您当场同意加做。",
          "还要问保固。我们保施工十四天 —— 如果下周排水又漏，那是我们的回访，不是新收费。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "chemicalOverhaul"],
    problems: ["waterLeaking", "notCooling"],
  },
};

export default post;
