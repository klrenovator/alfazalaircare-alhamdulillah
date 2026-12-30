import type { BlogPost } from "@/lib/content/types";

/**
 * Building guide — where the cold air leaves, and the two gaps that matter.
 *
 * Air leakage is why one bedroom is colder than the identical one next door.
 * A measuring guide with the honest boundary: these are shop-bought items, not
 * anything we sell.
 */
const post: BlogPost = {
  slug: "door-and-window-gaps",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "The gap under the door and around the window: why one bedroom is colder than the other",
    ms: "Celah di bawah pintu dan sekeliling tingkap: mengapa satu bilik tidur lebih sejuk daripada yang lain",
    zh: "门底那道缝和窗框四周：为什么同样两个卧室，一个更凉",
  },
  excerpt: {
    en: "Two identical bedrooms, one air-cond each, and one never gets cold. The difference is usually a gap you can feel with the back of your hand — and the fix costs less than a service.",
    ms: "Dua bilik tidur serupa, satu aircond setiap satu, dan satu tidak pernah sejuk. Perbezaannya biasanya celah yang boleh dirasa dengan belakang tangan anda — dan pembaikannya lebih murah daripada satu servis.",
    zh: "两个一模一样的卧室，各有一台空调，其中一个怎么都不凉。差别通常是一道手背能感觉到的缝 —— 修补它比一次保养还便宜。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/door-and-window-gaps.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Daylight visible under a closed bedroom door in a Malaysian apartment, showing a gap between the door leaf and the floor",
      ms: "Cahaya siang kelihatan di bawah pintu bilik tidur tertutup di apartmen Malaysia, menunjukkan celah antara daun pintu dan lantai",
      zh: "马来西亚公寓里一扇关着的卧室门下透出日光，门扇与地面之间有一道缝",
    },
  },
  body: {
    en: [
      {
        heading: "An air-cond cools the air, and the air leaves",
        paragraphs: [
          "A split unit has no fresh-air intake and no ducting to the rest of the house. It takes air from the room, cools it, and puts it back into the same room. If that room is losing air through gaps, the machine is cooling air that is on its way out.",
          "That is the whole explanation for the common complaint: two bedrooms of the same size, the same 1.0 HP unit in each, the same setpoint, and one is comfortable while the other never quite gets there. The machine is not the variable; the envelope is.",
          "It also explains the second half of the problem — the humidity. Every cubic metre of outside air that leaks in carries water with it, and the coil has to condense that water out before the room feels cool. A leaky room is not just losing cold air; it is importing work.",
        ],
      },
      {
        heading: "Two gaps do most of the damage",
        paragraphs: [
          "The gap under the door, especially on a bedroom door with a 1–2 cm clearance for the floor finish. That is a 90 cm wide, 1.5 cm deep opening — about 135 cm² of open area — and it is often the largest uncontrolled opening in the room.",
          "The gap around window frames and the sliding track, particularly on older aluminium windows where the brush pile has worn away. On a windy day that is where the room feels it most, and on a rainy one it is where the damp comes from.",
          "Both are cheap to test. On a still day, with the air-cond off and the room dark, a torch held at the gap on one side shows light on the other. A damp back of the hand at the gap feels the draught far better than a dry one.",
        ],
        table: {
          head: ["The opening", "How to test it", "Typical fix", "What it is worth"],
          rows: [
            ["Under the bedroom door", "Torch on one side, look for light; or a tissue held at the gap", "Brush strip or an auto door sweep, from a hardware shop", "Often the single biggest gain in a bedroom"],
            ["Around window frames", "Damp back of the hand on a windy day", "Foam or rubber weatherstrip in the gap", "Noticeable on windy floors, and in the wet season"],
            ["Sliding window track", "Look at the brush pile; if it is flat, it is worn out", "Replacement brush strip", "Reduces both draught and rain ingress"],
            ["Gap between the unit and the wall", "Look behind the indoor unit after installation", "Trunking and sealant, done at installation", "Stops hot wall air entering behind the coil"],
            ["Ceiling access hatch", "Tissue test at the edges on a hot afternoon", "Foam tape and a latch that closes properly", "Matters in rooms under a hot roof"],
          ],
        },
      },
      {
        heading: "Why the door gap is the one to fix first",
        paragraphs: [
          "Because it is where the cool air pools and leaves. Cold air is denser, so it settles at floor level and finds the lowest opening — which is the one under the door — and runs out into the corridor.",
          "In a bedroom with a bathroom attached, the door gap also connects the room to a space that is usually warmer and wetter. A brush strip there does two jobs at once: it keeps the cold air in and the bathroom humidity out.",
          "And it is the cheapest fix on the list. A brush strip is a hardware-shop item and a ten-minute job; the same money spent on a bigger air-cond would be spent on a machine working against the same leak.",
        ],
      },
      {
        heading: "Do not seal everything",
        paragraphs: [
          "A bedroom needs some air exchange. Seal the gaps that are doing damage — the door bottom, the window frames — and leave the room able to breathe through the door when it is open, through a bathroom extractor, or through a window left on a vent position.",
          "This is where the gap advice meets the air-quality advice: a room sealed to the last millimetre, with two adults in it overnight, will build up carbon dioxide and feel stuffy by morning. The goal is a room that holds its cold air better, not a room that holds its air entirely.",
          "The practical compromise is a brush strip on the door (which still passes some air) rather than a full perimeter seal, and no sealant along the whole door frame.",
        ],
      },
      {
        heading: "What this does to the running cost",
        paragraphs: [
          "A room that loses less air reaches its setpoint sooner and stays there longer, so the compressor cycles off for longer stretches. That is the saving, and it compounds — every night, for the life of the installation.",
          "It also changes what a bigger unit would buy. If the room never gets cold because the cold air is leaving, a 1.5 HP unit in place of a 1.0 HP one is a bigger pump pushing into the same leak. Fix the opening first and the existing unit is often suddenly adequate.",
          "The same logic applies to the west-facing room problem: the glass and the wall are doing the damage, and the machine is downstream of it.",
        ],
      },
      {
        heading: "Where our part ends",
        paragraphs: [
          "We do not supply or install door sweeps, weatherstrip or window brush piles, and there is no row for it on our price list — it is a hardware-shop purchase and a household job, and it would be dishonest to bill it as air-cond work.",
          "What we do is check the obvious openings while we are there for a service, and tell you what we felt. That is worth doing in the same visit: a room diagnosed with a door gap needs no parts from us, and it is better to hear it from the person who has just measured the airflow.",
          "If the gap is between the unit and the wall, or the trunking is not sealed, that is our work — it comes with the installation. If the gap is in the building itself, it is a conversation with your landlord or your contractor.",
        ],
      },
    ],
    ms: [
      {
        heading: "Aircond menyejukkan udara, dan udara itu pergi",
        paragraphs: [
          "Unit split tiada pengambilan udara segar dan tiada saluran ke seluruh rumah. Ia mengambil udara dari bilik, menyejukkannya, dan meletakkannya semula ke bilik yang sama. Jika bilik itu kehilangan udara melalui celah, mesin sedang menyejukkan udara yang sedang keluar.",
          "Itulah penjelasan penuh bagi aduan biasa: dua bilik tidur sama saiz, unit 1.0 HP yang sama dalam setiap satu, titik set yang sama, dan satu selesa manakala satu lagi tidak pernah cukup sejuk. Mesin bukan pemboleh ubahnya; selubung bangunan itu.",
          "Ia juga menjelaskan separuh kedua masalah — kelembapan. Setiap meter padu udara luar yang bocor masuk membawa air bersamanya, dan gegelung perlu mengkondensasi air itu keluar sebelum bilik terasa sejuk. Bilik bocor bukan sekadar kehilangan udara sejuk; ia mengimport kerja.",
        ],
      },
      {
        heading: "Dua celah melakukan sebahagian besar kerosakan",
        paragraphs: [
          "Celah di bawah pintu, terutamanya pada pintu bilik tidur dengan kelegaan 1–2 cm untuk kemasan lantai. Itu bukaan selebar 90 cm dan sedalam 1.5 cm — kira-kira 135 cm² kawasan terbuka — dan ia sering bukaan tidak terkawal terbesar dalam bilik.",
          "Celah di sekeliling bingkai tingkap dan trek gelangsar, terutamanya pada tingkap aluminium lama di mana berus penutupnya sudah haus. Pada hari berangin di situlah bilik paling terasa, dan pada hari hujan di situlah kelembapan masuk.",
          "Kedua-duanya murah untuk diuji. Pada hari tenang, dengan aircond dimatikan dan bilik gelap, lampu suluh di satu sisi celah menunjukkan cahaya di sisi lain. Belakang tangan yang lembap pada celah merasakan draf jauh lebih baik daripada tangan kering.",
        ],
        table: {
          head: ["Bukaannya", "Cara mengujinya", "Pembaikan biasa", "Nilaiannya"],
          rows: [
            ["Di bawah pintu bilik tidur", "Lampu suluh di satu sisi, cari cahaya; atau tisu pada celah", "Jalur berus atau penyapu pintu automatik, dari kedai perkakasan", "Sering keuntungan terbesar dalam bilik tidur"],
            ["Sekeliling bingkai tingkap", "Belakang tangan lembap pada hari berangin", "Pita cuaca buih atau getah pada celah", "Ketara di tingkat berangin, dan pada musim hujan"],
            ["Trek tingkap gelangsar", "Lihat berus penutup; jika rata, sudah haus", "Penggantian jalur berus", "Mengurangkan draf dan kemasukan hujan"],
            ["Celah antara unit dan dinding", "Lihat di belakang unit dalaman selepas pemasangan", "Trunking dan pengedap, dibuat semasa pemasangan", "Menghalang udara dinding panas masuk di belakang gegelung"],
            ["Pintu akses siling", "Ujian tisu di tepinya pada petang panas", "Pita buih dan selak yang menutup betul", "Penting dalam bilik di bawah bumbung panas"],
          ],
        },
      },
      {
        heading: "Mengapa celah pintu yang perlu dibaiki dahulu",
        paragraphs: [
          "Kerana di situlah udara sejuk berkumpul dan keluar. Udara sejuk lebih tumpat, jadi ia mendap di paras lantai dan mencari bukaan terendah — iaitu yang di bawah pintu — dan mengalir keluar ke koridor.",
          "Dalam bilik tidur dengan bilik mandi bersambung, celah pintu juga menghubungkan bilik itu dengan ruang yang biasanya lebih hangat dan lembap. Jalur berus di situ melakukan dua kerja sekali gus: menahan udara sejuk di dalam dan kelembapan bilik mandi di luar.",
          "Dan ia pembaikan termurah dalam senarai. Jalur berus ialah barang kedai perkakasan dan kerja sepuluh minit; wang yang sama dibelanjakan pada aircond lebih besar akan dibelanjakan pada mesin yang berlawan dengan kebocoran yang sama.",
        ],
      },
      {
        heading: "Jangan tutup semuanya",
        paragraphs: [
          "Bilik tidur perlukan sedikit pertukaran udara. Tutup celah yang merosakkan — bawah pintu, bingkai tingkap — dan biarkan bilik bernafas melalui pintu apabila terbuka, melalui penyedut bilik mandi, atau melalui tingkap pada kedudukan pengalihudaraan.",
          "Di sinilah nasihat celah bertemu nasihat kualiti udara: bilik yang ditutup hingga milimeter terakhir, dengan dua orang dewasa di dalamnya semalaman, akan mengumpul karbon dioksida dan terasa hapak menjelang pagi. Matlamatnya ialah bilik yang menahan udara sejuknya lebih baik, bukan bilik yang menahan udaranya sepenuhnya.",
          "Kompromi praktikalnya ialah jalur berus pada pintu (yang masih melalukan sedikit udara) dan bukan pengedap penuh seluruh perimeter, dan tiada pengedap di sepanjang seluruh bingkai pintu.",
        ],
      },
      {
        heading: "Apa kesannya pada kos operasi",
        paragraphs: [
          "Bilik yang kehilangan kurang udara mencapai titik setnya lebih awal dan kekal di situ lebih lama, jadi kompressor berhenti untuk tempoh lebih panjang. Itulah penjimatannya, dan ia berulang — setiap malam, sepanjang hayat pemasangan.",
          "Ia juga mengubah apa yang akan dibeli oleh unit lebih besar. Jika bilik tidak pernah sejuk kerana udara sejuknya keluar, unit 1.5 HP menggantikan 1.0 HP ialah pam lebih besar menolak ke dalam kebocoran yang sama. Baiki bukaannya dahulu dan unit sedia ada sering tiba-tiba memadai.",
          "Logik yang sama berlaku pada masalah bilik menghadap barat: kaca dan dinding yang merosakkan, dan mesin berada di hilirnya.",
        ],
      },
      {
        heading: "Di mana bahagian kami berakhir",
        paragraphs: [
          "Kami tidak membekal atau memasang penyapu pintu, pita cuaca atau berus tingkap, dan tiada baris untuknya dalam senarai harga kami — ia pembelian kedai perkakasan dan kerja isi rumah, dan tidak jujur untuk dibilkan sebagai kerja aircond.",
          "Apa yang kami lakukan ialah memeriksa bukaan yang jelas semasa kami di situ untuk servis, dan memberitahu anda apa yang kami rasa. Itu wajar dilakukan dalam lawatan yang sama: bilik yang didiagnosis dengan celah pintu tidak perlukan bahagian daripada kami, dan lebih baik mendengarnya daripada orang yang baru mengukur aliran udaranya.",
          "Jika celahnya antara unit dan dinding, atau trunking tidak dikedapkan, itu kerja kami — ia datang dengan pemasangan. Jika celahnya dalam bangunan itu sendiri, itu perbualan dengan tuan rumah atau kontraktor anda.",
        ],
      },
    ],
    zh: [
      {
        heading: "空调降的是空气的温，而空气会走",
        paragraphs: [
          "分体机没有新风入口，也没有通到屋里别处的风管。它从房间里取风、降温、再送回同一个房间。如果这个房间在漏风，机器降的是正要离开的空气的温。",
          "这就是那个经典抱怨的全部解释：两个一样大的卧室，各一台一样的 1.0 匹，设定一样，一个舒服，另一个永远差一点。变量不是机器，是围护结构。",
          "它也解释了问题的另一半 —— 湿。每漏进来一立方米室外空气，就带进来一份水，盘管得先把这份水凝出来，房间才觉得凉。漏风的房间不只是漏冷气，它是在进口活儿。",
        ],
      },
      {
        heading: "两个缝干掉了大部分坏事",
        paragraphs: [
          "门底那道缝，尤其是卧室门为了地面材料留的 1–2 cm。90 cm 宽、1.5 cm 深 —— 大约 135 cm² 的开口 —— 常常是房间里最大的不受控开口。",
          "窗框四周和推拉轨道那道缝，老铝合金窗尤其明显，刷条磨平之后就是一条通路。起风的日子房间最明显，下雨的日子潮气就是从那儿来。",
          "两个都很好测。没有风的日子，关掉空调、房间弄暗，一边拿手电照缝，另一边看得见光。用潮湿的手背贴在缝上，比干手清楚得多。",
        ],
        table: {
          head: ["开口位置", "怎么测", "常见做法", "值多少"],
          rows: [
            ["卧室门底下", "一边照手电看另一边有没有光；或者拿纸巾贴在缝上", "五金店买的门底刷条或自动门底条", "往往是卧室里最大的一笔"],
            ["窗框四周", "起风天用潮的手背去感觉", "缝里贴泡棉或橡胶密封条", "风大的楼层明显，雨季更明显"],
            ["推拉窗轨道", "看刷条；平了就是磨没了", "换刷条", "挡风也挡雨"],
            ["机器和墙之间", "装好后看室内机背后", "线槽加密封胶，安装时做", "挡住热墙的空气从盘管背后进来"],
            ["吊顶检修口", "热天的下午用纸巾在边上试", "泡棉胶带，加一个能关严的卡扣", "热屋顶下面的房间很要紧"],
          ],
        },
      },
      {
        heading: "为什么先修门缝",
        paragraphs: [
          "因为冷空气在那儿积、在那儿走。冷空气更重，沉在地面高度，找最低的开口 —— 就是门底那道 —— 然后流到走廊去。",
          "带卫生间的卧室，门缝还把房间连到一个通常更暖更潮的空间。那儿加一条刷条一次干两件事：把冷气留在里面，把卫生间的潮气挡在外面。",
          "而且它是这张单子上最便宜的。刷条是五金店的货、十分钟的活；同样的钱花在一台更大的空调上，买到的是一台跟同一个漏洞对着干的机器。",
        ],
      },
      {
        heading: "但不要什么都封",
        paragraphs: [
          "卧室需要一点空气交换。封掉在害事的缝 —— 门底、窗框 —— 同时让房间还能通过开着门、卫生间的排风扇、或者开在通风位的窗透气。",
          "这里缝的建议跟空气质量的建议碰上了：一个封到最后一毫米、里面睡两个大人的房间，到早上二氧化碳会积起来、人会觉得闷。目标是让房间更留得住冷气，不是把空气全留在里面。",
          "实用的折中是门底用刷条（它仍然过一点风），而不是整个门框一圈密封；也不是沿着门框打一条密封胶。",
        ],
      },
      {
        heading: "这对运行成本意味着什么",
        paragraphs: [
          "漏得少的房间更早到设定温度、待得更久，压缩机停的时段更长。省的就是这个，而且它是复利 —— 每一晚，整个安装寿命里。",
          "它也改变了「换大机器」能买到什么。房间不冷的原因是冷气在往外走，那么 1.5 匹换 1.0 匹，只是把更大的泵往同一个漏洞里推。先把开口修好，原来那台往往忽然就够用了。",
          "西晒房的逻辑一样：玻璃和墙在害事，机器在它们下游。",
        ],
      },
      {
        heading: "我们的部分到哪儿为止",
        paragraphs: [
          "我们不供应也不安装门底条、密封条、窗刷条，价目上也没有这一行 —— 那是五金店的采购、家里的活，把它当成空调工程开单是不诚实的。",
          "我们做的是：上门保养的时候顺便看一下明显的开口，把感觉到的情况告诉您。这值得在同一次上门里做：一个被查出有门缝的房间不需要我们提供任何零件，而且这话由刚测过风量的人来说更可信。",
          "如果缝在机器和墙之间，或者线槽没封严，那是我们的活 —— 安装时就该做好。如果缝在建筑本身，那是跟房东或者您的承包商谈的事。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why is my bedroom colder than the one next door with the same unit?",
        answer:
          "Usually air leakage, not the machine. The gap under the door and around the window frames is where cold air leaves and humid air enters; the unit next door is doing the same work against a tighter room.",
      },
      {
        question: "How do I find the draughts?",
        answer:
          "On a still day, with the air-cond off and the room dark, hold a torch at the edge of the door and window frames and look for light on the other side. A damp back of the hand feels a draught better than a dry one.",
      },
      {
        question: "Will sealing the door make the room stuffy?",
        answer:
          "A full perimeter seal can — carbon dioxide builds up overnight and the room feels stale. A brush strip at the door bottom still lets some air pass, which is the usual compromise.",
      },
      {
        question: "Do you install door or window seals?",
        answer:
          "No. They are hardware-shop items and a household job, and there is no row for them on our price list. What we will do is check the obvious openings during a service and tell you what we found.",
      },
      {
        question: "Should I buy a bigger air-cond instead?",
        answer:
          "Not before fixing the opening. If cold air is leaving through a gap, a bigger unit pushes more into the same leak; the existing unit is often adequate once the room holds its air.",
      },
    ],
    ms: [
      {
        question: "Mengapa bilik tidur saya lebih sejuk daripada bilik sebelah dengan unit sama?",
        answer:
          "Biasanya kebocoran udara, bukan mesin. Celah di bawah pintu dan sekeliling bingkai tingkap ialah tempat udara sejuk keluar dan udara lembap masuk; unit sebelah melakukan kerja yang sama terhadap bilik yang lebih ketat.",
      },
      {
        question: "Bagaimana saya mencari draf?",
        answer:
          "Pada hari tenang, dengan aircond dimatikan dan bilik gelap, pegang lampu suluh di tepi bingkai pintu dan tingkap dan cari cahaya di sisi lain. Belakang tangan lembap merasakan draf lebih baik daripada tangan kering.",
      },
      {
        question: "Adakah mengedap pintu menjadikan bilik hapak?",
        answer:
          "Pengedap seluruh perimeter boleh — karbon dioksida terkumpul semalaman dan bilik terasa basi. Jalur berus di bawah pintu masih melalukan sedikit udara, dan itulah kompromi biasa.",
      },
      {
        question: "Adakah anda memasang pengedap pintu atau tingkap?",
        answer:
          "Tidak. Ia barang kedai perkakasan dan kerja isi rumah, dan tiada baris untuknya dalam senarai harga kami. Apa yang kami lakukan ialah memeriksa bukaan jelas semasa servis dan memberitahu anda apa yang kami jumpa.",
      },
      {
        question: "Patutkah saya beli aircond lebih besar sebagai gantinya?",
        answer:
          "Bukan sebelum membaiki bukaannya. Jika udara sejuk keluar melalui celah, unit lebih besar menolak lebih banyak ke dalam kebocoran yang sama; unit sedia ada sering memadai setelah bilik menahan udaranya.",
      },
    ],
    zh: [
      {
        question: "同样的机器，我的卧室为什么比隔壁那间冷？",
        answer:
          "通常是漏风，不是机器。门底和窗框是冷气出去、潮气进来的地方；隔壁那台在同样干活，只是房间更「严实」。",
      },
      {
        question: "怎么找漏风的地方？",
        answer:
          "没有风的日子、关掉空调、房间弄暗，拿手电贴在门框和窗框边上照，看另一边有没有光。潮的手背比干手更能感觉到风。",
      },
      {
        question: "把门封起来房间会不会闷？",
        answer:
          "整圈封会 —— 一晚下来二氧化碳积起来，房间发闷。门底刷条仍然过一点风，这是常用的折中。",
      },
      {
        question: "你们装门窗密封条吗？",
        answer:
          "不装。那是五金店的货、家里的活，价目上没有这一行。我们做的是保养时顺便看看明显的开口，把看到的情况告诉您。",
      },
      {
        question: "那我该换一台更大的空调吗？",
        answer:
          "先修开口再说。冷气正在从缝里走，更大的机器只是往同一个漏洞里多推一点；房间一旦留得住空气，原来那台往往够用。",
      },
    ],
  },
  related: {
    services: ["servicing", "installation"],
    problems: ["notCooling", "highBill"],
    posts: ["aircond-in-a-sealed-room", "west-facing-room-aircond", "reduce-aircond-electricity-bill"],
  },
};

export default post;
