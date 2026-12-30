import type { BlogPost } from "@/lib/content/types";

/**
 * Guides — the room that used to be half of another room.
 *
 * Partitioning is the commonest renovation in a Malaysian flat and the
 * commonest reason a perfectly good air-cond stops working properly.
 */
const post: BlogPost = {
  slug: "partitioned-room-aircond",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "You built a wall through the room — what happens to the air-cond",
    ms: "Anda membina dinding merentasi bilik — apa yang berlaku kepada aircond",
    zh: "您在房间中间砌了一堵墙 —— 空调会怎样",
  },
  excerpt: {
    en: "A partition halves the volume and blocks the airflow at the same time. One of the two rooms ends up with the machine and the other with the heat, and no service fixes either.",
    ms: "Sekatan membahagi dua isi padu dan menghalang aliran udara pada masa yang sama. Satu daripada dua bilik berakhir dengan mesin dan satu lagi dengan haba, dan tiada servis membaiki mana-mana.",
    zh: "隔断把体积减半，同时也把气流挡住。两个房间里，一个得到了机器，另一个得到了热 —— 而哪一边都不是保养能修的。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/partitioned-room-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A newly built plasterboard partition wall dividing a Malaysian apartment room, with a slim white wall-mounted air-conditioner left on the original wall on one side",
      ms: "Dinding sekatan papan eternit baharu membahagikan bilik apartmen Malaysia, dengan penghawa dingin dinding putih nipis ditinggalkan pada dinding asal di satu sisi",
      zh: "马来西亚公寓里新砌的石膏板隔断把房间分开，一台薄型白色壁挂空调留在原来那面墙上，只在一侧",
    },
  },
  body: {
    en: [
      {
        heading: "Two things change at once",
        paragraphs: [
          "A partition does two things to an air-conditioner, and they pull in opposite directions. It halves the volume the unit has to cool, which is good. And it puts a wall between the unit and half the space it was throwing air into, which is bad.",
          "The room that keeps the machine usually gets cold quickly — sometimes too quickly, because the unit is now over-sized for the smaller volume and short-cycles. The room on the other side of the wall gets nothing at all, and it is usually the one the renovation was built for.",
          "That is why the complaint after a renovation is rarely \"the air-cond is broken\". It is \"the air-cond doesn't reach the new room\", or \"it's freezing in here and hot in there\", and both are layout facts rather than faults.",
        ],
      },
      {
        heading: "What the partition does to the airflow",
        paragraphs: [
          "The indoor unit's throw is designed for an open room: cold air leaves the louvres, crosses the space, and mixes. A partition stops that crossing, so the air that would have cooled the far half now piles up against the new wall and short-circuits back into the return.",
          "That has a measurable consequence: the return-air sensor reads cold air that has barely mixed, so the unit stops early and restarts often. The room with the unit feels cold and clammy, and the machine cycles harder than it did before the wall went up.",
          "The room without the unit is a different problem. It has a ceiling, a window and a door, and no cooling at all — and a fan in it moves warm air, which is what the room already had.",
        ],
        table: {
          head: ["What was done", "The room with the unit", "The room without", "The realistic fix"],
          rows: [
            ["Full-height plasterboard partition", "Cold quickly, short cycles", "No cooling", "A second unit in the new room"],
            ["Glass partition with a gap above", "Less affected; some air still crosses", "Mildly cooler, not comfortable", "Accept, or a second unit if it is a bedroom"],
            ["Half-height or shelving divider", "Barely affected", "Airflow reduced but not stopped", "Move the furniture; nothing structural"],
            ["Partition plus the unit left on the wrong side", "—", "The room you actually use has nothing", "Relocate the unit, or add one"],
            ["Partition in a room cooled by a cassette", "The cassette now serves one side only", "Nothing", "A second cassette, or a split in the new room"],
          ],
        },
      },
      {
        heading: "Three honest options",
        paragraphs: [
          "Relocate the existing unit to the room that needs it, and leave the other room to a fan. A wall-mounted relocation is RM 530/620/690 by band, and it includes recovering the gas and re-installing; it is the cheapest option if only one of the two rooms matters.",
          "Add a second unit for the new room. Standard installation is RM 360/420/460 for a wall unit by band, plus the machine, plus the pipe run to the outdoor position — and a second outdoor unit, unless the building allows a multi-split.",
          "Accept the situation and manage it: a fan in the uncooled room, the door kept shut, and the unit's louvres aimed away from the new wall so the air it does produce mixes properly. That costs nothing and is often enough for a study or a store.",
        ],
      },
      {
        heading: "The details that decide which option is right",
        paragraphs: [
          "Is the new room a bedroom or a store? A store does not need a machine; a bedroom does, and a bedroom without one is the single most common renovation regret we are called about.",
          "Can the outdoor unit take another indoor unit? A single-split outdoor unit cannot serve two rooms; a multi-split can, but it is a different machine and the existing one cannot be converted. That is worth knowing before a second unit is ordered.",
          "Is there a drain route from the new room? A partition in the middle of a flat often leaves the new room with no wall that reaches outside, which means a drain pump at RM 400 rather than a gravity drain. That single fact changes the price more than the machine does.",
        ],
      },
      {
        heading: "What to do before the wall goes up",
        paragraphs: [
          "Decide where the cooling goes before the plasterboard does. The cheapest moment to move an indoor unit is while the room is already open and the ceiling is being worked on, and the most expensive is six months later with a painted wall and a wardrobe in front of it.",
          "Ask the contractor to leave a route for a drain and a pipe run, even if the second unit is a year away. A 50 mm hole left in the right place costs nothing during a renovation and a great deal afterwards.",
          "And if the partition is glass or half-height, test it before deciding: run the unit for an hour on a hot afternoon and put a thermometer in the new room. If it reads within a degree or two of the old room, the wall is not the problem, and you have saved the price of a second machine.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua perkara berubah serentak",
        paragraphs: [
          "Sekatan melakukan dua perkara kepada penghawa dingin, dan kedua-duanya menarik ke arah bertentangan. Ia membahagi dua isi padu yang perlu disejukkan unit, yang bagus. Dan ia meletakkan dinding antara unit dan separuh ruang yang dahulunya dituip udara, yang buruk.",
          "Bilik yang menyimpan mesin biasanya cepat sejuk — kadangkala terlalu cepat, kerana unit kini terlebih besar untuk isi padu yang lebih kecil dan berkitar pendek. Bilik di seberang dinding tidak mendapat apa-apa, dan biasanya itulah bilik yang dibina ubah suai itu untuknya.",
          "Sebab itulah aduan selepas ubah suai jarang \"aircond rosak\". Ia \"aircond tidak sampai ke bilik baharu\", atau \"di sini sejuk beku, di sana panas\", dan kedua-duanya fakta susun atur dan bukan kerosakan.",
        ],
      },
      {
        heading: "Apa yang sekatan lakukan kepada aliran udara",
        paragraphs: [
          "Tiupan unit dalaman direka untuk bilik terbuka: udara sejuk keluar dari louvre, melintasi ruang, dan bercampur. Sekatan menghentikan lintasan itu, jadi udara yang sepatutnya menyejukkan separuh jauh kini bertimbun di dinding baharu dan memintas kembali ke laluan masuk.",
          "Itu ada akibat yang boleh diukur: sensor udara masuk membaca udara sejuk yang hampir tidak bercampur, jadi unit berhenti awal dan bermula kerap. Bilik dengan unit terasa sejuk dan melekit, dan mesin berkitar lebih keras daripada sebelum dinding dibina.",
          "Bilik tanpa unit masalah berbeza. Ia ada siling, tingkap dan pintu, dan tiada penyejukan langsung — dan kipas di dalamnya menggerakkan udara hangat, iaitu apa yang bilik itu sudah ada.",
        ],
        table: {
          head: ["Apa yang dibuat", "Bilik dengan unit", "Bilik tanpa", "Pembaikan realistik"],
          rows: [
            ["Sekatan papan eternit penuh", "Cepat sejuk, kitaran pendek", "Tiada penyejukan", "Unit kedua dalam bilik baharu"],
            ["Sekatan kaca dengan celah di atas", "Kurang terjejas; sedikit udara masih melintas", "Sedikit lebih sejuk, tidak selesa", "Terima, atau unit kedua jika ia bilik tidur"],
            ["Pembahagi separuh tinggi atau rak", "Hampir tidak terjejas", "Aliran berkurang tetapi tidak terhenti", "Alihkan perabot; tiada kerja struktur"],
            ["Sekatan serta unit ditinggalkan di sisi salah", "—", "Bilik yang anda guna langsung tiada", "Pindahkan unit, atau tambah satu"],
            ["Sekatan dalam bilik yang disejukkan cassette", "Cassette kini melayani satu sisi sahaja", "Tiada", "Cassette kedua, atau split dalam bilik baharu"],
          ],
        },
      },
      {
        heading: "Tiga pilihan jujur",
        paragraphs: [
          "Pindahkan unit sedia ada ke bilik yang memerlukannya, dan biarkan bilik satu lagi kepada kipas. Penempatan semula unit dinding ialah RM 530/620/690 mengikut jalur, dan ia termasuk memulihkan gas dan memasang semula; ia pilihan termurah jika hanya satu daripada dua bilik itu penting.",
          "Tambah unit kedua untuk bilik baharu. Pemasangan standard RM 360/420/460 untuk unit dinding mengikut jalur, ditambah mesin, ditambah laluan paip ke kedudukan luar — dan unit luar kedua, melainkan bangunan membenarkan multi-split.",
          "Terima keadaan dan uruskannya: kipas di bilik yang tidak disejukkan, pintu ditutup, dan louvre unit dihalakan jauh dari dinding baharu supaya udara yang dihasilkannya bercampur dengan betul. Itu tidak berbelanja apa-apa dan sering memadai untuk bilik belajar atau stor.",
        ],
      },
      {
        heading: "Perincian yang menentukan pilihan mana yang betul",
        paragraphs: [
          "Adakah bilik baharu itu bilik tidur atau stor? Stor tidak perlukan mesin; bilik tidur perlukan, dan bilik tidur tanpa mesin ialah penyesalan ubah suai paling biasa yang kami dipanggil untuknya.",
          "Bolehkah unit luar menerima unit dalaman tambahan? Unit luar single-split tidak boleh melayani dua bilik; multi-split boleh, tetapi ia mesin berbeza dan yang sedia ada tidak boleh ditukar. Itu wajar diketahui sebelum unit kedua ditempah.",
          "Ada laluan saliran dari bilik baharu? Sekatan di tengah flat sering meninggalkan bilik baharu tanpa dinding yang sampai ke luar, yang bermakna pam saliran RM 400 dan bukan saliran graviti. Satu fakta itu mengubah harga lebih daripada mesinnya.",
        ],
      },
      {
        heading: "Apa perlu dibuat sebelum dinding dibina",
        paragraphs: [
          "Tentukan ke mana penyejukan pergi sebelum papan eternit pergi. Saat termurah untuk memindahkan unit dalaman ialah semasa bilik sudah terbuka dan siling sedang dikerjakan, dan yang termahal ialah enam bulan kemudian dengan dinding bercat dan almari di hadapannya.",
          "Minta kontraktor meninggalkan laluan untuk saliran dan paip, walaupun unit kedua setahun lagi. Lubang 50 mm yang ditinggalkan di tempat betul tidak berbelanja apa-apa semasa ubah suai dan sangat mahal selepasnya.",
          "Dan jika sekatan itu kaca atau separuh tinggi, ujilah sebelum memutuskan: jalankan unit sejam pada petang panas dan letakkan termometer dalam bilik baharu. Jika ia terbaca dalam satu dua darjah bilik lama, dinding itu bukan masalahnya, dan anda telah menjimatkan harga mesin kedua.",
        ],
      },
    ],
    zh: [
      {
        heading: "同时发生两件事",
        paragraphs: [
          "一道隔断对空调做两件事，而且方向相反。它把机器要降温的体积减半，这是好事。它又在机器和原来被吹到的一半空间之间立了一堵墙，这是坏事。",
          "留下机器的那间房通常很快变凉 —— 有时太快，因为对更小的体积来说机器偏大了，于是短循环。墙那一边的房间什么也得不到，而那往往正是这次装修为它而做的那间。",
          "所以装修之后的抱怨很少是「空调坏了」，而是「空调到不了新房间」，或者「这边冷得要命、那边很热」—— 两个都是布局事实，不是故障。",
        ],
      },
      {
        heading: "隔断对气流做了什么",
        paragraphs: [
          "室内机的射程是按开敞房间设计的：冷风从出风口出来、横穿空间、混匀。隔断截断了这个横穿，本来会去降远端那一半的空气，现在堆在新墙前面，短路回到回风口。",
          "有一个可测的后果：回风传感器读到几乎没混过的冷空气，于是机器早早停机、频繁启动。有机器的那间房觉得冷又黏，而机器比砌墙之前循环得更凶。",
          "没有机器的那间房是另一个问题。它有天花板、有窗、有门，完全没有降温 —— 而里面一台风扇挪动的是热空气，也就是那间房本来就有的东西。",
        ],
        table: {
          head: ["做了什么", "有机器的那间", "没有机器的那间", "现实的解法"],
          rows: [
            ["到顶的石膏板隔断", "很快变凉，短循环", "没有降温", "新房间加一台"],
            ["玻璃隔断、上方留缝", "影响较小，还有一些空气穿过", "稍微凉一点，但不舒服", "接受；如果是卧室就加一台"],
            ["半高隔断或者货架", "几乎不受影响", "风量减少但没被截断", "挪家具；不用动结构"],
            ["隔断做完、机器留在了错的一边", "—", "您真正要用的那间什么都没有", "移机，或者加一台"],
            ["用天花机的房间里做隔断", "天花机现在只服务一边", "没有", "再加一台天花机，或者新房间装分体"],
          ],
        },
      },
      {
        heading: "三个诚实的选项",
        paragraphs: [
          "把现有的机器移到需要它的房间，另一间留给风扇。壁挂移机按档位 RM 530/620/690，含收冷媒和重新安装；如果两个房间里只有一个要紧，这是最便宜的路。",
          "给新房间加一台。壁挂标准安装按档位 RM 360/420/460，加机器、加去室外机位的管路 —— 还有一台室外机，除非楼宇允许一拖多。",
          "接受现状、把它管好：没空调的房间放风扇，门关着，机器的导风板打向远离新墙的方向，让它出的风真的混得开。这不要钱，对一个书房或者储藏室常常就够了。",
        ],
      },
      {
        heading: "决定选哪条路的细节",
        paragraphs: [
          "新房间是卧室还是储藏室？储藏室不需要机器；卧室需要，而「卧室没有空调」是客户找我们时最常见的装修后悔。",
          "室外机还能不能再带一台室内机？单冷一拖一的室外机管不了两个房间；一拖多能，但那是另一种机器，现有那台改不了。这该在订第二台之前弄清楚。",
          "新房间有没有排水路？公寓中间的隔断，常常让新房间没有任何一面能通到外面的墙，那意味着 RM 400 的排水泵而不是重力排水。这一个事实对价钱的影响比机器本身还大。",
        ],
      },
      {
        heading: "砌墙之前该做的事",
        paragraphs: [
          "在石膏板上去之前，先定冷气去哪儿。移一台室内机最便宜的时刻，是房间本来就开着、天花板正在施工的时候；最贵的时刻是半年后，墙漆好了、前面还站着一个衣柜。",
          "让承包商把排水和走管的路留出来，哪怕第二台机器要等一年。装修时在正确的位置留一个 50 mm 的洞不要钱，事后要花的就多了。",
          "如果隔断是玻璃或者半高，先测再决定：热天下午开一小时，把温度计放进新房间。读数跟原来那间差一两度以内，说明问题不在墙，您就省下了一台机器的钱。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can one air-cond cool two rooms after a partition?",
        answer:
          "Not properly. A single split takes air from the room it is in and returns it there; a wall stops the throw. One side gets cold, the other gets nothing.",
      },
      {
        question: "Is it cheaper to move the unit or add a second one?",
        answer:
          "Moving it — RM 530/620/690 for a wall unit by band, including gas recovery and reinstallation. A second unit is RM 360/420/460 to install plus the machine and the extra pipework.",
      },
      {
        question: "The room with the unit now feels too cold. Why?",
        answer:
          "Because the machine is over-sized for the smaller volume and the return air is short-circuiting against the new wall. It short-cycles, which feels cold and clammy at once.",
      },
      {
        question: "Can my existing outdoor unit serve a second indoor unit?",
        answer:
          "A single-split outdoor unit cannot. A multi-split can, but it is a different machine — the existing one cannot be converted, and the outdoor position has to allow it.",
      },
      {
        question: "What should I do before the contractor starts?",
        answer:
          "Decide where the cooling goes and ask for a 50 mm route for drain and pipes even if the second unit is a year away. A glass partition is worth testing with a thermometer first.",
      },
    ],
    ms: [
      {
        question: "Bolehkah satu aircond menyejukkan dua bilik selepas sekatan?",
        answer:
          "Tidak dengan betul. Single split mengambil udara dari bilik ia berada dan mengembalikannya ke situ; dinding menghentikan tiupan. Satu sisi menjadi sejuk, satu lagi tiada apa-apa.",
      },
      {
        question: "Mana lebih murah: pindah unit atau tambah satu lagi?",
        answer:
          "Memindahkan — RM 530/620/690 untuk unit dinding mengikut jalur, termasuk pemulihan gas dan pemasangan semula. Unit kedua RM 360/420/460 untuk dipasang ditambah mesin dan paip tambahan.",
      },
      {
        question: "Bilik dengan unit kini terasa terlalu sejuk. Mengapa?",
        answer:
          "Kerana mesin terlebih besar untuk isi padu yang lebih kecil dan udara masuk memintas pada dinding baharu. Ia berkitar pendek, yang terasa sejuk dan melekit serentak.",
      },
      {
        question: "Bolehkah unit luar sedia ada melayani unit dalaman kedua?",
        answer:
          "Unit luar single-split tidak boleh. Multi-split boleh, tetapi ia mesin berbeza — yang sedia ada tidak boleh ditukar, dan kedudukan luarnya mesti membenarkan.",
      },
      {
        question: "Apa perlu saya buat sebelum kontraktor bermula?",
        answer:
          "Tentukan ke mana penyejukan pergi dan minta laluan 50 mm untuk saliran dan paip walaupun unit kedua setahun lagi. Sekatan kaca wajar diuji dengan termometer dahulu.",
      },
    ],
    zh: [
      {
        question: "隔断之后，一台空调能管两个房间吗？",
        answer:
          "管不好。一拖一从它所在的房间取风、再送回去，一堵墙就截断了射程。一边冷，另一边什么都没有。",
      },
      {
        question: "移机便宜还是加一台便宜？",
        answer:
          "移机 —— 壁挂按档位 RM 530/620/690，含收冷媒和重新安装。加一台是 RM 360/420/460 的安装，加机器、加额外的管路。",
      },
      {
        question: "有机器的那间现在觉得太冷了，为什么？",
        answer:
          "因为对更小的体积来说机器偏大了，而回风又在新墙前面短路。它短循环，于是同时觉得冷和黏。",
      },
      {
        question: "现有的室外机能再带一台室内机吗？",
        answer:
          "一拖一的室外机不能。一拖多能，但那是另一种机器 —— 现有那台改不了，而且室外机位要允许。",
      },
      {
        question: "承包商开工之前我该做什么？",
        answer:
          "先定冷气去哪儿，并且把排水和走管的 50 mm 路径留出来，哪怕第二台要等一年。玻璃隔断值得先用温度计测一次。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "weakAirflow"],
    posts: ["aircond-hp-room-size-guide", "indoor-unit-placement", "single-split-vs-multi-split"],
  },
};

export default post;
