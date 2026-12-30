import type { BlogPost } from "@/lib/content/types";

/**
 * Guide — ventilation, not temperature.
 *
 * The bedroom sealed with towels under the door to "keep the cold in" is the
 * one arrangement this site can point at plainly: a split unit recirculates and
 * cannot bring fresh air, so the room needs one gap that is not the drain.
 */
const post: BlogPost = {
  slug: "aircond-in-a-sealed-room",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Sleeping with the door shut: what a sealed room does to the air",
    ms: "Tidur dengan pintu tertutup: apa yang bilik tertutup lakukan pada udara",
    zh: "关着门睡觉：一个封死的房间会对空气做什么",
  },
  excerpt: {
    en: "A split unit recirculates room air and has no fresh-air intake, so a bedroom sealed to keep the cold in keeps everything else in too. It is not the temperature that suffers first — it is the air.",
    ms: "Unit split mengedar semula udara bilik dan tiada pengambilan udara segar, jadi bilik tidur yang dimeterai untuk menahan sejuk turut menahan segala-galanya. Bukan suhu yang mula-mula terjejas — udaranya.",
    zh: "分体机只循环室内空气，没有新风入口，所以为了「保住冷气」而封死的卧室，把别的东西也一起封住了。最先受影响的不是温度 —— 是空气。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-in-a-sealed-room.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A closed bedroom door seen from inside at night with a towel pushed against the gap underneath and an air-conditioner running above",
      ms: "Pintu bilik tidur tertutup dilihat dari dalam pada waktu malam dengan tuala ditolak pada celah di bawahnya dan penghawa dingin beroperasi di atas",
      zh: "夜里从房间里看一扇关着的卧室门，门下缝隙塞着一条毛巾，上方空调在运转",
    },
  },
  body: {
    en: [
      {
        heading: "The unit cannot bring air in, only move it around",
        paragraphs: [
          "A split air-conditioner takes the air already in the room, cools it and puts it back. There is no fresh-air duct, no damper and no filter that admits outside air — the only thing that leaves the room through the machine is condensate, down the drain.",
          "So when a bedroom is sealed — door shut, window shut, a towel along the bottom of the door to stop the cold escaping — nothing is being refreshed. Two people breathing in a closed room for eight hours raise the carbon dioxide steadily, and the humidity rises with it because the machine is only removing what condenses on its coil.",
          "The room feels stuffy by morning for exactly that reason. It is not the air-cond malfunctioning; it is a ventilation problem that the air-cond has no way to solve.",
        ],
      },
      {
        heading: "What actually builds up overnight",
        paragraphs: [
          "Carbon dioxide is the easiest thing to measure and the most reliable sign. Outdoor air sits around 400–450 parts per million; a closed bedroom with two adults asleep will pass 1,000 ppm within a few hours and keep climbing, and 1,000 is the level most ventilation guidance treats as the point where a room needs fresh air.",
          "Humidity rises too, because breathing adds water vapour. The unit removes some of it — that is what the drain is for — but the fraction it removes depends on how cold the coil runs and how much air crosses it, which is why a bedroom can feel clammy at 25 °C with the machine running.",
          "Odours and volatile compounds accumulate as well, from bedding, paint, furniture and the occupants. None of it is dangerous in a domestic bedroom for one night; all of it is why a sealed room feels worse than the number on the remote suggests.",
        ],
      },
      {
        heading: "Why the towel under the door is the wrong instinct",
        paragraphs: [
          "The towel is there to stop cold air leaking out, and it does that. It also stops the only path the room had for replacement air — and in a room with no other opening, the machine's return is now pulling against a sealed box.",
          "A sealed room also loads the machine slightly differently: as the pressure equalises through whatever small gaps remain, the unit can end up pulling air through the bathroom or the corridor, which is not where you want bedroom air coming from.",
          "The gap under a normal interior door is not a design flaw. It is the ventilation path for a room that has a door and a window, and blocking it trades a small cooling loss for a measurable air-quality loss.",
        ],
        table: {
          head: ["What you do", "What it costs you", "What to do instead"],
          rows: [
            ["Towel along the bottom of the door", "The room's only make-up air path, in many flats", "Leave the gap; close the door properly and let it breathe"],
            ["All windows shut, door shut", "CO₂ climbing past 1,000 ppm overnight", "Leave a window on the latch, or a vent open a finger's width"],
            ["Bathroom extractor left running", "Pulls air (and cooled air) out of the flat", "Run it after showers, not all night"],
            ["Sealing the room to 'keep the cold in'", "Stale, humid air and a machine working harder", "Set 24–25 °C and ventilate; the cold is not the scarce thing"],
            ["Air purifier instead of ventilation", "Filters particles, adds no oxygen, removes no CO₂", "Useful in haze; still open something"],
          ],
        },
      },
      {
        heading: "What a bad night actually looks like",
        paragraphs: [
          "The usual description is a headache or a heavy head on waking, a dry throat, and a room that smells used. Those are consistent with a warm, humid, high-CO₂ room — and they are also consistent with a dozen other things, so this is a page about ventilation, not a diagnosis.",
          "The check is cheap: leave the door ajar or the window on the latch for three nights and see whether the mornings feel different. If they do, the room was the problem, and no service or gas top-up would have changed it.",
          "If headaches persist regardless, that is a doctor's question and not an air-cond one. The honest boundary matters here, because it is easy to sell a wash to somebody who needs a window open or a GP.",
        ],
      },
      {
        heading: "The arrangement that actually works",
        paragraphs: [
          "A setpoint of 24–25 °C, the fan on auto or a comfortable speed, and one opening that is not the door gap — a window on the latch, a louvre window, or a small vent. The cooling loss from a finger's width of opening is small; the air-quality gain is not.",
          "A ceiling fan on low does more for comfort than dropping the setpoint, and it does it without sealing anything. Moving air across skin is what makes 25 °C feel like a bedroom rather than a waiting room.",
          "If the room has no opening other than the door — a converted store room, an internal bedroom — then the door gap is the ventilation, and it should not be blocked. That is worth knowing before the towels come out.",
        ],
      },
      {
        heading: "Where the machine still matters",
        paragraphs: [
          "A clean filter and a clean coil keep the airflow up, and airflow is what makes a room feel fresh even when the air is recirculated. A matted coil at the same setpoint moves less air, removes less moisture and leaves the room stuffier — which gets blamed on the room being sealed.",
          "The drain matters too: the water leaving the room is the humidity leaving the room, and a blocked drain means the moisture stays. If the tray is overflowing, the room is getting wetter, not drier.",
          "Beyond that, ventilation is the fix, and it is free. A service at RM 120–170 keeps the machine doing its half properly; the other half is a window, and no invoice covers that.",
        ],
      },
    ],
    ms: [
      {
        heading: "Unit tidak boleh membawa udara masuk, hanya mengedarnya",
        paragraphs: [
          "Penghawa dingin split mengambil udara yang sudah ada di bilik, menyejukkannya dan memasukkannya semula. Tiada saluran udara segar, tiada damper dan tiada penapis yang menerima udara luar — satu-satunya yang keluar dari bilik melalui mesin ialah kondensat, melalui saliran.",
          "Jadi apabila bilik tidur dimeterai — pintu tertutup, tingkap tertutup, tuala di sepanjang bawah pintu untuk menahan sejuk keluar — tiada apa disegarkan. Dua orang bernafas dalam bilik tertutup selama lapan jam menaikkan karbon dioksida dengan mantap, dan kelembapan naik bersamanya kerana mesin hanya membuang apa yang terkondensasi pada gegelungnya.",
          "Bilik terasa hapak menjelang pagi kerana sebab itu. Ia bukan aircond rosak; ia masalah pengudaraan yang aircond tiada cara menyelesaikannya.",
        ],
      },
      {
        heading: "Apa yang sebenarnya terkumpul semalaman",
        paragraphs: [
          "Karbon dioksida ialah perkara paling mudah diukur dan tanda paling boleh dipercayai. Udara luar sekitar 400–450 bahagian per juta; bilik tidur tertutup dengan dua orang dewasa tidur akan melepasi 1,000 ppm dalam beberapa jam dan terus naik, dan 1,000 ialah tahap yang dianggap oleh kebanyakan panduan pengudaraan sebagai titik bilik memerlukan udara segar.",
          "Kelembapan juga naik, kerana bernafas menambah wap air. Unit membuang sebahagiannya — itulah gunanya saliran — tetapi berapa bahagian bergantung pada betapa sejuk gegelung berjalan dan berapa banyak udara melaluinya, sebab itulah bilik tidur boleh terasa melekit pada 25 °C dengan mesin menyala.",
          "Bau dan sebatian meruap juga terkumpul, daripada cadar, cat, perabot dan penghuni. Tiada satu pun berbahaya di bilik tidur domestik untuk satu malam; semuanya sebabnya bilik tertutup terasa lebih teruk daripada angka pada alat kawalan.",
        ],
      },
      {
        heading: "Mengapa tuala di bawah pintu ialah naluri yang salah",
        paragraphs: [
          "Tuala itu ada untuk menahan udara sejuk bocor keluar, dan ia melakukannya. Ia juga menahan satu-satunya laluan bilik untuk udara ganti — dan dalam bilik tanpa bukaan lain, aliran kembali mesin kini menarik terhadap kotak tertutup.",
          "Bilik tertutup juga membebankan mesin sedikit berbeza: apabila tekanan menyamai melalui celah kecil yang tinggal, unit boleh berakhir menarik udara melalui bilik mandi atau koridor, yang bukan tempat anda mahu udara bilik tidur datang.",
          "Celah di bawah pintu dalaman biasa bukan kecacatan reka bentuk. Ia laluan pengudaraan untuk bilik yang ada pintu dan tingkap, dan menyekatnya menukar sedikit kehilangan penyejukan dengan kehilangan kualiti udara yang boleh diukur.",
        ],
        table: {
          head: ["Apa yang anda buat", "Apa yang anda rugi", "Apa yang patut dibuat"],
          rows: [
            ["Tuala di sepanjang bawah pintu", "Satu-satunya laluan udara ganti bilik, di banyak flat", "Biarkan celahnya; tutup pintu dengan betul dan biarkan ia bernafas"],
            ["Semua tingkap tertutup, pintu tertutup", "CO₂ naik melepasi 1,000 ppm semalaman", "Biarkan tingkap pada selak, atau bolong terbuka selebar jari"],
            ["Penyedut bilik mandi dibiarkan menyala", "Menarik udara (dan udara sejuk) keluar dari flat", "Jalankan selepas mandi, bukan sepanjang malam"],
            ["Memeterai bilik untuk 'menahan sejuk'", "Udara hapak dan lembap serta mesin bekerja lebih keras", "Tetapkan 24–25 °C dan berudara; sejuk bukan perkara yang sukar"],
            ["Pembersih udara menggantikan pengudaraan", "Menapis zarah, tidak menambah oksigen, tidak membuang CO₂", "Berguna semasa jerebu; tetap buka sesuatu"],
          ],
        },
      },
      {
        heading: "Rupa malam yang buruk",
        paragraphs: [
          "Gambaran biasa ialah sakit kepala atau kepala berat apabila bangun, tekak kering, dan bilik berbau digunakan. Itu konsisten dengan bilik panas, lembap dan CO₂ tinggi — dan juga konsisten dengan selusin perkara lain, jadi ini halaman tentang pengudaraan, bukan diagnosis.",
          "Pemeriksaannya murah: biarkan pintu ternganga atau tingkap pada selak selama tiga malam dan lihat sama ada pagi terasa berbeza. Jika ya, bilik itu masalahnya, dan tiada servis atau tambahan gas akan mengubahnya.",
          "Jika sakit kepala berterusan tanpa mengira, itu soalan doktor dan bukan soalan aircond. Sempadan jujur penting di sini, kerana mudah menjual cucian kepada orang yang perlukan tingkap terbuka atau doktor.",
        ],
      },
      {
        heading: "Susunan yang benar-benar berkesan",
        paragraphs: [
          "Titik set 24–25 °C, kipas pada auto atau kelajuan selesa, dan satu bukaan yang bukan celah pintu — tingkap pada selak, tingkap louvre, atau bolong kecil. Kehilangan penyejukan daripada bukaan selebar jari itu kecil; keuntungan kualiti udara tidak.",
          "Kipas siling pada kelajuan rendah melakukan lebih untuk keselesaan daripada menurunkan titik set, dan ia melakukannya tanpa memeterai apa-apa. Udara bergerak merentasi kulit ialah apa yang menjadikan 25 °C terasa seperti bilik tidur dan bukan bilik menunggu.",
          "Jika bilik tiada bukaan selain pintu — bilik stor yang diubah, bilik tidur dalaman — maka celah pintu itulah pengudaraannya, dan ia tidak wajar disekat. Itu wajar diketahui sebelum tuala dikeluarkan.",
        ],
      },
      {
        heading: "Di mana mesin masih penting",
        paragraphs: [
          "Penapis bersih dan gegelung bersih mengekalkan aliran udara, dan aliran udara ialah apa yang membuat bilik terasa segar walaupun udaranya diedar semula. Gegelung berlapis pada titik set yang sama menggerakkan kurang udara, membuang kurang kelembapan dan meninggalkan bilik lebih hapak — yang kemudian disalahkan pada bilik yang dimeterai.",
          "Saliran juga penting: air yang keluar dari bilik ialah kelembapan yang keluar dari bilik, dan saliran tersumbat bermakna kelembapan kekal. Jika dulang melimpah, bilik semakin basah, bukan semakin kering.",
          "Selain itu, pengudaraan ialah pembaikannya, dan ia percuma. Servis RM 120–170 memastikan mesin melakukan separuhnya dengan betul; separuh lagi ialah tingkap, dan tiada invois meliputi itu.",
        ],
      },
    ],
    zh: [
      {
        heading: "机器进不了新风，只能把空气搬来搬去",
        paragraphs: [
          "分体空调取的是房间里已有的空气，降温，再送回去。没有新风管、没有风阀、也没有哪层滤网放外面的空气进来 —— 从机器离开房间的只有冷凝水，走排水管。",
          "所以当卧室被封起来 —— 关门、关窗、门下塞一条毛巾不让冷气跑掉 —— 什么都不会被换新。两个人在封闭房间里呼吸八小时，二氧化碳一路往上走，湿度也跟着涨，因为机器只拿掉在它盘管上凝出来的那部分水。",
          "早上房间发闷，恰恰是这个原因。不是空调坏了，是一个空调根本没办法解决的通风问题。",
        ],
      },
      {
        heading: "一夜之间到底积了什么",
        paragraphs: [
          "二氧化碳最好测、也最能说明问题。室外空气大约 400–450 ppm；封闭卧室里两个成年人睡着，几个小时就会越过 1,000 ppm 并继续爬，而 1,000 是多数通风指引认定「这个房间需要新风」的水平。",
          "湿度也在涨，因为呼吸在加水汽。机器会拿走一部分 —— 排水管就是干这个的 —— 但拿走多少取决于盘管跑得多冷、多少空气穿过它；这就是为什么机器开着、25 °C 的卧室仍然会黏。",
          "味道和挥发性物质也在累积，来自床品、涂料、家具和人。在一个家用卧室里过一夜，没有一样是危险的；但它们加起来，就是为什么封闭房间感觉比遥控器上的数字更糟。",
        ],
      },
      {
        heading: "为什么门下那条毛巾是错的本能",
        paragraphs: [
          "毛巾是为了不让冷气漏出去，它确实办到了。它同时也堵住了房间唯一的补风路径 —— 在没有别的开口的房间里，机器的回风现在是在跟一个封死的盒子拔河。",
          "封闭的房间对机器还有另一种影响：当压力只能从剩下的小缝里平衡时，机器可能从卫生间或走廊抽气，而那不是您希望卧室空气来的地方。",
          "普通内门底下的那条缝不是设计缺陷。那是「有门有窗的房间」的通风路径；堵上它，是用一点点冷量损失换一笔可以量出来的空气质量损失。",
        ],
        table: {
          head: ["您做的事", "付出了什么", "该怎么做"],
          rows: [
            ["门下塞毛巾", "很多公寓里，房间唯一的补风路径", "留着那条缝；把门关好，让它透气"],
            ["窗全关、门全关", "一夜下来 CO₂ 越过 1,000 ppm", "窗户留个缝，或者通风口开一指宽"],
            ["卫生间排风扇整夜开", "把空气（和冷气）往屋外抽", "洗澡后开，不要整夜"],
            ["为了「保住冷气」把房间封死", "空气闷、湿度高，机器更费劲", "设 24–25 °C 并通风；冷气不是稀缺品"],
            ["用空气净化器代替通风", "过滤颗粒，不补氧、不去 CO₂", "雾霾天有用；但还是要开点缝"],
          ],
        },
      },
      {
        heading: "一个糟糕的夜晚长什么样",
        paragraphs: [
          "常见的描述是醒来头痛或者头沉、喉咙干、房间有「用过的」味道。这些和一间热、潮、CO₂ 高的房间是吻合的 —— 也和另外十几种情况吻合，所以这一页讲通风，不做诊断。",
          "验证很便宜：连着三晚把门留条缝或者窗留个扣，看看早上是不是不一样。如果不一样，问题在房间，任何保养或者加冷媒都不会改变它。",
          "如果头痛怎么都好不了，那是医生的问题，不是空调的问题。这条界限在这里尤其要紧，因为向一个需要开窗或者需要看医生的人卖一次清洗，太容易了。",
        ],
      },
      {
        heading: "真正行得通的安排",
        paragraphs: [
          "设定 24–25 °C、风速自动或一个舒服的档，再加一个不是门缝的开口 —— 窗留个扣、百叶窗、或者一个小通风口。一指宽的开口带来的冷量损失很小，换来的空气质量却不然。",
          "吊扇开低档，对舒服的贡献比把设定值往下压更大，而且不用封任何东西。让空气在皮肤上流动，才是让 25 °C 像卧室而不是像候车室的原因。",
          "如果房间除了门没有别的开口 —— 改造出来的储藏间、没有外窗的内卧 —— 那么门缝就是它的通风口，不该堵。这一点值得在毛巾拿出来之前先知道。",
        ],
      },
      {
        heading: "机器仍然起作用的地方",
        paragraphs: [
          "干净的滤网和盘管保住风量，而风量正是让一个内循环房间仍然觉得清爽的原因。同样的设定值下，结毡的盘管推的空气更少、拿掉的水更少，房间更闷 —— 然后这笔账被算在「房间封太死」头上。",
          "排水也重要：离开房间的水，就是离开房间的湿气；排水堵了，湿气就留下。水盘在溢水，房间是越来越湿，不是越来越干。",
          "除此之外，解法是通风，而且免费。RM 120–170 的一次保养让机器把它那一半做好；另一半是一扇窗，那张单子没人开得出来。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Is it safe to sleep with the air-cond on and the door shut?",
        answer:
          "Yes for one night — carbon dioxide rises but not to a dangerous level in a normal bedroom. The problem is comfort and air quality, not immediate danger. Leave a window on the latch or the door ajar, and the room stops feeling stale by morning.",
      },
      {
        question: "Should I block the gap under the door to keep the room cold?",
        answer:
          "No. That gap is often the room's only make-up air path, and blocking it trades a small cooling loss for a measurable air-quality loss. Close the door properly and let it breathe.",
      },
      {
        question: "Does a split unit bring in fresh air at all?",
        answer:
          "No. It recirculates the air already in the room; the only thing leaving through the machine is condensate. Ventilation has to come from a window, a vent, or the door.",
      },
      {
        question: "Will an air purifier fix a stuffy bedroom?",
        answer:
          "It filters particles, which helps in haze, but it adds no oxygen and removes no carbon dioxide. A purifier and a closed window still leaves you breathing the same air all night.",
      },
      {
        question: "Why does the room feel damp even with the air-cond on?",
        answer:
          "Because the machine only removes the moisture that condenses on its coil, and a high fan speed or a warm setpoint removes less. A blocked drain makes it worse — the water is supposed to leave the room.",
      },
    ],
    ms: [
      {
        question: "Selamatkah tidur dengan aircond menyala dan pintu tertutup?",
        answer:
          "Selamat untuk satu malam — karbon dioksida naik tetapi tidak ke tahap berbahaya dalam bilik tidur biasa. Masalahnya keselesaan dan kualiti udara, bukan bahaya segera. Biarkan tingkap pada selak atau pintu ternganga, dan bilik berhenti terasa hapak menjelang pagi.",
      },
      {
        question: "Patutkah saya menyekat celah di bawah pintu untuk mengekalkan sejuk?",
        answer:
          "Tidak. Celah itu selalunya satu-satunya laluan udara ganti bilik, dan menyekatnya menukar sedikit kehilangan penyejukan dengan kehilangan kualiti udara yang boleh diukur. Tutup pintu dengan betul dan biarkan ia bernafas.",
      },
      {
        question: "Adakah unit split membawa masuk udara segar langsung?",
        answer:
          "Tidak. Ia mengedar semula udara yang sudah ada di bilik; satu-satunya yang keluar melalui mesin ialah kondensat. Pengudaraan mesti datang dari tingkap, bolong, atau pintu.",
      },
      {
        question: "Adakah pembersih udara membaiki bilik tidur yang hapak?",
        answer:
          "Ia menapis zarah, yang membantu semasa jerebu, tetapi ia tidak menambah oksigen dan tidak membuang karbon dioksida. Pembersih dengan tingkap tertutup masih meninggalkan anda bernafas udara yang sama sepanjang malam.",
      },
      {
        question: "Mengapa bilik terasa lembap walaupun aircond menyala?",
        answer:
          "Kerana mesin hanya membuang kelembapan yang terkondensasi pada gegelungnya, dan kelajuan kipas tinggi atau titik set panas membuang kurang. Saliran tersumbat menjadikannya lebih teruk — air itu sepatutnya keluar dari bilik.",
      },
    ],
    zh: [
      {
        question: "开着空调、关着门睡觉安全吗？",
        answer:
          "睡一晚是安全的 —— 二氧化碳会升高，但在普通卧室里不会到危险水平。问题是舒适和空气质量，不是立刻的危险。窗留个扣、或者门留条缝，早上房间就不会发闷。",
      },
      {
        question: "门下那条缝要不要堵上「保住冷气」？",
        answer:
          "不要。那条缝常常是房间唯一的补风路径；堵上它，是用一点点冷量损失换一笔可以量出来的空气质量损失。把门关好，让它透气。",
      },
      {
        question: "分体机会引进新风吗？",
        answer:
          "不会。它只循环房间里已有的空气，从机器出去的只有冷凝水。通风只能靠窗、通风口或者门。",
      },
      {
        question: "空气净化器能解决发闷的卧室吗？",
        answer:
          "它过滤颗粒，雾霾天有用，但不补氧、不去二氧化碳。净化器配一扇关着的窗，一夜下来您呼吸的还是同一批空气。",
      },
      {
        question: "空调开着，房间为什么还是潮？",
        answer:
          "因为机器只拿掉在盘管上凝出来的那部分水，风速高或者设定温度高，拿掉的就更少。排水堵了会更糟 —— 那些水本来是该离开房间的。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["badSmell", "mouldInUnit"],
    posts: ["how-an-aircond-works", "aircond-mould-prevention", "dry-mode-aircond-humidity"],
  },
};

export default post;
