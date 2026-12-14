import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "landlord-or-tenant-aircond-repairs",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "Landlord or tenant: who pays?",
    ms: "Tuan rumah atau penyewa: siapa bayar",
    zh: "房东还是租户：维修谁出钱",
  },
  excerpt: {
    en: "The air-cond clause is where office and shop tenancies are won and lost. What fair wear means, and how to split a repair without a fight.",
    ms: "Klausa aircond ialah tempat penyewaan pejabat dan kedai dimenangi atau kalah. Apa maksud haus wajar, dan cara memisahkan pembaikan.",
    zh: "办公室和店面的租约，往往就输赢在空调那一条。什么叫「合理磨损」、怎么分开一笔维修不吵架，以及那份一句话定案的记录。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/landlord-or-tenant-aircond-repairs.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A tenancy agreement, a condition checklist and a set of keys on a table, with a wall-mounted unit behind",
      ms: "Perjanjian sewaan, senarai semak keadaan dan satu set kunci di atas meja, dengan unit dinding di belakang",
      zh: "桌上的租约、状况检查表和钥匙，背景是一台壁挂机",
    },
  },
  body: {
    en: [
      {
        heading: "The clause nobody reads until the unit fails",
        paragraphs: [
          "A tenancy agreement says something about air-cond, usually in one line: \"tenant to maintain the air-cond units in good working order\". That line is the source of most of the arguments, because it does not distinguish between cleaning, wearing out, and breaking.",
          "Three things are being blurred. Consumable maintenance, which is regular and predictable. Fair wear, which is the machine reaching the end of a part's life through normal use. And damage, which is something that happened because of how the premises were used.",
          "A clause that separates those three is short, and it prevents almost every dispute. A clause that does not gives both sides an argument they can win.",
        ],
      },
      {
        heading: "Cleaning is almost always the tenant's",
        paragraphs: [
          "Filters, servicing, chemical washes — the routine that keeps a working unit working — normally sits with whoever occupies the space, because they control the load: the kitchen, the smoking area, the twenty staff and the printer room.",
          "That is reasonable, and it is also where tenants lose money by skipping it. A tenant who never services a unit for two years hands back a machine that needs an overhaul, and the deposit conversation becomes about a coil nobody can photograph.",
          "The practical answer is a service record: date, units covered, what was done, invoice. Four of those over two years is proof that the tenant did the routine, and it moves the conversation to what actually broke.",
        ],
      },
      {
        heading: "Repairs split on cause, not on who is annoyed",
        paragraphs: [
          "A failed pump, a leaking valve, a control board, a compressor — these are repairs to the system itself, and in most tenancies they belong to the landlord, because they are the building's asset failing rather than the tenant's use damaging it.",
          "Damage belongs to the tenant: a unit that died because the filter was never cleaned, a coil eaten by grease in a kitchen with no hood, a bracket bent by stacking stock against it, a unit run with a known leak for a year.",
          "In between sit the grey cases, and they are decided by evidence, not by argument: was it serviced, when, by whom, and what did the report say. That is why the record matters more than the clause.",
        ],
        table: {
          head: ["Item", "Usually", "Why", "Evidence that settles it"],
          rows: [
            ["Filters, servicing, chemical wash", "Tenant", "Occupier controls the load", "Service invoices with dates"],
            ["Drain pump, valve, board, compressor", "Landlord", "System failure, not use", "Technician's finding, in writing"],
            ["Coil destroyed by grease or neglect", "Tenant", "Use, not age", "Before/after photographs"],
            ["Unit damaged by stock or impact", "Tenant", "Damage", "Photos and the report"],
            ["Replacement at end of life", "Landlord", "Asset replacement", "Age and service history"],
            ["Dismantle/relocate for fit-out", "Tenant", "Tenant's works", "The quotation for the works"],
          ],
        },
      },
      {
        heading: "The move-in inspection is the whole game",
        paragraphs: [
          "Photograph every unit, label them the way the servicing company would, and note the condition: a cracked louvre, a stained ceiling tile, a bracket with rust, the age if known. Send it to the landlord the same week, in writing.",
          "This single document decides who pays for a coil at the end of the tenancy. Without it, the landlord's position is \"it was fine when you moved in\", which is impossible to disprove two years later.",
          "Do the same at move-out, before the keys go back. Two sets of dated photographs, taken by the same person, in the same order, with the same labels.",
        ],
      },
      {
        heading: "How to split a repair without a fight",
        paragraphs: [
          "Get one written finding before anyone quotes: what failed, why, and whether it is consistent with use or age. A technician can usually say. \"The compressor failed because the system has been running short of gas for some time\" is a finding; \"the compressor is dead\" is not.",
          "Then split by cause, not by percentage. If the finding is wear, the landlord pays and the tenant produces service records to show the routine was done. If the finding is neglect, the tenant pays and the landlord produces the move-in photographs.",
          "Where both apply — a worn compressor and a year of skipped servicing — the honest split is the landlord covering the part and the tenant covering the labour, or the reverse, stated in writing before the work starts.",
        ],
      },
      {
        heading: "Put the three lines in the next agreement",
        paragraphs: [
          "One: the tenant services the units at the intervals in the manufacturer's schedule, and keeps the invoices. Two: the landlord repairs failures caused by age or defect, on a written finding. Three: damage caused by use is the tenant's, and the move-in condition report is the reference.",
          "Three sentences, no legal language, and they remove the argument entirely. A tenancy that has them can be renewed without a discussion about the air-cond, which is the outcome both sides actually want.",
        ],
      },
      {
        heading: "The receipt is the fourth line",
        paragraphs: [
          "The agreement says who pays. The receipt is what decides the argument when both sides think they are right. A one-line invoice for \"air-cond service RM 180\" settles nothing: it does not say which unit, what was found, or whether the fault was a tenant-caused dirty filter or a landlord-owned leaking valve.",
          "A receipt that settles an argument has five things on it: the unit it belongs to (the room, or a sticker number), what was done, what was measured before and after (gas pressure, amp draw, outlet temperature), what was found and not fixed, and a photograph taken at the end. That is not paperwork for its own sake — it is the difference between a landlord paying for a repair and a landlord paying for a repair twice.",
          "For a tenant, the same receipt is protection in the other direction. If the unit fails again in three weeks, the record shows it was reported and attended, which is what stops a deposit deduction for something that was never the tenant's fault. Save the photo, keep the message confirming the visit, and note the date the fault was first reported.",
          "The habit that makes all of this work is small: every visit gets a written note the same day, sent to the other party, saying what was found and what was done. Two lines in a WhatsApp thread, with a photo, is enough, and it costs nothing until the day it is the only evidence anyone has.",
        ],
      },
    ],
    ms: [
      {
        heading: "Klausa yang tiada siapa baca sehingga unit rosak",
        paragraphs: [
          "Perjanjian penyewaan menyebut sesuatu tentang aircond, biasanya dalam satu baris: \"penyewa menyelenggara unit aircond dalam keadaan berfungsi\". Baris itu punca kebanyakan pertengkaran, kerana ia tidak membezakan antara pencucian, kehausan, dan kerosakan.",
          "Tiga perkara dikaburkan. Penyelenggaraan consumable, yang tetap dan boleh dijangka. Haus wajar, iaitu mesin sampai ke hujung hayat sesuatu bahagian melalui penggunaan biasa. Dan kerosakan, iaitu sesuatu yang berlaku kerana cara premis digunakan.",
          "Klausa yang memisahkan ketiga-tiganya adalah pendek, dan ia menghalang hampir setiap pertikaian. Klausa yang tidak berbuat demikian memberi kedua-dua pihak hujah yang boleh dimenangi.",
        ],
      },
      {
        heading: "Pencucian hampir selalu milik penyewa",
        paragraphs: [
          "Penapis, servis, cucian kimia — rutin yang memastikan unit berfungsi kekal berfungsi — biasanya terletak pada sesiapa yang menduduki ruang itu, kerana merekalah yang mengawal beban: dapur, kawasan merokok, dua puluh kakitangan dan bilik pencetak.",
          "Itu munasabah, dan di situlah penyewa kerugian dengan melangkaunya. Penyewa yang tidak pernah menyervis unit selama dua tahun memulangkan mesin yang perlu overhaul, dan perbualan deposit menjadi tentang gegelung yang tiada siapa dapat bergambar.",
          "Jawapan praktikalnya ialah rekod servis: tarikh, unit yang diliputi, apa yang dibuat, invois. Empat daripadanya dalam dua tahun ialah bukti penyewa membuat rutin, dan ia memindahkan perbualan kepada apa yang sebenarnya rosak.",
        ],
      },
      {
        heading: "Pembaikan dipisahkan mengikut punca, bukan mengikut siapa yang marah",
        paragraphs: [
          "Pam rosak, injap bocor, papan kawalan, kompressor — ini pembaikan kepada sistem itu sendiri, dan dalam kebanyakan penyewaan ia milik tuan rumah, kerana ia aset bangunan yang gagal dan bukan penggunaan penyewa yang merosakkannya.",
          "Kerosakan milik penyewa: unit yang mati kerana penapis tidak pernah dicuci, gegelung yang dimakan minyak di dapur tanpa hood, pendakap yang bengkok kerana stok disandarkan, unit yang berjalan dengan kebocoran diketahui selama setahun.",
          "Di antaranya kes kelabu, dan ia diputuskan oleh bukti, bukan hujah: adakah ia diservis, bila, oleh siapa, dan apa yang laporan katakan. Sebab itulah rekod lebih penting daripada klausa.",
        ],
        table: {
          head: ["Perkara", "Biasanya", "Sebabnya", "Bukti yang menyelesaikannya"],
          rows: [
            ["Penapis, servis, cuci kimia", "Penyewa", "Penghuni mengawal beban", "Invois servis dengan tarikh"],
            ["Pam saliran, injap, papan, kompressor", "Tuan rumah", "Kegagalan sistem, bukan penggunaan", "Penemuan juruteknik, secara bertulis"],
            ["Gegelung dimakan minyak atau pengabaian", "Penyewa", "Penggunaan, bukan usia", "Gambar sebelum/selepas"],
            ["Unit rosak kerana stok atau hentaman", "Penyewa", "Kerosakan", "Gambar dan laporan"],
            ["Penggantian pada akhir hayat", "Tuan rumah", "Penggantian aset", "Usia dan sejarah servis"],
            ["Tanggal/pindah untuk ubah suai", "Penyewa", "Kerja penyewa", "Sebut harga kerja itu"],
          ],
        },
      },
      {
        heading: "Pemeriksaan masuk ialah keseluruhan permainan",
        paragraphs: [
          "Gambar setiap unit, label seperti yang akan dibuat oleh syarikat servis, dan catat keadaannya: louvre retak, jubin siling bernoda, pendakap berkarat, usia jika diketahui. Hantar kepada tuan rumah pada minggu yang sama, secara bertulis.",
          "Dokumen tunggal ini menentukan siapa membayar gegelung pada akhir penyewaan. Tanpanya, pendirian tuan rumah ialah \"ia elok semasa anda masuk\", yang mustahil disangkal dua tahun kemudian.",
          "Buat perkara sama semasa keluar, sebelum kunci dipulangkan. Dua set gambar bertarikh, oleh orang yang sama, urutan yang sama, label yang sama.",
        ],
      },
      {
        heading: "Cara memisahkan pembaikan tanpa bertengkar",
        paragraphs: [
          "Dapatkan satu penemuan bertulis sebelum sesiapa memberi sebut harga: apa yang gagal, kenapa, dan sama ada ia selaras dengan penggunaan atau usia. Juruteknik biasanya boleh menyatakannya. \"Kompressor gagal kerana sistem berjalan kekurangan gas sejak sekian lama\" ialah penemuan; \"kompressor mati\" bukan.",
          "Kemudian pisahkan mengikut punca, bukan peratusan. Jika penemuan itu kehausan, tuan rumah membayar dan penyewa mengemukakan rekod servis untuk menunjukkan rutin dibuat. Jika penemuan itu pengabaian, penyewa membayar dan tuan rumah mengemukakan gambar semasa masuk.",
          "Di tempat kedua-duanya terpakai — kompressor haus dan setahun servis dilangkau — pembahagian jujur ialah tuan rumah menanggung alat ganti dan penyewa menanggung upah, atau sebaliknya, dinyatakan secara bertulis sebelum kerja bermula.",
        ],
      },
      {
        heading: "Letakkan tiga baris dalam perjanjian seterusnya",
        paragraphs: [
          "Satu: penyewa menyervis unit pada selang dalam jadual pengeluar, dan menyimpan invois. Dua: tuan rumah membaiki kegagalan yang disebabkan usia atau kecacatan, atas penemuan bertulis. Tiga: kerosakan akibat penggunaan ialah milik penyewa, dan laporan keadaan semasa masuk ialah rujukannya.",
          "Tiga ayat, tanpa bahasa undang-undang, dan ia menyingkirkan pertengkaran sepenuhnya. Penyewaan yang memilikinya boleh diperbaharui tanpa perbincangan tentang aircond, dan itulah hasil yang kedua-dua pihak sebenarnya mahu.",
        ],
      },
      {
        heading: "Resit ialah baris keempat",
        paragraphs: [
          "Perjanjian menyatakan siapa membayar. Resit yang menentukan pertikaian apabila kedua-dua pihak merasakan mereka betul. Invois satu baris \"servis aircond RM 180\" tidak menyelesaikan apa-apa: ia tidak menyatakan unit mana, apa yang ditemui, atau sama ada kerosakan itu penapis kotor akibat penyewa atau injap bocor milik tuan rumah.",
          "Resit yang menyelesaikan pertikaian mempunyai lima perkara: unit yang berkenaan (bilik, atau nombor pelekat), apa yang dibuat, apa yang diukur sebelum dan selepas (tekanan gas, arus amp, suhu keluar), apa yang ditemui tetapi tidak dibaiki, dan gambar pada akhir kerja. Itu bukan dokumen kosong — itulah beza antara tuan rumah membayar sekali dan membayar dua kali.",
          "Bagi penyewa, resit yang sama ialah perlindungan arah sebaliknya. Jika unit rosak semula dalam tiga minggu, rekod menunjukkan ia telah dilaporkan dan dikendalikan, dan itulah yang menghalang potongan deposit untuk sesuatu yang bukan salah penyewa. Simpan gambar, simpan mesej yang mengesahkan lawatan, dan catat tarikh ia pertama dilaporkan.",
          "Tabiat yang menjadikan semuanya berfungsi kecil sahaja: setiap lawatan mendapat nota bertulis pada hari yang sama, dihantar kepada pihak satu lagi. Dua baris dalam WhatsApp, dengan gambar, sudah cukup — dan ia tidak berharga apa-apa sehingga hari ia menjadi satu-satunya bukti.",
        ],
      },
    ],
    zh: [
      {
        heading: "那一条，没人读，直到机器坏了",
        paragraphs: [
          "租约里总会提一句空调，通常就一行：「租户须保持空调设备正常运作」。这一行是大部分争吵的来源，因为它没有分清三件事：清洗、用旧、弄坏。",
          "被搅在一起的是：耗材式的日常保养（规律、可预期）；合理磨损（正常使用下某个零件到了寿命）；以及损坏（因为物业被怎么用而发生的）。",
          "把这三件事分开的条款很短，而且几乎能避免所有纠纷。不分开的条款，给双方各留了一套能赢的说法。",
        ],
      },
      {
        heading: "清洗，几乎总是租户的",
        paragraphs: [
          "滤网、保养、化学清洗 —— 让一台还能用的机器继续能用的那套例行 —— 通常落在使用这个空间的人身上，因为负荷是他控制的：厨房、吸烟区、二十个员工、打印室。",
          "这合理，也正是租户省钱省出问题的地方。两年不做保养的租户，交回来的是一台要大修的机器，押金的话题就变成一块谁也拍不清楚的盘管。",
          "实用的答案是保养记录：日期、覆盖哪几台、做了什么、发票。两年四张，就是租户做了例行的证据，话题也就挪到「到底什么坏了」。",
        ],
      },
      {
        heading: "维修按原因分，不按谁更生气分",
        paragraphs: [
          "泵坏、阀漏、控制板、压缩机 —— 这些是系统本身的维修，多数租约里归房东，因为是楼宇的资产在失效，不是租户的用法在损坏它。",
          "损坏归租户：从来不洗滤网洗死的一台、厨房没装烟罩把盘管吃掉的油、把货堆在机器上压弯的支架、明知漏气还跑了一年的机器。",
          "中间是灰色地带，而它由证据决定、不由嗓门决定：有没有保养、什么时候、谁做的、报告上写了什么。这就是为什么记录比条款更要紧。",
        ],
        table: {
          head: ["项目", "通常归", "为什么", "什么证据能定案"],
          rows: [
            ["滤网、保养、化学清洗", "租户", "使用方控制负荷", "带日期的保养发票"],
            ["排水泵、阀、电路板、压缩机", "房东", "系统失效，不是用法", "技师的书面判断"],
            ["油污或失养吃掉的盘管", "租户", "用法，不是年龄", "前后照片"],
            ["被货物或撞击弄坏的机器", "租户", "损坏", "照片和报告"],
            ["寿命到期的更换", "房东", "资产更换", "机龄与保养历史"],
            ["装修用的拆装移位", "租户", "租户自己的工程", "那份工程报价"],
          ],
        },
      },
      {
        heading: "交楼那一次的检查，就是全部胜负",
        paragraphs: [
          "每台拍照、照保养公司的方式贴编号、记下现状：格栅裂、天花板有水渍、支架生锈、已知机龄。同一周内书面发给房东。",
          "就是这一份文件决定了租期结束时那块盘管谁付钱。没有它，房东的立场永远是「你进来的时候是好的」—— 两年后这没法反驳。",
          "退租时、交钥匙之前再做一遍。两组带日期的照片，同一个人、同样的顺序、同样的编号。",
        ],
      },
      {
        heading: "怎么分开一笔维修而不吵",
        paragraphs: [
          "在任何人报价之前，先要一份书面判断：什么坏了、为什么、与用法还是与年龄相符。技师通常说得出来。「压缩机坏，是因为系统缺气跑了很长一段时间」是判断；「压缩机死了」不是。",
          "然后按原因分，不按百分比分。判断是磨损，房东付，租户拿出保养记录证明例行做了。判断是失养，租户付，房东拿出交楼照片。",
          "两边都沾 —— 压缩机磨损加上一年没保养 —— 诚实的拆法是一方出配件、一方出工钱，或者反过来，开工之前书面写清楚。",
        ],
      },
      {
        heading: "下一份租约里加三句话",
        paragraphs: [
          "一：租户按厂家周期做保养，并保留发票。二：房东按书面判断，负责修复因年龄或缺陷造成的失效。三：因使用造成的损坏归租户，以交楼时的状况报告为准。",
          "三句话，没有法律术语，把争吵整个拿掉。有这三句的租约，续约时不用再谈空调 —— 而这正是双方真正想要的结果。",
        ],
      },
      {
        heading: "收据，就是第四条",
        paragraphs: [
          "租约写谁付钱；收据决定双方都觉得自己有理时谁赢。一张只写「空调保养 RM 180」的发票什么都解决不了：没写哪台机器、没写发现了什么，也没写是租户没洗的滤网，还是业主该换的漏阀。",
          "能解决争议的收据有五样东西：属于哪台机器（房间或贴纸编号）、做了什么、做之前与之后的读数（冷媒压力、电流、出风温度）、发现了但没修的问题、以及完工时的一张照片。这不是为留档而留档，而是「业主付一次」和「业主付两次」的差别。",
          "对租户来说，同一张收据是反方向的保护。三周后机器又坏，记录证明问题已报修并已处理 —— 这正是阻止「不是租户的错却扣了押金」的东西。留住照片、留住确认上门的讯息、记下第一次报修的日期。",
          "让这一切成立的习惯很小：每次上门当天写一条书面记录，发给另一方，写清发现什么、做了什么。WhatsApp 里两行加一张照片就够，而且它一直不花成本，直到有一天它是唯一的证据。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "My tenancy says I maintain the units. Does that include replacements?",
        answer:
          "Usually not. Maintaining is keeping them working; replacing a failed compressor or an end-of-life unit is capital, and most agreements put that on the landlord. If yours does not say so, ask for it to be added at renewal.",
      },
      {
        question: "The landlord says the unit was new. It is not.",
        answer:
          "Ask for the installation date or the serial number, and check it against the manufacturer's records. A unit's age is not an opinion, and the serial plate is on the outdoor unit.",
      },
      {
        question: "Who pays if the unit fails during the tenancy?",
        answer:
          "The cause decides it. Get a written finding before agreeing to anything, and produce the service invoices if the finding is wear. Without both documents, whoever speaks first usually loses.",
      },
      {
        question: "The tenant never cleaned the filters. Who pays for the wash?",
        answer:
          "The tenant, if the agreement says cleaning is theirs, and the evidence is a photo of the filter. Without a move-in record showing the unit was clean, the argument is usually settled by whoever is more tired.",
      },
      {
        question: "Does the landlord have to replace a unit that still works?",
        answer:
          "No. A working unit that is old is still a working unit. What the landlord owes is a machine that cools; what the tenant owes is to report a fault before it becomes a failure.",
      },
    ],
    ms: [
      {
        question: "Penyewaan saya menyatakan saya menyelenggara unit. Adakah itu termasuk penggantian?",
        answer:
          "Biasanya tidak. Menyelenggara ialah memastikan ia berfungsi; mengganti kompressor yang rosak atau unit yang sudah tamat hayat ialah perbelanjaan modal, dan kebanyakan perjanjian meletakkannya pada tuan rumah. Jika perjanjian anda tidak menyatakannya, minta ia ditambah semasa pembaharuan.",
      },
      {
        question: "Tuan rumah berkata unit itu baharu. Ia bukan.",
        answer:
          "Minta tarikh pemasangan atau nombor siri, dan semak dengan rekod pengeluar. Usia unit bukan pendapat, dan plat siri ada pada unit luar.",
      },
      {
        question: "Siapa membayar jika unit rosak semasa penyewaan?",
        answer:
          "Puncanya yang menentukan. Dapatkan penemuan bertulis sebelum bersetuju apa-apa, dan kemukakan invois servis jika penemuan itu kehausan. Tanpa kedua-dua dokumen, siapa bercakap dahulu biasanya kalah.",
      },
      {
        question: "Penyewa tidak pernah mencuci penapis. Siapa bayar cucian?",
        answer:
          "Penyewa, jika perjanjian menyatakan cucian tanggungjawab mereka, dan buktinya ialah gambar penapis. Tanpa rekod masuk yang menunjukkan unit bersih, pertikaian biasanya diselesaikan oleh pihak yang lebih letih.",
      },
      {
        question: "Patutkah tuan rumah menggantikan unit yang masih berfungsi?",
        answer:
          "Tidak. Unit lama yang berfungsi tetap unit yang berfungsi. Tuan rumah berhutang mesin yang menyejukkan; penyewa berhutang melaporkan kerosakan sebelum ia menjadi kegagalan.",
      },
    ],
    zh: [
      {
        question: "我的租约写「我负责保养」，包括更换吗？",
        answer:
          "通常不包括。保养是让它继续能用；换掉坏了的压缩机、或者换掉寿命到期的机器，属于资本支出，多数协议归房东。如果你的没写，续约时要求加上。",
      },
      {
        question: "房东说机器是新的，其实不是。",
        answer:
          "要装机日期或者序列号，对着厂家的记录查。机龄不是观点问题，而铭牌就在室外机上。",
      },
      {
        question: "租期内坏了谁付？",
        answer:
          "由原因决定。在答应任何事之前先拿一份书面判断；如果判断是磨损，就拿出保养发票。两份文件都没有的时候，先开口的那一方通常输。",
      },
      {
        question: "房客从没洗过滤网，清洗费谁出？",
        answer:
          "如果合约写明清洗归房客，就房客出，证据是滤网的照片。没有入住时机器是干净的记录，这类争执通常由比较累的那一方认输收场。",
      },
      {
        question: "房东必须换掉还能用的旧机吗？",
        answer:
          "不必。能用的旧机还是能用的机器。房东欠的是一台会冷的机器，房客欠的是在故障变成损坏之前报上来。",
      },
    ],
  },
  related: {
    services: ["commercial", "maintenance"],
    problems: ["notCooling", "waterLeaking", "compressor"],
    posts: ["aircond-handover-defects-dlp", "aircond-rental-airbnb-servicing", "aircond-scope-of-work-tender"],
  },
};

export default post;
