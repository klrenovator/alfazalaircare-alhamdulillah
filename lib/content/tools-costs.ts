import type { ToolContent } from "@/lib/content/tools-types";

/** Supporting copy for the cost estimators and the troubleshooting assistant. */
export const costToolContent: Record<string, ToolContent> = {
  "aircon-installation-cost-estimator": {
    intro: {
      en: [
        "Installation is the part of an air-conditioner purchase that is easiest to get wrong, because the labour price is usually quoted verbally and the extras appear later. This estimator shows the published labour figure for your unit type and horsepower, then names the work that has to be priced after a look at the site — copper beyond the first seven feet, wall hacking, extra brackets, a new electrical point, dismantling and lifting equipment.",
        "Nothing here is invented. If a combination is not on the published table, the tool says so and asks for a site check instead of producing a number. That is deliberate: a guessed figure is worse than an honest gap, because it becomes an argument on installation day.",
      ],
      ms: [
        "Pemasangan ialah bahagian pembelian penghawa dingin yang paling mudah tersilap, kerana harga buruh biasanya disebut secara lisan dan caj tambahan muncul kemudian. Penganggar ini menunjukkan angka buruh yang diterbitkan untuk jenis unit dan kuasa kuda anda, kemudian menyenaraikan kerja yang perlu dihargakan selepas pemeriksaan tapak — tembaga melebihi tujuh kaki pertama, pemecahan dinding, braket tambahan, titik elektrik baharu, penanggalan dan peralatan angkat.",
        "Tiada apa-apa direka di sini. Jika gabungan tiada dalam jadual rasmi, alat ini menyatakannya dan meminta pemeriksaan tapak dan bukan menghasilkan angka. Ini disengajakan: angka tekaan lebih buruk daripada jurang yang jujur, kerana ia menjadi pertengkaran pada hari pemasangan.",
      ],
      zh: [
        "安装是买空调时最容易出错的一环：工费通常是口头报价，额外收费稍后才出现。这个估算器先给出按机型与匹数公开的工费，再列出必须在查看现场后才能定价的项目 —— 超出前七英尺的铜管、打墙、额外挂架、新增电源点、拆机与吊装设备。",
        "这里没有任何编造。若某个组合不在公开表上，工具会直接说明并请你安排看场，而不是硬给一个数字。这是刻意的：猜出来的数字比诚实留白更糟，因为它会在安装当天变成争执。",
      ],
    },
    steps: {
      en: [
        "Choose wall-mounted or ceiling cassette — those are the two shapes with a published labour table.",
        "Pick the horsepower bracket that matches the unit you are buying.",
        "Set the number of units; every unit on the same visit is priced at the same rate.",
        "Tick any extra work that applies. Those items are named for the quotation, not priced here.",
      ],
      ms: [
        "Pilih dinding atau cassette siling — dua bentuk yang mempunyai jadual buruh rasmi.",
        "Pilih kategori kuasa kuda yang sepadan dengan unit yang dibeli.",
        "Tetapkan bilangan unit; setiap unit dalam lawatan sama dihargakan pada kadar sama.",
        "Tanda kerja tambahan yang berkenaan. Item itu disenaraikan untuk sebut harga, bukan dihargakan di sini.",
      ],
      zh: [
        "选择壁挂式或天花嵌入式 —— 这两种机型有公开工费表。",
        "选择与所购机器对应的匹数档。",
        "设定台数；同一次上门的每台按同一费率计算。",
        "勾选适用的额外工程。这些项目会列进报价单，但不在此标价。",
      ],
    },
    method: {
      en: [
        "The labour figure is read directly from the published per-unit price table: wall-mounted 1.0–1.5 HP at RM 360, 2.0–2.5 HP at RM 420 and 3.0–3.5 HP at RM 460; ceiling cassette 1.0–1.5 HP at RM 390, 2.0–2.5 HP at RM 450 and 3.0–3.5 HP at RM 520. That price includes up to seven feet of copper pipe, up to seven feet of wiring with its PVC casing, up to seven feet of copper casing over the copper and insulation, up to ten feet of drain hose and insulation, the standard outdoor bracket, one power switch, vacuum and commissioning.",
        "Everything beyond that is site-dependent. Copper is charged per foot beyond seven, wall hacking and trunking depend on the wall, and a new electrical point depends on the consumer unit. The estimator lists those items so nothing is a surprise, but it does not put a ringgit figure on them, because a figure invented here would be a figure the technician has to argue with at the door.",
      ],
      ms: [
        "Angka buruh dibaca terus daripada jadual harga seunit yang diterbitkan: dinding 1.0–1.5 HP pada RM 360, 2.0–2.5 HP pada RM 420 dan 3.0–3.5 HP pada RM 460; cassette siling 1.0–1.5 HP pada RM 390, 2.0–2.5 HP pada RM 450 dan 3.0–3.5 HP pada RM 520. Harga itu termasuk sehingga tujuh kaki paip tembaga, sehingga tujuh kaki pendawaian dengan sarung PVC, sehingga tujuh kaki sarung tembaga menutup tembaga dan penebat, sehingga sepuluh kaki hos saliran dan penebatnya, braket luar standard, satu suis kuasa, vakum dan pentauliahan.",
        "Selain itu bergantung pada tapak. Tembaga dicaj setiap kaki melebihi tujuh, pemecahan dinding dan trunking bergantung pada dinding, dan titik elektrik baharu bergantung pada papan agihan. Penganggar menyenaraikan item itu supaya tiada kejutan, tetapi tidak meletakkan angka ringgit kerana angka yang direka di sini akan menjadi angka yang perlu dipertikaikan juruteknik di pintu.",
      ],
      zh: [
        "工费直接取自公开的单台价目表：壁挂 1.0–1.5 匹 RM 360、2.0–2.5 匹 RM 420、3.0–3.5 匹 RM 460；天花机 1.0–1.5 匹 RM 390、2.0–2.5 匹 RM 450、3.0–3.5 匹 RM 520。该价格包含最多七英尺铜管、七英尺电线连同 PVC 线槽、七英尺包覆铜管与保温的铜管线槽、十英尺排水管及保温、标准室外挂架、一个电源开关、抽真空与调试。",
        "超出部分取决于现场：铜管按超出七英尺的部分按尺计费，打墙与线槽看墙体，新增电源点看配电箱。估算器把这些项目列清楚，免得到现场才发现，但不会给出金额 —— 这里编出来的数字，最后会在门口变成争执。",
      ],
    },
    example: {
      en: "Two wall-mounted 1.0–1.5 HP units come to RM 360 each, RM 720 in labour. If one of them sits behind a wardrobe on a wall that needs hacking, that extra work is quoted after the technician sees it — the labour total stays RM 720, and the quotation states the rest separately.",
      ms: "Dua unit dinding 1.0–1.5 HP berjumlah RM 360 setiap satu, RM 720 buruh. Jika salah satunya di belakang almari pada dinding yang perlu dipecah, kerja tambahan itu disebut selepas juruteknik melihatnya — jumlah buruh kekal RM 720, dan sebut harga menyatakan selebihnya secara berasingan.",
      zh: "两台壁挂 1.0–1.5 匹，每台 RM 360，工费共 RM 720。若其中一台在衣柜后方、需要打墙，那部分会在技师看场后另行报价 —— 工费合计仍是 RM 720，其余在报价单上单独列明。",
    },
    notes: {
      en: [
        "Ask for the quotation in writing before the crew arrives; the estimator is a check on that quotation, not a substitute for it.",
        "A longer pipe run is not just a cost — beyond the manufacturer's pre-charged length the system needs additional refrigerant by weight.",
        "Dismantling an old unit and disposing of it is separate work, and it is listed as such.",
      ],
      ms: [
        "Minta sebut harga secara bertulis sebelum kru tiba; penganggar ini ialah semakan terhadap sebut harga itu, bukan penggantinya.",
        "Laluan paip lebih panjang bukan sekadar kos — melebihi panjang pra-cas pengeluar, sistem memerlukan refrigeran tambahan mengikut berat.",
        "Menanggalkan unit lama dan melupuskannya ialah kerja berasingan, dan disenaraikan sedemikian.",
      ],
      zh: [
        "请技师上门前先拿到书面报价；估算器是用来核对报价的，不是替代品。",
        "管路更长不只是费用问题 —— 超出厂商预充长度后，系统需要按重量补充冷媒。",
        "拆旧机与清运是独立工序，报价单上会单独列出。",
      ],
    },
    faqs: {
      en: [
        { question: "Why is installation not priced for 5.0 HP units?", answer: "Because the published table does not list it. Larger units usually need heavier brackets, thicker pipe and sometimes lifting equipment, so the price depends on the site. The tool says so rather than guessing." },
        { question: "Is the copper pipe really included?", answer: "Up to seven feet, with the drain hose and interconnection cable. Beyond that it is charged per foot, and the additional refrigerant the longer run needs is part of that work." },
        { question: "Do you install units bought elsewhere?", answer: "Yes — installation labour is the same whether the unit came from us or from a shop. The warranty on the unit stays with its seller; our one-month workmanship warranty covers the installation." },
      ],
      ms: [
        { question: "Mengapa pemasangan tidak dihargakan untuk unit 5.0 HP?", answer: "Kerana jadual rasmi tidak menyenaraikannya. Unit lebih besar biasanya memerlukan braket lebih berat, paip lebih tebal dan kadang-kadang peralatan angkat, jadi harga bergantung pada tapak. Alat ini menyatakannya daripada meneka." },
        { question: "Adakah paip tembaga benar-benar termasuk?", answer: "Sehingga tujuh kaki, bersama hos saliran dan kabel sambungan. Melebihi itu dicaj setiap kaki, dan refrigeran tambahan yang diperlukan laluan lebih panjang ialah sebahagian kerja itu." },
        { question: "Adakah anda memasang unit yang dibeli di tempat lain?", answer: "Ya — buruh pemasangan sama sama ada unit dari kami atau dari kedai. Waranti unit kekal dengan penjualnya; waranti kerja tangan sebulan kami meliputi pemasangan." },
      ],
      zh: [
        { question: "为什么 5.0 匹没有安装报价？", answer: "因为公开价目表没有列出。更大的机器通常需要更重的挂架、更粗的铜管，有时还要吊装，价格取决于现场。工具会直接说明，而不是猜。" },
        { question: "铜管真的包含吗？", answer: "包含最多七英尺，以及排水管与连接线。超出部分按尺计费，较长管路所需的额外冷媒也属于这项工作。" },
        { question: "你们安装在外面买的机器吗？", answer: "安装工费一样，无论是我们供机还是店里买的。机器本身保修随卖家；我们一个月的工艺保修覆盖安装部分。" },
      ],
    },
  },

  "aircon-servicing-cost-estimator": {
    intro: {
      en: [
        "Servicing prices depend on three things: what is being done, what shape the indoor unit is, and how much cooling capacity it has. This estimator reads the published per-unit table and returns the price for that exact combination, multiplied by the number of units.",
        "It also shows what the price does and does not include. Gas top-ups, parts, access equipment and after-hours scheduling are separate — the estimator names them so the booking conversation is about the date, not about a surprise.",
      ],
      ms: [
        "Harga servis bergantung pada tiga perkara: apa yang dilakukan, bentuk unit dalaman, dan berapa kapasiti penyejukan. Penganggar ini membaca jadual seunit yang diterbitkan dan memulangkan harga bagi gabungan tepat itu, didarab dengan bilangan unit.",
        "Ia juga menunjukkan apa yang termasuk dan tidak termasuk. Tambah gas, alat ganti, peralatan akses dan jadual selepas waktu bekerja adalah berasingan — penganggar menyenaraikannya supaya perbualan tempahan berkisar tentang tarikh, bukan kejutan.",
      ],
      zh: [
        "保养价格取决于三件事：做哪项服务、室内机是什么形态、制冷量多大。这个估算器读取公开的单台价目表，返回该组合的价格，再乘以台数。",
        "它同时说明价格包含与不包含什么。加冷媒、零件、登高器材与下班后时段都另外计算 —— 估算器把它们列明，让预约时的对话聚焦在日期，而不是意外收费。",
      ],
    },
    steps: {
      en: [
        "Choose routine service, chemical wash or chemical overhaul.",
        "Pick the unit type — wall-mounted, ceiling cassette or floor-standing.",
        "Select the capacity bracket that matches the unit's horsepower.",
        "Set how many units need the same service and read the total.",
      ],
      ms: [
        "Pilih servis rutin, cuci kimia atau overhaul kimia.",
        "Pilih jenis unit — dinding, cassette atau berdiri lantai.",
        "Pilih kategori kapasiti yang sepadan dengan kuasa kuda unit.",
        "Tetapkan bilangan unit yang memerlukan servis sama dan baca jumlahnya.",
      ],
      zh: [
        "选择常规保养、化学清洗或化学大修。",
        "选择机型 —— 壁挂、天花或座地。",
        "选择与机器匹数对应的容量档。",
        "设定需要同样服务的台数，读取合计。",
      ],
    },
    method: {
      en: [
        "Every figure comes from the published rate card: routine service RM 120 for a 1.0–1.5 HP wall unit, chemical wash RM 160, chemical overhaul RM 640. Cassette and larger-capacity units sit higher on the same table. The tool looks up the exact row; it never interpolates between rows or invents a figure for a combination that is not listed.",
        "When a combination carries no approved figure — a floor-standing overhaul or a window unit, for example — the tool does not offer it as an option, and the pricing page asks for a quotation instead. Those jobs are quoted after the technician has seen the unit, because the work varies with how fouled the coil is and how the unit is mounted.",
      ],
      ms: [
        "Setiap angka datang daripada senarai harga rasmi: servis rutin RM 120 untuk unit dinding 1.0–1.5 HP, cuci kimia RM 160, overhaul kimia RM 640. Unit cassette dan kapasiti lebih besar berada lebih tinggi pada jadual yang sama. Alat ini mencari baris tepat; ia tidak menginterpolasi antara baris atau mereka angka bagi gabungan yang tidak tersenarai.",
        "Apabila gabungan tiada dalam jadual — contohnya overhaul unit berdiri lantai — alat ini memulangkan penerangan, bukan angka. Dalam praktik kerja itu disebut selepas juruteknik melihat unit, kerana kerja berbeza mengikut kekotoran gegelung dan cara unit dipasang.",
      ],
      zh: [
        "所有数字都来自公开价目表：壁挂 1.0–1.5 匹常规保养 RM 120、化学清洗 RM 160、化学大修 RM 640；天花机与大容量机型在同一张表上价格更高。工具只查对应行，不在行与行之间插值，也不为未列出的组合编数字。",
        "当某组合不在表上（例如座地机大修），工具会给出说明而不是数字。实务上这类工程要等技师看过机器再报价，因为工作量取决于盘管脏污程度与安装方式。",
      ],
    },
    example: {
      en: "Three wall-mounted 1.0–1.5 HP units booked for a routine service come to RM 120 each, RM 360 total, in one visit. The same three units a year later, with a coil that has gone grey and a musty smell, are a chemical wash at RM 160 each — RM 480 — because the service no longer reaches the problem.",
      ms: "Tiga unit dinding 1.0–1.5 HP untuk servis rutin berjumlah RM 120 setiap satu, RM 360 jumlah, dalam satu lawatan. Unit yang sama setahun kemudian, dengan gegelung kelabu dan bau hapak, memerlukan cuci kimia pada RM 160 setiap satu — RM 480 — kerana servis biasa tidak lagi mencapai punca.",
      zh: "三台壁挂 1.0–1.5 匹做常规保养，每台 RM 120，一次上门共 RM 360。一年后同样三台，盘管发灰并出现霉味，就需要化学清洗，每台 RM 160，共 RM 480 —— 因为常规保养已经处理不到问题根源。",
    },
    notes: {
      en: [
        "A routine service every 3–4 months in a humid Malaysian flat is cheaper over five years than one chemical wash after everything has seized.",
        "Multiple units at one address are priced per unit; there is no separate call-out charge on top.",
        "If the technician finds a fault during the service, the repair is quoted before any work starts.",
      ],
      ms: [
        "Servis rutin setiap 3–4 bulan di flat lembap Malaysia lebih murah dalam lima tahun daripada satu cuci kimia selepas semuanya tersekat.",
        "Berbilang unit di satu alamat dihargakan seunit; tiada caj panggilan berasingan di atasnya.",
        "Jika juruteknik menemui kerosakan semasa servis, pembaikan disebut sebelum apa-apa kerja bermula.",
      ],
      zh: [
        "在潮湿的马来西亚公寓，每 3–4 个月做一次常规保养，五年下来比等到全部卡死后做一次化学清洗更省。",
        "同一地址多台机器按台计价，不另加上门费。",
        "若技师在保养中发现故障，会先报价，再决定是否施工。",
      ],
    },
    faqs: {
      en: [
        { question: "What is the difference between a chemical wash and an overhaul?", answer: "A chemical wash cleans the coil and drain in place and restores airflow. An overhaul removes the indoor unit, cleans the coil front and back, and recharges refrigerant to weight where needed. The wash solves most smell and airflow complaints; the overhaul is for units that are heavily fouled or have been neglected for years." },
        { question: "Do you charge extra for a second unit?", answer: "No. Each unit is priced at the published per-unit rate and they are done on the same visit. Travelling to a second address is a separate booking." },
        { question: "How often should a unit be serviced?", answer: "Every three to four months for a home in the Klang Valley, and every two to three months for a shop or an office that runs all day. A yearly chemical wash keeps the coil clean between services." },
      ],
      ms: [
        { question: "Apakah perbezaan antara cuci kimia dan overhaul?", answer: "Cuci kimia membersihkan gegelung dan saliran di tempat serta memulihkan aliran udara. Overhaul menanggalkan unit dalaman, membersihkan gegelung depan dan belakang, serta mengisi semula refrigeran mengikut berat jika perlu. Cucian menyelesaikan kebanyakan aduan bau dan aliran; overhaul untuk unit sangat kotor atau diabaikan bertahun-tahun." },
        { question: "Adakah caj tambahan untuk unit kedua?", answer: "Tidak. Setiap unit dihargakan pada kadar seunit rasmi dan dilakukan dalam lawatan yang sama. Perjalanan ke alamat kedua ialah tempahan berasingan." },
        { question: "Berapa kerap unit perlu diservis?", answer: "Setiap tiga hingga empat bulan untuk rumah di Lembah Klang, dan setiap dua hingga tiga bulan untuk kedai atau pejabat yang beroperasi sepanjang hari. Cuci kimia tahunan memastikan gegelung bersih antara servis." },
      ],
      zh: [
        { question: "化学清洗与大修有什么区别？", answer: "化学清洗是在原位清洗盘管与排水，恢复风量。大修要拆下室内机、正反面清洗盘管，必要时按重量重新充注冷媒。多数异味与风量投诉可靠清洗解决；大修用于严重脏污或多年未保养的机器。" },
        { question: "第二台会加收费用吗？", answer: "不会。每台按公开单台价格计算，同一次上门完成。到另一个地址属于另一次预约。" },
        { question: "多久保养一次？", answer: "巴生谷住宅建议每三到四个月，全天运行的店铺或办公室每两到三个月。每年做一次化学清洗，可让盘管在两次保养之间保持干净。" },
      ],
    },
  },

  "aircon-repair-vs-replacement": {
    intro: {
      en: [
        "The question is never ‘is the repair cheaper than the new unit’ — it is ‘which costs less per year of cooling I actually get’. This calculator compares the repair spread over the years the unit is expected to last afterwards against a new unit's installed price spread over a planning horizon, minus the running-cost saving a more efficient machine brings.",
        "It also shows a five-year cash view, because that is the horizon most households actually plan on. If the two paths are within a few ringgit per year of each other, the tool says so rather than pretending the arithmetic has decided it — at that point noise, reliability and how long you plan to stay matter more than money.",
      ],
      ms: [
        "Soalannya bukan ‘adakah baiki lebih murah daripada unit baharu’ — tetapi ‘mana lebih murah bagi setiap tahun penyejukan yang benar-benar diperoleh’. Kalkulator ini membandingkan kos baiki yang diagihkan sepanjang tahun hayat baki berbanding harga unit baharu yang dipasang, diagihkan sepanjang tempoh perancangan, ditolak penjimatan kos operasi mesin lebih cekap.",
        "Ia juga menunjukkan pandangan tunai lima tahun, kerana itulah horizon yang biasanya dirancang isi rumah. Jika dua laluan hanya berbeza beberapa ringgit setahun, alat ini menyatakannya dan tidak berpura-pura aritmetik telah memutuskan — pada titik itu bunyi, kebolehpercayaan dan tempoh anda mahu kekal lebih penting daripada wang.",
      ],
      zh: [
        "问题从来不是「维修比新机便宜吗」，而是「每得到一年制冷，哪种更便宜」。这个计算器把维修费按修好后预计可用的年限摊分，再与新机安装价按规划年限摊分对比，并扣掉更高效机器带来的运行费用节省。",
        "它同时给出五年现金视角，因为多数家庭实际就是按五年规划。若两条路每年只差几块钱，工具会直说，而不是假装算术已经决定 —— 到那个程度，噪音、可靠性以及你打算住多久，比钱更重要。",
      ],
    },
    steps: {
      en: [
        "Enter the repair quote you were given, including parts.",
        "Enter the unit's age and how many more years you realistically expect if it is repaired.",
        "Enter the installed price of a new unit, and its likely running-cost saving.",
        "Compare the cost per year and the five-year cash view, then read the recommendation.",
      ],
      ms: [
        "Masukkan sebut harga baiki yang diberi, termasuk alat ganti.",
        "Masukkan usia unit dan berapa tahun lagi yang realistik dijangka jika dibaiki.",
        "Masukkan harga unit baharu yang dipasang, dan penjimatan kos operasi yang mungkin.",
        "Bandingkan kos setahun dan pandangan tunai lima tahun, kemudian baca cadangan.",
      ],
      zh: [
        "输入拿到的维修报价（含零件）。",
        "输入机龄，以及修好后现实上还能用几年。",
        "输入新机安装价，以及预计可省的运行费用。",
        "对比每年成本与五年现金视角，再读建议。",
      ],
    },
    method: {
      en: [
        "Repair cost per year is the quote divided by the remaining years you expect from the unit. Replacement cost per year is the installed price divided by an eight-year horizon, minus the annual running-cost saving the new unit delivers at the efficiency percentage you enter. The five-year view adds five years of running cost to each path — the old unit's actual cost against the new unit's reduced cost.",
        "The verdict is deliberately blunt: cheaper-per-year wins, and if the gap is under about eight percent the tool returns ‘too close to call’ instead of manufacturing a winner. Age matters too: for a unit already past the planning horizon, a repair verdict becomes ‘close’ rather than ‘repair’, because the next failure is likely to arrive before the money is recovered.",
      ],
      ms: [
        "Kos baiki setahun ialah sebut harga dibahagi tahun baki yang dijangka. Kos penggantian setahun ialah harga dipasang dibahagi horizon lapan tahun, ditolak penjimatan kos operasi tahunan pada peratus kecekapan yang anda masukkan. Pandangan lima tahun menambah lima tahun kos operasi pada setiap laluan — kos sebenar unit lama berbanding kos berkurang unit baharu.",
        "Keputusan sengaja terus terang: lebih murah setahun menang, dan jika jurang di bawah kira-kira lapan peratus alat ini memulangkan ‘terlalu hampir’ dan tidak mencipta pemenang. Usia juga penting: bagi unit yang sudah melepasi horizon perancangan, keputusan ‘baiki’ menjadi ‘hampir’ kerana kegagalan seterusnya mungkin tiba sebelum wang pulih.",
      ],
      zh: [
        "维修每年成本＝报价 ÷ 预计剩余年限。更换每年成本＝安装价 ÷ 八年规划期，再减去你填写的效率百分比所带来的年度运行节省。五年视角则给两条路各加五年运行费用 —— 旧机的实际费用对比新机降低后的费用。",
        "结论刻意直接：每年成本更低者胜；若差距小于约 8%，工具会给出「太接近」而不是硬造一个赢家。机龄也计入：对已超过规划期的机器，即便结论是「修」，也会降级为「接近」，因为下一次故障很可能在钱回本之前就到。",
      ],
    },
    example: {
      en: "A nine-year-old unit needs a RM 450 repair, expected to last two more years. A new unit installed is RM 1,600, saving about 30% of a RM 600 annual running cost. The repair is RM 225 per year; the replacement is RM 200 per year after the RM 180 saving — so replacement wins on money, and the five-year view confirms it.",
      ms: "Unit sembilan tahun memerlukan pembaikan RM 450, dijangka bertahan dua tahun lagi. Unit baharu dipasang RM 1,600, menjimatkan kira-kira 30% daripada kos operasi tahunan RM 600. Baiki ialah RM 225 setahun; penggantian RM 200 setahun selepas penjimatan RM 180 — jadi penggantian menang dari segi wang, dan pandangan lima tahun mengesahkannya.",
      zh: "一台九年机需要 RM 450 维修，预计还能用两年。新机安装 RM 1,600，可省下每年 RM 600 运行费的约 30%。维修每年 RM 225；更换在扣除 RM 180 节省后每年 RM 200 —— 所以按钱算更换更优，五年视角也印证这一点。",
    },
    notes: {
      en: [
        "A leaking indoor coil or a failing compressor on an old unit usually tips the decision to replacement even when the numbers are close.",
        "If you are moving within a year, repair is almost always the right call — the next owner inherits the new machine, not you.",
        "Ask for the diagnosis first. A fixed troubleshooting fee that identifies a blocked drain is cheaper than a repair quote built on a guess.",
      ],
      ms: [
        "Gegelung dalaman bocor atau pemampat gagal pada unit lama biasanya memiringkan keputusan kepada penggantian walaupun angka hampir sama.",
        "Jika anda berpindah dalam setahun, membaiki hampir selalu pilihan betul — pemilik seterusnya mewarisi mesin baharu, bukan anda.",
        "Minta diagnosis dahulu. Fi penyelesaian masalah yang tetap dan mengenal pasti saliran tersumbat lebih murah daripada sebut harga baiki berdasarkan tekaan.",
      ],
      zh: [
        "老旧机器的室内盘管泄漏或压缩机损坏，即便数字接近，通常也会把结论推向更换。",
        "若一年内要搬家，几乎总是修更划算 —— 新机留给下一位屋主，不是你。",
        "先做诊断。固定的故障排查费若能找出排水堵塞，比建立在猜测上的维修报价更便宜。",
      ],
    },
    faqs: {
      en: [
        { question: "At what age should an aircon be replaced rather than repaired?", answer: "There is no fixed age, but beyond about eight to ten years parts get harder to find, efficiency has dropped and the next fault tends to arrive sooner. Use the age field here rather than a rule of thumb — a well-maintained ten-year-old unit can still be worth repairing." },
        { question: "Does the calculator include the cost of gas?", answer: "Only if you put it in the repair quote. A repair that includes a recharge should carry the full figure; a top-up on a system with a leak is not a repair and should not be entered as one." },
        { question: "What if I do not know the running cost?", answer: "Leave it at zero and the tool compares capital cost only. That understates the case for replacement, because a new unit's lower consumption is the strongest financial argument in its favour — the electricity calculator will give you the figure in a minute." },
      ],
      ms: [
        { question: "Pada usia berapa aircond patut diganti dan bukan dibaiki?", answer: "Tiada usia tetap, tetapi melebihi kira-kira lapan hingga sepuluh tahun alat ganti makin sukar dicari, kecekapan menurun dan kerosakan seterusnya biasanya tiba lebih awal. Gunakan medan usia di sini dan bukan peraturan umum — unit sepuluh tahun yang diselenggara baik masih boleh berbaloi dibaiki." },
        { question: "Adakah kalkulator memasukkan kos gas?", answer: "Hanya jika anda memasukkannya dalam sebut harga baiki. Pembaikan yang termasuk isi semula perlu membawa angka penuh; tambah gas pada sistem yang bocor bukan pembaikan dan tidak sepatutnya dimasukkan sebagai satu." },
        { question: "Bagaimana jika saya tidak tahu kos operasi?", answer: "Biarkan sifar dan alat ini membandingkan kos modal sahaja. Itu mengurangkan hujah untuk penggantian, kerana penggunaan lebih rendah unit baharu ialah hujah kewangan terkuat — kalkulator elektrik akan memberi angka itu dalam satu minit." },
      ],
      zh: [
        { question: "空调到几年就该换而不是修？", answer: "没有固定年限，但超过约八到十年，零件更难找、效率下降、下一次故障也来得更早。请用这里的机龄字段而不是口诀 —— 保养良好的十年机仍可能值得修。" },
        { question: "计算器包含冷媒费用吗？", answer: "只有当你把它写进维修报价时才包含。含充注的维修应填全额；对泄漏系统单纯加冷媒不算维修，不该当成维修输入。" },
        { question: "不知道运行费用怎么办？", answer: "留 0，工具就只比较资本支出。这会低估更换的理由，因为新机更低的耗电是它最有力的财务论据 —— 电费计算器一分钟就能给你这个数字。" },
      ],
    },
  },

  "aircon-troubleshooting-assistant": {
    intro: {
      en: [
        "Most air-conditioner complaints fall into eight patterns: not cooling, leaking, not starting, unusual noise, bad smell, weak airflow, ice forming and a remote that has stopped working. This assistant asks two questions about the pattern you pick, then returns the likely causes, the checks that are safe to do without tools, and whether the right next step is to wait, to book a visit, or to stop using the unit immediately.",
        "It is written to keep you out of the machine. Nothing here asks you to open a panel, touch wiring, or handle refrigerant — those are the two things that turn a service call into an accident. Anything involving burning smells, sparks, repeated tripping or water near electrics is routed straight to ‘stop using it and call’.",
      ],
      ms: [
        "Kebanyakan aduan penghawa dingin tergolong dalam lapan pola: tidak sejuk, bocor, tidak hidup, bunyi luar biasa, bau tidak menyenangkan, aliran lemah, ais terbentuk dan remote tidak berfungsi. Pembantu ini menanyakan dua soalan tentang pola yang anda pilih, kemudian memulangkan punca berkemungkinan, semakan yang selamat dilakukan tanpa alat, dan sama ada langkah seterusnya ialah menunggu, menempah lawatan, atau berhenti menggunakan unit serta-merta.",
        "Ia ditulis untuk menjauhkan anda daripada mesin. Tiada apa di sini meminta anda membuka panel, menyentuh pendawaian atau mengendalikan refrigeran — dua perkara itu yang menukar panggilan servis menjadi kemalangan. Apa-apa yang melibatkan bau terbakar, percikan, trip berulang atau air berhampiran elektrik terus dihalakan kepada ‘hentikan penggunaan dan hubungi’.",
      ],
      zh: [
        "空调投诉大多落在八种模式：不冷、漏水、无法开机、异常噪音、异味、风量弱、结冰、遥控器失灵。助手会针对你选择的模式问两个问题，然后给出可能原因、无需工具即可安全自查的项目，以及下一步应当是观察、预约上门，还是立即停用。",
        "这份内容是为了让你远离机器内部。这里没有任何一步要求你打开面板、触碰线路或处理冷媒 —— 那两件事正是把一次维修电话变成事故的原因。凡是涉及烧焦味、火花、反复跳闸或水靠近电气部分，都会直接导向「立即停用并联系我们」。",
      ],
    },
    steps: {
      en: [
        "Pick the symptom that matches what you are seeing — one of eight.",
        "Answer the two follow-up questions. If you are unsure, choose ‘not sure’; the answer accounts for it.",
        "Read the likely causes and the safe checks, and do only the checks listed.",
        "If the result says book a visit, send the details on WhatsApp — the message includes your answers.",
      ],
      ms: [
        "Pilih simptom yang sepadan dengan apa yang anda lihat — satu daripada lapan.",
        "Jawab dua soalan susulan. Jika tidak pasti, pilih ‘tidak pasti’; jawapannya mengambil kira perkara itu.",
        "Baca punca berkemungkinan dan semakan selamat, dan lakukan hanya semakan yang disenaraikan.",
        "Jika keputusan menyatakan tempah lawatan, hantar butiran melalui WhatsApp — mesej itu mengandungi jawapan anda.",
      ],
      zh: [
        "选择与你所见相符的症状 —— 八种之一。",
        "回答两个追问。不确定就选「不确定」，结论会把这一点算进去。",
        "阅读可能原因与安全自查项目，只做列出的检查。",
        "若结论是预约上门，用 WhatsApp 把资料发来 —— 讯息里已包含你的回答。",
      ],
    },
    method: {
      en: [
        "Each symptom carries two questions, and each answer is mapped to the cause it points at and an urgency level. Zero means monitor it; one means book a visit before it gets worse; two means stop using the unit and switch it off at the breaker. The assistant shows the highest urgency among your answers, so one dangerous answer is enough — a burning smell does not become safe because the airflow is fine.",
        "The checks are limited to what a homeowner can do without tools: washing a filter, checking a remote, looking at an outdoor unit from a distance, finding a drain outlet. Anything that requires opening the unit is described as a technician's job, because refrigerant and mains wiring are not DIY territory in any country, and least of all in a Malaysian apartment where the outdoor unit may be three floors up.",
      ],
      ms: [
        "Setiap simptom membawa dua soalan, dan setiap jawapan dipetakan kepada punca yang ditunjuknya serta tahap urgensi. Sifar bermaksud pantau; satu bermaksud tempah lawatan sebelum lebih teruk; dua bermaksud hentikan penggunaan dan matikan pada pemutus litar. Pembantu menunjukkan urgensi tertinggi antara jawapan anda, jadi satu jawapan berbahaya sudah memadai — bau terbakar tidak menjadi selamat kerana aliran udara baik.",
        "Semakan terhad kepada apa yang boleh dilakukan pemilik rumah tanpa alat: mencuci penapis, memeriksa remote, melihat unit luaran dari jauh, mencari saliran keluar. Apa-apa yang memerlukan pembukaan unit diterangkan sebagai kerja juruteknik, kerana refrigeran dan pendawaian utama bukan wilayah DIY di mana-mana negara, lebih-lebih lagi di apartmen Malaysia yang unit luarannya mungkin tiga tingkat di atas.",
      ],
      zh: [
        "每个症状配两个问题，每个答案都对应它指向的原因与紧急等级。0 表示观察；1 表示在恶化前预约上门；2 表示停止使用并在电箱断电。助手取你所选答案中最高的紧急度，所以一个危险答案就够了 —— 烧焦味不会因为风量正常就变得安全。",
        "自查范围限于屋主无需工具可做的：洗滤网、检查遥控器、隔远观察室外机、找到排水口。任何需要拆机的工作都标注为技师作业，因为冷媒与市电线路在任何国家都不是 DIY 范畴，在室外机可能位于三层楼外的马来西亚公寓更是如此。",
      ],
    },
    example: {
      en: "A bedroom unit is not cooling, airflow is weak and the outdoor unit is silent. The assistant returns a restricted-airflow cause from the first answer and an outdoor-unit start fault from the second, urgency one, and asks you to wash the filter and check the remote mode before booking. If the filter was clean last week and the outdoor fan still does not turn, the booking is the next step.",
      ms: "Unit bilik tidur tidak sejuk, aliran lemah dan unit luaran senyap. Pembantu memulangkan punca aliran terhad daripada jawapan pertama dan kerosakan permulaan unit luaran daripada jawapan kedua, urgensi satu, serta meminta anda mencuci penapis dan memeriksa mod remote sebelum menempah. Jika penapis dicuci minggu lepas dan kipas luaran masih tidak berpusing, tempahan ialah langkah seterusnya.",
      zh: "卧室空调不冷、风量弱、室外机静止。助手从第一个答案得出风量受阻，从第二个答案得出室外机启动故障，紧急度为 1，并建议先洗滤网、检查遥控模式再预约。若滤网上周才洗过、室外风扇仍不转，下一步就是预约上门。",
    },
    notes: {
      en: [
        "Do not keep resetting a breaker that trips. A breaker doing its job is information, not an inconvenience.",
        "Never add refrigerant yourself, and never let anyone add gas without first finding the leak.",
        "If the unit smells of burning or you see sparks, switch off at the breaker and call — that is an electrical fault, not an air-conditioning one.",
      ],
      ms: [
        "Jangan terus menetapkan semula pemutus litar yang trip. Pemutus yang berfungsi memberi maklumat, bukan gangguan.",
        "Jangan tambah refrigeran sendiri, dan jangan biarkan sesiapa menambah gas tanpa mencari kebocoran dahulu.",
        "Jika unit berbau terbakar atau anda melihat percikan, matikan pada pemutus litar dan hubungi — itu kerosakan elektrik, bukan aircond.",
      ],
      zh: [
        "不要一再复位跳闸的断路器。断路器动作是在提供信息，不是找麻烦。",
        "不要自行添加冷媒，也不要让任何人未查漏就直接加气。",
        "若闻到烧焦味或看到火花，请在电箱断电并联系我们 —— 那是电气故障，不是空调故障。",
      ],
    },
    faqs: {
      en: [
        { question: "Can this tell me exactly what is wrong?", answer: "No, and nothing honest can without pressure gauges, a clamp meter and a look at the coil. It narrows the pattern, tells you what is safe to check, and tells you when to stop. The technician's diagnosis happens on site." },
        { question: "Is it safe to keep using a unit that is icing up?", answer: "No. Ice means the coil is below freezing, which usually points to low refrigerant or restricted airflow. Running it in that state can damage the compressor, which is the most expensive part to replace. Switch it off and let it thaw fully." },
        { question: "When should I stop using the unit straight away?", answer: "Burning smells, sparks, smoke, a breaker that trips repeatedly, water leaking onto electrics, or a chemical smell that could be refrigerant. For any of those: switch off at the breaker, ventilate the room, and call before using the unit again." },
      ],
      ms: [
        { question: "Bolehkah ini memberitahu apa sebenarnya masalahnya?", answer: "Tidak, dan tiada apa yang jujur boleh tanpa tolok tekanan, meter pengapit dan pemeriksaan gegelung. Ia menyempitkan pola, memberitahu apa yang selamat diperiksa, dan bila perlu berhenti. Diagnosis juruteknik berlaku di tapak." },
        { question: "Adakah selamat terus menggunakan unit yang membeku?", answer: "Tidak. Ais bermaksud gegelung di bawah takat beku, biasanya menunjuk kepada refrigeran rendah atau aliran terhad. Beroperasi dalam keadaan itu boleh merosakkan pemampat, bahagian paling mahal untuk diganti. Matikan dan biarkan ia mencair sepenuhnya." },
        { question: "Bila saya perlu berhenti menggunakan unit serta-merta?", answer: "Bau terbakar, percikan, asap, pemutus litar yang trip berulang, air bocor ke bahagian elektrik, atau bau kimia yang mungkin refrigeran. Untuk semua itu: matikan pemutus litar, buka pengudaraan bilik, dan hubungi sebelum menggunakan semula." },
      ],
      zh: [
        { question: "它能准确告诉我哪里坏了吗？", answer: "不能，任何诚实的工具在缺少压力表、钳形电流表和查看盘管之前都做不到。它的作用是缩小范围、告诉你哪些可以安全自查、以及什么时候该停手。技师的诊断在现场进行。" },
        { question: "结冰的机器继续用安全吗？", answer: "不安全。结冰说明盘管低于冰点，通常指向冷媒不足或气流受阻。在这种状态下继续运行可能损坏压缩机 —— 最贵的部件。请关机并让它完全融化。" },
        { question: "什么情况下应该立刻停用？", answer: "烧焦味、火花、冒烟、断路器反复跳闸、水漏到电气部分，或可能是冷媒的化学味。遇到任何一种：在电箱断电、开窗通风，并在再次使用前联系我们。" },
      ],
    },
  },
};
