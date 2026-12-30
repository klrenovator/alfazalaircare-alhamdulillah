import type { BlogPost } from "@/lib/content/types";

/**
 * Technical guide — the drain, which is the part of an installation nobody
 * checks until it drips.
 *
 * Fall, trap, and the two ways a drain fails. Plus the test any customer can
 * run with a cup of water.
 */
const post: BlogPost = {
  slug: "aircond-drain-slope-and-trap",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "Air-cond drain: the fall, the trap, and the two ways it fails",
    ms: "Saliran aircond: kecondongan, perangkap, dan dua cara ia gagal",
    zh: "空调排水：坡度、存水弯，和它坏掉的两种方式",
  },
  excerpt: {
    en: "A drain works on gravity alone. It needs continuous fall, no level sections, and a trap that has not silted up — and the difference between an installation that lasts ten years and one that drips in two is usually a few centimetres of pipe.",
    ms: "Saliran berfungsi atas graviti semata-mata. Ia perlukan kecondongan berterusan, tiada bahagian rata, dan perangkap yang belum termendap — dan perbezaan antara pemasangan yang tahan sepuluh tahun dan yang menitis dalam dua tahun biasanya beberapa sentimeter paip.",
    zh: "排水只靠重力。它需要连续的落差、不能有水平段、以及一个还没有淤塞的存水弯 —— 能用十年和两年就滴水的安装，差别往往只是几公分管子。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-drain-slope-and-trap.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "White PVC condensate drain pipe running with a steady downward fall along a wall beneath an air-conditioner indoor unit",
      ms: "Paip saliran kondensat PVC putih berjalan dengan kecondongan menurun yang tetap di sepanjang dinding di bawah unit penghawa dingin dalaman",
      zh: "白色 PVC 冷凝水排水管沿墙面稳定向下倾斜，位于空调室内机下方",
    },
  },
  body: {
    en: [
      {
        heading: "The drain has no pump, and that is the point",
        paragraphs: [
          "Condensate leaves a split unit by gravity. Water collects in the drain pan under the coil and runs out through a 16–20 mm pipe, and the only thing moving it is the fall of that pipe.",
          "Which means the installation rule is simple and unforgiving: the pipe must go downhill from the unit to wherever it discharges, continuously, with no level section anywhere along the run. A single flat metre is a place where water sits, and water that sits grows a biofilm that eventually closes the pipe.",
          "The usual figure is a fall of about one centimetre per metre, sometimes stated as 1:50 to 1:100. A steeper fall is better; what must never happen is a section that goes up, even briefly, to get around a beam or a door frame.",
        ],
      },
      {
        heading: "Why a level section is worse than a shallow one",
        paragraphs: [
          "Water in a level pipe does not run; it stands. Dust and skin cells settle into it, algae grows in the light near the ends, and the result is a gel that narrows the bore over months. The first symptom is usually not a blockage but a slow drain that keeps the pan slightly full — and a pan with standing water in a humid climate is a smell.",
          "The second symptom is the drip. As the bore closes, the pan fills faster than it drains, and the water finds the easiest exit: the edge of the pan, the casing, or the wall behind the unit.",
          "By the time a customer notices water on the wall, the pipe is usually blocked, and the fix is a flush or a re-run — RM 120–180 for the flush, or a new drain line at RM 7 per foot if the pipe itself has to be replaced.",
        ],
        table: {
          head: ["What you see", "What it usually is", "What it costs"],
          rows: [
            ["Water dripping from the indoor unit's casing", "Blocked drain or a pan that has silted up", "Flush at RM 120–180, or a wash if the coil is dirty too"],
            ["Water on the wall behind the unit", "Drain joint leaking, or a pipe run with no fall", "Flush first; a re-run at RM 7 per foot if the pipe is wrong"],
            ["Damp patch on the ceiling below a cassette", "Pan overflow, often a blocked drain or a failed pump", "Flush, or a drain pump at RM 400 installed"],
            ["Gurgling from the unit when it runs", "Trap drying out or drawing air", "Trap check, usually part of a service"],
            ["Musty smell, no visible water", "Standing water in the pan or the pipe", "Wash, plus a drain flush"],
          ],
        },
      },
      {
        heading: "The trap: what it is for and when it hurts",
        paragraphs: [
          "On a drain that discharges into a soil pipe or a waste connection, a U-trap holds a small plug of water that stops sewer gas and smells coming back up the pipe. It is a good thing, and it is required on many installations.",
          "It is also the part that silts up first. The bottom of the U is where solids settle, and a trap that has not been serviced in years can be half full of sludge — which means the unit drains slowly and gurgles, and a technician who only flushes from the top may not clear it.",
          "On a drain that simply discharges to the outside — over a ledge, into a garden, into a floor drain with an air gap — there is no trap, and there does not need to be one. What there must be is a discharge point that does not splash back onto the wall or pool under the outdoor unit.",
        ],
      },
      {
        heading: "When gravity will not work, and the pump",
        paragraphs: [
          "Some installations cannot achieve a fall: a cassette in a ceiling void with no route down, a unit installed below the level of the nearest discharge, a long horizontal run over a corridor. In those cases a small condensate pump lifts the water to a pipe that can then fall.",
          "A pump is a reasonable solution, and it is a machine with a float switch that will eventually stick. When it sticks, the pan overflows — usually into a ceiling. That is why a pump installation should be accessible, and why a pump in a sealed ceiling void is a maintenance liability rather than a fix.",
          "We install a drain pump at RM 400 and replace one at RM 350–550. Where a gravity route exists, we will always prefer it, because a sloped pipe has no moving parts and a pump does.",
        ],
      },
      {
        heading: "The cup-of-water test",
        paragraphs: [
          "Anybody can check a drain in a minute. With the unit off, pour about half a cup of water slowly into the drain pan — through the front, at the low end where the outlet sits — and listen.",
          "Water that runs away with a soft gurgle and disappears is a working drain. Water that sits, drains slowly, or backs up until it reaches the pan edge is a partial blockage, and it is worth clearing before it becomes a wall stain.",
          "Do this once after installation and once a year afterwards. It is the cheapest diagnostic in the whole machine, and it takes less time than reading this section.",
        ],
      },
      {
        heading: "What a good installation looks like",
        paragraphs: [
          "A drain that leaves the unit with a visible fall, is clipped so it cannot sag between clips, has no more joints than it needs, and discharges somewhere the water can go without wetting a wall or a neighbour's floor. Insulation on the indoor section, because a cold pipe in a warm room sweats.",
          "If the run is long, the pipe should be a size up rather than a size down, and the fall should be generous rather than minimal. A slightly steeper pipe costs nothing at installation and buys years of not being called back.",
          "And ask for the route to be photographed before the trunking goes on. It is the only record of what is behind the wall, and it is worth more than any warranty document on the day something leaks.",
        ],
      },
    ],
    ms: [
      {
        heading: "Saliran tiada pam, dan itulah maksudnya",
        paragraphs: [
          "Kondensat keluar dari unit split melalui graviti. Air berkumpul dalam dulang saliran di bawah gegelung dan mengalir keluar melalui paip 16–20 mm, dan satu-satunya yang menggerakkannya ialah kecondongan paip itu.",
          "Maksudnya peraturan pemasangan mudah dan tidak bertolak ansur: paip mesti menurun dari unit ke tempat ia dilepaskan, secara berterusan, tanpa bahagian rata di mana-mana sepanjang laluan. Satu meter rata ialah tempat air termendap, dan air yang termendap menumbuhkan biofilem yang akhirnya menutup paip.",
          "Angka biasa ialah kecondongan kira-kira satu sentimeter per meter, kadangkala dinyatakan sebagai 1:50 hingga 1:100. Kecondongan lebih curam lebih baik; yang tidak boleh berlaku ialah bahagian yang menaik, walaupun sebentar, untuk mengelilingi rasuk atau bingkai pintu.",
        ],
      },
      {
        heading: "Mengapa bahagian rata lebih teruk daripada cetek",
        paragraphs: [
          "Air dalam paip rata tidak mengalir; ia bertakung. Habuk dan sel kulit mendap ke dalamnya, alga tumbuh di tempat terang dekat hujung, dan hasilnya gel yang menyempitkan liang selama berbulan-bulan. Gejala pertama biasanya bukan penyumbatan tetapi saliran perlahan yang mengekalkan dulang sedikit penuh — dan dulang dengan air bertakung dalam iklim lembap ialah bau.",
          "Gejala kedua ialah titisan. Apabila liang menutup, dulang penuh lebih cepat daripada ia mengalir, dan air mencari jalan keluar termudah: tepi dulang, selongsong, atau dinding di belakang unit.",
          "Apabila pelanggan perasan air pada dinding, paip biasanya sudah tersumbat, dan pembaikannya ialah bilasan atau laluan semula — RM 120–180 untuk bilasan, atau laluan saliran baharu pada RM 7 per kaki jika paipnya sendiri perlu diganti.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Biasanya apa", "Berapa kosnya"],
          rows: [
            ["Air menitis dari selongsong unit dalaman", "Saliran tersumbat atau dulang yang termendap", "Bilasan RM 120–180, atau cucian jika gegelung juga kotor"],
            ["Air pada dinding di belakang unit", "Sambungan saliran bocor, atau laluan paip tanpa kecondongan", "Bilasan dahulu; laluan semula RM 7 per kaki jika paip salah"],
            ["Kesan lembap pada siling di bawah cassette", "Dulang melimpah, sering saliran tersumbat atau pam rosak", "Bilasan, atau pam saliran RM 400 dipasang"],
            ["Berdegup dari unit semasa berjalan", "Perangkap kering atau menghisap udara", "Pemeriksaan perangkap, biasanya sebahagian servis"],
            ["Bau hapak, tiada air kelihatan", "Air bertakung dalam dulang atau paip", "Cucian, ditambah bilasan saliran"],
          ],
        },
      },
      {
        heading: "Perangkap: untuk apa dan bila ia merugikan",
        paragraphs: [
          "Pada saliran yang dilepaskan ke paip tanah atau sambungan sisa, perangkap U menyimpan palam air kecil yang menghalang gas dan bau pembetung naik semula melalui paip. Ia perkara baik, dan ia diperlukan pada banyak pemasangan.",
          "Ia juga bahagian yang termendap dahulu. Bawah huruf U ialah tempat pepejal mendap, dan perangkap yang tidak diservis bertahun-tahun boleh separuh penuh enapcemar — maksudnya unit mengalir perlahan dan berdegup, dan juruteknik yang hanya membilas dari atas mungkin tidak membersihkannya.",
          "Pada saliran yang hanya dilepaskan ke luar — melalui birai, ke taman, ke parit lantai dengan jurang udara — tiada perangkap, dan tidak perlu ada. Yang mesti ada ialah titik pelepasan yang tidak memercik semula ke dinding atau bertakung di bawah unit luar.",
        ],
      },
      {
        heading: "Bila graviti tidak boleh, dan pamnya",
        paragraphs: [
          "Sesetengah pemasangan tidak boleh mencapai kecondongan: cassette dalam rongga siling tanpa laluan ke bawah, unit dipasang di bawah paras pelepasan terdekat, laluan mendatar panjang merentasi koridor. Dalam kes itu pam kondensat kecil mengangkat air ke paip yang kemudian boleh menurun.",
          "Pam ialah penyelesaian munasabah, dan ia mesin dengan suis pelampung yang akhirnya akan tersangkut. Apabila ia tersangkut, dulang melimpah — biasanya ke dalam siling. Sebab itulah pemasangan pam mesti boleh diakses, dan pam dalam rongga siling tertutup ialah liabiliti penyelenggaraan dan bukan pembaikan.",
          "Kami memasang pam saliran pada RM 400 dan menggantikannya pada RM 350–550. Di mana laluan graviti ada, kami sentiasa utamakan ia, kerana paip bercerun tiada bahagian bergerak dan pam ada.",
        ],
      },
      {
        heading: "Ujian secawan air",
        paragraphs: [
          "Sesiapa boleh memeriksa saliran dalam satu minit. Dengan unit dimatikan, tuang kira-kira setengah cawan air perlahan-lahan ke dalam dulang saliran — melalui depan, di hujung rendah tempat lubang keluar — dan dengar.",
          "Air yang mengalir pergi dengan degupan lembut dan hilang ialah saliran yang berfungsi. Air yang bertakung, mengalir perlahan, atau naik semula sehingga sampai tepi dulang ialah penyumbatan separa, dan ia wajar dibersihkan sebelum menjadi kesan pada dinding.",
          "Lakukan sekali selepas pemasangan dan sekali setahun selepasnya. Ia diagnosis termurah dalam seluruh mesin, dan ia mengambil masa kurang daripada membaca bahagian ini.",
        ],
      },
      {
        heading: "Rupa pemasangan yang baik",
        paragraphs: [
          "Saliran yang keluar dari unit dengan kecondongan kelihatan, diklip supaya tidak melendut antara klip, tiada sambungan lebih daripada perlu, dan dilepaskan di tempat air boleh pergi tanpa membasahi dinding atau lantai jiran. Penebat pada bahagian dalaman, kerana paip sejuk dalam bilik hangat berpeluh.",
          "Jika laluannya panjang, paip patut satu saiz lebih besar dan bukan lebih kecil, dan kecondongannya patut banyak dan bukan minimum. Paip yang sedikit lebih curam tidak berbelanja apa-apa semasa pemasangan dan membeli bertahun-tahun tanpa dipanggil balik.",
          "Dan minta laluannya difoto sebelum penutup dipasang. Ia satu-satunya rekod tentang apa yang ada di belakang dinding, dan ia lebih bernilai daripada mana-mana dokumen jaminan pada hari sesuatu bocor.",
        ],
      },
    ],
    zh: [
      {
        heading: "排水没有泵，这正是重点",
        paragraphs: [
          "分体机的冷凝水靠重力出去。水积在盘管下面的接水盘里，从一根 16–20 mm 的管子流走，唯一推着它走的就是那根管子的坡度。",
          "所以安装规矩简单而且不留情面：管子必须从机器一路往下，中间不能有任何水平段。中间有一米是平的，那儿就积水；积下来的水长生物膜，最后把管子堵死。",
          "常用数字是每米约一厘米落差，也有写成 1:50 到 1:100 的。更陡更好；绝对不能出现的，是为了绕过梁或者门框而中途往上走一段。",
        ],
      },
      {
        heading: "水平段为什么比坡太缓更糟",
        paragraphs: [
          "水平管里的水不流，是停着。灰和皮屑沉进去，靠近出口有光的地方长藻，几个月下来变成一层凝胶，把管腔越收越窄。第一个症状通常不是堵，而是排水变慢、接水盘一直微微有水 —— 潮湿气候里，盘里存着水就意味着味道。",
          "第二个症状是滴水。管腔收窄之后，盘进水比出水快，水就找最容易的出口：盘的边缘、外壳，或者机器后面的墙。",
          "等客户看到墙上有水，管子通常已经堵了，处理是通管或者重新走管 —— 通管 RM 120–180；管子本身要换，新排水管 RM 7 每英尺。",
        ],
        table: {
          head: ["您看到什么", "通常是什么", "多少钱"],
          rows: [
            ["室内机外壳往下滴水", "排水堵了，或者接水盘淤了", "通管 RM 120–180；盘管也脏就顺便清洗"],
            ["机器后面的墙有水", "排水接头漏，或者管子没有坡度", "先通；管子本身不对，重走 RM 7 每英尺"],
            ["天花机下方天花板有水印", "接水盘溢水，常是排水堵或泵坏了", "通管，或者装排水泵 RM 400"],
            ["机器运行时咕噜响", "存水弯干了，或者在抽气", "查存水弯，通常包含在保养里"],
            ["有霉味、看不到水", "接水盘或管子里存着水", "清洗，加上通排水"],
          ],
        },
      },
      {
        heading: "存水弯：干什么用的，什么时候变麻烦",
        paragraphs: [
          "排到排污管或废水接口的排水，需要一个 U 形存水弯存一小段水，挡住沼气和味道从管子里倒灌回来。那是好东西，很多安装都要求有。",
          "它也是最容易淤的那一段。U 的底部是固体积下来的地方，几年没管过的存水弯可以积半管泥 —— 结果是排水慢、咕噜响，而只从上面通一下的师傅未必清得掉。",
          "如果排水只是排到外面 —— 越过窗台、进花园、进地漏（留空气间隙）—— 就没有存水弯，也不需要。必须有的是：出水点不会溅回墙上，也不会在室外机下面淹一滩。",
        ],
      },
      {
        heading: "重力做不到的时候，以及那个泵",
        paragraphs: [
          "有些安装根本坡不出来：天花机装在吊顶里没有往下走的路、机器装在最近出水点以下、要横穿走廊的长距离。这种情况下，一个小小的冷凝水泵把水抬到一根能往下走的管子里。",
          "泵是合理的方案，它也是一台带浮子开关、早晚会卡住的机器。卡住的时候接水盘就溢 —— 通常溢进天花板。所以装泵的位置必须够得着；装在封死的吊顶里，那不是解决办法，是维护负担。",
          "我们装排水泵 RM 400，更换 RM 350–550。只要有重力路线，我们永远优先重力，因为斜管没有活动部件，泵有。",
        ],
      },
      {
        heading: "一杯水的测试",
        paragraphs: [
          "谁都能在一分钟内查一次排水。关掉机器，把大约半杯水慢慢倒进接水盘 —— 从前面、靠着出水口那一端 —— 然后听。",
          "水带着轻轻的咕噜声流走、不见了，就是正常排水。水停在那儿、流得很慢、或者涨到盘边，就是半堵，值得在它变成墙上水印之前清掉。",
          "装完之后做一次，之后每年一次。这是整台机器里最便宜的诊断，花的时间比读完这一段还短。",
        ],
      },
      {
        heading: "好的安装长什么样",
        paragraphs: [
          "排水从机器出来，肉眼看得见坡度；有卡子，卡子之间不会垂；接头不多于必要；出水的地方，水能走掉，不会弄湿墙，也不会弄湿邻居家的地。室内那一段要包保温，因为暖房间里的冷管会结露。",
          "路走得长，管子该大一号而不是小一号，坡度该给足而不是给到最低。稍陡一点在安装时不要钱，换来的是好几年不用回头。",
          "还有：在盖线槽之前把管路拍下来。那是墙后面唯一的一份记录，漏水那天，它比任何保修文件都值钱。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How much fall does an air-cond drain need?",
        answer:
          "About one centimetre per metre, continuously. Steeper is fine; a level section, or any point where the pipe goes up, is where water will stand and the pipe will eventually block.",
      },
      {
        question: "My unit drips from the casing. Is the drain blocked?",
        answer:
          "Usually yes — the pan is filling faster than it drains. Sometimes it is a dirty coil throwing off more condensate than the drain can carry, which is why the flush and the wash are often done together: RM 120–180 for the flush, RM 160–250 for the wash.",
      },
      {
        question: "Do I need a trap on the drain?",
        answer:
          "Only if it discharges into a soil pipe or a closed waste connection, where you need a water seal against smells. A drain that runs straight to the outside does not need one.",
      },
      {
        question: "Why does my unit gurgle?",
        answer:
          "Usually a trap that has dried out or is drawing air, or a partially blocked drain. It is worth checking before it turns into water on the wall.",
      },
      {
        question: "Can I avoid a drain pump?",
        answer:
          "If there is any route with fall to a discharge point, yes — and that is always better. A pump at RM 400 installed is for the installations where gravity genuinely cannot reach, and it must be accessible.",
      },
    ],
    ms: [
      {
        question: "Berapa kecondongan yang diperlukan oleh saliran aircond?",
        answer:
          "Kira-kira satu sentimeter per meter, secara berterusan. Lebih curam tidak mengapa; bahagian rata, atau mana-mana titik di mana paip menaik, ialah tempat air akan bertakung dan paip akhirnya tersumbat.",
      },
      {
        question: "Unit saya menitis dari selongsong. Adakah salirannya tersumbat?",
        answer:
          "Biasanya ya — dulang penuh lebih cepat daripada ia mengalir. Kadangkala gegelung kotor membuang lebih banyak kondensat daripada yang boleh dibawa saliran, sebab itulah bilasan dan cucian sering dilakukan bersama: RM 120–180 untuk bilasan, RM 160–250 untuk cucian.",
      },
      {
        question: "Adakah saya perlukan perangkap pada saliran?",
        answer:
          "Hanya jika ia dilepaskan ke paip tanah atau sambungan sisa tertutup, di mana anda perlukan palam air terhadap bau. Saliran yang terus ke luar tidak memerlukannya.",
      },
      {
        question: "Mengapa unit saya berdegup?",
        answer:
          "Biasanya perangkap yang kering atau menghisap udara, atau saliran tersumbat separa. Wajar diperiksa sebelum ia menjadi air pada dinding.",
      },
      {
        question: "Bolehkah saya elakkan pam saliran?",
        answer:
          "Jika ada mana-mana laluan bercerun ke titik pelepasan, ya — dan itu sentiasa lebih baik. Pam pada RM 400 dipasang adalah untuk pemasangan di mana graviti benar-benar tidak sampai, dan ia mesti boleh diakses.",
      },
    ],
    zh: [
      {
        question: "空调排水需要多大坡度？",
        answer:
          "每米约一厘米，而且要连续。更陡没关系；水平段、或者任何往上走的地方，就是会积水、管子最后会堵的地方。",
      },
      {
        question: "机器外壳滴水，是排水堵了吗？",
        answer:
          "通常是 —— 接水盘进水比出水快。有时是盘管太脏、产生的冷凝水超过排水能力，所以通管和清洗常一起做：通管 RM 120–180，清洗 RM 160–250。",
      },
      {
        question: "排水要不要装存水弯？",
        answer:
          "只有排进排污管或者封闭的废水接口时才要，那儿需要水封挡味道。直接排到外面的，不需要。",
      },
      {
        question: "机器为什么咕噜响？",
        answer:
          "通常是存水弯干掉了、或者在抽气，也可能是半堵。在它变成墙上水印之前查一下更划算。",
      },
      {
        question: "能不用排水泵吗？",
        answer:
          "只要有任意一条带坡度、能到出水点的路，就能 —— 而且那永远更好。RM 400 装泵，是留给重力真的到不了的地方，而且泵必须够得着。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["waterLeaking", "badSmell"],
    posts: ["aircond-water-leaking-causes", "pipe-insulation-sweating", "aircond-installation-cost-guide"],
  },
};

export default post;
