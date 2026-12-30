import type { BlogPost } from "@/lib/content/types";

/**
 * Technical guide — water on the pipe, not from the drain.
 *
 * The second commonest source of "my air-cond is leaking": a cold suction line
 * whose insulation has failed, so room air condenses on the pipe and the water
 * follows the run instead of the drain.
 */
const post: BlogPost = {
  slug: "pipe-insulation-sweating",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "Water on the pipe, not in the drain: why insulation sweats",
    ms: "Air pada paip, bukan dalam saliran: mengapa penebat berpeluh",
    zh: "水在管子上，不在排水里：保温层为什么会「出汗」",
  },
  excerpt: {
    en: "The fat copper line carries cold gas back to the compressor, so it is wrapped in foam for a reason. When that foam is sun-cracked, squashed at a bend or missing at a joint, the room's humidity condenses on the pipe and the water runs along the wall instead of out of the drain.",
    ms: "Talian tembaga besar membawa gas sejuk kembali ke kompressor, jadi ia dibalut buih atas sebab. Apabila buih itu retak matahari, terpenyek pada selekoh atau tiada pada sambungan, kelembapan bilik terkondensasi pada paip dan air mengalir sepanjang dinding dan bukan keluar dari saliran.",
    zh: "那根粗铜管把冷气体送回压缩机，所以它外面包着保温棉是有理由的。当那层棉被晒裂、在弯头处被压扁、或者接头处根本没包，房间的湿气就凝在管子上，水顺着墙走，而不是从排水管出去。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/pipe-insulation-sweating.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Insulated copper air-conditioner pipes running along an external wall, with worn and split foam insulation and condensation visible on the copper",
      ms: "Paip tembaga penghawa dingin bertebat di sepanjang dinding luar, dengan buih penebat haus dan terkoyak serta kondensasi kelihatan pada tembaga",
      zh: "沿着外墙走的空调保温铜管，保温棉磨损开裂，铜管上能看到凝水",
    },
  },
  body: {
    en: [
      {
        heading: "There are two ways an air-cond can drip",
        paragraphs: [
          "One is the drain: the tray fills, the outlet is blocked or the pump has stopped, and water appears at the indoor unit and runs down the wall below it. That is the common one, and it is fixed inside a service.",
          "The other is the pipe. The thick insulated copper line — the suction line — carries low-pressure gas back to the compressor at a temperature well below the room's dew point. That is perfectly normal, and it is why the line is wrapped in closed-cell foam from end to end.",
          "Where that foam is damaged, the pipe behaves like a cold glass of water in a humid room: it condenses. The water does not fall where you expect — it clings to the pipe, travels along the run with gravity, and shows up at a joint, a clamp, or the lowest point of a horizontal stretch, often a metre or two from the damage.",
        ],
      },
      {
        heading: "Where the foam gives up",
        paragraphs: [
          "Sunlight is the first enemy. Exposed runs on a balcony or an outside wall lose their skin to ultraviolet within a few years; the foam goes brittle, cracks along the top of the run and soaks up water like a sponge, which then keeps the pipe wet permanently.",
          "Bends and clamps are the second. Foam compressed at a tight bend is thinner than the rest of the run, and a cable tie pulled hard will pinch it to nothing. A pinch point condenses before anywhere else, and it is invisible until the casing is opened.",
          "Joints are the third. Where two lengths of insulation meet, the joint must be glued or taped and sealed; a butt joint wrapped once around is a gap with a tape over it. The same applies at the flare connections behind the indoor unit, which are the most commonly under-insulated part of a domestic install.",
        ],
      },
      {
        heading: "Telling it apart from a leak and from the drain",
        paragraphs: [
          "Condensation water is clear, odourless and appears on the outside of the pipe or the casing. It is worst on a humid day and after a long run, and it stops when the machine stops — though the foam stays wet and keeps dripping for a while afterwards.",
          "A refrigerant leak looks different: oil residue at a joint collects dust into a dark stain, cooling performance drops, and the pipe that should be cold may be warm. A leak does not produce litres of clear water, and condensation does not make the room warm.",
          "A blocked drain is water at the indoor unit, in the tray area, usually with a tide mark. Pipe condensation is water along the run, often outside the room entirely — on a balcony wall, at a casing joint, or behind a curtain where nobody looks until the paint bubbles.",
        ],
        table: {
          head: ["Where the water appears", "What it usually is", "The published row"],
          rows: [
            ["Tray overflowing, water at the indoor unit", "Blocked drain or failed pump", "Cleared in a service RM 120–170; pump RM 350–550"],
            ["A line of damp along an exposed pipe run", "Failed insulation on the suction line", "Extra insulation RM 9 per ft; casing RM 15 per ft"],
            ["Wet patch on plasterboard below a concealed run", "Condensation inside the chase, or a joint gap", "Wall hacking / concealment RM 30 per ft, agreed before cutting"],
            ["Drip at the flare joints behind the indoor unit", "Joints under-insulated, sometimes under-tightened", "Insulation RM 9 per ft; a leak test is RM 120 if gas is also low"],
            ["Water inside the PVC casing, running to the low end", "Foam soaked through after UV damage", "Casing RM 15 per ft; small PVC casing RM 7 per ft"],
          ],
        },
      },
      {
        heading: "Why it matters beyond a wet wall",
        paragraphs: [
          "A permanently wet insulation run loses its insulating value, so more heat leaks into the suction line on the way back to the compressor. The machine loses a little capacity and the compressor runs a little longer — small, but for years, and always in the same room.",
          "Wet plasterboard and a wet wall chase in a Malaysian flat are a mould problem within a fortnight. The mould does not stay in the wall; it feeds the musty smell that people then blame on the indoor coil.",
          "And a wet run hides other faults. A joint that is both leaking refrigerant and sitting in soaked foam will not show an oil stain, because the water washes it away. That is how a small leak goes unfound for a year.",
        ],
      },
      {
        heading: "What the fix involves",
        paragraphs: [
          "For an exposed run, it is straightforward: the old foam comes off, the pipe is dried and checked for oil staining at every joint, and the run is re-insulated — extra insulation is RM 9 a foot, and a new casing over it is RM 15 a foot. Where the run is long and the foam is perished, the casing is often the better answer because it also protects the foam from the sun.",
          "For a concealed run inside a wall or a ceiling, someone has to make an opening. Wall hacking and concealment is RM 30 a foot on our list, and it is the one part of this job that we will not begin without agreeing where the cut goes and who makes good afterwards — because making good is plastering and painting, and that is not an air-cond row.",
          "What it is not: a gas top-up. If the cooling is fine and the water is clear, the machine does not need refrigerant, and a top-up would add a charge at RM 3 per PSI to a system that had nothing wrong with its charge.",
        ],
      },
      {
        heading: "The check you can do from the balcony",
        paragraphs: [
          "On a dry day, with the unit off, run a hand along the insulated run where it is accessible. Foam should feel firm and dry. Soft, crumbly or damp foam is finished — it will be wet again the first humid afternoon.",
          "Look at the top of the run, which is where UV cracks start, and at the joints where two lengths meet. A joint wrapped in tape that has lifted at the edges is a gap.",
          "Then look for the tell-tale path: a vertical stain on the wall under the run, a damp patch at the lowest point, or water inside a PVC casing. If the water is in a line, it is the pipe. If it is a pool under the indoor unit, it is the drain.",
        ],
      },
    ],
    ms: [
      {
        heading: "Ada dua cara aircond boleh menitis",
        paragraphs: [
          "Satu ialah saliran: dulang penuh, alur keluar tersumbat atau pam berhenti, dan air muncul di unit dalaman lalu mengalir ke dinding di bawahnya. Itu yang biasa, dan ia dibaiki dalam sesuatu servis.",
          "Satu lagi ialah paip. Talian tembaga bertebat tebal — talian sedutan — membawa gas tekanan rendah kembali ke kompressor pada suhu jauh di bawah takat embun bilik. Itu normal sepenuhnya, dan sebab itulah talian itu dibalut buih sel tertutup dari hujung ke hujung.",
          "Di tempat buih itu rosak, paip berkelakuan seperti gelas air sejuk dalam bilik lembap: ia terkondensasi. Air tidak jatuh di tempat yang anda jangka — ia melekat pada paip, bergerak sepanjang laluan dengan graviti, dan muncul di sambungan, pengapit, atau titik terendah bahagian mendatar, selalunya satu dua meter dari kerosakan.",
        ],
      },
      {
        heading: "Di mana buih itu mengalah",
        paragraphs: [
          "Cahaya matahari ialah musuh pertama. Laluan terdedah di balkoni atau dinding luar kehilangan kulitnya kepada ultraviolet dalam beberapa tahun; buih menjadi rapuh, retak di bahagian atas laluan dan menyerap air seperti span, yang kemudian mengekalkan paip basah secara kekal.",
          "Selekoh dan pengapit ialah yang kedua. Buih yang terpenyek pada selekoh tajam lebih nipis daripada seluruh laluan, dan ikatan kabel yang ditarik kuat akan memicitnya hingga tiada. Titik picit terkondensasi lebih awal daripada tempat lain, dan ia tidak kelihatan sehingga selongsong dibuka.",
          "Sambungan ialah yang ketiga. Di tempat dua panjang penebat bertemu, sambungan mesti dilekatkan atau dipita dan dimeterai; sambungan hujung ke hujung yang dipita sekali ialah jurang dengan pita di atasnya. Perkara sama berlaku pada sambungan flare di belakang unit dalaman, iaitu bahagian paling kerap kurang bertebat dalam pemasangan domestik.",
        ],
      },
      {
        heading: "Membezakannya daripada kebocoran dan daripada saliran",
        paragraphs: [
          "Air kondensasi jernih, tidak berbau dan muncul di luar paip atau selongsong. Ia paling teruk pada hari lembap dan selepas operasi panjang, dan ia berhenti apabila mesin berhenti — walaupun buih kekal basah dan terus menitis seketika selepasnya.",
          "Kebocoran refrigeran kelihatan berbeza: sisa minyak pada sambungan mengumpul habuk menjadi kesan gelap, prestasi penyejukan menurun, dan paip yang sepatutnya sejuk mungkin panas. Kebocoran tidak menghasilkan liter air jernih, dan kondensasi tidak membuat bilik panas.",
          "Saliran tersumbat ialah air di unit dalaman, di kawasan dulang, biasanya dengan kesan air. Kondensasi paip ialah air sepanjang laluan, selalunya di luar bilik sepenuhnya — pada dinding balkoni, di sambungan selongsong, atau di belakang langsir tempat tiada siapa melihat sehingga cat menggelembung.",
        ],
        table: {
          head: ["Di mana air muncul", "Biasanya apa", "Baris diterbitkan"],
          rows: [
            ["Dulang melimpah, air di unit dalaman", "Saliran tersumbat atau pam rosak", "Dibersihkan dalam servis RM 120–170; pam RM 350–550"],
            ["Garisan lembap sepanjang laluan paip terdedah", "Penebat pada talian sedutan gagal", "Penebat tambahan RM 9 sekaki; selongsong RM 15 sekaki"],
            ["Kesan basah pada papan gypsum di bawah laluan tersembunyi", "Kondensasi dalam alur, atau jurang sambungan", "Kerja menebuk dinding / menyembunyi RM 30 sekaki, dipersetujui sebelum memotong"],
            ["Titisan pada sambungan flare di belakang unit dalaman", "Sambungan kurang bertebat, kadangkala kurang ketat", "Penebat RM 9 sekaki; ujian kebocoran RM 120 jika gas juga rendah"],
            ["Air dalam selongsong PVC, mengalir ke hujung rendah", "Buih tepu selepas kerosakan UV", "Selongsong RM 15 sekaki; selongsong PVC kecil RM 7 sekaki"],
          ],
        },
      },
      {
        heading: "Mengapa ia penting lebih daripada dinding basah",
        paragraphs: [
          "Laluan penebat yang basah secara kekal kehilangan nilai penebatnya, jadi lebih banyak haba bocor ke talian sedutan dalam perjalanan balik ke kompressor. Mesin kehilangan sedikit kapasiti dan kompressor berjalan sedikit lebih lama — kecil, tetapi bertahun-tahun, dan selalu di bilik yang sama.",
          "Papan gypsum basah dan alur dinding basah di flat Malaysia menjadi masalah kulat dalam dua minggu. Kulat tidak kekal di dinding; ia menyuburkan bau hapak yang orang kemudian salahkan pada gegelung dalaman.",
          "Dan laluan basah menyembunyikan kerosakan lain. Sambungan yang bocor refrigeran dan duduk dalam buih yang tepu air tidak akan menunjukkan kesan minyak, kerana air membasuhnya. Itulah cara kebocoran kecil tidak ditemui selama setahun.",
        ],
      },
      {
        heading: "Apa yang pembaikan itu libatkan",
        paragraphs: [
          "Untuk laluan terdedah, ia mudah: buih lama dibuang, paip dikeringkan dan diperiksa untuk kesan minyak pada setiap sambungan, dan laluan ditebat semula — penebat tambahan RM 9 sekaki, dan selongsong baharu di atasnya RM 15 sekaki. Di tempat laluan panjang dan buih sudah binasa, selongsong selalunya jawapan lebih baik kerana ia juga melindungi buih daripada matahari.",
          "Untuk laluan tersembunyi dalam dinding atau siling, seseorang perlu membuka. Kerja menebuk dan menyembunyi ialah RM 30 sekaki dalam senarai kami, dan ia satu-satunya bahagian kerja ini yang tidak akan kami mulakan tanpa bersetuju di mana potongan dibuat dan siapa membaiki semula — kerana membaiki semula ialah kerja plaster dan cat, dan itu bukan baris aircond.",
          "Apa yang ia bukan: tambahan gas. Jika penyejukan baik dan airnya jernih, mesin tidak perlukan refrigeran, dan tambahan akan menambah cas pada RM 3 per PSI kepada sistem yang casnya tiada masalah.",
        ],
      },
      {
        heading: "Pemeriksaan yang boleh dibuat dari balkoni",
        paragraphs: [
          "Pada hari kering, dengan unit dimatikan, jalankan tangan sepanjang laluan bertebat di tempat ia boleh dicapai. Buih sepatutnya terasa padat dan kering. Buih lembut, rapuh atau lembap sudah tamat — ia akan basah semula pada petang lembap yang pertama.",
          "Lihat bahagian atas laluan, iaitu tempat retak UV bermula, dan sambungan di tempat dua panjang bertemu. Sambungan yang dipita dan pitanya terangkat di tepi ialah jurang.",
          "Kemudian cari laluan tandanya: kesan menegak pada dinding di bawah laluan, tampalan lembap di titik terendah, atau air dalam selongsong PVC. Jika airnya bergaris, ia paip. Jika ia bertakung di bawah unit dalaman, ia saliran.",
        ],
      },
    ],
    zh: [
      {
        heading: "空调漏水有两种",
        paragraphs: [
          "一种是排水：水盘满了，排水口堵了或者泵停了，水出现在室内机、顺着下面的墙流。这是常见的那个，在保养里就能处理。",
          "另一种是管子。那根粗的保温铜管 —— 吸气管 —— 把低压气体送回压缩机，温度远低于房间露点。这完全正常，也正是它从这头到那头条一条保温棉的原因。",
          "保温棉坏掉的地方，铜管就变成潮湿房间里的一杯冷水：凝水。水不会掉在您以为的地方 —— 它挂在管上，顺着坡度走，最后出现在接头、卡箍、或者某段横管的最低点，常常离破损处一两米。",
        ],
      },
      {
        heading: "保温棉在哪里先投降",
        paragraphs: [
          "阳光是第一个敌人。阳台或外墙上的明管，几年之内表层就被紫外线晒掉；棉变脆、沿管顶开裂，像海绵一样吸水，然后让管子永远湿着。",
          "弯头和卡箍是第二个。紧弯处被压扁的棉比别处薄，拉得太紧的扎带能把它勒到几乎没有。压扁的点比任何地方都先凝水，而且不打开管槽看不见。",
          "接头是第三个。两段保温棉相接处必须胶粘或胶带缠严；只缠一圈的对接缝，就是一条盖着胶带的缝。室内机背后喇叭口接头也一样 —— 家用安装最常漏包的就是那里。",
        ],
      },
      {
        heading: "怎么把它跟漏冷媒、跟排水分开",
        paragraphs: [
          "凝水是清的、没有气味，出在管子或管槽的外面。潮天更严重、开久了更严重，关机后慢慢停 —— 但棉已经湿透，还会再滴一阵。",
          "冷媒漏看起来不同：接头处有油迹，油把灰粘成一块深色；制冷变差；本该冰凉的管子可能是温的。漏冷媒不会产生几升清水，凝水也不会让房间变热。",
          "排水堵塞是室内机水盘一带的水，通常带水痕。管子凝水是沿路的水，常常根本不在房间里 —— 阳台墙上、管槽接缝处、或者窗帘后面，直到墙漆鼓包才有人发现。",
        ],
        table: {
          head: ["水出现在哪", "通常是什么", "公布的那一行"],
          rows: [
            ["水盘溢出、室内机处有水", "排水堵了或泵坏了", "保养内通开 RM 120–170；泵 RM 350–550"],
            ["明管沿线一条潮湿带", "吸气管保温失效", "加保温每尺 RM 9；管槽每尺 RM 15"],
            ["暗管下方的石膏板有水痕", "槽内凝水，或接缝有缝", "打墙／暗埋每尺 RM 30，动刀前先谈好"],
            ["室内机背后喇叭口处滴水", "接头保温不足，有时也拧得不够紧", "保温每尺 RM 9；冷媒也少了就做 RM 120 测漏"],
            ["PVC 管槽里有水，流向低端", "晒坏后棉吸饱了水", "管槽每尺 RM 15；小 PVC 管槽每尺 RM 7"],
          ],
        },
      },
      {
        heading: "为什么它不只是「墙湿了」",
        paragraphs: [
          "长期湿透的保温段失去保温值，回压缩机的路上漏进来的热更多。机器少一点能力，压缩机多跑一会儿 —— 幅度小，但一跑几年，而且永远在同一间房。",
          "马来西亚的公寓里，湿的石膏板和湿的墙槽，两周内就是霉菌问题。霉不待在墙里，它养出那股霉味，然后被人怪到室内盘管头上。",
          "湿的管段还会盖住别的故障。一个既漏冷媒、又泡在湿棉里的接头，看不见油迹，因为水把它冲掉了。一个小漏就是这么一年都没被找到的。",
        ],
      },
      {
        heading: "修起来是件什么事",
        paragraphs: [
          "明管好办：旧棉拆掉，管子擦干、每个接头看有没有油迹，重新保温 —— 加保温每尺 RM 9，外面再加管槽每尺 RM 15。管路长、棉已经烂掉的，管槽往往是更好的答案，因为它也把棉挡在太阳之外。",
          "藏在墙里或天花里的，得有人开口。打墙与暗埋在我们价目上是每尺 RM 30，这也是整个活里我们唯一不肯不明说就动手的部分 —— 切哪儿、之后谁补，都得先讲好，因为补墙是批灰油漆，不是空调的账。",
          "它不是加冷媒。制冷正常、水是清的，机器就不缺冷媒；这时候加一次每 PSI RM 3，只是给一个本来没问题的系统加了一笔。",
        ],
      },
      {
        heading: "在阳台上就能做的检查",
        paragraphs: [
          "晴天、关机，用手摸一遍够得着的保温段。棉应该结实、干燥。软、碎、潮的棉已经到头了 —— 第一个潮的下午它就又会湿。",
          "看管路的顶部（晒裂从那儿开始），看两段相接的接头。胶带边缘翘起来的接头，就是一条缝。",
          "然后找那条「水路」：管子下方墙上的一道竖痕、最低点的一块湿斑、或者 PVC 管槽里的水。水成线，是管子；水在室内机下面成摊，是排水。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How do I know if the water is from the pipe or the drain?",
        answer:
          "A drain problem puts water at the indoor unit, under the tray, usually in one place. Pipe condensation puts it along the run — a line of damp on the wall, water inside a casing, or a drip at a joint, often outside the room.",
      },
      {
        question: "Does sweating mean the gas is low?",
        answer:
          "No. Condensation on a cold suction line is normal physics; it only becomes a problem when the insulation fails. Low gas usually shows as poor cooling and an oil stain at a joint, not as litres of clear water.",
      },
      {
        question: "Can I just wrap tape over the split insulation?",
        answer:
          "It will hold for a few weeks and then fail again, because the foam underneath is already soaked. The run needs to be dried and re-insulated — RM 9 a foot — and a new casing at RM 15 a foot if it is exposed to sun.",
      },
      {
        question: "The run is inside the wall and the plaster is wet. What now?",
        answer:
          "Someone has to open the wall. Wall hacking and concealment is RM 30 a foot, and we agree the cut and who makes good before starting — plastering and painting are not air-cond rows, and we will not pretend they are.",
      },
      {
        question: "Is wet insulation a reason to replace the unit?",
        answer:
          "Not on its own. Failed insulation is a repair at RM 9–15 a foot. It is only part of a replacement conversation when the wet run has corroded the copper through or the pipework is being redone anyway.",
      },
    ],
    ms: [
      {
        question: "Bagaimana saya tahu air itu dari paip atau dari saliran?",
        answer:
          "Masalah saliran meletakkan air di unit dalaman, di bawah dulang, biasanya di satu tempat. Kondensasi paip meletakkannya sepanjang laluan — garisan lembap pada dinding, air dalam selongsong, atau titisan di sambungan, selalunya di luar bilik.",
      },
      {
        question: "Adakah berpeluh bermakna gas rendah?",
        answer:
          "Tidak. Kondensasi pada talian sedutan sejuk ialah fizik biasa; ia hanya menjadi masalah apabila penebatnya gagal. Gas rendah biasanya menunjukkan penyejukan lemah dan kesan minyak pada sambungan, bukan liter air jernih.",
      },
      {
        question: "Bolehkah saya hanya balut pita pada penebat yang terkoyak?",
        answer:
          "Ia akan bertahan beberapa minggu dan gagal semula, kerana buih di bawahnya sudah tepu. Laluan perlu dikeringkan dan ditebat semula — RM 9 sekaki — dan selongsong baharu RM 15 sekaki jika terdedah kepada matahari.",
      },
      {
        question: "Laluan berada dalam dinding dan plaster basah. Apa sekarang?",
        answer:
          "Seseorang perlu membuka dinding. Kerja menebuk dan menyembunyi RM 30 sekaki, dan kami bersetuju potongan dan siapa membaiki semula sebelum bermula — kerja plaster dan cat bukan baris aircond, dan kami tidak akan berpura-pura ia begitu.",
      },
      {
        question: "Adakah penebat basah sebab untuk mengganti unit?",
        answer:
          "Bukan dengan sendirinya. Penebat gagal ialah pembaikan RM 9–15 sekaki. Ia hanya sebahagian daripada perbualan penggantian apabila laluan basah telah mengaratkan tembaga hingga tembus atau paipnya memang sedang dibuat semula.",
      },
    ],
    zh: [
      {
        question: "怎么知道水是管子来的还是排水来的？",
        answer:
          "排水问题把水留在室内机、水盘下方，通常一个地方。管子凝水是沿路的水 —— 墙上一条湿带、管槽里有水、接头滴水，常常根本不在房间里。",
      },
      {
        question: "出汗是不是缺冷媒？",
        answer:
          "不是。冷吸气管凝水是正常物理现象，只有保温失效才成为问题。缺冷媒通常表现为制冷差、接头有油迹，不是几升清水。",
      },
      {
        question: "裂开的保温棉用胶带缠一下行不行？",
        answer:
          "撑几周又会坏，因为里面的棉已经湿透。这段要吹干重做保温 —— 每尺 RM 9；晒得到太阳的再加管槽每尺 RM 15。",
      },
      {
        question: "管子埋在墙里，墙湿了，怎么办？",
        answer:
          "得有人开墙。打墙与暗埋每尺 RM 30，切哪儿、之后谁补，我们开工前讲好 —— 批灰油漆不是空调的账，我们不会假装它是。",
      },
      {
        question: "保温湿了是不是该换机？",
        answer:
          "单凭这个不是。保温失效是每尺 RM 9–15 的维修。只有当湿管段已经把铜管腐蚀穿，或者管路本来就要重做，它才进入换机的讨论。",
      },
    ],
  },
  related: {
    services: ["repair", "installation"],
    problems: ["waterLeaking", "gasLeak"],
    posts: ["aircond-water-leaking-causes", "wall-mounted-aircond-water-dripping", "how-an-aircond-works"],
  },
};

export default post;
