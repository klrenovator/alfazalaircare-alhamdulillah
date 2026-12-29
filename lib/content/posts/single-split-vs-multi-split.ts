import type { BlogPost } from "@/lib/content/types";

/**
 * Single split versus multi split, written from the failure side rather than
 * the brochure side. A multi-split is one compressor, one board and one fan
 * serving several rooms; that is the fact that decides the argument, and it is
 * the one the buyer hears last.
 */
const post: BlogPost = {
  slug: "single-split-vs-multi-split",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Single split or multi split? The outdoor unit is the whole argument",
    ms: "Split tunggal atau multi split? Unit luar itulah seluruh hujahnya",
    zh: "一拖一还是多联机？争的其实就是那台室外机",
  },
  excerpt: {
    en: "Three rooms, one outdoor unit saves balcony space and bracket work — and means one failed compressor stops every room at once. Here is the arithmetic, with our own servicing rows.",
    ms: "Tiga bilik dengan satu unit luar menjimatkan ruang balkoni dan kerja braket — dan bermakna satu kompresor rosak menghentikan semua bilik serentak. Inilah kiraannya, dengan baris servis kami sendiri.",
    zh: "三个房间共用一台室外机，省下阳台空间和支架工程，但也意味着压缩机一坏，三间同时没冷气。这是同一套账，用的还是我们自己的价目表。",
  },
  differentiator: {
    en: "The cassette servicing guide is about what happens inside a ceiling once the unit is up. This one is about how many machines are outside: a multi-split concentrates every room behind one compressor, one board and one fan, and that concentration is what you are buying or avoiding.",
    ms: "Panduan servis cassette tentang apa yang berlaku di dalam siling setelah unit dipasang. Yang ini tentang berapa banyak mesin di luar: multi split meletakkan semua bilik di belakang satu kompresor, satu papan litar dan satu kipas, dan penumpuan itulah yang anda beli atau elakkan.",
    zh: "天花机保养那篇讲的是机器装好之后天花里面的事。这一篇讲的是外面有几台机器：多联机把所有房间都挂在一台压缩机、一块板、一把风扇后面，您买的或想避开的，就是这个集中。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/single-split-vs-multi-split.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "One outdoor condenser on a condo service balcony with four pipe pairs running from it into the wall, three indoor units visible through the sliding door",
      ms: "Satu kondenser luar di balkoni servis kondominium dengan empat pasang paip keluar darinya ke dalam dinding, tiga unit dalam kelihatan melalui pintu gelangsar",
      zh: "公寓服务阳台上的一台室外机，四对铜管从它穿进墙里，推拉门后能看到三台室内机",
    },
  },
  body: {
    en: [
      {
        heading: "Two ways to cool three rooms",
        paragraphs: [
          "A single split is what almost every Malaysian bedroom has: one indoor unit, one outdoor unit, one pair of pipes, one cable. Three rooms means three of everything outside, on brackets, on a ledge or on the balcony.",
          "A multi split keeps the three indoor units but puts a single larger outdoor unit on the wall, with several pipe pairs running to it. In a condominium where the balcony is the only permitted location for an outdoor unit, that is sometimes the only way to cool three rooms at all — and where the building's facade rules restrict brackets, it is often the only version the management will approve.",
          "What the brochure emphasises is the space saved. What it never emphasises, because it is not a selling point, is that the three rooms now share a compressor, a control board, a fan motor and a capillary or expansion arrangement inside one casing. When that one machine stops, every room it serves stops with it.",
        ],
      },
      {
        heading: "The failure line",
        paragraphs: [
          "With three single splits, a compressor failure in one bedroom is a bad week for that bedroom. The other two keep running, and if the failed unit is twelve years old and the repair quote is serious, the decision to replace it affects one room and one budget.",
          "With a multi split, the same failure is a whole-flat event. Board faults are the ones we see most on multi-split outdoor units in Kuala Lumpur, because the board is doing more work — coordinating several indoor units, each asking for a different capacity at a different moment — and because a board for a multi is usually specific to that model and that capacity combination. A single split board often has a wider supply; a multi-split board can be a wait.",
          "That is the trade in one sentence: you are concentrating three rooms' cooling into one set of electronics in exchange for one bracket instead of three.",
        ],
        bullets: [
          "One outdoor unit means one compressor, one board and one fan for every room it serves.",
          "A multi-split board is usually specific to that model and capacity combination — parts take longer than a common single-split board.",
          "Three separate units can be replaced one at a time, in the order the budget allows.",
        ],
      },
      {
        heading: "What it costs to keep running, using our own rows",
        paragraphs: [
          "Servicing is priced per indoor unit, not per outdoor unit, and the published rows are the same whether the unit hangs alone on a wall or shares an outdoor machine: normal servicing is RM 120 for a 1.0–1.5 HP wall unit, RM 140 for 2.0–2.5 HP and RM 170 for 3.0–3.5 HP. A chemical wash is RM 160, RM 210 and RM 250 on the same bands.",
          "The consequence is simple and worth saying plainly: a three-room flat costs the same to service whether it has three single splits or one multi split serving three indoor units. Three rooms at the smallest band is RM 360 per visit either way. Nobody should be sold a multi-split on the promise of cheaper maintenance, because the maintenance is per indoor unit and the indoor units have not changed.",
          "Where the outdoor side does differ is access. A single split outdoor unit on a bracket is reachable; a multi-split outdoor unit in a service yard behind a grille, with four pipe pairs and a drain route to work around, takes longer to open and clean, and the coil behind it collects more because there is more of it. We price the visit by the indoor unit because that is the approved row, but the technician's time on a multi-split is not smaller.",
        ],
      },
      {
        heading: "Installation and pipe runs",
        paragraphs: [
          "Installation on our list is also per unit: RM 360 for a 1.0–1.5 HP wall unit, RM 420 for 2.0–2.5 HP and RM 460 for 3.0–3.5 HP, with ceiling cassette rows at RM 390, RM 450 and RM 520. Those rows describe a standard installation for one indoor unit — the bracket, the pipe run within the standard length, the drain, the vacuum and the test.",
          "A multi-split is quoted after a survey rather than from a row, and the honest reason is that a row cannot describe it. Four pipe pairs leave one outdoor unit in one direction, then have to be routed to three different rooms; the runs are longer, the trunking is wider, the condensate has to be drained from three separate points, and the outdoor unit itself needs a bracket or a stand sized for its weight. The per-unit installation rows still apply to each indoor unit, and the outdoor side and the extra materials are what the survey prices.",
          "There is also the pipe-length question on the outdoor side. Every manufacturer publishes a maximum total run and a maximum height difference for each multi-split model, and a fourth room added later can push a system past it. Ask for those numbers in writing before you commit to a configuration, not after the pipe is on the wall.",
        ],
        table: {
          head: ["What decides", "Three single splits", "One multi split"],
          rows: [
            ["Outdoor units on the wall", "Three", "One, larger"],
            ["If the compressor fails", "One room is affected", "Every room it serves stops"],
            ["Servicing price basis", "Per indoor unit", "Per indoor unit — the same rows"],
            ["Three 1.0–1.5 HP rooms, normal service", "RM 360 per visit", "RM 360 per visit"],
            ["Installation on our list", "RM 360 per unit, quoted from the row", "Indoor units from the row; outdoor side surveyed"],
            ["Balcony or ledge space needed", "Three brackets", "One bracket or stand"],
            ["Adding a room later", "One more unit, one more bracket", "Check the model's maximum run and capacity first"],
          ],
        },
      },
      {
        heading: "Which one fits your flat",
        paragraphs: [
          "Choose single splits when the outdoor positions exist and the rooms are used independently — a family where one bedroom is used at night, another in the afternoon, and the living room only at weekends. Independent use is what a single split does best, and a staggered replacement plan is only possible when the units are separate.",
          "Choose a multi split when the balcony or ledge can only take one machine, when the building will not approve three brackets, or when the rooms are used together every evening — three bedrooms from 10pm, or a living room and two bedrooms in a shophouse unit. In those cases the shared machine is not a compromise, it is the correct shape for the job.",
          "What we would not do is put a multi-split in to save money on servicing, or to serve a room that is used once a month. A shared outdoor unit earns its place by saving space, not by saving maintenance, and a room that is hardly ever cooled is better served by a single split that can be left off without a thought.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua cara menyejukkan tiga bilik",
        paragraphs: [
          "Split tunggal ialah apa yang ada di hampir setiap bilik tidur di Malaysia: satu unit dalam, satu unit luar, satu pasang paip, satu kabel. Tiga bilik bermakna tiga set di luar, di atas braket, di birai atau di balkoni.",
          "Multi split mengekalkan tiga unit dalam tetapi meletakkan satu unit luar yang lebih besar di dinding, dengan beberapa pasang paip menuju ke sana. Di kondominium yang hanya membenarkan unit luar di balkoni, itu kadangkala satu-satunya cara menyejukkan tiga bilik — dan apabila peraturan fasad bangunan mengehadkan braket, ia selalunya satu-satunya versi yang diluluskan pengurusan.",
          "Yang brosur tekankan ialah ruang yang dijimatkan. Yang tidak pernah ditekankan, kerana ia bukan nilai jualan, ialah tiga bilik itu kini berkongsi satu kompresor, satu papan litar, satu motor kipas dan satu susunan kapilari atau injap di dalam satu selongsong. Apabila mesin itu berhenti, setiap bilik yang dilayaninya berhenti bersamanya.",
        ],
      },
      {
        heading: "Garis kegagalan",
        paragraphs: [
          "Dengan tiga split tunggal, kompresor rosak di satu bilik tidur ialah minggu buruk untuk bilik itu. Dua yang lain terus berjalan, dan jika unit yang rosak itu berusia dua belas tahun serta sebut harganya serius, keputusan untuk menggantinya melibatkan satu bilik dan satu bajet.",
          "Dengan multi split, kegagalan yang sama ialah peristiwa seluruh rumah. Kerosakan papan litar ialah yang paling kerap kami lihat pada unit luar multi split di Kuala Lumpur, kerana papan itu melakukan lebih banyak kerja — menyelaraskan beberapa unit dalam, setiap satu meminta kapasiti berbeza pada masa berbeza — dan kerana papan untuk multi biasanya khusus untuk model dan gabungan kapasiti itu. Papan split tunggal selalunya ada stok lebih luas; papan multi split boleh bermakna menunggu.",
          "Itulah pertukarannya dalam satu ayat: anda menumpukan penyejukan tiga bilik ke dalam satu set elektronik sebagai tukaran kepada satu braket dan bukan tiga.",
        ],
        bullets: [
          "Satu unit luar bermakna satu kompresor, satu papan dan satu kipas untuk setiap bilik yang dilayaninya.",
          "Papan multi split biasanya khusus untuk model dan gabungan kapasiti itu — alat ganti mengambil masa lebih lama daripada papan split tunggal biasa.",
          "Tiga unit berasingan boleh diganti satu demi satu, mengikut urutan kemampuan bajet.",
        ],
      },
      {
        heading: "Kos menjalankannya, menggunakan baris kami sendiri",
        paragraphs: [
          "Servis dikira setiap unit dalam, bukan setiap unit luar, dan baris yang diterbitkan sama sama ada unit itu tergantung seorang diri di dinding atau berkongsi mesin luar: servis biasa RM 120 untuk unit dinding 1.0–1.5 HP, RM 140 untuk 2.0–2.5 HP dan RM 170 untuk 3.0–3.5 HP. Cuci kimia RM 160, RM 210 dan RM 250 pada julat yang sama.",
          "Kesannya mudah dan patut dikatakan terus: flat tiga bilik berharga sama untuk diservis sama ada ia mempunyai tiga split tunggal atau satu multi split yang melayani tiga unit dalam. Tiga bilik pada julat terkecil ialah RM 360 setiap lawatan, sama juga. Tiada siapa patut dijual multi split atas janji penyelenggaraan lebih murah, kerana penyelenggaraan dikira setiap unit dalam dan unit dalam tidak berubah.",
          "Di mana bahagian luar berbeza ialah akses. Unit luar split tunggal di atas braket boleh dicapai; unit luar multi split di dalam ruang servis di sebalik jeriji, dengan empat pasang paip dan laluan saliran untuk dielakkan, mengambil masa lebih lama untuk dibuka dan dicuci, dan gegelung di belakangnya mengumpul lebih banyak habuk kerana lebih besar. Kami mengira lawatan mengikut unit dalam kerana itulah baris yang diluluskan, tetapi masa juruteknik pada multi split tidak lebih kecil.",
        ],
      },
      {
        heading: "Pemasangan dan laluan paip",
        paragraphs: [
          "Pemasangan dalam senarai kami juga setiap unit: RM 360 untuk unit dinding 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP dan RM 460 untuk 3.0–3.5 HP, dengan baris cassette siling RM 390, RM 450 dan RM 520. Baris itu menggambarkan pemasangan standard untuk satu unit dalam — braket, laluan paip dalam panjang standard, saliran, vakum dan ujian.",
          "Multi split disebut harga selepas tinjauan, bukan daripada baris, dan sebab jujurnya ialah baris tidak dapat menggambarkannya. Empat pasang paip keluar dari satu unit luar ke satu arah, kemudian perlu dihalakan ke tiga bilik berbeza; laluannya lebih panjang, trunking lebih lebar, kondensat perlu disalirkan dari tiga titik berasingan, dan unit luar itu sendiri memerlukan braket atau pendirian mengikut beratnya. Baris pemasangan setiap unit masih terpakai untuk setiap unit dalam, dan bahagian luar serta bahan tambahan itulah yang ditinjau.",
          "Ada juga persoalan panjang paip di bahagian luar. Setiap pengeluar menerbitkan panjang maksimum keseluruhan dan beza ketinggian maksimum bagi setiap model multi split, dan bilik keempat yang ditambah kemudian boleh melepasi had itu. Minta angka itu secara bertulis sebelum anda komited pada satu konfigurasi, bukan selepas paip sudah di dinding.",
        ],
        table: {
          head: ["Apa yang menentukan", "Tiga split tunggal", "Satu multi split"],
          rows: [
            ["Unit luar di dinding", "Tiga", "Satu, lebih besar"],
            ["Jika kompresor rosak", "Satu bilik terjejas", "Setiap bilik yang dilayaninya berhenti"],
            ["Asas harga servis", "Setiap unit dalam", "Setiap unit dalam — baris yang sama"],
            ["Tiga bilik 1.0–1.5 HP, servis biasa", "RM 360 setiap lawatan", "RM 360 setiap lawatan"],
            ["Pemasangan dalam senarai kami", "RM 360 setiap unit, disebut dari baris", "Unit dalam dari baris; bahagian luar ditinjau"],
            ["Ruang balkoni atau birai diperlukan", "Tiga braket", "Satu braket atau pendirian"],
            ["Menambah bilik kemudian", "Satu unit lagi, satu braket lagi", "Semak panjang maksimum dan kapasiti model dahulu"],
          ],
        },
      },
      {
        heading: "Mana yang sesuai untuk flat anda",
        paragraphs: [
          "Pilih split tunggal apabila kedudukan luar ada dan bilik digunakan secara berasingan — keluarga di mana satu bilik tidur digunakan pada malam, satu lagi pada petang, dan ruang tamu hanya pada hujung minggu. Penggunaan berasingan ialah apa yang split tunggal paling baik, dan pelan penggantian berperingkat hanya mungkin apabila unit itu berasingan.",
          "Pilih multi split apabila balkoni atau birai hanya boleh menampung satu mesin, apabila bangunan tidak meluluskan tiga braket, atau apabila bilik digunakan bersama setiap petang — tiga bilik tidur sejak jam 10 malam, atau ruang tamu dan dua bilik tidur dalam unit kedai. Dalam kes itu mesin berkongsi bukan kompromi, ia bentuk yang betul untuk kerja itu.",
          "Apa yang kami tidak akan lakukan ialah memasang multi split untuk menjimatkan kos servis, atau untuk melayani bilik yang digunakan sebulan sekali. Unit luar berkongsi wajar tempatnya kerana menjimatkan ruang, bukan kerana menjimatkan penyelenggaraan, dan bilik yang hampir tidak pernah disejukkan lebih baik dilayan oleh split tunggal yang boleh dibiarkan mati tanpa fikir panjang.",
        ],
      },
    ],
    zh: [
      {
        heading: "给三个房间降温的两种做法",
        paragraphs: [
          "一拖一就是一匹室内机配一台室外机、一对铜管、一条电源线 —— 马来西亚几乎每间卧室都是这个样子。三个房间，外面就挂三套机器，三个支架、三条横梁或阳台。",
          "多联机保留三台室内机，但把一台更大的室外机装在墙上，几对铜管都接到它那里。在只允许把室外机装在阳台的公寓，这有时是唯一能把三个房间都吹凉的做法；在大楼对外墙支架有限制的地方，这往往也是管理处唯一会批的版本。",
          "宣传单强调的是省下来的空间。它从来不强调 —— 因为那不是卖点 —— 三个房间现在共用一台压缩机、一块控制板、一把风扇电机，以及同一个机壳里的毛细管或膨胀结构。那台机器一停，它服务的每个房间一起停。",
        ],
      },
      {
        heading: "故障那一条线",
        paragraphs: [
          "三台一拖一的情况下，一间卧室压缩机坏了，就是那间卧室的倒霉一周。另外两台照跑；如果坏的那台已经用了十二年、报价又重，换不换只牵涉一个房间、一笔预算。",
          "多联机的情形，同一个故障就是整间屋子的事。我们在吉隆坡的多联机室外机上，见得最多的是控制板故障 —— 因为板子要做更多事：协调几台室内机，每台在不同的时间要不同的能力；也因为多联机的板子通常专用那个型号、那个能力组合。一拖一的板子往往货源更宽，多联机的板子可能要等。",
          "一句话说清这个交换：您把三个房间的冷气集中到一套电子设备上，换来一个支架而不是三个。",
        ],
        bullets: [
          "一台室外机，意味着它服务的每个房间共用同一台压缩机、同一块板和同一把风扇。",
          "多联机的控制板通常专用该型号与该能力组合 —— 等零件比常见的单机板久。",
          "三台分开的机器可以按预算顺序一台一台换。",
        ],
      },
      {
        heading: "长期运行的费用，用我们自己的价目表算",
        paragraphs: [
          "保养是按室内机计价，不是按室外机，而且不管这台室内机是单独挂墙、还是跟别人共用室外机，公布的行都一样：壁挂 1.0–1.5 HP 普通保养 RM 120，2.0–2.5 HP RM 140，3.0–3.5 HP RM 170；化学清洗同样档位是 RM 160、RM 210、RM 250。",
          "结论很直白，值得说明白：一间三房的屋子，不管是三台一拖一，还是一台多联机带三台室内机，保养费一样。三个房间都按最小档算，每次都是 RM 360。没有人应该被「保养更便宜」说服去买多联机 —— 保养按室内机算，而室内机没有变。",
          "室外那一边真正不同的是接近性。挂支架的一拖一室外机伸手就够到；藏在栏杆后面服务阳台里的多联机，四对铜管加一条排水路线要绕开，打开清洗都更久，后面的盘管也积得更多，因为它更大。我们按室内机报价，因为那是核准的行；但技师在多联机上花的时间并不更少。",
        ],
      },
      {
        heading: "安装与管路",
        paragraphs: [
          "安装在我们价目表上也是按台：壁挂 1.0–1.5 HP RM 360，2.0–2.5 HP RM 420，3.0–3.5 HP RM 460；卡式天花是 RM 390、RM 450、RM 520。那些行描述的是「一台室内机的标准安装」—— 支架、标准长度内的管路、排水、抽真空和试机。",
          "多联机是看现场再报价，不是照行报价，老实说是因为行描述不了它。四对铜管从一台室外机往一个方向出来，再分到三个不同的房间；路由更长、线槽更宽、冷凝水要从三个点分别排走，室外机本身还要按重量配支架或底座。每台室内机的安装行仍然适用，室外那一边和额外材料才是现场看的。",
          "室外这边还有管长的问题。每个厂家都会公布每个多联机型号的最大总管长和最大高低差，日后加第四个房间就可能超过那条线。要在下决定前拿到这些数字的书面版本，而不是等管子上了墙才问。",
        ],
        table: {
          head: ["看什么", "三台一拖一", "一台多联机"],
          rows: [
            ["墙上的室外机", "三台", "一台，更大"],
            ["压缩机坏了会怎样", "只影响一个房间", "它服务的每个房间都停"],
            ["保养计价基础", "每台室内机", "每台室内机 —— 同样的行"],
            ["三个 1.0–1.5 HP 房间，普通保养", "每次 RM 360", "每次 RM 360"],
            ["我们价目表上的安装", "每台 RM 360，照行报价", "室内机照行；室外侧看现场"],
            ["需要的阳台或横梁空间", "三个支架", "一个支架或底座"],
            ["日后加一个房间", "多一台机、多一个支架", "先查该型号的最大管长与能力"],
          ],
        },
      },
      {
        heading: "哪一种适合您的房子",
        paragraphs: [
          "房间外面的位置够、而且各房间分开用的时候，选一拖一 —— 比如一间卧室晚上用、另一间下午用、客厅只有周末用。分开使用正是一拖一最擅长的，也只有机器分开，才能按顺序分批更换。",
          "阳台或横梁只放得下一台机器、大楼不批三个支架、或者几个房间每晚一起用的时候，选多联机 —— 三间卧室晚上十点一起开，或者店屋里客厅加两间房。在那些情况下，共用一台室外机不是妥协，而是这件事对的样子。",
          "我们不会为了省保养费去装多联机，也不会为了让一个月才开一次的房间凉快而装。共用室外机的价值在于省空间，不在于省保养；很少开冷气的房间，更适合一台可以放着不管的一拖一。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can one outdoor unit run only one room at a time?",
        answer: "Usually yes — each indoor unit has its own control, so you can run one room and leave the others off. What changes is efficiency: a large outdoor unit serving one small room is working far below its design capacity, so it can be less efficient than a smaller single split doing the same job. If one room is used most of the time, that room is better served by its own unit.",
      },
      {
        question: "Is servicing a three-room multi-split cheaper than three single splits?",
        answer: "No. Servicing is priced per indoor unit on our list — RM 120, RM 140 and RM 170 for wall units at 1.0–1.5, 2.0–2.5 and 3.0–3.5 HP — so three rooms cost the same either way. A shared outdoor unit saves space, not maintenance.",
      },
      {
        question: "If the outdoor unit fails, do all the rooms stop?",
        answer: "Yes. The compressor, the board and the fan are shared, so a failure there stops every indoor unit on that outdoor machine. With separate single splits, one failure affects one room and the replacement can be planned around one budget.",
      },
      {
        question: "Can I add a fourth indoor unit later?",
        answer: "Only if the model's maximum capacity combination and total pipe run allow it. Every multi-split has published limits, and a later addition that exceeds them means the whole outdoor unit has to be changed. Get the numbers in writing before the first pipe goes up.",
      },
      {
        question: "Do multi-splits use more electricity?",
        answer: "A multi-split is not automatically less efficient than several single splits. What decides the bill is whether the outdoor unit is matched to the rooms actually used, whether the coils are clean, and how often the whole system runs at part load. A badly sized multi-split running one small room is where the electricity goes.",
      },
    ],
    ms: [
      {
        question: "Bolehkah satu unit luar menghidupkan satu bilik sahaja pada satu masa?",
        answer: "Biasanya boleh — setiap unit dalam ada kawalannya sendiri, jadi anda boleh hidupkan satu bilik dan biarkan yang lain mati. Yang berubah ialah kecekapan: unit luar besar yang melayani satu bilik kecil bekerja jauh di bawah kapasiti rekaannya, jadi ia boleh jadi kurang cekap daripada split tunggal yang lebih kecil untuk kerja yang sama. Jika satu bilik digunakan hampir sepanjang masa, bilik itu lebih baik dilayan unit sendiri.",
      },
      {
        question: "Adakah servis multi split tiga bilik lebih murah daripada tiga split tunggal?",
        answer: "Tidak. Servis dikira setiap unit dalam dalam senarai kami — RM 120, RM 140 dan RM 170 untuk unit dinding 1.0–1.5, 2.0–2.5 dan 3.0–3.5 HP — jadi tiga bilik berharga sama juga. Unit luar berkongsi menjimatkan ruang, bukan penyelenggaraan.",
      },
      {
        question: "Jika unit luar rosak, adakah semua bilik berhenti?",
        answer: "Ya. Kompresor, papan dan kipas dikongsi, jadi kegagalan di situ menghentikan setiap unit dalam pada mesin luar itu. Dengan split tunggal berasingan, satu kegagalan melibatkan satu bilik dan penggantiannya boleh dirancang mengikut satu bajet.",
      },
      {
        question: "Bolehkah saya menambah unit dalam keempat kemudian?",
        answer: "Hanya jika gabungan kapasiti maksimum model dan jumlah panjang paip membenarkannya. Setiap multi split ada had yang diterbitkan, dan penambahan kemudian yang melepasi had itu bermakna seluruh unit luar perlu ditukar. Dapatkan angka itu secara bertulis sebelum paip pertama dipasang.",
      },
      {
        question: "Adakah multi split menggunakan lebih banyak elektrik?",
        answer: "Multi split tidak secara automatik kurang cekap daripada beberapa split tunggal. Yang menentukan bil ialah sama ada unit luar dipadankan dengan bilik yang benar-benar digunakan, sama ada gegelung bersih, dan berapa kerap seluruh sistem berjalan pada beban separa. Multi split yang salah saiz dan hanya menghidupkan satu bilik kecil di situlah elektriknya hilang.",
      },
    ],
    zh: [
      {
        question: "一台室外机可以只开一个房间吗？",
        answer: "通常可以 —— 每台室内机有自己的控制，所以您可以只开一间、其他关掉。变化的是效率：一台大室外机只服务一个小房间，远低于设计能力工作，可能比一台更小的一拖一更费电。如果某个房间几乎天天用，它更适合有自己的机器。",
      },
      {
        question: "三房一台多联机的保养，比三台一拖一便宜吗？",
        answer: "不便宜。我们价目表按每台室内机计价 —— 壁挂 1.0–1.5、2.0–2.5、3.0–3.5 HP 分别是 RM 120、RM 140、RM 170 —— 所以三个房间两种做法都一样。共用室外机省的是空间，不是保养。",
      },
      {
        question: "室外机坏了，所有房间都会停吗？",
        answer: "会。压缩机、控制板和风扇都是共用的，那里一坏，这台室外机上的每台室内机都停。分开的一拖一则是一台坏只影响一个房间，更换可以按一笔预算安排。",
      },
      {
        question: "以后可以再加一台室内机吗？",
        answer: "只有该型号的最大能力组合和总管长允许才行。每台多联机都有公布的限值，日后加到超出限值，就意味着整台室外机要换。第一根管子上去之前，就把这些数字拿到书面版。",
      },
      {
        question: "多联机会更耗电吗？",
        answer: "多联机不会自动比几台一拖一效率低。决定电费的是室外机跟真正在用的房间配不配、盘管干不干净，以及整个系统有多少时间在部分负荷下跑。配错的多联机只开一个小房间，电就是这样花掉的。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing", "chemicalWash"],
    problems: ["notCooling", "oneRoomNotCooling", "compressor"],
    posts: ["one-big-unit-vs-two-small-units", "daikin-vs-panasonic"],
  },
};

export default post;
