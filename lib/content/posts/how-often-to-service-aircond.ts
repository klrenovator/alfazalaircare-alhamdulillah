import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "how-often-to-service-aircond",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "How often should you service an air-cond in Malaysia? A schedule, not a slogan",
    ms: "Berapa kerap aircond perlu diservis di Malaysia? Jadual, bukan slogan",
    zh: "在马来西亚，空调该多久保养一次？要排期，不要口号",
  },
  excerpt: {
    en: "\"Every three months\" and \"once a year\" are both wrong. The right interval depends on four things you can count yourself.",
    ms: "\"Setiap tiga bulan\" dan \"setahun sekali\" kedua-duanya salah. Selang yang betul bergantung pada empat perkara yang anda boleh kira sendiri.",
    zh: "「三个月一次」和「一年一次」都不对。正确的间隔取决于四件您自己数得清的事。",
  },
  date: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/how-often-to-service-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A wall calendar with a red marker beside a clean air-cond filter and a service logbook",
      ms: "Kalendar dinding dengan penanda merah di sebelah penapis aircond bersih dan buku log servis",
      zh: "挂历和红笔，旁边是洗净的滤网与一本保养记录簿",
    },
  },
  body: {
    en: [
      {
        heading: "Why the usual answers are all wrong",
        paragraphs: [
          "\"Every three months\" comes from commercial kitchens. \"Once a year\" comes from temperate countries where a unit runs for eight weeks of summer. Neither describes a bedroom in Kuala Lumpur that runs eight hours a night, every night, at eighty percent humidity.",
          "The honest answer is that the interval is a function of load. Four variables drive it, and you can estimate all four without instruments: how many hours a day the unit runs, how dusty the air is where you live, whether anyone smokes or cooks beside it, and how old it is. Get those roughly right and the schedule falls out.",
          "There is also a hard floor and a hard ceiling. Below four months you are paying for cleaning that has not accumulated yet. Above twelve months you are waiting for a problem, not preventing one.",
        ],
      },
      {
        heading: "The four variables, in order of effect",
        paragraphs: [
          "Run hours first. A unit that runs two hours a day accumulates roughly a quarter of what one running eight hours accumulates. This single factor outweighs the rest combined.",
          "Dust second. A ground-floor unit facing a road, a house next to active construction, or anything within a kilometre of earthworks loads about twice as fast. So does a home with pets or a smoker, and so does a unit whose condenser sits low where road dust settles.",
          "Cooking third. An indoor unit within a few metres of a kitchen — especially an open kitchen — pulls grease into the coil, and grease binds dust into a film that does not rinse away. That is a different cleaning job on a different interval, not a wash more often.",
          "Age last, and it is overrated as a factor. A ten-year-old unit that has been serviced properly is cleaner than a two-year-old one that has not.",
        ],
      },
      {
        heading: "The schedule that follows from that",
        paragraphs: [
          "Bedroom, eight hours a night, ordinary residential area: every six months. This is the most common household case and six months is right for it.",
          "Living room used evenings and weekends: every six to nine months, because the run hours are lower than the bedroom's even though the room is larger.",
          "Ground floor facing a road, a home with pets or a smoker, or a unit near active construction: every four months. Do not wait for a symptom.",
          "Shop-lot above a restaurant, salon or tuition centre: every three to four months, and the coil will still need a solvent clean rather than a rinse.",
          "Commercial unit running ten to twelve hours a day: quarterly, minimum, with a written per-unit record because you will need it to plan replacements.",
          "And the filter, separately: every two to four weeks, by you, not by anyone you pay.",
        ],
      },
      {
        heading: "The signs that say the schedule is already behind",
        paragraphs: [
          "Airflow weaker than you remember at the same fan setting. A smell on first start-up that fades after ten minutes. Water marks on the wall below the indoor unit. The unit taking longer to reach temperature than it did last year. A faint rattle that was not there before.",
          "Any one of these means the interval you are on is not working, regardless of what the calendar says. Two or more means the coil has probably gone past what a basic service reaches and you are looking at a chemical wash instead.",
          "One caution: do not use \"it still gets cold\" as your only measure. Cooling performance degrades slowly and people adapt to it without noticing, which is why so many units are serviced only after they have stopped cooling at all — by which point the compressor has been working harder for months.",
        ],
      },
      {
        heading: "What changes the answer for a rented property",
        paragraphs: [
          "In a tenanted unit nobody owns the decision. The tenant does not want to pay for maintenance on a property they will leave; the landlord does not want to pay for a property they do not live in. The result is that nothing happens until the unit fails, and then it is an emergency with a bigger bill and an unhappy tenant.",
          "The workable answer is to make it contractual: one service every six months, recorded, with the invoice going to the landlord and the access arranged by the tenant. That sentence in a tenancy agreement costs less than any single repair it prevents.",
          "If you are a tenant moving into a unit with an air-cond, ask when it was last serviced and get the answer in writing. If there is no record, assume eighteen months and budget for a chemical wash in your first month — before the smell arrives and you are blamed for it.",
        ],
      },
      {
        heading: "Why we do not sell a fixed annual plan in all cases",
        paragraphs: [
          "The tempting model in this trade is a fixed annual contract with a fixed number of visits, because it is easy to sell. It is also frequently wrong: it under-services a hard-working shop-lot unit and over-services a guest-room unit that runs twice a week.",
          "Our default is the interval above, adjusted after the first visit. The first service tells us more than any estimate: how much has accumulated on the coil, whether the drain has biofilm, what the blower housing looks like. That is when the next date is set, and it is set from evidence rather than from a brochure.",
          "If a company quotes you a fixed schedule before looking at the machine, they are guessing. It may be a good guess. It is still a guess.",
        ],
      },
    {
      heading: "The interval, by how the room is actually used",
      paragraphs: [
        "The honest answer is a range, and the range narrows once you describe the room rather than the machine. These are the intervals we work to, before any adjustment for dust, pets or a building site next door.",
      ],
      table: {
        head: ["Where the unit is", "How it is used", "Interval"],
        rows: [
          ["Bedroom", "Eight hours a night, most nights", "Once a year"],
          ["Living room", "Twelve hours a day, doors opening", "Twice a year"],
          ["Office floor", "Ten hours a day, weekdays", "Every three to six months"],
          ["Shop or restaurant", "All day, heavy foot traffic", "Every three to four months"],
          ["Short-stay unit", "Guests changing weekly", "Twice a year, filters by the cleaner"],
          ["Spare room", "A few hours a week", "Every twelve to eighteen months"],
          ["Near a site or a main road", "Any of the above", "Shorten by half"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Mengapa jawapan biasa semuanya salah",
        paragraphs: [
          "\"Setiap tiga bulan\" datang dari dapur komersial. \"Setahun sekali\" datang dari negara sederhana yang unitnya beroperasi lapan minggu musim panas. Kedua-duanya tidak menggambarkan bilik tidur di Kuala Lumpur yang beroperasi lapan jam semalam, setiap malam, pada kelembapan lapan puluh peratus.",
          "Jawapan jujurnya ialah selang itu ialah fungsi beban. Empat pemboleh ubah menentukannya, dan anda boleh menganggarkan kesemuanya tanpa alat: berapa jam sehari unit beroperasi, betapa berhabuknya udara di tempat anda, sama ada sesiapa merokok atau memasak di sebelahnya, dan berapa usianya. Betulkan yang itu dan jadualnya mengikut.",
          "Ada juga lantai dan siling yang keras. Di bawah empat bulan anda membayar untuk cucian yang belum terkumpul lagi. Melebihi dua belas bulan anda menunggu masalah, bukan menghalangnya.",
        ],
      },
      {
        heading: "Empat pemboleh ubah, mengikut kesan",
        paragraphs: [
          "Jam operasi dahulu. Unit yang beroperasi dua jam sehari mengumpul kira-kira satu perempat daripada apa yang dikumpul oleh yang beroperasi lapan jam. Faktor tunggal ini melebihi yang lain digabungkan.",
          "Habuk kedua. Unit tingkat bawah menghadap jalan, rumah bersebelahan pembinaan aktif, atau apa-apa dalam satu kilometer dari kerja tanah menerima beban kira-kira dua kali lebih cepat. Begitu juga rumah dengan haiwan peliharaan atau perokok, dan unit yang kondensernya rendah di tempat habuk jalan mendap.",
          "Memasak ketiga. Unit dalaman dalam beberapa meter dari dapur — terutamanya dapur terbuka — menarik gris ke dalam gegelung, dan gris mengikat habuk menjadi filem yang tidak hilang dibilas. Itu kerja cucian berbeza pada selang berbeza, bukan cucian lebih kerap.",
          "Usia terakhir, dan ia dinilai terlalu tinggi sebagai faktor. Unit berusia sepuluh tahun yang diservis dengan betul lebih bersih daripada unit dua tahun yang tidak.",
        ],
      },
      {
        heading: "Jadual yang timbul daripadanya",
        paragraphs: [
          "Bilik tidur, lapan jam semalam, kawasan kediaman biasa: setiap enam bulan. Ini kes isi rumah paling biasa dan enam bulan tepat untuknya.",
          "Ruang tamu digunakan petang dan hujung minggu: setiap enam hingga sembilan bulan, kerana jam operasinya lebih rendah daripada bilik tidur walaupun biliknya lebih besar.",
          "Tingkat bawah menghadap jalan, rumah dengan haiwan peliharaan atau perokok, atau unit berhampiran pembinaan aktif: setiap empat bulan. Jangan tunggu gejala.",
          "Kedai di atas restoran, salon atau pusat tuisyen: setiap tiga hingga empat bulan, dan gegelung tetap memerlukan cucian berpelarut dan bukan bilasan.",
          "Unit komersial beroperasi sepuluh hingga dua belas jam sehari: setiap suku tahun, minimum, dengan rekod bertulis setiap unit kerana anda akan memerlukannya untuk merancang penggantian.",
          "Dan penapis, berasingan: setiap dua hingga empat minggu, oleh anda, bukan oleh sesiapa yang anda bayar.",
        ],
      },
      {
        heading: "Tanda-tanda bahawa jadual sudah ketinggalan",
        paragraphs: [
          "Aliran udara lebih lemah daripada yang anda ingat pada tetapan kipas yang sama. Bau pada permulaan pertama yang hilang selepas sepuluh minit. Kesan air pada dinding di bawah unit dalaman. Unit mengambil masa lebih lama untuk mencapai suhu berbanding tahun lepas. Bunyi berdetar halus yang tidak ada sebelumnya.",
          "Mana-mana satu daripadanya bermakna selang yang anda ikuti tidak berkesan, tanpa mengira apa kata kalendar. Dua atau lebih bermakna gegelung mungkin sudah melepasi apa yang dicapai servis biasa dan anda sedang melihat cucian kimia.",
          "Satu amaran: jangan jadikan \"ia masih sejuk\" sebagai satu-satunya ukuran. Prestasi penyejukan merosot perlahan-lahan dan orang menyesuaikan diri tanpanya, itulah sebabnya begitu banyak unit hanya diservis selepas ia berhenti menyejukkan sama sekali — pada masa itu kompressor sudah bekerja lebih keras selama berbulan-bulan.",
        ],
      },
      {
        heading: "Apa yang mengubah jawapan untuk hartanah sewa",
        paragraphs: [
          "Dalam unit sewa tiada siapa memiliki keputusannya. Penyewa tidak mahu membayar penyelenggaraan hartanah yang akan ditinggalkannya; tuan rumah tidak mahu membayar hartanah yang tidak didiaminya. Hasilnya tiada apa berlaku sehingga unit gagal, dan kemudian ia kecemasan dengan bil lebih besar dan penyewa tidak puas hati.",
          "Jawapan yang boleh dilaksanakan ialah menjadikannya kontrak: satu servis setiap enam bulan, direkodkan, dengan invois kepada tuan rumah dan akses diatur oleh penyewa. Ayat itu dalam perjanjian sewa berharga kurang daripada mana-mana pembaikan yang dihalangnya.",
          "Jika anda penyewa yang berpindah ke unit dengan aircond, tanya bila ia terakhir diservis dan dapatkan jawapan secara bertulis. Jika tiada rekod, anggap lapan belas bulan dan bajetkan cucian kimia pada bulan pertama — sebelum bau tiba dan anda dipersalahkan.",
        ],
      },
      {
        heading: "Mengapa kami tidak menjual pelan tahunan tetap dalam semua kes",
        paragraphs: [
          "Model yang menggiurkan dalam bidang ini ialah kontrak tahunan tetap dengan bilangan lawatan tetap, kerana ia mudah dijual. Ia juga kerap salah: ia kurang servis untuk unit kedai yang bekerja keras dan lebih servis untuk unit bilik tetamu yang beroperasi dua kali seminggu.",
          "Lalai kami ialah selang di atas, dilaraskan selepas lawatan pertama. Servis pertama memberitahu kami lebih daripada mana-mana anggaran: berapa banyak terkumpul pada gegelung, sama ada saliran ada biofilm, bagaimana rupa perumahan blower. Di situlah tarikh seterusnya ditetapkan, dan ia ditetapkan daripada bukti dan bukan risalah.",
          "Jika sesebuah syarikat menyebut jadual tetap kepada anda sebelum melihat mesin, mereka meneka. Ia mungkin tekaan yang baik. Ia tetap tekaan.",
        ],
      },
    {
      heading: "Selang, mengikut bagaimana bilik itu benar-benar digunakan",
      paragraphs: [
        "Jawapan jujurnya ialah julat, dan julat itu menyempit setelah anda menerangkan bilik dan bukan mesin. Ini selang yang kami gunakan, sebelum sebarang pelarasan untuk habuk, binatang peliharaan atau tapak pembinaan di sebelah.",
      ],
      table: {
        head: ["Di mana unit itu", "Bagaimana ia digunakan", "Selang"],
        rows: [
          ["Bilik tidur", "Lapan jam semalam, kebanyakan malam", "Setahun sekali"],
          ["Ruang tamu", "Dua belas jam sehari, pintu dibuka", "Dua kali setahun"],
          ["Lantai pejabat", "Sepuluh jam sehari, hari bekerja", "Setiap tiga hingga enam bulan"],
          ["Kedai atau restoran", "Sepanjang hari, lalu lintas padat", "Setiap tiga hingga empat bulan"],
          ["Unit penginapan jangka pendek", "Tetamu bertukar setiap minggu", "Dua kali setahun, penapis oleh pembersih"],
          ["Bilik simpanan", "Beberapa jam seminggu", "Setiap dua belas hingga lapan belas bulan"],
          ["Berhampiran tapak atau jalan utama", "Mana-mana di atas", "Pendekkan separuh"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "为什么常见的答案都是错的",
        paragraphs: [
          "「三个月一次」来自商用厨房。「一年一次」来自温带国家 —— 那里的机器一年只跑八个星期的夏天。两者都没有描述一间在吉隆坡、每晚跑八小时、湿度八成、连跑一整年的卧室。",
          "老实的答案是：间隔是负荷的函数。有四个变量决定它，而且您不用仪器就能全部估出来 —— 一天跑几小时、您住的地方空气有多脏、旁边有没有人抽烟或炒菜、机器多老。把这四个弄对了，排期自己就出来了。",
          "还有一条下限和一条上限。短于四个月，您是在为还没积起来的污垢付钱。长于十二个月，您不是在预防问题，而是在等它发生。",
        ],
      },
      {
        heading: "四个变量，按影响排序",
        paragraphs: [
          "先说运行小时。一天跑两小时的机器，积垢大约是一天跑八小时的四分之一。这一个因素比其余三个加起来还重。",
          "第二是灰尘。临街的底层单位、旁边在施工的房子、或者一公里内有土方工程的，积垢速度大约翻倍。有宠物、有人抽烟的家也一样；冷凝器装得低、路边灰尘沉降得到的地方也一样。",
          "第三是烹饪。离厨房只有几米的室内机 —— 尤其是开放式厨房 —— 会把油垢吸进盘管，而油垢把灰尘粘成一层冲不掉的膜。那是另一种清洗、另一种间隔，不是「洗得更勤」。",
          "最后才是机龄，而它作为因素被高估了。一台保养得当的十年老机，比一台没人管的两年新机更干净。",
        ],
      },
      {
        heading: "由此得出的排期",
        paragraphs: [
          "卧室、每晚八小时、普通住宅区：六个月一次。这是最常见的家庭情况，六个月对它是对的。",
          "只在晚上和周末用的客厅：六到九个月一次，因为哪怕房间更大，运行小时比卧室少。",
          "临街底层、家有宠物或抽烟的人、或机器紧邻在建工地：四个月一次。别等症状。",
          "餐厅、美容院或补习中心楼上的店屋：三到四个月一次，而且盘管仍然需要溶剂清洗，不是冲一遍。",
          "一天跑十到十二小时的商用机：最低一季一次，并且要逐台书面记录 —— 因为您规划换机时会需要它。",
          "还有滤网，分开算：两到四周一次，您自己做，不是付钱让人做。",
        ],
      },
      {
        heading: "说明排期已经落后的迹象",
        paragraphs: [
          "同样的风速档，风量比您记忆里弱了。刚开机有一股味道，十分钟后散去。室内机下方墙面有水渍。达到设定温度比去年慢。多了一丝从前没有的轻响。",
          "任何一条都说明您现在跟的间隔不管用了，日历怎么说都不重要。两条以上，盘管大概已经超出常规保养能触及的范围，您面对的是化学清洗而不是普通保养。",
          "一句提醒：别把「它还凉」当成唯一的尺子。制冷能力是慢慢退的，而人会不知不觉地适应 —— 这就是为什么那么多机器，是等到完全不冷了才第一次被保养，而那时压缩机已经多干了几个月。",
        ],
      },
      {
        heading: "出租房为什么答案不一样",
        paragraphs: [
          "租来的单位里，没人拥有这个决定。租客不想为将要离开的房子付保养费；房东不想为一个自己不住的房子付钱。结果是没人动，直到机器坏掉 —— 然后变成一次更贵的急修，和一个不开心的租客。",
          "可行的答案是把它写进合同：每六个月一次保养、留记录、发票开给房东、进出由租客安排。租约里这一句话，比它能避免的任何一次维修都便宜。",
          "如果您是搬进带空调单位的租客，问一句上次保养是什么时候，并且要书面回答。如果没有记录，就按十八个月算，并在第一个月预算一次化学清洗 —— 在味道出现、而您被责怪之前。",
        ],
      },
      {
        heading: "为什么我们不总是卖固定年费方案",
        paragraphs: [
          "这个行业里诱人的模式是「固定年费 + 固定次数上门」，因为好卖。它也经常是错的：对一个辛苦干活的店屋机组来说它保养不足，对一台一周只开两次的客房机来说它保养过度。",
          "我们的默认做法是上面那套间隔，第一次上门之后再调整。第一次保养告诉我们的比任何估算都多：盘管上积了多少、排水里有没有生物膜、风轮腔体长什么样。下一次的日期就在那时定下 —— 依据的是证据，不是宣传单。",
          "如果一家公司还没看机器就给您一个固定排期，他们是在猜。那可能是个好猜测。但它仍然是猜。",
        ],
      },
    {
      heading: "按房间真正怎么用来定间隔",
      paragraphs: [
        "诚实的答案是「一个范围」，而这个范围在您描述房间、而不是描述机器之后会收窄。下面是我们实际照着的间隔，还没算上灰尘、宠物或隔壁工地要做的调整。",
      ],
      table: {
        head: ["机器在哪里", "怎么用", "间隔"],
        rows: [
          ["卧室", "每晚八小时，多数晚上", "一年一次"],
          ["客厅", "每天十二小时，门开开关关", "一年两次"],
          ["办公室楼层", "工作日每天十小时", "每三到六个月"],
          ["店铺或餐厅", "整天，人流密集", "每三到四个月"],
          ["短租单位", "每周换客人", "一年两次，滤网由清洁员洗"],
          ["客房", "每周几小时", "每十二到十八个月"],
          ["靠工地或大马路", "以上任何一种", "间隔减半"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["servicing", "maintenance"],
    problems: ["weakAirflow", "badSmell"],
  },
faqs: {
  en: [
    {
      question: "Is twice a year too much for a bedroom unit?",
      answer: "If the room is closed, the filter is rinsed monthly and nobody smokes in it, twice a year is more than the unit needs. The coat is what matters: a wash is only worth it when the coil has a film, and on a well-kept bedroom that takes about a year.",
    },
    {
      question: "Does servicing more often make the unit last longer?",
      answer: "Up to a point, and then it stops. Cleaning a clean coil does not extend anything, and every time a casing is opened there is a small chance of a clip broken or a wire disturbed. The gain is in removing the film, not in the frequency itself.",
    },
    {
      question: "What if I skip a year entirely?",
      answer: "On a bedroom unit, you will notice weaker airflow and a mustier smell before anything fails. On an office unit running ten hours a day, a skipped year is how a drain blocks and a ceiling tile is lost — the failures there are more expensive than the service.",
    },
    {
      question: "Does a bedroom unit need fewer services than one in a shop?",
      answer:
        "Usually one a year versus two or three, because the load is lighter and the air is cleaner. The honest signal is the smell and the airflow, not the calendar alone.",
    },
    {
      question: "What happens if I skip a year?",
      answer:
        "The filter loads, the coil films over, and the unit starts running longer for the same cooling. Nothing dramatic in year one; by year three the coil needs a wash it would not have needed.",
    },
  ],
  ms: [
    {
      question: "Adakah dua kali setahun terlalu kerap untuk unit bilik tidur?",
      answer: "Jika bilik tertutup, penapis dibilas setiap bulan dan tiada siapa merokok di dalamnya, dua kali setahun lebih daripada keperluan unit itu. Lapisan itulah yang penting: cucian hanya berbaloi apabila gegelung ada filem, dan pada bilik tidur yang terjaga ia mengambil masa sekitar setahun.",
    },
    {
      question: "Adakah servis lebih kerap memanjangkan hayat unit?",
      answer: "Sehingga satu tahap, kemudian ia berhenti. Mencuci gegelung yang bersih tidak memanjangkan apa-apa, dan setiap kali selongsong dibuka ada peluang kecil klip patah atau wayar terganggu. Faedahnya pada membuang filem, bukan pada kekerapan itu sendiri.",
    },
    {
      question: "Bagaimana jika saya langkau setahun terus?",
      answer: "Pada unit bilik tidur, anda akan perasan aliran udara lebih lemah dan bau hapak sebelum apa-apa gagal. Pada unit pejabat yang berjalan sepuluh jam sehari, setahun yang dilangkau ialah cara saliran tersumbat dan jubin siling hilang — kegagalan di situ lebih mahal daripada servisnya.",
    },
    {
      question: "Adakah unit bilik tidur perlukan servis lebih jarang daripada di kedai?",
      answer:
        "Biasanya sekali setahun berbanding dua atau tiga kali, kerana bebannya lebih ringan dan udaranya lebih bersih. Isyarat jujurnya ialah bau dan aliran udara, bukan kalendar semata-mata.",
    },
    {
      question: "Apa jadi jika saya langkau setahun?",
      answer:
        "Penapis penuh, gegelung bersalut, dan unit mula berjalan lebih lama untuk pendinginan yang sama. Tiada yang dramatik pada tahun pertama; menjelang tahun ketiga gegelung perlukan cucian yang sepatutnya tidak perlu.",
    },
  ],
  zh: [
    {
      question: "卧室机一年两次，是不是太频繁？",
      answer: "如果房间是关着的、滤网每月冲、没人在里面抽烟，那一年两次超过机器需要。关键是那层膜：只有盘管上结了膜，洗才值得；养得好的卧室机，大概一年才结一次。",
    },
    {
      question: "洗得越勤，机器越耐用吗？",
      answer: "到一个点就停了。洗一块干净的盘管，不会延长任何东西；而每次拆机壳，都有一点机会弄断卡扣、碰到线。收益来自「把膜去掉」，不来自「次数本身」。",
    },
    {
      question: "整年不保养会怎样？",
      answer: "卧室机，您会先感觉到风变弱、有霉味，然后才是坏。办公室一天十小时的机器，漏掉一年，就是排水堵、掉一块天花板的路径 —— 那种坏的代价，比保养贵。",
    },
    {
      question: "卧室的机器要比店铺的少保养吗？",
      answer:
        "通常一年一次，对比两到三次，因为负荷轻、空气也干净些。诚实的信号是味道和风量，不只是日历。",
    },
    {
      question: "跳过一年会怎样？",
      answer:
        "滤网积满、翅片结膜，机器为了同样的冷量开始跑得更久。第一年没什么戏剧性；到第三年，翅片就需要一次本来不必做的清洗。",
    },
  ],
},
};

export default post;
