import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "commercial-aircond-amc-malaysia",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "Air-cond maintenance contracts for Malaysian businesses: what an AMC should actually contain",
    ms: "Kontrak penyelenggaraan aircond untuk perniagaan Malaysia: apa yang sepatutnya ada dalam AMC",
    zh: "马来西亚商家的空调维保合同：一份 AMC 到底该包含什么",
  },
  excerpt: {
    en: "Most AMCs are priced per unit per visit and say almost nothing about response times. Here is the eight-clause checklist that separates a contract from a promise.",
    ms: "Kebanyakan AMC dihargakan setiap unit setiap lawatan dan hampir tidak menyebut tentang masa respons. Ini senarai semak lapan klausa yang membezakan kontrak daripada janji.",
    zh: "大多数 AMC 是按「每台每次」计价，而对响应时间几乎只字不提。这是把合同和口头承诺分开的八条清单。",
  },
  date: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/commercial-aircond-amc-malaysia.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician on a ladder servicing a ceiling cassette in an office with a service logbook on a desk",
      ms: "Juruteknik di atas tangga menservis kaset siling di pejabat dengan buku log servis di atas meja",
      zh: "技师站在梯子上保养办公室的天花卡式机，桌上放着保养记录簿",
    },
  },
  body: {
    en: [
      {
        heading: "Why a business needs a different contract from a house",
        paragraphs: [
          "A failed unit at home is an uncomfortable night. A failed unit in a shop, a clinic or an office is lost trading hours, a refund, or a customer who does not come back. The cost of the failure is not the repair — it is the downtime.",
          "That changes what you are buying. You are not buying cleaning visits. You are buying a bound on how long a failure can last, and the cleaning visits are how that bound is achieved.",
          "Most contracts sold in Malaysia are the reverse: a number of visits at a unit price, with the failure response left vague. That is a cleaning subscription, not maintenance.",
        ],
      },
      {
        heading: "Clause one: a unit register, not a unit count",
        paragraphs: [
          "The contract should list every indoor and outdoor unit by location, capacity, refrigerant and age. Without that register, 'twelve units' becomes a negotiation on the day something breaks, and nobody can say which twelve.",
          "The register is also your replacement plan. When a unit reaches the point where repairs exceed a third of replacement, the register is what lets you budget for it in the next financial year rather than in an emergency.",
          "If a contractor will not produce a register in the first month, they are not going to produce records later either.",
        ],
      },
      {
        heading: "Clause two: a defined visit scope per unit type",
        paragraphs: [
          "'General servicing' means nothing contractually. The schedule should state what happens to a wall unit, what happens to a cassette, what happens to a ceiling-suspended unit, and how many of each are covered. Ducted and concealed systems are outside what we take, so they should not appear in the schedule at all.",
          "It should also state the exclusions explicitly: refrigerant is not included as a routine item, chemical washes are condition-based and quoted separately, and parts are extra. A contract that claims to include everything is either overpriced or will not be honoured.",
          "The clearest version we have seen lists the twelve service items from our maintenance checklist against each unit type and ticks them off per visit.",
        ],
      },
      {
        heading: "Clause three: response times, with a number in them",
        paragraphs: [
          "'Priority response' is not a commitment. 'Attend within four working hours for a unit serving a public area, next working day for back-of-house' is.",
          "Tier the units by criticality in the register — customer-facing, staff-facing, storage — and tie a response time to each tier. That is the clause that decides whether the contract was worth buying.",
          "Also specify what counts as an emergency and what happens out of hours. A clinic at 9pm is different from an office at 9pm, and the contract should know that.",
        ],
      },
      {
        heading: "Clause four: the records you will actually receive",
        paragraphs: [
          "Every visit should produce a per-unit record: date, technician, what was done, temperatures measured, pressures read, and anything observed that is degrading.",
          "Ask to see a sample report before signing. If the sample is a one-line invoice, that is what you will get for twelve months, and you will have no evidence base when you need to argue about a failing unit.",
          "The records are also how you hold the contractor to the response clause. A log of failures with no record of attendance is a log of a contract not being delivered.",
        ],
      },
      {
        heading: "Clause five: what happens at the end",
        paragraphs: [
          "Two things: the handover of records, and the state the equipment is left in. A contract that ends with units in worse condition than they started has been a rental, not maintenance.",
          "Include an end-of-term condition report, and make the records the client's property. It costs a contractor nothing to agree and tells you a lot about whether they intended to keep them.",
        ],
      },
      {
        heading: "Clause six: price escalation and what is not covered",
        paragraphs: [
          "A fixed price for three years on a fleet of ageing units is not a bargain — it is a contract that will be renegotiated or abandoned. State the review mechanism and the assumptions behind it.",
          "List the exclusions plainly: refrigerant, major components, electrical works beyond the isolator, and anything caused by water ingress, power surges or building works. Getting those in writing prevents the argument that arrives with the first large bill.",
        ],
      },
      {
        heading: "Clause seven and eight: consumables and access",
        paragraphs: [
          "Consumables — filters, drain hoses, insulation, tape — add up across a large fleet. Decide whether they are included, capped, or reimbursed at cost, and write it down.",
          "Access is the clause everyone forgets and every contractor loses money on. State who provides keys, lift bookings, permits, escorts and out-of-hours access, and what happens to the visit if access fails. A service that cannot happen because nobody was there to open the door is a visit you will still be billed for, unless the contract says otherwise.",
        ],
      },
    {
      heading: "The register, field by field",
      paragraphs: [
        "Every commercial contract we have seen fail, failed on a register that was really just a count. A count tells you forty units exist. A register tells you which one is due, which one has already had two repairs this year, and which one is being kept alive out of habit.",
      ],
      table: {
        head: ["Field", "Why it earns its place", "Without it"],
        rows: [
          ["Unit ID and location", "A fault is reported by room, not by a nameplate nobody can see", "The crew walks the floor looking for the unit"],
          ["Model and capacity", "Parts are ordered before the visit", "One visit to diagnose, another to fit"],
          ["Install date", "Age drives the replace-or-repair call", "Old units are repaired until the budget surprises someone"],
          ["Refrigerant type", "Correct gas, correct pressure, no mixing", "A top-up with whatever is in the van"],
          ["Last wash and next due", "The schedule runs itself", "Servicing happens when somebody complains"],
          ["Repair history", "Three repairs in a year is a replacement case", "The same unit is patched a fourth time"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Mengapa perniagaan perlukan kontrak berbeza daripada rumah",
        paragraphs: [
          "Unit yang gagal di rumah ialah malam yang tidak selesa. Unit yang gagal di kedai, klinik atau pejabat ialah jam perdagangan yang hilang, bayaran balik, atau pelanggan yang tidak kembali. Kos kegagalan bukan pembaikannya — ia masa henti.",
          "Itu mengubah apa yang anda beli. Anda tidak membeli lawatan cucian. Anda membeli had berapa lama sesuatu kegagalan boleh bertahan, dan lawatan cucian ialah cara had itu dicapai.",
          "Kebanyakan kontrak yang dijual di Malaysia sebaliknya: beberapa lawatan pada harga unit, dengan respons kegagalan dibiarkan kabur. Itu langganan cucian, bukan penyelenggaraan.",
        ],
      },
      {
        heading: "Klausa satu: daftar unit, bukan bilangan unit",
        paragraphs: [
          "Kontrak wajar menyenaraikan setiap unit dalaman dan luaran mengikut lokasi, kapasiti, refrigeran dan usia. Tanpanya, 'dua belas unit' menjadi perundingan pada hari sesuatu rosak, dan tiada siapa boleh menyebut dua belas yang mana.",
          "Daftar itu juga pelan penggantian anda. Apabila unit mencapai tahap di mana pembaikan melebihi satu pertiga penggantian, daftar itulah yang membolehkan anda membajetkannya pada tahun kewangan berikutnya dan bukan dalam kecemasan.",
          "Jika kontraktor tidak akan menghasilkan daftar pada bulan pertama, mereka juga tidak akan menghasilkan rekod kemudian.",
        ],
      },
      {
        heading: "Klausa dua: skop lawatan yang ditentukan bagi setiap jenis unit",
        paragraphs: [
          "'Servis am' tidak bermaksud apa-apa dari segi kontrak. Jadual wajar menyatakan apa yang berlaku pada unit dinding, apa yang berlaku pada cassette, apa yang berlaku pada unit gantung siling, dan berapa banyak setiap satu diliputi. Sistem bersalur dan tersorok di luar bidang kami, jadi ia tidak sepatutnya muncul dalam jadual langsung.",
          "Ia juga wajar menyatakan pengecualian secara jelas: refrigeran tidak termasuk sebagai item rutin, cucian kimia berdasarkan keadaan dan disebut harga berasingan, dan alat ganti adalah tambahan. Kontrak yang mendakwa meliputi segala-galanya sama ada terlebih harga atau tidak akan ditunaikan.",
          "Versi paling jelas yang kami lihat menyenaraikan dua belas item servis daripada senarai semak penyelenggaraan kami terhadap setiap jenis unit dan menandakannya setiap lawatan.",
        ],
      },
      {
        heading: "Klausa tiga: masa respons, dengan angka di dalamnya",
        paragraphs: [
          "'Respons keutamaan' bukan komitmen. 'Hadir dalam empat jam bekerja bagi unit yang melayani kawasan awam, hari bekerja berikutnya untuk belakang rumah' ialah komitmen.",
          "Kelompokkan unit mengikut kepentingan dalam daftar — menghadap pelanggan, menghadap kakitangan, simpanan — dan ikat masa respons pada setiap kelompok. Itulah klausa yang menentukan sama ada kontrak itu berbaloi dibeli.",
          "Nyatakan juga apa yang dikira kecemasan dan apa yang berlaku di luar waktu. Klinik pada 9 malam berbeza daripada pejabat pada 9 malam, dan kontrak wajar tahu itu.",
        ],
      },
      {
        heading: "Klausa empat: rekod yang anda benar-benar akan terima",
        paragraphs: [
          "Setiap lawatan wajar menghasilkan rekod setiap unit: tarikh, juruteknik, apa yang dibuat, suhu yang diukur, tekanan yang dibaca, dan apa-apa yang diperhatikan sedang merosot.",
          "Minta melihat contoh laporan sebelum menandatangani. Jika contohnya invois satu baris, itulah yang anda akan terima selama dua belas bulan, dan anda tiada asas bukti apabila perlu berhujah tentang unit yang gagal.",
          "Rekod itu juga cara anda memegang kontraktor pada klausa respons. Log kegagalan tanpa rekod kehadiran ialah log kontrak yang tidak ditunaikan.",
        ],
      },
      {
        heading: "Klausa lima: apa yang berlaku pada akhirnya",
        paragraphs: [
          "Dua perkara: penyerahan rekod, dan keadaan peralatan ditinggalkan. Kontrak yang berakhir dengan unit dalam keadaan lebih teruk daripada permulaan ialah penyewaan, bukan penyelenggaraan.",
          "Sertakan laporan keadaan akhir tempoh, dan jadikan rekod sebagai hak milik pelanggan. Ia tidak memerlukan kos untuk dipersetujui dan ia memberitahu anda banyak tentang sama ada mereka berniat menyimpannya.",
        ],
      },
      {
        heading: "Klausa enam: kenaikan harga dan apa yang tidak diliputi",
        paragraphs: [
          "Harga tetap untuk tiga tahun bagi sekumpulan unit yang menua bukan tawaran hebat — ia kontrak yang akan dirunding semula atau ditinggalkan. Nyatakan mekanisme semakan dan andaian di belakangnya.",
          "Senaraikan pengecualian dengan jelas: refrigeran, komponen utama, kerja elektrik melebihi pengasing, dan apa-apa yang disebabkan oleh kemasukan air, lonjakan kuasa atau kerja bangunan. Mendapatkannya secara bertulis menghalang hujah yang datang bersama bil besar pertama.",
        ],
      },
      {
        heading: "Klausa tujuh dan lapan: bahan guna habis dan akses",
        paragraphs: [
          "Bahan guna habis — penapis, hos saliran, penebat, pita — bertambah di seluruh armada besar. Putuskan sama ada ia termasuk, dihadkan, atau dibayar balik pada kos, dan tuliskan.",
          "Akses ialah klausa yang semua orang lupa dan setiap kontraktor kerugian. Nyatakan siapa menyediakan kunci, tempahan lif, permit, iringan dan akses luar waktu, dan apa yang berlaku pada lawatan jika akses gagal. Servis yang tidak dapat berlaku kerana tiada siapa hadir membuka pintu ialah lawatan yang anda tetap akan dibilkan, melainkan kontrak menyatakan sebaliknya.",
        ],
      },
    {
      heading: "Daftar unit, medan demi medan",
      paragraphs: [
        "Setiap kontrak komersial yang kami lihat gagal, gagal pada daftar yang sebenarnya hanya kiraan. Kiraan memberitahu anda empat puluh unit wujud. Daftar memberitahu anda yang mana satu hampir tiba masanya, yang mana sudah dua pembaikan tahun ini, dan yang mana dikekalkan kerana kebiasaan.",
      ],
      table: {
        head: ["Medan", "Kenapa ia wajar ada", "Tanpanya"],
        rows: [
          ["ID unit dan lokasi", "Kerosakan dilaporkan mengikut bilik, bukan pelekat yang tiada siapa nampak", "Krew berjalan seluruh lantai mencari unit itu"],
          ["Model dan kapasiti", "Alat dipesan sebelum lawatan", "Satu lawatan mendiagnosis, satu lagi memasang"],
          ["Tarikh pemasangan", "Usia menentukan keputusan ganti atau baiki", "Unit lama dibaiki sehingga bajet mengejutkan seseorang"],
          ["Jenis refrigeran", "Gas betul, tekanan betul, tiada pencampuran", "Tambah dengan apa sahaja yang ada dalam van"],
          ["Cucian terakhir dan seterusnya", "Jadual berjalan sendiri", "Servis berlaku apabila ada yang mengadu"],
          ["Sejarah pembaikan", "Tiga pembaikan setahun ialah kes penggantian", "Unit sama ditampal kali keempat"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "为什么商家需要的合同跟住宅不一样",
        paragraphs: [
          "家里一台机坏了，是一个不舒服的晚上。店里、诊所里、办公室里一台机坏了，是损失的营业小时、是一次退款、是一个不再回来的客户。故障的代价不是修理费 —— 是停机。",
          "这就改变了您在买什么。您买的不是清洗次数，您买的是「一次故障最长能持续多久」的那条上限；清洗，只是达成那条上限的手段。",
          "马来西亚市面上卖的大多数合同正好相反：若干次上门、一个单价，故障响应含糊带过。那是清洗订阅，不是维保。",
        ],
      },
      {
        heading: "第一条：要有设备台账，不是「十二台」",
        paragraphs: [
          "合同应该按位置、匹数、冷媒、机龄逐台列出每一台室内机和室外机。没有这本台账，「十二台」在出事那天就变成一场谈判，而且没人说得出是哪十二台。",
          "台账也是您的换机计划。当某台机到了「维修费超过换机三分之一」的那条线，台账就是让您把它排进下个财年预算、而不是排进一次急事的东西。",
          "如果承包方第一个月拿不出台账，他们以后也不会拿得出记录。",
        ],
      },
      {
        heading: "第二条：按机组类型写清每次上门做什么",
        paragraphs: [
          "「常规保养」在合同上什么都不是。排期该写明：壁挂机做什么、天花机做什么、吊顶机做什么，各有多少台被覆盖。风管机与隐藏式系统不在我们范围内，所以根本不该出现在排期里。",
          "也该明写排除项：冷媒不作为常规项、化学清洗按状况触发并另行报价、零件另计。声称「什么都包」的合同，要么贵了，要么做不到。",
          "我们见过最清楚的一版，是把我们那份 12 项保养清单按机组类型逐条列出，每次上门逐项打勾。",
        ],
      },
      {
        heading: "第三条：响应时间，里面要有数字",
        paragraphs: [
          "「优先响应」不是承诺。「服务公共区域的机组四小时内到场、后场机组次个工作日到场」才是。",
          "在台账里按紧要程度给机组分级 —— 面向顾客、面向员工、仓储 —— 然后每一级挂一个响应时间。这一条才决定这份合同买得值不值。",
          "还要写明什么算急事、非营业时间怎么办。晚上九点的诊所和晚上九点的办公室不是一回事，合同该知道。",
        ],
      },
      {
        heading: "第四条：您实际会收到的记录",
        paragraphs: [
          "每次上门都该产出逐台记录：日期、技师、做了什么、测得的温度、读取的压力，以及任何观察到正在退化的地方。",
          "签字之前先要一份样张。如果样张是一行字的发票，那您接下来十二个月拿到的就是这个；等到要为一台快坏的机器争论时，您手上没有任何证据。",
          "记录也是您拿响应条款去约束承包方的方式。一堆故障、却没有到场记录 —— 那记录的是「合同没被执行」。",
        ],
      },
      {
        heading: "第五条：结束时怎么办",
        paragraphs: [
          "两件事：记录移交，和设备交回时的状态。一份合同如果结束时设备比开始时更糟，那是租赁，不是维保。",
          "加一条期末状态报告，并把记录定为客户财产。承包方答应这两条不花一分钱，而这恰好能告诉您他原本打不打算保存记录。",
        ],
      },
      {
        heading: "第六条：调价机制，以及不含什么",
        paragraphs: [
          "一群老机器、锁定三年的固定价，不是捡便宜 —— 那是一份迟早要被重谈或者被放弃的合同。写明复核机制和它背后的假设。",
          "把排除项列清楚：冷媒、主要部件、隔离开关以外的电气工程，以及进水、电涌、装修施工造成的任何问题。写进去，就能避免第一张天价账单带来的那场争吵。",
        ],
      },
      {
        heading: "第七条和第八条：耗材与进出",
        paragraphs: [
          "耗材 —— 滤网、排水管、保温、胶带 —— 在一个大车队上会累成一笔钱。决定是包含、封顶、还是按成本实报，然后写下来。",
          "进出，是所有人都忘、每个承包方都亏钱的那一条。写明谁提供钥匙、电梯预约、许可、陪同、非营业时间进出；以及进场失败时那次上门怎么算。一次因为没人开门而做不成的保养，按默认您还是会被收费 —— 除非合同写了不是。",
        ],
      },
    {
      heading: "把台账一格一格写清楚",
      paragraphs: [
        "我们见过的商用合约失败，全都败在「台账其实只是一个数量」上。数量只告诉你有四十台；台账告诉您哪一台该做了、哪一台今年已经修了两次、哪一台只是被习惯养着。",
      ],
      table: {
        head: ["字段", "它凭什么占一格", "没有它的后果"],
        rows: [
          ["机号与位置", "故障是按房间报的，不是按没人看得见的铭牌", "班组满层楼找那台机器"],
          ["型号与匹数", "零件在上门之前就能订", "一趟来诊断，另一趟来装"],
          ["安装日期", "机龄决定「修还是换」", "旧机修到预算突然爆掉为止"],
          ["冷媒种类", "对的气、对的压力、不混用", "车里有什么就加什么"],
          ["上次清洗与下次到期", "排期自己跑起来", "有人投诉了才做保养"],
          ["维修记录", "一年修三次就是换机案", "同一台机器被补第四次"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["commercial", "maintenance"],
    problems: ["notCooling", "tripping"],
  },
faqs: {
  en: [
    {
      question: "Do we need one register per building or one per tenancy?",
      answer: "Per building, with the tenancy named in the location field. That way a unit that changes hands keeps its history, and the incoming tenant inherits a machine with a record rather than a mystery. It also settles the argument about who broke what.",
    },
    {
      question: "Who keeps the register up to date?",
      answer: "The contractor should, as part of the contract, and it should be handed over as a file you own — not a system you can only read while the contract is active. If the register disappears when the contractor does, it was never yours.",
    },
    {
      question: "Is a register overkill for twelve units?",
      answer: "Twelve units is where it starts paying: at that size, one failed compressor is a visible line in the year, and the difference between repairing and replacing is usually decided by the history rather than the fault of the day.",
    },
    {
      question: "What should a commercial AMC include that a home one does not?",
      answer:
        "Response times in writing, a report per visit, access arrangements for after-hours work, and a named contact. A commercial contract without those is a residential contract with a bigger number.",
    },
    {
      question: "Is a per-unit price always fairer than a lump sum?",
      answer:
        "It is easier to audit. A per-unit rate lets you check the invoice against the register; a lump sum hides which units were actually seen, which is exactly what a renewal argument turns on.",
    },
  ],
  ms: [
    {
      question: "Perlukah satu daftar bagi setiap bangunan atau setiap penyewaan?",
      answer: "Setiap bangunan, dengan penyewaan dinamakan dalam medan lokasi. Dengan cara itu unit yang bertukar tangan mengekalkan sejarahnya, dan penyewa baharu mewarisi mesin dengan rekod dan bukan misteri. Ia juga menyelesaikan pertikaian tentang siapa merosakkan apa.",
    },
    {
      question: "Siapa yang mengemas kini daftar itu?",
      answer: "Kontraktor patut, sebagai sebahagian kontrak, dan ia mesti diserahkan sebagai fail yang anda miliki — bukan sistem yang hanya boleh dibaca semasa kontrak aktif. Jika daftar hilang apabila kontraktor pergi, ia tidak pernah menjadi milik anda.",
    },
    {
      question: "Adakah daftar berlebihan untuk dua belas unit?",
      answer: "Dua belas unit ialah saiz ia mula berbaloi: pada saiz itu, satu kompressor gagal ialah baris yang kelihatan dalam tahun itu, dan perbezaan antara membaiki dan mengganti biasanya ditentukan sejarah dan bukan kerosakan hari itu.",
    },
    {
      question: "Apa yang AMC komersial patut sertakan yang AMC rumah tidak?",
      answer:
        "Masa tindak balas secara bertulis, laporan setiap lawatan, aturan akses untuk kerja selepas waktu, dan kenalan bernama. Kontrak komersial tanpa itu ialah kontrak kediaman dengan angka lebih besar.",
    },
    {
      question: "Adakah harga per unit sentiasa lebih adil daripada jumlah sekaligus?",
      answer:
        "Ia lebih mudah diaudit. Kadar per unit membolehkan anda menyemak invois dengan daftar; jumlah sekaligus menyembunyikan unit mana yang benar-benar dilihat, dan itulah yang menentukan perbahasan pembaharuan.",
    },
  ],
  zh: [
    {
      question: "台账该按楼建一份，还是按租户各一份？",
      answer: "按楼建一份，把租户写在「位置」字段里。这样换租户时机器保留历史，新租户接手的是有记录的机器，不是一台谜。它也顺手解决了「是谁弄坏的」这场争论。",
    },
    {
      question: "谁来更新台账？",
      answer: "该是承包方，而且写进合约；交付时它必须是一份您拥有的文件，而不是「合约在才读得到」的系统。如果承包方一走台账就消失，那它从来不是您的。",
    },
    {
      question: "十二台机器，做台账是不是过度了？",
      answer: "十二台正是它开始回本的地方：这个规模上，一台压缩机坏掉在整年里是显眼的一笔，而「修还是换」通常由历史决定，不由当天那个故障决定。",
    },
    {
      question: "商用合约该有什么是家用合约没有的？",
      answer:
        "书面的响应时限、每次上门的报告、非办公时间的进场安排，以及具名联系人。没有这些的「商用合约」，只是数字大一点的住宅合约。",
    },
    {
      question: "按台计价一定比包干价公平吗？",
      answer:
        "至少更容易核对。按台能拿发票去对清单；包干价把「到底看了哪几台」藏起来，而续约时争的正是这一条。",
    },
  ],
},
};

export default post;
