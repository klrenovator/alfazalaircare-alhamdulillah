import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-handover-defects-dlp",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Handover defects: the air-cond list",
    ms: "Kecacatan serahan: senarai aircond",
    zh: "交楼验收的空调清单",
  },
  excerpt: {
    en: "Before the defect period closes, the air-cond is the easiest thing to test and the least likely to be tested. What to run, and what to photograph.",
    ms: "Sebelum tempoh kecacatan tamat, aircond paling mudah diuji dan paling jarang diuji. Apa yang perlu dijalankan, dan apa yang perlu digambar.",
    zh: "缺陷责任期结束之前，空调是最容易测、也最少被测的东西。测哪些、怎么写一条真的会被修的缺陷、以及拍什么。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-handover-defects-dlp.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A defect inspector photographing a newly installed wall-mounted unit with a phone and a laser thermometer",
      ms: "Pemeriksa kecacatan mengambil gambar unit dinding yang baru dipasang dengan telefon dan termometer laser",
      zh: "验收人员用手机和激光温度计拍摄刚装好的壁挂机",
    },
  },
  body: {
    en: [
      {
        heading: "Why the air-cond gets skipped at handover",
        paragraphs: [
          "A handover checklist is built around finishes: tiles, paint, doors, leaks you can see. Air-cond is tested once — switched on, feels cold, tick — and then the defect liability period runs out while the real faults, which only appear under load in a Malaysian afternoon, are still waiting to happen.",
          "The window matters because repairs after that period are the owner's. A leaking valve, a missing insulation section, an undersized drain or a unit with the wrong charge all cost money — and all of them are visible, or provable, in the first weeks if anyone looks.",
          "This is the list for that look. It takes an hour for a typical apartment and half a day for a house with five units, and it is the cheapest hour in the whole handover.",
        ],
      },
      {
        heading: "What to run, unit by unit",
        paragraphs: [
          "Cooling: set to 16°C, fan high, run for twenty minutes, and measure the supply air with a thermometer. Eight to twelve degrees below room temperature after twenty minutes is a working unit; three degrees is a unit that will be a complaint in month two.",
          "Drainage: pour a litre of water into the indoor unit's drain pan — or ask the technician to — and watch it leave. On a cassette, run it long enough for the pump to cycle twice. A slow drain passes at handover and stains in the wet season.",
          "Noise and vibration: listen at start-up, then at low fan, then through a louvre sweep. A rattle at handover is a bracket, a panel or a pipe touching a wall, and it is much cheaper to fix now.",
          "Outdoors: the bracket, the wall penetration, the insulation on the pipe run, and whether the drain water lands somewhere sensible rather than on a neighbour's ledge.",
        ],
        table: {
          head: ["Check", "Pass looks like", "Fail looks like", "Photograph"],
          rows: [
            ["Cooling after 20 minutes", "8–12°C below room temperature", "3–5°C drop, or short cycling", "Thermometer reading and the remote"],
            ["Drain with a litre poured", "Runs away freely, no gurgle", "Slow, or water at the casing", "The pour, and where it exits"],
            ["Cassette pump", "Cycles twice, pan empty", "Pan holds water, pump silent", "Pan after the test"],
            ["Noise at three fan speeds", "Constant, no rattle", "Rattle that changes with speed", "Video with sound"],
            ["Outdoor bracket and insulation", "Coated, insulated, dry wall", "Rust at weld, split insulation", "Close-up of the bracket"],
            ["Pipe run and wall penetration", "Sealed, insulated to the wall", "Gap, exposed copper, damp patch", "Wide shot with the wall"],
          ],
        },
      },
      {
        heading: "How to write a defect that gets fixed",
        paragraphs: [
          "A defect that says \"air-cond not cold\" gets a technician who switches it on, feels cold air, and closes the ticket. A defect that says \"Unit A-12-3: supply air 26°C after 20 minutes at 16°C setting, outdoor valve frosting at 15 minutes, filter clean\" cannot be closed that way.",
          "The pattern is: unit label, the test performed, the measured result, and the condition at the time. One sentence, four facts.",
          "Do the same for every item: \"Unit B-08-1: drain overflows at the casing when one litre is poured into the pan; water exits at the casing joint, not the drain pipe.\" That is a defect a contractor can schedule, and a committee can read.",
        ],
      },
      {
        heading: "The photographs that decide the argument",
        paragraphs: [
          "Take four per unit: the unit in place with its label visible, the outdoor unit with the bracket, the pipe run along the wall, and the thermometer or the pouring test while it is happening.",
          "Photograph the same four positions again after the fix. A before-and-after pair is the difference between a defect that is argued for six months and one that is closed in a week.",
          "Keep the files named by unit, not by date. In two years, when the same unit fails again, the file name is what makes the history findable.",
        ],
      },
      {
        heading: "The paper the building should keep",
        paragraphs: [
          "At handover, ask for the as-built unit schedule: label, system, capacity, and the date each unit was commissioned. Ask for the warranty documents per unit, and for the names of the installing contractor and the brand's service partner.",
          "Those four things decide who pays for the first failure after the defect period. Without them, every repair starts with a search for a serial number and a phone call to a number that no longer answers.",
          "If the developer cannot produce a unit schedule, the defect list you built at handover becomes the schedule — which is one more reason to label every unit before you start testing.",
        ],
      },
      {
        heading: "When to bring in your own technician",
        paragraphs: [
          "For a single apartment, the checklist above is enough for most buyers. For a house with five units, a shoplot with a cassette system, or any property where the developer's contractor will be the one fixing the defects, an independent hour of testing is worth more than the argument it prevents.",
          "Bring them before the defect liability period closes, not after. A report issued inside the period is a defect claim; the same report a month later is a quotation.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kenapa aircond dilangkau semasa serahan",
        paragraphs: [
          "Senarai semak serahan dibina sekitar kemasan: jubin, cat, pintu, kebocoran yang kelihatan. Aircond diuji sekali — dihidupkan, terasa sejuk, tanda — dan kemudian tempoh liabiliti kecacatan tamat sementara kerosakan sebenar, yang hanya muncul di bawah beban pada petang Malaysia, masih menunggu untuk berlaku.",
          "Tetingkap itu penting kerana pembaikan selepas tempoh itu milik pemilik. Injap bocor, bahagian penebat hilang, saliran bersaiz kecil atau unit dengan cas salah semuanya menelan belanja — dan semuanya kelihatan, atau boleh dibuktikan, dalam minggu-minggu pertama jika ada yang melihat.",
          "Inilah senarai untuk melihat itu. Ia mengambil sejam untuk apartmen biasa dan separuh hari untuk rumah dengan lima unit, dan ia ialah jam termurah dalam seluruh serahan.",
        ],
      },
      {
        heading: "Apa yang perlu dijalankan, unit demi unit",
        paragraphs: [
          "Penyejukan: tetapkan 16°C, kipas tinggi, jalankan dua puluh minit, dan ukur udara bekalan dengan termometer. Lapan hingga dua belas darjah di bawah suhu bilik selepas dua puluh minit ialah unit yang berfungsi; tiga darjah ialah unit yang akan menjadi aduan pada bulan kedua.",
          "Saliran: tuang satu liter air ke dalam dulang takungan unit dalam — atau minta juruteknik berbuat demikian — dan lihat ia keluar. Pada cassette, jalankan cukup lama untuk pam berkitar dua kali. Saliran perlahan lulus semasa serahan dan meninggalkan noda pada musim hujan.",
          "Bunyi dan getaran: dengar semasa dihidupkan, kemudian pada kipas rendah, kemudian sepanjang ayunan louvre. Bunyi bergetar semasa serahan ialah pendakap, panel atau paip yang menyentuh dinding, dan jauh lebih murah dibaiki sekarang.",
          "Di luar: pendakap, penembusan dinding, penebat pada laluan paip, dan sama ada air saliran jatuh ke tempat yang wajar dan bukan ke birai jiran.",
        ],
        table: {
          head: ["Pemeriksaan", "Lulus kelihatan seperti", "Gagal kelihatan seperti", "Gambar"],
          rows: [
            ["Penyejukan selepas 20 minit", "8–12°C di bawah suhu bilik", "Penurunan 3–5°C, atau kitaran pendek", "Bacaan termometer dan alat kawalan"],
            ["Saliran dengan satu liter dituang", "Mengalir lancar, tiada gelenyar", "Perlahan, atau air pada selongsong", "Tuangan, dan di mana ia keluar"],
            ["Pam cassette", "Berkitar dua kali, dulang kosong", "Dulang menakung air, pam senyap", "Dulang selepas ujian"],
            ["Bunyi pada tiga kelajuan kipas", "Konsisten, tiada getaran", "Bergetar yang berubah dengan kelajuan", "Video dengan bunyi"],
            ["Pendakap luar dan penebat", "Bersalut, bertebat, dinding kering", "Karat pada kimpalan, penebat terbelah", "Gambar dekat pendakap"],
            ["Laluan paip dan penembusan dinding", "Dimeterai, bertebat hingga dinding", "Jurang, tembaga terdedah, kesan lembap", "Gambar luas dengan dinding"],
          ],
        },
      },
      {
        heading: "Cara menulis kecacatan yang dibaiki",
        paragraphs: [
          "Kecacatan yang menyebut \"aircond tidak sejuk\" mendapat juruteknik yang menghidupkannya, merasakan udara sejuk, dan menutup tiket. Kecacatan yang menyebut \"Unit A-12-3: udara bekalan 26°C selepas 20 minit pada tetapan 16°C, injap luar berfros pada 15 minit, penapis bersih\" tidak boleh ditutup begitu.",
          "Polanya ialah: label unit, ujian yang dijalankan, keputusan yang diukur, dan keadaan pada masa itu. Satu ayat, empat fakta.",
          "Buat sama untuk setiap perkara: \"Unit B-08-1: saliran melimpah pada selongsong apabila satu liter dituang ke dalam dulang; air keluar pada sambungan selongsong, bukan paip saliran.\" Itu kecacatan yang boleh dijadualkan oleh kontraktor, dan dibaca oleh jawatankuasa.",
        ],
      },
      {
        heading: "Gambar yang menentukan hujah",
        paragraphs: [
          "Ambil empat setiap unit: unit di tempatnya dengan label kelihatan, unit luar dengan pendakap, laluan paip di sepanjang dinding, dan termometer atau ujian tuangan semasa ia berlaku.",
          "Gambar empat kedudukan yang sama selepas pembaikan. Pasangan sebelum-dan-selepas ialah perbezaan antara kecacatan yang dihujahkan enam bulan dan yang ditutup dalam seminggu.",
          "Simpan fail dinamakan mengikut unit, bukan mengikut tarikh. Dalam dua tahun, apabila unit yang sama gagal lagi, nama fail itulah yang menjadikan sejarah boleh dicari.",
        ],
      },
      {
        heading: "Dokumen yang patut disimpan oleh bangunan",
        paragraphs: [
          "Semasa serahan, minta jadual unit as-built: label, sistem, kapasiti, dan tarikh setiap unit dikomersialkan. Minta dokumen waranti setiap unit, dan nama kontraktor pemasang serta rakan servis jenama.",
          "Empat perkara itu menentukan siapa membayar kegagalan pertama selepas tempoh kecacatan. Tanpanya, setiap pembaikan bermula dengan mencari nombor siri dan menelefon nombor yang tidak lagi dijawab.",
          "Jika pemaju tidak dapat mengeluarkan jadual unit, senarai kecacatan yang anda bina semasa serahan menjadi jadual itu — satu lagi sebab untuk melabel setiap unit sebelum anda mula menguji.",
        ],
      },
      {
        heading: "Bila perlu bawa juruteknik sendiri",
        paragraphs: [
          "Untuk satu apartmen, senarai semak di atas memadai bagi kebanyakan pembeli. Untuk rumah dengan lima unit, kedai dengan sistem cassette, atau apa-apa hartanah di mana kontraktor pemaju akan menjadi pihak yang membaiki kecacatan, sejam ujian bebas bernilai lebih daripada pertengkaran yang ia halang.",
          "Bawa mereka sebelum tempoh liabiliti kecacatan tamat, bukan selepasnya. Laporan yang dikeluarkan dalam tempoh itu ialah tuntutan kecacatan; laporan yang sama sebulan kemudian ialah sebut harga.",
        ],
      },
    ],
    zh: [
      {
        heading: "交楼时空调为什么总是被跳过",
        paragraphs: [
          "交楼清单是围着「面」写的：瓷砖、油漆、门、看得见的漏水。空调只测一次 —— 开机、感觉凉、打勾 —— 然后缺陷责任期在走，而真正的故障（只有在马来西亚的下午、带负荷时才出现的那种）还在等着发生。",
          "这个窗口很关键，因为期后维修是业主自己的钱。漏的阀、少了一段保温、排水口径不够、冷媒充错量，全都要花钱 —— 而这些在前几周里都是看得见、或者举得出证的，只要有人去看。",
          "这一份就是「去看」用的清单。普通公寓一小时，五台机器的房子半天，是整个交楼里最便宜的一小时。",
        ],
      },
      {
        heading: "逐台要跑哪些",
        paragraphs: [
          "制冷：设 16°C、风量最大、跑二十分钟，用温度计测出风。二十分钟后比室温低八到十二度，是一台正常的机器；只低三度，是一台会在第二个月变成投诉的机器。",
          "排水：往室内机接水盘里倒一升水（或者让技师倒），看它走。卡式机要跑到泵循环两次。排水慢的机器交楼时过关，雨季就在天花上留印。",
          "噪音和震动：开机时听、低风时听、导风扫一遍时听。交楼时就在响的，是支架、面板或者管子蹭着墙 —— 现在修便宜得多。",
          "室外：支架、穿墙位置、管路的保温、以及排出去的水是否落在合理的地方，而不是邻居的檐台。",
        ],
        table: {
          head: ["检查项", "通过的样子", "不通过的样子", "拍什么"],
          rows: [
            ["二十分钟后的制冷", "比室温低 8–12°C", "只降 3–5°C，或者频繁启停", "温度计读数加遥控器"],
            ["倒一升水测排水", "畅快流走、不咕噜", "很慢，或者机壳出水", "倒的过程，以及出水位置"],
            ["卡式机排水泵", "循环两次，盘是空的", "盘里存水，泵没声音", "测完的接水盘"],
            ["三个风速下的噪音", "稳定、没有抖动声", "随风速变化的抖动", "带声音的视频"],
            ["室外支架与保温", "有涂层、有保温、墙面干燥", "焊口起锈、保温开裂", "支架特写"],
            ["管路与穿墙位置", "封好、保温到墙面", "有缝隙、铜管裸露、墙面湿痕", "带墙面的全景"],
          ],
        },
      },
      {
        heading: "怎么写一条真的会被修的缺陷",
        paragraphs: [
          "写「空调不冷」，来的人开一下、感觉到冷风、单子就关了。写「A-12-3 机：设 16°C 运行 20 分钟后出风 26°C，室外阀在第 15 分钟结霜，滤网干净」—— 这样关不掉。",
          "公式是：机位编号、做了哪个测试、测到多少、当时的状态。一句话，四个事实。",
          "每一条都这样写：「B-08-1 机：向接水盘倒入一升水后机壳溢水；水从机壳接缝出来，不从排水管走。」这是承包方能排期、管委会能读懂的一条缺陷。",
        ],
      },
      {
        heading: "定案靠的那几张照片",
        paragraphs: [
          "每台拍四张：带编号的整机、带支架的室外机、沿墙的管路、以及温度计或倒水测试正在进行的那一刻。",
          "修完再拍同样四个位置。前后一对，就是「吵六个月」和「一周关掉」的差别。",
          "文件按机位编号命名，不要按日期。两年后同一台机器再出问题，是文件名让这段历史找得回来。",
        ],
      },
      {
        heading: "这栋楼该留下的纸",
        paragraphs: [
          "交楼时要一份竣工机位表：编号、系统、能力、以及每台的调试日期。再要每台的保修文件，以及安装承包商和品牌服务伙伴的名字。",
          "这四样决定了缺陷期之后第一次故障谁付钱。没有它们，每一次维修都从「找铭牌、打一个已经没人接的号码」开始。",
          "如果开发商拿不出机位表，那么你在交楼时自己建的缺陷清单就是那张表 —— 这也是「测试之前先贴编号」的又一个理由。",
        ],
      },
      {
        heading: "什么时候该请自己的技师",
        paragraphs: [
          "一套公寓，上面这份清单对多数买家够用。五台机器的房子、带卡式系统的店面、或者任何「修缺陷的还是开发商那批人」的物业，独立测的那一小时，比它避免的争吵值钱。",
          "要在缺陷责任期结束**之前**请，不能之后。期内出的报告是缺陷索赔；一个月后同样的报告，是一份报价。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How long is the defect liability period?",
        answer:
          "It is set by your sale and purchase agreement, and it varies — commonly twelve to twenty-four months from handover. Read the clause before you plan the testing, because everything has to be claimed inside it.",
      },
      {
        question: "Can I test the air-cond myself at handover?",
        answer:
          "The cooling and pouring tests, yes, with a cheap thermometer. Anything involving pressures, charge or the electrical side needs a technician, and those are exactly the faults that decide the next five years.",
      },
      {
        question: "What if the developer refuses to fix an item on my list?",
        answer:
          "The measured number is what carries it. A claim written as \"26°C supply air after 20 minutes\" is hard to dispute; \"not cold enough\" is a matter of opinion, and opinions do not survive a handover meeting.",
      },
      {
        question: "Can a defect be raised after the DLP has expired?",
        answer:
          "It can be raised, but it is no longer the developer's obligation. That is why the air-cond belongs on the handover list even when it runs: a unit that cools in the first week can still be short of gas by the fourth.",
      },
      {
        question: "What if the developer sends their own technician?",
        answer:
          "Accept it, and ask for the reading, not the opinion: superheat or subcool, gas pressure, and the temperature drop across the coil. A number written on the report is what wins the argument later.",
      },
    ],
    ms: [
      {
        question: "Berapa lama tempoh liabiliti kecacatan?",
        answer:
          "Ia ditetapkan oleh perjanjian jual beli anda, dan ia berbeza — biasanya dua belas hingga dua puluh empat bulan dari serahan. Baca klausa itu sebelum merancang ujian, kerana segala-galanya mesti dituntut di dalamnya.",
      },
      {
        question: "Bolehkah saya menguji aircond sendiri semasa serahan?",
        answer:
          "Ujian penyejukan dan tuangan, boleh, dengan termometer murah. Apa-apa yang melibatkan tekanan, cas atau bahagian elektrik memerlukan juruteknik, dan itulah tepatnya kerosakan yang menentukan lima tahun seterusnya.",
      },
      {
        question: "Bagaimana jika pemaju enggan membaiki item dalam senarai saya?",
        answer:
          "Angka yang diukur itulah yang membawanya. Tuntutan yang ditulis sebagai \"udara bekalan 26°C selepas 20 minit\" sukar dipertikaikan; \"tidak cukup sejuk\" ialah pendapat, dan pendapat tidak bertahan dalam mesyuarat serahan.",
      },
      {
        question: "Bolehkah kecacatan dibangkitkan selepas DLP tamat?",
        answer:
          "Boleh dibangkitkan, tetapi ia bukan lagi kewajipan pemaju. Sebab itulah aircond perlu ada dalam senarai serahan walaupun ia berfungsi: unit yang sejuk pada minggu pertama boleh kekurangan gas pada minggu keempat.",
      },
      {
        question: "Bagaimana jika pemaju menghantar juruteknik mereka sendiri?",
        answer:
          "Terima, dan minta bacaan, bukan pendapat: superheat atau subcool, tekanan gas, dan penurunan suhu merentas gegelung. Nombor yang ditulis dalam laporan itulah yang menang kemudian.",
      },
    ],
    zh: [
      {
        question: "缺陷责任期有多长？",
        answer:
          "由你的买卖合同定，各项目不同 —— 一般从交楼起十二到二十四个月。先读那一条再安排测试，因为所有东西都必须期内索赔。",
      },
      {
        question: "交楼时我自己能测空调吗？",
        answer:
          "制冷和倒水这两项可以，一支便宜的温度计就够。涉及压力、冷媒量、电气部分的，得请技师 —— 而那恰恰是决定接下来五年的那些故障。",
      },
      {
        question: "开发商不肯修我清单上的项目怎么办？",
        answer:
          "靠测出来的数字。写成「运行 20 分钟后出风 26°C」很难辩；写成「不够冷」就是观点，而观点过不了交楼会议。",
      },
      {
        question: "缺陷保证期过了还能报缺陷吗？",
        answer:
          "可以报，但已不是发展商的责任。这也是空调必须写进交场清单的原因：第一周会冷的机器，第四周可能已经少冷媒了。",
      },
      {
        question: "发展商派自己的技师来怎么办？",
        answer:
          "接受，但要读数，不要听说法：过热度或过冷度、冷媒压力、翅片前后的温差。写在报告上的数字，才是日后争得赢的东西。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "waterLeaking", "freezing"],
    posts: ["landlord-or-tenant-aircond-repairs", "aircond-installation-checklist", "aircond-scope-of-work-tender"],
  },
};

export default post;
