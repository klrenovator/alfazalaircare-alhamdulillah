import type { BlogPost } from "@/lib/content/types";

/**
 * Cassette wash versus cassette overhaul. The generic wash-versus-overhaul post
 * argues the coil; a cassette adds a drain pan, a pump and a ceiling grid, and
 * that is where the decision actually lives.
 */
const post: BlogPost = {
  slug: "cassette-wash-vs-overhaul",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Cassette chemical wash or overhaul? The pan and the pump decide, not the coil",
    ms: "Cuci kimia cassette atau overhaul? Dulang dan pam yang menentukan, bukan gegelung",
    zh: "卡式机做化学清洗还是大修？决定的是接水盘和水泵，不是盘管",
  },
  excerpt: {
    en: "A wash is done through the panel for RM 190–370. An overhaul drops the cassette out of the ceiling grid for RM 780–1,300 — and it is the only way to reach the back of the coil, the underside of the pan and the pump intake.",
    ms: "Cucian dibuat melalui panel pada RM 190–370. Overhaul menurunkan cassette dari grid siling pada RM 780–1,300 — dan hanya itu cara mencapai belakang gegelung, bawah dulang dan ambilan pam.",
    zh: "清洗通过面板做，RM 190–370；大修把卡式机从天花的龙骨上吊下来，RM 780–1,300 —— 也只有这样才够得到盘管背面、接水盘底面和水泵进水口。",
  },
  differentiator: {
    en: "The general wash-versus-overhaul post is about a wall unit and its coil. A cassette is a different machine: it hangs in a grid with a drain pan, a pump and a ceiling void above it, and the failure that ruins ceilings — a blocked pan or a tired pump — cannot be inspected from below at all.",
    ms: "Tulisan umum cuci-lawan-overhaul tentang unit dinding dan gegelungnya. Cassette ialah mesin berbeza: ia tergantung dalam grid dengan dulang saliran, pam dan ruang siling di atasnya, dan kegagalan yang merosakkan siling — dulang tersumbat atau pam lemah — tidak dapat diperiksa dari bawah langsung.",
    zh: "一般的清洗对大修那篇讲的是壁挂机和它的盘管。卡式机是另一种机器：它吊在龙骨里，带接水盘、水泵，头顶还有天花空间；而真正毁天花的故障 —— 接水盘堵、水泵废 —— 从下面根本看不到。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/cassette-wash-vs-overhaul.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A ceiling cassette lowered from its grid on hanger rods with its drain pan exposed above a covered office desk",
      ms: "Cassette siling diturunkan dari gridnya pada rod penyangkut dengan dulang salirannya terdedah di atas meja pejabat yang ditutup",
      zh: "卡式机连着吊杆从天花的龙骨上放下来，接水盘露出来，下面的办公桌已经盖好",
    },
  },
  body: {
    en: [
      {
        heading: "Two jobs, and only one of them opens the ceiling",
        paragraphs: [
          "A cassette wash is done from below. The panel comes off, the filter and blower are cleaned, the coil face is washed in place, the drain pan is flushed through the drain outlet and the pump is tested. It takes a couple of hours per unit and our published rows are RM 190, RM 230, RM 270, RM 320 and RM 370 at 1.0–1.5, 2.0–2.5, 3.0–3.5, 4.0–4.5 and 5.0–6.0 HP.",
          "A cassette overhaul takes the unit out of the grid. It is unhung on its rods or dropped and supported, the casing and panel are removed, the coil is cleaned front and back, the blower is stripped, the pan comes off for a proper clean, and then the unit is rehung, levelled and tested. Our rows are RM 780, RM 880, RM 1,070, RM 1,250 and RM 1,300 on the same five bands.",
          "The price difference is roughly four times, and it buys one thing the wash cannot: access to the surfaces that face away from the room.",
        ],
      },
      {
        heading: "Where the dirt actually is",
        paragraphs: [
          "In a cassette, the air is pulled up through a grille in the middle of the panel and pushed out through four louvres. Dust, cooking grease and cigarette smoke enter from below and coat the coil's front face — the side a wash reaches — but the back of the coil, the fan housing behind the blower and the underside of the drain pan sit inside the casing, facing away from every opening the panel gives you.",
          "That is also where the two failures that damage a building start. The drain pan collects a biofilm of dust and condensate; once the outlet is partly blocked, water stands and eventually finds a way past the pan edge onto the ceiling board. The pump's intake sits in that same shallow pool, so a pan that is not cleaned properly is a pump working harder every month.",
          "A wash delays both. It does not remove the layer on the underside of the pan or the film on the pump intake, because nothing can reach them with the unit in place.",
        ],
        bullets: [
          "Reachable in a wash: panel, filter, blower face, coil front, drain outlet, pump test.",
          "Not reachable: coil rear face, fan housing, underside of the pan, pump intake.",
          "The unreachable surfaces are the ones that stain ceilings.",
        ],
      },
      {
        heading: "When a wash is the right answer",
        paragraphs: [
          "A wash is right when the unit is on a maintenance rhythm and nothing has gone wrong. The airflow is normal, there is no smell when it starts, no water mark has appeared on the ceiling board, and the pump discharges within the time it should when tested. In an office on a two-to-three-visit-a-year rhythm, that is most visits.",
          "It is also right as a first response to a single symptom: a musty smell at start-up, or slightly reduced airflow. If a wash fixes it, the dirt was on the accessible surfaces, and an overhaul would have been money spent on a hunch.",
          "What a wash is not is a repair. If the pump has failed, the wash will not fix it — the pump is a part, priced at RM 350–550 to replace on our list, and the wash price does not include parts. We test the pump at every wash precisely so nobody is told about a failing pump after the ceiling has been stained.",
        ],
      },
      {
        heading: "When an overhaul is the right answer",
        paragraphs: [
          "An overhaul is the right call when the evidence points at surfaces a wash cannot reach, or when the unit's history says the same problem keeps coming back. The list is short and specific:",
        ],
        bullets: [
          "Two washes in a season and the room still will not hold its temperature.",
          "A water mark on the ceiling board, or a pan that overflows again after being flushed.",
          "Visible mould growth around the panel throat or a smell that returns within weeks of a wash.",
          "Grease-heavy duty — a restaurant or a shoplot kitchen — where the coil loads faster than a wash can clear it.",
          "After renovation or heavy dust, where the casing itself is coated inside.",
          "Before a new tenant moves in, when the unit's history is unknown and the landlord will be blamed for whatever happens next.",
        ],
      },
      {
        heading: "What the quotation should say either way",
        paragraphs: [
          "A cassette quotation that names only a price has not told you which job it is. Ask which of the two is being quoted, whether the unit comes out of the grid, and whether the pump is being tested or replaced. Then ask what happens if the pan is found cracked or the pump fails during the job — on a fifteen-year-old cassette that is a real possibility, and the answer should be a written price, not a shrug.",
          "One more line is worth having in writing: access. If your ceiling is a plasterboard sheet with no service opening near the unit, an overhaul may need an opening cut and made good, and that is not part of either row. The same is true of a cassette installed tight against a beam. If the technician has not looked above the panel, the overhaul quote is incomplete.",
        ],
        table: {
          head: ["What you are buying", "Chemical wash", "Chemical overhaul"],
          rows: [
            ["Unit comes out of the ceiling grid", "No", "Yes — unhung, cleaned, rehung, levelled, tested"],
            ["Price, 1.0–1.5 HP cassette", "RM 190", "RM 780"],
            ["Price, 3.0–3.5 HP cassette", "RM 270", "RM 1,070"],
            ["Price, 5.0–6.0 HP cassette", "RM 370", "RM 1,300"],
            ["Coil rear face, fan housing", "Not reachable", "Cleaned"],
            ["Drain pan underside, pump intake", "Flushed only", "Removed and cleaned"],
            ["Drain pump", "Tested; replacement RM 350–550 if failed", "Removed, cleaned, refitted or replaced"],
            ["Typical fit", "Routine maintenance, first response to a smell", "Repeat symptoms, ceiling stains, grease duty, new tenancy"],
          ],
        },
      },
    ],
    ms: [
      {
        heading: "Dua kerja, dan hanya satu membuka siling",
        paragraphs: [
          "Cucian cassette dibuat dari bawah. Panel ditanggalkan, penapis dan blower dicuci, muka gegelung dicuci di tempat, dulang saliran dibilas melalui alur keluar dan pam diuji. Ia mengambil beberapa jam setiap unit dan baris kami yang diterbitkan ialah RM 190, RM 230, RM 270, RM 320 dan RM 370 pada 1.0–1.5, 2.0–2.5, 3.0–3.5, 4.0–4.5 dan 5.0–6.0 HP.",
          "Overhaul cassette mengeluarkan unit dari grid. Ia diturunkan pada rodnya atau disokong, casing dan panel dibuka, gegelung dicuci depan dan belakang, blower ditanggalkan, dulang dikeluarkan untuk dicuci betul, kemudian unit digantung semula, diratakan dan diuji. Baris kami ialah RM 780, RM 880, RM 1,070, RM 1,250 dan RM 1,300 pada lima julat yang sama.",
          "Beza harga kira-kira empat kali ganda, dan ia membeli satu perkara yang cucian tidak boleh beri: akses kepada permukaan yang menghadap jauh dari bilik.",
        ],
      },
      {
        heading: "Di mana kotoran sebenarnya berada",
        paragraphs: [
          "Dalam cassette, udara ditarik ke atas melalui gril di tengah panel dan ditolak keluar melalui empat louvre. Habuk, minyak masak dan asap rokok masuk dari bawah dan menyaluti muka depan gegelung — bahagian yang dicapai cucian — tetapi belakang gegelung, perumah kipas di belakang blower dan bawah dulang saliran berada di dalam casing, menghadap jauh dari setiap bukaan yang panel beri.",
          "Di situlah juga dua kegagalan yang merosakkan bangunan bermula. Dulang saliran mengumpul biofilem habuk dan kondensat; apabila alur keluar tersumbat sebahagian, air bertakung dan akhirnya mencari jalan melepasi tepi dulang ke papan siling. Ambilan pam berada dalam lopak cetek yang sama, jadi dulang yang tidak dicuci betul ialah pam yang bekerja lebih keras setiap bulan.",
          "Cucian melambatkan kedua-duanya. Ia tidak membuang lapisan di bawah dulang atau filem pada ambilan pam, kerana tiada apa yang boleh mencapainya dengan unit di tempatnya.",
        ],
        bullets: [
          "Boleh dicapai dalam cucian: panel, penapis, muka blower, depan gegelung, alur keluar saliran, ujian pam.",
          "Tidak boleh dicapai: belakang gegelung, perumah kipas, bawah dulang, ambilan pam.",
          "Permukaan yang tidak boleh dicapai itulah yang mengotorkan siling.",
        ],
      },
      {
        heading: "Bila cucian ialah jawapan yang betul",
        paragraphs: [
          "Cucian betul apabila unit berada pada rentak penyelenggaraan dan tiada apa yang rosak. Aliran udara normal, tiada bau ketika ia mula, tiada kesan air pada papan siling, dan pam mengalir keluar dalam masa yang sepatutnya apabila diuji. Di pejabat dengan rentak dua hingga tiga lawatan setahun, itulah kebanyakan lawatan.",
          "Ia juga betul sebagai tindak balas pertama kepada satu gejala: bau hapak ketika mula, atau aliran udara berkurang sedikit. Jika cucian membaikinya, kotoran itu pada permukaan yang boleh dicapai, dan overhaul ialah wang yang dibelanjakan atas tekaan.",
          "Apa yang cucian bukan ialah pembaikan. Jika pam sudah gagal, cucian tidak akan membaikinya — pam ialah alat ganti, berharga RM 350–550 untuk diganti dalam senarai kami, dan harga cucian tidak termasuk alat ganti. Kami menguji pam pada setiap cucian supaya tiada siapa diberitahu tentang pam yang hampir gagal selepas siling sudah dikotori.",
        ],
      },
      {
        heading: "Bila overhaul ialah jawapan yang betul",
        paragraphs: [
          "Overhaul ialah panggilan yang betul apabila bukti menunjuk ke permukaan yang tidak dapat dicapai cucian, atau apabila sejarah unit berkata masalah yang sama terus berulang. Senarainya pendek dan khusus:",
        ],
        bullets: [
          "Dua cucian dalam satu musim dan bilik masih tidak dapat mengekalkan suhunya.",
          "Kesan air pada papan siling, atau dulang yang melimpah semula selepas dibilas.",
          "Kulat kelihatan di sekitar tekak panel atau bau yang kembali dalam beberapa minggu selepas cucian.",
          "Tugas berat berminyak — restoran atau dapur kedai — di mana gegelung mengumpul lebih cepat daripada yang cucian boleh bersihkan.",
          "Selepas renovasi atau habuk tebal, di mana casing sendiri bersalut di dalam.",
          "Sebelum penyewa baharu masuk, apabila sejarah unit tidak diketahui dan pemilik akan dipersalahkan atas apa sahaja yang berlaku selepas itu.",
        ],
      },
      {
        heading: "Apa yang sebut harga patut sebut sama ada",
        paragraphs: [
          "Sebut harga cassette yang hanya menyebut harga belum memberitahu kerja mana. Tanya yang mana antara dua itu yang disebut, sama ada unit keluar dari grid, dan sama ada pam diuji atau diganti. Kemudian tanya apa berlaku jika dulang retak atau pam gagal semasa kerja — pada cassette lima belas tahun itu kemungkinan sebenar, dan jawapannya patut harga bertulis, bukan angkat bahu.",
          "Satu baris lagi wajar ada secara bertulis: akses. Jika siling anda papan plaster tanpa bukaan servis berhampiran unit, overhaul mungkin perlu potong bukaan dan buat baik semula, dan itu bukan sebahagian daripada mana-mana baris. Sama juga cassette yang dipasang rapat pada rasuk. Jika juruteknik belum melihat di atas panel, sebut harga overhaul itu belum lengkap.",
        ],
        table: {
          head: ["Apa yang anda beli", "Cuci kimia", "Overhaul kimia"],
          rows: [
            ["Unit keluar dari grid siling", "Tidak", "Ya — diturunkan, dicuci, digantung semula, diratakan, diuji"],
            ["Harga, cassette 1.0–1.5 HP", "RM 190", "RM 780"],
            ["Harga, cassette 3.0–3.5 HP", "RM 270", "RM 1,070"],
            ["Harga, cassette 5.0–6.0 HP", "RM 370", "RM 1,300"],
            ["Belakang gegelung, perumah kipas", "Tidak dapat dicapai", "Dicuci"],
            ["Bawah dulang, ambilan pam", "Dibilas sahaja", "Dikeluarkan dan dicuci"],
            ["Pam saliran", "Diuji; ganti RM 350–550 jika gagal", "Dikeluarkan, dicuci, dipasang semula atau diganti"],
            ["Sesuai bila", "Penyelenggaraan rutin, tindak balas pertama kepada bau", "Gejala berulang, kesan siling, tugas berminyak, penyewa baharu"],
          ],
        },
      },
    ],
    zh: [
      {
        heading: "两件活，只有一件开天花",
        paragraphs: [
          "卡式机清洗从下面做。拆面板、洗滤网和风轮、盘管正面原地清洗、接水盘从排水口冲、水泵测一遍。每台几个小时，我们价目表上是 1.0–1.5、2.0–2.5、3.0–3.5、4.0–4.5、5.0–6.0 HP 分别为 RM 190、RM 230、RM 270、RM 320、RM 370。",
          "卡式机大修把机器从龙骨里取出来。连着吊杆放下来或托住、拆外壳和面板、盘管前后都洗、风轮拆下来、接水盘拿下来彻底清洗，然后重新吊起、找平、试机。同样五档，我们表上是 RM 780、RM 880、RM 1,070、RM 1,250、RM 1,300。",
          "价钱大约四倍，换来的是清洗给不了的一样东西：够得到那些背对房间的表面。",
        ],
      },
      {
        heading: "脏东西到底在哪里",
        paragraphs: [
          "卡式机的空气从面板中间的风栅往上抽，再从四个出风口吹出去。灰、厨房油和烟从下面进来，糊在盘管正面 —— 也就是清洗够得到的那一面；而盘管背面、风轮后面的风机腔，还有接水盘的底面，都在机壳里，背着每一个面板开口。",
          "毁建筑的两个故障也正是从这里开始。接水盘里积着灰尘和冷凝水的生物膜；排水口一堵，水就泡着，最后从盘边溢到天花板上。水泵的进水口就泡在同一摊浅水里 —— 所以接水盘洗不干净，就是水泵每个月多干一点活。",
          "清洗能把这两件事往后推，但推不掉：机子挂着的时候，盘底面那层、泵口那层膜，没有东西够得到。",
        ],
        bullets: [
          "清洗够得到：面板、滤网、风轮正面、盘管正面、排水口、水泵测试。",
          "够不到：盘管背面、风机腔、接水盘底面、水泵进水口。",
          "够不到的那几面，正是会在天花板上留水印的那几面。",
        ],
      },
      {
        heading: "什么时候清洗是对的",
        paragraphs: [
          "机器按节奏保养、也没出过事，清洗就是对的：风量正常、开机不臭、天花板上没有水印、试泵时排水时间正常。办公室一年两到三次的节奏里，大部分就是这种。",
          "单独一个症状出现时，清洗也是第一反应：开机有霉味，或者风量小了一点。洗一洗就好了，说明脏在够得到的面上；这时候做大修，是拿钱去赌一个猜测。",
          "清洗不是维修。泵坏了，洗不会修好它 —— 泵是零件，我们表上换一个 RM 350–550，清洗价里不含零件。我们每次清洗都测泵，就是为了不让人在天花板已经被弄脏之后才听说泵不行了。",
        ],
      },
      {
        heading: "什么时候大修是对的",
        paragraphs: [
          "当证据指向清洗够不到的表面，或者这台机器的历史说明同样的问题一直在回来，大修就是对的。判断清单很短，也很具体：",
        ],
        bullets: [
          "一个季节里洗了两次，房间还是压不住温度。",
          "天花板上有水印，或者接水盘冲完又溢。",
          "面板喉口附近看得到霉，或者洗完几周味道又回来。",
          "重油工况 —— 餐馆或店屋厨房 —— 盘管积得比清洗清得快。",
          "装修或重灰之后，机壳内壁本身都糊了一层。",
          "新租客进来之前，机器来历不明，而接下来出什么事都会算在房东头上。",
        ],
      },
      {
        heading: "不管做哪一样，报价该写什么",
        paragraphs: [
          "只写一个价钱的卡式机报价，还没说清是哪一件活。要问：报的是哪一种、机器会不会从龙骨里出来、泵是测还是换。再问一句：如果干到一半发现盘裂了、泵废了怎么办 —— 十五年的卡式机，这是实打实的可能，答案应该是书面价，不是耸肩。",
          "还有一行值得写进去：通道。如果您的天花是石膏板、机器旁边没有检修口，大修可能要在板上开洞再补回去，那不在任何一行里。贴着梁装的卡式机也一样。技师没往面板上面看过，这份大修报价就还没写完。",
        ],
        table: {
          head: ["您买的是什么", "化学清洗", "化学大修"],
          rows: [
            ["机器从天花的龙骨里出来", "不会", "会 —— 拆下、清洗、重新吊起、找平、试机"],
            ["价钱，卡式 1.0–1.5 HP", "RM 190", "RM 780"],
            ["价钱，卡式 3.0–3.5 HP", "RM 270", "RM 1,070"],
            ["价钱，卡式 5.0–6.0 HP", "RM 370", "RM 1,300"],
            ["盘管背面、风机腔", "够不到", "清洗"],
            ["接水盘底面、水泵进水口", "只能冲", "拆下来清洗"],
            ["排水泵", "测试；坏了换 RM 350–550", "拆下、清洗、装回或更换"],
            ["适合什么时候", "例行保养、异味的第一反应", "症状反复、天花板水印、重油工况、换租客"],
          ],
        },
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How do I know if my cassette needs an overhaul rather than a wash?",
        answer: "Three signs point at an overhaul: the same problem returning within weeks of a wash, a water mark on the ceiling board, or a pan that overflows again after being flushed. Add grease-heavy duty or an unknown history before a new tenant, and the overhaul is the cheaper decision over a year.",
      },
      {
        question: "Does the overhaul price include the drain pump?",
        answer: "No. The overhaul covers removing, cleaning and refitting the pump; if it has failed, replacement is RM 350–550 on our list, and a cassette that had no pump at all needs one installed at RM 400. We test the pump at every wash and tell you before the job, not after.",
      },
      {
        question: "Can you overhaul a cassette without opening the ceiling?",
        answer: "The panel and, on many cassettes, the casing can be opened from below, but the unit has to be unhung and supported to clean the rear of the coil and the pan properly. If there is no service opening near the unit, one may have to be cut and made good — that is quoted separately after a look above the panel.",
      },
      {
        question: "How often should a cassette be washed?",
        answer: "Every eight to ten weeks in a shophouse with cooking or heavy foot traffic, and two to three times a year in an office. An overhaul is not a schedule item — it is what you do when the wash stops holding, typically every three to five years on a greasy site and rarely on a clean one.",
      },
      {
        question: "Is an overhaul worth it on a fifteen-year-old cassette?",
        answer: "It depends on what the overhaul is for. If the coil and pan are sound and the fault is dirt, yes — the machine has years left. If the pan is cracked, the coil is corroded through or the board is failing, the overhaul is money into a machine that will need replacing, and we will say so before starting.",
      },
    ],
    ms: [
      {
        question: "Bagaimana saya tahu cassette perlu overhaul dan bukan cucian?",
        answer: "Tiga tanda menunjuk ke overhaul: masalah yang sama kembali dalam beberapa minggu selepas cucian, kesan air pada papan siling, atau dulang yang melimpah semula selepas dibilas. Tambah tugas berat berminyak atau sejarah tidak diketahui sebelum penyewa baharu, dan overhaul ialah keputusan lebih murah sepanjang tahun.",
      },
      {
        question: "Adakah harga overhaul termasuk pam saliran?",
        answer: "Tidak. Overhaul meliputi menanggalkan, mencuci dan memasang semula pam; jika ia sudah gagal, penggantian ialah RM 350–550 dalam senarai kami, dan cassette yang langsung tiada pam perlu dipasang pada RM 400. Kami menguji pam pada setiap cucian dan memberitahu sebelum kerja, bukan selepas.",
      },
      {
        question: "Bolehkah cassette di-overhaul tanpa membuka siling?",
        answer: "Panel dan, pada banyak cassette, casing boleh dibuka dari bawah, tetapi unit perlu diturunkan dan disokong untuk mencuci belakang gegelung dan dulang dengan betul. Jika tiada bukaan servis berhampiran unit, satu mungkin perlu dipotong dan dibuat baik semula — itu disebut harga berasingan selepas melihat di atas panel.",
      },
      {
        question: "Berapa kerap cassette perlu dicuci?",
        answer: "Setiap lapan hingga sepuluh minggu di kedai yang ada memasak atau lalu lintas orang padat, dan dua hingga tiga kali setahun di pejabat. Overhaul bukan item jadual — ia yang anda buat apabila cucian berhenti menahan, biasanya setiap tiga hingga lima tahun di tapak berminyak dan jarang di tapak bersih.",
      },
      {
        question: "Adakah overhaul berbaloi pada cassette lima belas tahun?",
        answer: "Bergantung untuk apa overhaul itu. Jika gegelung dan dulang kukuh dan kerosakannya kotoran, ya — mesin itu masih ada bertahun-tahun. Jika dulang retak, gegelung berkarat menembusi atau papan hampir gagal, overhaul ialah wang ke dalam mesin yang perlu diganti, dan kami akan berkata begitu sebelum bermula.",
      },
    ],
    zh: [
      {
        question: "怎么判断卡式机该大修而不是清洗？",
        answer: "三个信号指向大修：洗完几周同样的问题又回来、天花板上有水印、接水盘冲完又溢。再加上重油工况，或者换租客前机器来历不明 —— 一年算下来，大修是更便宜的决定。",
      },
      {
        question: "大修价里包含排水泵吗？",
        answer: "不包含。大修包括拆下、清洗、装回水泵；泵已经坏了，我们表上换一个 RM 350–550，原本就没有泵的卡式机要装一台 RM 400。我们每次清洗都会测泵，而且是开工前说，不是事后说。",
      },
      {
        question: "不开天花能做大修吗？",
        answer: "面板、很多机型连外壳都能从下面打开，但要把盘管背面和接水盘洗干净，机器必须放下来并托住。旁边没有检修口的话，可能要在板上开洞再补回去 —— 那要看过面板上面之后另外报价。",
      },
      {
        question: "卡式机多久清洗一次？",
        answer: "有煮食或人流大的店屋，每八到十周一次；办公室一年两到三次。大修不是排期项目 —— 是清洗开始压不住时才做的，油污重的地方通常三到五年一次，干净的地方很少需要。",
      },
      {
        question: "十五年的卡式机还值得大修吗？",
        answer: "看大修是为了什么。盘管和接水盘还好、问题只是脏，值得 —— 机器还有好几年。接水盘裂了、盘管锈穿了、板子快不行了，大修就是把钱投进一台该换的机器里，开工前我们会直说。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "chemicalOverhaul", "commercial"],
    problems: ["ceilingStain", "waterLeaking", "drainPump"],
    posts: ["chemical-wash-vs-overhaul", "drain-pump-vs-gravity-drain"],
  },
};

export default post;
