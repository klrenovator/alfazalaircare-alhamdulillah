import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "chemical-wash-vs-basic-service",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Chemical wash or basic service? What each one actually cleans",
    ms: "Cuci kimia atau servis biasa? Apa yang sebenarnya dicuci setiap satu",
    zh: "化学清洗还是常规保养？两者到底各洗了什么",
  },
  excerpt: {
    en: "The RM 120 service and the RM 160 chemical wash are not the same job at two prices. Here is exactly where each one stops, so you can tell which one you are being quoted for.",
    ms: "Servis RM 120 dan cuci kimia RM 160 bukan kerja yang sama pada dua harga. Ini dengan tepat di mana setiap satu berhenti, supaya anda tahu yang mana satu disebut harga kepada anda.",
    zh: "RM 120 的保养和 RM 160 的化学清洗，不是同一件事的两个价钱。以下是两者各自停在哪儿，让您看得出对方报的是哪一项。",
  },
  date: "2026-12-01",
  differentiator: {
    en:
      "This page compares a normal service with a chemical wash. If your unit needs the next step up — the coil out and soaked — read the wash vs overhaul comparison instead.",
    ms:
      "Halaman ini membandingkan servis biasa dengan cuci kimia. Jika unit anda perlukan langkah seterusnya — gegelung dikeluarkan dan direndam — baca perbandingan cuci vs overhaul.",
    zh:
      "这页比较常规保养与化学清洗。如果要再往上一级 —— 把翅片拆出浸泡 —— 请看清洗与大修的对比那篇。",
  },
  readingMinutes: 7,
  image: {
    src: "/blog/chemical-wash-vs-basic-service.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A dirty air-cond filter in grey water next to a disassembled indoor unit with its coil exposed",
      ms: "Penapis aircond kotor dalam air kelabu di sebelah unit dalaman yang dibuka dengan gegelung terdedah",
      zh: "脏滤网泡在灰水里，旁边是拆开、盘管外露的室内机",
    },
  },
  body: {
    en: [
      {
        heading: "The price gap is about access, not effort",
        paragraphs: [
          "Most people assume a chemical wash is a more thorough version of a basic service — the same job done harder. It is not. The two jobs reach different parts of the machine because they start from different places.",
          "A basic service works on a unit that stays on the wall. A chemical wash dismantles the front of that unit — panel off, filters out, louvres removed — so the coil and the blower wheel are exposed and can be treated directly with chemical and rinsed at pressure.",
          "That single difference explains the price. It is not that the technician works harder for the wash; it is that he can physically reach things he cannot reach otherwise, and the setup to do it safely — sheeting, a drainage bag to catch the runoff, a shield so nothing enters the wall — takes time before any cleaning starts.",
        ],
      },
      {
        heading: "What a basic service actually covers",
        paragraphs: [
          "A basic service, done properly, is about an hour of work per wall unit and covers: filters removed and washed; blower housing brushed and vacuumed; the accessible face of the coil cleaned with a coil-safe product; drain pan and drain hose flushed under pressure; drain fall checked; supply and return air temperatures measured; gas pressure read against ambient; capacitor and running current checked; electrical terminals inspected for heat damage.",
          "Notice what is not on that list. The back of the coil. The inside of the blower wheel. Anything behind the casing. Those are the places where heavy biological growth lives in a fouled unit, and a basic service can spray toward them but cannot clean them.",
          "That is why a basic service restores performance on a unit that is dusty, and fails to restore it on a unit that is fouled. The dust was on the surfaces it can reach. The growth is not.",
        ]
      },
      {
        heading: "What a chemical wash adds",
        paragraphs: [
          "A chemical wash exposes the coil front and back and the blower wheel, applies a coil-safe chemical, lets it dwell, and rinses at controlled pressure with a shield and drainage bag in place. The runoff goes into a bag, not down your wall or onto your floor.",
          "It also cleans the parts that a service only wipes: the inside of the blower housing, the drain pan's interior surface, the trough under the coil where biofilm accumulates fastest because that is where condensate pools.",
          "The measurable difference is airflow. A fouled blower wheel can lose a third of its airflow while still sounding normal, because the dust coats every blade evenly and the wheel stays balanced. Only a wash — or an overhaul — gets that back. A service cannot, because the wheel is inside a housing.",
        ],
        table: {
          head: ["What it reaches", "Basic service", "Chemical wash"],
          rows: [
            ["Filters and visible surfaces", "Washed", "Washed"],
            ["Blower wheel", "Wiped where reachable", "Washed out of its housing"],
            ["Evaporator coil face", "Brushed, dry", "Chemically treated and rinsed"],
            ["Drain pan and drain line", "Flushed", "Flushed and treated"],
            ["Time on site, per unit", "45–60 minutes", "Two to three hours"],
          ],
        }
      },
      {
        heading: "Telling them apart when you are being quoted",
        paragraphs: [
          "Ask one question: does the price include dismantling the indoor unit's front panel and louvres? If yes, it is a wash. If the answer is that they will 'clean the coil through the grille' or 'spray it', you are buying a service at a wash price.",
          "The second question is what happens to the water. A wash produces litres of dirty runoff and requires a drainage bag or sheeting. If the quote does not mention it, either they are not doing a wash or they are planning to let it run down your wall.",
          "The third is duration. A genuine wash on a wall unit is roughly ninety minutes to two hours. A basic service is about an hour. A 'chemical wash' quoted at forty-five minutes is a service with a better name.",
        ],
      },
      {
        heading: "Which one you actually need",
        paragraphs: [
          "Use the filter test. Clean your filters, run the unit for half an hour, and see whether the airflow is acceptable and whether the smell is gone. If both are fine, you needed neither, and you should not let anyone sell you the bigger job.",
          "If airflow is fine but the unit smells, you need a wash. The growth is on the wet surfaces behind the filter — the coil and the blower — and a service will not remove it, though it will temporarily mask it with a cleaning product.",
          "If airflow is weak with clean filters, and the unit is more than three years old or has never had a deep clean, you may need an overhaul rather than a wash, because the blower wheel will be blocked behind the blades where no spray reaches. We will tell you which of the three you are looking at before we start, and the quotation will say which one it is for.",
        ],
      },
      {
        heading: "How often each one is due",
        paragraphs: [
          "For a bedroom unit running eight hours a night, a basic service every six months and a chemical wash roughly every twelve to eighteen months is a reasonable starting schedule. A unit in a kitchen, a ground-floor room facing a road, or a home with pets needs both more often — four months for the service, nine to twelve for the wash.",
          "A lightly used guest room needs far less than that, and paying for a wash on a unit that has run forty hours in a year is a waste of your money. We would rather tell you that than take the booking.",
          "The point of a schedule is to avoid the choice ever becoming urgent. Once a unit is fouled enough that you notice the smell or the weak airflow, you are no longer choosing between two maintenance options — you are choosing between a wash and a repair.",
        ],
      },
      {
        heading: "The three questions that stop you being oversold",
        paragraphs: [
          "Every upsell in this trade works the same way: describe work that genuinely needs doing, then attach it to a price for work that does not. A technician who opens with \"your coil is very dirty, you need a chemical wash\" before he has taken a panel off has not seen your coil. He has seen the front of it through a grille, which tells you almost nothing.",
          "The defence is to ask what he observed and where. \"Dirty\" is not an observation; \"the front face has biofilm and the blower has visible buildup on the blades\" is. If the second sentence is not available, neither is the price.",
          "The other two questions are price and warranty. A wash should carry its own warranty — if the smell returns within a stated period, they come back. If a company will not put a return period in writing for a deep clean, they are not confident their clean will hold, and you should price that doubt into the decision.",
        ],
      },
    ],
    ms: [
      {
        heading: "Jurang harga bukan tentang usaha, tetapi akses",
        paragraphs: [
          "Kebanyakan orang menganggap cucian kimia ialah versi lebih menyeluruh bagi servis biasa — kerja yang sama dilakukan lebih kuat. Ia bukan. Kedua-dua kerja itu sampai ke bahagian mesin yang berbeza kerana ia bermula dari tempat yang berbeza.",
          "Servis biasa bekerja pada unit yang kekal di dinding. Cucian kimia menanggalkan bahagian hadapan unit itu — panel dibuka, penapis dikeluarkan, louvre ditanggalkan — supaya gegelung dan roda blower terdedah dan boleh dirawat terus dengan bahan kimia serta dibilas pada tekanan.",
          "Perbezaan tunggal itulah yang menjelaskan harganya. Bukan kerana juruteknik bekerja lebih kuat untuk cucian itu; tetapi kerana dia secara fizikal boleh mencapai benda yang tidak dapat dicapai sebaliknya, dan persediaan untuk melakukannya dengan selamat — hamparan, beg saliran untuk menangkap air buangan, perisai supaya tiada yang masuk ke dinding — mengambil masa sebelum pembersihan bermula.",
        ],
      },
      {
        heading: "Apa yang sebenarnya diliputi servis biasa",
        paragraphs: [
          "Servis biasa, jika dilakukan dengan betul, ialah kira-kira sejam kerja setiap unit dinding dan meliputi: penapis ditanggalkan dan dibasuh; perumahan blower diberus dan divakum; muka gegelung yang boleh dicapai dicuci dengan produk selamat gegelung; dulang dan hos saliran dibilas di bawah tekanan; kecondongan saliran diperiksa; suhu udara masuk dan keluar diukur; tekanan gas dibaca berbanding persekitaran; kapasitor dan arus berjalan diperiksa; terminal elektrik diperiksa untuk kerosakan haba.",
          "Perhatikan apa yang tiada dalam senarai itu. Bahagian belakang gegelung. Bahagian dalam roda blower. Apa sahaja di belakang selongsong. Itulah tempat pertumbuhan biologi berat berada dalam unit yang kotor, dan servis biasa boleh menyembur ke arahnya tetapi tidak boleh mencucinya.",
          "Itulah sebabnya servis biasa memulihkan prestasi pada unit yang berdebu, dan gagal memulihkannya pada unit yang kotor. Habuk itu ada pada permukaan yang boleh dicapai. Pertumbuhan itu tidak.",
        ]
      },
      {
        heading: "Apa yang cucian kimia tambah",
        paragraphs: [
          "Cucian kimia mendedahkan gegelung depan dan belakang serta roda blower, menyapu bahan kimia selamat gegelung, membiarkannya bertindak, dan membilas pada tekanan terkawal dengan perisai dan beg saliran dipasang. Air buangan masuk ke beg, bukan ke dinding atau lantai anda.",
          "Ia juga mencuci bahagian yang hanya dilap oleh servis: bahagian dalam perumahan blower, permukaan dalam dulang saliran, dan alur di bawah gegelung tempat biofilm paling cepat terkumpul kerana di situlah kondensat bertakung.",
          "Perbezaan yang boleh diukur ialah aliran udara. Roda blower yang kotor boleh kehilangan satu pertiga aliran udaranya sambil bunyinya masih normal, kerana habuk menyaluti setiap bilah secara sekata dan roda kekal seimbang. Hanya cucian — atau overhaul — dapat memulihkannya. Servis tidak boleh, kerana roda itu di dalam selongsong.",
        ],
        table: {
          head: ["Apa yang disentuh", "Servis biasa", "Cuci kimia"],
          rows: [
            ["Penapis dan permukaan kelihatan", "Dicuci", "Dicuci"],
            ["Roda blower", "Dilap di tempat yang boleh dicapai", "Dicuci keluar dari rumahnya"],
            ["Muka gegelung penyejat", "Diberus, kering", "Dirawat kimia dan dibilas"],
            ["Dulang dan paip saliran", "Dibilas", "Dibilas dan dirawat"],
            ["Masa di tapak, seunit", "45–60 minit", "Dua hingga tiga jam"],
          ],
        }
      },
      {
        heading: "Membezakan keduanya ketika anda disebut harga",
        paragraphs: [
          "Tanya satu soalan: adakah harga itu termasuk menanggalkan panel hadapan dan louvre unit dalaman? Jika ya, ia cucian. Jika jawapannya mereka akan 'cuci gegelung melalui gril' atau 'sembur sahaja', anda sedang membeli servis pada harga cucian.",
          "Soalan kedua ialah apa yang berlaku kepada air. Cucian menghasilkan beberapa liter air kotor dan memerlukan beg saliran atau hamparan. Jika sebut harga tidak menyebutnya, sama ada mereka tidak melakukan cucian atau mereka merancang membiarkannya mengalir ke dinding anda.",
          "Ketiga ialah tempoh. Cucian tulen pada unit dinding kira-kira sembilan puluh minit hingga dua jam. Servis biasa kira-kira sejam. 'Cucian kimia' yang disebut harga empat puluh lima minit ialah servis dengan nama yang lebih bagus.",
        ],
      },
      {
        heading: "Yang mana sebenarnya anda perlukan",
        paragraphs: [
          "Gunakan ujian penapis. Cuci penapis anda, jalankan unit selama setengah jam, dan lihat sama ada aliran udara memuaskan dan sama ada bau hilang. Jika kedua-duanya baik, anda tidak perlukan mana-mana satu, dan anda tidak patut membiarkan sesiapa menjual kerja lebih besar kepada anda.",
          "Jika aliran udara baik tetapi unit berbau, anda perlukan cucian. Pertumbuhan itu berada pada permukaan basah di belakang penapis — gegelung dan blower — dan servis tidak akan membuangnya, walaupun ia akan menutupnya sementara dengan produk pencuci.",
          "Jika aliran udara lemah dengan penapis bersih, dan unit berusia lebih tiga tahun atau tidak pernah dicuci mendalam, anda mungkin perlukan overhaul dan bukan cucian, kerana roda blower akan tersumbat di belakang bilah tempat semburan tidak sampai. Kami akan beritahu yang mana satu antara ketiga-tiganya sebelum bermula, dan sebut harga akan menyatakan untuk yang mana.",
        ],
      },
      {
        heading: "Berapa kerap setiap satu perlu dibuat",
        paragraphs: [
          "Untuk unit bilik tidur yang beroperasi lapan jam semalam, servis biasa setiap enam bulan dan cucian kimia kira-kira setiap dua belas hingga lapan belas bulan ialah jadual permulaan yang wajar. Unit di dapur, bilik tingkat bawah menghadap jalan, atau rumah dengan haiwan peliharaan memerlukan kedua-duanya lebih kerap — empat bulan untuk servis, sembilan hingga dua belas untuk cucian.",
          "Bilik tetamu yang jarang digunakan memerlukan jauh lebih kurang, dan membayar cucian untuk unit yang beroperasi empat puluh jam setahun ialah pembaziran wang anda. Kami lebih rela memberitahu anda begitu daripada mengambil tempahan itu.",
          "Tujuan jadual ialah supaya pilihan itu tidak pernah menjadi mendesak. Sebaik sahaja unit cukup kotor sehingga anda perasan bau atau aliran udara lemah, anda bukan lagi memilih antara dua pilihan penyelenggaraan — anda memilih antara cucian dan pembaikan.",
        ],
      },
      {
        heading: "Tiga soalan yang menghalang anda dijual berlebihan",
        paragraphs: [
          "Setiap jualan tambahan dalam bidang ini berfungsi dengan cara yang sama: terangkan kerja yang memang perlu dibuat, kemudian lekatkan harga untuk kerja yang tidak perlu. Juruteknik yang memulakan dengan \"gegelung anda sangat kotor, anda perlukan cucian kimia\" sebelum dia membuka panel belum melihat gegelung anda. Dia melihat bahagian hadapannya melalui gril, yang memberitahu anda hampir tiada apa-apa.",
          "Pertahanannya ialah bertanya apa yang dia perhatikan dan di mana. \"Kotor\" bukan pemerhatian; \"muka depan ada biofilm dan blower ada timbunan kelihatan pada bilah\" ialah pemerhatian. Jika ayat kedua tiada, harga itu juga tiada asasnya.",
          "Dua soalan lain ialah harga dan jaminan. Cucian patut membawa jaminannya sendiri — jika bau kembali dalam tempoh yang dinyatakan, mereka datang semula. Jika sesebuah syarikat tidak mahu meletakkan tempoh pulangan secara bertulis untuk cucian mendalam, mereka tidak yakin cucian itu akan bertahan, dan anda patut mengambil kira keraguan itu dalam keputusan.",
        ],
      },
    ],
    zh: [
      {
        heading: "价格差来自「够不够得着」，不是「更费劲」",
        paragraphs: [
          "大多数人以为化学清洗就是加强版的常规保养 —— 同一件事做得更狠。并不是。两项工作触及的是机器上不同的部位，因为它们的起点不同。",
          "常规保养是在机器还挂在墙上的状态下做。化学清洗则拆开前面板 —— 开面板、取滤网、拆导风板 —— 让盘管和风轮露出来，可以直接用药剂处理并带压冲洗。",
          "这一个差别就解释了价格。不是技师为清洗更卖力，而是他物理上能够到平时够不着的地方；而为了安全地做到这一点所做的准备 —— 铺地布、装集水袋接住污水、加挡水罩避免水进墙 —— 在开始洗之前就要花时间。",
        ],
      },
      {
        heading: "常规保养实际包含什么",
        paragraphs: [
          "一次做对的常规保养，每台壁挂机大约一小时，包含：拆下并清洗滤网；刷洗并吸净风轮腔体；用对盘管安全的产品清洗可触及的盘管表面；带压冲洗接水盘与排水软管；检查排水坡度；测量送风与回风温度；对照环境温度读取冷媒压力；检查电容与运行电流；检查电气端子有无过热损伤。",
          "注意其中没有什么：盘管背面、风轮内部、外壳后面的一切。而这些正是脏机器上厚重生物膜所在的位置 —— 常规保养能朝那里喷，但洗不掉。",
          "这就是为什么常规保养能让积灰的机器恢复性能，却对糊死的机器无效。灰在它够得着的表面上；生物膜不在。",
        ]
      },
      {
        heading: "化学清洗多做了什么",
        paragraphs: [
          "化学清洗把盘管正反面和风轮露出来，涂上对盘管安全的药剂、静置，然后加挡水罩与集水袋在受控压力下冲洗。污水进袋子，不会顺着您的墙或流到地上。",
          "它还清洗了常规保养只能擦一擦的部分：风轮腔体内壁、接水盘内表面、以及盘管下方那道槽 —— 冷凝水在那里积存，所以生物膜长得最快。",
          "可测量的差别是风量。脏风轮可以掉三分之一的送风量，声音却仍然正常，因为灰是均匀糊在每片扇叶上的，风轮保持平衡。只有清洗 —— 或大修 —— 才能把它拿回来。常规保养做不到，因为风轮在腔体里。",
        ],
        table: {
          head: ["触及的部位", "常规保养", "化学清洗"],
          rows: [
            ["滤网与可见表面", "清洗", "清洗"],
            ["风轮", "能擦到的位置擦拭", "拆出外壳彻底清洗"],
            ["蒸发器翅片", "干刷", "化学处理并冲洗"],
            ["接水盘与排水管", "疏通冲洗", "疏通冲洗并处理"],
            ["每台现场时间", "45–60 分钟", "两到三小时"],
          ],
        }
      },
      {
        heading: "被报价时怎么分辨两者",
        paragraphs: [
          "问一个问题：这个价包不包含拆下室内机的前面板和导风板？包，就是清洗。如果对方的答案是「从格栅伸进去洗盘管」或「喷一下」，那您是在用清洗的价钱买保养。",
          "第二个问题是水去哪儿了。清洗会产生好几升脏水，需要集水袋或防水布。如果报价里没提，要么他们不做清洗，要么他们打算让水顺着您的墙流。",
          "第三个是时长。壁挂机一次真正的清洗大约九十分钟到两小时。常规保养约一小时。报价四十五分钟的「化学清洗」，就是改了个好名字的保养。",
        ],
      },
      {
        heading: "您到底需要哪一种",
        paragraphs: [
          "用滤网测试。洗净滤网，让机器跑半小时，看风量够不够、味道还在不在。两样都正常，您两种都不需要，别让人卖您更大的活。",
          "风量正常但有味道，您需要清洗。生物膜长在滤网后面那些潮湿的表面上 —— 盘管和风轮 —— 常规保养除不掉，只会用清洁剂暂时盖住。",
          "滤网干净但风量弱，而机器已经三年以上、或者从没深洗过，您可能需要的是大修而不是清洗，因为风轮会在扇叶背面堵死，喷不到。开工前我们会告诉您面对的是三者中的哪一种，报价单上也会写明报的是哪一项。",
        ],
      },
      {
        heading: "两者各自多久做一次",
        paragraphs: [
          "对每晚运转八小时的卧室机，常规保养每半年一次、化学清洗大约每十二到十八个月一次，是合理的起始周期。厨房里的机器、底层临街的房间、或养宠物的家庭，两项都要更频繁 —— 保养四个月，清洗九到十二个月。",
          "一年只开四十小时的客房需要得少得多，给这种机器做清洗是浪费您的钱。我们宁愿这么告诉您，也不接这单。",
          "排期的意义在于让这个选择永远不会变得紧急。一旦机器脏到您闻得到味道、感觉出风变弱，您面对的就不再是两个保养选项之间的选择，而是清洗和维修之间的选择。",
        ],
      },
      {
        heading: "三个问题，防止您被卖贵",
        paragraphs: [
          "这个行业里每一次加价推销都用同一套办法：描述一件确实需要做的事，然后给它配上一个「不需要做的事」的价钱。技师在还没拆开面板之前就开口「您的盘管很脏，需要化学清洗」—— 他并没有看过您的盘管。他透过格栅看到了正面，那几乎什么都说明不了。",
          "防守的办法是问他看到了什么、在哪儿看到的。「很脏」不是观察；「正面有生物膜，风轮叶片上有可见积垢」才是观察。如果他说不出第二句，那个报价也就没有依据。",
          "另外两个问题是价钱和保修。清洗应该带自己的保修 —— 味道在约定期间内回来就免费返工。如果一家公司不愿意为深度清洗写下返工期限，说明他们自己也没把握这次能洗干净，而这个疑点您应该算进决定里。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["badSmell", "weakAirflow"],
  },
faqs: {
  en: [
    {
      question: "Is a chemical wash always better than a basic service?",
      answer: "No. A basic service — filter, casing, drain flush and a coil rinse — is the right answer for a unit washed within the last year that has no smell and no airflow loss. A chemical wash earns its price when the blower or the back of the coil has a film that water alone will not lift.",
    },
    {
      question: "Can I tell from the price which one I am being quoted?",
      answer: "Not reliably. The access is what changes the price, and the same words are used for two different jobs. Ask what happens to the blower wheel and whether the drain is flushed from the outlet; the answer tells you which job you are buying.",
    },
    {
      question: "How often does a unit need the chemical wash rather than the basic one?",
      answer: "On most Malaysian homes, once a year for the home wash and a basic rinse in between if the unit runs hard. A unit near a road or a site, or one that smells within months of a wash, tends to need the deeper job each time.",
    },
    {
      question: "How do I know which one my unit needs right now?",
      answer:
        "Look at the coil through the grille and listen at start-up. Grey felt across the fins, a musty smell or weak airflow that a filter wash did not fix means a chemical wash. Clogged filters and a dirty pan mean a basic service.",
    },
    {
      question: "Can a basic service be enough for a unit in a rented room?",
      answer:
        "Often yes, if the unit is a few years old and the room is not humid. The honest test is quarterly: if the smell returns before the next visit, the unit has moved past a basic service.",
    },
  ],
  ms: [
    {
      question: "Adakah cucian kimia selalu lebih baik daripada servis asas?",
      answer: "Tidak. Servis asas — penapis, selongsong, kumbahan saliran dan bilasan gegelung — ialah jawapan betul untuk unit yang dicuci dalam tahun lepas tanpa bau dan tanpa kehilangan aliran udara. Cucian kimia berbaloi apabila blower atau belakang gegelung ada filem yang air sahaja tidak dapat angkat.",
    },
    {
      question: "Bolehkah saya tahu daripada harga yang mana satu sedang disebut?",
      answer: "Tidak boleh dipercayai. Akses itulah yang mengubah harga, dan perkataan yang sama digunakan untuk dua kerja berbeza. Tanya apa yang berlaku pada roda blower dan sama ada saliran dikumbah dari alur keluar; jawapannya memberitahu kerja mana yang anda beli.",
    },
    {
      question: "Berapa kerap unit perlukan cucian kimia dan bukan yang asas?",
      answer: "Pada kebanyakan rumah di Malaysia, sekali setahun untuk cucian rumah dan bilasan asas di antaranya jika unit berjalan kuat. Unit berhampiran jalan atau tapak, atau yang berbau dalam beberapa bulan selepas cucian, cenderung perlukan kerja lebih mendalam setiap kali.",
    },
    {
      question: "Bagaimana saya tahu unit saya perlukan yang mana sekarang?",
      answer:
        "Lihat gegelung melalui gril dan dengar ketika mula. Habuk kelabu pada sirip, bau hapak atau aliran lemah yang tidak hilang selepas cuci penapis bermakna cuci kimia. Penapis tersumbat dan dulang kotor bermakna servis biasa.",
    },
    {
      question: "Cukupkah servis biasa untuk unit di bilik sewa?",
      answer:
        "Selalunya ya, jika unit berusia beberapa tahun dan bilik tidak lembap. Ujian jujurnya setiap suku tahun: jika bau kembali sebelum lawatan seterusnya, unit sudah melepasi servis biasa.",
    },
  ],
  zh: [
    {
      question: "化学清洗一定比基本保养好吗？",
      answer: "不一定。基本保养 —— 滤网、机壳、疏通排水、冲盘管 —— 对一年内洗过、不臭、风量没掉的机器就是正确选择。当风轮或盘管背面结了一层「光用水带不走」的膜，化学清洗才对得起它的价。",
    },
    {
      question: "从价格能看出报的是哪一种吗？",
      answer: "不可靠。价格差别来自「够不够得着」，而同一个词被用在两件不同的活上。问风轮怎么处理、排水是否从出口疏通 —— 答案会告诉您买的是哪一件。",
    },
    {
      question: "多久需要化学清洗，而不是基本保养？",
      answer: "马来西亚多数家庭：一年一次化学清洗，中间加一次基本冲洗（如果开得凶）。靠马路或工地的、或者洗完几个月又有味道的，往往每次都该做深的那一件。",
    },
    {
      question: "怎么知道机器现在该做哪一种？",
      answer:
        "从格栅看翅片，开机时听。翅片上糊着灰毡、有霉味、或洗过滤网后风还是弱，就是化学清洗。滤网堵、接水盘脏，常规保养就够。",
    },
    {
      question: "出租房的机器做常规保养够吗？",
      answer:
        "机器只用了几年、房间也不潮的话，通常够。诚实的判断是按季度看：下一次上门之前味道就回来了，说明它已经超出常规保养的范围。",
    },
  ],
},
};

export default post;
