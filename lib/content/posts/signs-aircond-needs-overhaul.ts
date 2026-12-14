import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "signs-aircond-needs-overhaul",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "Five signs a unit needs a chemical overhaul, not another wash",
    ms: "Lima tanda unit perlukan overhaul kimia, bukan cucian biasa lagi",
    zh: "五个信号：该做大修，不是再洗一次",
  },
  excerpt: {
    en: "A wash cleans what you can reach. An overhaul takes the unit off the wall and cleans what has been feeding the smell and the weak airflow for years.",
    ms: "Cucian membersihkan apa yang boleh dicapai. Overhaul menurunkan unit dari dinding dan mencuci apa yang menyuburkan bau dan aliran lemah bertahun-tahun.",
    zh: "清洗洗的是够得着的地方。大修是把机器拆下来，洗掉那些养了多年味道和弱风的根源。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/signs-aircond-needs-overhaul.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An air-cond indoor unit taken down from the wall and opened on a work sheet, coil and blower separated for cleaning",
      ms: "Unit aircond dalaman diturunkan dari dinding dan dibuka di atas alas kerja, gegelung dan blower diasingkan untuk dicuci",
      zh: "冷气室内机从墙上拆下、摊在工作垫上，盘管与风轮分开放置待洗",
    },
  },
  body: {
    en: [
      {
        heading: "The difference, in one paragraph",
        paragraphs: [
          "A chemical wash cleans the unit in place: cover off, coil washed, drain flushed, blower cleaned as far as it can be reached. An overhaul takes the indoor unit off the wall, removes the coil from the casing, and washes the fan, the housing and the tray separately.",
          "The difference that matters is the back of the coil and the inside of the blower housing — the two surfaces a wash can only partially reach, and the two that matter most on an old unit.",
        ],
      },
      {
        heading: "1. The smell returns within weeks of a wash",
        paragraphs: [
          "If a unit smells musty again two or three weeks after a chemical wash, the growth was not fully removed — it is behind the coil or deep in the blower, where a wash does not reach.",
          "Cleaning harder does not fix this. Removing the part and cleaning it does.",
        ],
      },
      {
        heading: "2. Airflow is still weak after a wash",
        paragraphs: [
          "You paid for a wash, the filters are clean, and the air still comes out softly. That usually means the blower wheel is packed — a mat of dust on every blade that reduces the fan's ability to move air by a large margin.",
          "A blower cannot be cleaned properly in place. It comes out with the unit or the unit comes off the wall.",
        ],
      },
      {
        heading: "3. Water drips from the casing, not the pipe",
        paragraphs: [
          "If the pan or the drain connection is partially blocked with slime that a flush will not shift, an overhaul lets the tray be removed and cleaned properly, and the drain stub inspected from the inside.",
          "This is also the fix when a unit has been dripping intermittently for months and no amount of drain flushing has held.",
        ],
      },
      {
        heading: "4. Ice on the coil, repeatedly",
        paragraphs: [
          "Icing has two common causes: low refrigerant and restricted airflow. If the gas has been checked and the system holds pressure, the restriction is in the coil or the blower — and on an old, never-overhauled unit, that is exactly what a full strip-and-clean resolves.",
          "Do not keep running an iced unit. Thaw it, then fix the cause.",
        ],
      },
      {
        heading: "5. It has never been done, and the unit is over five years old",
        paragraphs: [
          "A unit that has only ever had filter rinses carries years of material on surfaces nobody has seen. The first overhaul usually reveals a coil that is grey on the back and a blower that looks like felt.",
          "After that, an annual wash keeps it there. The overhaul is the reset, not the routine.",
        ],
      },
      {
        heading: "When an overhaul is the wrong spend",
        paragraphs: [
          "On a machine over ten years old on R22, with a compressor that is already noisy or a board that has failed twice, an overhaul is money spent on a machine that is leaving anyway. Put it towards the replacement.",
          "The honest test: will this unit still be here in three years, and is the fault a cleaning problem rather than a mechanical one? If yes to both, overhaul. If not, the money belongs elsewhere.",
        ],
      },
      {
        heading: "The five signs, translated into what is happening inside",
        paragraphs: [
          "A sign is only useful if you know what is behind it. This is the same five, with the part of the unit they point at and the service each one actually calls for — because two of the five are often solved by a wash, and knowing that is worth real money.",
        ],
        table: {
          head: ["What you notice", "What is happening inside", "What it needs"],
          rows: [
            ["Smell returns within weeks of a wash", "Biofilm has colonised the blower wheel and the back of the coil", "Overhaul"],
            ["Airflow still weak after a wash", "The blower housing or the coil face is blocked where a wash cannot reach", "Overhaul"],
            ["Water from the casing, not the pipe", "The drain pan is clogged and overflowing, or the pan has cracked", "Overhaul — the pan comes out"],
            ["Ice on the coil, repeatedly", "Restricted airflow or a slow leak; icing is a symptom, not a cause", "Diagnose first, then overhaul if fouled"],
            ["Never cleaned in five years", "Dust has bonded into a mat across the coil and blower", "Overhaul, on the first visit"],
          ],
        },
      },
      {
        heading: "How to check before you agree to anything",
        paragraphs: [
          "You can decide most of this yourself in ten minutes, and a technician who objects to you looking is telling you something. Four things to check, in this order.",
        ],
        bullets: [
          "Shine a torch through the front grille: if the light does not pass through the coil, the front face is blocked.",
          "Watch the blower wheel turn with the unit on — if it looks like a grey felt drum rather than plastic blades, it needs to come out.",
          "Run the unit for twenty minutes and look at the drain pan under the louvre: standing water means the pan or the drain is the problem.",
          "Ask for the last service date. If nobody can tell you, treat the unit as never cleaned and price accordingly.",
        ],
      },
      {
        heading: "One thing that is not a sign",
        paragraphs: [
          "An overhaul is not maintenance and it is not prevention. Booking one on a unit that was washed last year, with a clean coil and a turning blower, buys nothing except a bigger bill and a unit taken off the wall for no reason.",
        ],
        bullets: [
          "If the coil is bright through the grille and the blower blades are visible, a wash is the correct spend.",
          "If the unit smells clean and drains freely, the overhaul can wait another year.",
          "If a technician recommends one without opening the grille in front of you, ask what he saw.",
        ],
      },
    ],
    ms: [
      {
        heading: "Perbezaannya, dalam satu perenggan",
        paragraphs: [
          "Cucian kimia membersihkan unit di tempatnya: penutup ditanggalkan, gegelung dicuci, saliran dikumbah, blower dicuci sejauh yang boleh dicapai. Overhaul menurunkan unit dalaman dari dinding, mengeluarkan gegelung dari selongsong, dan mencuci kipas, selongsong serta dulang secara berasingan.",
          "Perbezaan yang penting ialah bahagian belakang gegelung dan bahagian dalam selongsong blower — dua permukaan yang hanya sebahagiannya dicapai oleh cucian, dan dua yang paling penting pada unit lama.",
        ],
      },
      {
        heading: "1. Bau kembali dalam beberapa minggu selepas cucian",
        paragraphs: [
          "Jika unit berbau hapak semula dua atau tiga minggu selepas cucian kimia, pertumbuhan itu tidak dibuang sepenuhnya — ia di belakang gegelung atau jauh di dalam blower, di tempat cucian tidak sampai.",
          "Mencuci lebih kuat tidak menyelesaikannya. Menanggalkan bahagian itu dan mencucinya menyelesaikannya.",
        ],
      },
      {
        heading: "2. Aliran udara masih lemah selepas cucian",
        paragraphs: [
          "Anda membayar untuk cucian, penapis bersih, dan udara masih keluar perlahan. Itu biasanya bermakna roda blower penuh — lapisan habuk pada setiap bilah yang mengurangkan keupayaan kipas menggerakkan udara dengan banyak.",
          "Blower tidak boleh dicuci dengan betul di tempatnya. Ia keluar bersama unit, atau unit diturunkan dari dinding.",
        ],
      },
      {
        heading: "3. Air menitis dari selongsong, bukan dari paip",
        paragraphs: [
          "Jika dulang atau sambungan saliran separa tersumbat dengan lendir yang tidak hilang dengan kumbahan, overhaul membolehkan dulang ditanggalkan dan dicuci dengan betul, dan pangkal saliran diperiksa dari dalam.",
          "Ini juga penyelesaian apabila unit menitis secara berselang-seli berbulan-bulan dan tiada kumbahan saliran yang bertahan.",
        ],
      },
      {
        heading: "4. Ais pada gegelung, berulang kali",
        paragraphs: [
          "Pembentukan ais ada dua punca biasa: refrigeran rendah dan aliran udara terhad. Jika gas telah diperiksa dan sistem mengekalkan tekanan, sekatan ada pada gegelung atau blower — dan pada unit lama yang tidak pernah di-overhaul, itulah yang diselesaikan oleh buka-pasang penuh.",
          "Jangan terus menjalankan unit berais. Cairkannya, kemudian betulkan puncanya.",
        ],
      },
      {
        heading: "5. Ia tidak pernah dibuat, dan unit melebihi lima tahun",
        paragraphs: [
          "Unit yang hanya pernah dibilas penapis membawa bertahun-tahun bahan pada permukaan yang tiada siapa lihat. Overhaul pertama biasanya mendedahkan gegelung kelabu di belakang dan blower yang kelihatan seperti felt.",
          "Selepas itu, cucian tahunan mengekalkannya. Overhaul ialah penetapan semula, bukan rutin.",
        ],
      },
      {
        heading: "Bila overhaul ialah perbelanjaan yang salah",
        paragraphs: [
          "Pada mesin melebihi sepuluh tahun dengan R22, dengan kompressor yang sudah bising atau papan yang sudah gagal dua kali, overhaul ialah wang yang dibelanjakan pada mesin yang akan pergi juga. Alihkan kepada penggantian.",
          "Ujian jujurnya: adakah unit ini masih ada dalam tiga tahun, dan adakah kerosakannya masalah cucian dan bukan mekanikal? Jika ya kepada kedua-duanya, overhaul. Jika tidak, wang itu milik tempat lain.",
        ],
      },
      {
        heading: "Lima tanda, diterjemah kepada apa yang berlaku di dalam",
        paragraphs: [
          "Tanda hanya berguna jika anda tahu apa di belakangnya. Ini lima yang sama, dengan bahagian unit yang ditunjuknya dan servis yang sebenarnya diperlukan — kerana dua daripada lima sering diselesaikan dengan cucian, dan mengetahui itu bernilai wang sebenar.",
        ],
        table: {
          head: ["Apa yang anda perasan", "Apa yang berlaku di dalam", "Apa yang diperlukan"],
          rows: [
            ["Bau kembali dalam beberapa minggu selepas cucian", "Biofilm telah menjajah roda blower dan belakang gegelung", "Overhaul"],
            ["Aliran udara masih lemah selepas cucian", "Rumah blower atau muka gegelung tersumbat di tempat cucian tidak sampai", "Overhaul"],
            ["Air dari selongsong, bukan paip", "Dulang saliran tersumbat dan melimpah, atau dulang retak", "Overhaul — dulang ditanggalkan"],
            ["Ais pada gegelung, berulang kali", "Aliran udara terhad atau kebocoran perlahan; ais ialah simptom, bukan punca", "Diagnosis dahulu, kemudian overhaul jika kotor"],
            ["Tidak pernah dicuci dalam lima tahun", "Habuk telah memadat menjadi lapisan pada gegelung dan blower", "Overhaul, pada lawatan pertama"],
          ],
        },
      },
      {
        heading: "Cara memeriksa sebelum anda bersetuju dengan apa-apa",
        paragraphs: [
          "Anda boleh memutuskan sebahagian besar perkara ini sendiri dalam sepuluh minit, dan juruteknik yang membantah anda melihat sedang memberitahu sesuatu. Empat perkara untuk diperiksa, mengikut urutan ini.",
        ],
        bullets: [
          "Suluh lampu melalui gril hadapan: jika cahaya tidak menembusi gegelung, muka hadapannya tersumbat.",
          "Perhatikan roda blower berpusing dengan unit hidup — jika ia kelihatan seperti dram felt kelabu dan bukan bilah plastik, ia perlu ditanggalkan.",
          "Jalankan unit dua puluh minit dan lihat dulang saliran di bawah louvre: air bertakung bermakna dulang atau salirannya masalahnya.",
          "Tanya tarikh servis terakhir. Jika tiada siapa tahu, anggap unit itu tidak pernah dicuci dan hargakan begitu.",
        ],
      },
      {
        heading: "Satu perkara yang bukan tanda",
        paragraphs: [
          "Overhaul bukan penyelenggaraan dan bukan pencegahan. Menempahnya pada unit yang dicuci tahun lepas, dengan gegelung bersih dan blower berpusing, tidak membeli apa-apa selain bil lebih besar dan unit diturunkan tanpa sebab.",
        ],
        bullets: [
          "Jika gegelung cerah melalui gril dan bilah blower kelihatan, cucian ialah perbelanjaan yang betul.",
          "Jika unit berbau bersih dan menyalir dengan lancar, overhaul boleh tunggu setahun lagi.",
          "Jika juruteknik mencadangkannya tanpa membuka gril di hadapan anda, tanya apa yang dia lihat.",
        ],
      },
    ],
    zh: [
      {
        heading: "一句话说清差别",
        paragraphs: [
          "化学清洗是在原位洗：拆面板、洗盘管、通排水、风轮能洗到哪算哪。大修是把室内机从墙上拆下来、把盘管从机壳里取出，风轮、机壳、水盘分开洗。",
          "真正关键的是盘管背面和风轮壳内壁 —— 清洗只能部分碰到，而在老机器上，恰恰是这两处最要紧。",
        ],
      },
      {
        heading: "一、洗完几周味道又回来",
        paragraphs: [
          "化学清洗后两三周又开始发霉，说明菌没清干净 —— 它长在盘管背后或风轮深处，清洗够不着。",
          "「再洗用力一点」解决不了。把那个部件拆下来洗，才解决。",
        ],
      },
      {
        heading: "二、洗完风还是小",
        paragraphs: [
          "钱付了、滤网干净了，风还是软。那通常是风轮糊住了 —— 每片叶子上那层灰毡，会让送风量掉一大截。",
          "风轮没法在原地洗干净。它要么跟机器一起出来，要么机器从墙上下来。",
        ],
      },
      {
        heading: "三、水从机壳滴，不是从管子滴",
        paragraphs: [
          "水盘或排水接口被黏液半堵、冲不开的时候，大修可以把水盘拆下来好好洗，也能从里面检查排水口。",
          "「滴了几个月、怎么通都还是滴」的那种，答案也在这里。",
        ],
      },
      {
        heading: "四、盘管反复结霜",
        paragraphs: [
          "结霜两个常见原因：冷媒不足、风量受限。如果查过气、系统也保得住压，那限制就在盘管或风轮上 —— 老机器、从没大修过的，正好是「整机拆洗」能解决的。",
          "结着霜别继续跑。化霜，然后修原因。",
        ],
      },
      {
        heading: "五、从没做过，机器又超过五年",
        paragraphs: [
          "只冲过滤网的机器，带着好几年没人看过的脏东西。第一次大修，通常看到一面发灰的盘管背面，和一个像毛毡一样的风轮。",
          "之后一年一次清洗就能维持。大修是「归零」，不是日常。",
        ],
      },
      {
        heading: "什么时候大修是花错钱",
        paragraphs: [
          "十年以上、用 R22、压缩机已经吵、或者板坏过两次的机器 —— 大修是把钱花在一台早晚要走的机器上。把那笔钱留给换机。",
          "诚实的测试：三年后这台机还在吗？这次的毛病是「脏」还是「机械」？两个都是「是」，就大修；有一个不是，钱就该花在别处。",
        ],
      },
      {
        heading: "五个征兆，翻译成机器里正在发生的事",
        paragraphs: [
          "征兆只有在你知道它背后是什么时才有用。同样是那五条，加上它们指向的部件，以及各自真正需要的服务 —— 因为其中两条常常洗一洗就解决，知道这点值真金白银。",
        ],
        table: {
          head: ["你注意到的", "机器里在发生什么", "需要什么"],
          rows: [
            ["洗完几周味道又回来", "生物膜已经占据风轮和盘管背面", "大修"],
            ["洗完风量还是弱", "风壳或盘管正面在清洗够不到的地方堵住了", "大修"],
            ["水从机壳出来，不是从管子", "接水盘堵塞溢出，或接水盘裂了", "大修 —— 接水盘要拆下来"],
            ["盘管反复结冰", "风量受限或慢性漏气；结冰是症状不是原因", "先诊断，脏了才大修"],
            ["五年没洗过", "灰尘已经在盘管和风轮上结成毯子", "第一次上门就做大修"],
          ],
        },
      },
      {
        heading: "答应任何事之前，自己先看这四样",
        paragraphs: [
          "这十件事里有大半您自己十分钟就能判断，而一个不让您看的师傅，本身就在告诉您一些事。按顺序看这四样。",
        ],
        bullets: [
          "用手电筒照前格栅：光透不过盘管，就是正面堵了。",
          "开机看风轮转动 —— 如果它像一只灰色的毛毡滚筒而不是塑料叶片，就该拆下来了。",
          "开二十分钟，看导风板下面的接水盘：有积水，问题就在盘或排水。",
          "问上次保养是哪一天。没人说得出来，就当它从没洗过，按这个来谈价。",
        ],
      },
      {
        heading: "一种情况不算征兆",
        paragraphs: [
          "大修不是保养，也不是预防。对一台去年才洗过、盘管干净、风轮在转的机器下大修单，买到的只是一张更大的账单和一次毫无必要的拆机。",
        ],
        bullets: [
          "从前格栅看，盘管是亮的、风轮叶片看得见，那该花的是清洗的钱。",
          "机器闻起来干净、排水顺畅，大修可以再等一年。",
          "如果师傅没有当着您的面打开格栅就建议大修，请问他看到了什么。",
        ],
      },
    ],
  },
  related: {
    services: ["chemicalOverhaul", "chemicalWash", "repair"],
    problems: ["badSmell", "weakAirflow"],
  },
  faqs: {
    en: [
      {
        question: "If I have never had the unit cleaned in six years, is an overhaul the only option?",
        answer: "On the first visit, usually yes — a wash on a coil that has never been opened tends to push the mat deeper and the smell returns in weeks. A good middle path is a wash first with the blower removed; if the coil face is still blocked afterwards, the overhaul is then the honest next step.",
      },
      {
        question: "Can an overhaul be done on a unit that is still under manufacturer warranty?",
        answer: "It can be, and it does not void the warranty if the work is done properly and the circuit is not opened unnecessarily. An overhaul touches the casing, coil and pan, not the sealed refrigeration circuit — if a fault is found in the circuit, that goes to the brand under its own warranty.",
      },
      {
        question: "How long does the smell stay away after an overhaul?",
        answer: "A year is typical, which is why we suggest one wash or overhaul a year rather than a fragrance treatment every quarter. It comes back faster if the drain does not drain, if the room is never ventilated, or if the unit is run with the windows shut for weeks.",
      },
      {
        question: "The wash worked for three weeks. Is that a sign of an overhaul?",
        answer:
          "It is one of the clearest. When the smell or the weak airflow returns inside a month, the coil or the blower is loaded beyond what a wash reaches, and the coil needs to come out.",
      },
      {
        question: "Is an overhaul worth it on a ten-year-old unit?",
        answer:
          "Sometimes yes. If the compressor is healthy and the coil is intact, an overhaul buys years. If the unit is on R22 and has already lost gas twice, the money is better spent on a replacement.",
      },
    ],
    ms: [
      {
        question: "Jika unit tidak pernah dicuci selama enam tahun, adakah overhaul satu-satunya pilihan?",
        answer: "Pada lawatan pertama, biasanya ya — cucian pada gegelung yang tidak pernah dibuka cenderung menolak lapisan itu lebih dalam dan bau kembali dalam beberapa minggu. Jalan tengah yang baik ialah cucian dahulu dengan blower ditanggalkan; jika muka gegelung masih tersumbat selepas itu, overhaul menjadi langkah seterusnya yang jujur.",
      },
      {
        question: "Bolehkah overhaul dibuat pada unit yang masih dalam waranti pengeluar?",
        answer: "Boleh, dan ia tidak membatalkan waranti jika kerja dibuat dengan betul dan litar tidak dibuka tanpa keperluan. Overhaul menyentuh selongsong, gegelung dan dulang, bukan litar penyejukan tertutup — jika kerosakan ditemui dalam litar, itu urusan jenama di bawah warantinya sendiri.",
      },
      {
        question: "Berapa lama bau hilang selepas overhaul?",
        answer: "Setahun adalah biasa, dan itulah sebabnya kami mencadangkan satu cucian atau overhaul setahun dan bukan rawatan pewangi setiap suku tahun. Ia kembali lebih cepat jika saliran tidak mengalir, jika bilik tidak pernah dibuka tingkap, atau jika unit dijalankan dengan tingkap tertutup berminggu-minggu.",
      },
      {
        question: "Cucian bertahan tiga minggu. Adakah itu tanda perlukan overhaul?",
        answer:
          "Ia salah satu tanda paling jelas. Apabila bau atau aliran lemah kembali dalam sebulan, gegelung atau blower sudah dipenuhi kotoran melebihi jangkauan cucian, dan gegelung perlu dikeluarkan.",
      },
      {
        question: "Berbaloikah overhaul pada unit berusia sepuluh tahun?",
        answer:
          "Kadang-kadang ya. Jika kompresor sihat dan gegelung utuh, overhaul membeli beberapa tahun. Jika unit R22 dan sudah dua kali kehilangan gas, wang itu lebih baik untuk penggantian.",
      },
    ],
    zh: [
      {
        question: "六年没洗过的机器，只能做大修吗？",
        answer: "第一次上门通常如此 —— 对从没拆开过的盘管做清洗，往往是把那层脏往里推，几周后味道就回来。折衷做法是先洗并把风轮拆下来；洗完后盘管正面还是堵，那时候大修才是诚实的下一步。",
      },
      {
        question: "还在原厂保修期内的机器可以做大修吗？",
        answer: "可以，只要做得规矩、没有无谓打开回路，并不影响原厂保修。大修动的是机壳、盘管和接水盘，不是封闭的制冷回路 —— 如果回路里查出问题，那是品牌自己保修范围内的事。",
      },
      {
        question: "大修之后味道能撑多久？",
        answer: "一般一年，所以我们的建议是一年洗或大修一次，而不是每季做一次香氛。若排水不畅、房间从不通风，或门窗紧闭连开数周，味道会提早回来。",
      },
      {
        question: "洗完只撑了三周，是不是该做大修？",
        answer:
          "这是最明确的信号之一。异味或风弱在一个月内回来，说明翅片或风轮积的垢已经超出清洗能到的地方，翅片得拆出来。",
      },
      {
        question: "十年老机值得做大修吗？",
        answer:
          "有时值得。压缩机健康、翅片完好，大修能再买几年。但如果机器是 R22、而且已经漏过两次冷媒，那笔钱更适合拿去换机。",
      },
    ],
  },
  };

export default post;
