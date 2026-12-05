import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "window-aircond-servicing",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Window air-cond servicing: what it costs, what goes wrong, and when to stop repairing one",
    ms: "Servis aircond tingkap: kosnya, apa yang rosak, dan bila berhenti membaikinya",
    zh: "窗机保养：多少钱、常见毛病，以及什么时候该停止修它",
  },
  excerpt: {
    en: "Window units are still everywhere in Malaysian shoplots and older homes. They are cheap to run and cheap to fix — until the chassis rusts through.",
    ms: "Unit tingkap masih ada di merata kedai dan rumah lama Malaysia. Murah digunakan dan murah dibaiki — sehingga casisnya berkarat habis.",
    zh: "马来西亚的店屋和老房子，窗机还到处都是。用起来便宜、修起来也便宜 —— 直到机壳锈穿为止。",
  },
  date: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/window-aircond-servicing.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A window air conditioner pulled partly out of its frame on a workbench, with its front grille and filter removed",
      ms: "Unit aircond tingkap ditarik separuh keluar dari rangkanya di atas bangku kerja, gril hadapan dan penapis ditanggalkan",
      zh: "窗机从窗框里抽出一半放在工作台上，前面板和滤网已拆下",
    },
  },
  body: {
    en: [
      {
        heading: "Why they are still worth keeping",
        paragraphs: [
          "A window unit needs no bracket, no piping, no vacuum and no installer. It slides into a frame, plugs into a 15-amp socket, and cools one room. For a shoplot back office, a guardhouse, a store room or a rental room, that simplicity is hard to beat.",
          "The trade-off is noise and efficiency. A window unit is typically 20 to 40 per cent less efficient than a modern inverter split of the same capacity, and the compressor sits in the same box as the fan, so you hear all of it.",
          "That does not make it wrong. It makes it a decision: cheap to buy and repair, more expensive to run, and best suited to rooms where nobody is trying to sleep.",
        ],
      },
      {
        heading: "What a proper service actually does",
        paragraphs: [
          "The unit comes out of the frame — that is the defining step. The front grille, filter and chassis cover come off, the evaporator and condenser coils are cleaned from both sides, the blower wheel and the drain tray are washed, and the drain channel is cleared.",
          "The unit is then checked for tilt. A window unit must sit very slightly nose-down towards the outside so condensate leaves the tray. If it tilts inward — which happens when a frame settles — water runs into the room, and no amount of cleaning fixes that.",
          "Finally, the frame seal is checked. A unit that rattles and lets hot air around the frame is wasting money on every hour it runs.",
        ],
      },
      {
        heading: "What it costs",
        paragraphs: [
          "Window units are priced separately from splits, and our rate card does not yet carry an approved window figure — so we quote it after seeing the unit rather than publishing a number we would have to change. The work is usually done at your premises with the unit on a sheet, or at the workshop if you can carry it in.",
          "Repairs are usually cheaper than on a split: a capacitor, a fan motor, a thermostat or a starting relay are all accessible without opening a sealed system, which is why window units can be kept alive for years.",
          "The exception is a gas leak. Once a window unit loses its charge, the repair involves finding the leak in a rusty coil, and on an older machine that is rarely worth it.",
        ],
      },
      {
        heading: "The faults you will actually meet",
        paragraphs: [
          "Water dripping inside: tilt, a blocked drain channel, or a tray full of sludge. Almost always a 20-minute fix during a service.",
          "Rattling and vibration: a loose chassis, a worn fan bush, or a frame that has shrunk away from the unit. Sometimes cured with foam strip, sometimes with a new bush.",
          "Icing on the coil, or the unit running continuously without cooling: low gas, a dirty condenser, or a failing compressor. The first two are cheap; the third usually ends the machine's life.",
        ],
      },
      {
        heading: "Replacing or keeping",
        paragraphs: [
          "The rule of thumb: if the chassis is sound and the repair is under about RM 250, repair it. A window unit that cools is worth more than the scrap value of its copper.",
          "If the casing is rusted through, the coil is leaking, or the compressor has failed on a unit over eight years old, replace it. At that point you are paying for a repair on a machine that will need another one next year.",
          "When you replace, consider a 1.0 HP inverter split if the room is used daily. The purchase price is higher, but the running cost difference of roughly RM 40 to RM 50 a month pays it back within a few years, and the noise difference is immediate.",
        ],
      },
      {
        heading: "Simple upkeep between services",
        paragraphs: [
          "Wash the filter every two to four weeks — on a window unit it pulls straight out of the front grille and rinses under a tap. This one habit is most of the difference between a machine that lasts ten years and one that lasts five.",
          "Vacuum the front grille and the exposed coil face gently, and keep the outside of the unit clear of curtains, boxes and plants so it can reject heat.",
          "If the unit is in a kitchen or a workshop, shorten the service interval to every six months. Grease and dust together set like a shell on the coil, and once that happens a normal clean will not remove it.",
        ],
      },
      {
        heading: "The six things that decide whether it lasts",
        paragraphs: [
          "A window unit has fewer parts than a split, which means each one carries more of the outcome. Six checks cover almost every failure these units actually have.",
        ],
        table: {
          head: ["Part", "What goes wrong", "How you notice"],
          rows: [
            ["Chassis and drain hole", "Water sits, the base rusts through", "Rust streaks on the wall below, water inside the room"],
            ["Coil, both sides", "Dust bridges the fins, airflow halves", "Weak air, long runtime, warm draught"],
            ["Blower wheel", "Felt-like dust mat on the blades", "Hum, less air, smell at start-up"],
            ["Filter", "Torn or clogged flat", "Visible, and cheap to replace"],
            ["Seals around the chassis", "Gaps let hot air straight back in", "The room never quite reaches its setpoint"],
            ["Drain pan slope", "Wrong tilt, so water goes inward", "Damp carpet or sill, not an overflow outside"],
          ],
        },
      },
      {
        heading: "Upkeep you can do in ten minutes a month",
        paragraphs: [
          "Window units are the only air-cond most people can genuinely look after without tools, which is why the neglected ones look so bad.",
        ],
        bullets: [
          "Slide the filter out, rinse it, and let it dry fully before it goes back.",
          "Wipe the front grille with a damp cloth — grease on the louvres is what yellows them.",
          "Check the drain hole at the back with a torch; a clear hole drains silently.",
          "Look at the seal strip around the chassis; replace it if it has gone hard or dropped off.",
          "Once a year, have the coil washed properly; the rest of the list will not fix a bridged coil.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mengapa ia masih wajar disimpan",
        paragraphs: [
          "Unit tingkap tidak perlukan pendakap, paip, vakum atau pemasang. Ia masuk ke rangka, dipasang ke soket 15 amp, dan menyejukkan satu bilik. Untuk pejabat belakang kedai, pondok pengawal, stor atau bilik sewa, kesederhanaan itu sukar ditandingi.",
          "Kekurangannya ialah bunyi dan kecekapan. Unit tingkap lazimnya 20 hingga 40 peratus kurang cekap daripada split inverter moden dengan kapasiti sama, dan pemampatnya berada dalam kotak yang sama dengan kipas, jadi semuanya kedengaran.",
          "Itu tidak menjadikannya salah. Ia menjadikannya keputusan: murah dibeli dan dibaiki, lebih mahal digunakan, dan paling sesuai untuk bilik yang tiada siapa cuba tidur.",
        ],
      },
      {
        heading: "Apa yang servis betul sebenarnya lakukan",
        paragraphs: [
          "Unit dikeluarkan dari rangkanya — itulah langkah penentunya. Gril hadapan, penapis dan penutup casis ditanggalkan, gegelung penyejat dan kondensor dicuci dari kedua-dua belah, roda blower dan dulang saliran dibasuh, dan saluran saliran dibersihkan.",
          "Kemudian unit diperiksa kecondongannya. Unit tingkap mesti duduk sedikit menurun ke arah luar supaya kondensat meninggalkan dulang. Jika ia condong ke dalam — yang berlaku apabila rangka mendap — air masuk ke bilik, dan tiada cucian boleh membaikinya.",
          "Akhir sekali, kedap rangka diperiksa. Unit yang berdetar dan membiarkan udara panas masuk di sekeliling rangka membazir wang pada setiap jam ia berjalan.",
        ],
      },
      {
        heading: "Berapa kosnya",
        paragraphs: [
          "Unit tingkap dinilai berasingan daripada split, dan kad kadar kami belum mempunyai angka tingkap yang diluluskan — jadi kami sebut harga selepas melihat unit dan bukan menerbitkan angka yang perlu diubah kemudian. Kerja biasanya dibuat di premis anda dengan unit di atas alas, atau di bengkel jika anda boleh membawanya.",
          "Pembaikan biasanya lebih murah daripada split: kapasitor, motor kipas, termostat atau relay permulaan semuanya boleh dicapai tanpa membuka sistem tertutup, sebab itu unit tingkap boleh dihidupkan bertahun-tahun.",
          "Pengecualiannya ialah kebocoran gas. Sebaik unit tingkap kehilangan cas, pembaikan melibatkan pencarian kebocoran dalam gegelung berkarat, dan pada mesin lama itu jarang berbaloi.",
        ],
      },
      {
        heading: "Kerosakan yang benar-benar anda temui",
        paragraphs: [
          "Air menitis ke dalam: kecondongan, saluran saliran tersumbat, atau dulang penuh enapcemar. Hampir selalu pembaikan 20 minit semasa servis.",
          "Berderak dan bergetar: casis longgar, busing kipas haus, atau rangka yang mengecut jauh dari unit. Kadangkala diubati dengan jalur busa, kadangkala dengan busing baharu.",
          "Ais pada gegelung, atau unit berjalan berterusan tanpa menyejukkan: gas rendah, kondensor kotor, atau pemampat yang gagal. Dua yang pertama murah; yang ketiga biasanya menamatkan hayat mesin.",
        ],
      },
      {
        heading: "Mengganti atau menyimpan",
        paragraphs: [
          "Petua mudah: jika casis kukuh dan pembaikan di bawah kira-kira RM 250, baiki. Unit tingkap yang menyejukkan lebih bernilai daripada nilai besi buruk tembaganya.",
          "Jika selongsong berkarat habis, gegelung bocor, atau pemampat gagal pada unit berusia lebih lapan tahun, ganti. Pada tahap itu anda membayar pembaikan pada mesin yang akan perlukan satu lagi tahun depan.",
          "Apabila mengganti, pertimbangkan split inverter 1.0 HP jika bilik digunakan setiap hari. Harga belian lebih tinggi, tetapi perbezaan kos operasi sekitar RM 40 hingga RM 50 sebulan membayarnya balik dalam beberapa tahun, dan perbezaan bunyinya serta-merta.",
        ],
      },
      {
        heading: "Penjagaan mudah antara servis",
        paragraphs: [
          "Cuci penapis setiap dua hingga empat minggu — pada unit tingkap ia tercabut terus dari gril hadapan dan dibilas di bawah paip. Tabiat tunggal ini ialah sebahagian besar perbezaan antara mesin yang tahan sepuluh tahun dan yang tahan lima.",
          "Vakum gril hadapan dan muka gegelung yang terdedah dengan lembut, dan pastikan bahagian luar unit bebas daripada langsir, kotak dan pokok supaya ia boleh membuang haba.",
          "Jika unit berada di dapur atau bengkel, pendekkan selang servis kepada setiap enam bulan. Gris dan habuk bersama mengeras seperti cangkerang pada gegelung, dan apabila itu berlaku cucian biasa tidak akan menanggalkannya.",
        ],
      },
      {
        heading: "Enam perkara yang menentukan sama ada ia bertahan",
        paragraphs: [
          "Unit tingkap ada lebih sedikit bahagian daripada split, bermakna setiap satu membawa lebih banyak hasil. Enam pemeriksaan meliputi hampir setiap kegagalan yang unit ini benar-benar alami.",
        ],
        table: {
          head: ["Bahagian", "Apa yang rosak", "Bagaimana anda perasan"],
          rows: [
            ["Casis dan lubang saliran", "Air bertakung, tapak berkarat menembusi", "Kesan karat pada dinding bawah, air dalam bilik"],
            ["Gegelung, kedua-dua sisi", "Habuk menjembatani sirip, aliran udara separuh", "Udara lemah, masa berjalan panjang, angin suam"],
            ["Roda blower", "Habus seperti felt pada bilah", "Dengung, kurang udara, bau semasa mula"],
            ["Penapis", "Koyak atau tersumbat rata", "Kelihatan, dan murah diganti"],
            ["Kedap di sekeliling casis", "Jurang membiarkan udara panas masuk semula", "Bilik tidak pernah cukup mencapai suhu ditetapkan"],
            ["Cerun dulang saliran", "Kecondongan salah, jadi air masuk ke dalam", "Karpet atau ambang lembap, bukan limpahan di luar"],
          ],
        },
      },
      {
        heading: "Penjagaan sepuluh minit sebulan",
        paragraphs: [
          "Unit tingkap ialah satu-satunya aircond yang benar-benar boleh dijaga tanpa alat oleh kebanyakan orang, sebab itulah yang diabaikan kelihatan begitu teruk.",
        ],
        bullets: [
          "Tarik penapis keluar, bilas, dan biarkan kering sepenuhnya sebelum dipasang semula.",
          "Lap gril hadapan dengan kain lembap — gris pada louvre itulah yang menguningkannya.",
          "Periksa lubang saliran di belakang dengan lampu; lubang yang jelas mengalir tanpa bunyi.",
          "Lihat jalur kedap di sekeliling casis; ganti jika ia mengeras atau tercabut.",
          "Setahun sekali, minta gegelung dicuci dengan betul; senarai selebihnya tidak akan membaiki gegelung yang tersumbat.",
        ],
      },
    ],
    zh: [
      {
        heading: "为什么它其实还值得留",
        paragraphs: [
          "窗机不需要支架、不需要铜管、不需要抽真空、不需要安装师傅。推进窗框、插上 15A 插座，就能吹冷一个房间。店屋后办公室、守卫亭、储藏室、出租房 —— 这种简单很难被取代。",
          "代价是吵和费电。同样能力的窗机，通常比现代变频挂机低效 20% 到 40%；压缩机跟风扇装在同一个箱子里，所有声音你都听得到。",
          "这不代表它错。它是一道选择题：买得便宜、修得便宜，用起来贵一点，最适合「没人在里面睡觉」的房间。",
        ],
      },
      {
        heading: "一次正规保养到底做什么",
        paragraphs: [
          "机器要从窗框里抽出来 —— 这是关键的一步。拆前格栅、滤网、机壳盖，蒸发器和冷凝器两面都洗，风轮和接水盘刷洗，排水槽通干净。",
          "然后查倾斜度。窗机必须朝室外微微下倾，冷凝水才走得掉。窗框沉降导致它往里倾的时候，水就往房间里流 —— 这个洗多少次都救不了。",
          "最后查窗框密封。机器在框里晃、四周漏热风的，每开一小时都在浪费钱。",
        ],
      },
      {
        heading: "多少钱",
        paragraphs: [
          "窗机与分体机分开计价，而我们的价目表目前还没有核准的窗机金额 —— 所以看过机器后才报价，而不是公布一个之后必须更改的数字。工程通常在你家铺张布就地做，你能搬的话也可以送到工场。",
          "维修通常比挂机便宜：电容、风扇马达、温控器、启动继电器，都不用开密闭系统就能换 —— 所以窗机可以一年一年地活着。",
          "例外是漏冷媒。窗机一掉压，就得在锈掉的盘管里找漏点；老机器上，这件事几乎不值得做。",
        ],
      },
      {
        heading: "你真正会遇到的毛病",
        paragraphs: [
          "往屋里滴水：倾斜度不对、排水槽堵了，或者接水盘积满淤泥。多半是保养时二十分钟就能解决的事。",
          "抖和响：机壳松了、风扇轴套磨损，或者窗框缩了跟机器之间出了缝。有时塞一条泡棉就好，有时要换轴套。",
          "盘管结冰，或者一直转却不冷：冷媒不足、冷凝器太脏、压缩机将坏。前两样便宜，第三样基本等于这台机器的终点。",
        ],
      },
      {
        heading: "修还是换",
        paragraphs: [
          "经验法则：机壳还好、维修费在 RM 250 以内，就修。一台还会冷的窗机，比它那点铜的废料价有价值得多。",
          "机壳锈穿、盘管漏、八年以上的机器压缩机坏了，就换。到了那一步，你是在替一台明年还要再修一次的机器付钱。",
          "换的时候，房间天天用就考虑 1.0 匹变频挂机。买价高，但每月大约 RM 40 到 RM 50 的电费差，几年就回来了；安静这件事，是立刻感觉得到的。",
        ],
      },
      {
        heading: "两次保养之间的简单维护",
        paragraphs: [
          "每两到四周洗一次滤网 —— 窗机的滤网直接从前面板抽出来，水龙头下冲一冲。就这一个习惯，决定的是一台机器用十年还是用五年。",
          "轻轻吸一吸前面板和露在外面的盘管，机器外侧不要堆纸箱、不要挡窗帘和植物，让它排得出热。",
          "机器在厨房或工场里的，把保养周期缩到半年一次。油和灰混在一起，会在盘管上结成壳，那时候普通清洗已经洗不掉了。",
        ],
      },
      {
        heading: "决定它能撑多久的六件事",
        paragraphs: [
          "窗式机的部件比分体机少，所以每一个部件对结果的影响更大。六项检查，基本覆盖这类机器真正会出的毛病。",
        ],
        table: {
          head: ["部件", "会坏成什么样", "你怎么发现"],
          rows: [
            ["机壳与排水孔", "水积在里面，底盘锈穿", "墙下方有锈痕，房间里有水"],
            ["盘管，两侧", "灰尘把翅片连成片，风量减半", "风弱、运行时间长、吹出来是温的"],
            ["风轮", "叶片上糊出像毛毡的一层灰", "嗡嗡声、风小、开机有味道"],
            ["滤网", "破了，或被灰糊平", "看得见，而且换起来便宜"],
            ["机壳周围的密封", "缝隙把热风直接放回来", "房间永远差一点到不了设定"],
            ["接水盘坡度", "角度反了，水往屋里走", "地毯或窗台潮，外面反而不见水"],
          ],
        },
      },
      {
        heading: "每月十分钟的照看",
        paragraphs: [
          "窗式机是大多数人真正能自己照看、不用工具的冷气 —— 也正因为这样，被放着的那些看起来特别惨。",
        ],
        bullets: [
          "抽出滤网、冲洗，完全晾干再装回去。",
          "用湿布擦面板；导风片上那层油，才是让它发黄的东西。",
          "用手电看后面的排水孔；孔是通的，排水是安静的。",
          "检查机壳周围的密封条，硬了或掉了就换。",
          "每年请人把盘管认真洗一次；这份单子其余的部分，救不了一台糊住的盘管。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["waterLeaking", "noisy"],
  },
  faqs: {
    en: [
      {
        question: "Can a window unit be washed properly without taking it out?",
        answer: "The coil and blower can be washed in place with the unit still in the wall, provided the water is contained and the electrics are covered. What cannot be done in place is rust treatment on the chassis, which is the part that decides whether the unit lasts.",
      },
      {
        question: "How long should a window unit last?",
        answer: "There is no fixed number, and the ones that last are the ones whose chassis stays dry. A unit that sits in a wall with a clear drain and a sealed chassis will outlive one that is newer but leaks into its own base.",
      },
      {
        question: "Is a window unit worth servicing when a new split costs what it does?",
        answer: "For a bedroom unit that still cools well, a service is the cheaper answer by a wide margin. The moment to replace is when the chassis is rusted through or the compressor has failed, not when the coil is merely dirty.",
      },
    ],
    ms: [
      {
        question: "Bolehkah unit tingkap dicuci dengan betul tanpa mengeluarkannya?",
        answer: "Gegelung dan blower boleh dicuci di tempat dengan unit masih di dinding, asalkan air dikawal dan bahagian elektrik ditutup. Yang tidak boleh dibuat di tempat ialah rawatan karat pada casis, iaitu bahagian yang menentukan sama ada unit bertahan.",
      },
      {
        question: "Berapa lama unit tingkap patut bertahan?",
        answer: "Tiada angka tetap, dan yang bertahan ialah yang casisnya kekal kering. Unit yang duduk di dinding dengan saliran jelas dan casis kedap akan hidup lebih lama daripada unit yang lebih baharu tetapi bocor ke tapaknya sendiri.",
      },
      {
        question: "Adakah unit tingkap berbaloi diservis sedangkan split baharu berharga begitu?",
        answer: "Untuk unit bilik tidur yang masih menyejuk dengan baik, servis ialah jawapan lebih murah dengan jurang yang lebar. Masa untuk mengganti ialah apabila casis berkarat menembusi atau kompressor gagal, bukan apabila gegelung hanya kotor.",
      },
    ],
    zh: [
      {
        question: "窗式机不拆下来，能洗干净吗？",
        answer: "可以，机器留在墙上，盘管和风轮都能就位清洗，前提是控住水、盖住电气部分。就位做不到的是机壳除锈 —— 而那恰恰决定它能撑多久。",
      },
      {
        question: "窗式机一般能用多久？",
        answer: "没有固定数字。能撑的那些，机壳一直是干的。一台装在墙上、排水通畅、机壳密封的机器，会比一台更新、但往自己底盘里漏水的机器活得更久。",
      },
      {
        question: "换一台分体机也就那个价钱，还值得洗窗式机吗？",
        answer: "对一台制冷还正常的卧室机，洗是便宜得多。该换的时候是机壳锈穿或压缩机坏了，不是盘管脏了。",
      },
    ],
  },
  };

export default post;
