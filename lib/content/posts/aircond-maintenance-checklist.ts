import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-maintenance-checklist",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "The 12-point air-cond checklist a real service should cover",
    ms: "Senarai semak 12 perkara yang servis aircond sebenar patut liputi",
    zh: "一次真正的保养该覆盖的 12 项检查",
  },
  excerpt: {
    en: "Most service quotes are one line: \"general servicing\". Here is the full list, so you can ask which items you are actually paying for.",
    ms: "Kebanyakan sebut harga servis hanya satu baris: \"servis am\". Ini senarai penuhnya, supaya anda boleh tanya item mana yang anda benar-benar bayar.",
    zh: "大多数保养报价只有一行字：「常规保养」。这是完整清单，让您能问清楚自己到底在为哪几项付钱。",
  },
  date: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-maintenance-checklist.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A blank checklist on a clipboard beside a washed filter drying on a cloth",
      ms: "Senarai semak kosong di atas papan klip di sebelah penapis yang dicuci sedang kering",
      zh: "夹板上空白核对清单，旁边是洗好正在晾的滤网",
    },
  },
  body: {
    en: [
      {
        heading: "Why the checklist matters more than the price",
        paragraphs: [
          "Two companies quote RM 99 for a wall unit. One spends an hour and does twelve things. The other spends twenty minutes, washes the filter and wipes the casing. Both call it 'general servicing' and both are technically telling the truth, because the term has no agreed meaning.",
          "The checklist below is what we mean by a service. It is not a marketing claim — it is the actual sequence, and you can hold us to it. Use it to interrogate any other quote: ask which of these twelve are included, and watch which ones get skipped in the answer.",
        ],
      },
      {
        heading: "The four you can do yourself",
        paragraphs: [
          "One: filters. Wash every two to four weeks, dry bone-dry before refitting. This is the single highest-return maintenance action available and it costs nothing. A damp filter is worse than no filter for a day, because it feeds the growth you are trying to prevent.",
          "Two: outdoor unit clearance. Make sure nothing is stacked against the condenser and that the fan can throw air freely. A unit boxed in by stored boxes loses capacity quietly.",
          "Three: the drain outlet. Find where the condensate leaves the building and check it drips when the unit runs. If it stops dripping while the unit is running, the drain is already partially blocked and you have caught it early.",
          "Four: the remote. Confirm the mode, the fan speed, and that the timer is not set to something you forgot about. A surprising share of 'not cold' calls are a remote in Dry mode.",
        ],
      },
      {
        heading: "The eight that need a technician",
        paragraphs: [
          "Five: blower housing brushed and vacuumed. The squirrel-cage wheel picks up a film on every blade; when it thickens the airflow drops by a third while the unit still sounds normal.",
          "Six: accessible coil face cleaned with a coil-safe product. Aggressive alkaline or acid cleaners strip the blue hydrophilic coating and cause the corrosion people later blame on 'chemical washing'.",
          "Seven: drain pan and drain hose flushed under pressure. Not poked with a wire — flushed. A partially cleared drain returns within weeks.",
          "Eight: drain fall checked. A hose that sags traps water and eventually backs up into the ceiling.",
          "Nine: supply and return air temperatures measured. This is the only objective proof that the clean achieved anything. If the numbers are not on your job sheet, ask for them.",
          "Ten: gas pressure read and recorded against ambient temperature. Recording it matters more than reading it — next visit's reading is what tells you whether the system is slowly leaking.",
          "Eleven: capacitor value and running current checked. A capacitor drifting out of tolerance is the most common cause of a compressor that will not start, and it costs almost nothing to replace before it takes the compressor with it.",
          "Twelve: electrical terminals inspected for heat discolouration and tightened. Loose terminals are a fire risk and a very common cause of 'tripping' calls.",
        ],
      },
      {
        heading: "What is deliberately not on the list",
        paragraphs: [
          "Refrigerant top-up. A sealed system does not consume gas. If yours is low, gas has escaped and there is a leak to find. Any service that 'tops up' as standard is either masking a leak or charging you for something you should not need.",
          "Replacement parts. Parts should be quoted separately and only after something has been measured as out of specification. A service that arrives with a list of parts to replace before looking at the machine is a sales visit.",
          "A chemical wash. That is a different job at a different price, and it is not a maintenance item — it is condition-based. If your unit needs one, we will say so and quote it; we will not bundle it silently into a service price.",
        ],
      },
      {
        heading: "What the job sheet should look like",
        paragraphs: [
          "A proper service leaves a record: the date, the unit, the temperatures measured, the pressure read, the capacitor value, what was cleaned, and anything observed that is starting to fail.",
          "The record is not bureaucracy. It is what turns 'the air-cond keeps breaking' into a decision. Three years of readings showing pressure drifting down is a leak worth finding; a single low reading is a guess. Three visits recording the same capacitor at the edge of tolerance is a part to replace.",
          "Ask for it. A company that cannot produce a per-unit record is not tracking your equipment, and the value you are getting from them is a surface clean rather than maintenance.",
        ],
      },
      {
        heading: "How often, for a normal home",
        paragraphs: [
          "Bedroom unit, eight hours a night: service every six months. Living room used at weekends: every six to nine months. Ground floor facing a road, or a home with pets: every four months. Commercial unit running twelve hours a day: quarterly, minimum.",
          "The chemical wash sits outside that schedule entirely because it depends on condition, not time. A unit washed twelve months ago that still smells clean does not need another wash; one washed six months ago that already smells does.",
          "And the filter cleaning sits inside it every two to four weeks, because it is the one item that changes how fast everything else degrades.",
        ],
      },
      {
        heading: "The schedule, written down",
        paragraphs: [
          "A checklist with no dates is a wish. This is the same list arranged by when it happens, for an ordinary Klang Valley home with two or three units running overnight. Print it, stick it inside a cupboard door, and the argument about whether the unit is due disappears.",
        ],
        table: {
          head: ["When", "What", "Who does it"],
          rows: [
            ["Every 3–4 weeks", "Take out and rinse the two filter screens", "You"],
            ["Every month", "Wipe the louvre and check for water in the drain pan", "You"],
            ["Every 4–6 months", "Basic service: blower, pan, drain flush, airflow check", "Technician"],
            ["Once a year", "Chemical wash of the coil, including the blower wheel", "Technician"],
            ["Once a year", "Rinse the outdoor condenser coil and clear the fins", "Technician"],
            ["On moving in", "Full wash and a drain test before you use the unit", "Technician"],
          ],
        },
      },
    ],
    ms: [
      {
        heading: "Mengapa senarai semak lebih penting daripada harga",
        paragraphs: [
          "Dua syarikat menyebut RM 99 untuk satu unit dinding. Satu menghabiskan sejam dan melakukan dua belas perkara. Satu lagi menghabiskan dua puluh minit, membasuh penapis dan mengelap selongsong. Kedua-duanya memanggilnya 'servis am' dan kedua-duanya secara teknikal bercakap benar, kerana istilah itu tiada maksud yang dipersetujui.",
          "Senarai semak di bawah ialah apa yang kami maksudkan dengan servis. Ia bukan dakwaan pemasaran — ia urutan sebenar, dan anda boleh pegang kami padanya. Gunakannya untuk menyoal mana-mana sebut harga lain: tanya dua belas yang mana termasuk, dan perhatikan yang mana dilangkau dalam jawapannya.",
        ],
      },
      {
        heading: "Empat yang anda boleh buat sendiri",
        paragraphs: [
          "Satu: penapis. Basuh setiap dua hingga empat minggu, keringkan sepenuhnya sebelum dipasang semula. Ini tindakan penyelenggaraan dengan pulangan tertinggi dan ia tidak memerlukan kos. Penapis lembap lebih buruk daripada tiada penapis selama sehari, kerana ia menyuburkan pertumbuhan yang anda cuba halang.",
          "Dua: ruang unit luaran. Pastikan tiada apa-apa ditimbun pada kondenser dan kipas boleh membuang udara dengan bebas. Unit yang terkurung oleh kotak simpanan kehilangan kapasiti secara senyap.",
          "Tiga: alur keluar saliran. Cari di mana kondensat keluar dari bangunan dan periksa ia menitis apabila unit beroperasi. Jika ia berhenti menitis sedangkan unit beroperasi, saliran sudah tersumbat separa dan anda telah menangkapnya awal.",
          "Empat: alat kawalan. Sahkan mod, kelajuan kipas, dan pemasa tidak ditetapkan kepada sesuatu yang anda terlupa. Sebahagian besar panggilan 'tak sejuk' ialah alat kawalan dalam mod Dry.",
        ],
      },
      {
        heading: "Lapan yang memerlukan juruteknik",
        paragraphs: [
          "Lima: perumahan blower diberus dan divakum. Roda sangkar tupai mengumpul lapisan pada setiap bilah; apabila ia menebal, aliran udara jatuh satu pertiga sementara unit masih berbunyi normal.",
          "Enam: muka gegelung yang boleh dicapai dicuci dengan produk selamat gegelung. Pencuci alkali atau asid yang keras menanggalkan salutan hidrofilik biru dan menyebabkan kakisan yang kemudiannya orang salahkan pada 'cucian kimia'.",
          "Tujuh: dulang dan hos saliran dibilas di bawah tekanan. Bukan dicucuk dengan wayar — dibilas. Saliran yang dibersihkan separa akan kembali dalam beberapa minggu.",
          "Lapan: kecondongan saliran diperiksa. Hos yang melendut memerangkap air dan akhirnya melimpah ke siling.",
          "Sembilan: suhu udara masuk dan keluar diukur. Ini satu-satunya bukti objektif bahawa cucian mencapai sesuatu. Jika angka itu tiada pada helaian kerja anda, minta.",
          "Sepuluh: tekanan gas dibaca dan dicatat berbanding suhu persekitaran. Mencatat lebih penting daripada membaca — bacaan lawatan seterusnya yang memberitahu anda sama ada sistem perlahan-lahan bocor.",
          "Sebelas: nilai kapasitor dan arus berjalan diperiksa. Kapasitor yang melencong keluar toleransi ialah punca paling biasa kompressor tidak mahu bermula, dan ia hampir tidak memerlukan kos untuk diganti sebelum ia membawa kompressor bersamanya.",
          "Dua belas: terminal elektrik diperiksa untuk perubahan warna haba dan diketatkan. Terminal longgar ialah risiko kebakaran dan punca sangat biasa panggilan 'trip'.",
        ],
      },
      {
        heading: "Apa yang sengaja tiada dalam senarai",
        paragraphs: [
          "Tambahan refrigeran. Sistem tertutup tidak menggunakan gas. Jika unit anda rendah, gas telah terlepas dan ada kebocoran untuk dicari. Mana-mana servis yang 'menambah gas' secara standard sama ada menutup kebocoran atau mengenakan bayaran untuk sesuatu yang tidak sepatutnya anda perlukan.",
          "Alat ganti. Alat ganti patut disebut harga berasingan dan hanya selepas sesuatu diukur sebagai luar spesifikasi. Servis yang tiba dengan senarai alat ganti untuk diganti sebelum melihat mesin ialah lawatan jualan.",
          "Cucian kimia. Itu kerja berbeza pada harga berbeza, dan ia bukan item penyelenggaraan — ia berdasarkan keadaan. Jika unit anda memerlukannya, kami akan berkata begitu dan menyebut harganya; kami tidak akan menggabungkannya secara senyap ke dalam harga servis.",
        ],
      },
      {
        heading: "Rupa helaian kerja yang betul",
        paragraphs: [
          "Servis yang betul meninggalkan rekod: tarikh, unit, suhu yang diukur, tekanan yang dibaca, nilai kapasitor, apa yang dicuci, dan apa-apa yang diperhatikan mula rosak.",
          "Rekod itu bukan birokrasi. Ia yang menukar 'aircond selalu rosak' kepada satu keputusan. Tiga tahun bacaan menunjukkan tekanan menurun ialah kebocoran yang wajar dicari; satu bacaan rendah ialah tekaan. Tiga lawatan mencatat kapasitor yang sama pada pinggir toleransi ialah alat ganti untuk diganti.",
          "Mintalah. Syarikat yang tidak dapat mengeluarkan rekod setiap unit tidak menjejaki peralatan anda, dan nilai yang anda dapat daripada mereka ialah cucian permukaan dan bukan penyelenggaraan.",
        ],
      },
      {
        heading: "Berapa kerap, untuk rumah biasa",
        paragraphs: [
          "Unit bilik tidur, lapan jam semalam: servis setiap enam bulan. Ruang tamu digunakan pada hujung minggu: setiap enam hingga sembilan bulan. Tingkat bawah menghadap jalan, atau rumah dengan haiwan peliharaan: setiap empat bulan. Unit komersial beroperasi dua belas jam sehari: setiap suku tahun, minimum.",
          "Cucian kimia berada di luar jadual itu sepenuhnya kerana ia bergantung pada keadaan, bukan masa. Unit yang dicuci dua belas bulan lalu dan masih berbau bersih tidak perlu cucian lagi; yang dicuci enam bulan lalu dan sudah berbau, perlu.",
          "Dan pembersihan penapis berada di dalamnya setiap dua hingga empat minggu, kerana ia satu-satunya item yang mengubah berapa cepat segala-gala yang lain merosot.",
        ],
      },
      {
        heading: "Jadualnya, ditulis dengan jelas",
        paragraphs: [
          "Senarai semak tanpa tarikh hanyalah harapan. Ini senarai yang sama, disusun mengikut bila ia berlaku, untuk rumah biasa di Lembah Klang dengan dua atau tiga unit berjalan sepanjang malam. Cetak, lekatkan di dalam pintu almari, dan pertengkaran tentang sama ada unit sudah tiba masanya akan hilang.",
        ],
        table: {
          head: ["Bila", "Apa", "Siapa buat"],
          rows: [
            ["Setiap 3–4 minggu", "Tanggalkan dan bilas dua penapis", "Anda"],
            ["Setiap bulan", "Lap louvre dan periksa air dalam dulang saliran", "Anda"],
            ["Setiap 4–6 bulan", "Servis asas: blower, dulang, kumbahan saliran, semakan aliran udara", "Juruteknik"],
            ["Sekali setahun", "Cucian kimia gegelung, termasuk roda blower", "Juruteknik"],
            ["Sekali setahun", "Bilas gegelung kondenser luar dan bersihkan sirip", "Juruteknik"],
            ["Semasa masuk rumah baharu", "Cucian penuh dan ujian saliran sebelum digunakan", "Juruteknik"],
          ],
        },
      },
    ],
    zh: [
      {
        heading: "为什么清单比价钱更重要",
        paragraphs: [
          "两家公司对一台壁挂机都报 RM 99。一家花一小时做十二件事；另一家花二十分钟，洗个滤网、擦个外壳。两家都叫它「常规保养」，而两家在技术上都没有说谎 —— 因为这个说法根本没有公认的含义。",
          "下面这份清单就是我们说的「保养」。它不是营销话术，是实际的操作顺序，您可以拿它来追究我们。也请您用它去盘问别的报价：问这十二项里包含哪几项，然后看回答里哪些被跳过了。",
        ],
      },
      {
        heading: "您可以自己做的四项",
        paragraphs: [
          "一、滤网。每两到四周清洗一次，装回前彻底晾干。这是回报最高的保养动作，而且不花钱。潮湿的滤网在那一天里比没有滤网更糟，因为它正好喂饱您想阻止的那些生物膜。",
          "二、室外机周围的空间。确认冷凝器前面没有堆东西、风扇能顺畅排风。被储物箱围死的机器会悄悄掉制冷量。",
          "三、排水出口。找到冷凝水离开建筑的那个点，开机时看它有没有在滴。如果机器在转、它却不滴了，说明排水已经半堵，而您发现得早。",
          "四、遥控器。确认模式、风速，以及定时器没被设成您已经忘了的东西。「不够冷」的电话里，相当一部分是遥控器停在除湿（Dry）模式。",
        ],
      },
      {
        heading: "需要技师做的八项",
        paragraphs: [
          "五、风轮腔体刷洗并吸尘。离心风叶每一片都会积一层膜；膜一厚，风量掉三分之一，而机器听起来还是正常。",
          "六、可触及的盘管表面用对盘管安全的产品清洗。强碱或强酸清洁剂会把蓝色亲水涂层洗掉，造成后来被人们归咎于「化学清洗」的那种腐蚀。",
          "七、接水盘与排水软管带压冲洗。不是拿铁丝捅一捅 —— 是冲洗。半通的排水几周内就回来。",
          "八、排水坡度检查。下垂的软管会积水，最后倒灌进天花板。",
          "九、测量送风与回风温度。这是证明这次清洗确实起了作用的唯一客观证据。工单上没有这两个数，就跟他要。",
          "十、对照环境温度读取并记录冷媒压力。记录比读取更重要 —— 是下一次的读数告诉您系统是不是在慢慢漏。",
          "十一、检查电容容量与运行电流。电容漂出容差是压缩机不启动最常见的原因，而在它把压缩机一起带走之前换掉，几乎不花钱。",
          "十二、检查电气端子有无过热变色并紧固。端子松动是火灾风险，也是「跳闸」电话非常常见的成因。",
        ],
      },
      {
        heading: "清单上故意没有的三项",
        paragraphs: [
          "补冷媒。密封系统不消耗冷媒。您家的偏低，就是漏了、有漏点要找。任何把「补气」当作标准动作的保养，要么在掩盖一个漏点，要么在收您本不该需要的钱。",
          "更换零件。零件应该单独报价，而且只在某样东西被测出超出规格之后。一场保养要是还没看机器就先拿出一张待换零件单，那是销售拜访。",
          "化学清洗。那是另一项工作、另一个价钱，而且它不是保养项目 —— 它按状况触发。您的机器需要，我们会告诉您并报价；我们不会把它悄悄包进保养价里。",
        ],
      },
      {
        heading: "工单应该长什么样",
        paragraphs: [
          "一次做对的保养会留下记录：日期、机号、测得的温度、读取的压力、电容值、洗了什么，以及任何观察到「开始不行了」的地方。",
          "这份记录不是官僚主义。正是它把「空调老是坏」变成一个决定。三年的读数显示压力一路下滑，那是一个值得去找的漏点；单次读数偏低，那只是猜。三次上门都记录同一个电容处在容差边缘，那是一个该换的零件。",
          "跟他要。拿不出按台机记录的公司，并没有在追踪您的设备 —— 您从他们那里拿到的价值是一次表面清洗，而不是保养。",
        ],
      },
      {
        heading: "普通住家，多久一次",
        paragraphs: [
          "卧室机，每晚八小时：每六个月保养一次。周末才用的客厅：每六到九个月。临街的底层单位、或养宠物的家庭：每四个月。每天运转十二小时的商用机：最低每季度一次。",
          "化学清洗完全在这个排期之外，因为它取决于状况而不是时间。一年前洗过、现在闻起来还是干净的，不需要再洗；半年前洗过、现在已经有味儿的，需要。",
          "而滤网清洁每两到四周就在这个排期之内，因为它是唯一一项会改变「其他一切退化得多快」的动作。",
        ],
      },
      {
        heading: "把时间表写下来",
        paragraphs: [
          "没有日期的清单只是愿望。这是同一份清单，按「什么时候做」排好，对象是巴生谷一户普通人家，两台到三台机器整夜运转。印出来贴在柜门内侧，关于「该不该洗了」的争论就消失了。",
        ],
        table: {
          head: ["什么时候", "做什么", "谁做"],
          rows: [
            ["每 3–4 周", "拆下两张滤网冲洗", "您自己"],
            ["每月", "擦导风板，看接水盘有没有积水", "您自己"],
            ["每 4–6 个月", "基本保养：风轮、接水盘、疏通排水、检查风量", "技师"],
            ["每年一次", "盘管化学清洗，含风轮", "技师"],
            ["每年一次", "冲洗室外冷凝器盘管、清理翅片", "技师"],
            ["入伙时", "全面清洗并做排水测试，之后才开始使用", "技师"],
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
      question: "If I clean the filters diligently, can I skip the yearly wash?",
      answer: "No, and this is the most expensive misunderstanding on the page. Filters catch the coarse dust; the coil and the blower wheel collect the fine film that passes through them. A unit with spotless filters and a never-washed coil is exactly the unit that fails at year six.",
    },
    {
      question: "Do I need a chemical wash if I have a contract that services every quarter?",
      answer: "Servicing and washing are different jobs, so yes. A quarterly basic service keeps the drain and the blower clean and the airflow honest; the yearly wash removes the bonded film from the coil that a service does not touch. If your contract says the wash is included, check that it names the blower wheel too.",
    },
    {
      question: "What should I do before moving into a second-hand home?",
      answer: "Wash both units before you sleep in the room — smell is the usual inheritance, not just dust — and ask for a drain test while the technician is there. It costs one visit and settles whether the drainage was done properly by whoever installed it.",
    },
    {
      question: "How long should a full checklist take on one wall unit?",
      answer:
        "Forty-five minutes to an hour for a proper service, longer for a wash. Anything under twenty minutes is a filter and a wipe, whatever the checklist says.",
    },
    {
      question: "Which items can I tick myself between visits?",
      answer:
        "Filters, the drain pan inspection, the outdoor unit's clearance and a listen at start-up. The rest needs the casing off, and that is where a checklist becomes a service.",
    },
  ],
  ms: [
    {
      question: "Jika saya rajin mencuci penapis, bolehkah saya langkau cucian tahunan?",
      answer: "Tidak, dan inilah salah faham paling mahal di halaman ini. Penapis menangkap habuk kasar; gegelung dan roda blower mengumpul filem halus yang melepasinya. Unit dengan penapis bersih tetapi gegelung yang tidak pernah dicuci ialah unit yang gagal pada tahun keenam.",
    },
    {
      question: "Perlukah cucian kimia jika saya ada kontrak servis setiap suku tahun?",
      answer: "Servis dan cucian ialah kerja berbeza, jadi ya. Servis asas setiap suku tahun menjaga saliran dan blower serta aliran udara yang jujur; cucian tahunan membuang filem yang melekat pada gegelung dan tidak disentuh oleh servis. Jika kontrak anda menyatakan cucian termasuk, pastikan ia menyebut roda blower juga.",
    },
    {
      question: "Apa yang perlu saya buat sebelum masuk rumah terpakai?",
      answer: "Cuci kedua-dua unit sebelum anda tidur di bilik itu — bau ialah warisan biasa, bukan sekadar habuk — dan minta ujian saliran semasa juruteknik ada. Ia berharga satu lawatan dan menyelesaikan persoalan sama ada saliran dibuat dengan betul oleh pemasang asal.",
    },
    {
      question: "Berapa lama senarai semak penuh untuk satu unit dinding?",
      answer:
        "Empat puluh lima minit hingga sejam untuk servis yang betul, lebih lama untuk cucian. Apa-apa di bawah dua puluh minit ialah penapis dan lap, apa pun kata senarai semak.",
    },
    {
      question: "Item mana yang boleh saya tanda sendiri antara lawatan?",
      answer:
        "Penapis, pemeriksaan dulang saliran, ruang unit luar dan mendengar ketika mula. Selebihnya memerlukan selongsong dibuka, dan di situlah senarai semak menjadi servis.",
    },
  ],
  zh: [
    {
      question: "滤网洗得勤，可以省掉一年一次的清洗吗？",
      answer: "不行，这也是本页最贵的误解。滤网拦的是粗尘；盘管和风轮积的是穿过滤网的细微黏膜。滤网崭新、盘管从没洗过的机器，正是第六年出问题的机器。",
    },
    {
      question: "我签了每季保养的合约，还需要化学清洗吗？",
      answer: "保养和清洗是两份不同的工，所以需要。每季的基本保养让排水、风轮和风量保持正常；年度清洗清掉的是黏在盘管上、保养碰不到的那层膜。如果合约写着含清洗，请确认它有没有写明含风轮。",
    },
    {
      question: "搬进二手屋之前该做什么？",
      answer: "先洗再睡 —— 二手屋继承下来的通常是气味，不只是灰尘 —— 并趁技师在场做一次排水测试。这只是一趟上门的钱，却能一次弄清楚上一手到底有没有把排水做好。",
    },
    {
      question: "一台壁挂机照清单做完该花多久？",
      answer:
        "正规保养四十五分钟到一小时，清洗更久。二十分钟以内的，不管清单怎么写，都只是洗滤网加擦拭。",
    },
    {
      question: "两次上门之间哪些项我可以自己打勾？",
      answer:
        "滤网、看接水盘、室外机周围留空、开机听声音。其余都要拆外壳，而拆外壳之后，清单才真的变成一次保养。",
    },
  ],
},
};

export default post;
