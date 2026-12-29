import type { BlogPost } from "@/lib/content/types";

/**
 * One big unit versus two smaller ones for an open-plan living and dining area.
 * The question is not capacity in total — it is whether one machine can put air
 * where the people are, and whether you want to pay to cool the half of the
 * room nobody is standing in.
 */
const post: BlogPost = {
  slug: "one-big-unit-vs-two-small-units",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan membeli", zh: "选购指南" },
  title: {
    en: "Open-plan living room: one 2.5 HP unit or two 1.5 HP units?",
    ms: "Ruang tamu terbuka: satu unit 2.5 HP atau dua unit 1.5 HP?",
    zh: "开放式客厅：一台 2.5 HP，还是两台 1.5 HP？",
  },
  excerpt: {
    en: "Total capacity can match and the room still does not feel cool. One big unit cools a volume; two smaller ones can cool the half you are actually sitting in — and cost RM 240 a visit instead of RM 140.",
    ms: "Jumlah kapasiti boleh sama dan bilik masih tidak terasa sejuk. Satu unit besar menyejukkan isipadu; dua unit lebih kecil boleh menyejukkan separuh yang anda duduki — dan berharga RM 240 setiap lawatan dan bukan RM 140.",
    zh: "总能力可以一样，房间还是不凉。一台大机吹的是一个体积，两台小机吹的是您真正坐着的那一半 —— 代价是每次保养 RM 240 而不是 RM 140。",
  },
  differentiator: {
    en: "The HP guide tells you how many BTU an open-plan area needs. This is about how to deliver them: a single big machine against two smaller ones, judged on airflow reach, what the bill looks like when only half the room is used, and what each layout costs to install and keep.",
    ms: "Panduan HP memberitahu berapa BTU ruang terbuka perlukan. Ini tentang cara menyampaikannya: satu mesin besar berbanding dua yang lebih kecil, dinilai dari jangkauan aliran udara, rupa bil apabila hanya separuh bilik digunakan, dan kos pemasangan serta penyelenggaraan setiap susun atur.",
    zh: "匹数指南告诉您开放式空间需要多少 BTU；这一篇讲的是怎么把冷量送到人身上：一台大机 对 两台小机，看气流能吹多远、只用半个房间时电费长什么样，以及两种布置装起来、养起来各要多少。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/one-big-unit-vs-two-small-units.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An open-plan living and dining area in a Malaysian apartment with two wall units mounted at opposite ends of the room",
      ms: "Ruang tamu dan ruang makan terbuka di apartmen Malaysia dengan dua unit dinding dipasang di hujung bertentangan bilik",
      zh: "马来西亚公寓的开放式客厅与餐厅，两台壁挂机装在房间两头",
    },
  },
  body: {
    en: [
      {
        heading: "The arithmetic that looks right on paper",
        paragraphs: [
          "An open-plan living and dining area of about 400 sq ft often lands on 18,000–24,000 BTU/h, which is the 2.0–2.5 HP class. Two 1.5 HP units add up to roughly 24,000 BTU/h. On paper the two options are the same amount of cooling, and the single unit is cheaper to buy and cheaper to install.",
          "That is exactly why the single big unit is the default choice, and why so many open-plan rooms end up with one machine at one end, a warm corner at the other, and a sofa nobody wants to sit on in the afternoon.",
          "The paper arithmetic treats the room as a box. A room is not a box: it has a sofa against a wall, a dining table under a fan, a corridor that pulls air away, and a corner where the tee-off of the pipe run puts the indoor unit as far from the seating as the ceiling allows. Capacity is necessary; delivery is what people feel.",
        ],
      },
      {
        heading: "Airflow reach, and why the far corner stays warm",
        paragraphs: [
          "A wall-mounted unit throws air in a cone in front of it, and the temperature difference between the air leaving the louvre and the air three metres away is not small. In a rectangle where the unit sits at one end, the near half reaches temperature long before the far half, and the thermostat — which is inside the indoor unit — reads the near half. The room satisfies the thermostat while the far corner is still warm.",
          "Two units at opposite ends each handle half the volume, and each thermostat reads a space that is genuinely at temperature. The result is not only more even cooling; it is a room where the temperature you set is the temperature in the corner you sit in.",
          "There is a case where one big unit still wins: a square room with the unit on a wall that faces the whole space, no furniture blocking the throw, and a ceiling height that lets the air spread. If the room is a wide rectangle with the seating at one end and the dining at the other, one unit is a compromise from day one.",
        ],
      },
      {
        heading: "What each layout costs on our list",
        paragraphs: [
          "This is where the comparison stops being about comfort. Servicing is priced per indoor unit, so the two-unit layout costs more to keep: RM 120 for a 1.0–1.5 HP wall unit against RM 140 for a 2.0–2.5 HP one means a two-unit visit is RM 240 against RM 140. A chemical wash is RM 160 against RM 210, so two units are RM 320 against RM 210.",
          "Installation follows the same pattern: RM 360 for the 1.0–1.5 HP band against RM 420 for 2.0–2.5 HP, so two smaller units cost RM 720 in labour against RM 420. Copper is RM 23 per foot against RM 27, and there is likely more of it in the two-unit layout, plus a second bracket at RM 50 or RM 85 and possibly an additional plug point at RM 150.",
          "So the single unit is cheaper on every line. What the lines do not show is the option to run one unit on a weekday evening when only the sofa half of the room is in use. That is where the two-unit layout earns back its extra cost, month by month.",
        ],
        table: {
          head: ["Same room, two layouts", "One 2.5 HP unit", "Two 1.5 HP units"],
          rows: [
            ["Total capacity", "About 18,000–24,000 BTU/h", "About 24,000 BTU/h"],
            ["Temperature in the far corner", "Warm — thermostat reads the near half", "At setpoint in both halves"],
            ["Normal service, per visit", "RM 140", "RM 240"],
            ["Chemical wash, per visit", "RM 210", "RM 320"],
            ["Installation labour", "RM 420", "RM 720"],
            ["Copper pipe, per foot", "RM 27", "RM 23 per unit, two runs"],
            ["Extra bracket / plug point", "One bracket", "Two brackets, maybe one plug point at RM 150"],
            ["Running one half only", "Not possible", "Yes — this is the point"],
          ],
        },
      },
      {
        heading: "When one big unit is the right answer",
        paragraphs: [
          "Choose one unit when the room is compact and square, when the seating is spread across the space rather than gathered at one end, and when the family uses the whole room together every evening. In that case the extra indoor unit is servicing cost with no comfort gain, and the single-machine bill is lower evening after evening.",
          "One unit is also the right answer in a rental property where the owner wants a minimum of moving parts: one indoor unit, one outdoor unit, one filter to clean, one thing to replace. It is a simpler asset, and simpler assets are cheaper to run over ten years even when they are less comfortable.",
          "And one unit is sometimes the only answer, when the outdoor position will only take one machine or the building will not approve a second bracket. That constraint decides the question before any comfort argument gets a hearing.",
        ],
      },
      {
        heading: "When two units are worth the extra RM 200 a year",
        paragraphs: [
          "Choose two when the room is a long rectangle, when the seating and the dining table are at opposite ends, and when the family is often in one half only. The typical case is a couple who sit at one end in the evening and use the whole room at weekends — the weekday evenings are most of the year.",
          "The extra cost is not as large as the table makes it look. Two units cost about RM 100 more per service visit and RM 110 more per wash; at two visits and one wash a year that is roughly RM 310 a year more. Against that, running one 1.5 HP unit instead of one 2.5 HP unit on the evenings when only half the room is used saves materially every month.",
          "What we would not do is split a small, square room into two units to chase the same effect, or install two units on the same wall two metres apart. That is one machine's job billed twice.",
        ],
        bullets: [
          "Long rectangle, seating at one end: two units.",
          "Compact square room, seating spread out: one unit.",
          "Two units on the same wall does not solve a reach problem.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kiraan yang nampak betul di atas kertas",
        paragraphs: [
          "Ruang tamu dan ruang makan terbuka kira-kira 400 kaki persegi selalunya jatuh pada 18,000–24,000 BTU/j, iaitu kelas 2.0–2.5 HP. Dua unit 1.5 HP berjumlah kira-kira 24,000 BTU/j. Di atas kertas kedua-dua pilihan memberi jumlah penyejukan yang sama, dan unit tunggal lebih murah dibeli serta lebih murah dipasang.",
          "Sebab itulah unit besar tunggal menjadi pilihan lalai, dan sebab itulah begitu banyak ruang terbuka berakhir dengan satu mesin di satu hujung, sudut panas di hujung yang lain, dan sofa yang tiada siapa mahu duduki pada waktu petang.",
          "Kiraan di atas kertas menganggap bilik sebagai kotak. Bilik bukan kotak: ia ada sofa di dinding, meja makan di bawah kipas, koridor yang menarik udara keluar, dan sudut di mana laluan paip meletakkan unit dalam sejauh siling membenarkan dari tempat duduk. Kapasiti itu perlu; penyampaian itulah yang orang rasa.",
        ],
      },
      {
        heading: "Jangkauan aliran udara, dan mengapa sudut jauh kekal panas",
        paragraphs: [
          "Unit dinding menghamburkan udara dalam kon di hadapannya, dan perbezaan suhu antara udara yang keluar dari louvre dan udara tiga meter jauhnya tidak kecil. Dalam segi empat tepat di mana unit berada di satu hujung, separuh dekat mencapai suhu jauh lebih awal daripada separuh jauh, dan termostat — yang berada di dalam unit dalam — membaca separuh dekat. Bilik memuaskan termostat sementara sudut jauh masih panas.",
          "Dua unit di hujung bertentangan masing-masing mengendalikan separuh isipadu, dan setiap termostat membaca ruang yang benar-benar pada suhu. Hasilnya bukan hanya penyejukan lebih sekata; ia bilik di mana suhu yang anda set ialah suhu di sudut tempat anda duduk.",
          "Ada kes di mana satu unit besar masih menang: bilik segi empat sama dengan unit di dinding yang menghadap seluruh ruang, tiada perabot menghalang hamburan, dan ketinggian siling yang membenarkan udara merebak. Jika bilik itu segi empat tepat lebar dengan tempat duduk di satu hujung dan meja makan di hujung yang lain, satu unit ialah kompromi dari hari pertama.",
        ],
      },
      {
        heading: "Kos setiap susun atur dalam senarai kami",
        paragraphs: [
          "Di sinilah perbandingan berhenti menjadi tentang keselesaan. Servis dikira setiap unit dalam, jadi susun atur dua unit lebih mahal untuk dijaga: RM 120 untuk unit dinding 1.0–1.5 HP berbanding RM 140 untuk 2.0–2.5 HP bermakna lawatan dua unit ialah RM 240 berbanding RM 140. Cuci kimia RM 160 berbanding RM 210, jadi dua unit RM 320 berbanding RM 210.",
          "Pemasangan mengikut corak yang sama: RM 360 untuk julat 1.0–1.5 HP berbanding RM 420 untuk 2.0–2.5 HP, jadi dua unit lebih kecil berharga RM 720 buruh berbanding RM 420. Tembaga RM 23 setiap kaki berbanding RM 27, dan kemungkinan lebih panjang dalam susun atur dua unit, ditambah braket kedua pada RM 50 atau RM 85 dan mungkin satu titik plag tambahan pada RM 150.",
          "Jadi unit tunggal lebih murah pada setiap baris. Apa yang baris itu tidak tunjukkan ialah pilihan menghidupkan satu unit pada malam hari kerja apabila hanya separuh sofa ruang itu digunakan. Di situlah susun atur dua unit memperoleh balik kos tambahannya, bulan demi bulan.",
        ],
        table: {
          head: ["Bilik sama, dua susun atur", "Satu unit 2.5 HP", "Dua unit 1.5 HP"],
          rows: [
            ["Jumlah kapasiti", "Kira-kira 18,000–24,000 BTU/j", "Kira-kira 24,000 BTU/j"],
            ["Suhu di sudut jauh", "Panas — termostat membaca separuh dekat", "Pada suhu ditetapkan di kedua-dua separuh"],
            ["Servis biasa, setiap lawatan", "RM 140", "RM 240"],
            ["Cuci kimia, setiap lawatan", "RM 210", "RM 320"],
            ["Buruh pemasangan", "RM 420", "RM 720"],
            ["Paip tembaga, setiap kaki", "RM 27", "RM 23 setiap unit, dua laluan"],
            ["Braket / titik plag tambahan", "Satu braket", "Dua braket, mungkin satu titik plag RM 150"],
            ["Menghidupkan separuh sahaja", "Tidak mungkin", "Boleh — inilah pokoknya"],
          ],
        },
      },
      {
        heading: "Bila satu unit besar ialah jawapan yang betul",
        paragraphs: [
          "Pilih satu unit apabila bilik itu padat dan segi empat sama, apabila tempat duduk tersebar di seluruh ruang dan bukan berkumpul di satu hujung, dan apabila keluarga menggunakan seluruh bilik bersama setiap malam. Dalam kes itu unit dalam tambahan ialah kos servis tanpa keuntungan keselesaan, dan bil mesin tunggal lebih rendah malam demi malam.",
          "Satu unit juga jawapan yang betul di hartanah sewa di mana pemilik mahukan bahagian bergerak yang minimum: satu unit dalam, satu unit luar, satu penapis untuk dicuci, satu benda untuk diganti. Ia aset yang lebih ringkas, dan aset ringkas lebih murah dijalankan sepanjang sepuluh tahun walaupun kurang selesa.",
          "Dan satu unit kadangkala satu-satunya jawapan, apabila kedudukan luar hanya boleh menampung satu mesin atau bangunan tidak meluluskan braket kedua. Kekangan itu menentukan soalan sebelum sebarang hujah keselesaan didengar.",
        ],
      },
      {
        heading: "Bila dua unit berbaloi dengan RM 200 tambahan setahun",
        paragraphs: [
          "Pilih dua apabila bilik itu segi empat tepat panjang, apabila tempat duduk dan meja makan di hujung bertentangan, dan apabila keluarga sering berada di satu separuh sahaja. Kes biasa ialah pasangan yang duduk di satu hujung pada waktu malam dan menggunakan seluruh bilik pada hujung minggu — malam hari kerja itulah sebahagian besar tahun.",
          "Kos tambahan itu tidak sebesar yang jadual nampakkan. Dua unit berharga kira-kira RM 100 lebih setiap lawatan servis dan RM 110 lebih setiap cucian; pada dua lawatan dan satu cucian setahun, itu kira-kira RM 310 setahun lebih. Berbanding itu, menghidupkan satu unit 1.5 HP dan bukan satu unit 2.5 HP pada malam-malam apabila hanya separuh bilik digunakan menjimatkan dengan nyata setiap bulan.",
          "Apa yang kami tidak akan lakukan ialah membahagikan bilik kecil yang segi empat sama kepada dua unit untuk mengejar kesan yang sama, atau memasang dua unit di dinding yang sama dua meter antara satu sama lain. Itu kerja satu mesin yang dibilkan dua kali.",
        ],
        bullets: [
          "Segi empat tepat panjang, tempat duduk di satu hujung: dua unit.",
          "Bilik segi empat sama yang padat, tempat duduk tersebar: satu unit.",
          "Dua unit di dinding yang sama tidak menyelesaikan masalah jangkauan.",
        ],
      },
    ],
    zh: [
      {
        heading: "纸面上算得通的账",
        paragraphs: [
          "大约 400 平方英尺的开放式客厅加餐厅，通常落在 18,000–24,000 BTU/h，也就是 2.0–2.5 HP 档。两台 1.5 HP 加起来大约 24,000 BTU/h。纸面上两种方案冷量一样，而单台买起来更便宜、装起来也更便宜。",
          "这就是为什么「一台大的」会变成默认选项，也是为什么那么多开放式客厅最后变成：机器在房间一头，另一头是热角落，下午没人想坐那张沙发。",
          "纸面的账把房间当成一个盒子。房间不是盒子：有靠墙的沙发、吊扇下的餐桌、把冷气拉走的走道，还有一个角落 —— 管路走向决定了室内机只能装得离座位那么远。能力是必要条件，送不送得到人身上才是客人感觉到的。",
        ],
      },
      {
        heading: "气流能吹多远，远端为什么还是热的",
        paragraphs: [
          "壁挂机把风以锥形往前送，出风口的空气和三米外的空气，温差并不小。长方形房间、机器装在一头时，近的一半早就到温，远的一半还没有；而恒温器在室内机里面，读到的是近的那一半。房间满足了恒温器，远角还是热的。",
          "两台装在两头，各管一半体积，各自的恒温器读到的都是真正到温的空间。结果不只是更均匀，而是「您设定的温度」就是「您坐着那个角落的温度」。",
          "也有单台大的依然胜出的情况：方正房间、机器装在正对整个空间的墙上、没有家具挡风、层高让气流能散开。如果房间是宽长方形、座位在一头、餐桌在另一头，那单台从第一天起就是妥协。",
        ],
      },
      {
        heading: "两种布置在我们表上的价钱",
        paragraphs: [
          "从这里开始，比的就不是舒不舒服了。保养按室内机计价，所以两台那套更贵养：壁挂 1.0–1.5 HP 是 RM 120，2.0–2.5 HP 是 RM 140 —— 两台一次是 RM 240，对一台 RM 140。化学清洗 RM 160 对 RM 210，两台就是 RM 320 对 RM 210。",
          "安装跟着同一个规律：1.0–1.5 HP 档 RM 360，2.0–2.5 HP 档 RM 420，两台小机的工钱是 RM 720，对一台 RM 420。铜管每尺 RM 23 对 RM 27，而两台那套通常用得更多，再加第二个支架 RM 50 或 RM 85，可能还要多一个插座点 RM 150。",
          "所以单台在每一行上都更便宜。那些行没写出来的是：工作日的晚上只用沙发那一半时，可以只开一台。两台那套多出来的钱，就是这样一个月一个月赚回来。",
        ],
        table: {
          head: ["同一个房间，两种布置", "一台 2.5 HP", "两台 1.5 HP"],
          rows: [
            ["总能力", "约 18,000–24,000 BTU/h", "约 24,000 BTU/h"],
            ["远端角落的温度", "偏热 —— 恒温器读的是近的一半", "两半都到设定温度"],
            ["普通保养，每次", "RM 140", "RM 240"],
            ["化学清洗，每次", "RM 210", "RM 320"],
            ["安装工钱", "RM 420", "RM 720"],
            ["铜管，每尺", "RM 27", "每台 RM 23，两段管路"],
            ["额外支架 / 插座点", "一个支架", "两个支架，可能加一个插座点 RM 150"],
            ["只开一半", "做不到", "可以 —— 这正是重点"],
          ],
        },
      },
      {
        heading: "什么时候一台大的是对的",
        paragraphs: [
          "房间紧凑方正、座位分散而不是挤在一头、一家人每晚都用整个空间时，选一台。这种情况下多一台室内机只是多一份保养费，换不来舒服；而单台的电费，一晚一晚都更低。",
          "出租房也适合一台：业主想要最少的活动部件 —— 一台室内机、一台室外机、一张要洗的滤网、一个要换的东西。它是更简单的资产，而更简单的资产十年下来更便宜，即使没那么舒服。",
          "有时候一台是唯一答案：室外位置只放得下一台，或者大楼不批第二个支架。这个限制在舒适度说话之前就把题定了。",
        ],
      },
      {
        heading: "什么时候两台值那一年多 RM 200",
        paragraphs: [
          "房间是长条形、座位和餐桌在两头、而且家人经常只在其中一半时，选两台。典型情况是一对夫妻：晚上坐在一头，周末才用整个房间 —— 而工作日的晚上占了这一年的大部分。",
          "多出来的钱没有表上看起来那么大。两台每次保养约贵 RM 100，每次清洗约贵 RM 110；一年两次保养加一次清洗，大约多 RM 310。换来的是：只用半个房间的晚上，开一台 1.5 HP 而不是一台 2.5 HP，每个月都实在地省。",
          "我们不会做的，是把一个小而方正的房间硬拆成两台去追同样的效果，或者在同一面墙上隔两米装两台 —— 那是一台机器的活，开了两张单。",
        ],
        bullets: [
          "长条形、座位在一头：两台。",
          "紧凑方正、座位分散：一台。",
          "两台装在同一面墙上，解决不了吹不到的问题。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Does two 1.5 HP equal one 3.0 HP?",
        answer: "In total capacity, roughly — two 1.5 HP units are about 24,000 BTU/h, which is the middle of the 2.0–2.5 HP class and below a 3.0 HP machine. The difference is not the sum, it is the delivery: two machines can each put air into their own half of the room.",
      },
      {
        question: "Which costs more to maintain?",
        answer: "Two units, because servicing is priced per indoor unit. On our list a two-unit visit is RM 240 for 1.0–1.5 HP wall units against RM 140 for one 2.0–2.5 HP unit, and a chemical wash is RM 320 against RM 210.",
      },
      {
        question: "Can I put two units on the same wall?",
        answer: "You can, but it rarely solves the problem. Two units side by side cool the same half of the room and leave the far corner exactly as warm as before. If reach is the issue, the units have to be at opposite ends of the space.",
      },
      {
        question: "Is one big unit cheaper on electricity?",
        answer: "Per hour of running, yes. Over a year it depends on how the room is used: if only half the room is occupied most evenings, a single 2.5 HP unit is cooling space nobody is in. If the whole room is used every evening, the single unit is the cheaper way to deliver the same cooling.",
      },
      {
        question: "What if the building only allows one outdoor unit?",
        answer: "That decides it. A multi-split can run two indoor units from one outdoor machine, which gives you the two-zone comfort without a second bracket — but it also concentrates the failure, and it is quoted after a survey rather than from a per-unit row.",
      },
    ],
    ms: [
      {
        question: "Adakah dua unit 1.5 HP sama dengan satu 3.0 HP?",
        answer: "Dari segi jumlah kapasiti, lebih kurang — dua unit 1.5 HP kira-kira 24,000 BTU/j, iaitu pertengahan kelas 2.0–2.5 HP dan di bawah mesin 3.0 HP. Bezanya bukan jumlah, tetapi penyampaian: dua mesin masing-masing boleh meniup udara ke separuh biliknya sendiri.",
      },
      {
        question: "Mana lebih mahal untuk diselenggara?",
        answer: "Dua unit, kerana servis dikira setiap unit dalam. Dalam senarai kami lawatan dua unit ialah RM 240 untuk unit dinding 1.0–1.5 HP berbanding RM 140 untuk satu unit 2.0–2.5 HP, dan cuci kimia RM 320 berbanding RM 210.",
      },
      {
        question: "Bolehkah saya letak dua unit di dinding yang sama?",
        answer: "Boleh, tetapi ia jarang menyelesaikan masalah. Dua unit bersebelahan menyejukkan separuh bilik yang sama dan meninggalkan sudut jauh sama panas seperti sebelumnya. Jika jangkauan ialah isunya, unit itu perlu di hujung bertentangan ruang.",
      },
      {
        question: "Adakah satu unit besar lebih murah elektriknya?",
        answer: "Setiap jam berjalan, ya. Sepanjang setahun ia bergantung pada cara bilik digunakan: jika hanya separuh bilik diduduki kebanyakan malam, satu unit 2.5 HP menyejukkan ruang yang tiada siapa berada di dalamnya. Jika seluruh bilik digunakan setiap malam, unit tunggal ialah cara lebih murah menyampaikan penyejukan yang sama.",
      },
      {
        question: "Bagaimana jika bangunan hanya membenarkan satu unit luar?",
        answer: "Itu yang menentukan. Multi split boleh menjalankan dua unit dalam daripada satu mesin luar, yang memberi keselesaan dua zon tanpa braket kedua — tetapi ia juga menumpukan kegagalan, dan ia disebut harga selepas tinjauan dan bukan daripada baris setiap unit.",
      },
    ],
    zh: [
      {
        question: "两台 1.5 HP 等于一台 3.0 HP 吗？",
        answer: "总能力上差不多 —— 两台 1.5 HP 约 24,000 BTU/h，落在 2.0–2.5 HP 档的中段，低于 3.0 HP 的机器。差别不在总数，而在送达：两台各把风送进自己那一半房间。",
      },
      {
        question: "哪一种养起来更贵？",
        answer: "两台，因为保养按室内机计价。我们表上两台的每次保养是 RM 240（壁挂 1.0–1.5 HP），一台 2.0–2.5 HP 是 RM 140；化学清洗 RM 320 对 RM 210。",
      },
      {
        question: "可以把两台装在同一面墙上吗？",
        answer: "可以，但很少解决问题。两台并排吹的是同一半房间，远角还是跟原来一样热。如果问题是吹不到，机器就得装在空间的两头。",
      },
      {
        question: "一台大的电费是不是更省？",
        answer: "按运行小时算，是。放到一年里看，取决于房间怎么用：如果大多数晚上只有一半房间有人，一台 2.5 HP 就在吹没人待的空间；如果每晚整套房间都用，单台送同样的冷量更便宜。",
      },
      {
        question: "大楼只允许一台室外机怎么办？",
        answer: "那就定了。多联机可以用一台室外机带两台室内机，得到两个分区的舒服而不用第二个支架 —— 但它同时把故障集中了，而且是看现场报价，不是照每台的行报。",
      },
    ],
  },
  related: {
    services: ["installation", "servicing", "residential"],
    problems: ["undersizedUnit", "notCooling", "highBill"],
    posts: ["1-0-hp-vs-1-5-hp-bedroom", "single-split-vs-multi-split"],
  },
};

export default post;
