import type { BlogPost } from "@/lib/content/types";

/**
 * Guides — where the indoor head goes.
 *
 * An installation decision made in twenty minutes and lived with for ten
 * years. Clearance, throw, drain and the two placements we refuse.
 */
const post: BlogPost = {
  slug: "indoor-unit-placement",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Where the indoor unit goes: five decisions that outlive the warranty",
    ms: "Di mana unit dalaman diletakkan: lima keputusan yang hidup lebih lama daripada jaminan",
    zh: "室内机装在哪：五个活得比保修更久的决定",
  },
  excerpt: {
    en: "Clearance above, throw across the room, a drain that can fall, and nothing in front of the return. The head is positioned in twenty minutes and lived with for ten years.",
    ms: "Ruang lapang di atas, tiupan merentasi bilik, saliran yang boleh menurun, dan tiada apa-apa di hadapan laluan masuk. Unit diposisikan dalam dua puluh minit dan didiami sepuluh tahun.",
    zh: "上方留空、风向横穿、排水能往下、回风口前不放东西。机器二十分钟就定好位置，然后要住十年。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/indoor-unit-placement.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A wall-mounted air-conditioner installed high on a bedroom wall with clear space above it, airflow directed across the room rather than down onto the bed",
      ms: "Penghawa dingin dinding dipasang tinggi di dinding bilik tidur dengan ruang lapang di atasnya, aliran udara dihalakan merentasi bilik dan bukan ke bawah ke katil",
      zh: "壁挂空调装在卧室墙的高处，上方留有空隙，风向横穿房间而不是直吹床上",
    },
  },
  body: {
    en: [
      {
        heading: "The unit needs air above and in front of it",
        paragraphs: [
          "A wall-mounted split takes air in through the top of the casing and blows it out of the bottom front. That means it needs clearance above the top grille — 15 cm is the usual minimum, more is better — and clear space in front of the louvres.",
          "Install it tight under a ceiling or a beam and the return is starved, which looks exactly like a dirty filter: the unit cools poorly, runs long, and ices in a humid room. The installer who fits it hard against the ceiling to make it look neat has built a fault into the wall.",
          "On the height: 2.3–2.6 m to the bottom of the unit is the working range in Malaysian flats. Higher than that and the throw never reaches the people; lower and it blows directly onto whoever is sitting underneath.",
        ],
      },
      {
        heading: "Throw across the room, not down onto the bed",
        paragraphs: [
          "The best position is on a wall where the airflow crosses the room's longest dimension, ideally toward the door or the window side, so the cold air mixes before it reaches people. The worst is directly above the bed head, where it blows on a sleeping person all night and where the rising warm air short-circuits back into the return.",
          "If the room only allows one position, adjust the louvres rather than the machine: point them horizontally and slightly toward the far wall, never straight down. A unit blowing at the ceiling mixes better and feels less draughty at the same setpoint.",
          "The same rule explains the common complaint about a unit that is \"too strong\". A 1.0 HP machine pointed at a bed feels aggressive; the same machine pointed across the room feels correct, and it usually lets you raise the setpoint by a degree.",
        ],
        table: {
          head: ["Placement", "What it does", "Verdict"],
          rows: [
            ["Above the bed head", "Blows on a sleeper; warm air short-circuits into the return", "Avoid if there is any alternative"],
            ["High on a side wall, throwing across the room", "Best mixing; airflow reaches people diluted", "Preferred"],
            ["Above a door or in a doorway", "Return starved, and the door frame blocks the throw", "Avoid"],
            ["Hard under the ceiling or a beam", "No clearance for the return; poor cooling, icing", "Avoid — 15 cm minimum above"],
            ["Above a TV or a desk of electronics", "Cold air and condensate over equipment", "Avoid"],
            ["On a wall where the drain can fall to outside", "Drain works by gravity, no pump needed", "Strongly preferred"],
          ],
        },
      },
      {
        heading: "The drain decides more placements than the airflow does",
        paragraphs: [
          "The indoor unit has to get rid of water, and it does that by gravity. A position with no route for a falling drain needs a pump — RM 400 installed, with a float switch that will eventually stick and a pan that will eventually overflow, usually into a ceiling.",
          "So when two walls look equally good, the one that lets the drain fall to a discharge point is the better wall, and the difference is worth a slightly worse airflow. That is not a compromise anyone regrets in year five.",
          "It also decides how much pipe and trunking is on show. The further the indoor unit is from the outdoor unit, the more copper at RM 23–35 per foot, insulation at RM 9 per foot and casing at RM 7–18 per foot, and the more places a joint can leak.",
        ],
      },
      {
        heading: "What the position costs, and what it does not",
        paragraphs: [
          "Standard installation is a published row: RM 360 for a wall-mounted 1.0–1.5 HP, RM 420 for 2.0–2.5 HP, RM 460 for 3.0–3.5 HP. That assumes a reasonable position, a bracket, and a pipe run within the standard allowance — long runs, extra wire at RM 12 per foot and wall hacking at RM 30 per foot are quoted separately.",
          "Moving a unit later is a relocation, not an installation: RM 530–690 for a wall unit by band, and it includes recovering the gas, taking the unit down, and putting it back somewhere else. It is cheaper than living with a bad position for a decade, and more expensive than choosing well the first time.",
          "What the price does not change is the physics. A unit high on a wall with clear space and a cross-room throw will outperform the same unit crammed under a beam, at the same setpoint and the same age.",
        ],
      },
      {
        heading: "Two placements we will not do",
        paragraphs: [
          "We will not hang an indoor unit above a bed head when the customer asks for it and an alternative exists, and we will not fit one hard against a ceiling to make a room look tidier. Both are decisions that guarantee a complaint in the first hot week, and the second is invisible until the coil ices.",
          "We also will not conceal a unit inside a boxed-up pelmet with no return path. It looks like joinery and behaves like a blocked filter; the unit will run hot, short-cycle and eventually lose the compressor — a repair at RM 450–800 to solve a problem that cost nothing to avoid.",
          "Everything else is a conversation. If the only wall available is above the bed, we will say so, fit it with the louvres pointed away, and tell you what to expect at 3am.",
        ],
      },
    ],
    ms: [
      {
        heading: "Unit perlukan udara di atas dan di hadapannya",
        paragraphs: [
          "Split dinding mengambil udara melalui bahagian atas selongsong dan meniupnya keluar dari bahagian bawah depan. Maksudnya ia perlu ruang lapang di atas grill atas — 15 cm biasanya minimum, lebih baik lebih — dan ruang lapang di hadapan louvre.",
          "Pasang rapat di bawah siling atau rasuk dan laluan masuknya kelaparan, yang kelihatan tepat seperti penapis kotor: unit menyejuk dengan lemah, berjalan lama, dan berais dalam bilik lembap. Pemasang yang memasangnya rapat ke siling supaya kelihatan kemas telah membina kerosakan ke dalam dinding.",
          "Tentang ketinggian: 2.3–2.6 m ke bawah unit ialah julat kerja di flat Malaysia. Lebih tinggi, tiupan tidak sampai kepada orang; lebih rendah, ia meniup terus kepada sesiapa yang duduk di bawahnya.",
        ],
      },
      {
        heading: "Tiup merentasi bilik, bukan ke bawah ke katil",
        paragraphs: [
          "Kedudukan terbaik ialah pada dinding di mana aliran udara melintasi dimensi terpanjang bilik, sebaik-baiknya ke arah pintu atau sisi tingkap, supaya udara sejuk bercampur sebelum sampai kepada orang. Yang paling teruk ialah terus di atas kepala katil, di mana ia meniup orang yang tidur sepanjang malam dan di mana udara hangat yang naik memintas kembali ke laluan masuk.",
          "Jika bilik hanya membenarkan satu kedudukan, laraskan louvre dan bukan mesin: halakan mendatar dan sedikit ke dinding jauh, jangan sekali-kali lurus ke bawah. Unit yang meniup ke siling bercampur lebih baik dan terasa kurang draf pada titik set yang sama.",
          "Peraturan yang sama menjelaskan aduan biasa tentang unit yang \"terlalu kuat\". Mesin 1.0 HP yang dihalakan ke katil terasa agresif; mesin yang sama dihalakan merentasi bilik terasa betul, dan ia biasanya membolehkan anda menaikkan titik set satu darjah.",
        ],
        table: {
          head: ["Kedudukan", "Apa yang ia lakukan", "Keputusan"],
          rows: [
            ["Di atas kepala katil", "Meniup orang yang tidur; udara hangat memintas ke laluan masuk", "Elakkan jika ada pilihan lain"],
            ["Tinggi pada dinding sisi, meniup merentasi bilik", "Pencampuran terbaik; aliran sampai kepada orang dalam keadaan cair", "Diutamakan"],
            ["Di atas pintu atau di muka pintu", "Laluan masuk kelaparan, dan bingkai pintu menghalang tiupan", "Elakkan"],
            ["Rapat di bawah siling atau rasuk", "Tiada ruang untuk laluan masuk; penyejukan lemah, berais", "Elakkan — minimum 15 cm di atas"],
            ["Di atas TV atau meja elektronik", "Udara sejuk dan kondensat ke atas peralatan", "Elakkan"],
            ["Pada dinding di mana saliran boleh menurun ke luar", "Saliran berfungsi dengan graviti, tiada pam perlu", "Sangat diutamakan"],
          ],
        },
      },
      {
        heading: "Saliran menentukan lebih banyak kedudukan daripada aliran udara",
        paragraphs: [
          "Unit dalaman perlu membuang air, dan ia melakukannya dengan graviti. Kedudukan tanpa laluan untuk saliran menurun perlukan pam — RM 400 dipasang, dengan suis pelampung yang akhirnya tersangkut dan dulang yang akhirnya melimpah, biasanya ke dalam siling.",
          "Jadi apabila dua dinding kelihatan sama baik, dinding yang membolehkan saliran menurun ke titik pelepasan ialah dinding yang lebih baik, dan perbezaannya wajar ditukar dengan aliran udara yang sedikit kurang baik. Itu bukan kompromi yang disesali sesiapa pada tahun kelima.",
          "Ia juga menentukan berapa banyak paip dan penutup yang terdedah. Semakin jauh unit dalaman dari unit luar, semakin banyak tembaga pada RM 23–35 per kaki, penebat RM 9 per kaki dan penutup RM 7–18 per kaki, dan semakin banyak tempat sambungan boleh bocor.",
        ],
      },
      {
        heading: "Apa kos kedudukan itu, dan apa yang tidak",
        paragraphs: [
          "Pemasangan standard ialah baris yang diterbitkan: RM 360 untuk dinding 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP, RM 460 untuk 3.0–3.5 HP. Itu menganggap kedudukan munasabah, braket, dan laluan paip dalam elaun standard — laluan panjang, wayar tambahan RM 12 per kaki dan pengorekan dinding RM 30 per kaki disebut berasingan.",
          "Memindahkan unit kemudian ialah penempatan semula, bukan pemasangan: RM 530–690 untuk unit dinding mengikut jalur, dan ia termasuk memulihkan gas, menurunkan unit, dan memasangnya semula di tempat lain. Ia lebih murah daripada hidup dengan kedudukan buruk selama sedekad, dan lebih mahal daripada memilih dengan baik kali pertama.",
          "Apa yang harga tidak ubah ialah fiziknya. Unit tinggi pada dinding dengan ruang lapang dan tiupan merentasi bilik akan mengatasi unit yang sama tersepit di bawah rasuk, pada titik set dan usia yang sama.",
        ],
      },
      {
        heading: "Dua kedudukan yang kami tidak akan buat",
        paragraphs: [
          "Kami tidak akan menggantung unit dalaman di atas kepala katil apabila pelanggan memintanya dan ada pilihan lain, dan kami tidak akan memasangnya rapat ke siling supaya bilik kelihatan lebih kemas. Kedua-duanya keputusan yang menjamin aduan pada minggu panas pertama, dan yang kedua tidak kelihatan sehingga gegelung berais.",
          "Kami juga tidak akan menyembunyikan unit di dalam peparu kayu tanpa laluan masuk. Ia kelihatan seperti kerja kayu dan berkelakuan seperti penapis tersumbat; unit akan berjalan panas, berkitar pendek dan akhirnya kehilangan kompressor — pembaikan RM 450–800 untuk menyelesaikan masalah yang tidak berbelanja apa-apa untuk dielakkan.",
          "Selebihnya ialah perbualan. Jika satu-satunya dinding yang ada di atas katil, kami akan berkata begitu, memasangnya dengan louvre dihalakan jauh, dan memberitahu anda apa yang dijangka pada 3 pagi.",
        ],
      },
    ],
    zh: [
      {
        heading: "机器上方和前方都要有空气",
        paragraphs: [
          "壁挂分体机从机壳顶部进风、从底部前方出风。所以它顶上要留空 —— 15 cm 是常见的下限，越多越好 —— 出风口前面也要留空。",
          "贴着天花板或者梁装，回风就憋住了，看起来跟脏滤网一模一样：制冷差、跑很久、潮天还会结冰。为了好看把机器贴着天花板装的师傅，是把一个故障砌进了墙里。",
          "高度：机器底部离地 2.3–2.6 m 是马来西亚公寓的工作区间。更高，风就到不了人身上；更低，就直吹坐在下面的人。",
        ],
      },
      {
        heading: "风要横穿房间，不是往床上吹",
        paragraphs: [
          "最好的位置，是让气流横穿房间长边的那面墙，最好朝门口或者窗那一侧，让冷气先混匀再到人身上。最差的是正对床头，整夜吹着睡着的人，而上升的暖空气又短路回到回风口。",
          "房间只允许一个位置时，调导风板而不是调机器：打向水平、略微指向对面的墙，永远不要直下。风打向天花板的机器混合更好，同样设定下也不那么「吹」。",
          "同一条规则解释了「太强」这个常见抱怨。1.0 匹对着床吹显得冲；同一台横着吹就显得对，而且通常能让您把设定温度提高一度。",
        ],
        table: {
          head: ["位置", "它会造成什么", "结论"],
          rows: [
            ["床头正上方", "吹睡着的人；暖空气短路进回风口", "有其他选择就避开"],
            ["侧墙高处、横穿房间", "混合最好；风到人身上已经稀释", "首选"],
            ["门上方或者门洞里", "回风憋住，门框还挡着风", "避开"],
            ["贴着天花板或者梁", "回风没有空间；制冷差、结冰", "避开 —— 上方最少 15 cm"],
            ["电视或者电子设备桌上方", "冷风和冷凝水落到设备上", "避开"],
            ["那面墙能让排水往下排到室外", "排水靠重力，不需要泵", "强烈首选"],
          ],
        },
      },
      {
        heading: "排水比气流决定了更多的位置",
        paragraphs: [
          "室内机必须把水排掉，靠的是重力。位置要是没有往下排的路，就得装泵 —— RM 400，带一个早晚会卡住的浮子开关、一个早晚会溢的接水盘，通常溢进天花板。",
          "所以两面墙看起来一样好的时候，能让排水往下走到出水点的那面墙更好，这个差别值得用「气流稍差」去换。第五年没人会后悔这个取舍。",
          "它也决定明管和线槽有多长。室内机离室外机越远，铜管按每英尺 RM 23–35、保温每英尺 RM 9、槽管每英尺 RM 7–18，接头越多，能漏的地方越多。",
        ],
      },
      {
        heading: "位置要花多少钱，什么不能用钱换",
        paragraphs: [
          "标准安装有公布价：壁挂 1.0–1.5 匹 RM 360、2.0–2.5 匹 RM 420、3.0–3.5 匹 RM 460。这假设位置合理、含支架、管路在标准额度内 —— 超长管路、加电线每英尺 RM 12、打墙每英尺 RM 30 另外报。",
          "以后挪机器是移机，不是安装：壁挂按档位 RM 530–690，含收冷媒、拆机、再装到别处。它比忍受一个坏位置十年便宜，比第一次就选对贵。",
          "价钱改变不了的是物理。一台装在墙高处、上方留空、风横穿房间的机器，会胜过同样设定、同样机龄、却塞在梁下的同一台机器。",
        ],
      },
      {
        heading: "有两种位置我们不做",
        paragraphs: [
          "客户要求装在床头上方、而又有别的选择时，我们不做；为了房间好看把机器贴着天花板装，我们也不做。这两个都是保证在第一个热周就收到投诉的决定，而第二个在盘管结冰之前根本看不见。",
          "把机器封在一个没有回风路的木盒子里，我们也不做。它看起来像木工活，行为像堵住的滤网：机器会过热、短循环，最后丢压缩机 —— RM 450–800 的维修，去解决一个本来不要钱就能避开的问题。",
          "其他都可以谈。如果家里唯一能装的就是床头那面墙，我们会说清楚，把导风板打到别处，然后告诉您凌晨三点会发生什么。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How much space does a wall-mounted unit need above it?",
        answer:
          "At least 15 cm above the top grille, and clear space in front of the louvres. Fitted hard under a ceiling or a beam, the return is starved and the unit behaves like one with a blocked filter.",
      },
      {
        question: "Can the indoor unit go above the bed?",
        answer:
          "It can, and we advise against it when there is an alternative: it blows on the sleeper all night and the rising warm air short-circuits back into the return. If it is the only wall, point the louvres away.",
      },
      {
        question: "Why does the drain matter so much to placement?",
        answer:
          "Because a drain has to fall. A position with no gravity route needs a pump at RM 400 and a float switch that will eventually stick; a wall that lets the water fall to outside is worth a slightly worse airflow.",
      },
      {
        question: "How much does standard installation cost?",
        answer:
          "RM 360 for a wall-mounted 1.0–1.5 HP, RM 420 for 2.0–2.5 HP, RM 460 for 3.0–3.5 HP. Moving a unit later is a relocation at RM 530–690, so choosing the position well the first time is cheaper.",
      },
      {
        question: "Is a unit under a beam really a problem?",
        answer:
          "Yes — it starves the return, the coil runs cold and can ice, and the compressor works longer than it should. It is a placement fault that no service can fix.",
      },
    ],
    ms: [
      {
        question: "Berapa ruang yang diperlukan unit dinding di atasnya?",
        answer:
          "Sekurang-kurangnya 15 cm di atas grill atas, dan ruang lapang di hadapan louvre. Dipasang rapat di bawah siling atau rasuk, laluan masuknya kelaparan dan unit berkelakuan seperti penapis tersumbat.",
      },
      {
        question: "Bolehkah unit dalaman diletakkan di atas katil?",
        answer:
          "Boleh, dan kami tidak menasihatkannya apabila ada pilihan lain: ia meniup orang yang tidur sepanjang malam dan udara hangat yang naik memintas kembali ke laluan masuk. Jika itulah satu-satunya dinding, halakan louvre jauh.",
      },
      {
        question: "Mengapa saliran begitu penting kepada kedudukan?",
        answer:
          "Kerana saliran mesti menurun. Kedudukan tanpa laluan graviti perlukan pam pada RM 400 dan suis pelampung yang akhirnya tersangkut; dinding yang membolehkan air menurun ke luar wajar ditukar dengan aliran udara yang sedikit kurang baik.",
      },
      {
        question: "Berapa kos pemasangan standard?",
        answer:
          "RM 360 untuk dinding 1.0–1.5 HP, RM 420 untuk 2.0–2.5 HP, RM 460 untuk 3.0–3.5 HP. Memindahkan unit kemudian ialah penempatan semula pada RM 530–690, jadi memilih kedudukan dengan baik kali pertama lebih murah.",
      },
      {
        question: "Adakah unit di bawah rasuk benar-benar masalah?",
        answer:
          "Ya — ia melaparkan laluan masuk, gegelung berjalan sejuk dan boleh berais, dan kompressor bekerja lebih lama daripada sepatutnya. Ia kerosakan kedudukan yang tiada servis boleh baiki.",
      },
    ],
    zh: [
      {
        question: "壁挂机上方要留多少空间？",
        answer:
          "顶部格栅上方至少 15 cm，出风口前方也要留空。贴着天花板或者梁装，回风就憋住了，机器表现跟滤网堵了一样。",
      },
      {
        question: "室内机能装在床头上方吗？",
        answer:
          "能装，但有别的选择时我们不建议：整夜吹着睡着的人，而上升的暖空气短路回到回风口。如果只有那面墙，就把导风板打到别处。",
      },
      {
        question: "排水为什么对位置影响这么大？",
        answer:
          "因为排水必须往下走。没有重力路线的位置要装 RM 400 的泵，还有一个早晚会卡住的浮子开关；能让水往外排的那面墙，值得用「气流稍差」去换。",
      },
      {
        question: "标准安装多少钱？",
        answer:
          "壁挂 1.0–1.5 匹 RM 360、2.0–2.5 匹 RM 420、3.0–3.5 匹 RM 460。以后再挪是移机 RM 530–690，所以第一次就把位置选对更便宜。",
      },
      {
        question: "装在梁下面真的有问题吗？",
        answer:
          "有 —— 回风被憋住，盘管过冷可能结冰，压缩机跑得比该跑的久。这是定位失误，任何保养都修不了。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling", "waterLeaking"],
    posts: ["furniture-blocking-airflow", "aircond-drain-slope-and-trap", "aircond-installation-mistakes"],
  },
};

export default post;
