import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "office-aircond-service-kl",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商业" },
  title: {
    en: "Office air-cond servicing in KL: the practical checklist for a manager",
    ms: "Servis aircond pejabat di KL: senarai semak praktikal untuk pengurus",
    zh: "吉隆坡办公室冷气保养：给行政负责人的实用清单",
  },
  excerpt: {
    en: "What to book, what to insist on, and how to keep the work from landing in the middle of a working day.",
    ms: "Apa yang perlu ditempah, apa yang perlu ditegaskan, dan cara memastikan kerja tidak berlaku di tengah hari bekerja.",
    zh: "该订什么、该坚持什么，以及怎么让工程不要压在上班时间中间。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/office-aircond-service-kl.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An office suite with ceiling cassette air-conditioners and empty desks during an after-hours service visit",
      ms: "Pejabat dengan aircond cassette siling dan meja kosong semasa lawatan servis selepas waktu kerja",
      zh: "下班后的办公室，天花卡式冷气与空着的办公桌",
    },
  },
  body: {
    en: [
      {
        heading: "What an office actually has",
        paragraphs: [
          "Most KL office suites we are called to run ceiling cassettes or wall units, often on a small multi-split outdoor unit shared across a floor. If you are in a stratified commercial building, the outdoor units may sit in a service yard you share with other tenants. Central ducted, VRV and VRF systems are outside what we take.",
          "Before booking anything, get the count right: how many indoor units, what type, how many outdoor units, and where the power and the drain go. A quote based on the wrong count is wrong in both directions.",
        ],
      },
      {
        heading: "The three bookings an office needs",
        paragraphs: [
          "A quarterly service: filters, drain, coil inspection, drain pump test. A yearly chemical clean per unit. And a call-out arrangement with a written response time for the failures that will still happen.",
          "Anything less and you are relying on complaints from staff to tell you the system is struggling — which means the first signal is a stained ceiling tile or a hot Monday morning.",
        ],
      },
      {
        heading: "Keep it out of the working day",
        paragraphs: [
          "Cassette servicing is ladder work, and ladder work in a busy office stops for meetings, blocks a walkway and leaves dust on desks. Book evenings or Saturdays, or split the floor into zones and take one zone at a time.",
          "If the building requires a lift booking or an after-hours access form, do it a week ahead. That single piece of admin is the most common reason a service visit gets pushed and then forgotten.",
        ],
      },
      {
        heading: "What to ask for on the invoice",
        paragraphs: [
          "Unit IDs, the service performed per unit, the readings taken, parts used, and the technician's name. For a tenant, this is your evidence that the equipment was maintained when the lease requires it; for an owner, it is your defence against a claim of neglect.",
          "Also ask for the pre- and post-clean photos of any coil that needed chemical cleaning. In a dispute about air quality or a stuffy meeting room, a photo settles it faster than an argument.",
        ],
      },
      {
        heading: "The complaints that are actually airflow",
        paragraphs: [
          "\"The meeting room is hot\", \"it is stuffy in the afternoon\", \"the aircon smells\" — in offices, these are usually distribution problems rather than a broken unit: a cassette whose louvres all point one way, a partition added after the system was designed, or a return-air path blocked by a new storage cupboard.",
          "A servicing visit can adjust airflow, but if the room layout has changed since the system was installed, someone needs to look at the design, not just clean the coil.",
        ],
      },
      {
        heading: "Budget it as a line item",
        paragraphs: [
          "An office that services on a schedule spends a predictable amount per year. One that services on failure spends less most years and then a large amount in the year the compressor goes — usually in the quarter when the finance team least wants a surprise.",
          "Put the servicing in the annual budget with the unit count next to it. It is the cheapest form of building maintenance there is, per square foot of floor it keeps usable.",
        ],
      },
      {
        heading: "Four office units, four different failure patterns",
        paragraphs: [
          "An office is not one kind of air-cond. Walk through a single floor and you will usually find three or four types, each failing for its own reason and each needing a different interval. Treating them as one line item on a contract is how a meeting room ends up warm while the corridor is freezing.",
        ],
        table: {
          head: ["Unit", "Where it is", "Fails first", "Interval"],
          rows: [
            ["Ceiling cassette", "Open-plan floors, meeting rooms", "Condensate pump, then the coil face", "4–6 months + pump check"],
            ["Ceiling-suspended", "Long halls, whole-floor runs", "Blower and the drain tray under load", "4 months"],
            ["Wall split", "Server rooms, small offices", "Filters, because nobody opens them", "3 months"],
            ["Floor standing", "Reception, server rooms, halls", "Coil and drain, from constant running", "4 months"],
          ],
        },
      },
      {
        heading: "What to put on the walk-through list",
        paragraphs: [
          "Before a contract is priced, somebody has to walk the floor and count properly. Five things turn a guess into a schedule that holds for a year.",
        ],
        bullets: [
          "Every indoor unit counted by type and horsepower, room by room, not by what the last invoice said.",
          "The condensate pump outlet for each cassette — if it drains into a ceiling void, that is a risk item to note.",
          "Server room and pantry units listed separately: they run 24 hours and need their own interval.",
          "Which rooms cannot lose cooling during trading hours, so those are scheduled first, before opening.",
          "Where the outdoor units are and how a technician reaches them — ledge access changes the crew size.",
        ],
      },
      {
        heading: "What makes an office contract fail",
        paragraphs: [
          "Contracts rarely fail because the technician was careless. They fail on three administrative details that nobody owns, and all three are settled on the day the contract is agreed rather than the day it breaks.",
        ],
        bullets: [
          "No named person on site who can sign for access, so the crew waits in the lobby and the visit is lost.",
          "Units counted from the previous invoice instead of a walk-through, so two units are serviced twice and three never.",
          "No agreed route to the outdoor units, so the ledge work is skipped quietly every quarter.",
          "No written handover per visit, so at renewal nobody can prove the work happened, only that it was paid for.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang sebenarnya ada di pejabat",
        paragraphs: [
          "Kebanyakan suite pejabat di KL yang kami dipanggil menggunakan cassette siling atau unit dinding, selalunya pada unit luar multi-split kecil yang dikongsi satu tingkat. Jika anda berada dalam bangunan komersial berstrata, unit luar mungkin terletak di ruang servis yang dikongsi dengan penyewa lain. Sistem pusat bersalur, VRV dan VRF di luar bidang kami.",
          "Sebelum menempah apa-apa, betulkan kiraan: berapa unit dalaman, jenis apa, berapa unit luaran, dan ke mana kuasa serta salirannya. Sebut harga berdasarkan kiraan salah adalah salah pada kedua-dua arah.",
        ],
      },
      {
        heading: "Tiga tempahan yang diperlukan pejabat",
        paragraphs: [
          "Servis suku tahunan: penapis, saliran, pemeriksaan gegelung, ujian pam saliran. Cucian kimia setahun sekali setiap unit. Dan aturan panggilan dengan masa tindak balas bertulis untuk kegagalan yang tetap akan berlaku.",
          "Kurang daripada itu, anda bergantung pada aduan kakitangan untuk mengetahui sistem sedang bergelut — bermakna isyarat pertama ialah siling berbekas atau pagi Isnin yang panas.",
        ],
      },
      {
        heading: "Jauhkan daripada waktu bekerja",
        paragraphs: [
          "Servis cassette ialah kerja tangga, dan kerja tangga di pejabat sibuk berhenti untuk mesyuarat, menyekat laluan dan meninggalkan habuk di meja. Tempah waktu petang atau Sabtu, atau bahagikan tingkat kepada zon dan ambil satu zon sekali.",
          "Jika bangunan memerlukan tempahan lif atau borang akses selepas waktu kerja, buat seminggu lebih awal. Perkara pentadbiran itu sahaja ialah sebab paling biasa lawatan servis ditangguhkan dan kemudian dilupakan.",
        ],
      },
      {
        heading: "Apa yang perlu diminta pada invois",
        paragraphs: [
          "ID unit, servis yang dibuat setiap unit, bacaan yang diambil, alat ganti digunakan, dan nama juruteknik. Bagi penyewa, ini bukti peralatan diselenggara apabila pajakan menghendakinya; bagi pemilik, ia pertahanan terhadap dakwaan pengabaian.",
          "Minta juga gambar sebelum dan selepas bagi mana-mana gegelung yang memerlukan cucian kimia. Dalam pertikaian tentang kualiti udara atau bilik mesyuarat yang panas, gambar menyelesaikannya lebih cepat daripada hujah.",
        ],
      },
      {
        heading: "Aduan yang sebenarnya soal aliran udara",
        paragraphs: [
          "\"Bilik mesyuarat panas\", \"petang terasa hapak\", \"aircond berbau\" — di pejabat, ini biasanya masalah pengagihan dan bukan unit rosak: cassette yang semua louvrenya menghala satu arah, sekatan yang ditambah selepas sistem direka, atau laluan udara balik tersekat oleh almari simpanan baharu.",
          "Lawatan servis boleh melaraskan aliran udara, tetapi jika susun atur bilik berubah sejak sistem dipasang, seseorang perlu melihat reka bentuknya, bukan sekadar mencuci gegelung.",
        ],
      },
      {
        heading: "Bajetkan sebagai item baris",
        paragraphs: [
          "Pejabat yang menservis mengikut jadual membelanjakan jumlah yang boleh dijangka setiap tahun. Yang menservis apabila rosak membelanjakan lebih sedikit pada kebanyakan tahun, kemudian jumlah besar pada tahun kompressor mati — biasanya pada suku yang pasukan kewangan paling tidak mahu kejutan.",
          "Masukkan servis dalam bajet tahunan dengan bilangan unit di sebelahnya. Ia bentuk penyelenggaraan bangunan termurah yang ada, setiap kaki persegi lantai yang ia kekalkan boleh guna.",
        ],
      },
      {
        heading: "Empat unit pejabat, empat corak kerosakan berbeza",
        paragraphs: [
          "Pejabat bukan satu jenis aircond. Berjalan melalui satu tingkat dan anda biasanya akan jumpa tiga atau empat jenis, masing-masing rosak atas sebab sendiri dan memerlukan selang berbeza. Melayan semuanya sebagai satu item dalam kontrak ialah cara bilik mesyuarat menjadi panas sementara koridor membeku.",
        ],
        table: {
          head: ["Unit", "Di mana", "Rosak dahulu", "Selang"],
          rows: [
            ["Cassette siling", "Tingkat terbuka, bilik mesyuarat", "Pam kondensat, kemudian muka gegelung", "4–6 bulan + semakan pam"],
            ["Gantung siling", "Dewan panjang, seluruh tingkat", "Blower dan dulang saliran di bawah beban", "4 bulan"],
            ["Split dinding", "Bilik pelayan, pejabat kecil", "Penapis, kerana tiada siapa membukanya", "3 bulan"],
            ["Berdiri lantai", "Kaunter penyambut, bilik pelayan, dewan", "Gegelung dan saliran, kerana berjalan berterusan", "4 bulan"],
          ],
        },
      },
      {
        heading: "Apa yang perlu ada dalam senarai tinjauan",
        paragraphs: [
          "Sebelum kontrak dihargakan, seseorang perlu berjalan di tingkat itu dan mengira dengan betul. Lima perkara menukar tekaan menjadi jadual yang bertahan setahun.",
        ],
        bullets: [
          "Setiap unit dalaman dikira mengikut jenis dan kuasa kuda, bilik demi bilik, bukan mengikut invois terakhir.",
          "Alur keluar pam kondensat bagi setiap cassette — jika ia menyalir ke dalam ruang siling, itu item risiko untuk dicatat.",
          "Unit bilik pelayan dan pantri disenaraikan berasingan: ia berjalan 24 jam dan perlukan selang sendiri.",
          "Bilik mana yang tidak boleh kehilangan penyejukan semasa waktu perniagaan, supaya itu dijadualkan dahulu, sebelum buka.",
          "Di mana unit luaran dan bagaimana juruteknik mencapainya — akses birai mengubah saiz krew.",
        ],
      },
      {
        heading: "Apa yang menyebabkan kontrak pejabat gagal",
        paragraphs: [
          "Kontrak jarang gagal kerana juruteknik cuai. Ia gagal pada tiga butiran pentadbiran yang tiada pemiliknya, dan ketiga-tiganya diselesaikan pada hari kontrak dipersetujui, bukan pada hari ia rosak.",
        ],
        bullets: [
          "Tiada orang bernama di tapak yang boleh menandatangani akses, jadi krew menunggu di lobi dan lawatan itu hilang.",
          "Unit dikira daripada invois sebelumnya dan bukan tinjauan, jadi dua unit diservis dua kali dan tiga tidak pernah.",
          "Tiada laluan yang dipersetujui ke unit luaran, jadi kerja di birai dilangkau secara senyap setiap suku tahun.",
          "Tiada penyerahan bertulis setiap lawatan, jadi pada pembaharuan tiada siapa boleh membuktikan kerja itu berlaku, hanya ia telah dibayar.",
        ],
      },
    ],
    zh: [
      {
        heading: "办公室实际有什么",
        paragraphs: [
          "我们上门服务的吉隆坡办公室，多用天花机或壁挂机，常常接在一层楼共用的小型多联机室外机上。如果您的楼是分层商业楼，室外机可能跟别的租户挤在同一个服务阳台。中央风管系统、VRV 与 VRF 不在我们范围内。",
          "订之前先把数量弄清楚：几台室内机、什么机型、几台室外机、电和排水往哪走。数量错一次的报价，两个方向都会错。",
        ],
      },
      {
        heading: "办公室需要的三种安排",
        paragraphs: [
          "每季度一次：滤网、排水、盘管检查、排水泵测试。每台每年一次化学清洗。再加上一个写明响应时间的报修安排 —— 因为故障还是会有。",
          "少了这些，您就等于靠员工的抱怨来判断系统在吃力 —— 而那意味着第一个信号，是天花上的水渍，或者一个很热的星期一早上。",
        ],
      },
      {
        heading: "别让它落在上班时间里",
        paragraphs: [
          "卡式机保养要爬梯子；在忙碌的办公室里，爬梯子的工程会为开会停下、会挡住走道、会在桌上落灰。约晚上或周六，或者把楼层分区，一次做一个区。",
          "如果大楼要预约电梯或填非工作时间进出表，提前一周办。就是这件小事，最常让一次保养被推掉、然后被忘掉。",
        ],
      },
      {
        heading: "发票上要有什么",
        paragraphs: [
          "机号、每台做了哪些保养、取了哪些读数、用了什么零件、技师姓名。对租户，这是「租约要求保养时确实做了」的证据；对业主，这是面对「疏于照顾」指控时的依据。",
          "凡是做过化学清洗的盘管，把前后照片要过来。在空气品质、会议室闷这类争议里，一张照片比一场争论更快结束问题。",
        ],
      },
      {
        heading: "那些其实是「风」的投诉",
        paragraphs: [
          "「会议室很热」「下午很闷」「冷气有味道」—— 在办公室，这多半是送风分配的问题，不是机器坏：卡式机四个导风板全朝一个方向、系统设计好之后才加的隔间、或者新来的储物柜把回风路堵了。",
          "保养可以调风向，但如果房间布局在装机之后改过，需要有人看设计，不只是洗盘管。",
        ],
      },
      {
        heading: "把它放进预算表里",
        paragraphs: [
          "按计划保养的办公室，每年花一个可预期的金额。等坏了才修的，多数年份花得少，然后在压缩机走掉那一年花一大笔 —— 通常落在财务最不想要惊喜的那个季度。",
          "把保养写进年度预算，旁边写上机台数。按它保住的每平方英尺可用面积算，这是最便宜的楼宇维护。",
        ],
      },
      {
        heading: "四种办公室机器，四种坏法",
        paragraphs: [
          "办公室不是一种冷气。在同一层楼走一圈，通常能找到三四种机型，各自坏的理由不同、保养间隔也不同。把它们当成合约上的同一行，就是「会议室热、走廊冷」的来源。",
        ],
        table: {
          head: ["机型", "在哪", "先坏什么", "间隔"],
          rows: [
            ["天花机", "开放办公区、会议室", "冷凝水泵，然后是盘管正面", "4–6 个月 ＋ 泵检查"],
            ["吊顶机", "长走廊、整层空间", "风轮与接水盘（带负荷时）", "4 个月"],
            ["壁挂机", "机房、小办公室", "滤网，因为没人打开", "3 个月"],
            ["座地机", "前台、机房、大厅", "盘管与排水，因为一直开", "4 个月"],
          ],
        },
      },
      {
        heading: "现场勘察清单该写什么",
        paragraphs: [
          "在给合约定价之前，必须有人走一遍、认真点数。五样东西，能把「猜」变成一年都站得住的排程。",
        ],
        bullets: [
          "每台室内机按机型与匹数逐间点算，不是照上一张账单抄。",
          "每台天花机的冷凝水排出口 —— 如果排进天花夹层，要当作风险项记下来。",
          "机房与茶水间的机器单独列：它们 24 小时运转，需要自己的间隔。",
          "哪些房间在营业时间不能断冷气，这些排在最前，开店前做完。",
          "室外机在哪、技师怎么过去 —— 机位进出方式会改变所需人手。",
        ],
      },
      {
        heading: "办公室合约为什么会失效",
        paragraphs: [
          "合约很少因为技师粗心而失效，而是败在三个没人负责的行政细节上；而这三项，都是在签约当天决定，不是在坏掉那天。",
        ],
        bullets: [
          "现场没有能签进场许可的具名负责人，班组在大厅等，这一趟就白跑。",
          "按上一张账单点数，而不是走场清点，结果两台被做了两次，三台从来没做。",
          "没有约定通往室外机的路线，于是机位作业每季都被悄悄跳过。",
          "每次上门没有书面交接，到期续约时没人能证明工作做过，只能证明钱付过。",
        ],
      },
    ],
  },
  related: {
    services: ["commercial", "maintenance", "servicing"],
    problems: ["notCooling", "weakAirflow"],
  },
  faqs: {
    en: [
      {
        question: "Can office units be serviced outside working hours without a premium?",
        answer: "Before 9am or after 6pm is after-hours work, and it is scheduled and quoted separately — that is the honest structure, because the crew is being asked to work when the building is empty. What we will not do is call it an emergency and charge an emergency rate.",
      },
      {
        question: "How do you handle a server room that cannot lose cooling?",
        answer: "One unit at a time, never both, and the room is never left without a running unit while we are on site. Server room units also go on a shorter interval — three months — because they run continuously and dust loads up faster than in an office that closes at six.",
      },
      {
        question: "Do you give a per-unit report the finance team can file?",
        answer: "Yes: type, horsepower, location, what was found, what was done, what is likely to fail next, with photographs, and one line per unit. It is the same document we would want if we were paying the invoice.",
      },
      {
        question: "How many visits does a 20-unit office need a year?",
        answer:
          "Two services and one wash is the common pattern: a scheduled service each quarter and a full wash once. A floor with servers or a lot of paper needs the wash twice.",
      },
      {
        question: "What should the invoice show for an office?",
        answer:
          "The unit list with locations, what was done to each, the faults found with photographs, and the next visit date. An invoice that only totals a figure cannot be reconciled with a budget.",
      },
    ],
    ms: [
      {
        question: "Bolehkah unit pejabat diservis di luar waktu kerja tanpa caj tambahan?",
        answer: "Sebelum 9 pagi atau selepas 6 petang ialah kerja luar waktu, dan ia dijadualkan serta disebut harga berasingan — itulah struktur yang jujur, kerana krew diminta bekerja ketika bangunan kosong. Yang kami tidak akan lakukan ialah memanggilnya kecemasan dan mengenakan kadar kecemasan.",
      },
      {
        question: "Bagaimana anda mengendalikan bilik pelayan yang tidak boleh kehilangan penyejukan?",
        answer: "Satu unit pada satu masa, tidak pernah kedua-duanya, dan bilik itu tidak pernah dibiarkan tanpa unit berjalan semasa kami di tapak. Unit bilik pelayan juga mendapat selang lebih pendek — tiga bulan — kerana ia berjalan berterusan dan habuk terkumpul lebih cepat daripada di pejabat yang tutup pada jam enam.",
      },
      {
        question: "Adakah anda memberi laporan seunit yang boleh difailkan oleh pasukan kewangan?",
        answer: "Ya: jenis, kuasa kuda, lokasi, apa ditemui, apa dibuat, apa yang mungkin rosak seterusnya, bersama gambar, dan satu baris bagi setiap unit. Ia dokumen yang sama yang kami sendiri mahu lihat jika kami yang membayar invois.",
      },
      {
        question: "Berapa lawatan setahun diperlukan pejabat 20 unit?",
        answer:
          "Dua servis dan satu cucian ialah corak biasa: servis berjadual setiap suku tahun dan satu cucian penuh. Tingkat dengan pelayan atau banyak kertas memerlukan cucian dua kali.",
      },
      {
        question: "Apa yang invois patut tunjukkan untuk pejabat?",
        answer:
          "Senarai unit dengan lokasi, apa yang dibuat pada setiap satu, kerosakan yang ditemui dengan gambar, dan tarikh lawatan seterusnya. Invois yang hanya menjumlahkan angka tidak boleh diselaraskan dengan bajet.",
      },
    ],
    zh: [
      {
        question: "办公室机器在非工作时间做，会加价吗？",
        answer: "上午 9 点前或晚上 7 点后属于非营业时段，另行排定与报价 —— 这是诚实的结构，因为班组是在大楼空着的时候工作。我们不会做的，是把它叫做「紧急」然后收紧急价。",
      },
      {
        question: "机房不能断冷气，你们怎么处理？",
        answer: "一次只做一台，绝不两台同时停，我们在场期间机房不会没有机器在跑。机房机器的间隔也更短 —— 三个月 —— 因为它不间断运转，积尘速度比六点关门的办公室快得多。",
      },
      {
        question: "会给财务部能归档的按台报告吗？",
        answer: "会：机型、匹数、位置、发现什么、做了什么、接下来可能坏什么，附照片，每台一行。这份文件，换成我们自己付账时也想拿到。",
      },
      {
        question: "20 台机器的办公室一年要几次上门？",
        answer:
          "常见是两次保养加一次清洗：每季度一次例行保养，全年一次整洗。有服务器或纸张多的楼层，清洗要做两次。",
      },
      {
        question: "办公室的发票该显示什么？",
        answer:
          "带位置的机器清单、每台做了什么、发现的故障附照片、下次上门日期。只给一个总额的发票，对不上预算。",
      },
    ],
  },
  };

export default post;
