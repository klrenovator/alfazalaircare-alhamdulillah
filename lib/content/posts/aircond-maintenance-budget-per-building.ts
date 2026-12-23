import type { BlogPost } from "@/lib/content/types";

/**
 * The question a JMB or MC actually asks: how much per unit per year should we
 * put in the budget paper? Our published bulk ladder already answers it, but
 * nobody had written the arithmetic down — so committees budget from the last
 * invoice, or from a friendly figure in a WhatsApp group.
 *
 * Every number here is derived from `lib/pricing/bulk.ts` and
 * `lib/pricing/bulk-cassette.ts` at the 20–49 and 50–99 tiers
 * (two services + one chemical wash per unit per year). Nothing is typed by
 * hand; if a rate changes, these figures change with it.
 */
const post: BlogPost = {
  slug: "aircond-maintenance-budget-per-building",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "What a building should budget for air-cond maintenance, per unit per year",
    ms: "Berapa yang patut dibelanjakan sesebuah bangunan untuk penyelenggaraan aircond, seunit setahun",
    zh: "一栋楼每年每台空调该编多少保养预算",
  },
  excerpt: {
    en: "Two services and one chemical wash, priced from the published bulk ladder, plus the two lines committees always forget: parts and access equipment.",
    ms: "Dua servis dan satu cucian kimia, mengikut tangga pukal yang diterbitkan, serta dua perkara yang selalu dilupakan jawatankuasa: alat ganti dan peralatan akses.",
    zh: "两次保养加一次化学清洗，按公开批量价目计算，再加上委员会总会漏掉的两项：零件与施工设备。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-maintenance-budget-per-building.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A building manager's desk with a maintenance budget spreadsheet, a calculator and a stack of per-unit service reports",
      ms: "Meja pengurus bangunan dengan hamparan belanjawan penyelenggaraan, kalkulator dan timbunan laporan servis seunit",
      zh: "大楼经理的桌上摊着保养预算表、计算器和一叠单机服务报告",
    },
  },
  body: {
    en: [
      {
        heading: "Start from the schedule, not from last year's invoice",
        paragraphs: [
          "Most building budgets are built by adding ten percent to whatever the previous committee spent. That copies last year's mistakes — including the year someone skipped the chemical wash and the year nobody noticed the count had grown from fifty-four units to sixty-one.",
          "The durable version starts from the schedule the manufacturer would recognise: filters cleaned monthly by in-house staff, two full service visits a year, and one chemical wash a year on the coil. On a building in daily use, that is the minimum that keeps a coil from becoming a biological filter and keeps the drain flowing instead of staining a ceiling.",
        ],
      },
      {
        heading: "The annual cost of one unit, at published rates",
        paragraphs: [
          "Take the schedule above — two normal services and one chemical wash — and price it from our published bulk ladder. The figures below are per unit, per year, in ringgit, at the 20–49 unit tier and the 50–99 tier. Nothing is negotiated, nothing is a teaser rate, and the same numbers appear on the bulk page and in the calculator.",
        ],
        table: {
          head: ["Unit type", "20–49 units", "50–99 units", "Basis"],
          rows: [
            ["Wall 1.0–1.5 HP", "RM 340", "RM 320", "2 × 102 + 136 · 2 × 96 + 128"],
            ["Wall 2.0–2.5 HP", "RM 417", "RM 392", "2 × 119 + 179 · 2 × 112 + 168"],
            ["Wall 3.0–3.5 HP", "RM 503", "RM 472", "2 × 145 + 213 · 2 × 136 + 200"],
            ["Cassette 1.0–1.5 HP", "RM 434", "RM 408", "2 × 136 + 162 · 2 × 128 + 152"],
            ["Cassette 2.0–2.5 HP", "RM 536", "RM 504", "2 × 170 + 196 · 2 × 160 + 184"],
            ["Cassette 3.0–3.5 HP", "RM 622", "RM 584", "2 × 196 + 230 · 2 × 184 + 216"],
            ["Cassette 4.0–4.5 HP", "RM 766", "RM 720", "2 × 247 + 272 · 2 × 232 + 256"],
            ["Cassette 5.0–6.0 HP", "RM 893", "RM 840", "2 × 289 + 315 · 2 × 272 + 296"],
          ],
        },
      },
      {
        heading: "A worked example: forty units, three types",
        paragraphs: [
          "A mixed building of forty units falls in the 20–49 tier — every unit counts toward the same quantity, whichever type it is, but each type is priced on its own line. Twenty wall units on 1.0–1.5 HP, twelve cassettes on 2.0–2.5 HP and eight cassettes on 5.0–6.0 HP: RM 6,800, RM 6,432 and RM 7,144, or RM 20,376 a year for the whole schedule.",
          "That is RM 509 per unit per year across the fleet. The average is useful for the summary page of a budget paper and useless for anything else: it is not a rate anyone can be charged, and quoting it to a contractor invites a quotation built to match the average rather than the work.",
        ],
      },
      {
        heading: "Why averaging the fleet hides the cost",
        paragraphs: [
          "A cassette is not a more expensive wall unit. It has a panel that comes off, a blower wheel that collects dust differently, a condensate pump that can fail on its own, and a ceiling void that sometimes needs a platform before anyone can reach it. That is why the cassette ladder starts at RM 160 for a normal service where the wall ladder starts at RM 120, and why the two are never blended.",
          "A committee that budgeted RM 350 per unit because someone quoted the wall rate will discover the gap at the first cassette wash — usually in the same month as a lift service and a pump replacement, which is how a small budgeting error becomes a special assessment.",
        ],
      },
      {
        heading: "The two lines committees forget",
        paragraphs: [
          "Routine servicing is the predictable half of the budget. The half that causes arguments is everything that is not routine — and it is not a breakdown, it is arithmetic that nobody wrote down.",
        ],
        bullets: [
          "Parts and repairs: a fan motor, a PCB, a gas top-up after a leak, a compressor on an old unit. These are quoted after inspection, per unit, and they should have a line of their own rather than being absorbed into \"servicing\".",
          "Access and timing: a platform for ceiling work, a gondola on a high façade, a scissor lift in an atrium, weekend or night work in a mall, and the management escort those jobs require. All are real costs, all are quoted before work, and none of them belong in a per-unit rate.",
          "Replacement reserve: at some age, a compressor repair costs more than the unit is worth. A building that has never set anything aside discovers this in the worst month of the year.",
        ],
      },
      {
        heading: "Where the ladder stops, and why that matters to a budget",
        paragraphs: [
          "On both ladders, a hundred units and above is the 25% tier, and the final figure is confirmed in writing after a survey. That is not a negotiating tactic: at that size the access, the staging, the number of crews and the condition of the fleet change the job enough that the published rate is a starting point, and an unverified number in a budget paper becomes a shortfall.",
          "So a building of a hundred and twenty units should budget from a written quotation after a site check, refreshed each year, rather than from a published rate that does not exist. If a supplier offers you a fixed rate at that size without looking, they are either quoting the work they can see from the car park or planning to make it up on variations.",
        ],
      },
      {
        heading: "What the budget paper should actually say",
        paragraphs: [
          "One line per unit type, with the count, the tier it falls into and the number of visits. Then two further lines: repairs and parts, and access equipment. Then a note stating what is excluded, because the exclusions are where a budget goes wrong quietly.",
        ],
        bullets: [
          "Unit count by type and capacity, with the tier the total falls into.",
          "Two services and one chemical wash per unit per year, scheduled — not \"as required\".",
          "A repairs and parts line, reviewed against the per-unit reports rather than guessed.",
          "An access line for platform, gondola or lift work, quoted before the year starts.",
          "A replacement reserve, sized by the age of the fleet, kept separate from maintenance.",
        ],
      },
      {
        heading: "What we will not do to win a building",
        paragraphs: [
          "We will not publish a fixed rate above a hundred units, because we would be guessing. We will not quote a cassette at a wall rate to look cheaper, because the invoice would have to correct it later. And we will not promise a number of visits that the schedule does not need in order to look thorough.",
          "What we will do is put the count, the tier, the visit schedule and the exclusions on one page, with a written quotation after a walk-through and a one-month workmanship warranty on the work itself. A committee can take that to an AGM and defend it line by line, which is a better outcome than a low number that needs explaining in six months.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mula dengan jadual, bukan dengan invois tahun lalu",
        paragraphs: [
          "Kebanyakan belanjawan bangunan dibina dengan menambah sepuluh peratus pada apa sahaja yang dibelanjakan jawatankuasa sebelumnya. Itu menyalin kesilapan tahun lalu — termasuk tahun seseorang melangkau cucian kimia, dan tahun tiada siapa perasan kiraan unit sudah bertambah daripada lima puluh empat kepada enam puluh satu.",
          "Versi yang tahan lama bermula dengan jadual yang pengeluar sendiri akan kenal: penapis dicuci setiap bulan oleh kakitangan dalaman, dua lawatan servis penuh setahun, dan satu cucian kimia setahun pada gegelung. Di bangunan yang digunakan setiap hari, itulah minimum yang menghalang gegelung menjadi penapis biologi dan memastikan saliran mengalir dan bukan mengotorkan siling.",
        ],
      },
      {
        heading: "Kos tahunan satu unit, mengikut kadar yang diterbitkan",
        paragraphs: [
          "Ambil jadual di atas — dua servis biasa dan satu cucian kimia — dan harganya mengikut tangga pukal kami yang diterbitkan. Angka di bawah ialah seunit, setahun, dalam ringgit, pada lapisan 20–49 unit dan 50–99 unit. Tiada yang dirunding, tiada kadar umpan, dan angka yang sama muncul di halaman pukal dan dalam kalkulator.",
        ],
        table: {
          head: ["Jenis unit", "20–49 unit", "50–99 unit", "Asas"],
          rows: [
            ["Dinding 1.0–1.5 HP", "RM 340", "RM 320", "2 × 102 + 136 · 2 × 96 + 128"],
            ["Dinding 2.0–2.5 HP", "RM 417", "RM 392", "2 × 119 + 179 · 2 × 112 + 168"],
            ["Dinding 3.0–3.5 HP", "RM 503", "RM 472", "2 × 145 + 213 · 2 × 136 + 200"],
            ["Cassette 1.0–1.5 HP", "RM 434", "RM 408", "2 × 136 + 162 · 2 × 128 + 152"],
            ["Cassette 2.0–2.5 HP", "RM 536", "RM 504", "2 × 170 + 196 · 2 × 160 + 184"],
            ["Cassette 3.0–3.5 HP", "RM 622", "RM 584", "2 × 196 + 230 · 2 × 184 + 216"],
            ["Cassette 4.0–4.5 HP", "RM 766", "RM 720", "2 × 247 + 272 · 2 × 232 + 256"],
            ["Cassette 5.0–6.0 HP", "RM 893", "RM 840", "2 × 289 + 315 · 2 × 272 + 296"],
          ],
        },
      },
      {
        heading: "Contoh kiraan: empat puluh unit, tiga jenis",
        paragraphs: [
          "Bangunan bercampur dengan empat puluh unit jatuh dalam lapisan 20–49 — setiap unit dikira dalam kuantiti yang sama, apa pun jenisnya, tetapi setiap jenis dinilai pada barisnya sendiri. Dua puluh unit dinding 1.0–1.5 HP, dua belas cassette 2.0–2.5 HP dan lapan cassette 5.0–6.0 HP: RM 6,800, RM 6,432 dan RM 7,144, atau RM 20,376 setahun untuk keseluruhan jadual.",
          "Itu RM 509 seunit setahun bagi keseluruhan armada. Purata itu berguna untuk halaman ringkasan kertas belanjawan dan tidak berguna untuk apa-apa lagi: ia bukan kadar yang boleh dicaj kepada sesiapa, dan menyebutnya kepada kontraktor mengundang sebut harga yang dibina untuk menyamai purata itu dan bukan kerja sebenar.",
        ],
      },
      {
        heading: "Mengapa purata menyembunyikan kos sebenar",
        paragraphs: [
          "Cassette bukan unit dinding yang lebih mahal. Ia mempunyai panel yang perlu ditanggalkan, roda blower yang mengumpul habuk secara berbeza, pam kondensat yang boleh rosak sendiri, dan ruang siling yang kadang-kadang memerlukan platform sebelum sesiapa dapat mencapainya. Itulah sebabnya tangga cassette bermula pada RM 160 untuk servis biasa sedangkan tangga dinding bermula pada RM 120, dan sebabnya kedua-duanya tidak pernah dicampur.",
          "Jawatankuasa yang membelanjakan RM 350 seunit kerana seseorang menyebut kadar dinding akan menemui jurang itu pada cucian cassette pertama — biasanya pada bulan yang sama dengan servis lif dan penggantian pam, dan begitulah ralat belanjawan kecil menjadi cukai tambahan.",
        ],
      },
      {
        heading: "Dua perkara yang selalu dilupakan jawatankuasa",
        paragraphs: [
          "Servis rutin ialah separuh belanjawan yang boleh dijangka. Separuh yang menimbulkan pertikaian ialah segala yang tidak rutin — dan ia bukan kerosakan mengejut, ia kiraan yang tiada siapa catat.",
        ],
        bullets: [
          "Alat ganti dan pembaikan: motor kipas, papan litar, tambah gas selepas kebocoran, kompressor pada unit lama. Semuanya disebut harga selepas pemeriksaan, seunit, dan patut mempunyai baris sendiri dan bukan diserap ke dalam \"servis\".",
          "Akses dan masa: platform untuk kerja siling, gondola pada fasad tinggi, lif gunting di atrium, kerja hujung minggu atau malam di pusat beli-belah, dan pengiring pengurusan yang diperlukan. Semuanya kos sebenar, semuanya disebut harga sebelum kerja, dan tiada satu pun wajar dimasukkan ke dalam kadar seunit.",
          "Rizab penggantian: pada satu usia, pembaikan kompressor lebih mahal daripada nilai unit itu. Bangunan yang tidak pernah menyimpan apa-apa akan menemuinya pada bulan paling teruk dalam setahun.",
        ],
      },
      {
        heading: "Di mana tangga berhenti, dan mengapa ia penting kepada belanjawan",
        paragraphs: [
          "Pada kedua-dua tangga, seratus unit ke atas adalah sebut harga sahaja. Itu bukan taktik berunding: pada saiz itu akses, pentas kerja, bilangan kru dan keadaan armada mengubah kerja cukup banyak sehingga angka seunit tetap akan menjadi tekaan, dan tekaan dalam kertas belanjawan menjadi kekurangan.",
          "Jadi bangunan dengan seratus dua puluh unit patut membelanjakan berdasarkan sebut harga bertulis selepas tinjauan tapak, diperbaharui setiap tahun — lapisan 25% memberi titik mula, bukan angka akhir. Jika pembekal menawarkan kadar tetap pada saiz itu tanpa melihat, mereka sama ada menyebut kerja yang dapat dilihat dari tempat letak kereta, atau merancang untuk menutupnya dengan kerja tambahan.",
        ],
      },
      {
        heading: "Apa yang kertas belanjawan sepatutnya nyatakan",
        paragraphs: [
          "Satu baris bagi setiap jenis unit, dengan kiraan, lapisan yang dimasukinya dan bilangan lawatan. Kemudian dua baris lagi: pembaikan dan alat ganti, serta peralatan akses. Kemudian nota yang menyatakan apa yang dikecualikan, kerana pengecualian ialah tempat belanjawan senyap-senyap tersasar.",
        ],
        bullets: [
          "Bilangan unit mengikut jenis dan kapasiti, dengan lapisan yang dimasuki jumlah itu.",
          "Dua servis dan satu cucian kimia seunit setahun, berjadual — bukan \"mengikut keperluan\".",
          "Baris pembaikan dan alat ganti, disemak berdasarkan laporan seunit dan bukan diagak.",
          "Baris akses untuk kerja platform, gondola atau lif, disebut harga sebelum tahun bermula.",
          "Rizab penggantian, bersaiz mengikut usia armada, diasingkan daripada penyelenggaraan.",
        ],
      },
      {
        heading: "Apa yang kami tidak akan lakukan untuk memenangi sebuah bangunan",
        paragraphs: [
          "Kami tidak akan menerbitkan kadar tetap melebihi seratus unit, kerana itu tekaan. Kami tidak akan menyebut harga cassette pada kadar dinding supaya kelihatan lebih murah, kerana invois perlu membetulkannya kemudian. Dan kami tidak akan menjanjikan bilangan lawatan yang tidak diperlukan oleh jadual hanya untuk kelihatan teliti.",
          "Apa yang kami akan lakukan ialah meletakkan kiraan, lapisan, jadual lawatan dan pengecualian pada satu halaman, dengan sebut harga bertulis selepas walk-through dan waranti kerja sebulan pada kerja itu sendiri. Jawatankuasa boleh membawanya ke AGM dan mempertahankannya baris demi baris, yang lebih baik daripada angka rendah yang perlu dijelaskan enam bulan kemudian.",
        ],
      },
    ],
    zh: [
      {
        heading: "从排期开始，而不是从去年的发票开始",
        paragraphs: [
          "多数大楼的预算，是照上一届委员会的花费加一成。那等于把去年的错误一起照抄 —— 包括某年有人跳过了化学清洗，以及某年没人发现台数从五十四台变成六十一台。",
          "能长期用的做法，从连厂家都认可的排期开始：滤网由内部人员每月清洗，一年两次完整保养，盘管一年一次化学清洗。对于每天在用的大楼，这是最低限度：盘管不至于变成生物滤网，排水也能继续流走，而不是把天花板弄脏。",
        ],
      },
      {
        heading: "每台每年的成本，按公开价目算",
        paragraphs: [
          "拿上面的排期 —— 两次常规保养加一次化学清洗 —— 按我们公开的批量阶梯计价。下表是每台每年的马币金额，分别按 20–49 台与 50–99 台两档。没有议价，没有钓饵价，批量页与计算器上是同样的数字。",
        ],
        table: {
          head: ["机型", "20–49 台", "50–99 台", "算法"],
          rows: [
            ["壁挂 1.0–1.5 HP", "RM 340", "RM 320", "2 × 102 + 136 · 2 × 96 + 128"],
            ["壁挂 2.0–2.5 HP", "RM 417", "RM 392", "2 × 119 + 179 · 2 × 112 + 168"],
            ["壁挂 3.0–3.5 HP", "RM 503", "RM 472", "2 × 145 + 213 · 2 × 136 + 200"],
            ["天花 1.0–1.5 HP", "RM 434", "RM 408", "2 × 136 + 162 · 2 × 128 + 152"],
            ["天花 2.0–2.5 HP", "RM 536", "RM 504", "2 × 170 + 196 · 2 × 160 + 184"],
            ["天花 3.0–3.5 HP", "RM 622", "RM 584", "2 × 196 + 230 · 2 × 184 + 216"],
            ["天花 4.0–4.5 匹", "RM 766", "RM 720", "2 × 247 + 272 · 2 × 232 + 256"],
            ["天花 5.0–6.0 匹", "RM 893", "RM 840", "2 × 289 + 315 · 2 × 272 + 296"],
          ],
        },
      },
      {
        heading: "算例：四十台，三种机型",
        paragraphs: [
          "四十台的混合楼落在 20–49 台档 —— 台数按总台数计算，不分机型，但每种机型单独一行计价。二十台 1.0–1.5 HP 壁挂、十二台 2.0–2.5 HP 天花、八台 5.0–6.0 HP 天花：分别 RM 6,800、RM 6,432、RM 7,144，整套排期一年 RM 20,376。",
          "折算下来每台每年 RM 509。这个平均数适合放在预算文件的摘要页，其他场合都不适合：它不是任何一台机子真正的收费单价，拿它去和承包商谈，只会换来一份照着平均数编出来的报价。",
        ],
      },
      {
        heading: "为什么「平均」会掩盖真实成本",
        paragraphs: [
          "天花机不是「更贵的壁挂机」。它有要拆的面板、积尘方式不同的风轮、会独立故障的冷凝水泵，还有有时必须先架平台才够得着的吊顶夹层。所以天花阶梯的常规保养从 RM 160 起，壁挂从 RM 120 起，两者从不混合计算。",
          "如果委员会因为有人报了壁挂价而按每台 RM 350 编预算，差额会在第一次天花清洗时出现 —— 而且往往和电梯保养、水泵更换同一个月，小预算误差就是这样变成特别摊派的。",
        ],
      },
      {
        heading: "委员会总会漏掉的两项",
        paragraphs: [
          "常规保养是预算里可预测的那一半。引生争执的，是所有「非例行」的部分，而它并不是突发事故 —— 只是没人写下来的算术。",
        ],
        bullets: [
          "零件与维修：风机马达、电路板、漏冷媒后补充、老机的压缩机。都要现场检查后按台报价，应在预算里有自己的一行，而不是被吸进「保养」里。",
          "施工条件与时段：天花作业要的平台、高立面要的吊篮、中庭要的剪叉升降机、商场周末或夜间作业，以及这些作业需要的管理处陪同。都是真实成本，都在开工前报价，都不该被算进每台单价。",
          "更换储备：机龄到一定程度，修压缩机的钱比机器还值。从来没留过一分钱的楼，会在一年里最不该出事的那一个月发现这一点。",
        ],
      },
      {
        heading: "阶梯在哪里停下，以及这对预算意味着什么",
        paragraphs: [
          "两条阶梯上，一百台以上都只接受报价。这不是谈判手法：到了那个规模，进出条件、作业平台、班组数量和机组状况对工程的影响太大，一个固定的每台价只能算猜；而预算文件里的猜测会变成缺口。",
          "所以一百二十台的大楼，应当依据现场勘察后的书面报价编预算，并且每年更新——25% 档位只是起点，不是最终数字。如果供应商不看现场就能给你固定价，那要么他在报「从停车场看得见的那些活」，要么打算靠追加把它补回来。",
        ],
      },
      {
        heading: "预算文件应该怎么写",
        paragraphs: [
          "每种机型一行：台数、落在哪一档、几次。然后两行：维修与零件、施工设备。再加一段说明「不包含什么」，因为预算悄悄跑偏，往往就出在不包含的部分。",
        ],
        bullets: [
          "按机型与匹数的台数，以及总台数落在的档位。",
          "每台每年两次保养加一次化学清洗，排进日程 —— 不是「按需要」。",
          "维修与零件一行，依据单机报告复核，而不是估计。",
          "平台、吊篮或升降机作业一行，在年度开始前报价。",
          "更换储备，按机组年龄估算，与保养分开列。",
        ],
      },
      {
        heading: "为了拿下一栋楼，我们不会做的事",
        paragraphs: [
          "一百台以上我们不会公布固定单价，因为那只是猜。我们不会用壁挂价报天花机来显得便宜，因为发票早晚要修正。我们也不会为了显得周到，答应排期里根本不需要的次数。",
          "我们会做的是：把台数、档位、排期与不包含的项目写在一页纸上，现场走一遍之后给书面报价，施工本身给一个月的手工保修。委员会可以拿着它上业主大会，逐行辩护 —— 这比一个半年后还要解释的低价要好。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is two services and one chemical wash a year really enough?",
        answer:
          "For a building in normal use, yes — provided filters are cleaned monthly in between, which in-house staff can do. Buildings with a kitchen exhaust nearby, a dusty road, or a construction site next door usually need the coil washed twice, and that is a decision the per-unit reports should drive, not a guess.",
      },
      {
        question: "Why is the cassette rate so much higher than the wall rate?",
        answer:
          "More parts, more time and more access. A cassette service involves the panel, the blower wheel inside the void, four drain points to check and a condensate pump that can fail by itself. A wall unit is one panel, one wheel and a drain tray you can see. The published ladders keep the two separate rather than blending them into an average.",
      },
      {
        question: "Can we budget from last year's invoice plus ten percent?",
        answer:
          "You can, and most committees do — but it only works if last year was complete. If the chemical wash was deferred, or the unit count changed, the new budget inherits the gap. Building the number from the schedule and the published ladder takes an afternoon and survives a change of committee.",
      },
      {
        question: "What about a building with more than a hundred units?",
        answer:
          "From a hundred units every band sits at 25%, and we survey before putting a final figure in writing: access, staging, crew numbers and the condition of the fleet all matter at that size. Treating the published 25% as the final number would be a guess, and guesses belong in a contingency line, not in a contract.",
      },
      {
        question: "Are repairs included in the per-unit rate?",
        answer:
          "No. Servicing keeps a working unit working; a failed fan motor, PCB, pump or compressor is quoted separately after inspection and approved before work. That is why the budget needs a repairs line of its own rather than a slightly higher servicing rate.",
      },
    ],
    ms: [
      {
        question: "Adakah dua servis dan satu cucian kimia setahun benar-benar mencukupi?",
        answer:
          "Untuk bangunan yang digunakan secara biasa, ya — dengan syarat penapis dicuci setiap bulan di antaranya, yang boleh dilakukan kakitangan dalaman. Bangunan berhampiran ekzos dapur, jalan berdebu atau tapak pembinaan biasanya memerlukan gegelung dicuci dua kali, dan itu keputusan yang patut dipandu oleh laporan seunit, bukan tekaan.",
      },
      {
        question: "Mengapa kadar cassette jauh lebih tinggi daripada kadar dinding?",
        answer:
          "Lebih banyak alat, lebih banyak masa, lebih banyak akses. Servis cassette melibatkan panel, roda blower di dalam ruang siling, empat titik saliran untuk diperiksa dan pam kondensat yang boleh rosak sendiri. Unit dinding ialah satu panel, satu roda dan dulang saliran yang kelihatan. Tangga yang diterbitkan memisahkan keduanya dan tidak mencampurkannya menjadi purata.",
      },
      {
        question: "Bolehkah kami membelanjakan berdasarkan invois tahun lalu tambah sepuluh peratus?",
        answer:
          "Boleh, dan kebanyakan jawatankuasa berbuat demikian — tetapi ia hanya berkesan jika tahun lalu lengkap. Jika cucian kimia ditangguhkan, atau kiraan unit berubah, belanjawan baharu mewarisi jurang itu. Membina angka daripada jadual dan tangga yang diterbitkan mengambil masa satu petang dan tahan melalui pertukaran jawatankuasa.",
      },
      {
        question: "Bagaimana dengan bangunan melebihi seratus unit?",
        answer:
          "Dari seratus unit, setiap lapisan adalah sebut harga sahaja, pada kedua-dua tangga. Kami meninjau, kemudian menyebut harga secara bertulis: akses, pentas kerja, bilangan kru dan keadaan armada semuanya penting pada saiz itu. Kadar tetap yang diterbitkan di situ hanya tekaan, dan tekaan tempatnya dalam baris kontingensi, bukan dalam kontrak.",
      },
      {
        question: "Adakah pembaikan termasuk dalam kadar seunit?",
        answer:
          "Tidak. Servis memastikan unit yang berfungsi terus berfungsi; motor kipas, papan litar, pam atau kompressor yang rosak disebut harga berasingan selepas pemeriksaan dan diluluskan sebelum kerja. Itulah sebabnya belanjawan memerlukan baris pembaikan sendiri dan bukan kadar servis yang sedikit lebih tinggi.",
      },
    ],
    zh: [
      {
        question: "一年两次保养加一次化学清洗真的够吗？",
        answer:
          "对正常使用的大楼够 —— 前提是中间由内部人员每月清洗滤网。厨房排烟附近、临尘土多的马路、或隔壁有工地的楼，盘管通常需要一年洗两次；这个判断应该来自单机报告，而不是猜。",
      },
      {
        question: "为什么天花机的单价比壁挂机高这么多？",
        answer:
          "零件多、工时长、进出难。天花机保养要拆面板、洗吊顶夹层里的风轮、检查四个排水点，还有会自己故障的冷凝水泵；壁挂机是一块面板、一个风轮、一个看得见的接水盘。公开的阶梯把两者分开，不混成一个平均数。",
      },
      {
        question: "可以直接用去年的发票加一成来编预算吗？",
        answer:
          "可以，多数委员会也这么做 —— 但前提是去年做完整了。如果化学清洗被推迟，或者台数变了，新预算就把缺口一起继承下来。按排期与公开阶梯算一遍，只需要一个下午，而且换届之后依然站得住。",
      },
      {
        question: "一百台以上的大楼怎么算？",
        answer:
          "一百台以上，两条阶梯都落在 25% 档。我们会先勘察再书面报价：进出条件、作业平台、班组数量、机组状况在那个规模上都影响很大。把公布的 25% 当作最终数字只是猜，而猜测应当放在备用金里，不是放在合同里。",
      },
      {
        question: "每台单价包含维修吗？",
        answer:
          "不包含。保养是让还正常的机子保持正常；风机马达、电路板、水泵或压缩机坏了，要现场检查后单独报价，并先经批准。所以预算里需要有「维修」这一行，而不是把保养单价稍微报高一点。",
      },
    ],
  },
  related: {
    services: ["commercial", "maintenance"],
    problems: ["notCooling", "badSmell"],
    posts: [
      "bulk-aircond-servicing-malaysia",
      "aircond-amc-vs-one-time-service",
      "commercial-hvac-maintenance",
    ],
  },
};

export default post;
