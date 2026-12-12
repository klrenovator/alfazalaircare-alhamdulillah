import type { BlogPost } from "@/lib/content/types";

/**
 * The bulk-installation guide.
 *
 * Written for the person who has just been handed a bill of quantities: forty
 * units, two types, one building. Every figure matches `lib/pricing/installation.ts`
 * and the pricing page — wall RM 360 / 420 / 460, cassette RM 390 / 450 / 520 /
 * 580 / 650, and the 5 / 10 / 15 / 20 / 25% quantity ladder. If the ladder
 * changes, the data, the pricing page and this post change together.
 */
const post: BlogPost = {
  slug: "bulk-aircond-installation-malaysia",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "Bulk air-cond installation in Malaysia: how the quantity discount is worked out",
    ms: "Pemasangan aircond pukal di Malaysia: cara diskaun kuantiti dikira",
    zh: "马来西亚批量安装空调：数量折扣到底怎么算",
  },
  excerpt: {
    en: "Installation is quoted per unit, then discounted by quantity — 5% at five units, 10% at ten, 15% at twenty, 20% at fifty and 25% from a hundred. What the discount covers, what it never covers, and how a forty-unit job is actually planned.",
    ms: "Pemasangan disebut seunit, kemudian didiskaun mengikut kuantiti — 5% pada lima unit, 10% pada sepuluh, 15% pada dua puluh, 20% pada lima puluh dan 25% dari seratus. Apa yang diskaun itu liputi, apa yang tidak, dan cara kerja empat puluh unit dirancang.",
    zh: "安装先按台计价，再按数量打折 —— 5 台 5%、10 台 10%、20 台 15%、50 台 20%、100 台 25%。折扣覆盖什么、绝不覆盖什么，以及四十台的工程实际怎么排。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 9,
  image: {
    src: "/blog/aircond-installation-checklist.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician checking a newly installed wall-mounted air-cond unit against a handover checklist",
      ms: "Juruteknik memeriksa unit aircond dinding yang baru dipasang mengikut senarai semak penyerahan",
      zh: "技师按交付清单检查刚安装好的壁挂式空调",
    },
  },
  body: {
    en: [
      {
        heading: "The order of the arithmetic matters",
        paragraphs: [
          "Most installation quotations that go wrong go wrong in the order of the sum. The unit price is agreed, the discount is agreed, and then the two are applied to a total that already includes copper, trunking, brackets, hacking and transport — which quietly discounts materials that were never meant to be discounted, and turns a 15% promise into something closer to 9% on the invoice.",
          "The approved way round is simpler and it is the one this site publishes. Start with the standard installation charge for each unit, by type and by capacity band. Add those charges up. Apply the quantity percentage to that subtotal only. Then add the materials and works at their published rates, undiscounted, and add anything site-specific as its own line.",
          "In other words: the discount is a discount on labour, not on the job. A quotation that cannot show you which of those two numbers the percentage hit is a quotation you cannot check.",
        ],
      },
      {
        heading: "What the standard installation charge already includes",
        paragraphs: [
          "The published charge is for one standard installation of one unit: the bracket, a power switch, seven feet of copper pair, seven feet of wiring, ten feet of drain, ten feet of insulation, pressure testing with a vacuum pump, and a commissioning test with the unit running before we leave. That is what the RM 360 or the RM 390 or the RM 650 is buying.",
          "Anything past the allowance is a separate item at its published rate — extra copper by the foot, extra drain, extra insulation, trunking, brackets beyond the standard pair, hacking and patching, a crane or a gondola, dismantling of the old unit, disposal, and transport beyond the covered area. None of it is discounted by quantity, because none of it gets cheaper when there are forty of them; if anything the opposite is true, because forty units means forty times the material.",
        ],
      },
      {
        heading: "The ladder, in one table",
        paragraphs: [
          "The percentage is set by the number of units in the job, counting wall-mounted and cassette units together, because one mobilisation serves the whole job. Each unit is still priced from its own row: a cassette is never charged at a wall rate, and a 3.0 HP unit is never averaged into a 1.0 HP one.",
        ],
        table: {
          head: ["Units in the job", "Discount on installation", "What it applies to"],
          rows: [
            ["1–4", "None", "Standard installation charge"],
            ["5–9", "5%", "Installation charge only"],
            ["10–19", "10%", "Installation charge only"],
            ["20–49", "15%", "Installation charge only"],
            ["50–99", "20%", "Installation charge only"],
            ["100+", "25%", "Installation charge only, confirmed in writing"],
          ],
        },
      },
      {
        heading: "A worked example: forty-two units, two types",
        paragraphs: [
          "Take a job of forty-two units: thirty wall-mounted 1.0–1.5 HP units and twelve ceiling cassettes in the 2.0–2.5 HP band. Forty-two units lands in the 20–49 tier, so the discount is 15% on the installation charge.",
          "The wall units are approved at RM 360 each. Fifteen per cent off that is RM 306, and thirty of them come to RM 9,180. The cassettes are approved at RM 450 each; fifteen per cent off is RM 382.50, and twelve of them come to RM 4,590. The installation subtotal after discount is RM 13,770, and it is that figure — not the whole invoice — that the 15% was applied to.",
          "Now the rest. If the site needs two hundred extra feet of copper, that is charged at the published per-foot rate, undiscounted. If the old units have to come down, dismantling is its own approved line, undiscounted. If the building needs a gondola for the outdoor units, that is a site-specific line quoted before work starts. The customer can add up every one of those lines and check them against the price list, which is the point.",
        ],
      },
      {
        heading: "How a forty-unit job is actually planned",
        paragraphs: [
          "Installation at volume is a logistics problem before it is a technical one. The first question is not which unit to buy but where the outdoor units can legally and sensibly sit: on a ledge, a roof, a service balcony, or a bracket wall, and how far the pipe run is from there to each indoor position. A building where every indoor unit is twelve feet from a riser installs in a fraction of the time of one where three units need forty-foot runs through a corridor ceiling.",
          "The second question is access. Lifts have booking windows and load limits, corridors have working hours, and a condominium management office will want the work declared before it starts. Where a building cannot give daytime access, the install is phased: a floor at a time, after hours, with the units that are already running left alone until their turn.",
          "The third is phasing for occupancy. Nobody wants forty units offline at once. In an occupied building the usual shape is a floor or a wing at a time, each phase ending with its units commissioned and handed over with a record sheet, so the invoice and the acceptance match phase by phase rather than at the end.",
        ],
        bullets: [
          "Survey first: outdoor positions, pipe routes, power points and lift access.",
          "Fix the unit list and the capacity of each unit against the approved rows.",
          "Apply the quantity percentage to the installation subtotal only.",
          "Price materials and site works separately, at published rates, undiscounted.",
          "Agree the phasing and the access windows before anyone drills a hole.",
          "Commission and hand over phase by phase, with a record per unit.",
        ],
      },
      {
        heading: "What goes wrong at volume, and how it is avoided",
        paragraphs: [
          "The failures that cost money on a forty-unit install are rarely the machines. They are a pipe run that was guessed instead of measured, a drain that has no fall because the indoor position was fixed before the route was checked, a power point that does not exist where the unit needs it, and an outdoor position that turns out to be over a neighbour's window.",
          "All four are answered by the survey, which is why it happens before the quotation rather than after the deposit. A survey that finds a problem is a cheap survey; a problem found on day three of a ten-day install is not.",
          "The other recurring cost is scope drift: a quotation that lists units and a discount but not the materials, and an invoice that adds them afterwards. The published price list exists so that the materials are known before the job starts, not discovered at the end.",
        ],
      },
      {
        heading: "What happens above a hundred units",
        paragraphs: [
          "From a hundred units the tier is 25% on the installation charge, and the final figure is confirmed in writing after a survey. That is not a negotiating position; at that size access, staging, crew numbers and the condition of the building change the job enough that the published rate is a starting point and the survey is what turns it into a number.",
          "The same rule as below a hundred units still holds: the percentage applies to the installation charge, materials are at their published rates, and every line on the quotation can be checked against the price list.",
        ],
      },
    ],
    ms: [
      {
        heading: "Urutan kiraan itu penting",
        paragraphs: [
          "Kebanyakan sebut harga pemasangan yang tersasar tersasar pada urutan jumlahnya. Harga seunit dipersetujui, diskaun dipersetujui, kemudian kedua-duanya dikenakan pada jumlah yang sudah termasuk tembaga, trunking, braket, hacking dan pengangkutan — yang secara senyap memberi diskaun pada bahan yang tidak sepatutnya didiskaun, dan menukar janji 15% menjadi sekitar 9% pada invois.",
          "Urutan yang diluluskan lebih mudah dan itulah yang diterbitkan laman ini. Mulakan dengan caj pemasangan standard bagi setiap unit, mengikut jenis dan kelas kapasiti. Jumlahkan caj itu. Kenakan peratusan kuantiti pada subtotal itu sahaja. Kemudian tambah bahan dan kerja pada kadar yang diterbitkan, tanpa diskaun, dan tambah apa-apa keperluan tapak sebagai baris sendiri.",
          "Dengan kata lain: diskaun itu diskaun pada kerja, bukan pada keseluruhan projek. Sebut harga yang tidak dapat menunjukkan pada angka mana peratusan itu dikenakan ialah sebut harga yang tidak boleh disemak.",
        ],
      },
      {
        heading: "Apa yang caj pemasangan standard sudah liputi",
        paragraphs: [
          "Caj yang diterbitkan ialah untuk satu pemasangan standard bagi satu unit: braket, suis kuasa, tujuh kaki paip tembaga, tujuh kaki wayar, sepuluh kaki saliran, sepuluh kaki penebat, ujian tekanan dengan pam vakum, dan ujian pentauliahan dengan unit berjalan sebelum kami beredar.",
          "Apa-apa melebihi elaun itu ialah item berasingan pada kadar yang diterbitkan — tembaga tambahan mengikut kaki, saliran tambahan, penebat tambahan, trunking, braket melebihi pasangan standard, hacking dan tampalan, kren atau gondola, tanggal unit lama, pelupusan, dan pengangkutan di luar kawasan yang diliputi. Tiada satu pun didiskaun mengikut kuantiti, kerana tiada satu pun menjadi lebih murah apabila ada empat puluh unit.",
        ],
      },
      {
        heading: "Tangga itu, dalam satu jadual",
        paragraphs: [
          "Peratusan ditentukan oleh bilangan unit dalam kerja, dengan unit dinding dan cassette dikira bersama, kerana satu pengerahan melayani seluruh kerja. Setiap unit tetap dinilai pada barisnya sendiri: cassette tidak pernah dicaj pada kadar dinding.",
        ],
        table: {
          head: ["Unit dalam kerja", "Diskaun pemasangan", "Dikenakan pada"],
          rows: [
            ["1–4", "Tiada", "Caj pemasangan standard"],
            ["5–9", "5%", "Caj pemasangan sahaja"],
            ["10–19", "10%", "Caj pemasangan sahaja"],
            ["20–49", "15%", "Caj pemasangan sahaja"],
            ["50–99", "20%", "Caj pemasangan sahaja"],
            ["100+", "25%", "Caj pemasangan sahaja, disahkan secara bertulis"],
          ],
        },
      },
      {
        heading: "Contoh kiraan: empat puluh dua unit, dua jenis",
        paragraphs: [
          "Ambil kerja empat puluh dua unit: tiga puluh unit dinding 1.0–1.5 HP dan dua belas cassette siling kelas 2.0–2.5 HP. Empat puluh dua unit jatuh dalam lapisan 20–49, jadi diskaun ialah 15% pada caj pemasangan.",
          "Unit dinding diluluskan pada RM 360 setiap satu. Diskaun 15% menjadikannya RM 306, dan tiga puluh unit berjumlah RM 9,180. Cassette diluluskan pada RM 450; diskaun 15% ialah RM 382.50, dan dua belas unit berjumlah RM 4,590. Subtotal pemasangan selepas diskaun ialah RM 13,770 — dan itulah angka yang dikenakan 15%, bukan seluruh invois.",
          "Selebihnya: jika tapak memerlukan dua ratus kaki tembaga tambahan, ia dicaj pada kadar per kaki yang diterbitkan, tanpa diskaun. Jika unit lama perlu diturunkan, tanggal unit ialah baris berasingan, tanpa diskaun. Jika bangunan memerlukan gondola, itu baris khusus tapak yang disebut sebelum kerja bermula.",
        ],
      },
      {
        heading: "Cara kerja empat puluh unit sebenarnya dirancang",
        paragraphs: [
          "Pemasangan secara pukal ialah masalah logistik sebelum ia masalah teknikal. Soalan pertama bukan unit mana untuk dibeli, tetapi di mana unit luaran boleh diletakkan: di birai, bumbung, balkoni servis atau dinding braket, dan berapa jauh laluan paip dari situ ke setiap kedudukan dalaman.",
          "Soalan kedua ialah akses. Lif ada tetingkap tempahan dan had beban, koridor ada waktu kerja, dan pejabat pengurusan kondominium mahu kerja diisytiharkan sebelum bermula. Jika bangunan tidak boleh memberi akses siang, pemasangan difasa: satu tingkat satu masa, selepas waktu kerja.",
          "Yang ketiga ialah fasa untuk penghunian. Tiada siapa mahu empat puluh unit terhenti serentak. Dalam bangunan berpenghuni, bentuk biasa ialah satu tingkat atau satu sayap pada satu masa, setiap fasa berakhir dengan unit ditauliahkan dan diserahkan dengan helaian rekod.",
        ],
        bullets: [
          "Tinjauan dahulu: kedudukan luaran, laluan paip, titik kuasa dan akses lif.",
          "Tetapkan senarai unit dan kapasiti setiap satu mengikut baris yang diluluskan.",
          "Kenakan peratusan kuantiti pada subtotal pemasangan sahaja.",
          "Harga bahan dan kerja tapak secara berasingan, pada kadar yang diterbitkan.",
          "Persetujui fasa dan tetingkap akses sebelum kerja menebuk bermula.",
          "Tauliahkan dan serahkan fasa demi fasa, dengan rekod bagi setiap unit.",
        ],
      },
      {
        heading: "Apa yang selalu tersasar pada skala besar",
        paragraphs: [
          "Kegagalan yang memakan kos pada pemasangan empat puluh unit jarang sekali mesinnya. Ia laluan paip yang diagak dan bukan diukur, saliran tanpa kecerunan kerana kedudukan dalaman ditetapkan sebelum laluan disemak, titik kuasa yang tidak ada di tempat unit memerlukannya, dan kedudukan luaran yang rupanya menghadap tingkap jiran.",
          "Keempat-empatnya dijawab oleh tinjauan, sebab itu tinjauan berlaku sebelum sebut harga, bukan selepas deposit.",
          "Kos berulang yang lain ialah skop yang berubah: sebut harga yang menyenaraikan unit dan diskaun tetapi bukan bahan, dan invois yang menambahnya kemudian. Senarai harga diterbitkan supaya bahan diketahui sebelum kerja bermula.",
        ],
      },
      {
        heading: "Apa berlaku melebihi seratus unit",
        paragraphs: [
          "Dari seratus unit lapisan ialah 25% pada caj pemasangan, dan angka akhir disahkan secara bertulis selepas tinjauan. Itu bukan pendirian rundingan; pada saiz itu akses, pentas kerja, bilangan krew dan keadaan bangunan mengubah kerja cukup banyak.",
          "Peraturan yang sama masih terpakai: peratusan pada caj pemasangan, bahan pada kadar yang diterbitkan, dan setiap baris boleh disemak terhadap senarai harga.",
        ],
      },
    ],
    zh: [
      {
        heading: "先算哪一步，决定了报价对不对",
        paragraphs: [
          "出错的安装报价，多半错在加总的顺序。单价谈好了、折扣也谈好了，然后两者被套到一个已经包含铜管、线槽、支架、打墙和运输的总数上 —— 等于悄悄给本来不该打折的材料打了折，把 15% 的承诺变成发票上的 9%。",
          "核准的顺序更简单，也是本站公开的做法：先按机型和匹数段取每台的安装费，把这些安装费加起来，只对这个安装费小计乘以数量百分比；然后再按公布价加上材料与工程，不加折扣；场地特有的项目单独列一行。",
          "换句话说：这是工钱的折扣，不是整单的折扣。一份说不出百分比打在哪个数字上的报价，就是一份无法核对的报价。",
        ],
      },
      {
        heading: "标准安装费已经包含什么",
        paragraphs: [
          "公布的安装费是为一台机器做一次标准安装：支架、电源开关、七英尺铜管、七英尺电线、十英尺排水管、十英尺保温、用真空泵做压力测试，以及离开前带机试运行的调试验收。RM 360、RM 390 或 RM 650 买的就是这些。",
          "超出配额的都按公布价单独计：加长铜管按英尺、加长排水、加保温、线槽、超出标准副数的支架、打墙与修补、吊车或吊篮、拆除旧机、清运，以及服务范围以外的运输。这些都不随数量打折，因为四十台不会让材料变便宜，只会让材料变成四十倍。",
        ],
      },
      {
        heading: "阶梯本身，一张表说完",
        paragraphs: [
          "百分比由工程总台数决定，壁挂机与天花机合并计数，因为一次进场服务整个工程。每台仍按自己的价格行计算：天花机绝不按壁挂机价，3.0 匹也绝不与 1.0 匹平均。",
        ],
        table: {
          head: ["工程台数", "安装折扣", "适用对象"],
          rows: [
            ["1–4", "无", "标准安装费"],
            ["5–9", "5%", "仅安装费"],
            ["10–19", "10%", "仅安装费"],
            ["20–49", "15%", "仅安装费"],
            ["50–99", "20%", "仅安装费"],
            ["100+", "25%", "仅安装费，并以书面确认"],
          ],
        },
      },
      {
        heading: "算一遍：四十二台、两种机型",
        paragraphs: [
          "假设工程共四十二台：三十台 1.0–1.5 匹壁挂机，十二台 2.0–2.5 匹天花机。四十二台落在 20–49 档，安装费折扣 15%。",
          "壁挂机核准价 RM 360，打 15% 后是 RM 306，三十台共 RM 9,180。天花机核准价 RM 450，打 15% 后是 RM 382.50，十二台共 RM 4,590。折扣后的安装费小计是 RM 13,770 —— 15% 打的是这个数，不是整张发票。",
          "其余另计：现场若需额外两百英尺铜管，按公布单价计，不打折；旧机要拆，拆机是独立核准项，不打折；需要吊篮，那是开工前单独报的场地项目。客户可以把每一行对着价目表核。",
        ],
      },
      {
        heading: "四十台的工程实际怎么排",
        paragraphs: [
          "批量安装先是物流问题，然后才是技术问题。第一个问题不是买哪台机器，而是室外机可以合规地放在哪里 —— 平台、屋顶、服务阳台还是支架墙，以及从那里到每个室内机位的管路有多远。",
          "第二个问题是进出。电梯有预约时段与载重限制，走廊有施工时间，公寓管理处要求提前申报。白天不能施工的楼，就分期：一层一层、在下班之后，已经在运行的机器先不动。",
          "第三个是使用中的分期。没有人愿意一次停四十台。有人使用的楼，通常是一层或一翼一次，每期结束都调试验收并交付每台的记录表，发票与验收按期对应。",
        ],
        bullets: [
          "先勘察：室外机位、管路走向、电源点与电梯进出。",
          "按核准价格行确定机型与每台匹数。",
          "百分比只打在安装费小计上。",
          "材料与场地工程按公布价单列，不打折。",
          "开工前敲定分期与进出时段。",
          "分期调试、分期交付，每台一份记录。",
        ],
      },
      {
        heading: "批量工程常见出错的地方",
        paragraphs: [
          "四十台安装里真正花钱的失误，很少是机器本身：管路靠估不靠量；室内机位先定、路线后查，导致排水没有坡度；需要电源的位置没有电源；室外机位最后发现对着邻居的窗。",
          "这四个都由勘察回答，所以勘察在报价之前，而不是订金之后。勘察发现问题是一次便宜的勘察；工期第三天发现问题就不是了。",
          "另一个反复出现的成本是范围漂移：报价写了机器与折扣，却没写材料，发票事后补上。公布价目表存在的意义，就是让材料在开工前就知道。",
        ],
      },
      {
        heading: "一百台以上怎么办",
        paragraphs: [
          "100 台起为安装费 25%，最终金额在勘察后以书面确认。那不是谈判姿态；到这个规模，进出条件、作业平台、班组数量与楼况会显著改变工作量。",
          "规则不变：百分比打在安装费上，材料按公布价，报价上的每一行都能对着价目表核。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is the installation discount applied to the whole invoice?",
        answer:
          "No. It is applied to the standard installation charges only. Copper, drain, insulation, trunking, brackets, hacking, dismantling, equipment hire and transport are charged at their published rates with no discount.",
      },
      {
        question: "How are wall units and cassettes counted together?",
        answer:
          "The quantity that sets the tier is the combined count, because one mobilisation serves the whole job. Each unit is still priced from its own row — a cassette is never quoted at a wall rate.",
      },
      {
        question: "What does a standard installation include?",
        answer:
          "The bracket, a power switch, seven feet of copper pair, seven feet of wiring, ten feet of drain, ten feet of insulation, vacuum testing and a commissioning run. Anything past those allowances is a separately priced line.",
      },
      {
        question: "When is the discount confirmed?",
        answer:
          "From 100 units the tier is 25% and the final figure is confirmed in writing after a survey, because access, staging and crew numbers change the job at that size.",
      },
      {
        question: "Do you install outside Kuala Lumpur and Selangor?",
        answer:
          "The published coverage is Kuala Lumpur and Selangor. Transport beyond that is quoted separately, and it is never folded into the installation rate.",
      },
      {
        question: "How long does a forty-unit installation take?",
        answer:
          "It depends on access and phasing rather than on the units themselves. A building that can give daytime access and clear pipe routes finishes far sooner than one that needs after-hours work, floor by floor.",
      },
      {
        question: "Can we mix wall units and cassettes in one order?",
        answer:
          "Yes, and they count together towards the ladder. Each row is priced at its own published rate first, then the single discount for the total unit count is applied to the installation charge.",
      },
      {
        question: "Does the discount apply before or after materials?",
        answer:
          "Before anything else is added. The percentage comes off the installation charge on each row; copper, wiring, drain, brackets and any hacking stay at the published rate, so a long pipe run is never discounted.",
      },
    ],
    ms: [
      {
        question: "Adakah diskaun pemasangan dikenakan pada seluruh invois?",
        answer:
          "Tidak. Ia dikenakan pada caj pemasangan standard sahaja. Tembaga, saliran, penebat, trunking, braket, hacking, tanggal unit, sewa peralatan dan pengangkutan dicaj pada kadar yang diterbitkan tanpa diskaun.",
      },
      {
        question: "Bagaimana unit dinding dan cassette dikira bersama?",
        answer:
          "Kuantiti yang menentukan lapisan ialah jumlah gabungan, kerana satu pengerahan melayani seluruh kerja. Setiap unit tetap dinilai pada barisnya sendiri.",
      },
      {
        question: "Apa yang termasuk dalam pemasangan standard?",
        answer:
          "Braket, suis kuasa, tujuh kaki tembaga, tujuh kaki wayar, sepuluh kaki saliran, sepuluh kaki penebat, ujian vakum dan larian pentauliahan. Melebihi elaun itu ialah baris berharga berasingan.",
      },
      {
        question: "Bila diskaun disahkan?",
        answer:
          "Dari 100 unit lapisan ialah 25% dan angka akhir disahkan secara bertulis selepas tinjauan, kerana akses, pentas kerja dan bilangan krew mengubah kerja pada saiz itu.",
      },
      {
        question: "Adakah anda memasang di luar Kuala Lumpur dan Selangor?",
        answer:
          "Liputan yang diterbitkan ialah Kuala Lumpur dan Selangor. Pengangkutan di luar itu disebut berasingan dan tidak pernah dicampur ke dalam kadar pemasangan.",
      },
      {
        question: "Berapa lama pemasangan empat puluh unit?",
        answer:
          "Ia bergantung pada akses dan fasa, bukan pada unitnya. Bangunan yang boleh memberi akses siang dan laluan paip yang jelas siap jauh lebih awal.",
      },
      {
        question: "Bolehkah unit dinding dan cassette dicampur dalam satu pesanan?",
        answer:
          "Boleh, dan kedua-duanya dikira bersama untuk tangga diskaun. Setiap baris dinilai pada kadar diterbitkannya dahulu, kemudian satu diskaun untuk jumlah unit dikenakan pada caj pemasangan.",
      },
      {
        question: "Diskaun dikenakan sebelum atau selepas bahan?",
        answer:
          "Sebelum apa-apa ditambah. Peratusan ditolak daripada caj pemasangan setiap baris; tembaga, wayar, saliran, braket dan kerja menebuk kekal pada kadar diterbitkan, jadi laluan paip panjang tidak pernah didiskaunkan.",
      },
    ],
    zh: [
      {
        question: "安装折扣是打在整张发票上吗？",
        answer:
          "不是。它只打在标准安装费上。铜管、排水、保温、线槽、支架、打墙、拆机、设备租用与运输都按公布价收取，不打折。",
      },
      {
        question: "壁挂机和天花机怎么合并计数？",
        answer: "决定档位的是合计台数，因为一次进场服务整个工程。每台仍按自己的价格行计算，天花机绝不按壁挂机价。",
      },
      {
        question: "标准安装包含什么？",
        answer:
          "支架、电源开关、七英尺铜管、七英尺电线、十英尺排水、十英尺保温、抽真空测试与调试验收。超出配额的部分单独计价。",
      },
      {
        question: "折扣什么时候确认？",
        answer: "100 台起为 25%，最终金额在勘察后以书面确认，因为到这个规模进出条件、作业平台与班组数量都会改变工作量。",
      },
      {
        question: "吉隆坡与雪兰莪以外也安装吗？",
        answer: "公布的服务范围是吉隆坡与雪兰莪。范围以外的运输单独报价，绝不并进安装费。",
      },
      {
        question: "四十台的安装要多久？",
        answer: "取决于进出条件与分期，而不是机器本身。能白天施工、管路走向清楚的楼，完成得快得多。",
      },
      {
        question: "可以同一张单里混装壁挂机和天花机吗？",
        answer:
          "可以，而且两者合并计算阶梯。每一行先按自己的公布价计价，再按总台数把同一个折扣打在安装费上。",
      },
      {
        question: "折扣是在材料之前还是之后？",
        answer:
          "在所有附加项之前。百分比从每行的安装费里扣；铜管、电线、排水、支架与打墙一律按公布价，所以长管路永远不会被打折。",
      },
    ],
  },
  related: {
    services: ["installation", "commercial", "servicing"],
    problems: ["notCooling", "waterLeaking"],
    posts: ["bulk-aircond-servicing-malaysia", "aircond-installation-checklist"],
  },
};

export default post;
