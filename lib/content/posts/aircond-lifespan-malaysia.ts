import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-lifespan-malaysia",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
  title: {
    en: "How long does an air-cond actually last in Malaysia? The repairs that decide it",
    ms: "Berapa lama aircond sebenarnya bertahan di Malaysia? Pembaikan yang menentukannya",
    zh: "在马来西亚，一台空调用得了多久？决定它的是这几次维修",
  },
  excerpt: {
    en: "The compressor is not what kills a unit. Three cheaper parts and one habit are, and you can watch for all four.",
    ms: "Kompressor bukan yang mematikan unit. Tiga alat ganti lebih murah dan satu tabiat, dan anda boleh memerhati kesemuanya.",
    zh: "杀死一台机的不是压缩机。是三样更便宜的零件和一个习惯 —— 而这四样您都能盯住。",
  },
  date: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-lifespan-malaysia.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A rusty, yellowed outdoor condenser unit on a weathered bracket outside a terrace house",
      ms: "Unit kondensor luaran berkarat dan menguning pada pendakap usang di luar rumah teres",
      zh: "排屋外墙的老旧支架上，一台生锈发黄的室外冷凝器",
    },
  },
  body: {
    en: [
      {
        heading: "The honest range, and why it is a range",
        paragraphs: [
          "A wall unit in a Malaysian bedroom, serviced on schedule, with a correct installation and a drain that is cleared: ten to fifteen years is normal and fifteen-plus is not rare. The same unit installed without a vacuum, in a room with a blocked drain and no filter routine, will be scrap in five.",
          "That spread is not marketing. It is the difference between a machine being asked to do its job and a machine being asked to do its job while fighting four things at once. The four things are what this page is about.",
          "What is genuinely true is that the compressor is rarely the first thing to fail, which is why the phrase 'the compressor is gone' is usually a symptom description rather than a diagnosis.",
        ],
      },
      {
        heading: "One: the capacitor, the cheapest thing that kills compressors",
        paragraphs: [
          "A run capacitor helps the compressor motor start and run. It is a small cylinder that costs very little to replace, and it drifts out of tolerance with age and heat. When it drifts, the compressor draws a higher starting current, runs hotter, and eventually refuses to start.",
          "That last stage is when most people call, and by then the compressor may have been damaged by months of hard starting. It is the single most common avoidable failure in this trade: a cheap part, checked in thirty seconds with a meter, replaced in twenty minutes.",
          "If your technician does not check the capacitor during a service, ask why. It is on the checklist page for a reason.",
        ],
      },
      {
        heading: "Two: the drain, and the ceiling it ruins",
        paragraphs: [
          "A blocked drain does not damage the compressor, but it damages the building, and in a condominium that can cost more than the unit. Water finds plasterboard, cornice, wardrobe backing and the neighbour below.",
          "The more insidious version is a drain that is partially clear for years. The pan stays wet, the pan rusts at the seam, and the day it perforates you have a leak that no amount of clearing will fix.",
          "Clearing the drain is a five-minute job done as part of a service. Not doing it is how a maintenance cost becomes a renovation cost.",
        ],
      },
      {
        heading: "Three: the coil coating, and what corrosive cleaners do to it",
        paragraphs: [
          "Modern coils carry a blue hydrophilic coating that sheds condensate and resists corrosion. Strong alkaline or acid cleaners strip it. The coil still looks clean afterwards, which is why nobody connects the two, and then it starts corroding from the fin edges inward.",
          "This is one of the few places where a 'stronger' clean is worse than a gentler one. A coil-safe cleaner used properly does the job; an aggressive one buys you a clean coil and a shorter life.",
          "If a company advertises 'acid wash' as a premium service, that is information.",
        ],
      },
      {
        heading: "Four: the habit — running it with a blocked filter",
        paragraphs: [
          "A blocked filter starves the coil of air. The coil gets colder than it should, it ices, and the unit short-cycles. The compressor runs longer per cooling hour and the oil in the system migrates away from where it needs to be.",
          "None of this announces itself. The unit still cools — a bit less each month — and the failure, when it comes, is attributed to age.",
          "This is why washing a filter every two to four weeks is the highest-return maintenance action available to you, and it costs nothing but time.",
        ],
      },
      {
        heading: "The repair that should make you replace instead",
        paragraphs: [
          "There is a threshold where repair stops making sense, and it is worth naming: when the cost of the repair exceeds roughly a third of a new installed unit, and the machine is over eight years old.",
          "Compressor replacement on an old unit usually crosses that line. So does an inverter board on a twelve-year-old unit, because the board is expensive and the rest of the machine is not getting younger.",
          "What does not cross it: a capacitor, a fan motor, a thermistor, a drain pan, a PCB on a newer unit. Those are all worth doing, and a company that quotes replacement for a failed capacitor is not diagnosing.",
        ],
      },
      {
        heading: "What actually extends life, in order of effect",
        paragraphs: [
          "Correct installation first — the vacuum, the charge by weight, the flare torqued properly. Everything else is downstream of that, and none of it is recoverable later.",
          "Then the filter routine, because it is frequent and free. Then servicing on the schedule your usage justifies. Then fixing leaks when they are found rather than topping up. Then not running the unit with the windows open, which is not a life-extending tip so much as a bill-reducing one.",
          "And one that is specific to this climate: keep the outdoor unit out of standing water and out of the sun where you can. A condenser in shade rejects heat more easily, and a compressor that is not fighting a 40-degree ambient lasts longer.",
        ],
      },
    {
      heading: "The signs of an ending, sorted by what they cost to ignore",
      paragraphs: [
        "Not every symptom is a death notice, but they are not equal either. Sorted by what happens if you do nothing, the list becomes a decisions table rather than a worry list.",
      ],
      table: {
        head: ["Sign", "What it means", "If you ignore it"],
        rows: [
          ["Rust through the casing or the drain pan", "The chassis is finished, whatever the compressor does", "Water in the wall, then a ceiling repair"],
          ["Compressor drawing high current", "It is failing, and it takes the breaker with it", "A trip that becomes a fire risk"],
          ["A third repair in two years", "The unit is now a monthly cost", "You pay for the fourth and the fifth"],
          ["Gas that disappears twice a season", "An unrepaired leak, not a topping-up habit", "Compressor damage from low charge"],
          ["Cooling fine, noise new", "Wear in a bearing or a loose mount", "A seized fan, and a bigger bill"],
          ["Yellowed, brittle casing", "Sun and age, cosmetic only", "Nothing — but it tells you the rest is old too"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Julat yang jujur, dan mengapa ia julat",
        paragraphs: [
          "Unit dinding di bilik tidur Malaysia, diservis mengikut jadual, dengan pemasangan betul dan saliran yang dibersihkan: sepuluh hingga lima belas tahun adalah biasa dan lima belas lebih bukan jarang. Unit yang sama dipasang tanpa vakum, dalam bilik dengan saliran tersumbat dan tiada rutin penapis, akan menjadi besi buruk dalam lima tahun.",
          "Sebaran itu bukan pemasaran. Ia perbezaan antara mesin yang diminta melakukan kerjanya dan mesin yang diminta melakukan kerjanya sambil bergelut dengan empat perkara serentak. Empat perkara itulah fokus halaman ini.",
          "Yang benar-benar benar ialah kompressor jarang menjadi perkara pertama yang gagal, itulah sebabnya frasa 'kompressor dah rosak' biasanya penerangan gejala dan bukan diagnosis.",
        ],
      },
      {
        heading: "Satu: kapasitor, perkara termurah yang membunuh kompressor",
        paragraphs: [
          "Kapasitor jalan membantu motor kompressor bermula dan berjalan. Ia silinder kecil yang berharga sangat sedikit untuk diganti, dan ia melencong keluar toleransi dengan usia dan haba. Apabila ia melencong, kompressor menarik arus permulaan lebih tinggi, berjalan lebih panas, dan akhirnya enggan bermula.",
          "Peringkat terakhir itulah apabila kebanyakan orang menelefon, dan pada masa itu kompressor mungkin sudah rosak akibat berbulan-bulan permulaan yang keras. Ia kegagalan paling biasa yang boleh dielakkan dalam bidang ini: alat ganti murah, diperiksa dalam tiga puluh saat dengan meter, diganti dalam dua puluh minit.",
          "Jika juruteknik anda tidak memeriksa kapasitor semasa servis, tanya mengapa. Ia ada dalam senarai semak atas sebab.",
        ],
      },
      {
        heading: "Dua: saliran, dan siling yang dirosakkannya",
        paragraphs: [
          "Saliran tersumbat tidak merosakkan kompressor, tetapi ia merosakkan bangunan, dan dalam kondominium itu boleh berharga lebih daripada unit itu. Air mencari papan eternit, cornice, belakang almari dan jiran di bawah.",
          "Versi lebih halus ialah saliran yang separa clear selama bertahun-tahun. Dulang kekal basah, dulang berkarat pada sambungan, dan hari ia berlubang anda ada kebocoran yang tiada berapa kali pembersihan boleh baiki.",
          "Membersihkan saliran ialah kerja lima minit yang dilakukan sebagai sebahagian daripada servis. Tidak melakukannya ialah cara kos penyelenggaraan menjadi kos pengubahsuaian.",
        ],
      },
      {
        heading: "Tiga: salutan gegelung, dan apa yang pencuci menghakis lakukan padanya",
        paragraphs: [
          "Gegelung moden membawa salutan hidrofilik biru yang menumpahkan kondensat dan menahan kakisan. Pencuci alkali atau asid kuat menanggalkannya. Gegelung masih kelihatan bersih selepas itu, itulah sebabnya tiada siapa mengaitkan keduanya, dan kemudian ia mula terkakis dari tepi sirip ke dalam.",
          "Ini salah satu daripada sedikit tempat di mana cucian 'lebih kuat' lebih buruk daripada yang lebih lembut. Pencuci selamat gegelung yang digunakan dengan betul melakukan tugasnya; yang agresif membeli anda gegelung bersih dan hayat lebih pendek.",
          "Jika sesebuah syarikat mengiklankan 'cucian asid' sebagai perkhidmatan premium, itu maklumat.",
        ],
      },
      {
        heading: "Empat: tabiat — menjalankannya dengan penapis tersumbat",
        paragraphs: [
          "Penapis tersumbat melaparkan gegelung daripada udara. Gegelung menjadi lebih sejuk daripada sepatutnya, ia berais, dan unit berkitar pendek. Kompressor berjalan lebih lama bagi setiap jam penyejukan dan minyak dalam sistem berhijrah jauh dari tempat ia perlu berada.",
          "Tiada satu pun daripada ini mengumumkan dirinya. Unit masih menyejuk — kurang sedikit setiap bulan — dan kegagalan, apabila tiba, dikaitkan dengan usia.",
          "Inilah sebabnya membasuh penapis setiap dua hingga empat minggu ialah tindakan penyelenggaraan pulangan tertinggi yang tersedia untuk anda, dan ia tidak memerlukan kos selain masa.",
        ],
      },
      {
        heading: "Pembaikan yang sepatutnya membuat anda mengganti",
        paragraphs: [
          "Ada ambang di mana pembaikan berhenti masuk akal, dan ia wajar dinamakan: apabila kos pembaikan melebihi kira-kira satu pertiga daripada unit baharu yang dipasang, dan mesin berusia lebih lapan tahun.",
          "Penggantian kompressor pada unit lama biasanya melepasi garis itu. Begitu juga papan inverter pada unit berusia dua belas tahun, kerana papannya mahal dan seluruh mesin tidak menjadi lebih muda.",
          "Yang tidak melepasi: kapasitor, motor kipas, termistor, dulang saliran, PCB pada unit lebih baharu. Semua itu wajar dibuat, dan syarikat yang menyebut penggantian untuk kapasitor yang gagal tidak sedang mendiagnosis.",
        ],
      },
      {
        heading: "Apa yang sebenarnya memanjangkan hayat, mengikut kesan",
        paragraphs: [
          "Pemasangan betul dahulu — vakum, cas mengikut berat, flare diketatkan dengan tork. Segala-gala yang lain mengikut daripadanya, dan tiada satu pun daripadanya boleh dipulihkan kemudian.",
          "Kemudian rutin penapis, kerana ia kerap dan percuma. Kemudian servis mengikut jadual yang dibenarkan penggunaan anda. Kemudian membaiki kebocoran apabila dijumpai dan bukan menambah gas. Kemudian tidak menjalankan unit dengan tingkap terbuka, yang bukan tip memanjangkan hayat tetapi tip mengurangkan bil.",
          "Dan satu yang khusus untuk iklim ini: jauhkan unit luaran daripada air bertakung dan daripada matahari jika boleh. Kondenser di tempat teduh lebih mudah membuang haba, dan kompressor yang tidak bergelut dengan persekitaran 40 darjah bertahan lebih lama.",
        ],
      },
    {
      heading: "Tanda-tanda penghujung, disusun mengikut kos mengabaikannya",
      paragraphs: [
        "Bukan setiap simptom ialah notis kematian, tetapi ia juga tidak sama berat. Disusun mengikut apa yang berlaku jika anda tidak berbuat apa-apa, senarai ini menjadi jadual keputusan dan bukan senarai kebimbangan.",
      ],
      table: {
        head: ["Tanda", "Apa maksudnya", "Jika diabaikan"],
        rows: [
          ["Karat menembusi selongsong atau dulang saliran", "Casis sudah tamat, apa pun kompressor buat", "Air dalam dinding, kemudian pembaikan siling"],
          ["Kompressor menarik arus tinggi", "Ia sedang gagal, dan ia membawa pemutus bersama", "Trip yang menjadi risiko kebakaran"],
          ["Pembaikan ketiga dalam dua tahun", "Unit kini kos bulanan", "Anda membayar yang keempat dan kelima"],
          ["Gas hilang dua kali semusim", "Kebocoran yang tidak dibaiki, bukan tabiat tambah gas", "Kerosakan kompressor akibat cas rendah"],
          ["Sejuk baik, bunyi baharu", "Haus pada galas atau tapak longgar", "Kipas tersekat, dan bil lebih besar"],
          ["Selongsong menguning dan rapuh", "Matahari dan usia, kosmetik sahaja", "Tiada — tetapi ia memberitahu bahawa yang lain juga tua"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "诚实的区间，以及为什么它是一个区间",
        paragraphs: [
          "马来西亚一间卧室里的壁挂机，按排期保养、安装正确、排水通着：十到十五年很正常，超过十五年也不少见。同一台机，没抽真空就装上去，房间排水堵着、滤网从不洗 —— 五年就进废铁堆。",
          "这个跨度不是营销话术。它是「一台机器被要求干它的活」和「一台机器被要求干它的活，同时还要跟四样东西搏斗」之间的差别。这一页讲的就是那四样。",
          "真正成立的一件事是：压缩机很少是第一个坏的东西 —— 所以「压缩机坏了」这句话，通常是在描述症状，不是在下诊断。",
        ],
      },
      {
        heading: "一、电容 —— 最便宜、却最能杀掉压缩机的零件",
        paragraphs: [
          "运行电容帮压缩机电机启动和运转。它是很小的一个圆柱体，换起来花不了多少钱，但会随年龄和温度漂出容差。一漂，压缩机的启动电流就更大、运行更热，最后干脆起不来。",
          "大多数人是在最后那个阶段才打电话的，而那时压缩机可能已经被几个月的艰难启动打伤了。这是这一行里最常见的、可以避免的失效：一个便宜的零件，用万用表三十秒能测，二十分钟能换。",
          "如果您的技师保养时不查电容，问一句为什么。它出现在那张清单上是有原因的。",
        ],
      },
      {
        heading: "二、排水 —— 以及它毁掉的那片天花板",
        paragraphs: [
          "排水堵不伤压缩机，但它伤房子 —— 在一套公寓里，那可能比机器本身还贵。水会去找石膏板、找檐口、找衣柜背板、找楼下的邻居。",
          "更阴的一种是「半通了好几年」。接水盘一直湿着，在接缝处生锈，等到锈穿的那天，您得到的是一个怎么通都通不好的漏水。",
          "通排水是保养里顺手五分钟的事。不做，就是把一笔保养费变成一笔装修费。",
        ],
      },
      {
        heading: "三、盘管涂层 —— 以及强效清洁剂对它做了什么",
        paragraphs: [
          "现代盘管有一层蓝色亲水涂层，用来排水、抗腐蚀。强碱或强酸清洁剂会把它洗掉。洗完盘管看起来还挺干净 —— 这就是没人把两者联系起来的原因 —— 然后它开始从翅片边缘往里锈。",
          "这是少数几个「洗得更猛反而更糟」的地方之一。用对盘管安全的清洁剂、按规矩用，活就干完了；用猛的，您换来的是一次干净的清洗和更短的寿命。",
          "如果一家公司把「酸洗」当高端服务来推销，那本身就是信息。",
        ],
      },
      {
        heading: "四、习惯 —— 滤网堵着还在开",
        paragraphs: [
          "滤网一堵，盘管就缺风。盘管变得比该有的更冷、结冰、机器开始短循环。每个制冷小时里压缩机要跑更久，而系统里的油会离开它该在的地方。",
          "这些都不吭声。机器还在制冷 —— 只是每个月少一点 —— 而等到失效来临，账都算到「用久了」头上。",
          "这就是为什么每两到四周洗一次滤网，是您手边回报最高的保养动作，而且除了时间不花别的。",
        ],
      },
      {
        heading: "哪种维修反而该让您换机",
        paragraphs: [
          "有一条线，过了修就不划算了，值得说出来：当维修费超过「新机连同安装」的大约三分之一，而机器已经八年以上。",
          "老机换压缩机通常就越过这条线。十二年机的变频板也是 —— 板子贵，而机器其余部分并不会变年轻。",
          "没越线的：电容、风扇电机、热敏电阻、接水盘、较新机上的电路板。这些都值得做；而给一个坏电容报换机的公司，不是在诊断。",
        ],
      },
      {
        heading: "真正延长寿命的，按效果排序",
        paragraphs: [
          "第一是装对 —— 抽真空、按重量充注、喇叭口按扭矩拧紧。其他一切都在这之后，而且没一样能事后补救。",
          "然后是滤网习惯，因为频率高、又不花钱。然后是按您使用强度该有的间隔做保养。然后是发现漏点就修，而不是加气。然后是不开着窗开机 —— 那倒不算延寿建议，算省电建议。",
          "还有一条是这个气候特有的：能让室外机不泡在积水里、不暴晒就尽量做到。阴处的冷凝器更容易排热，而一台不用跟 40 度环境搏斗的压缩机，活得更久。",
        ],
      },
    {
      heading: "「快到头了」的信号，按「不理它要付什么」排序",
      paragraphs: [
        "不是每个症状都是判决书，但它们也不等重。按「放着不管会怎样」来排，这张单就从「担心清单」变成「决策表」。",
      ],
      table: {
        head: ["信号", "它意味着", "放着不管"],
        rows: [
          ["机壳或接水盘锈穿", "底盘已经完了，压缩机再好也没用", "水进墙，然后修天花"],
          ["压缩机电流偏高", "它正在坏，而且会把电闸一起带走", "跳闸变成火灾风险"],
          ["两年内第三次维修", "这台机器已经是每月支出", "您会付第四次和第五次"],
          ["一季漏两次气", "是没修的漏，不是「习惯性加气」", "低压运转把压缩机弄坏"],
          ["制冷还好，多了个声音", "轴承磨损或脚垫松了", "风机卡死，账单更大"],
          ["机壳发黄变脆", "日晒和年纪，只是外观", "没什么 —— 但它说明其他部分也老了"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["notCooling", "compressor"],
  },
faqs: {
  en: [
    {
      question: "How long does a split unit actually last in Malaysia?",
      answer: "There is no honest single number, and any page that prints one is guessing. What decides it is the drain staying clear, the coil being washed, the outdoor unit having airflow, and whether the unit is ever run with a blocked filter. A well-kept unit outlives a newer neglected one.",
    },
    {
      question: "Should I replace before it fails?",
      answer: "Only when a sign on the list above is already present — rust through the chassis, a compressor drawing high current, or a third repair in two years. Replacing a healthy eight-year-old unit because a calendar says so is spending money to feel organised.",
    },
    {
      question: "Does a wash extend life, or just comfort?",
      answer: "Both, and the life part is the less obvious one. A blocked coil raises the compressor current and its running temperature, which is exactly what shortens a compressor life. The comfort is what you notice; the years are what you do not.",
    },
    {
      question: "Does a more expensive unit really last longer in Malaysia's humidity?",
      answer:
        "Not by itself. Humidity attacks every brand equally; what separates them is how well the unit was installed and whether the coil was kept clean. A cheap unit serviced properly outlasts a premium one that never was.",
    },
    {
      question: "Is ten years a realistic expectation for a split unit?",
      answer:
        "For a well-maintained unit in a bedroom, yes. For a restaurant or a unit running ten hours a day, expect closer to six or seven before a major part fails.",
    },
  ],
  ms: [
    {
      question: "Berapa lama unit split sebenarnya bertahan di Malaysia?",
      answer: "Tiada satu angka yang jujur, dan mana-mana halaman yang mencetak satu angka sedang meneka. Yang menentukannya ialah saliran kekal jelas, gegelung dicuci, unit luaran mendapat aliran udara, dan sama ada unit pernah dijalankan dengan penapis tersumbat. Unit terjaga mengatasi unit lebih baharu yang diabaikan.",
    },
    {
      question: "Patutkah saya mengganti sebelum ia gagal?",
      answer: "Hanya apabila tanda dalam senarai di atas sudah ada — karat menembusi casis, kompressor menarik arus tinggi, atau pembaikan ketiga dalam dua tahun. Mengganti unit lapan tahun yang sihat kerana kalendar berkata begitu ialah membelanjakan wang untuk rasa teratur.",
    },
    {
      question: "Adakah cucian memanjangkan hayat, atau hanya keselesaan?",
      answer: "Kedua-duanya, dan bahagian hayat itu yang kurang jelas. Gegelung tersumbat menaikkan arus kompressor dan suhu operasinya, iaitu tepat apa yang memendekkan hayat kompressor. Keselesaan ialah apa yang anda perasan; tahun-tahunnya ialah apa yang anda tidak perasan.",
    },
    {
      question: "Adakah unit lebih mahal benar-benar tahan lebih lama dalam kelembapan Malaysia?",
      answer:
        "Bukan dengan sendirinya. Kelembapan menyerang setiap jenama sama rata; yang membezakan ialah sebaik mana unit dipasang dan sama ada gegelung dijaga bersih. Unit murah yang diservis betul mengatasi unit premium yang tidak pernah diservis.",
    },
    {
      question: "Adakah sepuluh tahun jangkaan realistik untuk unit split?",
      answer:
        "Untuk unit terjaga di bilik tidur, ya. Untuk restoran atau unit yang berjalan sepuluh jam sehari, jangkakan lebih dekat enam atau tujuh tahun sebelum bahagian utama gagal.",
    },
  ],
  zh: [
    {
      question: "马来西亚的分体机到底能用多久？",
      answer: "没有一个诚实的单一数字，任何印出一个数字的页面都在猜。决定它的是：排水是否一直通畅、盘管是否在洗、室外机有没有风、以及有没有人带着堵住的滤网在开机。养得好的旧机，会赢过被放着的新机。",
    },
    {
      question: "该不该在它坏之前就换？",
      answer: "只有上面那张表里的信号已经出现时才该 —— 机壳锈穿、压缩机电流偏高、两年内第三次维修。因为「日历说该换了」而换掉一台健康的八年机，是花钱买一种「有条理」的感觉。",
    },
    {
      question: "洗机是延长寿命，还是只是舒服？",
      answer: "两者都是，而「寿命」这半边不太明显。盘管堵住会推高压缩机电流和运转温度 —— 那正是缩短压缩机寿命的东西。舒服是您感觉得到的，那些年数是您感觉不到的。",
    },
    {
      question: "在马来西亚的湿度里，贵一点的机器真的更耐久吗？",
      answer:
        "不是自动的。湿度对每个品牌一视同仁；拉开差距的是装得好不好、翅片有没有保持干净。便宜机装对了、按时保养，会比从没保养过的高价机更耐用。",
    },
    {
      question: "分体机用十年是现实预期吗？",
      answer:
        "卧室里保养得好的机器，是。餐厅或一天跑十小时的机器，大件出问题前大概六年到七年。",
    },
  ],
},
};

export default post;
