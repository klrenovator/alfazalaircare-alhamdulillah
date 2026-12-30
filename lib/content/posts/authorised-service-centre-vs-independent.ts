import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "authorised-service-centre-vs-independent",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Authorised service centre or independent technician: which one keeps your warranty alive",
    ms: "Pusat servis sah atau juruteknik bebas: mana satu menjaga jaminan anda",
    zh: "授权服务中心还是独立技师：哪一个保得住你的保用",
  },
  excerpt: {
    en: "Authorised centres cost more and are slower, but they hold the paperwork your warranty depends on. Here is when that matters and when it plainly does not.",
    ms: "Pusat servis sah lebih mahal dan lebih lambat, tetapi mereka memegang dokumen yang menjadi asas jaminan anda. Ini bila ia penting dan bila ia tidak.",
    zh: "授权中心更贵、更慢，但他们手里握着你的保用所依赖的那份记录。什么时候重要，什么时候根本不重要。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/authorised-service-centre-vs-independent.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A branded authorised service counter with a service record book, beside a small independent workshop bench with tools",
      ms: "Kaunter servis sah berjenama dengan buku rekod servis, di sebelah bangku bengkel bebas kecil dengan alat",
      zh: "品牌授权服务柜台与一本保养记录册，旁边是小型独立工场的工作台和工具",
    },
  },
  body: {
    en: [
      {
        heading: "What \"authorised\" actually means here",
        paragraphs: [
          "In Malaysia, a brand does not usually run its own service fleet. It appoints distributor-linked or independent companies as authorised service agents, trains them, supplies genuine parts, and lists them on the brand's website. That appointment is what you are paying for.",
          "An authorised centre can log a job against your unit's serial number in the manufacturer's system. That log is the difference between \"the customer says a technician came\" and \"the manufacturer can see the repair\".",
          "An independent technician has none of that access — but a good one has something the call centre does not: the same person every time, who remembers your unit.",
        ],
      },
      {
        heading: "What the authorised route buys",
        paragraphs: [
          "Genuine parts, documented in the job sheet. On a compressor, a PCB, or a fan motor inside the warranty period, this is not a small thing — a non-genuine board can void the remaining cover on the whole unit.",
          "A published price list, and a service record that a future buyer or a landlord will accept. If you are renting out a unit or selling a property, that folder of stamped job sheets has real value.",
          "And a recourse path: if a repair fails, there is a company with a complaints process and a brand behind it. With an independent, your recourse is that person's phone number.",
        ],
      },
      {
        heading: "What it costs you",
        paragraphs: [
          "Expect 20 to 40 per cent more than an independent for the same chemical wash, plus a call-out or transport charge that some centres apply even inside the city. Genuine parts are marked up further.",
          "Scheduling is the bigger cost. During a heatwave or just before a public holiday, an authorised centre may quote five to seven working days. An independent can often be at your door the same afternoon.",
          "There is also a rigidity to the process: fixed packages, standard scope, and a call centre that will not authorise extra work without a second approval. That is fine for a routine service and frustrating for a problem that needs judgement on site.",
        ],
      },
      {
        heading: "Where independents genuinely win",
        paragraphs: [
          "Speed, price, and flexibility — and on units that are past warranty, the freedom to say \"this is not worth repairing\". An authorised centre is structurally inclined to repair a brand's own machine; an independent is not.",
          "They are also better at the awkward jobs: a concealed pipe run in an old terrace house, a unit wedged above a bathroom ceiling, a 15-year-old R22 machine the brand no longer supports.",
          "The catch is variance. There is no minimum standard, so the quality of an independent is entirely the quality of the individual. Two technicians with the same advert can be ten years apart in skill.",
        ],
      },
      {
        heading: "The warranty trap nobody explains",
        paragraphs: [
          "Brand warranty on a new unit is typically one year on parts and labour, and longer on the compressor — commonly five to seven years, conditional on documented servicing. Read the card that came in the box; the terms differ by brand and by how the unit was sold.",
          "The most common way people lose cover is not a bad repair. It is installation by an unregistered installer, or a gas top-up with the wrong refrigerant and no record, discovered only when the compressor fails in year three.",
          "Keep every job sheet and invoice. If a warranty claim is ever disputed, the service history is the evidence, and a stack of receipts from unknown workshops reads very differently from three stamped visits.",
        ],
      },
      {
        heading: "A decision rule that works",
        paragraphs: [
          "Inside the warranty period, and the fault involves the compressor, the PCB, or refrigerant: go authorised, even if it costs more and takes a week. The claim value dwarfs the difference.",
          "Out of warranty, routine cleaning and common faults: an independent with a proper invoice, a fixed price list, and a one-month workmanship warranty is the better buy nearly every time.",
          "If you are unsure, ask both for the same thing in writing — diagnosis, price, parts, warranty period — and compare the documents rather than the sales pitch.",
        ],
      },
      {
        heading: "Which route fits which situation",
        paragraphs: [
          "Neither route is right for every case, and the deciding factor is usually the age of the unit and whether a part or a diagnosis is needed.",
        ],
        table: {
          head: ["Situation", "Authorised centre", "Independent"],
          rows: [
            ["Unit inside its brand warranty", "Best — the claim is theirs to make", "Possible, but the claim gets complicated"],
            ["A board or an unusual part", "They stock it, or can order it", "They will look, and may not find it"],
            ["A leak, a wash, a drain", "Fine, and slower", "Faster and usually cheaper"],
            ["An eight-year-old unit out of warranty", "Not worth the queue", "Usually the practical choice"],
            ["A dispute with the installer", "Useful as a second opinion", "Also useful, and easier to book"],
            ["An office with 40 units", "Worth it for the parts pipeline", "Fine if the contractor is stable"],
          ],
        },
      },
      {
        heading: "What to check on any workshop's paperwork",
        paragraphs: [
          "The label on the door is not the check. These five are, and all of them are visible before anyone touches the unit.",
        ],
        bullets: [
          "A registered company number, not only a phone number on a sticker.",
          "A written quotation, with the part number if a part is being replaced.",
          "A statement of what the warranty covers, and for how long.",
          "Whether the technician is an employee or a subcontractor on the day.",
          "An invoice that names the service and the unit, not a round figure.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa maksud \"sah\" di sini",
        paragraphs: [
          "Di Malaysia, jenama biasanya tidak mengendalikan armada servis sendiri. Ia melantik syarikat berkaitan pengedar atau bebas sebagai ejen servis sah, melatih mereka, membekalkan alat ganti tulen, dan menyenaraikan mereka di laman web jenama. Pelantikan itulah yang anda bayar.",
          "Pusat sah boleh merekod kerja terhadap nombor siri unit anda dalam sistem pengeluar. Rekod itu bezanya antara \"pelanggan kata ada juruteknik datang\" dan \"pengeluar dapat melihat pembaikan itu\".",
          "Juruteknik bebas tidak mempunyai akses itu — tetapi yang baik mempunyai sesuatu yang pusat panggilan tiada: orang yang sama setiap kali, yang mengingati unit anda.",
        ],
      },
      {
        heading: "Apa yang laluan sah belikan",
        paragraphs: [
          "Alat ganti tulen, didokumenkan dalam helaian kerja. Untuk pemampat, papan litar, atau motor kipas dalam tempoh jaminan, ini bukan perkara kecil — papan bukan tulen boleh membatalkan baki perlindungan seluruh unit.",
          "Senarai harga yang diterbitkan, dan rekod servis yang akan diterima pembeli masa depan atau tuan rumah. Jika anda menyewakan unit atau menjual hartanah, fail helaian kerja bercop itu bernilai sebenar.",
          "Dan laluan aduan: jika pembaikan gagal, ada syarikat dengan proses aduan dan jenama di belakangnya. Dengan juruteknik bebas, saluran anda ialah nombor telefon orang itu.",
        ],
      },
      {
        heading: "Apa yang ia koskan",
        paragraphs: [
          "Jangkakan 20 hingga 40 peratus lebih tinggi daripada juruteknik bebas untuk cuci kimia yang sama, ditambah caj panggilan atau pengangkutan yang dikenakan sesetengah pusat walaupun dalam bandar. Alat ganti tulen ditanda lebih tinggi lagi.",
          "Penjadualan ialah kos yang lebih besar. Semasa cuaca panas atau menjelang cuti umum, pusat sah mungkin menyebut lima hingga tujuh hari bekerja. Juruteknik bebas selalunya boleh tiba petang itu juga.",
          "Ada juga kekakuan proses: pakej tetap, skop standard, dan pusat panggilan yang tidak akan meluluskan kerja tambahan tanpa kelulusan kedua. Itu baik untuk servis rutin dan mengecewakan untuk masalah yang perlukan pertimbangan di lokasi.",
        ],
      },
      {
        heading: "Di mana juruteknik bebas benar-benar menang",
        paragraphs: [
          "Kelajuan, harga dan fleksibiliti — dan pada unit yang tamat jaminan, kebebasan untuk berkata \"ini tidak wajar dibaiki\". Pusat sah secara struktur cenderung membaiki mesin jenama itu sendiri; juruteknik bebas tidak.",
          "Mereka juga lebih baik pada kerja yang janggal: larian paip tersembunyi di rumah teres lama, unit tersepit di atas siling bilik air, mesin R22 berusia 15 tahun yang tidak lagi disokong jenama.",
          "Namun risikonya ialah variasi. Tiada standard minimum, jadi kualiti juruteknik bebas sepenuhnya kualiti individu itu. Dua juruteknik dengan iklan sama boleh berbeza sepuluh tahun dari segi kemahiran.",
        ],
      },
      {
        heading: "Perangkap jaminan yang tiada siapa jelaskan",
        paragraphs: [
          "Jaminan jenama untuk unit baharu biasanya satu tahun bagi alat ganti dan buruh, dan lebih lama untuk pemampat — lazimnya lima hingga tujuh tahun, bergantung pada servis yang didokumenkan. Baca kad dalam kotak; syaratnya berbeza mengikut jenama dan cara unit dijual.",
          "Cara paling biasa orang kehilangan perlindungan bukan pembaikan yang buruk. Ia pemasangan oleh pemasang tidak berdaftar, atau tambah gas dengan refrigeran salah tanpa rekod, yang hanya diketahui apabila pemampat rosak pada tahun ketiga.",
          "Simpan setiap helaian kerja dan invois. Jika tuntutan jaminan dipertikaikan, sejarah servis ialah buktinya, dan timbunan resit daripada bengkel tidak dikenali berbunyi sangat berbeza daripada tiga lawatan bercop.",
        ],
      },
      {
        heading: "Peraturan keputusan yang berkesan",
        paragraphs: [
          "Dalam tempoh jaminan, dan kerosakan melibatkan pemampat, papan litar, atau refrigeran: pergi ke pusat sah, walaupun lebih mahal dan mengambil seminggu. Nilai tuntutan jauh melebihi bezanya.",
          "Selepas jaminan, pembersihan rutin dan kerosakan biasa: juruteknik bebas dengan invois yang betul, senarai harga tetap, dan jaminan kerja 30 hari ialah pembelian yang lebih baik hampir setiap kali.",
          "Jika ragu-ragu, minta kedua-duanya memberikan perkara yang sama secara bertulis — diagnosis, harga, alat ganti, tempoh jaminan — dan bandingkan dokumen, bukan jualan.",
        ],
      },
      {
        heading: "Laluan mana sesuai untuk situasi mana",
        paragraphs: [
          "Tiada satu laluan betul untuk setiap kes, dan faktor penentunya biasanya usia unit dan sama ada alat atau diagnosis diperlukan.",
        ],
        table: {
          head: ["Situasi", "Pusat sah", "Bebas"],
          rows: [
            ["Unit dalam waranti jenama", "Terbaik — tuntutan itu milik mereka", "Mungkin, tetapi tuntutan menjadi rumit"],
            ["Papan atau alat luar biasa", "Mereka menyimpannya, atau boleh memesan", "Mereka akan cari, dan mungkin tidak jumpa"],
            ["Kebocoran, cucian, saliran", "Boleh, dan lebih lambat", "Lebih cepat dan biasanya lebih murah"],
            ["Unit lapan tahun luar waranti", "Tidak berbaloi beratur", "Biasanya pilihan praktikal"],
            ["Pertikaian dengan pemasang", "Berguna sebagai pendapat kedua", "Juga berguna, dan lebih mudah ditempah"],
            ["Pejabat dengan 40 unit", "Berbaloi untuk saluran alat ganti", "Boleh, jika kontraktor stabil"],
          ],
        },
      },
      {
        heading: "Apa yang perlu diperiksa pada kertas kerja mana-mana bengkel",
        paragraphs: [
          "Label pada pintu bukan pemeriksaannya. Lima ini ialah, dan semuanya kelihatan sebelum sesiapa menyentuh unit.",
        ],
        bullets: [
          "Nombor syarikat berdaftar, bukan hanya nombor telefon pada pelekat.",
          "Sebut harga bertulis, dengan nombor alat jika alat diganti.",
          "Penyataan apa yang dilindungi waranti, dan berapa lama.",
          "Sama ada juruteknik itu pekerja atau subkontraktor pada hari itu.",
          "Invois yang menyebut servis dan unit, bukan angka bulat.",
        ],
      },
    ],
    zh: [
      {
        heading: "这里的「授权」到底指什么",
        paragraphs: [
          "在马来西亚，品牌通常不自己养车队。它把经销商关联公司或独立公司委任为授权服务代理，培训他们、供应原厂件，并把他们列在官网上。你付的钱，买的就是这个委任。",
          "授权中心能把工单记进厂家的系统、挂在你这台机的机身编号下。这条记录的差别是：「客户说有技师来过」和「厂家看得见这次维修」。",
          "独立技师没有这个权限 —— 但好的独立技师有呼叫中心没有的东西：每次都同一个人，记得你家那台机。",
        ],
      },
      {
        heading: "走授权路线买到什么",
        paragraphs: [
          "原厂件，而且写进工单。对于保用期内的压缩机、电路板、风扇马达，这不是小事 —— 一块非原厂板，可能让整台机剩下的保用作废。",
          "公开的价目表，和一份将来买家或房东会认的保养记录。如果你是出租单位或准备卖房，那叠盖章工单是有实际价值的。",
          "还有一条追责路径：修不好，背后有公司、有投诉流程、有品牌。找独立技师，你的追责渠道就是他那个手机号。",
        ],
      },
      {
        heading: "它让你付出什么",
        paragraphs: [
          "同样的化学清洗，比独立技师贵 20 到 40%，有些中心连市区内也收上门费或运输费。原厂件再加一层加价。",
          "更大的成本是排期。热浪期间或公共假期前，授权中心可能报五到七个工作日。独立技师常常当天下午就能到。",
          "流程也僵：固定套餐、标准范围，客服不加一道审批就不肯批额外工作。例行保养这样挺好，需要现场判断的故障就很磨人。",
        ],
      },
      {
        heading: "独立技师真正赢的地方",
        paragraphs: [
          "快、便宜、灵活 —— 而且在过了保用的机器上，有说「这台不值得修」的自由。授权中心在结构上倾向修自家品牌的机器；独立技师没有这个包袱。",
          "难做的活他们也更强：老排屋的暗管、卡在浴室天花板上面的机器、品牌已经不支持、十五年的 R22 老机。",
          "代价是水平参差。没有最低标准，独立技师的质量就等于那个人的质量。同一个广告出来的两个技师，手艺可以差十年。",
        ],
      },
      {
        heading: "没人解释的保用陷阱",
        paragraphs: [
          "新机的品牌保用通常零件加人工一年，压缩机更长 —— 常见五到七年，前提是有记录的保养。读盒子里那张卡；条款按品牌、按销售方式都不同。",
          "人们失去保用最常见的原因，不是修坏了。是找了没注册的安装工，或者加了错型号的冷媒又没记录 —— 到第三年压缩机坏掉时才被发现。",
          "每一张工单和发票都留着。保用一旦有争议，保养历史就是证据；一叠不知名工场的收据，和三次盖章的记录，读起来完全是两回事。",
        ],
      },
      {
        heading: "一条好用的判断规则",
        paragraphs: [
          "还在保用期内，而且故障牵涉压缩机、电路板或冷媒：走授权，贵一点、等一周也走。索赔的金额远远大过这个差价。",
          "过了保用，例行清洗和常见故障：有正规发票、固定价目表、30 天工期保用的独立技师，几乎每次都是更划算的选择。",
          "拿不准的时候，让两边用书面报同一件事 —— 诊断、价格、零件、保用期 —— 然后比文件，不比嘴。",
        ],
      },
      {
        heading: "哪种情况走哪条路",
        paragraphs: [
          "没有一条路适合所有情况，决定因素通常是机龄，以及这次是要零件，还是要诊断。",
        ],
        table: {
          head: ["情况", "授权服务中心", "独立维修"],
          rows: [
            ["机器还在品牌保修期内", "最好 —— 索赔是他们去提", "可以，但索赔会变复杂"],
            ["电板或不常见的零件", "他们有货，或者能订", "他们会去找，可能找不到"],
            ["漏气、清洗、排水", "可以，只是慢一些", "更快，通常也更便宜"],
            ["八年、已过保的机器", "不值得排队", "通常是务实的那个选择"],
            ["和安装方有争议", "适合做第二个意见", "也适合，而且更好约"],
            ["四十台机的办公室", "零件通道值得", "可以，前提是承包方稳定"],
          ],
        },
      },
      {
        heading: "看任何一家工场的文件，看这几样",
        paragraphs: [
          "门上的招牌不是检查项。下面五样才是，而且在任何人碰到机器之前都看得到。",
        ],
        bullets: [
          "注册公司编号，不只是贴纸上的电话。",
          "书面报价；换零件的话，报价上要有零件编号。",
          "保修保什么、保多久，写清楚。",
          "当天来的技师，是员工还是外包。",
          "单据写明做了什么服务、哪台机器，不是一个整数。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "maintenance"],
    problems: ["notCooling", "compressor"],
    posts: ["aircond-warranty-guide", "aircond-brands-malaysia-what-matters", "best-aircond-brands-malaysia-2026"],
  },
  faqs: {
    en: [
      {
        question: "Does using an independent void the brand warranty?",
        answer: "Not automatically, and the common belief is more absolute than the paperwork. What usually voids a claim is damage caused during the work, or a part that is not the specified one. Keep the invoice, and if the unit is still in warranty, say so before work starts.",
      },
      {
        question: "Can an authorised centre do out-of-warranty repairs?",
        answer: "Yes, and they will — at their labour rate, which is usually the highest on the market. That is not a criticism; it is what pays for the parts pipeline and the training. Whether it is worth it depends on what has failed.",
      },
      {
        question: "Do independents get genuine parts?",
        answer: "The good ones do, and will show you the box if you ask. The ones that do not are the reason the question exists: a copied board can work perfectly for a year and then fail in a way that is hard to trace.",
      },
      {
        question: "Will an independent void my warranty if the unit is still under it?",
        answer:
          "Not automatically, but a manufacturer can refuse a claim if the failure traces back to that work. For a unit inside its warranty, the safe order is the authorised centre first, then whoever you trust afterwards.",
      },
      {
        question: "Are authorised centres more expensive for a routine wash?",
        answer:
          "Usually, yes, and the gap is the overhead rather than the skill. For a wash the work is the same; for a board, a compressor or a refrigerant change, the authorised route has the parts and the software.",
      },
    ],
    ms: [
      {
        question: "Adakah menggunakan bengkel bebas membatalkan waranti jenama?",
        answer: "Tidak secara automatik, dan kepercayaan biasa lebih mutlak daripada kertas kerjanya. Yang biasanya membatalkan tuntutan ialah kerosakan yang disebabkan semasa kerja, atau alat yang bukan spesifikasi. Simpan invois, dan jika unit masih dalam waranti, nyatakan sebelum kerja bermula.",
      },
      {
        question: "Bolehkah pusat sah membuat pembaikan luar waranti?",
        answer: "Boleh, dan mereka akan buat — pada kadar buruh mereka, yang biasanya paling tinggi di pasaran. Itu bukan kritikan; itulah yang membiayai saluran alat ganti dan latihan. Sama ada ia berbaloi bergantung pada apa yang rosak.",
      },
      {
        question: "Adakah bengkel bebas mendapat alat ganti tulen?",
        answer: "Yang baik dapat, dan akan tunjukkan kotaknya jika anda tanya. Yang tidak, itulah sebabnya soalan ini wujud: papan tiruan boleh berfungsi sempurna setahun dan kemudian gagal dengan cara yang sukar dikesan.",
      },
      {
        question: "Adakah juruteknik bebas membatalkan waranti jika unit masih dalam tempohnya?",
        answer:
          "Tidak secara automatik, tetapi pengeluar boleh menolak tuntutan jika kegagalan berpunca daripada kerja itu. Untuk unit dalam tempoh waranti, urutan selamat ialah pusat sah dahulu, kemudian sesiapa yang anda percaya.",
      },
      {
        question: "Adakah pusat sah lebih mahal untuk cucian rutin?",
        answer:
          "Biasanya ya, dan jurangnya ialah overhed bukan kemahiran. Untuk cucian kerjanya sama; untuk papan, kompresor atau penukaran refrigeran, laluan sah mempunyai alat ganti dan perisiannya.",
      },
    ],
    zh: [
      {
        question: "找独立维修，会否让品牌保修失效？",
        answer: "不会自动失效，而且大家的认知比文件更绝对。真正让索赔失效的，通常是施工过程中造成的损坏，或者用了非指定零件。留好单据；机器还在保修期内，开工前说清楚。",
      },
      {
        question: "授权中心接不接过保的维修？",
        answer: "接，而且会做 —— 按他们的工时费，通常市场上最高的那档。这不是批评，那笔钱在养零件通道和培训。值不值，看坏的是哪个部件。",
      },
      {
        question: "独立维修拿得到正厂零件吗？",
        answer: "做得好的拿得到，您问，他会把盒子给您看。拿不到的那些，就是这个问题的由来：仿制电板可能完美工作一年，然后用一种很难追查的方式坏掉。",
      },
      {
        question: "机器还在保修期内，找独立技师会让保修失效吗？",
        answer:
          "不会自动失效，但如果故障能追到那次工作，厂家可以拒赔。还在保修期内的机器，安全顺序是先找授权中心，之后随你信任谁。",
      },
      {
        question: "例行清洗在授权中心更贵吗？",
        answer:
          "通常更贵，贵在开销而不是手艺。清洗本身活是一样的；但换主板、压缩机或换冷媒，授权那边有件也有软件。",
      },
    ],
  },
  };

export default post;
