import type { BlogPost } from "@/lib/content/types";

/**
 * PCB repair versus replacement, and the four price points a board actually
 * has. Every figure is an approved row.
 */
const post: BlogPost = {
  slug: "pcb-repair-vs-replace",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Aircond PCB: repair it, fit a universal board, or buy the original?",
    ms: "PCB aircond: baiki, pasang papan universal, atau beli yang asal?",
    zh: "空调主板：修、装通用板，还是买原厂板？",
  },
  excerpt: {
    en: "A control board is not one price. Repair is RM 250–650, a universal board RM 350–550, an original board RM 550–1,000 and an inverter board RM 650–1,500 — and which one is right depends on what failed, not on the model.",
    ms: "Papan kawalan bukan satu harga. Pembaikan RM 250–650, papan universal RM 350–550, papan asal RM 550–1,000 dan papan inverter RM 650–1,500 — dan yang mana betul bergantung pada apa yang gagal, bukan pada modelnya.",
    zh: "控制板不是一个价。修 RM 250–650、通用板 RM 350–550、原厂板 RM 550–1,000、变频板 RM 650–1,500 —— 选哪一个，看坏的是什么，不看型号。",
  },
  differentiator: {
    en: "The PCB fault page explains the blinking codes that point at a board. This one is the money question after the diagnosis: four ways to put a working board back in the unit, what each costs, and what you give up at each price.",
    ms: "Halaman kerosakan PCB menerangkan kod berkelip yang menunjuk ke papan. Yang ini soalan wang selepas diagnosis: empat cara meletakkan papan yang berfungsi kembali ke unit, berapa kosnya, dan apa yang anda korbankan pada setiap harga.",
    zh: "PCB 故障那篇解释指向主板的闪烁代码。这一篇讲诊断之后那笔钱：把一块能用的板装回机器有四条路，各自多少钱，每一档您放弃了什么。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/pcb-repair-vs-replace.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An air-conditioner control board held over a workbench, showing a darkened relay and a burnt track near the terminal block",
      ms: "Papan kawalan penghawa dingin dipegang di atas meja kerja, menunjukkan relay gelap dan trek terbakar berhampiran blok terminal",
      zh: "一块空调控制板放在工作台上，接线端子附近能看到发黑的继电器和烧焦的铜箔走线",
    },
  },
  body: {
    en: [
      {
        heading: "What the board is, and how it fails",
        paragraphs: [
          "The control board is the machine's nervous system. It reads the thermistors, drives the fan and the louvre motor, watches the safety inputs, and on an inverter unit it also tells the compressor how fast to run. When it fails, the unit may do nothing at all, may run for a minute and stop, may show a code, or may run the indoor fan with no cooling.",
          "Boards fail in two broad ways, and the difference matters for the price. Failures on the outside — a burnt relay, a blown varistor after a voltage spike, a corroded track near the terminal block, a dead transformer — are usually repairable by someone with a soldering iron and the right parts. Failures in the middle of the board — a failed microcontroller, a damaged inverter module, a burnt-out power section — usually are not.",
          "That is why the repair price on our list has two levels rather than one: PCB minor repair is RM 250–450 and PCB major repair is RM 450–650. The board is diagnosed first, at RM 150 for a PCB fault, and the quotation says which level it is and why.",
        ],
      },
      {
        heading: "The four ways to get cooling back",
        paragraphs: [
          "Repair. The original board is fixed and refitted. Nothing changes about the machine's behaviour, its codes or its features, and the old board's track record is known. This is the cheapest option when the fault is on the outside of the board — RM 250–450 for minor, RM 450–650 for major.",
          "Universal replacement. A generic board is fitted to replace the original, at RM 350–550. It is the fastest option when the original is unavailable, and it is common on older units whose model is out of production. The trade-off is honest and should be stated before the job: a universal board is wired to the machine's basic functions, and some model-specific behaviour — particular modes, display details, some timer functions — may not be reproduced. Ask which functions you keep.",
          "Original OEM replacement. A new board from the manufacturer, at RM 550–1,000. It preserves everything, because it is the same board. The question is availability: on a unit older than about eight years the OEM board may be out of stock locally, and the lead time can be weeks. If it is available and the machine is worth keeping, this is the cleanest answer.",
          "Inverter board replacement, at RM 650–1,500. Inverter boards are more complex and more expensive; they combine the control logic with the power stage that drives the compressor. There is rarely a universal equivalent, so the choice is usually repair, OEM, or a new unit.",
        ],
        table: {
          head: ["Option", "What it is", "Price on our list", "Best when"],
          rows: [
            ["PCB minor repair", "Outside-of-board fault repaired", "RM 250–450", "Burnt relay, track, varistor, transformer"],
            ["PCB major repair", "Heavier repair on the original board", "RM 450–650", "Damage beyond the edge of the board but still fixable"],
            ["Universal board", "Generic board wired to basic functions", "RM 350–550", "Original unavailable; older unit; budget first"],
            ["Original OEM board", "Manufacturer board, same part", "RM 550–1,000", "Board available; machine worth keeping"],
            ["Inverter board", "Control plus compressor drive stage", "RM 650–1,500", "Inverter unit, board confirmed failed"],
            ["Diagnosis", "Board fault identified before quoting", "RM 150", "Always — before any of the above"],
          ],
        },
      },
      {
        heading: "Repair or replace, decided by where the fault sits",
        paragraphs: [
          "The decision is not about how much you like the machine. It is about whether the fault is at the edge of the board or in the middle of it, and that is a visual and meter-based judgement made on the bench, not a guess made at the door.",
          "There is a second factor: the rest of the machine. A board is worth repairing on a unit whose compressor, coil and fan are healthy. It is not worth RM 650 of major repair on a ten-year-old non-inverter unit with a tired compressor, because the next failure is already queued. In that case the board price should be compared against the installation labour for a new unit — RM 360 to RM 460 on our list for a wall unit, before the unit itself is quoted.",
          "And there is a third: how the unit is used. A board in a shophouse cassette that runs twelve hours a day in a hot ceiling void lives a harder life than one in a bedroom. If the same board has failed twice, the third time is not bad luck — it is heat, supply quality, or both, and that is worth investigating before paying for another board.",
        ],
      },
      {
        heading: "What a universal board actually changes",
        paragraphs: [
          "A universal board is a legitimate repair, and it is often the only way to keep an older unit running. But it is a different board doing the same job, and the difference shows up in small ways that customers notice later: the remote may need to be replaced with the one supplied with the board, some display segments may not light, and functions that depended on the original firmware may be missing.",
          "None of that is a fault — it is the nature of the part. What is not acceptable is finding out after the invoice. Before a universal board is fitted, ask three things in writing: which remote will operate it, which functions will be lost, and what warranty the board carries. On our list the universal board is RM 350–550, against RM 550–1,000 for an original — the difference in price is the difference in behaviour, and both are honest if they are explained first.",
        ],
        bullets: [
          "Keep the original remote if the board supports it — confirm before fitting.",
          "Ask which modes and display functions will not work.",
          "Ask for the board's own warranty period, separately from the workmanship.",
        ],
      },
      {
        heading: "The questions that decide the invoice",
        paragraphs: [
          "A board diagnosis that ends in a number without these answers has skipped the part that matters.",
        ],
        bullets: [
          "What failed on the board, and where on the board is it?",
          "Is that a minor or major repair, and is the repaired board guaranteed?",
          "Is the original board still available, and what is the lead time if it is not in stock?",
          "If a universal board is proposed, which remote and which functions change?",
          "What is the age and condition of the rest of the machine — is this the last repair or the next one of several?",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa itu papan, dan bagaimana ia gagal",
        paragraphs: [
          "Papan kawalan ialah sistem saraf mesin. Ia membaca termistor, memacu kipas dan motor louvre, memantau input keselamatan, dan pada unit inverter ia juga memberitahu kompresor berapa laju untuk berjalan. Apabila ia gagal, unit mungkin tidak melakukan apa-apa, berjalan seminit lalu berhenti, menunjukkan kod, atau menghidupkan kipas dalam tanpa penyejukan.",
          "Papan gagal dalam dua cara besar, dan bezanya penting untuk harga. Kegagalan di luar — relay terbakar, varistor meletup selepas lonjakan voltan, trek berkarat berhampiran blok terminal, transformer mati — biasanya boleh dibaiki oleh orang yang ada besi pemateri dan alat ganti betul. Kegagalan di tengah papan — mikropengawal gagal, modul inverter rosak, bahagian kuasa terbakar — biasanya tidak.",
          "Sebab itu harga pembaikan dalam senarai kami ada dua tahap dan bukan satu: pembaikan kecil PCB RM 250–450 dan pembaikan besar PCB RM 450–650. Papan didiagnosis dahulu, pada RM 150 untuk kerosakan PCB, dan sebut harga menyatakan tahap mana dan mengapa.",
        ],
      },
      {
        heading: "Empat cara mendapatkan penyejukan semula",
        paragraphs: [
          "Baiki. Papan asal dibaiki dan dipasang semula. Tiada apa berubah pada tingkah laku mesin, kodnya atau cirinya, dan rekod papan lama diketahui. Ini pilihan termurah apabila kerosakan di luar papan — RM 250–450 untuk kecil, RM 450–650 untuk besar.",
          "Penggantian universal. Papan generik dipasang menggantikan yang asal, pada RM 350–550. Ia pilihan terpantas apabila yang asal tiada, dan biasa pada unit lama yang modelnya tidak lagi dikeluarkan. Pertukarannya jujur dan patut dinyatakan sebelum kerja: papan universal didawai kepada fungsi asas mesin, dan sesetengah tingkah laku khusus model — mod tertentu, butiran paparan, beberapa fungsi pemasa — mungkin tidak dihasilkan semula. Tanya fungsi mana yang anda kekalkan.",
          "Penggantian OEM asal. Papan baharu daripada pengeluar, pada RM 550–1,000. Ia mengekalkan segalanya, kerana ia papan yang sama. Persoalannya ketersediaan: pada unit lebih tua kira-kira lapan tahun, papan OEM mungkin tiada stok tempatan, dan masa menunggu boleh berminggu-minggu. Jika ia ada dan mesin itu wajar disimpan, ini jawapan paling bersih.",
          "Penggantian papan inverter, pada RM 650–1,500. Papan inverter lebih kompleks dan lebih mahal; ia menggabungkan logik kawalan dengan peringkat kuasa yang memacu kompresor. Jarang ada setara universal, jadi pilihannya biasanya baiki, OEM, atau unit baharu.",
        ],
        table: {
          head: ["Pilihan", "Apakah ia", "Harga dalam senarai kami", "Terbaik bila"],
          rows: [
            ["Pembaikan kecil PCB", "Kerosakan di luar papan dibaiki", "RM 250–450", "Relay, trek, varistor, transformer terbakar"],
            ["Pembaikan besar PCB", "Pembaikan lebih berat pada papan asal", "RM 450–650", "Kerosakan melepasi tepi papan tetapi masih boleh dibaiki"],
            ["Papan universal", "Papan generik didawai kepada fungsi asas", "RM 350–550", "Yang asal tiada; unit lama; bajet dahulu"],
            ["Papan OEM asal", "Papan pengeluar, alat ganti sama", "RM 550–1,000", "Ada stok; mesin wajar disimpan"],
            ["Papan inverter", "Kawalan serta peringkat pemacu kompresor", "RM 650–1,500", "Unit inverter, papan disahkan gagal"],
            ["Diagnosis", "Kerosakan papan dikenal pasti sebelum sebut harga", "RM 150", "Sentiasa — sebelum mana-mana di atas"],
          ],
        },
      },
      {
        heading: "Baiki atau ganti, ditentukan oleh kedudukan kerosakan",
        paragraphs: [
          "Keputusan bukan tentang berapa anda suka mesin itu. Ia tentang sama ada kerosakan di tepi papan atau di tengahnya, dan itu penilaian visual serta meter di bangku kerja, bukan tekaan di pintu.",
          "Ada faktor kedua: seluruh mesin. Papan wajar dibaiki pada unit yang kompresor, gegelung dan kipasnya sihat. Ia tidak wajar RM 650 pembaikan besar pada unit bukan inverter sepuluh tahun dengan kompresor uzur, kerana kegagalan seterusnya sudah beratur. Dalam kes itu harga papan patut dibandingkan dengan buruh pemasangan unit baharu — RM 360 hingga RM 460 dalam senarai kami untuk unit dinding, sebelum unitnya sendiri disebut.",
          "Dan ada faktor ketiga: cara unit digunakan. Papan dalam cassette kedai yang berjalan dua belas jam sehari dalam ruang siling panas hidup lebih keras daripada yang di bilik tidur. Jika papan yang sama sudah gagal dua kali, kali ketiga bukan nasib buruk — ia haba, kualiti bekalan, atau kedua-duanya, dan itu wajar disiasat sebelum membayar papan lain.",
        ],
      },
      {
        heading: "Apa sebenarnya berubah dengan papan universal",
        paragraphs: [
          "Papan universal ialah pembaikan yang sah, dan selalunya satu-satunya cara mengekalkan unit lama berjalan. Tetapi ia papan berbeza melakukan kerja yang sama, dan bezanya muncul dalam cara kecil yang pelanggan perasan kemudian: alat kawalan jauh mungkin perlu diganti dengan yang dibekalkan bersama papan, sesetengah segmen paparan mungkin tidak menyala, dan fungsi yang bergantung pada firmware asal mungkin tiada.",
          "Tiada satu pun itu kerosakan — ia sifat alat ganti. Yang tidak boleh diterima ialah mengetahuinya selepas invois. Sebelum papan universal dipasang, tanya tiga perkara secara bertulis: alat kawalan mana yang akan mengendalikannya, fungsi mana yang hilang, dan jaminan apa yang dibawa papan itu. Dalam senarai kami papan universal RM 350–550, berbanding RM 550–1,000 untuk yang asal — beza harga itu ialah beza tingkah laku, dan kedua-duanya jujur jika dijelaskan dahulu.",
        ],
        bullets: [
          "Kekalkan alat kawalan asal jika papan menyokongnya — pastikan sebelum dipasang.",
          "Tanya mod dan fungsi paparan mana yang tidak akan berfungsi.",
          "Minta tempoh jaminan papan itu sendiri, berasingan daripada mutu kerja.",
        ],
      },
      {
        heading: "Soalan yang menentukan invois",
        paragraphs: [
          "Diagnosis papan yang berakhir dengan satu angka tanpa jawapan ini telah melangkau bahagian yang penting.",
        ],
        bullets: [
          "Apa yang gagal pada papan, dan di mana pada papan?",
          "Adakah itu pembaikan kecil atau besar, dan adakah papan yang dibaiki dijamin?",
          "Adakah papan asal masih ada, dan berapa masa menunggu jika tiada stok?",
          "Jika papan universal dicadangkan, alat kawalan dan fungsi mana yang berubah?",
          "Berapa usia dan keadaan seluruh mesin — adakah ini pembaikan terakhir atau yang seterusnya daripada beberapa?",
        ],
      },
    ],
    zh: [
      {
        heading: "主板是什么，它是怎么坏的",
        paragraphs: [
          "控制板是机器的神经系统：读温度传感器、驱动风扇和导风马达、看安全输入；变频机上它还告诉压缩机该跑多快。它坏了，机器可能完全没反应、跑一分钟就停、显示代码，或者室内风扇转着却完全不制冷。",
          "板子坏分两大类，这个区别决定价钱。板子外围的故障 —— 继电器烧了、电压冲击打爆压敏电阻、端子附近的铜箔腐蚀、变压器死了 —— 有烙铁和零件的师傅通常能修。板子中间的故障 —— 单片机坏了、变频模块击穿、功率部分烧穿 —— 通常修不了。",
          "所以我们表上的维修价格分两档：PCB 小修 RM 250–450、PCB 大修 RM 450–650。先诊断，PCB 故障诊断 RM 150，报价里要写清是哪一档、为什么。",
        ],
      },
      {
        heading: "让机器重新冷的四条路",
        paragraphs: [
          "修。原板修好装回去。机器的行为、代码、功能都不变，旧板的底细也清楚。故障在板子外围时，这是最便宜的选项 —— 小修 RM 250–450，大修 RM 450–650。",
          "换通用板。装一块通用板替代原板，RM 350–550。原板没货时这是最快的路，机型停产的老机器上很常见。它的取舍要老实说在前面：通用板只接机器的基础功能，某些机型特有的行为 —— 特定模式、显示细节、部分定时功能 —— 可能还原不了。要问清楚自己保住了哪些功能。",
          "换原厂板。厂家出的新板，RM 550–1,000。它保留全部功能，因为它就是同一块板。问题是货：超过大约八年的机器，原厂板本地可能没货，等的周期可能几周。有货、机器又值得留，这是最干净的答案。",
          "换变频板，RM 650–1,500。变频板更复杂也更贵：它把控制逻辑和驱动压缩机的功率级做在一起。很少有什么通用替代，所以选项通常是修、原厂，或者换机。",
        ],
        table: {
          head: ["选项", "是什么", "我们表上的价钱", "适合什么时候"],
          rows: [
            ["PCB 小修", "修板子外围的故障", "RM 250–450", "继电器、走线、压敏电阻、变压器烧了"],
            ["PCB 大修", "在原板上做更重的维修", "RM 450–650", "故障超出了板边、但还修得了"],
            ["通用板", "接基础功能的通用板", "RM 350–550", "原板没货、老机器、预算优先"],
            ["原厂板", "厂家的同型号板", "RM 550–1,000", "有货、机器值得留"],
            ["变频板", "控制加压缩机驱动级", "RM 650–1,500", "变频机、已确认板子坏了"],
            ["诊断", "报价之前先把板子问题查清", "RM 150", "每一次 —— 在上面所有选项之前"],
          ],
        },
      },
      {
        heading: "修还是换，由故障的位置决定",
        paragraphs: [
          "这题不是看您多喜欢这台机器，而是看故障在板边还是板心 —— 这是在工作台上用眼睛和表判断的，不是在门口猜的。",
          "第二个因素：机器其余部分。压缩机、盘管、风扇都健康，板子就值得修；一台十年、压缩机已经疲态毕露的定频机，不值得花 RM 650 做大修，因为下一次故障已经排好队了。那种情况下，板子的价钱应该拿去跟新机的安装工钱比 —— 壁挂机我们表上 RM 360 到 RM 460，机器本身另报。",
          "第三个因素：机器怎么用。店屋卡式机的主板，一天十二小时待在闷热的天花里，寿命比卧室那块短。同一块板坏过两次，第三次不是运气差 —— 是热、是供电质量，或者两者都有；再买一块之前，值得先查这两件事。",
        ],
      },
      {
        heading: "通用板到底改变了什么",
        paragraphs: [
          "通用板是正当的维修，往往也是让老机器继续跑的唯一办法。但它是另一块板做同一件事，差别会以一些小事的方式后出现：遥控可能要换成板子配的那支、部分显示段不亮、依赖原厂固件的功能可能没有。",
          "这些都不是故障 —— 是这个零件的性质。不能接受的是等出单之后才知道。装通用板之前，要书面问清三件事：用哪支遥控操作、会丢哪些功能、板子本身保多久。我们表上通用板 RM 350–550，原厂 RM 550–1,000 —— 价差就是行为差异，先讲清楚，两个都诚实。",
        ],
        bullets: [
          "板子支持的话，留住原来的遥控 —— 装之前确认。",
          "问清哪些模式和显示功能会失效。",
          "板子本身的保修期要单独问，跟施工保修分开。",
        ],
      },
      {
        heading: "决定这张单的几句问话",
        paragraphs: [
          "一个只给出数字、答不出下面这些的主板诊断，跳过的正是要紧的部分。",
        ],
        bullets: [
          "板子上坏的是什么，在板子的哪个位置？",
          "算小修还是大修，修好的板保不保？",
          "原厂板还有货吗？没货的话等多久？",
          "如果建议通用板，换哪支遥控、哪些功能会变？",
          "机器其余部分几年了、状态怎样 —— 这是最后一次修，还是后面还有几次？",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can a PCB always be repaired?",
        answer: "No. Faults at the edge of the board — a relay, a track, a varistor, a transformer — are usually repairable at RM 250–450. Faults through the middle, such as a failed microcontroller or a damaged inverter module, usually are not, and the honest answer then is a replacement board or a new unit.",
      },
      {
        question: "Is a universal board as good as the original?",
        answer: "It is a working board, not an identical one. It restores the basic functions and often needs its own remote, while some model-specific modes or display details may not work. Ask before fitting which remote will operate it and which functions will be lost, and ask what warranty the board itself carries.",
      },
      {
        question: "How long does an original board take to arrive?",
        answer: "On current models, days. On units older than about eight years the OEM board may no longer be stocked locally, and the lead time can run to weeks — which is why a universal board is often proposed for older machines. Get the lead time in writing before deciding to wait.",
      },
      {
        question: "Why is an inverter board so much more expensive?",
        answer: "It combines the control logic with the power stage that drives the compressor at variable speed, so there is more of everything on it — and there is rarely a universal equivalent. On our list, inverter board replacement is RM 650–1,500 against RM 350–550 for a universal board on a non-inverter unit.",
      },
      {
        question: "If my board keeps failing, should I replace the aircond?",
        answer: "A second failure in a hot ceiling void is a signal, not bad luck — heat and supply quality kill boards. If the machine is over ten years old and the rest of it is worn, the board price is better compared against installation labour for a new unit (RM 360–460 for a wall unit) than spent on a third board.",
      },
    ],
    ms: [
      {
        question: "Bolehkah PCB sentiasa dibaiki?",
        answer: "Tidak. Kerosakan di tepi papan — relay, trek, varistor, transformer — biasanya boleh dibaiki pada RM 250–450. Kerosakan di tengah, seperti mikropengawal gagal atau modul inverter rosak, biasanya tidak, dan jawapan jujurnya ialah papan pengganti atau unit baharu.",
      },
      {
        question: "Adakah papan universal sebaik yang asal?",
        answer: "Ia papan yang berfungsi, bukan papan yang sama. Ia mengembalikan fungsi asas dan selalunya perlukan alat kawalan sendiri, manakala sesetengah mod khusus model atau butiran paparan mungkin tidak berfungsi. Tanya sebelum dipasang alat kawalan mana yang akan mengendalikannya dan fungsi mana yang hilang, dan tanya jaminan papan itu sendiri.",
      },
      {
        question: "Berapa lama papan asal sampai?",
        answer: "Pada model semasa, beberapa hari. Pada unit lebih tua kira-kira lapan tahun, papan OEM mungkin tidak lagi distok tempatan, dan masa menunggu boleh sampai berminggu-minggu — sebab itu papan universal sering dicadangkan untuk mesin lama. Dapatkan masa menunggu secara bertulis sebelum memutuskan untuk menunggu.",
      },
      {
        question: "Mengapa papan inverter jauh lebih mahal?",
        answer: "Ia menggabungkan logik kawalan dengan peringkat kuasa yang memacu kompresor pada kelajuan berubah, jadi ada lebih banyak segala-galanya di atasnya — dan jarang ada setara universal. Dalam senarai kami, penggantian papan inverter RM 650–1,500 berbanding RM 350–550 untuk papan universal pada unit bukan inverter.",
      },
      {
        question: "Jika papan saya terus gagal, patutkah saya ganti aircond?",
        answer: "Kegagalan kedua dalam ruang siling panas ialah isyarat, bukan nasib buruk — haba dan kualiti bekalan membunuh papan. Jika mesin berusia lebih sepuluh tahun dan selebihnya uzur, harga papan lebih baik dibandingkan dengan buruh pemasangan unit baharu (RM 360–460 untuk unit dinding) daripada dibelanjakan pada papan ketiga.",
      },
    ],
    zh: [
      {
        question: "主板都能修吗？",
        answer: "不是。板子外围的故障 —— 继电器、走线、压敏电阻、变压器 —— 一般 RM 250–450 修得了。板子中间的故障，比如单片机坏了或变频模块击穿，一般修不了；这时候老实的答案是换板或者换机。",
      },
      {
        question: "通用板跟原厂板一样好吗？",
        answer: "它是一块能用的板，不是同一块板。它恢复基础功能，通常还要用自己配的遥控；某些机型特有的模式或显示细节可能用不了。装之前问清：用哪支遥控、会丢哪些功能、板子本身保多久。",
      },
      {
        question: "原厂板要等多久？",
        answer: "现款机型几天。超过大约八年的机器，原厂板本地可能已经没库存，等货可能几周 —— 这也是老机器常被建议用通用板的原因。决定要不要等之前，把交期拿成书面的。",
      },
      {
        question: "变频板为什么贵那么多？",
        answer: "它把控制逻辑和驱动压缩机变速运行的功率级做在一起，上面什么都更多 —— 而且几乎没有什么通用替代。我们表上变频板更换 RM 650–1,500，而定频机的通用板是 RM 350–550。",
      },
      {
        question: "板子一直坏，是不是该换空调了？",
        answer: "在闷热天花里坏第二次是信号，不是运气 —— 热和供电质量会杀板。机器超过十年、其余部分也已经磨损，板子的钱拿去跟新机安装工钱比（壁挂 RM 360–460）比买第三块板划算。",
      },
    ],
  },
  related: {
    services: ["repair", "maintenance", "commercial"],
    problems: ["pcb", "blinkingLight", "notTurningOn"],
    posts: ["capacitor-vs-compressor-failure", "aircond-repair-or-replace"],
  },
};

export default post;
