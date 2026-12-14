import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-scope-of-work-tender",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "Writing an air-cond scope of work",
    ms: "Menulis skop kerja aircond",
    zh: "怎么写空调维保招标范围",
  },
  excerpt: {
    en: "Eight sections decide whether two quotations can be compared. What belongs in an air-cond scope of work, and the clauses that cause disputes.",
    ms: "Lapan bahagian menentukan sama ada dua sebut harga boleh dibandingkan. Apa yang perlu ada, dan klausa yang menyebabkan pertikaian.",
    zh: "八个部分决定了两份报价到底能不能比。空调维保范围里该有什么，以及签约之后最容易吵起来的三条条款。",
  },
  date: "2026-11-30",
  readingMinutes: 7,
  image: {
    src: "/blog/aircond-scope-of-work-tender.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A printed floor plan and an equipment register on a meeting table with a hand pointing at a column",
      ms: "Pelan lantai bercetak dan daftar peralatan di atas meja mesyuarat dengan tangan menunjuk pada lajur",
      zh: "会议桌上的平面图和设备台账，一只手正指着其中一栏",
    },
  },
  body: {
    en: [
      {
        heading: "A scope is not a price list",
        paragraphs: [
          "Most air-cond tenders ask for a price per unit per year and a list of what is included. That produces quotations that cannot be compared, because the thing that decides the price — how much work each visit actually contains — is left to the bidder to interpret.",
          "A scope of work fixes the work first and lets the price follow. Eight sections are enough for a building of any size, and a small one can be a page per section.",
          "Every section below exists because its absence causes a specific argument later. That is the test of whether a clause belongs.",
        ],
      },
      {
        heading: "1–2. The register, and the calendar",
        paragraphs: [
          "The register is the list of machines: a label for each, the site and floor, the system, the capacity, and the year of installation where known. Without labels, the contract is about \"the units\" and every report is unverifiable.",
          "The calendar sets the frequency per system and per space — not one number for the building. A cassette over a pantry and a cassette over a server room do not load at the same rate, and a single annual figure guarantees that one of them is wrong.",
          "Both belong in the tender document, not in the winning bidder's proposal. An owner who lets bidders propose their own frequencies is buying eight different contracts and calling it a comparison.",
        ],
      },
      {
        heading: "3–4. What a visit contains, and what it does not",
        paragraphs: [
          "The per-visit scope should be a checklist, per unit type: filters, casing, coil (dry or chemically washed — say which), blower, drain pan and line proved with water, pump and float tested, condenser cleaned, readings recorded, report issued.",
          "The exclusions belong in the same document, in the same font. Central plant, BMS and controls, electrical infrastructure, refrigerant recharging beyond a stated allowance, parts, and anything requiring a permit the building issues.",
          "The exclusion list is not the contractor protecting itself. It is what stops a dispute in month seven about whether a compressor is \"part of servicing\".",
        ],
      },
      {
        heading: "5–6. Response, and the report",
        paragraphs: [
          "Response should be defined by category, not by a single number: an outage affecting customers, an outage affecting staff, a comfort complaint, and a request for a quotation. Define what each category means for the building, then ask bidders to state their attendance commitment in writing.",
          "The report format decides whether the contract is manageable. Specify: per unit, by label, with before and after readings, the work done, findings, and photographs where a defect is claimed. Monthly, in one file, addressed to a named person.",
          "A contract without a report format produces invoices without evidence, which is the moment a finance department starts asking why the air-cond line went up.",
        ],
      },
      {
        heading: "7–8. Money, and the end of the term",
        paragraphs: [
          "State the invoicing basis — per unit per visit, per site per month, or against approved schedules — and what happens with additional work: who authorises it, in what form, and within what limit before a separate quotation is required.",
          "The last section is the one nobody writes and everybody needs: handover. At the end of the term, the register, the service history and the open findings belong to the building. Say so, and say when they are handed over.",
        ],
        table: {
          head: ["Section", "What it fixes", "What goes wrong without it"],
          rows: [
            ["Register with labels", "Which machine is being discussed", "Reports nobody can verify"],
            ["Frequency per system and space", "How much work the price buys", "Quotations that are not comparable"],
            ["Per-visit checklist", "What \"a service\" means", "Month-seven argument about the coil"],
            ["Exclusions", "Who owns the central plant", "Scope creep in both directions"],
            ["Response categories", "What urgency means", "Every call treated as an emergency, or none"],
            ["Report format", "Evidence for the invoice", "Invoices nobody can defend"],
            ["Invoicing and variations", "Who authorises extra work", "Surprise invoices"],
            ["Handover of records", "What the building keeps", "History lost when the contract changes"],
          ],
        },
      },
      {
        heading: "9. The walk-through that closes the tender",
        paragraphs: [
          "A tender without a site walk-through is priced from a drawing, and drawings lie about air-conditioning more often than about anything else in a building. The walk-through is where the bidder counts the outdoor positions, measures the longest pipe run, finds out which risers are full, and discovers that two of the units on the schedule are in a room that is now a server room.",
          "What should come out of it is a short written note, signed by both sides: the units actually seen and their condition, the outdoor positions approved and the ones that need a decision, the pipe and drain routes that are easy and the two that are not, the access arrangement (keys, lift windows, working hours) and a list of anything the bidder is assuming because it could not be seen. That note is what makes the submitted prices comparable — two bids against the same note are comparable, two bids against a drawing are not.",
          "The assumption list is the part bidders leave out and clients regret. \"Assuming all outdoor units are within ten feet of a riser\" is not a caveat; it is a price. If it turns out to be false on day one, the tender price stops being the price, and the dispute is about whose reading of the drawing was right rather than about the work.",
          "Close the tender by attaching the note to every bid and making it part of the contract. A scope of work that says what was seen, what was assumed and what happens if an assumption fails is a scope a client can hold a contractor to — and the same document is what a maintenance contract is renewed against two years later.",
        ],
      },
      {
        heading: "The three clauses that cause most disputes",
        paragraphs: [
          "First: \"chemical wash included as required\". Required by whom, and how often? Either state the interval per system or price it separately.",
          "Second: \"all repairs included up to a reasonable amount\". Reasonable is not a number. State the parts allowance, or exclude parts and require authorisation.",
          "Third: \"response within 24 hours\". For what, and measured from when — the call, or the approval? A category with a clock attached is a clause; a number on its own is a hope.",
        ],
      },
    ],
    ms: [
      {
        heading: "Skop bukan senarai harga",
        paragraphs: [
          "Kebanyakan tender aircond meminta harga seunit setahun dan senarai apa yang termasuk. Itu menghasilkan sebut harga yang tidak boleh dibandingkan, kerana perkara yang menentukan harga — berapa banyak kerja dalam setiap lawatan — diserahkan kepada pembida untuk mentafsir.",
          "Skop kerja menetapkan kerja dahulu dan membiarkan harga menyusul. Lapan bahagian memadai untuk bangunan apa-apa saiz, dan bangunan kecil boleh jadi satu halaman setiap bahagian.",
          "Setiap bahagian di bawah wujud kerana ketiadaannya menyebabkan pertikaian tertentu kemudian. Itulah ujian sama ada sesuatu klausa patut ada.",
        ],
      },
      {
        heading: "1–2. Daftar, dan kalendar",
        paragraphs: [
          "Daftar ialah senarai mesin: label setiap satu, tapak dan tingkat, sistem, kapasiti, dan tahun pemasangan jika diketahui. Tanpa label, kontrak itu tentang \"unit-unit\" dan setiap laporan tidak dapat disahkan.",
          "Kalendar menetapkan kekerapan mengikut sistem dan ruang — bukan satu angka untuk seluruh bangunan. Cassette di atas pantri dan cassette di atas bilik pelayan tidak kotor pada kadar yang sama, dan satu angka tahunan menjamin salah satu daripadanya salah.",
          "Kedua-duanya milik dokumen tender, bukan cadangan pembida yang menang. Pemilik yang membiarkan pembida mencadangkan kekerapan sendiri sedang membeli lapan kontrak berbeza dan memanggilnya perbandingan.",
        ],
      },
      {
        heading: "3–4. Apa yang ada dalam satu lawatan, dan apa yang tiada",
        paragraphs: [
          "Skop setiap lawatan sepatutnya senarai semak, mengikut jenis unit: penapis, selongsong, gegelung (kering atau cuci kimia — nyatakan yang mana), blower, dulang dan saluran dibuktikan dengan air, pam dan apungan diuji, kondenser dibersihkan, bacaan direkod, laporan dikeluarkan.",
          "Pengecualian berada dalam dokumen yang sama, dengan fon yang sama. Loji pusat, BMS dan kawalan, infrastruktur elektrik, pengisian semula bahan pendingin melebihi elaun yang dinyatakan, alat ganti, dan apa-apa yang memerlukan permit bangunan.",
          "Senarai pengecualian bukan kontraktor melindungi diri. Ia yang menghentikan pertikaian pada bulan ketujuh tentang sama ada kompressor ialah \"sebahagian daripada servis\".",
        ],
      },
      {
        heading: "5–6. Respons, dan laporan",
        paragraphs: [
          "Respons patut ditakrifkan mengikut kategori, bukan satu angka: gangguan yang menjejaskan pelanggan, gangguan yang menjejaskan kakitangan, aduan keselesaan, dan permintaan sebut harga. Takrifkan apa maksud setiap kategori untuk bangunan itu, kemudian minta pembida menyatakan komitmen kehadiran mereka secara bertulis.",
          "Format laporan menentukan sama ada kontrak itu boleh diurus. Nyatakan: seunit, mengikut label, dengan bacaan sebelum dan selepas, kerja yang dibuat, penemuan, dan gambar di mana kecacatan didakwa. Bulanan, dalam satu fail, dialamatkan kepada orang yang dinamakan.",
          "Kontrak tanpa format laporan menghasilkan invois tanpa bukti, dan itulah saat jabatan kewangan mula bertanya kenapa kos aircond naik.",
        ],
      },
      {
        heading: "7–8. Wang, dan penghujung tempoh",
        paragraphs: [
          "Nyatakan asas invois — seunit setiap lawatan, setiap tapak sebulan, atau terhadap jadual yang diluluskan — dan apa yang berlaku dengan kerja tambahan: siapa meluluskan, dalam bentuk apa, dan dalam had apa sebelum sebut harga berasingan diperlukan.",
          "Bahagian terakhir ialah yang tiada siapa tulis dan semua orang perlu: serahan. Pada akhir tempoh, daftar, sejarah servis dan penemuan terbuka milik bangunan. Nyatakan begitu, dan nyatakan bila ia diserahkan.",
        ],
        table: {
          head: ["Bahagian", "Apa yang ditetapkan", "Apa yang rosak tanpanya"],
          rows: [
            ["Daftar dengan label", "Mesin mana yang dibincangkan", "Laporan yang tiada siapa dapat sahkan"],
            ["Kekerapan ikut sistem dan ruang", "Berapa banyak kerja yang dibeli oleh harga", "Sebut harga yang tidak setanding"],
            ["Senarai semak setiap lawatan", "Apa maksud \"satu servis\"", "Pertikaian bulan ketujuh tentang gegelung"],
            ["Pengecualian", "Siapa pemilik loji pusat", "Skop melata ke dua arah"],
            ["Kategori respons", "Apa maksud kecemasan", "Setiap panggilan dianggap kecemasan, atau tiada"],
            ["Format laporan", "Bukti untuk invois", "Invois yang tiada siapa dapat pertahankan"],
            ["Invois dan variasi", "Siapa meluluskan kerja tambahan", "Invois mengejut"],
            ["Serahan rekod", "Apa yang bangunan simpan", "Sejarah hilang apabila kontrak bertukar"],
          ],
        },
      },
      {
        heading: "9. Lawatan tapak yang menutup tender",
        paragraphs: [
          "Tender tanpa lawatan tapak disebut harga daripada pelan, dan pelan lebih kerap tersilap tentang penghawa dingin daripada apa-apa lain dalam bangunan. Di situlah pembida mengira kedudukan luaran, mengukur laluan paip terpanjang, mendapati riser mana yang sudah penuh, dan menemui dua unit dalam jadual berada di bilik yang kini menjadi bilik pelayan.",
          "Yang patut keluar daripadanya ialah nota bertulis pendek, ditandatangani kedua-dua pihak: unit yang benar-benar dilihat dan keadaannya, kedudukan luaran yang diluluskan dan yang perlu keputusan, laluan paip dan saliran yang mudah dengan dua yang tidak, aturan akses (kunci, tetingkap lif, waktu kerja) dan senarai andaian kerana sesuatu tidak dapat dilihat. Nota itulah yang menjadikan harga yang diserahkan boleh dibandingkan.",
          "Senarai andaian ialah bahagian yang pembida tinggalkan dan klien sesali. \"Menganggap semua unit luaran dalam sepuluh kaki dari riser\" bukan kaveat; itu harga. Jika ternyata salah pada hari pertama, harga tender berhenti menjadi harga.",
          "Tutup tender dengan melampirkan nota itu pada setiap bidaan dan jadikannya sebahagian kontrak. Skop kerja yang menyatakan apa yang dilihat, apa yang diandaikan dan apa yang berlaku jika andaian gagal ialah skop yang boleh dipegang.",
        ],
      },
      {
        heading: "Tiga klausa yang menyebabkan kebanyakan pertikaian",
        paragraphs: [
          "Pertama: \"cuci kimia termasuk mengikut keperluan\". Keperluan siapa, dan berapa kerap? Sama ada nyatakan selang mengikut sistem atau nilaikan secara berasingan.",
          "Kedua: \"semua pembaikan termasuk sehingga jumlah yang munasabah\". Munasabah bukan angka. Nyatakan elaun alat ganti, atau kecualikan alat ganti dan wajibkan kelulusan.",
          "Ketiga: \"respons dalam 24 jam\". Untuk apa, dan dikira dari bila — panggilan, atau kelulusan? Kategori dengan jam terpasang ialah klausa; angka semata-mata ialah harapan.",
        ],
      },
    ],
    zh: [
      {
        heading: "范围不是价目表",
        paragraphs: [
          "多数空调招标只要一个「每台每年多少钱」加一份「含什么」的清单。结果就是几份没法比的报价，因为真正决定价钱的东西 —— 每次上门到底干多少活 —— 被留给投标人自己解释。",
          "范围先把活定死，价钱再跟上来。八个部分够任何规模的楼用，小楼每个部分一页就行。",
          "下面每一部分存在的理由，都是「少了它，以后一定会为某件具体的事吵」。这也是判断一条该不该写进去的标准。",
        ],
      },
      {
        heading: "一、二：设备台账和日历",
        paragraphs: [
          "台账是机器清单：每台一个编号、位置与楼层、系统、能力、已知的装机年份。没有编号，合同说的就是「那些机器」，而每一份报告都无法核实。",
          "日历按系统和场所分别定频率 —— 不是整栋一个数字。茶水间上面的卡式机和机房上面的卡式机不是一个脏法，用一个年度数字，必然有一台是错的。",
          "这两样都属于招标文件，不属于中标方的方案。让投标人自己提频率的业主，其实是在买八份不同的合同，然后管它叫「比较」。",
        ],
      },
      {
        heading: "三、四：一次上门含什么，不含什么",
        paragraphs: [
          "每次上门的范围应该是按机型的检查表：滤网、外壳、盘管（干洗还是化学清洗 —— 写明）、风轮、接水盘与排水倒水验证、泵和浮子测试、冷凝器清洗、读数记录、出报告。",
          "排除项放在同一份文件里、同一个字号。中央机组、楼宇自控、电气基础设施、超出给定额度的补充冷媒、配件、以及任何需要楼宇发许可证的作业。",
          "排除清单不是承包方在自保，而是防止第七个月为了「压缩机算不算保养的一部分」吵起来的东西。",
        ],
      },
      {
        heading: "五、六：响应和报告",
        paragraphs: [
          "响应要按类别定义，不是一个数字：影响客户的停机、影响员工的停机、舒适度投诉、报价请求。先在文件里定义每类对这栋楼意味着什么，再让投标人书面写明到场承诺。",
          "报告格式决定这份合同管不管得动。要写明：逐台、按编号、带前后读数、做了哪些活、发现了什么、需要举证的缺陷附照片；每月一份文件，寄给指定的人。",
          "没有报告格式的合同，产出的是没有证据的发票 —— 那正是财务开始问「空调那笔怎么涨了」的时刻。",
        ],
      },
      {
        heading: "七、八：钱，和合同结束时",
        paragraphs: [
          "写明开票基础 —— 按台按次、按站点按月、还是按已批准的排期 —— 以及额外工作怎么处理：谁批、用什么形式、在多少额度以内必须先出单独报价。",
          "最后一段几乎没人写、但人人都需要：移交。合同到期时，台账、保养历史和未关闭的问题都属于这栋楼。把这句话写进去，并写明什么时候移交。",
        ],
        table: {
          head: ["部分", "它定住了什么", "少了它会怎样"],
          rows: [
            ["带编号的台账", "大家在说哪一台", "没人能核实的报告"],
            ["按系统与场所的频率", "这笔钱买了多少活", "无法比较的报价"],
            ["每次上门的检查表", "「一次保养」到底指什么", "第七个月为盘管吵架"],
            ["排除项", "中央机组归谁", "范围两头都往外长"],
            ["响应类别", "「紧急」是什么意思", "每个电话都当紧急，或者都不是"],
            ["报告格式", "发票背后的证据", "没人能替它说话的发票"],
            ["开票与变更", "额外工作谁批", "惊吓式账单"],
            ["记录移交", "这栋楼留下什么", "换合同时历史全丢"],
          ],
        },
      },
      {
        heading: "最容易吵起来的三条",
        paragraphs: [
          "第一：「按需要包含化学清洗」。按谁的需要、多久一次？要么按系统写明间隔，要么单独报价。",
          "第二：「包含合理金额以内的所有维修」。「合理」不是数字。写明配件额度，或者把配件排除、要求审批。",
          "第三：「24 小时内响应」。对什么、从什么时候开始算 —— 电话那一刻，还是批准那一刻？带时钟的类别才叫条款，一个孤零零的数字只是愿望。",
        ],
      },
      {
        heading: "九、收标前的那一次走场",
        paragraphs: [
          "没有走场的标，是按图纸报的价；而图纸在空调这件事上出错，比建筑里任何其他专业都多。走场时投标方会数室外机位、量最长的管路、发现哪些竖井已经满了，也会发现清单上有两台机器所在的房间现在成了机房。",
          "走场应该产出一份双方签字的短书面记录：实际看到的机器与状况、已核准的室外机位和仍需决定的机位、容易与困难的两条管路和排水路径、进出安排（钥匙、电梯时段、施工时间），以及因为看不到而做出的每一条假设。这份记录才让各家报价可比 —— 对着同一份记录的两份标才可比，对着图纸的两份标不可比。",
          "假设清单是投标方最常省略、业主最后悔的部分。「假设所有室外机距竖井十英尺以内」不是免责声明，那就是一个价格。第一天发现不成立，标价就不再是价格。",
          "收标时把这份记录附在每份标书上并写进合同。说清了看到什么、假设什么、假设不成立怎么办的工作范围，才是业主能拿住承包商的依据。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How long should a scope of work be?",
        answer:
          "Long enough to fix the eight sections, short enough that a technician could read the per-visit checklist. For a single building it is usually four to eight pages including the register.",
      },
      {
        question: "Should I ask bidders to propose frequencies?",
        answer:
          "Ask them to comment, not to decide. If each bidder sets their own frequencies, the prices buy different amounts of work and the comparison is meaningless.",
      },
      {
        question: "What if we do not have a unit register yet?",
        answer:
          "Make building it part of the contract: a survey in the first month, labels on every unit, and the register handed over as a deliverable. It is the single most useful thing a first-year contract can produce.",
      },
      {
        question: "Can one scope cover several buildings with different equipment?",
        answer:
          "Yes, if it names the equipment per building and the visit content per type. A single line saying cassette and split is not a scope; it is a price waiting to be argued about.",
      },
      {
        question: "How specific should the reporting requirement be?",
        answer:
          "Specific enough to be checked: units seen, units washed, faults found with photographs, gas pressures where measured, and what was recommended but not done. A one-line visit note is not a record.",
      },
    ],
    ms: [
      {
        question: "Berapa panjang skop kerja sepatutnya?",
        answer:
          "Cukup panjang untuk menetapkan lapan bahagian, cukup pendek supaya juruteknik boleh membaca senarai semak setiap lawatan. Untuk satu bangunan ia biasanya empat hingga lapan halaman termasuk daftar.",
      },
      {
        question: "Patutkah saya minta pembida mencadangkan kekerapan?",
        answer:
          "Minta mereka mengulas, bukan menentukan. Jika setiap pembida menetapkan kekerapan sendiri, harga membeli jumlah kerja yang berbeza dan perbandingan itu tidak bermakna.",
      },
      {
        question: "Bagaimana jika kami belum ada daftar unit?",
        answer:
          "Jadikan pembinaannya sebahagian daripada kontrak: tinjauan pada bulan pertama, label pada setiap unit, dan daftar diserahkan sebagai hasil kerja. Ia perkara paling berguna yang boleh dihasilkan oleh kontrak tahun pertama.",
      },
      {
        question: "Bolehkah satu skop meliputi beberapa bangunan dengan peralatan berbeza?",
        answer:
          "Boleh, jika ia menyebut peralatan bagi setiap bangunan dan kandungan lawatan mengikut jenis. Satu baris yang menyebut cassette dan split bukan skop; ia harga yang menunggu untuk dipertikaikan.",
      },
      {
        question: "Berapa terperinci keperluan pelaporan sepatutnya?",
        answer:
          "Cukup terperinci untuk diperiksa: unit dilihat, unit dicuci, kerosakan dengan gambar, tekanan gas jika diukur, dan apa yang disyorkan tetapi tidak dibuat. Nota lawatan satu baris bukan rekod.",
      },
    ],
    zh: [
      {
        question: "范围要写多长？",
        answer:
          "长到能把八个部分定住，短到技师能读完那份每次上门的检查表。单栋楼通常是四到八页，含台账。",
      },
      {
        question: "要不要让投标人自己提频率？",
        answer:
          "让他们评论，不要让他们决定。每个投标人定自己的频率，价钱买到的就是不同的工作量，比较也就没有意义了。",
      },
      {
        question: "现在我们还没有台账怎么办？",
        answer:
          "把「建台账」写进合同：第一个月做一次普查、每台贴编号、台账作为交付物交出来。这是一年合同能产出的最有用的一样东西。",
      },
      {
        question: "一份范围能涵盖几栋设备不同的楼吗？",
        answer:
          "能，前提是逐栋点名设备、逐类写明每次上门做什么。只写一句天花机和分体机，那不是范围，是一个等着被吵的价钱。",
      },
      {
        question: "报告要求该写到多细？",
        answer:
          "细到能被核对：看了几台、洗了几台、发现的故障附照片、测过的冷媒压力，以及建议做但没做的事项。一行字的「已上门」不算记录。",
      },
    ],
  },
  related: {
    services: ["commercial", "maintenance"],
    problems: ["notCooling", "waterLeaking", "weakAirflow"],
    posts: ["landlord-or-tenant-aircond-repairs", "aircond-amc-vs-one-time-service", "commercial-hvac-maintenance"],
  },
};

export default post;
