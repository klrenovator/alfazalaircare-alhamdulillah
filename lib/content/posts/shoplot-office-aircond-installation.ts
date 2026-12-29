import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "shoplot-office-aircond-installation",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "Shoplot and office air-cond installation: cassette, ceiling or split, and what a business actually needs",
    ms: "Pemasangan aircond kedai dan pejabat: kaset, siling atau split, dan apa yang perniagaan sebenarnya perlukan",
    zh: "店面与办公室装冷气：卡式、天花机还是挂机，生意真正需要什么",
  },
  excerpt: {
    en: "A shoplot is not a bigger bedroom. Glass frontage, foot traffic and ceiling height change the load, the equipment and the approvals you need before work starts.",
    ms: "Kedai bukan bilik tidur yang lebih besar. Muka kaca, lalu lintas pelanggan dan ketinggian siling mengubah beban, peralatan dan kelulusan yang diperlukan sebelum kerja bermula.",
    zh: "店面不是放大版的卧室。玻璃门面、人流和楼高会改变负荷、设备，以及动工前必须拿到的批准。",
  },
  date: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/shoplot-office-aircond-installation.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Technicians installing a ceiling cassette unit above a drop ceiling in a shoplot with a glass frontage",
      ms: "Juruteknik memasang unit kaset siling di atas siling gantung di kedai bermuka kaca",
      zh: "技师在有玻璃门面的店面里，于吊顶上方安装天花卡式机",
    },
  },
  body: {
    en: [
      {
        heading: "A shoplot is a different load problem",
        paragraphs: [
          "A 20 m² bedroom with one window needs roughly 1 to 1.5 HP. A 20 m² shoplot with a full glass frontage facing west, a door that opens every two minutes, and eight people inside can need double that. Sizing by floor area alone is how businesses end up with units that run all day and never quite cool.",
          "Three things drive commercial heat gain: glass area and orientation, the number of people (each person is roughly 100 W of heat), and equipment — fridges, ovens, display chillers, servers, hair dryers, gym equipment.",
          "If the shopfront is glass and unshaded, ask for a load calculation that counts it. A supplier who quotes purely on square feet is quoting a guess.",
        ],
      },
      {
        heading: "Cassette, ceiling-suspended or plain split",
        paragraphs: [
          "Ceiling cassette is the default for retail and offices: it sits in a 600×600 grid, distributes air in four directions, and looks intentional. It needs 250 to 300 mm of ceiling void, and it needs the void to be accessible for servicing.",
          "Ceiling-suspended units suit long narrow spaces — a corridor, a workshop, a row of desks — because they throw air along the length of the room from one body. Ducted and concealed systems are outside what we install, and so are window units: there is no approved row for either, and we would rather say that here than after a survey.",
          "Wall-mounted splits remain the cheapest and easiest to service, and plenty of offices use them along a perimeter wall. They are a legitimate commercial choice, not a downgrade.",
        ],
      },
      {
        heading: "Approvals before anyone drills",
        paragraphs: [
          "If you are in a managed building or a strata shoplot, the JMB or management office controls outdoor unit placement, facade appearance, and often the hours work can happen. Get the approval in writing before the crew arrives; a bracket fixed in the wrong place can be ordered removed.",
          "The condenser needs somewhere to reject heat. In a shoplot with a rear service yard, that yard may be shared, and blowing hot air into a neighbour's kitchen window is how disputes start.",
          "If the shop needs three-phase power or a new sub-board, that is an electrical contractor's job and a separate approval from the supply authority. Plan it before the air-cond date, not after.",
        ],
      },
      {
        heading: "Sequence it with your fit-out",
        paragraphs: [
          "The correct order is: ceiling grid marked, pipe routes and drainage planned, air-cond rough-in done, then ceiling closed, then the final connection and commissioning. Doing it after the ceiling is up means cutting access panels or running surface trunking across a new paint job.",
          "Drainage is the item that ruins shoplots. A cassette needs a fall to a discharge point, and if the ceiling void does not allow it, you need a condensate pump — which needs power, and which fails eventually. Design a gravity drain if there is any way to.",
          "For a row of shoplots in a new development, check whether the developer provided a common condenser ledge and drainage points. Using them is cheaper and avoids a facade dispute later.",
        ],
      },
      {
        heading: "Trading hours and downtime",
        paragraphs: [
          "Most commercial installs happen before opening or after closing, and scheduling outside normal hours carries an extra labour charge. It is still usually cheaper than losing a day's takings.",
          "A large install can be staged: indoor units and pipework one night, condensers and commissioning the next. Ask for a written sequence with what will and will not be working at the end of each night.",
          "If the shop must stay open, expect containment — floor protection, dust sheets, and work zones. Say so up front; a crew that arrives without sheeting will make a mess of your stock.",
        ],
      },
      {
        heading: "What to expect afterwards",
        paragraphs: [
          "Commercial units run far more hours than domestic ones — 10 to 12 hours a day, six days a week. That changes the maintenance interval: filters every two to four weeks in-house, professional cleaning every three months, not every six.",
          "Ask for a service schedule and a log book at handover, with each cassette labelled to match the schedule. Landlords and franchisors increasingly ask for that record, and a tenancy agreement may require it.",
          "Finally, keep the as-built drawing — where the pipes run, where the drain discharges, which breaker feeds which unit. The next technician, possibly years later, will thank you, and it prevents someone drilling through a refrigerant line during a renovation.",
        ],
      },
      {
        heading: "Where the load comes from, zone by zone",
        paragraphs: [
          "A shoplot fails to cool for reasons that are visible in the plan, before any unit is chosen. Each zone has its own heat source, and sizing the whole floor from one number is how the front half ends up hot.",
        ],
        table: {
          head: ["Zone", "Main heat source", "What it changes"],
          rows: [
            ["Glass frontage", "Solar gain, worst in the afternoon", "Needs its own capacity, or shading, or both"],
            ["Deep retail floor", "People and lighting", "Even load, so even coverage matters more than size"],
            ["Kitchen or prep area", "Cooking heat and extraction", "Extraction must not pull the cooled air out"],
            ["Mezzanine or office above", "Rising heat from below", "Cool the lower floor, or the upper one never settles"],
            ["Store room", "Infrequent use, closed door", "Often the cheapest unit, run only when needed"],
            ["Entrance", "Door traffic, open all day", "An air curtain matters more than an extra half HP"],
          ],
        },
      },
      {
        heading: "Sequence it with the fit-out, not after it",
        paragraphs: [
          "Almost every shoplot installation that goes wrong went wrong on sequence rather than on equipment. These six steps are in the order that avoids rework.",
        ],
        bullets: [
          "Ceiling height and the route for pipe and cable agreed before the ceiling grid goes up.",
          "Electrical capacity confirmed with the unit schedule, not after the units arrive.",
          "Outdoor position agreed with the landlord or management, in writing.",
          "Condensate route planned to a drain, not to the back lane.",
          "Units hung and piped before the ceiling is closed, with the route photographed.",
          "Commissioning and a written schedule of which unit serves which zone, before opening.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kedai ialah masalah beban yang berbeza",
        paragraphs: [
          "Bilik tidur 20 m² dengan satu tingkap memerlukan kira-kira 1 hingga 1.5 HP. Kedai 20 m² dengan muka kaca penuh menghadap barat, pintu yang terbuka setiap dua minit, dan lapan orang di dalam boleh memerlukan dua kali ganda. Menganggar mengikut keluasan lantai sahaja ialah cara perniagaan berakhir dengan unit yang berjalan sepanjang hari dan tidak cukup sejuk.",
          "Tiga perkara mendorong penambahan haba komersial: keluasan dan orientasi kaca, bilangan orang (setiap orang kira-kira 100 W haba), dan peralatan — peti sejuk, ketuhar, pemapar sejuk, pelayan, pengering rambut, peralatan gim.",
          "Jika muka kedai berkaca dan tidak berlindung, minta pengiraan beban yang mengambil kira perkara itu. Pembekal yang memberi sebut harga semata-mata berdasarkan kaki persegi sedang meneka.",
        ],
      },
      {
        heading: "Kaset, gantung siling atau split biasa",
        paragraphs: [
          "Kaset siling ialah lalai untuk runcit dan pejabat: ia masuk dalam grid 600×600, mengedar udara ke empat arah, dan kelihatan disengajakan. Ia memerlukan 250 hingga 300 mm ruang siling, dan ruang itu mesti boleh diakses untuk servis.",
          "Unit gantung siling sesuai untuk ruang panjang dan sempit — koridor, bengkel, deretan meja — kerana ia menghantar udara sepanjang ruang dari satu badan. Sistem bersalur dan tersorok di luar apa yang kami pasang, begitu juga unit tingkap: tiada baris yang diluluskan untuk kedua-duanya, dan kami lebih suka berkata begitu di sini daripada selepas tinjauan.",
          "Split dinding kekal paling murah dan paling mudah diservis, dan banyak pejabat menggunakannya di sepanjang dinding perimeter. Ia pilihan komersial yang sah, bukan pengurangan.",
        ],
      },
      {
        heading: "Kelulusan sebelum sesiapa menggerudi",
        paragraphs: [
          "Jika anda di bangunan terurus atau kedai strata, JMB atau pejabat pengurusan mengawal kedudukan unit luaran, rupa fasad, dan sering juga waktu kerja dibenarkan. Dapatkan kelulusan bertulis sebelum krew tiba; pendakap yang dipasang di tempat salah boleh diarahkan ditanggalkan.",
          "Kondensor perlukan tempat membuang haba. Di kedai dengan laman servis belakang, laman itu mungkin dikongsi, dan meniup udara panas ke tingkap dapur jiran ialah cara pertelingkahan bermula.",
          "Jika kedai memerlukan kuasa tiga fasa atau papan kecil baharu, itu kerja kontraktor elektrik dan kelulusan berasingan daripada pihak bekalan. Rancangkannya sebelum tarikh aircond, bukan selepasnya.",
        ],
      },
      {
        heading: "Susun ia bersama kerja ubah suai",
        paragraphs: [
          "Urutan betul ialah: grid siling ditanda, laluan paip dan saliran dirancang, kerja kasar aircond siap, kemudian siling ditutup, kemudian sambungan akhir dan pentauliahan. Melakukannya selepas siling terpasang bermakna memotong panel akses atau membawa trunki permukaan merentasi cat baharu.",
          "Saliran ialah perkara yang merosakkan kedai. Kaset perlukan kecerunan ke titik pembuangan, dan jika ruang siling tidak membenarkannya, anda perlukan pam kondensat — yang memerlukan kuasa, dan yang akhirnya rosak. Rancang saliran graviti jika ada apa-apa cara.",
          "Untuk deretan kedai dalam pembangunan baharu, periksa sama ada pemaju menyediakan birai kondensor dan titik saliran bersama. Menggunakannya lebih murah dan mengelakkan pertikaian fasad kemudian.",
        ],
      },
      {
        heading: "Waktu perniagaan dan masa henti",
        paragraphs: [
          "Kebanyakan pemasangan komersial berlaku sebelum buka atau selepas tutup, dan penjadualan di luar waktu biasa membawa caj buruh tambahan. Ia masih selalunya lebih murah daripada kehilangan sehari pendapatan.",
          "Pemasangan besar boleh dilakukan berperingkat: unit dalaman dan paip satu malam, kondensor dan pentauliahan malam berikutnya. Minta urutan bertulis dengan apa yang akan dan tidak akan berfungsi pada akhir setiap malam.",
          "Jika kedai mesti kekal buka, jangkakan perlindungan — pelapik lantai, kain habuk, dan zon kerja. Nyatakan awal-awal; krew yang tiba tanpa penutup akan mengotorkan stok anda.",
        ],
      },
      {
        heading: "Apa yang dijangka selepas itu",
        paragraphs: [
          "Unit komersial berjalan jauh lebih lama daripada domestik — 10 hingga 12 jam sehari, enam hari seminggu. Itu mengubah selang penyelenggaraan: penapis setiap dua hingga empat minggu secara dalaman, pembersihan profesional setiap tiga bulan, bukan setiap enam.",
          "Minta jadual servis dan buku log semasa serah tugas, dengan setiap kaset dilabel sepadan jadual. Tuan rumah dan francais semakin meminta rekod itu, dan perjanjian sewa mungkin mewajibkannya.",
          "Akhir sekali, simpan lukisan sebagaimana-dibina — di mana paip berjalan, di mana saliran dibuang, pemutus mana memberi kuasa kepada unit mana. Juruteknik seterusnya, mungkin bertahun kemudian, akan berterima kasih, dan ia menghalang seseorang menggerudi menembusi talian refrigeran semasa ubah suai.",
        ],
      },
      {
        heading: "Dari mana beban datang, zon demi zon",
        paragraphs: [
          "Kedai gagal menyejuk atas sebab yang kelihatan dalam pelan, sebelum mana-mana unit dipilih. Setiap zon ada sumber habanya sendiri, dan menyesuaikan seluruh tingkat daripada satu angka ialah cara bahagian hadapan menjadi panas.",
        ],
        table: {
          head: ["Zon", "Sumber haba utama", "Apa yang ia ubah"],
          rows: [
            ["Muka depan kaca", "Perolehan solar, terburuk pada petang", "Perlu kapasiti sendiri, atau lindungan, atau kedua-duanya"],
            ["Lantai runcit dalam", "Orang dan lampu", "Beban sekata, jadi liputan sekata lebih penting daripada saiz"],
            ["Dapur atau kawasan penyediaan", "Haba memasak dan pengekstrakan", "Pengekstrakan tidak boleh menyedut udara sejuk keluar"],
            ["Mezanin atau pejabat atas", "Haba naik dari bawah", "Sejukkan lantai bawah, atau yang atas tidak akan stabil"],
            ["Bilik simpanan", "Jarang digunakan, pintu tertutup", "Selalunya unit termurah, dijalankan bila perlu"],
            ["Pintu masuk", "Lalu lintas pintu, terbuka sepanjang hari", "Tirai udara lebih penting daripada tambahan setengah HP"],
          ],
        },
      },
      {
        heading: "Susun dengan kerja ubah suai, bukan selepasnya",
        paragraphs: [
          "Hampir setiap pemasangan kedai yang bermasalah bermasalah pada urutan dan bukan pada peralatan. Enam langkah ini mengikut urutan yang mengelakkan kerja semula.",
        ],
        bullets: [
          "Ketinggian siling dan laluan paip serta kabel dipersetujui sebelum grid siling dipasang.",
          "Kapasiti elektrik disahkan dengan jadual unit, bukan selepas unit tiba.",
          "Kedudukan luaran dipersetujui dengan tuan tanah atau pengurusan, secara bertulis.",
          "Laluan kondensat dirancang ke saliran, bukan ke lorong belakang.",
          "Unit digantung dan dipaip sebelum siling ditutup, dengan laluan digambar.",
          "Pentauliahan dan jadual bertulis unit mana menyajikan zon mana, sebelum dibuka.",
        ],
      },
    ],
    zh: [
      {
        heading: "店面是另一种负荷问题",
        paragraphs: [
          "20 平方米、一扇窗的卧室大约 1 到 1.5 匹。20 平方米的店面、整面玻璃朝西、门每两分钟开一次、里面八个人 —— 可能要双倍。只按面积算匹数，就是商家最后得到「整天开着却总是不够冷」的原因。",
          "商业热负荷有三个推手：玻璃面积与朝向、人数（每人约 100 W 热量）、设备 —— 冰箱、烤箱、冷藏展示柜、服务器、吹风机、健身器材。",
          "门面是玻璃又没有遮阳的，要求对方把这块算进负荷计算里。只按平方英尺报价的供应商，是在猜。",
        ],
      },
      {
        heading: "卡式、吊顶机，还是普通挂机",
        paragraphs: [
          "天花卡式是零售和办公室的默认选择：嵌进 600×600 的吊顶格，四面送风，看起来是设计过的。它要 250 到 300 mm 的吊顶空间，而且这块空间必须留检修口。",
          "吊顶机适合长而窄的空间 —— 走廊、工场、一排座位 —— 因为它用一个机身把风沿着房间长边送出去。风管机与隐藏式系统不在我们安装的范围内，窗口机也是：两者都没有核准价目行，我们宁愿在这里说清楚，而不是看过现场才说。",
          "挂机仍然最便宜、最好修，很多办公室沿外墙一排就是挂机。这是正当的商业选择，不是降级。",
        ],
      },
      {
        heading: "动钻之前的批准",
        paragraphs: [
          "在有管理的建筑或分层店面里，JMB 或管理处管室外机位置、外立面观感，往往还管可以施工的时段。开工前拿到书面批准；支架装错位置，是可以被要求拆掉的。",
          "冷凝器要有地方排热。店面后面的后勤院子可能是共用的，把热风对着邻居厨房窗吹，就是纠纷的开始。",
          "如果店要三相电或新增分电箱，那是电气承包商的事，还要另外向供电方申请。排在装冷气之前办，不是之后。",
        ],
      },
      {
        heading: "和装修排好顺序",
        paragraphs: [
          "正确顺序是：吊顶网格放线、管道与排水走线定案、冷气粗装完成、封板、最后接驳与调试。等吊顶封好才做，就得开检修口，或者沿着新漆的墙走明管。",
          "排水是毁掉店面的那一项。卡式机要有坡度通到排水点；吊顶空间做不到，就得上冷凝水泵 —— 要电，而且迟早会坏。只要有任何办法，都设计成重力排水。",
          "新开发项目的整排店面，先确认开发商有没有留共用冷凝器平台和排水点。用了更便宜，也免掉日后外立面的争议。",
        ],
      },
      {
        heading: "营业时间与停工",
        paragraphs: [
          "多数商业安装排在开门前或打烊后，超出正常时段要另计人工。通常还是比损失一天营业额便宜。",
          "大工程可以分段：第一晚装室内机和管路，第二晚装冷凝器并调试。要求一份书面顺序表，写清每晚收工时什么能用、什么不能用。",
          "店必须照常营业的，就要有防护 —— 地面保护、防尘布、施工分区。提前讲明；不带保护材料就进场的队伍，会把你的货弄脏。",
        ],
      },
      {
        heading: "之后该期待什么",
        paragraphs: [
          "商用机运行时间远多于家用 —— 一天 10 到 12 小时，一周六天。保养周期因此不同：滤网自己每两到四周洗，专业清洗每三个月一次，不是每半年。",
          "交接时要一份保养排程和一本记录簿，每台卡式机贴的标签要和排程对得上。房东和连锁总部越来越会要这份记录，租约也可能写明。",
          "最后，留着竣工图 —— 管路怎么走、排水排到哪、哪个断路器供哪台机。几年后的下一位技师会感谢你，也能防止有人在装修时一钻打通冷媒管。",
        ],
      },
      {
        heading: "负荷从哪里来，一个区一个区看",
        paragraphs: [
          "店铺吹不冷，原因在图纸上就看得见，而且早在选机之前。每个区有自己的热源；用同一个数字去配整层，就是前半间永远热的原因。",
        ],
        table: {
          head: ["区域", "主要热源", "它改变了什么"],
          rows: [
            ["玻璃门面", "太阳得热，下午最凶", "要单独算冷量，或者遮阳，或者两者都要"],
            ["深处卖场", "人和灯", "负荷均匀，所以「铺得均匀」比「配得大」更重要"],
            ["厨房或备餐区", "煮食热和抽风", "抽风不能把冷气一起抽走"],
            ["夹层或楼上办公室", "下面升上来的热", "要先冷低层，否则上层永远定不下来"],
            ["储藏室", "用得少、门常关", "通常最便宜的一台就够，需要时才开"],
            ["入口", "一整天开门的进出", "风幕比多半匹机更解决问题"],
          ],
        },
      },
      {
        heading: "跟装修排顺序，不是等装修完",
        paragraphs: [
          "几乎每一个出问题的店铺安装，问题出在顺序上，不是设备上。这六步的顺序，能避免返工。",
        ],
        bullets: [
          "在做天花龙骨之前，定好天花高度和管、线的走向。",
          "拿设备清单去核电力容量，不要等机器到了才看。",
          "室外机位置跟业主或管理处谈定，写在纸上。",
          "冷凝水规划到排水点，不是排到后巷。",
          "封天花之前把机器挂好、管接好，并拍下路线。",
          "开业之前做调试，并留下一张「哪台机器管哪个区」的表。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "commercial"],
    problems: ["notCooling", "weakAirflow"],
  },
  faqs: {
    en: [
      {
        question: "Can the air-cond go in before the shop is ready?",
        answer: "It should, and it usually must: the pipe route and the ceiling are decided together. What has to wait is commissioning, because running a new unit in a shop full of plaster dust is how a coil gets blocked in its first week.",
      },
      {
        question: "How many days does a shoplot installation take?",
        answer: "It depends on the unit count and the ceiling access, and it is decided by the fit-out rather than by us. What can be given in advance is the number of crew-days for the air-cond portion, and a slot that fits around the other trades.",
      },
      {
        question: "Do we have to close the shop for the work?",
        answer: "For a new fit-out, no — the work happens before opening. For a unit replacement in a trading shop, the visit is scheduled in a window that suits you, and it is worth telling us at booking whether the shop can be closed or must keep trading.",
      },
      {
        question: "Does a shoplot need a fresh-air system as well?",
        answer:
          "If it holds people for hours with the doors shut, yes, by regulation and by sense. A split or cassette recirculates; it does not bring in oxygen. Ask what the fresh-air provision is before the ceiling closes.",
      },
      {
        question: "Can installation start before the fit-out is finished?",
        answer:
          "The pipe routes and the ceiling voids should be done first, the units hung before the ceiling goes up, and commissioning last. Doing it the other way round means opening finished surfaces.",
      },
    ],
    ms: [
      {
        question: "Bolehkah aircond dipasang sebelum kedai siap?",
        answer: "Patut, dan biasanya mesti: laluan paip dan siling diputuskan bersama. Yang perlu menunggu ialah pentauliahan, kerana menjalankan unit baharu di kedai penuh habuk plaster ialah cara gegelung tersumbat pada minggu pertama.",
      },
      {
        question: "Berapa hari pemasangan kedai mengambil masa?",
        answer: "Ia bergantung pada bilangan unit dan akses siling, dan ia ditentukan oleh kerja ubah suai dan bukan oleh kami. Yang boleh diberi awal ialah bilangan hari-krew untuk bahagian aircond, dan slot yang sesuai dengan tukang lain.",
      },
      {
        question: "Perlukah kami menutup kedai untuk kerja itu?",
        answer: "Untuk ubah suai baharu, tidak — kerja berlaku sebelum dibuka. Untuk penggantian unit di kedai yang beroperasi, lawatan dijadualkan dalam tetingkap yang sesuai, dan wajar memberitahu kami semasa menempah sama ada kedai boleh ditutup atau mesti terus beroperasi.",
      },
      {
        question: "Adakah shoplot memerlukan sistem udara segar juga?",
        answer:
          "Jika ia menampung orang berjam-jam dengan pintu tertutup, ya, dari segi peraturan dan akal. Split atau cassette mengitar semula udara; ia tidak membawa oksigen. Tanya apa peruntukan udara segar sebelum siling ditutup.",
      },
      {
        question: "Bolehkah pemasangan bermula sebelum kerja dalaman selesai?",
        answer:
          "Laluan paip dan ruang siling perlu dibuat dahulu, unit digantung sebelum siling dinaikkan, dan pentauliahan terakhir. Urutan sebaliknya bermakna membuka permukaan yang sudah siap.",
      },
    ],
    zh: [
      {
        question: "店还没弄好，能先装冷气吗？",
        answer: "应该先装，而且通常必须：管路和天花是一起定的。要等的是调试 —— 在满是灰泥粉的店里开新机，就是第一周把盘管堵掉的做法。",
      },
      {
        question: "店铺安装要几天？",
        answer: "看台数和天花通道，而且是装修进度决定的，不是我们决定的。能提前给的是「冷气部分需要几个工日」，以及一个能配合其他工种的档期。",
      },
      {
        question: "施工期间店铺要停业吗？",
        answer: "新装修的店不用，开业前做完。已经在营业的店换机，会按您合适的时段排；预约时请告诉我们，店是可以关，还是必须继续做生意。",
      },
      {
        question: "店铺也需要新风系统吗？",
        answer:
          "如果门关着、一待就是几个小时，需要 —— 按规范也需要，按道理也需要。分体机或天花机只是循环室内空气，不会送进氧气。吊顶封板前先问清新风怎么安排。",
      },
      {
        question: "装修还没做完可以先装空调吗？",
        answer:
          "要先走管、留好吊顶空间，吊顶封板前把机器挂上，最后调试。顺序反了，就得拆开已经做好的饰面。",
      },
    ],
  },
  };

export default post;
