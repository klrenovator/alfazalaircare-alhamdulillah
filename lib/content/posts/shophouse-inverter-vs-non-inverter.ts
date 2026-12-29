import type { BlogPost } from "@/lib/content/types";

/**
 * Inverter versus non-inverter, but only for a shophouse: twelve-hour days,
 * grease in the air, and a cassette on the ceiling. The generic inverter post
 * already exists; what changes here is the duty cycle and the cost of the board
 * that makes the saving possible.
 */
const post: BlogPost = {
  slug: "shophouse-inverter-vs-non-inverter",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "Shophouse aircond: inverter or non-inverter when the unit runs twelve hours a day",
    ms: "Aircond kedai: inverter atau bukan inverter bila unit berjalan dua belas jam sehari",
    zh: "店屋空调：一天开十二小时，变频还是定频",
  },
  excerpt: {
    en: "In a shophouse the inverter's saving is real because the unit runs all day — and so is the risk, because the board that makes it possible costs RM 650–1,500 to replace while a capacitor costs RM 180.",
    ms: "Di kedai, penjimatan inverter memang nyata kerana unit berjalan sepanjang hari — dan risikonya juga, kerana papan yang membolehkannya berharga RM 650–1,500 untuk diganti manakala kapasitor RM 180.",
    zh: "店屋里变频的省电是真的，因为它整天在跑；风险也是真的 —— 让它省电的那块板换起来 RM 650–1,500，而一个电容 RM 180。",
  },
  differentiator: {
    en: "The general inverter post compares the two technologies in a home. This one is about a shophouse cassette that runs from opening to closing with grease in the air: twelve hours of part-load changes the bill argument, and grease changes how the machine gets serviced and how quickly a dirty coil eats the saving.",
    ms: "Tulisan umum inverter membandingkan dua teknologi itu di rumah. Yang ini tentang cassette kedai yang berjalan dari buka hingga tutup dengan minyak dalam udara: dua belas jam beban separa mengubah hujah bil, dan minyak mengubah cara mesin diservis serta berapa cepat gegelung kotor memakan penjimatan itu.",
    zh: "一般的变频文章比的是家里的两种技术。这一篇讲的是店里那台从开门跑到打烊、空气里带油的卡式机：十二小时的部分负荷改变了电费那笔账，油则改变了保养方式，也改变了脏盘管多快把省下来的钱吃掉。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/shophouse-inverter-vs-non-inverter.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A ceiling cassette above a shophouse counter with the shop open, tables below and a service panel removed",
      ms: "Cassette siling di atas kaunter kedai dengan kedai terbuka, meja di bawah dan panel servis ditanggalkan",
      zh: "店屋柜台上方的卡式机，店已开门、下面是餐桌，检修面板被拆下",
    },
  },
  body: {
    en: [
      {
        heading: "Two machines, one twelve-hour day",
        paragraphs: [
          "A non-inverter cassette runs its compressor at one speed: on at full capacity, off when the room is cool, on again when it warms. An inverter cassette varies the compressor's speed and holds the room at temperature with a long, low draw instead of a series of full-power bursts.",
          "In a bedroom that difference is worth a few ringgit a month, because the unit runs for eight hours at most and much of that is after midnight when the room is cool anyway. In a shophouse the unit is on from the moment the shutter goes up until the last customer leaves, and the outdoor unit is working through the hottest part of the day against a door that keeps opening. That is the duty cycle the inverter was designed for, and it is where the argument actually has weight.",
          "The catch is that the same electronics which make the modulation possible are the most expensive single part in the machine. This is a decision about which risk you would rather carry, not about which technology is newer.",
        ],
      },
      {
        heading: "Where the bill argument holds",
        paragraphs: [
          "The saving from an inverter comes from running below full capacity for long stretches. A shophouse cassette that is correctly sized will spend most of the afternoon at part load, holding 24°C while the door opens and closes; a non-inverter in the same spot will cycle on and off at full capacity all afternoon.",
          "That is a genuine difference over a twelve-hour day, seven days a week, and it is largest in exactly the conditions a shophouse has: a steady internal load, doors that leak, and a long operating window. What erodes it is a dirty coil. A partially blocked evaporator reduces the heat the machine can move, so the compressor works harder for the same room temperature — and a shophouse coil gets dirty faster than a bedroom's because of cooking grease and street dust.",
          "The practical consequence: the inverter's advantage is a function of how well the cassette is maintained. Two services a year on a busy shoplot cassette is not optional if the saving is going to be real.",
        ],
        bullets: [
          "Inverter saves most at part load, over long hours — which is a shophouse's normal day.",
          "A dirty coil erodes that saving faster than it erodes a bedroom unit's.",
          "Cassette servicing on our list is RM 160 / RM 200 / RM 230 at 1.0–1.5, 2.0–2.5 and 3.0–3.5 HP.",
        ],
      },
      {
        heading: "Where the repair argument bites",
        paragraphs: [
          "This is the half of the comparison that the showroom does not spend much time on. A non-inverter cassette fails, in our experience, in cheap and predictable places: a capacitor at RM 180–230, a contactor at RM 180–250, a relay at RM 150–200, an isolator at RM 150–280. These are parts a technician carries, and most are a same-visit repair.",
          "An inverter cassette adds a board that is doing real-time work. Our list prices PCB fault diagnosis at RM 150 and inverter system diagnosis at RM 180, PCB minor repair at RM 250–450, PCB major repair at RM 450–650, a universal PCB replacement at RM 350–550, an original OEM board at RM 550–1,000 and an inverter board replacement at RM 650–1,500.",
          "On a twelve-hour-a-day machine in a hot ceiling void, that board is also the part most exposed to heat and to voltage events. One board replacement can consume several years of a modest electricity saving. That does not make the inverter the wrong choice — it makes it a choice that should be made with the board cost on the same page as the saving.",
        ],
      },
      {
        heading: "What we would actually recommend",
        paragraphs: [
          "For a shophouse cassette that runs more than about six hours a day, an inverter is usually the right machine, provided two conditions are met: the unit is correctly sized, and the shop will commit to two services a year. If either of those is not true, the saving is theoretical and the board risk is not.",
          "For a back office, a storeroom, or a unit that is switched on for two hours at a time, a non-inverter is the better buy. It costs less to repair, the parts are on the van, and there is no part-load saving to lose because the unit is not running long enough to earn it.",
          "For a mixed shop floor, the honest configuration is often both: inverter cassettes in the customer-facing area that runs all day, and non-inverter units in the rooms that are used intermittently. That is a quotation, not a shelf decision, and it is what a site visit is for.",
        ],
        table: {
          head: ["What decides", "Inverter cassette", "Non-inverter cassette"],
          rows: [
            ["How the compressor runs", "Variable speed, holds temperature at part load", "Fixed speed, cycles on and off"],
            ["Bill effect on a 12-hour day", "Real saving, largest at part load", "No part-load saving"],
            ["Most common first failure we see", "Control board / inverter module", "Capacitor, contactor, relay"],
            ["Typical repair on our list", "PCB minor RM 250–450, major RM 450–650, inverter board RM 650–1,500", "Capacitor RM 180–230, contactor RM 180–250"],
            ["Diagnosis fee on our list", "Inverter system diagnosis RM 180", "Advanced electrical diagnosis RM 150"],
            ["Servicing, 1.0–1.5 HP cassette", "RM 160", "RM 160"],
            ["Chemical wash, 1.0–1.5 HP cassette", "RM 190", "RM 190"],
            ["Best fit", "Shop floor running all day, serviced twice a year", "Back office, storeroom, short daily use"],
          ],
        },
      },
      {
        heading: "The four questions for a shophouse quotation",
        paragraphs: [
          "These are the questions that separate a quotation written for a shoplot from one copied off a residential brochure.",
        ],
        bullets: [
          "Is the cassette sized for the shop's real load — people, cooking heat, doors — and what capacity is being proposed?",
          "If it is an inverter, what is the board replacement cost for that exact model, and how long is it available?",
          "What service frequency is being assumed to make the electricity saving real, and what does each visit cost?",
          "What happens if the board fails in year three — is the part in stock locally, and what is the lead time?",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua mesin, satu hari dua belas jam",
        paragraphs: [
          "Cassette bukan inverter menjalankan kompresornya pada satu kelajuan: hidup pada kapasiti penuh, mati apabila bilik sejuk, hidup semula apabila ia panas. Cassette inverter mengubah kelajuan kompresor dan mengekalkan suhu bilik dengan tarikan panjang dan rendah dan bukan satu siri letusan kuasa penuh.",
          "Di bilik tidur perbezaan itu bernilai beberapa ringgit sebulan, kerana unit berjalan paling lama lapan jam dan kebanyakannya selepas tengah malam apabila bilik sudah sejuk. Di kedai, unit hidup dari saat shutter dinaikkan hingga pelanggan terakhir balik, dan unit luar bekerja melalui bahagian terpanas hari itu terhadap pintu yang terus terbuka. Itulah kitaran tugas yang inverter direka untuknya, dan di situlah hujahnya benar-benar berat.",
          "Cangkuknya ialah elektronik yang membolehkan modulasi itu juga bahagian tunggal paling mahal dalam mesin. Ini keputusan tentang risiko mana yang anda lebih suka bawa, bukan tentang teknologi mana lebih baharu.",
        ],
      },
      {
        heading: "Di mana hujah bil bertahan",
        paragraphs: [
          "Penjimatan inverter datang daripada berjalan di bawah kapasiti penuh untuk tempoh panjang. Cassette kedai yang disaizkan dengan betul akan menghabiskan sebahagian besar petang pada beban separa, mengekalkan 24°C sementara pintu dibuka dan ditutup; bukan inverter di tempat yang sama akan berbasikal hidup-mati pada kapasiti penuh sepanjang petang.",
          "Itu perbezaan sebenar sepanjang hari dua belas jam, tujuh hari seminggu, dan ia paling besar dalam keadaan yang memang ada di kedai: beban dalaman yang tetap, pintu yang bocor, dan tetingkap operasi yang panjang. Yang menghakisnya ialah gegelung kotor. Penyejat yang tersumbat separa mengurangkan haba yang boleh dipindahkan mesin, jadi kompresor bekerja lebih keras untuk suhu bilik yang sama — dan gegelung kedai menjadi kotor lebih cepat daripada gegelung bilik tidur kerana minyak masak dan habuk jalan.",
          "Kesimpulan praktikalnya: kelebihan inverter ialah fungsi betapa baik cassette itu diselenggara. Dua servis setahun pada cassette kedai yang sibuk bukan pilihan jika penjimatan itu hendak menjadi nyata.",
        ],
        bullets: [
          "Inverter paling menjimatkan pada beban separa, sepanjang jam panjang — itulah hari biasa sebuah kedai.",
          "Gegelung kotor menghakis penjimatan itu lebih cepat daripada ia menghakis unit bilik tidur.",
          "Servis cassette dalam senarai kami RM 160 / RM 200 / RM 230 pada 1.0–1.5, 2.0–2.5 dan 3.0–3.5 HP.",
        ],
      },
      {
        heading: "Di mana hujah pembaikan menggigit",
        paragraphs: [
          "Inilah separuh perbandingan yang bilik pameran tidak habiskan banyak masa. Cassette bukan inverter, dalam pengalaman kami, gagal di tempat yang murah dan boleh dijangka: kapasitor RM 180–230, kontaktor RM 180–250, relay RM 150–200, isolator RM 150–280. Ini alat ganti yang dibawa juruteknik, dan kebanyakannya pembaikan lawatan sama.",
          "Cassette inverter menambah papan yang melakukan kerja masa nyata. Senarai kami meletakkan diagnosis kerosakan PCB pada RM 150 dan diagnosis sistem inverter pada RM 180, pembaikan kecil PCB RM 250–450, pembaikan besar PCB RM 450–650, penggantian PCB universal RM 350–550, papan OEM asal RM 550–1,000 dan penggantian papan inverter RM 650–1,500.",
          "Pada mesin dua belas jam sehari dalam ruang siling yang panas, papan itu juga bahagian yang paling terdedah kepada haba dan kejadian voltan. Satu penggantian papan boleh menelan beberapa tahun penjimatan elektrik yang sederhana. Itu tidak menjadikan inverter pilihan salah — ia menjadikannya pilihan yang perlu dibuat dengan kos papan pada halaman yang sama dengan penjimatannya.",
        ],
      },
      {
        heading: "Apa yang kami sebenarnya syorkan",
        paragraphs: [
          "Untuk cassette kedai yang berjalan lebih daripada kira-kira enam jam sehari, inverter biasanya mesin yang betul, dengan dua syarat: unit disaizkan dengan betul, dan kedai komited kepada dua servis setahun. Jika salah satu tidak benar, penjimatannya teori dan risiko papannya tidak.",
          "Untuk pejabat belakang, stor, atau unit yang dihidupkan dua jam sekali, bukan inverter ialah pembelian yang lebih baik. Ia lebih murah dibaiki, alat gantinya ada dalam van, dan tiada penjimatan beban separa untuk hilang kerana unit tidak berjalan cukup lama untuk memperolehnya.",
          "Untuk lantai kedai bercampur, konfigurasi jujur selalunya kedua-duanya: cassette inverter di kawasan pelanggan yang berjalan sepanjang hari, dan unit bukan inverter di bilik yang digunakan sekali-sekala. Itu keputusan sebut harga, bukan keputusan rak, dan itulah gunanya lawatan tapak.",
        ],
        table: {
          head: ["Apa yang menentukan", "Cassette inverter", "Cassette bukan inverter"],
          rows: [
            ["Cara kompresor berjalan", "Kelajuan berubah, mengekalkan suhu pada beban separa", "Kelajuan tetap, hidup-mati"],
            ["Kesan bil pada hari 12 jam", "Penjimatan sebenar, terbesar pada beban separa", "Tiada penjimatan beban separa"],
            ["Kegagalan pertama paling biasa", "Papan kawalan / modul inverter", "Kapasitor, kontaktor, relay"],
            ["Pembaikan biasa dalam senarai kami", "PCB kecil RM 250–450, besar RM 450–650, papan inverter RM 650–1,500", "Kapasitor RM 180–230, kontaktor RM 180–250"],
            ["Yuran diagnosis dalam senarai kami", "Diagnosis sistem inverter RM 180", "Diagnosis elektrik lanjutan RM 150"],
            ["Servis, cassette 1.0–1.5 HP", "RM 160", "RM 160"],
            ["Cuci kimia, cassette 1.0–1.5 HP", "RM 190", "RM 190"],
            ["Paling sesuai", "Lantai kedai sepanjang hari, diservis dua kali setahun", "Pejabat belakang, stor, penggunaan harian pendek"],
          ],
        },
      },
      {
        heading: "Empat soalan untuk sebut harga kedai",
        paragraphs: [
          "Inilah soalan yang memisahkan sebut harga yang ditulis untuk kedai daripada yang disalin dari brosur rumah.",
        ],
        bullets: [
          "Adakah cassette disaizkan untuk beban sebenar kedai — orang, haba memasak, pintu — dan kapasiti apa yang dicadangkan?",
          "Jika ia inverter, berapa kos penggantian papan untuk model tepat itu, dan berapa lama ia tersedia?",
          "Kekerapan servis apa yang diandaikan supaya penjimatan elektrik itu nyata, dan berapa kos setiap lawatan?",
          "Apa berlaku jika papan gagal pada tahun ketiga — adakah alat ganti ada stok tempatan, dan berapa masa menunggu?",
        ],
      },
    ],
    zh: [
      {
        heading: "两台机器，同样的一天十二小时",
        paragraphs: [
          "定频卡式机的压缩机只有一个转速：满负荷开、房间凉了停、热了又开。变频卡式机改变压缩机的转速，用又长又轻的电流把房间压在温度上，而不是一次一次满功率冲。",
          "在卧室，这个差别一个月只值几块钱 —— 机器最多开八小时，而且大半是过了午夜房间本来就凉的时候。在店屋，机器从卷门升起一直开到最后一个客人走，室外机在一天最热的时段顶着不断开合的门工作。这才是变频设计时的工况，也是这个争论真正有分量的地方。",
          "问题在于：让「调功率」成立的那套电子，同时也是整台机器里最贵的单个部件。所以这题问的不是哪种技术更新，而是您愿意背哪一种风险。",
        ],
      },
      {
        heading: "电费那笔账在哪里站得住",
        paragraphs: [
          "变频省电，省在长时间低于满负荷运行。配得对的店屋卡式机，一个下午大部分时间都在部分负荷上，一边压着 24°C、一边有人进出；同一位置的定频机，则整个下午满功率开开关关。",
          "一天十二小时、一周七天，这是实打实的差别，而且在店屋特有的条件下最大：室内负荷稳定、门会漏、开的时段长。把它吃掉的，是脏盘管。蒸发器堵了一部分，机器能搬的热就少了，同样室温下压缩机要更拼 —— 而店屋的盘管比卧室脏得快，因为厨房油烟和街上的灰。",
          "实际结论：变频的优势，取决于这台卡式机保养得多好。生意好的店屋，一年两次保养不是选项 —— 否则省下来的钱是纸上的。",
        ],
        bullets: [
          "变频最省在部分负荷、长时间运行 —— 那正好是店屋普通的一天。",
          "脏盘管吃掉这份节省的速度，比吃掉卧室机更快。",
          "我们价目表的卡式保养：1.0–1.5、2.0–2.5、3.0–3.5 HP 是 RM 160 / RM 200 / RM 230。",
        ],
      },
      {
        heading: "维修那笔账咬在哪里",
        paragraphs: [
          "这是展厅里不太讲的那一半。按我们的经验，定频卡式机坏的地方便宜又可预测：电容 RM 180–230、接触器 RM 180–250、继电器 RM 150–200、隔离开关 RM 150–280。这些技师车上都有，多数当次就能修完。",
          "变频卡式机多了一块实时做事的板。我们表上：PCB 故障诊断 RM 150、变频系统诊断 RM 180、PCB 小修 RM 250–450、PCB 大修 RM 450–650、通用板更换 RM 350–550、原厂板 RM 550–1,000、变频板更换 RM 650–1,500。",
          "一台每天开十二小时、又装在闷热天花里的机器，那块板也正是最受热和电压波动影响的地方。换一次板，可以吃掉好几年的那点电费节省。这不是说变频选错了 —— 而是说选它的时候，板钱要和省下的钱写在同一页上。",
        ],
      },
      {
        heading: "我们实际会怎么建议",
        paragraphs: [
          "店屋卡式机一天跑超过大约六小时，通常选变频是对的 —— 前提有两个：配得对，而且店家愿意一年做两次保养。这两条有一条不成立，省电就是理论上的，板的风险却是真的。",
          "后面办公室、储藏室、一次只开两小时的房间，买定频更划算。修得便宜、零件在车上，而且它跑的时间根本不够长，谈不上丢掉什么部分负荷的节省。",
          "混合的店面，老实的配置往往是两种都要：客人区整天开，用变频卡式；偶尔才用的房间，用定频。这是报价时定的方案，不是货架上决定的，也就是看现场的意义。",
        ],
        table: {
          head: ["看什么", "变频卡式", "定频卡式"],
          rows: [
            ["压缩机怎么跑", "变速，在部分负荷下压住温度", "定速，开开关关"],
            ["十二小时一天的电费", "确实省，部分负荷时最省", "没有部分负荷的节省"],
            ["我们最常见的第一处故障", "控制板 / 变频模块", "电容、接触器、继电器"],
            ["我们表上的常见维修", "PCB 小修 RM 250–450、大修 RM 450–650、变频板 RM 650–1,500", "电容 RM 180–230、接触器 RM 180–250"],
            ["我们表上的诊断费", "变频系统诊断 RM 180", "进阶电气诊断 RM 150"],
            ["保养，卡式 1.0–1.5 HP", "RM 160", "RM 160"],
            ["化学清洗，卡式 1.0–1.5 HP", "RM 190", "RM 190"],
            ["最适合", "整天开的店面、一年保养两次", "后办公室、储藏室、每天开很短"],
          ],
        },
      },
      {
        heading: "店屋报价该问的四句",
        paragraphs: [
          "这四句能分开「为店屋写的报价」和「从住宅宣传单抄来的报价」。",
        ],
        bullets: [
          "这台卡式机是按店里真实负荷配的吗 —— 人、煮食的热、门的开合 —— 建议的是多大能力？",
          "如果是变频，这个具体型号换板多少钱，零件还能供应多久？",
          "要让省电成真，假设一年保养几次，每次多少钱？",
          "第三年板坏了怎么办 —— 本地有货吗，等多久？",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Will an inverter cassette really lower a shophouse bill?",
        answer: "Yes, if the unit runs long hours and is sized correctly — the part-load saving is where an inverter earns its price. What erodes it is a dirty coil, which is exactly what a shophouse produces. Two services a year is the condition, not a suggestion.",
      },
      {
        question: "How much does an inverter board cost to replace?",
        answer: "On our list, PCB minor repair is RM 250–450, PCB major repair RM 450–650, a universal PCB RM 350–550, an original OEM board RM 550–1,000 and an inverter board replacement RM 650–1,500. Diagnosis is RM 150 for a PCB fault and RM 180 for the inverter system.",
      },
      {
        question: "Is a non-inverter cheaper to maintain?",
        answer: "Cheaper to repair, yes — its common failures are a capacitor at RM 180–230, a contactor at RM 180–250 or a relay at RM 150–200, and those are carried on the van. Servicing costs the same either way, because it is priced by unit type and band: RM 160 for a 1.0–1.5 HP cassette.",
      },
      {
        question: "Can I mix inverter and non-inverter in one shop?",
        answer: "Yes, and for a mixed floor it is often the right answer: inverter where the unit runs all day, non-inverter in rooms used intermittently. The outdoor units are separate per system, so there is no technical conflict — it is a quotation decision made on site.",
      },
      {
        question: "How often should a shophouse cassette be serviced?",
        answer: "Every eight to ten weeks where there is cooking or heavy foot traffic, which is two to three services a year. Grease in the air settles on the blower and coil, and once the coil is blocked the inverter's part-load advantage is being spent on overcoming a dirty coil.",
      },
    ],
    ms: [
      {
        question: "Adakah cassette inverter benar-benar menurunkan bil kedai?",
        answer: "Ya, jika unit berjalan jam panjang dan disaizkan dengan betul — penjimatan beban separa itulah tempat inverter memperoleh harganya. Yang menghakisnya ialah gegelung kotor, dan itulah yang dihasilkan kedai. Dua servis setahun ialah syarat, bukan cadangan.",
      },
      {
        question: "Berapa kos mengganti papan inverter?",
        answer: "Dalam senarai kami, pembaikan kecil PCB RM 250–450, pembaikan besar PCB RM 450–650, PCB universal RM 350–550, papan OEM asal RM 550–1,000 dan penggantian papan inverter RM 650–1,500. Diagnosis RM 150 untuk kerosakan PCB dan RM 180 untuk sistem inverter.",
      },
      {
        question: "Adakah bukan inverter lebih murah diselenggara?",
        answer: "Lebih murah dibaiki, ya — kegagalan biasa ialah kapasitor RM 180–230, kontaktor RM 180–250 atau relay RM 150–200, dan semuanya dibawa dalam van. Kos servis sama untuk kedua-duanya, kerana ia dikira mengikut jenis unit dan julat: RM 160 untuk cassette 1.0–1.5 HP.",
      },
      {
        question: "Bolehkah saya campur inverter dan bukan inverter dalam satu kedai?",
        answer: "Boleh, dan untuk lantai bercampur ia selalunya jawapan yang betul: inverter di tempat unit berjalan sepanjang hari, bukan inverter di bilik yang digunakan sekali-sekala. Unit luar berasingan bagi setiap sistem, jadi tiada konflik teknikal — ia keputusan sebut harga yang dibuat di tapak.",
      },
      {
        question: "Berapa kerap cassette kedai perlu diservis?",
        answer: "Setiap lapan hingga sepuluh minggu di tempat ada memasak atau lalu lintas orang yang padat, iaitu dua hingga tiga servis setahun. Minyak dalam udara mendap pada blower dan gegelung, dan apabila gegelung tersumbat, kelebihan beban separa inverter dibelanjakan untuk mengatasi gegelung kotor.",
      },
    ],
    zh: [
      {
        question: "变频卡式机真的能让店屋电费降下来吗？",
        answer: "能 —— 前提是开的时间长、而且配得对，变频值钱就值在部分负荷上。把这份节省吃掉的是脏盘管，而店屋恰恰最容易脏。所以一年两次保养是条件，不是建议。",
      },
      {
        question: "变频板换一块多少钱？",
        answer: "我们表上：PCB 小修 RM 250–450、大修 RM 450–650、通用板 RM 350–550、原厂板 RM 550–1,000、变频板更换 RM 650–1,500。诊断费：PCB 故障 RM 150，变频系统 RM 180。",
      },
      {
        question: "定频机的保养是不是更便宜？",
        answer: "修起来更便宜 —— 常见坏的是电容 RM 180–230、接触器 RM 180–250、继电器 RM 150–200，车上都带着。保养费两者一样，因为按机型和档位算：卡式 1.0–1.5 HP 是 RM 160。",
      },
      {
        question: "同一间店可以变频、定频混用吗？",
        answer: "可以，混合店面往往正是这样最好：整天开的区域用变频，偶尔用的房间用定频。变频和定频系统各有自己的室外机，技术上不冲突 —— 这是看现场时在报价里定的。",
      },
      {
        question: "店屋卡式机多久保养一次？",
        answer: "有煮食或人流大的地方，每八到十周一次，也就是一年两到三次。空气里的油会落在风轮和盘管上，盘管一堵，变频那份部分负荷优势就全花在对抗脏盘管上了。",
      },
    ],
  },
  related: {
    services: ["commercial", "chemicalWash", "servicing"],
    problems: ["highBill", "pcb", "notCooling"],
    posts: ["inverter-vs-non-inverter-aircond", "commercial-vs-residential-aircond-service"],
  },
};

export default post;
