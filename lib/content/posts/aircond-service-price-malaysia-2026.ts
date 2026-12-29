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
  pricesChecked: "2026-11-30",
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
          "Our prices are fixed per unit and stated before we start: basic service RM 120, chemical wash RM 160, chemical overhaul RM 640 for a wall-mounted 1.0–1.5 HP unit. Gas is charged per PSI actually used, from RM 3 per PSI for R32 and R410A, and a basic troubleshooting visit is RM 120.",
          "Those figures are for a standard wall-mounted unit inside our KL and Selangor coverage. They are the price you pay at the door — not a starting price that grows once the technician is inside your house.",
        ],
      },
      {
        heading: "The four things that move the price",
        paragraphs: [
          "Unit type is the first. A ceiling cassette or a floor-standing unit takes longer to open, has more panels and often needs a ladder and two people, so it costs more than a wall unit.",
          "Access is the second. An indoor unit above a staircase, behind a wardrobe, or in a room where the outdoor unit is on a ledge four floors up adds time and risk. That is a real cost, and an honest quote should say so before the visit rather than after.",
          "Condition is the third. A unit that has never been chemically washed since installation will take twice as long on the first visit, and the coil may need two passes. Neglect is not free — it is simply paid later, in one bigger bill.",
          "The fourth is what you add on: gas top-up, a new drain hose, replacing a cracked bracket, or an electrical point that has to be made safe. Each is a separate line item, priced separately, so you can say no.",
        ],
      },
      {
        heading: "Why the RM 49 advertisement is not the same service",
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
          "Ask for the warranty too. Ours covers the workmanship of the service for one month — if the drain drips again next week, that is our visit, not a new charge.",
        ],
      },
      {
        heading: "The RM 120 headline is one row of a longer list",
        paragraphs: [
          "Every price list on the internet opens with a single number, and that number is almost always a 1.0HP wall-mounted unit. It is the most common unit in Malaysia, so it is the honest headline — but it is one row of a table, not the whole table. A 2.5HP wall unit has a bigger coil, a bigger drain pan and a blower that takes longer to strip, and the price follows the work.",
          "Here is the same three-level price list broken down by what is actually hanging on your wall. Cassettes cost more because the panels come off, the condensate pump has to be checked, and the work usually needs a ladder and two hands.",
        ],
        table: {
          head: ["Unit", "Basic service", "Chemical wash", "Overhaul"],
          rows: [
            ["Wall-mounted 1.0–1.5 HP", "RM 120", "RM 160", "RM 640"],
            ["Wall-mounted 2.0–2.5 HP", "RM 140", "RM 210", "RM 780"],
            ["Wall-mounted 3.0–3.5 HP", "RM 170", "RM 250", "RM 890"],
            ["Ceiling cassette 1.0–1.5 HP", "RM 160", "RM 190", "RM 780"],
            ["Ceiling cassette 2.0–2.5 HP", "RM 200", "RM 230", "RM 880"],
            ["Ceiling cassette 3.0–3.5 HP", "RM 230", "RM 270", "RM 1,070"],
            ["Ceiling cassette 4.0–4.5 HP", "RM 290", "RM 320", "RM 1,250"],
            ["Ceiling cassette 5.0–6.0 HP", "RM 340", "RM 370", "RM 1,300"],
            ["Floor standing 3.0–5.0 HP", "RM 350", "RM 400", "Quoted"],
          ],
        },
      },
      {
        heading: "What to send us to get a firm price in one message",
        paragraphs: [
          "Most price arguments start with a message that says only \"how much to service one aircond?\". The answer that comes back is a range, the customer hears the bottom of the range, and the technician arrives to find a cassette behind a wardrobe. Five details remove almost all of that.",
        ],
        bullets: [
          "The unit type: wall-mounted, ceiling cassette, ceiling-suspended or floor standing.",
          "The horsepower, printed on the sticker on the side of the indoor unit or in the model number.",
          "How many units, and whether they are in the same building.",
          "The area or postcode, so travel and parking are known before the quote, not after.",
          "One photograph of the indoor unit and one of the outdoor unit, taken from where a person can actually stand.",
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
          "Harga kami tetap bagi setiap unit dan dimaklumkan sebelum kerja bermula: servis asas RM 120, cucian kimia RM 160, overhaul kimia RM 640 untuk unit dinding 1.0–1.5 HP. Gas dicaj per PSI yang digunakan, dari RM 3 per PSI untuk R32 dan R410A, dan lawatan penyelesaian masalah asas ialah RM 120.",
          "Angka itu untuk unit dinding standard dalam kawasan liputan KL dan Selangor kami. Ia harga yang anda bayar di pintu — bukan harga permulaan yang membesar selepas juruteknik masuk ke rumah anda.",
        ],
      },
      {
        heading: "Empat perkara yang mengubah harga",
        paragraphs: [
          "Pertama, jenis unit. Unit cassette siling atau unit berdiri mengambil masa lebih lama untuk dibuka, mempunyai lebih banyak panel dan selalunya perlu tangga serta dua orang.",
          "Kedua, akses. Unit dalaman di atas tangga, di belakang almari, atau bilik yang unit luarannya terletak di birai tingkat empat menambah masa dan risiko. Itu kos sebenar, dan sebut harga yang jujur sepatutnya menyatakannya sebelum lawatan, bukan selepas.",
          "Ketiga, keadaan unit. Unit yang tidak pernah dicuci kimia sejak dipasang akan mengambil masa dua kali ganda pada lawatan pertama, dan gegelung mungkin perlu dua kali cucian. Abai tidak percuma — ia hanya dibayar kemudian, dalam satu bil yang lebih besar.",
          "Keempat, kerja tambahan: tambah gas, hos saliran baharu, penggantian braket yang retak, atau titik elektrik yang perlu dijadikan selamat. Setiap satu item berasingan dengan harga berasingan, supaya anda boleh menolaknya.",
        ],
      },
      {
        heading: "Kenapa iklan RM 49 bukan servis yang sama",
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
          "Tanya juga tentang jaminan. Kerja kami dijamin sebulan — jika saliran menitis lagi minggu depan, itu lawatan kami, bukan caj baharu.",
        ],
      },
      {
        heading: "Harga RM 120 hanyalah satu baris daripada senarai yang lebih panjang",
        paragraphs: [
          "Setiap senarai harga di internet dibuka dengan satu angka, dan angka itu hampir selalu unit dinding 1.0HP. Itulah unit paling biasa di Malaysia, jadi ia tajuk yang jujur — tetapi ia satu baris daripada jadual, bukan seluruh jadual. Unit dinding 2.5HP mempunyai gegelung lebih besar, dulang lebih besar dan blower yang mengambil masa lebih lama untuk dibuka, dan harganya mengikut kerja.",
          "Inilah senarai tiga tahap yang sama, dipecahkan mengikut apa yang sebenarnya tergantung di dinding anda. Cassette lebih mahal kerana panelnya perlu ditanggalkan, pam kondensat perlu diperiksa, dan kerja biasanya memerlukan tangga serta dua tangan.",
        ],
        table: {
          head: ["Unit", "Servis asas", "Cucian kimia", "Overhaul"],
          rows: [
            ["Dinding 1.0–1.5 HP", "RM 120", "RM 160", "RM 640"],
            ["Dinding 2.0–2.5 HP", "RM 140", "RM 210", "RM 780"],
            ["Dinding 3.0–3.5 HP", "RM 170", "RM 250", "RM 890"],
            ["Cassette siling 1.0–1.5 HP", "RM 160", "RM 190", "RM 780"],
            ["Cassette siling 2.0–2.5 HP", "RM 200", "RM 230", "RM 880"],
            ["Cassette siling 3.0–3.5 HP", "RM 230", "RM 270", "RM 1,070"],
            ["Cassette siling 4.0–4.5 HP", "RM 290", "RM 320", "RM 1,250"],
            ["Cassette siling 5.0–6.0 HP", "RM 340", "RM 370", "RM 1,300"],
            ["Berdiri lantai 3.0–5.0 HP", "RM 350", "RM 400", "Sebut harga"],
          ],
        },
      },
      {
        heading: "Apa yang perlu dihantar untuk mendapat harga tetap dalam satu mesej",
        paragraphs: [
          "Kebanyakan pertikaian harga bermula dengan mesej yang hanya bertanya \"berapa harga servis satu aircond?\". Jawapan yang kembali ialah julat, pelanggan mendengar hujung bawah julat itu, dan juruteknik sampai untuk menemui cassette di sebalik almari. Lima butiran menghapuskan hampir kesemuanya.",
        ],
        bullets: [
          "Jenis unit: dinding, cassette siling, gantung siling, atau berdiri lantai.",
          "Kuasa kuda, tercetak pada pelekat di sisi unit dalaman atau dalam nombor model.",
          "Berapa unit, dan sama ada semuanya dalam bangunan yang sama.",
          "Kawasan atau poskod, supaya perjalanan dan parkir diketahui sebelum sebut harga, bukan selepas.",
          "Satu gambar unit dalaman dan satu gambar unit luaran, diambil dari tempat orang benar-benar boleh berdiri.",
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
          "我们的价格按台计算，开工前讲清楚：壁挂 1.0–1.5 匹基本保养 RM 120、化学清洗 RM 160、化学大修 RM 640。冷媒按实际使用的 PSI 计费，R32 与 R410A 每 PSI 起价 RM 3；基础故障排查上门 RM 120。",
          "以上是吉隆坡与雪兰莪服务范围内标准壁挂机的价格。这是您在场时实际付的价钱 —— 不是那种师傅进门后才慢慢往上加的「起价」。",
        ],
      },
      {
        heading: "会影响价格的四个因素",
        paragraphs: [
          "第一是机型。天花卡式或座地机拆装更久、面板更多，常要梯子加两个人，所以比壁挂机贵。",
          "第二是现场环境。室内机在楼梯上方、被衣柜挡住，或室外机挂在四楼外墙的窄檐上，都会加时间和风险。这是实实在在的成本，诚实的报价应该在上门前说清楚，而不是到了才讲。",
          "第三是机器状况。装机以来从没做过化学清洗的机器，第一次要花两倍时间，盘管可能得洗两遍。欠下的保养账不会消失，只会合并成一张更大的单。",
          "第四是加项：加冷媒、换排水管、换裂开的支架，或把不安全的老电线处理好。每一项单独列价，您有权逐项说不。",
        ],
      },
      {
        heading: "为什么 RM 49 的广告不是同一种服务",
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
          "还要问保固。我们保施工一个月 —— 如果下周排水又漏，那是我们的回访，不是新收费。",
        ],
      },
      {
        heading: "RM 120 只是整张价目表里的一行",
        paragraphs: [
          "网上的价目表都从一个数字开始，而这个数字几乎总是 1.0 匹壁挂机。它确实是马来西亚最常见的机型，所以作为标题是诚实的 —— 但它只是表格里的一行，不是整张表。2.5 匹壁挂机的盘管更大、接水盘更大、风轮拆装更久，价格自然跟着工作量走。",
          "这里是同一份三级价目表，按您墙上实际挂着的机型拆开。天花机更贵，因为面板要拆、冷凝水泵要检查，作业通常还要梯子和两个人。",
        ],
        table: {
          head: ["机型", "基本保养", "化学清洗", "大修"],
          rows: [
            ["壁挂 1.0–1.5 匹", "RM 120", "RM 160", "RM 640"],
            ["壁挂 2.0–2.5 匹", "RM 140", "RM 210", "RM 780"],
            ["壁挂 3.0–3.5 匹", "RM 170", "RM 250", "RM 890"],
            ["天花机 1.0–1.5 匹", "RM 160", "RM 190", "RM 780"],
            ["天花机 2.0–2.5 匹", "RM 200", "RM 230", "RM 880"],
            ["天花机 3.0–3.5 匹", "RM 230", "RM 270", "RM 1,070"],
            ["天花机 4.0–4.5 匹", "RM 290", "RM 320", "RM 1,250"],
            ["天花机 5.0–6.0 匹", "RM 340", "RM 370", "RM 1,300"],
            ["座地机 3.0–5.0 匹", "RM 350", "RM 400", "另行报价"],
          ],
        },
      },
      {
        heading: "一条消息就能拿到确定价格，该发什么",
        paragraphs: [
          "大部分价格争议，都从一句「洗一台冷气多少钱？」开始。回过去的是区间，客人只听见区间的最低那头，师傅上门却看到衣柜后面的天花机。五个细节几乎可以消掉全部误会。",
        ],
        bullets: [
          "机型：壁挂、天花机、吊顶机，还是座地机。",
          "匹数：印在室内机侧面的标签上，也写在型号里。",
          "几台，以及是否在同一栋楼里。",
          "地区或邮区编号，让交通与停车在报价前就确定，而不是之后。",
          "室内机一张照片、室外机一张照片，站在人真正站得住的位置拍。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "My neighbour paid RM 120 and I was quoted RM 640. Is that a different service?",
        answer: "No — it is a different job. RM 120 is a basic service on a 1.0 to 1.5 HP wall unit; RM 640 is a chemical overhaul on the same unit, which includes dismantling, the chemical clean and refitting. Ask for the price against the model on your sticker and the two figures stop disagreeing.",
      },
      {
        question: "Does the service price include gas?",
        answer: "No, and it should not. Gas is only added after a leak test shows it is low, and it is charged per PSI actually used — from RM 3 per PSI for R32 and R410A, from RM 2.50 per PSI for R22. A service that quietly includes gas is a service that charges everyone for something most units do not need.",
      },
      {
        question: "Is the RM 120 diagnostic fee deducted from the repair?",
        answer: "Yes, when the repair goes ahead on the same visit. If you decide to think about it, the RM 120 stands as the fee for finding out what is wrong — the diagnosis is the work you received. We never bill both.",
      },
      {
        question:
          "Does the 5–25% bulk discount apply to servicing, or only to installation?",
        answer:
          "Both. The ladder is the same: 5% at 5–9 units, 10% at 10–19, 15% at 20–49, 20% at 50–99 and 25% from 100. It applies to the servicing charge, and it never applies to gas, copper, wiring, drain work or parts.",
      },
      {
        question:
          "Is gas included in the service price?",
        answer:
          "No. A normal service does not add gas, and a gas top-up is its own line at the published rate with no quantity discount — the discount is on labour, not on refrigerant.",
      },
      {
        question:
          "Why is a 3.0–3.5 HP wall unit RM 170 when a 1.0–1.5 HP is RM 120?",
        answer:
          "Because the machine is bigger, the coil face is larger and the visit takes longer. The price follows the capacity band, not the postcode or the day of the week.",
      },
      {
        question: "Do you charge extra for the outdoor unit?",
        answer:
          "No. The published price covers the indoor unit, the outdoor unit, the filters, the drain pan and the outdoor coil clean on one visit. Anything beyond that — gas, spare parts, brackets — is a separate published line, quoted before work starts.",
      },
      {
        question: "What happens if the technician finds a fault mid-service?",
        answer:
          "They stop and show you. You get the fault, the part price from the price list, and the choice to go ahead or to pay only for the service already done. Nothing is added to the invoice without your agreement.",
      },
    ],
    ms: [
      {
        question: "Jiran saya bayar RM 120 tetapi saya disebut RM 640. Servisnya berbeza?",
        answer: "Tidak — kerjanya berbeza. RM 120 ialah servis asas pada unit dinding 1.0 hingga 1.5 HP; RM 640 ialah overhaul kimia pada unit yang sama, termasuk penanggalan, cucian kimia dan pemasangan semula. Minta harga mengikut model pada pelekat anda dan kedua-dua angka itu berhenti bercanggah.",
      },
      {
        question: "Adakah harga servis termasuk gas?",
        answer: "Tidak, dan ia tidak sepatutnya. Gas hanya ditambah selepas ujian kebocoran menunjukkan ia rendah, dan ia dicaj per PSI yang digunakan — dari RM 3 per PSI untuk R32 dan R410A, dari RM 2.50 per PSI untuk R22. Servis yang senyap-senyap memasukkan gas ialah servis yang mencaj semua orang untuk sesuatu yang kebanyakan unit tidak perlukan.",
      },
      {
        question: "Adakah fi diagnostik RM 120 ditolak daripada kos pembaikan?",
        answer: "Ya, apabila pembaikan diteruskan pada lawatan yang sama. Jika anda mahu berfikir dahulu, RM 120 kekal sebagai fi untuk mengetahui apa yang rosak — diagnosis itulah kerja yang anda terima. Kami tidak mengenakan kedua-duanya.",
      },
      {
        question:
          "Adakah diskaun pukal 5–25% terpakai pada servis, atau hanya pemasangan?",
        answer:
          "Kedua-duanya. Tangganya sama: 5% pada 5–9 unit, 10% pada 10–19, 15% pada 20–49, 20% pada 50–99 dan 25% dari 100. Ia terpakai pada caj servis, dan tidak sekali-kali pada gas, tembaga, wayar, kerja saliran atau alat ganti.",
      },
      {
        question:
          "Adakah gas termasuk dalam harga servis?",
        answer:
          "Tidak. Servis biasa tidak menambah gas, dan tambah gas ialah baris sendiri pada kadar yang diterbitkan tanpa diskaun kuantiti — diskaun itu pada kerja, bukan pada refrijeran.",
      },
      {
        question:
          "Mengapa unit dinding 3.0–3.5 HP RM 170 sedangkan 1.0–1.5 HP RM 120?",
        answer:
          "Kerana mesinnya lebih besar, muka gegelung lebih luas dan lawatan mengambil masa lebih lama. Harga mengikut kelas kapasiti, bukan poskod atau hari dalam minggu.",
      },
      {
        question: "Adakah caj tambahan untuk unit luar?",
        answer:
          "Tidak. Harga yang diterbitkan meliputi unit dalam, unit luar, penapis, dulang saliran dan cucian gegelung luar dalam satu lawatan. Selain itu — gas, alat ganti, braket — ialah baris berasingan yang disebut sebelum kerja bermula.",
      },
      {
        question: "Apa berlaku jika juruteknik menemui kerosakan semasa servis?",
        answer:
          "Mereka berhenti dan menunjukkannya. Anda dapat kerosakan, harga alat ganti daripada senarai harga, dan pilihan untuk meneruskan atau membayar servis yang sudah dilakukan sahaja. Tiada tambahan tanpa persetujuan anda.",
      },
    ],
    zh: [
      {
        question: "邻居付 RM 120，我却报价 RM 640，是服务不一样吗？",
        answer: "不是 —— 是工程不一样。RM 120 是 1.0 到 1.5 匹壁挂机的基础保养；RM 640 是同一台机的化学大修，包含拆机、化学清洗与装回。把价格对着标签上的型号来问，两个数字就不再打架。",
      },
      {
        question: "保养价格含冷媒吗？",
        answer: "不含，也不应该含。只有检漏确认不足后才加冷媒，并按实际使用的 PSI 计费 —— R32 与 R410A 每 PSI 起价 RM 3，R22 每 PSI 起价 RM 2.50。悄悄把冷媒包进保养的价格，等于让所有人为大多数人根本不需要的项目付钱。",
      },
      {
        question: "RM 120 检测费会从维修费里扣掉吗？",
        answer: "会，前提是同次上门继续维修。如果您想先考虑，RM 120 就是查出毛病这件事的费用 —— 诊断本身也是您已经拿到的服务。两项不会同时收。",
      },
      {
        question:
          "5–25% 的批量折扣适用于保养，还是只适用于安装？",
        answer:
          "两者都适用。阶梯相同：5–9 台 5%、10–19 台 10%、20–49 台 15%、50–99 台 20%、100 台起 25%。它打在保养费上，绝不打在冷媒、铜管、电线、排水工程或零件上。",
      },
      {
        question:
          "保养价里包含冷媒吗？",
        answer:
          "不包含。常规保养不加冷媒，补充冷媒是单独一行，按公布价收取，不享数量折扣 —— 折扣是工钱的折扣，不是冷媒的折扣。",
      },
      {
        question:
          "为什么 3.0–3.5 匹壁挂机是 RM 170，而 1.0–1.5 匹是 RM 120？",
        answer:
          "因为机器更大、翅片面积更大、一次上门用时更长。价格跟匹数段走，不跟地区或星期几走。",
      },
      {
        question: "室外机要另外收费吗？",
        answer:
          "不用。公布价已包含室内机、室外机、滤网、接水盘与室外冷凝器的清洗，一次上门完成。除此之外 —— 冷媒、零件、支架 —— 都是价目表上的独立条目，动工前先报给你。",
      },
      {
        question: "保养途中发现故障怎么办？",
        answer:
          "技师会停下来给你看。你会拿到故障说明、价目表上的零件价格，以及继续维修或只为已完成的保养付费的选择。未经你同意，账单不会多出一项。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "chemicalOverhaul"],
    problems: ["waterLeaking", "notCooling"],
  },
};

export default post;
