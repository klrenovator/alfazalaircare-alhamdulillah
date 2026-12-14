import type { BlogPost } from "@/lib/content/types";

/**
 * "How long does it take" is usually asked so the customer knows whether to
 * take leave. This answers it in hours, and explains what eats the hours.
 */
const post: BlogPost = {
  slug: "aircond-installation-timeline",
  categoryKey: "guides",
  category: { en: "Installation", ms: "Pemasangan", zh: "安装" },
  title: {
    en: "How long does an air-cond installation take? An honest timeline",
    ms: "Berapa lama pemasangan aircond diambil? Garis masa yang jujur",
    zh: "装一台冷气要多久？一条诚实的时间线",
  },
  excerpt: {
    en: "Two to four hours for a normal wall unit, and the four things that turn it into a full day. What should be happening at every stage, so you can tell if it is being rushed.",
    ms: "Dua hingga empat jam untuk unit dinding biasa, dan empat perkara yang menjadikannya sehari penuh. Apa yang patut berlaku pada setiap peringkat, supaya anda tahu sama ada kerja itu dipercepatkan.",
    zh: "一般壁挂机两到四小时，以及会把它拖成整整一天的四个因素。每个阶段该发生什么 —— 让您看得出有没有在赶工。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-installation-timeline.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An installer on a ladder drilling a wall for an air-cond bracket while a second installer unwinds copper pipe",
      ms: "Pemasang di atas tangga menggerudi dinding untuk braket aircond sementara pemasang kedua menggulung paip tembaga",
      zh: "一名安装工在梯子上为冷气支架钻孔，另一名在展开铜管",
    },
  },
  body: {
    en: [
      {
        heading: "The short answer",
        paragraphs: [
          "One standard wall-mounted unit, in a normal room, with the outdoor unit reachable: two to four hours from arrival to handover. A crew that knows the building can do two units in a day; three is a long day and usually means one of them was rushed.",
          "Anything outside \"standard\" adds time proportionally, and the four things below are what turn a morning into a full day.",
        ],
      },
      {
        heading: "Where the hours actually go",
        paragraphs: [
          "Site survey and marking, about 20 minutes — where the indoor unit goes, where the outdoor unit fits, and the shortest route between them through the wall. This is the stage where a good installer asks about a wardrobe that is about to arrive, or a beam that cannot be drilled.",
          "Mounting and drilling, 30 to 60 minutes. A concrete wall takes longer than plasterboard, and a 300 mm wall takes longer than 150 mm.",
          "Pipe run, 30 to 90 minutes. Bending copper without kinking it, running the drain on a continuous fall, and taping the pair together neatly takes longer than running it badly.",
          "Vacuum, 30 minutes minimum. This is the step that cannot be shortened — the pump needs time to pull the system down and hold it. A crew that is finished \"in twenty minutes\" did not vacuum.",
          "Commissioning, 20 to 30 minutes: pressure readings, temperature difference across the coil, drain test, remote pairing, and a walkthrough of what you have.",
        ],
      },
      {
        heading: "The four things that make it a full day",
        paragraphs: [
          "A long pipe run. Beyond seven metres the work grows: more pipe, more brackets, more chance the outdoor unit ends up somewhere awkward. A fifteen-metre run through three rooms is a different job from a four-metre run through one wall.",
          "Height. A high-floor unit with the outdoor unit on a ledge or a service yard means working at height, sometimes with rope access, sometimes with a permit from the building. That is not faster with more people — it is slower by design.",
          "Concealed piping. If the pipes have to go inside a wall or a ceiling, the day includes cutting, routing and making good. Agree who patches and paints before the crew arrives.",
          "An electrical point that does not exist. If the room has no dedicated circuit, the job becomes two trades. Sometimes that is a second visit.",
        ],
      },
      {
        heading: "What you should see, stage by stage",
        paragraphs: [
          "Before drilling: a discussion about position, and a check that the indoor unit will not blow directly onto a bed or a sofa. After mounting: a spirit level shown to you. During the pipe run: the drain falling continuously, with no upward section.",
          "Before the gas is released: a vacuum pump connected and running, then held. After: gauge readings shown, and the drain tested with actual water, not a look.",
          "If any of those is skipped, ask. A rushed installation still cools on day one — it fails in year two.",
        ],
      },
      {
        heading: "How to make the day shorter",
        paragraphs: [
          "Clear the room and the path to the outdoor unit. Move the furniture, take down what is on the wall, and make sure someone is home to answer questions about position.",
          "Decide the unit positions before the crew arrives if you can. The single biggest delay in most installs is a fifteen-minute debate about which wall looks better.",
          "Have the electrical point ready, or tell the installer in advance that it is not. That one sentence is often the difference between one visit and two.",
        ],
      },
      {
        heading: "What to expect on the invoice",
        paragraphs: [
          "Our standard installation is RM 360 for a wall-mounted 1.0–1.5 HP unit, which includes the standard bracket, the power switch, seven feet of copper, seven feet of wiring, ten feet of drain and ten feet of insulation, the vacuum, and the commissioning test. Anything beyond that — a larger capacity, an extra electrical point or a second-storey outdoor position — is a separate line item quoted before the visit.",
          "Ask for those extras to be quoted before the visit, not discovered at 4 pm when the room is already drilled.",
        ],
      },
      {
        heading: "A normal day, hour by hour",
        paragraphs: [
          "This is the sequence a wall unit installation follows, and the order is not decorative: each stage protects the one after it. If a crew skips to the end, the unit will still cool — for a while.",
        ],
        table: {
          head: ["Stage", "What happens", "Why it cannot be rushed"],
          rows: [
            ["Survey and mark", "Position agreed, bracket height set, pipe route walked", "A hole in the wrong place is a wall repair"],
            ["Bracket and cores", "Bracket fixed, hole cored with the fall", "The drain needs a slope from the first hole"],
            ["Pipe and cable", "Line set run, insulated, clipped, cable sized", "Insulation and support are what nobody photographs"],
            ["Vacuum", "Line set evacuated before release", "Moisture left inside becomes acid and ice"],
            ["Charge and test", "Gas checked by pressure, unit run, drain watched", "This is where a leak is found, not later"],
            ["Handover", "Temperature read at the vent, remote explained", "The only stage the customer usually sees"],
          ],
        },
      },
      {
        heading: "What actually delays a job",
        paragraphs: [
          "Installations run late for the same handful of reasons, and most of them can be removed before the crew arrives. Each one below adds time that has nothing to do with the machine.",
        ],
        bullets: [
          "Furniture still in front of the wall where the indoor unit goes.",
          "The management office approval not yet issued, so the crew waits at the guardhouse.",
          "No lift booking, so pipe and ladders go up the stairs.",
          "An old unit still running on the same point, which must be dismantled first.",
          "A pipe route that crosses a beam nobody mentioned on the phone.",
        ],
      },
    ],
    ms: [
      {
        heading: "Jawapan ringkas",
        paragraphs: [
          "Satu unit dinding standard, dalam bilik biasa, dengan unit luar yang boleh dicapai: dua hingga empat jam dari ketibaan hingga penyerahan. Kru yang mengenali bangunan boleh siapkan dua unit dalam sehari; tiga bermakna hari yang panjang dan biasanya salah satunya dipercepatkan.",
          "Apa-apa di luar \"standard\" menambah masa secara berkadar, dan empat perkara di bawah inilah yang mengubah pagi menjadi sehari penuh.",
        ],
      },
      {
        heading: "Ke mana jam itu sebenarnya pergi",
        paragraphs: [
          "Tinjauan lokasi dan penandaan, kira-kira 20 minit — di mana unit dalaman diletakkan, di mana unit luaran muat, dan laluan terpendek antara keduanya menembusi dinding. Di peringkat inilah pemasang yang baik bertanya tentang almari yang akan tiba, atau rasuk yang tidak boleh digerudi.",
          "Pemasangan dan penggerudian, 30 hingga 60 minit. Dinding konkrit mengambil masa lebih lama daripada papan plaster, dan dinding 300 mm lebih lama daripada 150 mm.",
          "Larian paip, 30 hingga 90 minit. Membengkokkan tembaga tanpa tersepit, mengalirkan saliran pada cerun berterusan, dan membalut kedua-duanya dengan kemas mengambil masa lebih lama daripada membuatnya secara semberono.",
          "Vakum, sekurang-kurangnya 30 minit. Inilah langkah yang tidak boleh dipendekkan — pam memerlukan masa untuk menurunkan sistem dan menahannya. Kru yang \"siap dalam dua puluh minit\" tidak membuat vakum.",
          "Pentauliahan, 20 hingga 30 minit: bacaan tekanan, perbezaan suhu merentasi gegelung, ujian saliran, pemasangan remote, dan penerangan tentang apa yang anda miliki.",
        ],
      },
      {
        heading: "Empat perkara yang menjadikannya sehari penuh",
        paragraphs: [
          "Larian paip panjang. Melebihi tujuh meter kerja bertambah: lebih banyak paip, lebih banyak braket, lebih besar kemungkinan unit luar berakhir di tempat janggal. Larian lima belas meter melalui tiga bilik ialah kerja yang berbeza daripada larian empat meter melalui satu dinding.",
          "Ketinggian. Unit tingkat tinggi dengan unit luar di birai atau ruang servis bermakna bekerja pada ketinggian, kadangkala dengan akses tali, kadangkala dengan permit bangunan. Ia tidak menjadi lebih cepat dengan lebih ramai orang — ia lebih perlahan secara reka bentuk.",
          "Paip tersembunyi. Jika paip perlu masuk dalam dinding atau siling, hari itu termasuk memotong, melalukan dan membaik pulih. Sepakati siapa yang menampal dan mengecat sebelum kru tiba.",
          "Titik elektrik yang tidak ada. Jika bilik tiada litar khusus, kerja menjadi dua bidang. Kadangkala itu lawatan kedua.",
        ],
      },
      {
        heading: "Apa yang patut anda lihat, peringkat demi peringkat",
        paragraphs: [
          "Sebelum menggerudi: perbincangan tentang kedudukan, dan semakan bahawa unit dalaman tidak akan menghembus terus ke katil atau sofa. Selepas pemasangan: aras spirit ditunjukkan kepada anda. Semasa larian paip: saliran menurun berterusan, tanpa bahagian menaik.",
          "Sebelum gas dilepaskan: pam vakum disambung dan berjalan, kemudian ditahan. Selepas: bacaan tolok ditunjukkan, dan saliran diuji dengan air sebenar, bukan hanya dipandang.",
          "Jika mana-mana satu dilangkau, tanya. Pemasangan yang dipercepatkan tetap sejuk pada hari pertama — ia gagal pada tahun kedua.",
        ],
      },
      {
        heading: "Cara memendekkan hari itu",
        paragraphs: [
          "Kosongkan bilik dan laluan ke unit luar. Alihkan perabot, turunkan apa yang tergantung di dinding, dan pastikan ada orang di rumah untuk menjawab soalan tentang kedudukan.",
          "Tentukan kedudukan unit sebelum kru tiba jika boleh. Kelewatan terbesar dalam kebanyakan pemasangan ialah perdebatan lima belas minit tentang dinding mana yang lebih cantik.",
          "Sediakan titik elektrik, atau beritahu pemasang lebih awal bahawa ia tiada. Satu ayat itu selalunya perbezaan antara satu lawatan dan dua.",
        ],
      },
      {
        heading: "Apa yang dijangka pada invois",
        paragraphs: [
          "Pemasangan standard kami RM 360 untuk unit dinding 1.0–1.5 HP, termasuk braket standard, suis kuasa, tujuh kaki tembaga, tujuh kaki pendawaian, sepuluh kaki saliran dan sepuluh kaki penebat, vakum, serta ujian pentauliahan. Apa-apa melebihi itu — kapasiti lebih besar, titik elektrik tambahan atau kedudukan unit luar di tingkat dua — ialah item berasingan yang disebut harga sebelum lawatan.",
          "Minta item tambahan itu disebut harga sebelum lawatan, bukan ditemui pada pukul 4 petang ketika bilik sudah digerudi.",
        ],
      },
      {
        heading: "Hari biasa, jam demi jam",
        paragraphs: [
          "Ini urutan pemasangan unit dinding, dan urutannya bukan hiasan: setiap peringkat melindungi peringkat selepasnya. Jika krew melompat ke hujung, unit tetap menyejuk — untuk seketika.",
        ],
        table: {
          head: ["Peringkat", "Apa yang berlaku", "Kenapa tidak boleh dicepatkan"],
          rows: [
            ["Tinjauan dan tanda", "Kedudukan dipersetujui, ketinggian braket ditetapkan, laluan paip ditelusuri", "Lubang di tempat salah bermakna membaiki dinding"],
            ["Braket dan teras", "Braket dipasang, lubang diteras dengan cerun", "Saliran perlukan cerun dari lubang pertama"],
            ["Paip dan kabel", "Set paip ditarik, ditebat, diklip, kabel bersaiz", "Penebat dan sokongan ialah yang tiada siapa ambil gambar"],
            ["Vakum", "Set paip divakum sebelum dilepaskan", "Kelembapan yang tertinggal menjadi asid dan ais"],
            ["Cas dan ujian", "Gas diperiksa melalui tekanan, unit dijalankan, saliran diperhati", "Di sinilah kebocoran ditemui, bukan kemudian"],
            ["Serah terima", "Suhu dibaca di lubang angin, remote dijelaskan", "Satu-satunya peringkat yang pelanggan biasanya nampak"],
          ],
        },
      },
      {
        heading: "Apa yang sebenarnya melambatkan kerja",
        paragraphs: [
          "Pemasangan lewat kerana beberapa sebab yang sama, dan kebanyakannya boleh dihapuskan sebelum krew tiba. Setiap satu di bawah menambah masa yang tiada kaitan dengan mesin.",
        ],
        bullets: [
          "Perabot masih di hadapan dinding tempat unit dalaman akan dipasang.",
          "Kelulusan pejabat pengurusan belum dikeluarkan, jadi krew menunggu di pondok pengawal.",
          "Tiada tempahan lif, jadi paip dan tangga naik melalui tangga.",
          "Unit lama masih berjalan pada titik sama, yang mesti ditanggalkan dahulu.",
          "Laluan paip melintasi rasuk yang tiada siapa sebut di telefon.",
        ],
      },
    ],
    zh: [
      {
        heading: "简短的答案",
        paragraphs: [
          "一台标准壁挂机、普通房间、室外机够得着：从进门到交接两到四小时。熟悉这栋楼的工班，一天两台没问题；三台就是长工，通常代表其中一台在赶。",
          "任何「不标准」都会按比例加时间，而下面这四件事，就是把一个上午变成一整天的那四件事。",
        ],
      },
      {
        heading: "时间到底花在哪里",
        paragraphs: [
          "看场地、定位置，约 20 分钟 —— 室内机放哪、室外机塞哪、中间穿墙的最短路线。这一步，好的师傅会问：是不是要买新衣柜？那道梁能不能钻？",
          "打孔安装，30 到 60 分钟。混凝土墙比石膏板久，300 mm 的墙比 150 mm 的久。",
          "走管，30 到 90 分钟。弯铜管不瘪、排水一路向下、两条管包扎整齐 —— 认真做，比随便做慢得多。",
          "抽真空，至少 30 分钟。这一步没法缩短 —— 泵要把系统抽下去、再稳住。二十分钟就「完工」的，没抽。",
          "调试，20 到 30 分钟：看压力、量盘管前后温差、试排水、配对遥控，再讲一遍您手上是什么。",
        ],
      },
      {
        heading: "会把它拖成整天的四件事",
        paragraphs: [
          "管拉得长。超过七米，活就变多：管更多、支架更多、室外机更容易落到尴尬的地方。穿三个房间拉十五米，和穿一道墙拉四米，是两份不同的工。",
          "高度。高层、室外机在窄檐或服务阳台，就是在高处作业，有时要绳降、有时要管理处批文。多叫几个人不会更快 —— 它的慢是设计出来的。",
          "暗管。管子要走墙里、天花板里，这一天就多了开槽、走管、收口。谁补墙、谁油漆，开工前讲好。",
          "没有电源点。房间没有独立回路，这活就变成两个工种的事，有时就是第二次上门。",
        ],
      },
      {
        heading: "每个阶段您该看到什么",
        paragraphs: [
          "钻孔前：讨论位置，并确认室内机不会直接对着床或沙发吹。装好机后：把水平尺拿给您看。走管时：排管一路向下，中间没有往上的一段。",
          "放冷媒前：真空泵接上、开动，然后保压。之后：给您看表压，排水要真的倒水试，不是看一眼。",
          "哪一步被跳过，就问。赶出来的安装第一天照样冷 —— 它在第二年才出问题。",
        ],
      },
      {
        heading: "怎么让这一天变短",
        paragraphs: [
          "清空房间和通往室外机的路线。挪家具、取下墙上的东西，并确保有人在家，能回答「装哪边」的问题。",
          "能提前定下两台机的位置就提前定。多数安装里最大的延误，是花十五分钟争论哪面墙好看。",
          "把电源点准备好；没准备好，就提前说。这一句话，常常就是「一次上门」和「两次」的差别。",
        ],
      },
      {
        heading: "单子上该有什么",
        paragraphs: [
          "标准安装为 RM 360，壁挂 1.0–1.5 匹，含标准支架、电源开关、七英尺铜管、七英尺电线、十英尺排水与十英尺保温、抽真空与调试。超出这些的 —— 更大匹数、加电源点、室外机装到二楼 —— 属于另外列项，会在上门前先报价。",
          "请在上门前把这些加项问清楚价，不要等到下午四点、墙已经打了才发现。",
        ],
      },
      {
        heading: "正常的一天，一小时一小时看",
        paragraphs: [
          "这是挂壁机安装的顺序，而顺序不是装饰：每一道都在保护后一道。如果班组直接跳到结尾，机器照样会冷 —— 冷一阵。",
        ],
        table: {
          head: ["阶段", "发生什么", "为什么不能赶"],
          rows: [
            ["勘察与定位", "定位置、定支架高度、走一遍管路", "孔打错地方，就是补墙"],
            ["支架与开孔", "装支架、带坡度开孔", "排水从第一个孔就得有坡"],
            ["管路与电线", "走管、包保温、固定、配线径", "保温和固定，是没人拍照的部分"],
            ["抽真空", "开阀之前先抽真空", "留在里面的水汽，会变成酸和冰"],
            ["充注与试机", "按压力核冷媒、开机、盯排水", "漏是在这里查出来的，不是以后"],
            ["交机", "读出风温度、讲遥控", "这通常是客人唯一看得见的一道"],
          ],
        },
      },
      {
        heading: "真正拖慢工程的是什么",
        paragraphs: [
          "装得慢，原因总是那几样，而且大多能在班组到场之前去掉。下面每一条，加的都不是机器的时间。",
        ],
        bullets: [
          "室内机要装的那面墙前面，家具还没挪开。",
          "管理处批文还没下来，班组在保安亭等。",
          "没订电梯，管子和梯子只能走楼梯。",
          "同一个点位上还有旧机在跑，得先拆。",
          "管路要穿梁，而电话里没人提过有梁。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["waterLeaking", "notCooling"],
  },
  faqs: {
    en: [
      {
        question: "Can a full installation really finish in one day?",
        answer: "For a single wall unit on an existing point, yes, and most of a day is normal. Where it changes is when cable has to be run, the route crosses a beam, or the outdoor position needs ledge work — those are the three things to raise when you book, not when the crew arrives.",
      },
      {
        question: "Does the crew need to come twice?",
        answer: "Sometimes: a survey visit first, then installation. On a straightforward replacement in the same position, one visit is usual. If the site needs a bracket fabricated or a new circuit, a second visit is the honest answer.",
      },
      {
        question: "Why does the vacuum stage take so long if it looks like nothing is happening?",
        answer: "Because nothing visible is happening, and that is the point. Moisture and air left in the line set react with the refrigerant and form acids and ice at the expansion device. A crew that skips it saves twenty minutes and costs the compressor years.",
      },
      {
        question: "Does a second unit on the same day double the time?",
        answer:
          "No, and that is why bulk installation is quoted per unit. The expensive part is the setup: access, the hole, the bracket and the vacuum pump. The second unit on the same wall reuses all of it, so each extra unit adds far less than the first.",
      },
      {
        question: "Can the installation be done while we are using the room?",
        answer:
          "For a wall unit, yes: the mess is the drilling and the water test, both short. For a cassette or anything needing ceiling work, the room is effectively out of use for the day. Plan the phasing before the day, not during it.",
      },
    ],
    ms: [
      {
        question: "Bolehkah pemasangan penuh benar-benar siap dalam sehari?",
        answer: "Untuk satu unit dinding pada titik sedia ada, ya, dan sebahagian besar hari itu normal. Ia berubah apabila kabel perlu ditarik, laluan melintasi rasuk, atau kedudukan luar memerlukan kerja birai — itulah tiga perkara untuk dibangkitkan semasa menempah, bukan semasa krew tiba.",
      },
      {
        question: "Adakah krew perlu datang dua kali?",
        answer: "Kadangkala: lawatan tinjauan dahulu, kemudian pemasangan. Pada penggantian mudah di kedudukan sama, satu lawatan biasa. Jika tapak memerlukan braket dibuat khas atau litar baharu, lawatan kedua ialah jawapan jujur.",
      },
      {
        question: "Kenapa peringkat vakum mengambil masa lama sedangkan tiada apa kelihatan berlaku?",
        answer: "Kerana tiada apa yang kelihatan berlaku, dan itulah maksudnya. Kelembapan dan udara yang tertinggal dalam set paip bertindak balas dengan refrigeran dan membentuk asid serta ais di alat pengembangan. Krew yang melangkaunya menjimatkan dua puluh minit dan merugikan kompressor bertahun-tahun.",
      },
      {
        question: "Adakah unit kedua pada hari yang sama menggandakan masa?",
        answer:
          "Tidak, dan sebab itulah pemasangan pukal disebut seunit. Bahagian yang mahal ialah persediaan: akses, lubang, braket dan pam vakum. Unit kedua di dinding yang sama menggunakan semuanya semula, jadi setiap unit tambahan menambah jauh lebih sedikit daripada yang pertama.",
      },
      {
        question: "Bolehkah pemasangan dilakukan ketika bilik masih digunakan?",
        answer:
          "Untuk unit dinding, boleh: kekacauan ialah gerudi dan ujian air, kedua-duanya singkat. Untuk cassette atau apa-apa yang memerlukan kerja siling, bilik itu praktikalnya tidak boleh digunakan sepanjang hari. Rancang peringkat sebelum hari itu, bukan semasa.",
      },
    ],
    zh: [
      {
        question: "整套安装真的一天能做完吗？",
        answer: "单台挂壁机、用现有点位，能，而且花掉大半天是正常的。会变的三种情况：要拉线、管路要穿梁、室外位置要做机位作业 —— 这三件事在预约时提出来，不要等班组到了才说。",
      },
      {
        question: "需要来两次吗？",
        answer: "有时要：先来看场地，再安装。同位置、同点位的简单换机，通常一次。要是需要另外做支架或新回路，来两次才是诚实的答案。",
      },
      {
        question: "抽真空那一段看着什么都没发生，为什么要那么久？",
        answer: "正因为什么都没发生 —— 那就是重点。留在管里的水汽和空气会跟冷媒反应，在膨胀装置那里生成酸和冰。跳过它，省二十分钟，赔上压缩机好几年。",
      },
      {
        question: "同一天装第二台会花双倍时间吗？",
        answer:
          "不会，这也是批量安装按台计价的原因。最贵的是准备：进场、开孔、支架与抽真空。同一面墙的第二台全部沿用，所以每多一台增加的时间远少于第一台。",
      },
      {
        question: "房间还在用的时候能施工吗？",
        answer:
          "壁挂机可以：主要的乱只是钻孔与试水，都很短。天花机或任何要动吊顶的工程，那个房间当天基本不能用。分段安排在开工前定，不要等现场再说。",
      },
    ],
  },
  };

export default post;
