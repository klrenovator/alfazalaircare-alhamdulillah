import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "wall-mounted-aircond-monthly-check",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "The ten-minute monthly air-cond check",
    ms: "Pemeriksaan aircond bulanan 10 minit",
    zh: "每月十分钟的空调自检",
  },
  excerpt: {
    en: "Five things to look at once a month, no tools and no gas — the routine that decides whether your next service is a wash or a repair.",
    ms: "Lima perkara untuk dilihat sebulan sekali, tanpa alat dan tanpa gas — rutin yang menentukan sama ada servis seterusnya ialah cucian atau pembaikan.",
    zh: "每月看五样东西，不用工具、不碰冷媒 —— 这条习惯决定了下一次是「洗一洗」还是「修一修」，也是滤网、接水盘和室外支架唯一会被定期看上一眼的机会。",
  },
  date: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/wall-mounted-aircond-monthly-check.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Hands rinsing a grey air-cond filter under a running tap beside a second filter",
      ms: "Tangan membilas penapis aircond kelabu di bawah paip yang mengalir di sebelah penapis kedua",
      zh: "双手在水龙头下冲洗一块灰色滤网，旁边放着另一块",
    },
  },
  body: {
    en: [
      {
        heading: "Why ten minutes beats a bigger service",
        paragraphs: [
          "Most of what ruins a wall-mounted unit is not a sudden failure. It is dust loading up month after month, until the machine is working twice as hard for half the cooling, and the first person to notice is the one paying the electricity bill.",
          "The ten-minute check does not replace a service. It changes what the service finds: a unit that has been looked at monthly arrives at its wash with a clean filter and a drain that still flows, instead of a coil that has been running half-blocked for a season.",
          "Do it on the same day every month — the first weekend, the day the electricity bill arrives, whichever you will actually remember. Five checks, in this order.",
        ],
      },
      {
        heading: "1. The filter, in two minutes",
        paragraphs: [
          "Lift the front panel, slide the two filters out, rinse them under a tap from the clean side, shake them and let them dry in the shade. Do not scrub them with a brush and do not put them back wet.",
          "Hold each filter up to a light. If you can see through it evenly, it is clean. A patch that stays dark after rinsing means dust has passed through and is sitting on the coil face behind it — that is the point to book a wash, not to rinse harder.",
          "In a dusty area, near a construction site, or in a home with two cats, do this fortnightly. In a bedroom used only at night, monthly is honest.",
        ],
      },
      {
        heading: "2. Look up at the drain pan",
        paragraphs: [
          "With the filter out, put a torch up into the casing. You are looking for three things: standing water, a brown tideline around the pan, and slime at the outlet where the drain leaves.",
          "Any of the three means the drain is starting to close. It is not an emergency yet, but it will be on the first heavy-rain week, when the pan has more condensate than it can pass. Mentioning it when you book the next service is enough.",
          "If water is already running down the wall, stop here and read the dripping article on this site instead — that is a different situation and it has four possible causes.",
        ],
      },
      {
        heading: "3. Listen to it start",
        paragraphs: [
          "Switch the unit on and stand under it for thirty seconds. You are listening for three sounds: a rattle, a click that repeats, and a fan that sounds slower than it did last month.",
          "A rattle is usually a loose panel or a blower that has picked up something. A repeating click is often the louvre motor or a relay. A fan that is quieter than it was is the one to take seriously, because a slowing fan causes a freezing coil, and a freezing coil is a compressor problem in the making.",
          "Write down anything new. “It started making a noise” with a date is a diagnostic clue; the same sentence three months later is a guess.",
        ],
      },
      {
        heading: "4. Look at the outdoor unit with your eyes, not your hands",
        paragraphs: [
          "From a safe distance, check that the condenser coil is not matted with leaves, that nothing has been stacked against it, and that the bracket and the wall around it look dry.",
          "You are not opening anything and not touching the fan. What you are looking for is the cheap kind of problem: a coil blocked by debris, a drain line dripping onto the bracket, rust running down the wall from a weld.",
          "On a unit near the sea, look at the bracket every month rather than every year. Salt eats a bracket from the inside, and the first sign is usually the sound of it letting go.",
        ],
      },
      {
        heading: "5. Note the date, and the temperature",
        paragraphs: [
          "Set the remote to 24°C, fan high, and put an ordinary room thermometer in the airflow for five minutes. A healthy wall unit pulls the supply air roughly eight to twelve degrees below the room temperature.",
          "Write the number in your phone with the date. Next month's number compared with this one tells you more than any single reading ever will — a unit that has lost three degrees of pull over two months is telling you something before it stops cooling.",
        ],
        table: {
          head: ["Check", "How often", "Takes", "What means act now"],
          rows: [
            ["Rinse the filters", "Monthly (fortnightly in dust)", "2 min", "A patch that stays dark after rinsing"],
            ["Torch into the drain pan", "Monthly", "1 min", "Standing water or slime at the outlet"],
            ["Listen at start-up", "Monthly", "30 sec", "Fan slower than last month"],
            ["Outdoor coil and bracket", "Monthly, eyes only", "2 min", "Coil matted, rust streaks on the wall"],
            ["Supply-air temperature", "Monthly", "5 min", "Pull drops below 8°C"],
          ],
        },
      },
      {
        heading: "What this routine cannot tell you",
        paragraphs: [
          "It will not tell you whether the gas charge is right, whether the insulation on the pipe run has failed behind the trunking, or whether a capacitor is about to go. Those need gauges and a meter.",
          "What it does is remove the two causes that account for most avoidable damage — a blocked filter and a drain nobody looked at — and give a technician a record to work from. That is worth ten minutes a month, and it is the difference between a service and an overhaul.",
        ],
      },
    ],
    ms: [
      {
        heading: "Kenapa sepuluh minit lebih baik daripada servis yang lebih besar",
        paragraphs: [
          "Kebanyakan yang merosakkan unit dinding bukan kegagalan mengejut. Ia habuk yang terkumpul bulan demi bulan, sehingga mesin bekerja dua kali lebih kuat untuk separuh penyejukan, dan orang pertama yang menyedarinya ialah pemilik bil elektrik.",
          "Pemeriksaan sepuluh minit tidak menggantikan servis. Ia mengubah apa yang servis itu temui: unit yang diperiksa setiap bulan tiba pada cuciannya dengan penapis bersih dan saliran yang masih mengalir, bukan gegelung yang beroperasi separuh tersumbat sepanjang musim.",
          "Lakukannya pada hari yang sama setiap bulan — hujung minggu pertama, hari bil elektrik tiba, mana-mana yang anda benar-benar akan ingat. Lima pemeriksaan, mengikut urutan ini.",
        ],
      },
      {
        heading: "1. Penapis, dalam dua minit",
        paragraphs: [
          "Angkat panel depan, tarik keluar kedua-dua penapis, bilas di bawah paip dari sisi bersih, goncang dan biarkan kering di tempat teduh. Jangan gosok dengan berus dan jangan pasang semula dalam keadaan basah.",
          "Angkat penapis ke arah cahaya. Jika anda boleh melihat menembusinya dengan sekata, ia bersih. Kawasan yang kekal gelap selepas dibilas bermakna habuk telah melaluinya dan berada pada permukaan gegelung di belakangnya — itulah masa untuk menempah cucian, bukan untuk membilas lebih kuat.",
          "Di kawasan berdebu, berhampiran tapak pembinaan, atau di rumah dengan dua ekor kucing, lakukan setiap dua minggu. Di bilik tidur yang digunakan hanya pada waktu malam, sebulan sekali memadai.",
        ],
      },
      {
        heading: "2. Sorot lampu ke dulang takungan",
        paragraphs: [
          "Dengan penapis dikeluarkan, sorot lampu ke dalam selongsong. Anda mencari tiga perkara: air bertakung, garis mendapan coklat di sekeliling dulang, dan lendir pada alur keluar tempat saliran bermula.",
          "Mana-mana satu daripadanya bermakna saliran mula tertutup. Ia belum kecemasan, tetapi ia akan menjadi kecemasan pada minggu hujan lebat pertama, apabila dulang menerima lebih banyak kondensat daripada yang dapat dilepasinya. Menyebutnya semasa menempah servis berikutnya sudah memadai.",
          "Jika air sudah mengalir di dinding, berhenti di sini dan baca artikel titisan di laman ini — itu situasi berbeza dan ia mempunyai empat punca yang mungkin.",
        ],
      },
      {
        heading: "3. Dengar semasa ia dihidupkan",
        paragraphs: [
          "Hidupkan unit dan berdiri di bawahnya selama tiga puluh saat. Anda mendengar tiga bunyi: bunyi bergetar, klik yang berulang, dan kipas yang kedengaran lebih perlahan daripada bulan lepas.",
          "Bunyi bergetar biasanya panel longgar atau blower yang terperangkap sesuatu. Klik berulang sering kali motor louvre atau relay. Kipas yang lebih senyap daripada dahulu ialah yang perlu diambil serius, kerana kipas yang melambat menyebabkan gegelung berais, dan gegelung berais ialah masalah kompressor yang sedang terbentuk.",
          "Catat apa-apa yang baharu. \"Ia mula berbunyi\" dengan tarikh ialah petunjuk diagnostik; ayat yang sama tiga bulan kemudian ialah tekaan.",
        ],
      },
      {
        heading: "4. Lihat unit luar dengan mata, bukan tangan",
        paragraphs: [
          "Dari jarak yang selamat, pastikan gegelung kondenser tidak bertaburan daun, tiada apa-apa disandarkan padanya, dan pendakap serta dinding di sekelilingnya kelihatan kering.",
          "Anda tidak membuka apa-apa dan tidak menyentuh kipas. Yang anda cari ialah masalah jenis murah: gegelung tersekat serpihan, saliran menitis ke pendakap, karat mengalir di dinding dari kimpalan.",
          "Pada unit berhampiran laut, lihat pendakap setiap bulan dan bukan setiap tahun. Garam memakan pendakap dari dalam, dan tanda pertama biasanya bunyinya jatuh.",
        ],
      },
      {
        heading: "5. Catat tarikh, dan suhu",
        paragraphs: [
          "Tetapkan alat kawalan pada 24°C, kipas tinggi, dan letakkan termometer bilik biasa dalam aliran udara selama lima minit. Unit dinding yang sihat menurunkan suhu udara bekalan kira-kira lapan hingga dua belas darjah di bawah suhu bilik.",
          "Catat angka itu dalam telefon anda bersama tarikh. Angka bulan depan berbanding yang ini memberitahu lebih banyak daripada mana-mana bacaan tunggal — unit yang kehilangan tiga darjah penurunan dalam dua bulan sedang memberitahu sesuatu sebelum ia berhenti menyejukkan.",
        ],
        table: {
          head: ["Pemeriksaan", "Kekerapan", "Masa", "Bila perlu bertindak"],
          rows: [
            ["Bilas penapis", "Bulanan (dua minggu di kawasan berdebu)", "2 min", "Kawasan yang kekal gelap selepas dibilas"],
            ["Sorot lampu ke dulang", "Bulanan", "1 min", "Air bertakung atau lendir pada alur keluar"],
            ["Dengar semasa dihidupkan", "Bulanan", "30 saat", "Kipas lebih perlahan daripada bulan lepas"],
            ["Gegelung luar dan pendakap", "Bulanan, mata sahaja", "2 min", "Gegelung tersekat, kesan karat di dinding"],
            ["Suhu udara bekalan", "Bulanan", "5 min", "Penurunan kurang daripada 8°C"],
          ],
        },
      },
      {
        heading: "Apa yang rutin ini tidak dapat beritahu",
        paragraphs: [
          "Ia tidak akan memberitahu sama ada cas gas betul, sama ada penebat paip telah gagal di belakang trunking, atau sama ada kapasitor akan rosak. Semua itu memerlukan tolok dan meter.",
          "Apa yang ia lakukan ialah menyingkirkan dua punca yang menyebabkan kebanyakan kerosakan yang boleh dielakkan — penapis tersumbat dan saliran yang tiada siapa pandang — dan memberikan juruteknik satu rekod untuk dimulakan. Itu berbaloi sepuluh minit sebulan, dan itulah perbezaan antara servis dan overhaul.",
        ],
      },
    ],
    zh: [
      {
        heading: "为什么十分钟胜过一次更大的保养",
        paragraphs: [
          "把壁挂机搞坏的，大多不是突然的故障，而是灰尘一个月一个月地积上去，直到机器出一半的冷、干两倍的活 —— 而最先发现的人，是付电费的那位。",
          "十分钟自检不是替代保养。它改变的是保养上门时看到的东西：每月看过一遍的机器，来洗的时候滤网是干净的、排水还是通的；而不是一块被半堵着跑了一整季的盘管。",
          "固定在每月同一天做 —— 第一个周末、电费单到的那天，哪个你真会记得就用哪个。五个检查，按这个顺序。",
        ],
      },
      {
        heading: "一、滤网，两分钟",
        paragraphs: [
          "掀起前面板，抽出两片滤网，从干净的一面用水冲，甩一甩，放阴凉处晾干。不要用刷子刷，也不要湿着装回去。",
          "把滤网对着光举起来。能均匀透光，就是干净的。冲完还留着一块发暗的地方，说明灰已经穿过去了、糊在后面的盘管上 —— 那时候该约清洗，而不是更用力地冲。",
          "灰尘大的地方、附近有工地、家里养两只猫，两周一次。只夜里用的卧室，一月一次就够了。",
        ],
      },
      {
        heading: "二、用手电照接水盘",
        paragraphs: [
          "滤网拆下来后，把手电照进机壳里。你要找三样：存水、盘边一圈褐色的水位线、以及出水口那层黏液。",
          "任何一样出现，说明排水开始堵了。这还不是紧急事故，但第一场大雨那周就会变成事故 —— 那时候盘里的冷凝水多到它流不过来。预约下次保养时顺口提一句就够了。",
          "如果水已经在往墙上流，先停在这里，去读本站讲「滴水」的那一篇 —— 那是另一种情况，有四种可能的原因。",
        ],
      },
      {
        heading: "三、开着的时候听",
        paragraphs: [
          "开机，在机器下面站三十秒。听三种声音：抖动声、反复的咔哒声、以及比上个月更慢的风声。",
          "抖动多半是面板松了，或者风轮吸进去了东西。反复咔哒常常是导风电机或者继电器。真正要当回事的是「比从前安静的风」 —— 风机变慢会让盘管结冰，而结冰的盘管是一个正在成形的压缩机问题。",
          "有新的动静就记下来。带日期的「它开始有声音了」是诊断线索；三个月后再说同一句话，就只是猜测。",
        ],
      },
      {
        heading: "四、室外机用眼睛看，不用手碰",
        paragraphs: [
          "隔着安全距离看一眼：冷凝器盘管有没有被树叶糊住、旁边有没有堆东西、支架和它周围的墙是不是干的。",
          "不打开任何盖子，也不碰风扇。你找的是便宜的那类问题：盘管被杂物堵住、排水滴在支架上、焊缝的锈顺着墙往下流。",
          "靠海的机器，支架要每月看，而不是每年看。盐是从里面把支架吃掉的，第一个信号通常是它掉下来的那声。",
        ],
      },
      {
        heading: "五、记下日期和温度",
        paragraphs: [
          "遥控设 24°C、风量最大，把一支普通室温计放进出风里五分钟。健康的壁挂机，送风温度比室温低八到十二度左右。",
          "把这个数字连同日期记在手机里。下个月的数跟这个比，比任何单次读数都说明问题 —— 两个月里掉了三度的机器，在它不冷之前就已经在说话了。",
        ],
        table: {
          head: ["检查项", "频率", "用时", "什么情况该处理"],
          rows: [
            ["冲洗滤网", "每月（灰尘大处两周）", "2 分钟", "冲完仍有发暗的一块"],
            ["手电照接水盘", "每月", "1 分钟", "存水或出水口有黏液"],
            ["开机时听声音", "每月", "30 秒", "风声比上个月慢"],
            ["室外盘管与支架", "每月，只用眼看", "2 分钟", "盘管糊住、墙上有锈痕"],
            ["送风温度", "每月", "5 分钟", "温差不到 8°C"],
          ],
        },
      },
      {
        heading: "这套自检查不出来的事",
        paragraphs: [
          "它查不出冷媒量对不对、线槽后面的管路保温是不是已经失效、电容是不是快要坏。那些要压力表和万用表。",
          "它能做的是拿掉两个最常见、也最可以避免的损坏原因 —— 堵住的滤网和没人看的排水 —— 并且给技师留下一份记录。每月十分钟值得，而这就是「保养」和「大修」之间的差别。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Do I still need a professional service if I do this?",
        answer:
          "Yes. The monthly check protects the filter and the drain; a service reaches the coil, the blower wheel, the outdoor condenser and the electrical side. Monthly checks make that service cheaper because it has less to undo.",
      },
      {
        question: "Can I wash the filter with soap?",
        answer:
          "A drop of mild dish soap is fine if the filter is greasy, especially in a kitchen. Rinse it out completely and let it dry fully — detergent residue attracts dust and a wet filter grows things.",
      },
      {
        question: "My unit has a self-clean or auto-clean button. Is that enough?",
        answer:
          "No. Those cycles dry the coil and may run the fan to reduce moisture. They cannot remove dust from the blower wheel or clear a drain pan, which is where both of the common complaints start.",
      },
      {
        question: "Does this replace the annual service?",
        answer:
          "No, and it is not meant to. Ten minutes a month keeps the filter and the drain from becoming the reason a service is needed early; it does not clean a coil or a blower.",
      },
      {
        question: "What is the one thing most people miss in this check?",
        answer:
          "The drain pan. Look up with a torch: standing water, slime or a tide mark means the drain is starting to block, which is the cheapest thing to fix and the most expensive to ignore.",
      },
    ],
    ms: [
      {
        question: "Masih perlukah servis profesional jika saya buat ini?",
        answer:
          "Perlu. Pemeriksaan bulanan melindungi penapis dan saliran; servis sampai ke gegelung, roda blower, kondenser luar dan bahagian elektrik. Pemeriksaan bulanan menjadikan servis itu lebih murah kerana kurang yang perlu dibersihkan.",
      },
      {
        question: "Bolehkah saya basuh penapis dengan sabun?",
        answer:
          "Setitis sabun pinggan yang lembut tidak mengapa jika penapis berminyak, terutamanya di dapur. Bilas sepenuhnya dan biarkan kering betul-betul — sisa sabun menarik habuk dan penapis basah menumbuhkan sesuatu.",
      },
      {
        question: "Unit saya ada butang self-clean. Cukupkah itu?",
        answer:
          "Tidak. Kitaran itu mengeringkan gegelung dan mungkin menjalankan kipas untuk mengurangkan lembapan. Ia tidak boleh menyingkirkan habuk pada roda blower atau membersihkan dulang takungan, dan di situlah kedua-dua aduan biasa bermula.",
      },
      {
        question: "Adakah ini menggantikan servis tahunan?",
        answer:
          "Tidak, dan ia bukan untuk itu. Sepuluh minit sebulan menghalang penapis dan saliran menjadi sebab servis perlu awal; ia tidak mencuci gegelung atau blower.",
      },
      {
        question: "Apakah satu perkara yang paling kerap terlepas dalam semakan ini?",
        answer:
          "Dulang saliran. Lihat ke atas dengan lampu suluh: air bertakung, lendir atau kesan paras bermakna saliran mula tersumbat, iaitu perkara paling murah untuk dibaiki dan paling mahal untuk diabaikan.",
      },
    ],
    zh: [
      {
        question: "我自己做了这些，还需要请人保养吗？",
        answer:
          "需要。每月自检保护的是滤网和排水；保养要够得着盘管、风轮、室外冷凝器和电气部分。每月自检会让那次保养更便宜，因为要收拾的少。",
      },
      {
        question: "滤网可以用洗洁精洗吗？",
        answer:
          "滤网油腻时（尤其厨房机）一滴温和的洗洁精可以。要彻底冲净、完全晾干 —— 洗剂残留会吸灰，湿着装回去会长东西。",
      },
      {
        question: "机器有自清洁按钮，够吗？",
        answer:
          "不够。那种循环是把盘管吹干、可能转转风扇除湿，但它清不到风轮上的灰，也清不了接水盘 —— 而两种最常见的投诉都是从这两处开始的。",
      },
      {
        question: "这个能代替年度保养吗？",
        answer:
          "不能，也不是用来代替的。每月十分钟是防止滤网和排水提前变成要上门的原因；它洗不了翅片，也洗不了风轮。",
      },
      {
        question: "这个检查里最常被忽略的是什么？",
        answer:
          "接水盘。拿手电往上看：有积水、有黏液、有水痕，说明排水开始堵了 —— 这是最便宜就能修、也最贵去忽视的一件事。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["badSmell", "weakAirflow", "waterLeaking"],
    posts: ["wall-mounted-aircond-service-walkthrough", "wall-mounted-aircond-water-dripping", "wall-mounted-aircond-freezing-up"],
  },
};

export default post;
