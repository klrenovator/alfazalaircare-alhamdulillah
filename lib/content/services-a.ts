import type { ServiceContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Installation · Servicing · Chemical wash
   ──────────────────────────────────────────────────────────────────────────── */

export const installation: ServiceContent = {
  route: "installation",
  slug: "installation",
  name: { en: "Air-cond Installation", ms: "Pemasangan Aircond", zh: "空调安装" },
  shortName: { en: "Installation", ms: "Pemasangan", zh: "安装" },
  headline: {
    en: "New air-cond installation, done properly the first time",
    ms: "Pemasangan aircond baharu, dibuat betul kali pertama",
    zh: "全新空调安装，一次到位",
  },
  summary: {
    en: "Supply-free installation by experienced technicians — correct sizing, proper vacuum, neat piping and a full commissioning test before we leave.",
    ms: "Pemasangan tanpa bekalan unit oleh juruteknik berpengalaman — saiz betul, vakum sempurna, paip kemas dan ujian pentauliahan penuh sebelum kami beredar.",
    zh: "由经验丰富的技师安装 —— 尺寸准确、抽真空到位、管线整齐，离开前完成全面调试。",
  },
  description: {
    en: [
      "A split-unit installation is only as good as its worst joint. We start with a site survey to confirm the indoor position, the outdoor clearance, the pipe route and whether your existing power point is adequate for the unit you have chosen.",
      "On installation day we mount the bracket level, drill with a dust catch, flare and torque every connection, pressure-test the line set, then vacuum the system down before releasing the refrigerant. Skipping the vacuum is the single most common cause of premature compressor failure in Malaysian installations — we do not skip it.",
      "We finish with a commissioning run: supply and return air temperatures, drain flow, remote and mode checks, and a short walkthrough so you know how to run and clean the unit.",
      "Sizing comes before shopping. For an ordinary Malaysian bedroom the working rule is about 60 BTU per square foot at normal ceiling height, with 10 per cent added for a west-facing wall, 10–20 per cent for a top-floor unit under a hot roof, and more where a room is open to a corridor. Putting a 1.5 HP unit into a 100 sq ft bedroom does not make it cooler — it makes it switch on and off every few minutes, which is louder, less comfortable and harder on the compressor.",
      "Where the indoor unit hangs decides how the room feels. Blowing directly onto a bed or a sofa creates a draught you will end up blocking with cardboard; sitting high on the wall opposite the window is usually right. Leave 15 cm above the casing and 12 cm at each side so the unit can draw air, and make sure the drain outlet sits lower than the body or the pan will not empty.",
      "The pipe route is the part you live with for the next ten years. We plan the shortest sensible run, keep bends gentle, lag the whole line set, and support it every metre so it cannot rub against a wall or a beam — rubbing pipe is where slow leaks start. The condensate drain needs a continuous fall, inside and outside, and where a gravity fall is impossible we will say so before we start rather than after.",
      "Electrical work is quoted separately because it is a different trade, but it is not optional. A split unit wants its own circuit and a breaker matched to the unit, with an isolator within reach. In older terrace houses and shoplots we regularly find an air-cond point tapped off a shared circuit; that is fine until a water heater runs at the same time, and then it trips.",
      "Cheap installation packages save money in places you cannot see: thinner copper, a shorter pipe run than the room needs, no nitrogen test, and thirty seconds of purging instead of a proper vacuum. The vacuum is the one that matters most — moisture left in a sealed system turns refrigerant into acid and eats the compressor from the inside, usually in year three or four, long after the installer has gone.",
      "In condos and shoplots, plan approvals early. The JMB or management office controls where the outdoor unit can sit, how it is bracketed, and often the hours work may happen. The condenser must be able to draw air in at the back and push it out at the front, and it must be reachable for servicing — an outdoor unit wedged somewhere nobody can get a gauge onto is a future bill, not a saving.",
      "We finish every job with a commissioning run rather than a goodbye. Supply and return temperatures are measured at the indoor grille, the drain is tested with water, every remote function is cycled, and the outdoor unit is listened to at full load. You get the warranty card, the invoice and photographs of the pipe route, which is the single most useful thing to have when someone drills into a wall two years later.",

    ],
    ms: [
      "Pemasangan unit split hanya sebaik sambungan yang paling lemah. Kami mulakan dengan tinjauan tapak untuk mengesahkan kedudukan unit dalaman, ruang unit luaran, laluan paip dan sama ada punca kuasa sedia ada mencukupi untuk unit yang anda pilih.",
      "Pada hari pemasangan, kami pasang braket dengan aras, gerudi dengan penangkap habuk, flare dan ketatkan setiap sambungan mengikut tork, uji tekanan paip, kemudian vakum sistem sebelum melepaskan refrigeran. Melangkau proses vakum ialah punca paling biasa kegagalan kompressor awal di Malaysia — kami tidak melangkaunya.",
      "Kami akhiri dengan ujian pentauliahan: suhu udara masuk dan keluar, aliran saliran, semakan alat kawalan dan mod, serta penerangan ringkas supaya anda tahu cara menggunakan dan membersihkan unit.",
      "Menentukan saiz datang sebelum membeli. Untuk bilik tidur biasa di Malaysia, petua kerjanya sekitar 60 BTU sekaki persegi pada ketinggian siling normal, ditambah 10 peratus untuk dinding menghadap barat, 10–20 peratus untuk unit di tingkat atas bawah bumbung panas, dan lebih jika bilik terbuka ke koridor. Meletakkan unit 1.5 HP dalam bilik 100 kaki persegi tidak menjadikannya lebih sejuk — ia menjadikannya hidup-mati setiap beberapa minit, lebih bising, kurang selesa dan lebih membebankan pemampat.",
      "Kedudukan unit dalaman menentukan rasa bilik. Meniup terus ke katil atau sofa menghasilkan draf yang akhirnya anda tutup dengan kadbod; kedudukan tinggi di dinding bertentangan tingkap biasanya betul. Tinggalkan 15 cm di atas selongsong dan 12 cm di setiap sisi supaya unit boleh menyedut udara, dan pastikan alur keluar saliran lebih rendah daripada badan unit atau dulang tidak akan kosong.",
      "Laluan paip ialah bahagian yang anda duduki sepuluh tahun akan datang. Kami merancang larian munasabah terpendek, mengekalkan selekoh lembut, menebat seluruh set talian, dan menyokongnya setiap meter supaya ia tidak bergesel pada dinding atau rasuk — paip bergesel ialah tempat kebocoran perlahan bermula. Saliran kondensat memerlukan kecerunan berterusan, di dalam dan di luar, dan jika graviti tidak mungkin, kami akan beritahu sebelum bermula, bukan selepas.",
      "Kerja elektrik disebut harga berasingan kerana ia bidang lain, tetapi ia bukan pilihan. Unit split memerlukan litar sendiri dan pemutus yang sepadan, dengan pengasing dalam jangkauan. Di rumah teres lama dan kedai, kami kerap menemui titik aircond dicabang dari litar dikongsi; itu baik sehingga pemanas air berjalan pada masa sama, dan kemudian ia trip.",
      "Pakej pemasangan murah menjimatkan wang di tempat yang tidak anda lihat: tembaga lebih nipis, larian paip lebih pendek daripada keperluan bilik, tiada ujian nitrogen, dan tiga puluh detik bilasan dan bukan vakum betul. Vakum yang paling penting — kelembapan yang tertinggal dalam sistem tertutup menukar refrigeran menjadi asid dan memakan pemampat dari dalam, biasanya pada tahun ketiga atau keempat, lama selepas pemasang beredar.",
      "Di kondo dan kedai, rancang kelulusan lebih awal. JMB atau pejabat pengurusan mengawal kedudukan unit luaran, cara ia didakap, dan sering waktu kerja dibenarkan. Kondensor mesti boleh menyedut udara di belakang dan menolaknya keluar di hadapan, dan ia mesti boleh dicapai untuk servis — unit luaran yang tersepit di tempat tiada siapa boleh sampai ke tolok ialah bil masa depan, bukan penjimatan.",
      "Kami menamatkan setiap kerja dengan ujian pentauliahan, bukan sekadar ucapan selamat tinggal. Suhu bekalan dan pulangan diukur di gril dalaman, saliran diuji dengan air, setiap fungsi alat kawalan dikitar, dan unit luaran didengar pada beban penuh. Anda menerima kad waranti, invois dan gambar laluan paip — perkara paling berguna apabila seseorang menggerudi dinding dua tahun kemudian.",

    ],
    zh: [
      "分体式空调的安装质量取决于最弱的一个接口。我们先做现场勘察，确认室内机位置、室外机间距、管线路由，以及现有电源是否足以支撑您选择的机型。",
      "安装当天，我们水平固定挂板、带集尘罩钻孔、按扭矩扩口并锁紧每个接口、对管路做压力测试，然后在释放冷媒前对系统抽真空。未抽真空是马来西亚空调压缩机提早故障最常见的原因 —— 我们绝不省略这一步。",
      "最后进行调试：测量送风与回风温度、检查排水流量、遥控器与运行模式，并做简短讲解，让您懂得如何操作与清洁空调。",
      "先定匹数，再谈买什么。马来西亚普通卧室的经验值是每平方英尺约 60 BTU（正常层高），西晒墙加 10%，顶楼热屋顶加 10–20%，房间连着走廊还要再加。把 1.5 匹装进 100 平方英尺的卧室，不会更凉 —— 只会每隔几分钟开关一次，更吵、更不舒服，也更伤压缩机。",
      "室内机挂在哪里，决定这个房间坐起来什么感觉。正对着床或沙发吹，最后你一定会拿纸板去挡；挂在窗对面较高的位置通常是对的。机身上方留 15 公分、两侧各 12 公分，让它吸得进气；排水出口必须低于机身，否则接水盘排不空。",
      "管路是接下来十年你要一起过的那部分。我们走最短的合理路线、转角放缓、整条管包保温、每一米左右加管码，别让它蹭到墙或梁 —— 磨穿的管子就是慢漏的起点。冷凝水排水要有连续坡度，室内外都一样；做不到重力排水，我们会在开工前说，而不是收工后说。",
      "电气是另一个工种，所以另计，但不是可有可无。挂机要有自己的回路、匹配的断路器，隔离开关要够得着。在老排屋和店屋里，我们经常看到冷气插座是从共用回路分出来的 —— 平时没事，直到热水器同时开着，然后跳闸。",
      "便宜的安装套餐，省的都是你看不见的地方：铜管更薄、管路比房间需要的更短、不做氮气保压、用三十秒吹一吹代替抽真空。其中最关键的是抽真空 —— 密闭系统里留下的水气会把冷媒变成酸，从里面吃掉压缩机，通常发生在第三、第四年，那时候装机的人早就不在了。",
      "公寓和店屋，批准要早办。JMB 或管理处管室外机的位置、支架怎么打，往往还管可以施工的时段。冷凝器要背后进得了风、前面出得了风，而且技师要够得着做保养 —— 塞在没人能接上压力表的地方，不是省钱，是未来的账单。",
      "每一单我们收工前都做调试，而不是说声再见就走。在室内机风口量送风和回风温度，倒水测排水，把遥控器每个功能过一遍，满负荷听室外机。保用卡、发票和管路照片都交给你 —— 两年后有人往墙上钻孔时，那几张照片最有用。",

    ],
  },
  includes: {
    en: [
      "Site survey and unit sizing check before the day",
      "Wall bracket, 7 ft copper pipe, drain pipe and interconnection wiring",
      "Flaring, torque tightening and nitrogen pressure test",
      "Vacuum to below 500 microns before releasing refrigerant",
      "Commissioning test with temperature readings",
      "Clean-up and a short handover walkthrough",
    ],
    ms: [
      "Tinjauan tapak dan semakan saiz unit sebelum hari pemasangan",
      "Braket dinding, paip tembaga 7 kaki, paip saliran dan pendawaian antara unit",
      "Flaring, pengetatan tork dan ujian tekanan nitrogen",
      "Vakum sehingga bawah 500 mikron sebelum melepaskan refrigeran",
      "Ujian pentauliahan dengan bacaan suhu",
      "Pembersihan dan penerangan ringkas semasa serah tugas",
    ],
    zh: [
      "安装前现场勘察与机型尺寸核对",
      "壁挂架、7英尺铜管、排水管与内外机连接线",
      "扩口、扭矩锁紧与氮气保压测试",
      "释放冷媒前抽真空至 500 微米以下",
      "含温度读数的调试测试",
      "清理现场并做简短交付讲解",
    ],
  },
  excludes: {
    en: [
      "The air-cond unit itself — we install units you have bought, or can advise on sizing before you buy",
      "Copper pipe beyond the first 7 ft, wall hacking, cable tray and any extra brackets",
      "New electrical plug points or DB work — quoted separately if required",
    ],
    ms: [
      "Unit aircond itu sendiri — kami memasang unit yang anda beli, atau boleh menasihati saiz sebelum anda membeli",
      "Paip tembaga melebihi 7 kaki pertama, pemecahan dinding, dulang kabel dan braket tambahan",
      "Titik plug elektrik baharu atau kerja papan agihan — disebut harga berasingan jika perlu",
    ],
    zh: [
      "空调机身 —— 我们安装您已购买的机型，也可在购买前提供尺寸建议",
      "超出首 7 英尺的铜管、打墙、线槽及额外挂架",
      "新增电源插座或配电箱工程 —— 如需另计",
    ],
  },
  bestFor: {
    en: "New units, replacements, additional units for a renovated room, and relocations.",
    ms: "Unit baharu, penggantian, unit tambahan untuk bilik yang diubah suai, dan pemindahan.",
    zh: "新机、替换旧机、装修后加装机，以及移机。",
  },
  recommendedInterval: {
    en: "One-off, then servicing every 3–4 months.",
    ms: "Sekali sahaja, kemudian servis setiap 3–4 bulan.",
    zh: "一次性，之后每 3–4 个月保养一次。",
  },
  popular: true,
  faqs: {
    en: [
      {
        question: "Do you supply the air-cond unit as well?",
        answer:
          "Our installation service is labour and materials only. You buy the unit (or we can advise on the right capacity and brand for your room), and we handle the installation to manufacturer specification. This keeps the unit warranty in your name.",
      },
      {
        question: "How long does an installation take?",
        answer:
          "A straightforward wall-mounted replacement in a condo typically takes 2–3 hours. A new unit with a long pipe run, wall hacking or a cassette can take most of a day. We confirm the expected duration when we quote.",
      },
      {
        question: "Can you install into an existing pipe run?",
        answer:
          "Yes, if the existing pipe is the correct size and passes a pressure test. If it has been used with a different refrigerant or shows corrosion, we will recommend replacing the line set — reusing a failing pipe is how leaks start.",
      },
      {
        question: "Is the installation warranty covered?",
        answer:
          "Our workmanship is covered by a written warranty, confirmed on your quotation. Manufacturer warranty on the unit itself stays with you as the buyer.",
      },
      {
        question: "What if the wall is brick or the unit has to go on a partition?",
        answer:
          "Both are normal, and both change the bracket and the fixings. Solid brick takes expansion bolts; a plasterboard or lightweight partition needs a spreader plate or a floor stand so the weight is not carried by the board alone. We look at the wall before quoting, because fitting a bracket to the wrong substrate is how units end up sagging.",
      },
    ],
    ms: [
      {
        question: "Adakah anda membekalkan unit aircond juga?",
        answer:
          "Perkhidmatan pemasangan kami merangkumi tenaga kerja dan bahan sahaja. Anda membeli unit (atau kami boleh menasihati kapasiti dan jenama yang sesuai untuk bilik anda), dan kami memasang mengikut spesifikasi pengeluar. Ini memastikan waranti unit kekal atas nama anda.",
      },
      {
        question: "Berapa lama sesuatu pemasangan mengambil masa?",
        answer:
          "Penggantian unit dinding di kondominium biasanya 2–3 jam. Unit baharu dengan laluan paip panjang, pemecahan dinding atau unit cassette boleh mengambil masa hampir sehari. Kami mengesahkan tempoh di dalam sebut harga.",
      },
      {
        question: "Bolehkah anda memasang pada laluan paip sedia ada?",
        answer:
          "Boleh, jika paip sedia ada bersaiz betul dan lulus ujian tekanan. Jika paip pernah digunakan dengan refrigeran berbeza atau menunjukkan kakisan, kami akan mencadangkan penggantian — menggunakan paip yang rosak adalah punca kebocoran.",
      },
      {
        question: "Adakah waranti pemasangan disediakan?",
        answer:
          "Kerja kami dilindungi waranti bertulis yang disahkan dalam sebut harga anda. Waranti pengeluar bagi unit itu sendiri kekal dengan anda sebagai pembeli.",
      },
      {
        question: "Bagaimana jika dindingnya bata atau unit perlu dipasang pada sekatan?",
        answer:
          "Kedua-duanya biasa, dan kedua-duanya mengubah pendakap serta pengikat. Bata padu menggunakan bolt pengembangan; sekatan papan plaster atau ringan memerlukan plat penyebar atau pendirian lantai supaya berat tidak ditanggung papan itu sahaja. Kami periksa dinding sebelum sebut harga, kerana memasang pendakap pada permukaan yang salah ialah cara unit menjadi senget.",
      },
    ],
    zh: [
      {
        question: "你们也提供空调机身吗？",
        answer:
          "我们的安装服务只包含人工与材料。机身由您购买（我们也可为您建议合适的匹数与品牌），我们按厂商规格安装。这样机身保修仍归您所有。",
      },
      {
        question: "安装需要多久？",
        answer:
          "公寓内一般壁挂机替换约需 2–3 小时。若是新机、管线较长、需要打墙或安装天花机，可能需要大半天。我们会在报价时确认所需时间。",
      },
      {
        question: "可以沿用现有的管线吗？",
        answer:
          "可以，前提是现有管径正确并通过压力测试。若管线曾搭配不同冷媒使用或出现锈蚀，我们会建议更换整套管线 —— 沿用老化管线正是漏气的起点。",
      },
      {
        question: "安装有保修吗？",
        answer:
          "我们的施工由书面保修覆盖，细节会列在报价单上。机身本身的厂商保修仍归您所有。",
      },
      {
        question: "墙是砖墙、或者只能装在隔墙上，怎么办？",
        answer:
          "两种都常见，但支架和固定件不一样。实心砖用膨胀螺栓；石膏板或轻质隔墙要加承重垫板或落地架，不能让板子单独吃重量。报价前我们会看墙，因为把支架装在错的基材上，机器迟早会往下垂。",
      },
    ],
  },
};

export const servicing: ServiceContent = {
  route: "servicing",
  slug: "servicing",
  name: { en: "Routine Air-cond Servicing", ms: "Servis Aircond Berkala", zh: "定期空调保养" },
  shortName: { en: "Servicing", ms: "Servis biasa", zh: "常规保养" },
  headline: {
    en: "Routine servicing that keeps cooling strong and bills low",
    ms: "Servis berkala yang mengekalkan kesejukan dan menjimatkan bil",
    zh: "定期保养，让冷气够冷、电费更低",
  },
  summary: {
    en: "A thorough general service — filters, blower, coil face, drain and gas check — the maintenance that prevents most breakdowns.",
    ms: "Servis am yang menyeluruh — penapis, blower, permukaan gegelung, saliran dan semakan gas — penyelenggaraan yang mencegah kebanyakan kerosakan.",
    zh: "全面常规保养 —— 滤网、风轮、盘管表面、排水与冷媒检查，是预防大多数故障的关键。",
  },
  description: {
    en: [
      "General servicing is the routine maintenance that keeps a healthy unit healthy. We remove and wash the filters, clean the blower wheel and coil face, clear the condensate tray and drain, and check gas pressures and temperature differential.",
      "Done every 3–4 months in the Klang Valley's humidity, servicing keeps airflow high, stops mould from taking hold in the drain pan, and catches small issues — a slow drain, a slightly low charge, a worn capacitor — before they become a repair bill.",
      "It is not the same as a chemical wash. If your unit has never been deep-cleaned, or smells musty, servicing alone will not fix it — we will tell you honestly which one you need.",
      "A basic service is a maintenance visit, not a repair. It covers the filter, a rinse of the accessible coil face, the drain pan and drain line, the casing, and a gas pressure check at the service valves. On a healthy unit it takes 30 to 45 minutes and it is what keeps a machine out of the repair category.",
      "In Malaysia the realistic interval is every three to four months, not once a year. Humidity runs high all year, the unit runs eight to twelve hours a day in most homes, and biofilm builds in the drain faster than most people expect. Rentals, homes with pets, units near a kitchen, and anything in a dusty or haze-affected area should be on the shorter end of that.",
      "The signs that you waited too long are consistent: airflow that feels weaker than it used to, a musty smell in the first minute of running, water that drips rather than drains, ice on the indoor coil, or a bill that has crept up with no change in how you use the unit. None of these are emergencies, but each one gets more expensive the longer it is left.",
      "A service is also the only time anyone looks at the parts you cannot see. We check running current, refrigerant pressures against ambient temperature, the temperature difference across the indoor coil, drain flow, capacitor condition and the outdoor fan. That is how a RM 180 capacitor gets replaced before it becomes a compressor repair bill.",
      "One thing a service is not: a gas top-up. A sealed system does not consume refrigerant. If the pressure is low, gas has escaped and the honest next step is a leak search. Anyone who adds gas at every visit without finding the leak is selling you the same kilogram twice a year.",
      "Ask for the invoice and the readings. A written record of pressures, current and temperatures is what makes the next visit cheaper, because the technician can compare rather than guess. It is also the document that supports a warranty claim if the compressor ever fails.",

      "Preparation is simple: clear a metre in front of the unit, move anything fragile from the wall below it, and tell us about pets, a locked gate or a lift booking. We bring our own water container and cloths; you do not need to supply anything. If the unit is above a bed or a wardrobe, say so when booking — it changes what the technician brings.",
      "What a service will not do is fix a fault. If the unit is not cold, tripping, leaking or noisy, the visit needs to start with a diagnosis, which is a different job at a different price. Booking a service and hoping it cures a fault is how people end up paying twice in one week.",

    ],
    ms: [
      "Servis am ialah penyelenggaraan rutin yang mengekalkan unit yang sihat. Kami tanggalkan dan basuh penapis, bersihkan roda blower dan permukaan gegelung, lancarkan dulang kondensat dan saliran, serta semak tekanan gas dan perbezaan suhu.",
      "Dilakukan setiap 3–4 bulan dalam kelembapan Lembah Klang, servis mengekalkan aliran udara, menghalang kulat daripada bertapak di dulang saliran, dan mengesan masalah kecil — saliran perlahan, cas gas rendah sedikit, kapasitor haus — sebelum ia menjadi bil pembaikan.",
      "Ia berbeza daripada cuci kimia. Jika unit anda belum pernah dicuci mendalam atau berbau hapak, servis biasa sahaja tidak akan menyelesaikannya — kami akan beritahu dengan jujur mana yang anda perlukan.",
      "Servis asas ialah lawatan penyelenggaraan, bukan pembaikan. Ia merangkumi penapis, bilasan muka gegelung yang boleh dicapai, dulang dan talian saliran, selongsong, dan pemeriksaan tekanan gas pada injap servis. Pada unit yang sihat ia mengambil 30 hingga 45 minit, dan itulah yang menjauhkan mesin daripada kategori pembaikan.",
      "Di Malaysia selang realistik ialah setiap tiga hingga empat bulan, bukan sekali setahun. Kelembapan tinggi sepanjang tahun, unit berjalan lapan hingga dua belas jam sehari di kebanyakan rumah, dan biofilm terbentuk dalam saliran lebih cepat daripada sangkaan orang. Rumah sewa, rumah berhaiwan, unit berhampiran dapur, dan apa-apa di kawasan berdebu atau terjejas jerebu patut berada di hujung selang yang lebih pendek.",
      "Tanda anda menunggu terlalu lama selalunya sama: aliran udara terasa lebih lemah, bau hapak pada minit pertama, air menitis dan bukan mengalir, ais pada gegelung dalaman, atau bil naik tanpa perubahan cara penggunaan. Semuanya bukan kecemasan, tetapi setiap satu menjadi lebih mahal semakin lama dibiarkan.",
      "Servis juga satu-satunya masa seseorang melihat bahagian yang tidak anda nampak. Kami memeriksa arus berjalan, tekanan refrigeran berbanding suhu persekitaran, perbezaan suhu merentasi gegelung dalaman, aliran saliran, keadaan kapasitor dan kipas luaran. Begitulah kapasitor RM 180 diganti sebelum menjadi bil pembaikan pemampat.",
      "Satu perkara yang servis bukan: tambah gas. Sistem tertutup tidak menggunakan refrigeran. Jika tekanan rendah, gas telah terlepas dan langkah jujur seterusnya ialah mencari kebocoran. Sesiapa yang menambah gas pada setiap lawatan tanpa mencari kebocoran sedang menjual kilogram yang sama dua kali setahun.",
      "Minta invois dan bacaan. Rekod bertulis tekanan, arus dan suhu menjadikan lawatan seterusnya lebih murah, kerana juruteknik boleh membandingkan dan bukan meneka. Ia juga dokumen yang menyokong tuntutan waranti jika pemampat gagal.",

      "Persediaan mudah sahaja: kosongkan satu meter di hadapan unit, alihkan barang rapuh dari dinding di bawahnya, dan beritahu kami tentang haiwan peliharaan, pagar berkunci atau tempahan lif. Kami membawa bekas air dan kain sendiri; anda tidak perlu menyediakan apa-apa. Jika unit berada di atas katil atau almari, nyatakan semasa menempah — ia mengubah apa yang juruteknik bawa.",
      "Apa yang servis tidak lakukan ialah membaiki kerosakan. Jika unit tidak sejuk, trip, bocor atau bising, lawatan perlu bermula dengan diagnosis, iaitu kerja berbeza pada harga berbeza. Menempah servis dan berharap ia menyembuhkan kerosakan ialah cara orang membayar dua kali dalam satu minggu.",

    ],
    zh: [
      "常规保养是维持空调健康的日常维护。我们会拆洗滤网、清洁风轮与盘管表面、疏通冷凝水盘与排水管，并检查冷媒压力与进出风温差。",
      "在巴生谷的湿度下每 3–4 个月做一次，可保持风量、避免霉菌在接水盘滋生，并在问题变大之前发现小毛病 —— 排水变慢、冷媒略低、电容老化。",
      "它与化学清洗不同。如果您的空调从未深度清洗，或已有霉味，单靠常规保养无法解决 —— 我们会诚实告诉您该选哪一项。",
      "基本保养是一次维护，不是维修。它包含滤网、可触及的盘管正面冲洗、接水盘与排水管、外壳，以及检修阀上的气压检查。机器健康的话，30 到 45 分钟就够 —— 这也是让它不进「维修」那一栏的关键。",
      "在马来西亚，合理周期是三到四个月一次，不是一年一次。全年湿度高，多数家庭一天开八到十二小时，接水盘里的生物膜长得比大家想的快。出租房、养宠物的家、靠厨房的机器、灰尘大或受烟霾影响的地区，都应该取更短的那一头。",
      "「等太久」的信号很固定：风比以前弱、刚开机第一分钟有霉味、水是滴出来不是流走、室内盘管结冰，或者用法没变但电费慢慢上去了。这些都不算紧急，但每一样都越拖越贵。",
      "保养也是唯一有人去看那些你看不见的零件的时候。我们量运行电流、对照环境温度看冷媒压力、量室内盘管前后的温差、看排水流量、电容状况和室外风扇。一个 RM 180 的电容，就是这样在变成压缩机维修账单之前被换掉的。",
      "有件事保养不是：加气。密闭系统不用冷媒。压力低就是漏了，老实下一步是查漏。每次上门都加一点、从不找漏的人，是在一年卖你两次同一公斤冷媒。",
      "把发票和读数要过来。压力、电流、温度的书面记录，会让下一次上门更便宜 —— 技师能对比，而不是靠猜。压缩机万一坏了，这份记录也是保用索赔的依据。",

      "准备很简单：机器前面清出一米空间、把下方墙边的易碎东西挪开、告诉我们有没有宠物、门有没有锁、需不需要订电梯。水桶和布我们自己带，你不用准备任何东西。机器在床或衣柜上方的话，预约时说一声 —— 技师带的东西会不一样。",
      "保养不会做的事，是修故障。机器不冷、跳闸、漏水、吵 —— 这种上门要先诊断，那是另一件事、另一个价。约个保养、指望它把故障治好，就是一个星期付两次钱的标准流程。",

    ],
  },
  includes: {
    en: [
      "Filter removal, wash and refit",
      "Blower wheel and coil face cleaning",
      "Condensate tray and drain flush",
      "Gas pressure and temperature-differential check",
      "Outdoor unit coil rinse where safely accessible",
      "Written note of anything that needs attention",
    ],
    ms: [
      "Tanggal, basuh dan pasang semula penapis",
      "Pembersihan roda blower dan permukaan gegelung",
      "Pelupusan dan pembilasan dulang kondensat serta saliran",
      "Semakan tekanan gas dan perbezaan suhu",
      "Bilas gegelung unit luaran jika boleh diakses dengan selamat",
      "Nota bertulis mengenai apa-apa yang perlu diberi perhatian",
    ],
    zh: [
      "拆洗并装回滤网",
      "清洁风轮与盘管表面",
      "冲洗冷凝水盘与排水管",
      "检查冷媒压力与进出风温差",
      "在安全可达的情况下冲洗室外机盘管",
      "书面记录需要注意的事项",
    ],
  },
  excludes: {
    en: [
      "Deep coil cleaning — that is a chemical wash, quoted separately",
      "Gas top-up, which is only added after a leak check",
      "Replacement parts such as capacitors or fan motors",
    ],
    ms: [
      "Pembersihan gegelung mendalam — itu cuci kimia, disebut harga berasingan",
      "Tambah gas, yang hanya ditambah selepas semakan kebocoran",
      "Alat ganti seperti kapasitor atau motor kipas",
    ],
    zh: [
      "深度盘管清洗 —— 属化学清洗，另行报价",
      "添加冷媒 —— 仅在检漏后添加",
      "电容、风扇电机等零件更换",
    ],
  },
  bestFor: {
    en: "Units serviced within the last year that still cool well but need routine upkeep.",
    ms: "Unit yang diservis dalam setahun lepas, masih sejuk dengan baik tetapi perlu penyelenggaraan rutin.",
    zh: "过去一年内保养过、制冷仍正常但需要例行维护的空调。",
  },
  recommendedInterval: {
    en: "Every 3–4 months for homes; every 1–2 months for offices and shops.",
    ms: "Setiap 3–4 bulan untuk rumah; setiap 1–2 bulan untuk pejabat dan kedai.",
    zh: "住家每 3–4 个月；办公室与店铺每 1–2 个月。",
  },
  popular: true,
  faqs: {
    en: [
      {
        question: "How often should I service my air-cond in Malaysia?",
        answer:
          "For a home in the Klang Valley, every 3–4 months is realistic. Units in kitchens, near roads or in shops carrying grease need it more often. Waiting a year or more is what turns a service into a chemical wash.",
      },
      {
        question: "Do I need a chemical wash instead?",
        answer:
          "If the unit smells musty, airflow is visibly weak after cleaning the filter, or it has gone more than 12–18 months without a deep clean, a chemical wash is the right call. We will tell you on site rather than sell you the more expensive option by default.",
      },
      {
        question: "How long does a service take?",
        answer:
          "Around 45–75 minutes per wall-mounted unit, depending on access and condition. Multiple units on the same visit are quicker per unit.",
      },
      {
        question: "How long does a routine service take?",
        answer:
          "A wall-mounted unit takes about 45 to 60 minutes: filter, blower, coil face, drain flush and a gas check. Cassette and ceiling-suspended units take longer because the panels and filters come off first. We tell you the number of units we can realistically finish in the visit rather than rushing the last one.",
      },
      {
        question: "Do you clean the outdoor unit as well?",
        answer:
          "The outdoor coil gets a rinse and the fan and electrical connections are checked as part of a routine service. A full outdoor chemical clean is a separate job and is only worth doing when the coil is visibly blocked — on a unit under trees, near a kitchen exhaust or beside a construction site.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap saya perlu servis aircond di Malaysia?",
        answer:
          "Untuk rumah di Lembah Klang, setiap 3–4 bulan adalah realistik. Unit di dapur, berhampiran jalan raya atau di kedai yang berminyak perlu lebih kerap. Menunggu setahun atau lebih adalah yang menukar servis kepada cuci kimia.",
      },
      {
        question: "Adakah saya perlukan cuci kimia?",
        answer:
          "Jika unit berbau hapak, aliran angin lemah walaupun selepas penapis dibersihkan, atau lebih 12–18 bulan tanpa cucian mendalam, cuci kimia ialah pilihan tepat. Kami akan beritahu di lokasi dan tidak menjual pilihan lebih mahal secara lalai.",
      },
      {
        question: "Berapa lama sesuatu servis mengambil masa?",
        answer:
          "Sekitar 45–75 minit seunit untuk unit dinding, bergantung pada akses dan keadaan. Beberapa unit dalam lawatan sama lebih cepat bagi setiap unit.",
      },
      {
        question: "Berapa lama servis rutin mengambil masa?",
        answer:
          "Unit dinding mengambil masa kira-kira 45 hingga 60 minit: penapis, blower, permukaan gegelung, bilas saliran dan semakan gas. Unit cassette dan gantung siling lebih lama kerana panel dan penapis perlu dibuka dahulu. Kami beritahu bilangan unit yang benar-benar boleh disiapkan dalam lawatan itu dan bukan mengejar unit terakhir.",
      },
      {
        question: "Adakah anda mencuci unit luaran juga?",
        answer:
          "Gegelung luaran dibilas dan kipas serta sambungan elektrik diperiksa sebagai sebahagian servis rutin. Cucian chemical luaran penuh ialah kerja berasingan dan hanya berbaloi apabila gegelungnya jelas tersumbat — pada unit di bawah pokok, berhampiran ekzos dapur atau di sebelah tapak pembinaan.",
      },
    ],
    zh: [
      {
        question: "在马来西亚，空调多久保养一次？",
        answer:
          "巴生谷的住家，每 3–4 个月一次较为实际。厨房、临街或油污较重的店铺需要更频繁。拖到一年以上，往往就把「保养」变成了「化学清洗」。",
      },
      {
        question: "我需要的是化学清洗吗？",
        answer:
          "若空调有霉味、清洗滤网后风量仍明显偏弱，或已超过 12–18 个月未深度清洗，化学清洗才是正确选择。我们会在现场告知，而不会默认推销较贵的项目。",
      },
      {
        question: "保养需要多久？",
        answer:
          "每台壁挂机约 45–75 分钟，视位置与状况而定。同一次上门做多台，平均每台更快。",
      },
      {
        question: "常规保养要多久？",
        answer:
          "壁挂机大约 45 到 60 分钟：滤网、风轮、盘管表面、排水疏通、冷媒检查。天花机和吊顶机更久，因为要先拆面板和滤网。我们会告诉你这一次上门实际能做完几台，而不是拼命赶最后一台。",
      },
      {
        question: "室外机也洗吗？",
        answer:
          "常规保养里，室外盘管会冲洗，风扇和电气接点会检查。整台室外机的化学清洗是另一项工程，只在盘管明显堵塞时才值得做 —— 比如树下、厨房排烟口旁、或者工地隔壁的机器。",
      },
    ],
  },
};

export const chemicalWash: ServiceContent = {
  route: "chemicalWash",
  slug: "chemical-wash",
  name: { en: "Chemical Wash", ms: "Cuci Kimia", zh: "化学清洗" },
  shortName: { en: "Chemical wash", ms: "Cuci kimia", zh: "化学清洗" },
  headline: {
    en: "Chemical wash that strips the mould and restores cold air",
    ms: "Cuci kimia yang menghilangkan kulat dan memulihkan udara sejuk",
    zh: "化学清洗，去除霉菌、恢复冷度",
  },
  summary: {
    en: "A full dismantle-and-wash of the indoor unit — coil, blower and drain tray — using a coil-safe cleaner that removes what routine servicing cannot reach.",
    ms: "Buka dan basuh penuh unit dalaman — gegelung, blower dan dulang saliran — menggunakan pencuci selamat gegelung yang menghilangkan kotoran yang tidak dicapai servis biasa.",
    zh: "整台室内机拆洗 —— 盘管、风轮与接水盘 —— 使用不伤盘管的清洁剂，去除常规保养触及不到的污垢。",
  },
  description: {
    en: [
      "Chemical wash is the deep clean. We protect your wall and floor, dismantle the indoor unit, and apply an approved coil cleaner to the evaporator, blower wheel and drain tray before rinsing thoroughly at controlled pressure.",
      "In Kuala Lumpur's humidity and dust, a coil that has not been deep-cleaned for 18 months typically carries a mould and biofilm layer that halts airflow. Removing it restores cooling, cuts electricity use and eliminates the musty smell that customers describe as 'smelly air-cond'.",
      "Every wash ends with a drain flush, a gas-pressure check and an airflow test, so we can show you the improvement before we pack up.",
      "A chemical wash is a deep clean of the indoor unit in place. The casing comes off, a cleaning bag is fixed under the unit to catch everything, a foaming cleaner is worked into the evaporator coil and the blower wheel, and both are rinsed until the water runs clear. The drain pan and drain line are flushed at the same time, because a clean coil with a blocked drain still leaks.",
      "The right moment for one is usually twelve to eighteen months after the last deep clean, or sooner if the unit smells musty within a minute of starting, if the blower is visibly coated, or if a basic service no longer restores airflow. If you have never had one and the unit is more than two years old, it is overdue.",
      "Expect around RM 160 per wall-mounted unit and one to one and a half hours of work, with the room usable again immediately afterwards. Cassettes and floor-standing units cost more because of access. Anything advertised far below that is usually a basic service with a chemical rinse, not a wash.",
      "A bad chemical wash is worse than none. Acid-based cleaners left on the coil eat the aluminium fins; a wash without a bag puts water into the ceiling or the wall; a rinse that stops early leaves residue that attracts dust faster than before. If a technician will not use a bag indoors, stop the job.",
      "Some smell in the first day is normal — that is residual cleaner and loosened biofilm drying out. A smell that returns within a fortnight usually means the drain line was not flushed, or the unit has a drainage or mould problem that a wash cannot reach.",
      "When the smell persists after a wash, or the blower is caked rather than dusty, the correct next step is a chemical overhaul: the unit comes off the wall and is cleaned component by component. We will tell you which one your unit needs after looking at it, not before.",

      "Book it for a morning if you can. The work needs a power point for the sprayer, space to lay a sheet, and access to the unit without moving furniture twice. Cover or move anything within two metres below the indoor unit; the bag catches water, but a stray spray on a fabric sofa is not something anyone wants to discover later.",
      "To keep the result longer: wash the filters every two to four weeks, run the fan for ten minutes after switching off cooling so the coil dries, keep the setpoint at 24–25 °C rather than 18, and do not let anyone smoke under the unit. Those four habits add months to the interval between washes, and they cost nothing.",

    ],
    ms: [
      "Cuci kimia ialah cucian mendalam. Kami lindungi dinding dan lantai anda, buka unit dalaman, dan sapukan pencuci gegelung yang diluluskan pada penyejat, roda blower dan dulang saliran sebelum dibilas sepenuhnya pada tekanan terkawal.",
      "Dalam kelembapan dan habuk Kuala Lumpur, gegelung yang tidak dicuci mendalam selama 18 bulan biasanya membawa lapisan kulat dan biofilem yang menghalang aliran udara. Menanggalkannya memulihkan kesejukan, mengurangkan penggunaan elektrik dan menghapuskan bau hapak yang pelanggan gambarkan sebagai 'aircond berbau'.",
      "Setiap cucian berakhir dengan pembilasan saliran, semakan tekanan gas dan ujian aliran udara, supaya kami boleh tunjukkan peningkatan sebelum kami berkemas.",
      "Cuci kimia ialah pembersihan mendalam unit dalaman di tempatnya. Selongsong ditanggalkan, beg pembersih dipasang di bawah unit untuk menadah semuanya, pencuci berbuih disapu ke gegelung penyejat dan roda blower, dan kedua-duanya dibilas sehingga air jernih. Dulang dan talian saliran disiram pada masa sama, kerana gegelung bersih dengan saliran tersumbat tetap bocor.",
      "Masa yang betul untuknya biasanya dua belas hingga lapan belas bulan selepas cucian mendalam terakhir, atau lebih awal jika unit berbau hapak dalam seminit selepas dihidupkan, jika blower kelihatan bersalut, atau jika servis asas tidak lagi memulihkan aliran udara. Jika anda belum pernah melakukannya dan unit berusia lebih dua tahun, ia sudah terlambat.",
      "Jangkakan sekitar RM 160 seunit dinding dan satu hingga satu setengah jam kerja, dengan bilik boleh digunakan semula serta-merta selepas itu. Kaset dan unit berdiri lantai lebih mahal kerana akses. Apa-apa yang diiklankan jauh lebih rendah biasanya servis asas dengan bilasan kimia, bukan cucian.",
      "Cuci kimia yang buruk lebih teruk daripada tiada. Pencuci berasid yang tertinggal pada gegelung memakan sirip aluminium; cucian tanpa beg meletakkan air ke siling atau dinding; bilasan yang berhenti awal meninggalkan sisa yang menarik habuk lebih cepat daripada sebelumnya. Jika juruteknik enggan menggunakan beg di dalam rumah, hentikan kerja itu.",
      "Sedikit bau pada hari pertama adalah normal — itu pencuci sisa dan biofilm yang longgar sedang kering. Bau yang kembali dalam dua minggu biasanya bermaksud talian saliran tidak disiram, atau unit mempunyai masalah saliran atau acuan yang tidak dapat dicapai oleh cucian.",
      "Apabila bau kekal selepas cucian, atau blower berkerak dan bukan berdebu, langkah seterusnya yang betul ialah overhaul kimia: unit ditanggalkan dari dinding dan dicuci komponen demi komponen. Kami akan memberitahu yang mana diperlukan oleh unit anda selepas melihatnya, bukan sebelum.",

      "Tempah waktu pagi jika boleh. Kerja ini memerlukan punca kuasa untuk penyembur, ruang untuk membentang sheet, dan akses ke unit tanpa mengalihkan perabot dua kali. Tutup atau alihkan apa-apa dalam dua meter di bawah unit dalaman; beg menadah air, tetapi semburan tersasar pada sofa fabrik bukan sesuatu yang sesiapa mahu temui kemudian.",
      "Untuk mengekalkan hasil lebih lama: cuci penapis setiap dua hingga empat minggu, jalankan kipas sepuluh minit selepas mematikan penyejukan supaya gegelung kering, kekalkan suhu sasaran 24–25 °C dan bukan 18, dan jangan biarkan sesiapa merokok di bawah unit. Empat tabiat itu menambah berbulan-bulan pada selang antara cucian, dan ia percuma.",

    ],
    zh: [
      "化学清洗属于深度清洁。我们先做好墙面与地面的防护，拆下室内机，在蒸发器、风轮与接水盘上使用经认可的盘管清洁剂，再以受控水压彻底冲净。",
      "在吉隆坡的湿度与粉尘环境下，超过 18 个月未深度清洗的盘管通常会积一层霉菌与生物膜，直接堵住风量。清除它就能恢复冷度、降低用电，并消除客户所说的「空调有霉味」。",
      "每次清洗最后都会冲洗排水、检查冷媒压力并测试风量，让您在收工前就看到改善。",
      "化学清洗是把室内机就地进行深度清洁。拆外壳、在机器下方挂接水袋兜住所有脏水、把泡沫清洁剂打进蒸发器盘管和风轮，然后冲到这个水变清为止。接水盘和排水管同时通，因为盘管洗得再干净，排水堵着照样漏水。",
      "合适的时机通常是上一次深度清洗之后的十二到十八个月；更早的话，是开机一分钟内就有霉味、风轮上明显有一层、或者基本保养已经救不回风量。如果你从没做过，而机器已经超过两年，那就是欠着了。",
      "挂机大概每台 RM 160，做一到一小时半，做完房间马上能用。卡式机和座地机因为够不到，会更贵。广告上远低于这个价的，通常是「基本保养加一次化学冲洗」，不是清洗。",
      "做得不好的化学清洗，比不洗更糟。酸性药水留在盘管上会吃掉铝翅片；不用接水袋会把水打进吊顶或墙里；冲不干净会留下残渣，之后吸灰比原来更快。技师在室内不肯用接水袋，这活就该停。",
      "第一天有一点味道是正常的 —— 那是残药和松动的生物膜在干。两周内味道又回来，通常说明排水管没通，或者机器本身有排水、发霉的问题，是清洗够不到的。",
      "洗过之后味道还在，或者风轮上是「结壳」而不只是灰，正确的下一步是化学大修：机器拆下墙，逐个部件清洗。我们会在看过机器之后告诉你需要哪一种，而不是在那之前。",

      "能排上午就排上午。这活需要一个插座给喷壶、一块地方铺布，以及不用搬两次家具就能到机器。室内机下方两米内的东西盖起来或移开；接水袋接得住水，但药水溅到布沙发上是没人想事后才发现的。",
      "想让效果久一点：每两到四周洗一次滤网、关掉制冷后让风扇再吹十分钟把盘管吹干、设定温度放在 24–25 度而不是 18 度、别让人在机器下面抽烟。这四个习惯能把下次清洗的时间往后推好几个月，而且不花钱。",

    ],
  },
  includes: {
    en: [
      "Wall, floor and furniture protection",
      "Full dismantle of the indoor unit",
      "Coil-safe chemical application to evaporator and blower",
      "Drain pan and drain pipe flush plus mould treatment",
      "Gas pressure check and airflow test",
      "Outdoor condenser rinse where safely accessible",
    ],
    ms: [
      "Perlindungan dinding, lantai dan perabot",
      "Buka penuh unit dalaman",
      "Penggunaan bahan kimia selamat gegelung pada penyejat dan blower",
      "Pembilasan dulang saliran dan paip saliran serta rawatan kulat",
      "Semakan tekanan gas dan ujian aliran udara",
      "Bilas kondenser luaran jika boleh diakses dengan selamat",
    ],
    zh: [
      "墙面、地面与家具防护",
      "整台室内机拆解",
      "对蒸发器与风轮使用不伤盘管的清洁剂",
      "冲洗接水盘与排水管并做防霉处理",
      "检查冷媒压力与风量测试",
      "在安全可达的情况下冲洗室外冷凝器",
    ],
  },
  excludes: {
    en: [
      "Gas top-up — added only if the pressure check shows a shortfall, and only after a leak test",
      "Full refrigerant evacuation and re-charge (that is a chemical overhaul or a major repair)",
      "Parts replacement",
    ],
    ms: [
      "Tambah gas — hanya ditambah jika semakan tekanan menunjukkan kekurangan, dan hanya selepas ujian kebocoran",
      "Penyingkiran dan pengisian semula refrigeran penuh (itu overhaul kimia atau pembaikan utama)",
      "Penggantian alat ganti",
    ],
    zh: [
      "添加冷媒 —— 仅在压力检查显示不足、并完成检漏后添加",
      "整机排空并重新充注冷媒（属化学大修或大修工程）",
      "零件更换",
    ],
  },
  bestFor: {
    en: "Units 12–24 months since the last deep clean, musty smells, or visibly weak airflow.",
    ms: "Unit 12–24 bulan sejak cucian mendalam terakhir, bau hapak, atau aliran angin yang jelas lemah.",
    zh: "距上次深度清洗 12–24 个月、有霉味或风量明显变弱的空调。",
  },
  recommendedInterval: {
    en: "Every 12–18 months alongside routine servicing.",
    ms: "Setiap 12–18 bulan bersama servis berkala.",
    zh: "每 12–18 个月，配合常规保养进行。",
  },
  popular: true,
  faqs: {
    en: [
      {
        question: "What is the difference between a chemical wash and a chemical overhaul?",
        answer:
          "A wash cleans the indoor unit in place, with the coil and blower washed on the wall. An overhaul removes the indoor unit completely, cleans every component on the ground including the back of the coil, and re-installs it. Overhaul is for units that are heavily fouled or have never been deep-cleaned.",
      },
      {
        question: "Will the chemical damage my coil?",
        answer:
          "Not when applied correctly. We use a coil-safe cleaner at the correct dilution, rinse at controlled pressure, and never use acid on aluminium fins. Aggressive acid washing is what shortens coil life.",
      },
      {
        question: "How long does a chemical wash take?",
        answer:
          "Roughly 1.5–2 hours per wall-mounted unit, including protection, wash, rinse and testing.",
      },
      {
        question: "Do you add gas with every wash?",
        answer:
          "No. Gas is only added if the pressure check shows it is needed, and only after we have checked for a leak. Topping up a leaking system just pushes the problem forward.",
      },
      {
        question: "Does the unit have to come off the wall for a chemical wash?",
        answer:
          "No. A wash is done in place: the front panel, filters and blower come off, the coil and tray are cleaned with a coil-safe chemical, then everything is rinsed and refitted. That is why it takes an hour or two rather than a day, and why an overhaul exists for units where washing in place is not enough.",
      },
    ],
    ms: [
      {
        question: "Apakah perbezaan antara cuci kimia dan overhaul kimia?",
        answer:
          "Cuci kimia membersihkan unit dalaman di tempatnya, dengan gegelung dan blower dibasuh di dinding. Overhaul menanggalkan unit dalaman sepenuhnya, membersihkan setiap komponen di lantai termasuk bahagian belakang gegelung, kemudian memasangnya semula. Overhaul untuk unit yang sangat kotor atau belum pernah dicuci mendalam.",
      },
      {
        question: "Adakah bahan kimia akan merosakkan gegelung saya?",
        answer:
          "Tidak jika digunakan dengan betul. Kami menggunakan pencuci selamat gegelung pada pencairan yang betul, membilas pada tekanan terkawal, dan tidak pernah menggunakan asid pada sirip aluminium. Cucian asid yang agresif itulah yang memendekkan hayat gegelung.",
      },
      {
        question: "Berapa lama cuci kimia mengambil masa?",
        answer:
          "Kira-kira 1.5–2 jam seunit untuk unit dinding, termasuk perlindungan, cucian, pembilasan dan ujian.",
      },
      {
        question: "Adakah anda menambah gas dengan setiap cucian?",
        answer:
          "Tidak. Gas hanya ditambah jika semakan tekanan menunjukkan ia diperlukan, dan hanya selepas kami menyemak kebocoran. Menambah gas pada sistem yang bocor hanya menangguhkan masalah.",
      },
      {
        question: "Perlukah unit ditanggalkan dari dinding untuk cucian chemical?",
        answer:
          "Tidak. Cucian dibuat di tempat: panel hadapan, penapis dan blower ditanggalkan, gegelung dan dulang dicuci dengan bahan kimia selamat gegelung, kemudian semuanya dibilas dan dipasang semula. Sebab itu ia mengambil satu dua jam dan bukan sehari, dan sebab itu overhaul wujud untuk unit yang tidak cukup dengan cucian di tempat.",
      },
    ],
    zh: [
      {
        question: "化学清洗和化学大修有什么差别？",
        answer:
          "化学清洗是原地清洗室内机，盘管与风轮在墙上清洗。化学大修则把室内机完全拆下，在地面清洗每个部件（包括盘管背面），再重新安装。大修适用于污垢严重或从未深度清洗过的空调。",
      },
      {
        question: "化学剂会损坏盘管吗？",
        answer:
          "正确使用不会。我们使用不伤盘管的清洁剂、按正确比例稀释、以受控水压冲洗，绝不对铝翅片使用强酸。真正缩短盘管寿命的是粗暴的酸洗。",
      },
      {
        question: "化学清洗需要多久？",
        answer:
          "每台壁挂机约 1.5–2 小时，包含防护、清洗、冲洗与测试。",
      },
      {
        question: "每次清洗都会加冷媒吗？",
        answer:
          "不会。只有在压力检查显示需要、并且完成检漏后，才会添加冷媒。对漏气的系统反复加气，只是把问题往后推。",
      },
      {
        question: "化学清洗要把机器拆下来吗？",
        answer:
          "不用。清洗是原位做的：拆前盖、滤网和风轮，用不伤盘管的药剂洗盘管和水盘，再冲干净装回去。所以它是一两个小时的事，不是一天；也正因为原位洗不够，才有深度翻新这一项。",
      },
    ],
  },
};
