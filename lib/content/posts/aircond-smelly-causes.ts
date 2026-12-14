import type { BlogPost } from "@/lib/content/types";

/**
 * Smell complaints are the second most common call after "not cold", and the
 * most common one where the customer has already tried the wrong fix.
 */
const post: BlogPost = {
  slug: "aircond-smelly-causes",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Why your air-cond smells: the sour, musty and chemical smells, explained",
    ms: "Kenapa aircond anda berbau: bau masam, hapak dan kimia, dijelaskan",
    zh: "冷气为什么会臭：酸味、霉味与化学味的原因",
  },
  excerpt: {
    en: "A musty unit is growing something, a sour one is holding water, and a chemical smell is usually something else in the house. Here is how to tell which one you have.",
    ms: "Unit hapak sedang menumbuhkan sesuatu, bau masam bermakna ada air bertakung, dan bau kimia biasanya datang dari tempat lain. Ini cara mengenal pastinya.",
    zh: "霉味代表机器里在长东西，酸味代表有积水，化学味通常来自家里其它地方。这是分辨的办法。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-smelly-causes.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Close-up of a dirty air-cond blower wheel and drain pan being cleaned",
      ms: "Gambar dekat kipas blower aircond dan dulang takungan yang kotor sedang dicuci",
      zh: "特写：正在清洗的脏污冷气风轮与接水盘",
    },
  },
  body: {
    en: [
      {
        heading: "First, name the smell — it points at the cause",
        paragraphs: [
          "A musty, damp-towel smell is microbial: mould and bacteria living on the wet surfaces inside the unit. A sour, almost vinegar smell is usually stagnant water in the drain pan or line. A sharp chemical smell is almost never the air-cond itself.",
          "If the smell appears only when the unit starts and fades after a few minutes, the growth is on the coil or the blower — the first blast of air passes over it. If it is constant, the source is in the drain or the duct.",
        ],
      },
      {
        heading: "The wet surfaces nobody cleans",
        paragraphs: [
          "Three parts stay damp for years: the blower wheel, the back of the coil, and the drain pan. Washing the filter does nothing for any of them. The blower wheel in particular collects a fine mat of dust that holds moisture like a sponge, and that mat is where the smell lives.",
          "This is why a unit can smell worse after a cheap service than before it: the casing was wiped, the filter was rinsed, and the damp mat inside was left exactly where it was.",
        ],
      },
      {
        heading: "The drain pan and the standing water",
        paragraphs: [
          "Condensate is not clean water. It carries dust, skin cells and the nutrients that feed biofilm. If the drain line has a low point, or the pan does not slope to the outlet, a shallow pool sits there between cycles and turns sour.",
          "Flushing the line with clean water and washing the pan with a mild detergent is part of a proper chemical wash. If a technician only cleans the coil and leaves the pan, the smell returns in weeks.",
        ],
      },
      {
        heading: "The smell that is not the air-cond",
        paragraphs: [
          "A sharp, sweet, solvent-like smell is usually paint, adhesive, new furniture or a cleaning product being drawn in by the unit and pushed around the room. A burning smell is electrical and means switch the unit off and call someone today.",
          "A smell that appears only in one room, with that room's unit off, is not the unit at all — check the drain from the floor above, a bathroom extractor, or a dead animal in the ceiling void.",
        ],
      },
      {
        heading: "What actually fixes it",
        paragraphs: [
          "For a musty unit: a chemical wash that includes the blower wheel and the pan, not just the coil. Most cases are solved in one visit and stay solved for a year.",
          "For a unit that smells again within weeks: the drain is not draining, or the outdoor unit is pulling in air from somewhere it should not. Both are diagnosable — neither is fixed by spraying fragrance or running the unit on fan for an hour.",
        ],
      },
      {
        heading: "Keeping it from coming back",
        paragraphs: [
          "Run the fan for fifteen minutes after switching off the cooling on a humid evening, so the coil dries before the room does. Clean the filters every three to four weeks. Do not close a room up with the unit running on a timer and the windows shut for weeks at a time.",
          "And if the unit sits in a room that is never aired — a store room, a guest room — run it for twenty minutes once a month. A machine that never runs grows the same biofilm, just more slowly.",
        ],
      },
      {
        heading: "The smell chart — match it before you book anything",
        paragraphs: [
          "People describe six different smells as musty, and two of them are not the air-cond at all. Matching what you actually smell to the surface it comes from saves a visit: a sewage smell in a bathroom-adjacent room is a floor trap, and no amount of chemical washing will change it.",
        ],
        table: {
          head: ["What it smells like", "Where it comes from", "What deals with it"],
          rows: [
            ["Damp towel, wet laundry", "Biofilm on the coil and blower wheel", "Chemical wash including the blower"],
            ["Sour milk, old socks", "Standing water in the drain pan", "Wash plus a proper drain flush"],
            ["Sewage, drain", "Floor trap, sink trap or a shared stack", "Plumbing, not the air-cond"],
            ["Sweet, solvent, faint chemical", "Possible refrigerant leak", "Leak test before anything else"],
            ["Hot plastic, burning dust", "Electrical fault or a dust-burning heater", "Switch off and stop — a real emergency"],
            ["Cigarette, cooking, traffic", "Air drawn in from outside", "Ventilation and filtration, not washing"],
          ],
        },
      },
      {
        heading: "Why the spray and the anti-bacterial button do not fix it",
        paragraphs: [
          "Every appliance shop sells a can of coil cleaner, and every remote has a dry or anti-bacterial mode. Both do something. Neither removes the layer the smell actually lives in, which is a film of biofilm and dust that has bonded to the fins and the blower blades.",
        ],
        bullets: [
          "A spray reaches the front face of the coil only; the blower wheel, where most of the smell is, is behind it.",
          "The anti-bacterial mode dries the coil. It does not dissolve the film, and on a badly fouled unit it bakes it on.",
          "A fragrance bomb hides the smell for a week and adds another layer to the same surface.",
          "Running the unit on fan for an hour helps only if the coil is already clean — otherwise it spreads the smell through the room.",
        ],
      },
    ],
    ms: [
      {
        heading: "Pertama, kenal pasti baunya — ia menunjukkan puncanya",
        paragraphs: [
          "Bau hapak seperti tuala lembap ialah mikrobial: kulat dan bakteria hidup pada permukaan basah di dalam unit. Bau masam seperti cuka biasanya air bertakung dalam dulang atau saluran. Bau kimia yang tajam hampir tidak pernah datang daripada aircond itu sendiri.",
          "Jika bau muncul hanya ketika unit dihidupkan dan hilang selepas beberapa minit, pertumbuhannya ada pada gegelung atau blower — hembusan pertama udara melaluinya. Jika bau berterusan, puncanya di saliran atau duct.",
        ],
      },
      {
        heading: "Permukaan basah yang tiada siapa cuci",
        paragraphs: [
          "Tiga bahagian kekal lembap bertahun-tahun: roda blower, belakang gegelung, dan dulang takungan. Mencuci penapis tidak menyentuh satu pun daripadanya. Roda blower khususnya mengumpul habuk halus yang menyimpan lembapan seperti span, dan di situlah bau itu tinggal.",
          "Sebab itulah unit boleh berbau lebih teruk selepas servis murah: selongsong dilap, penapis dibilas, dan lapisan lembap di dalam dibiarkan tepat di tempatnya.",
        ],
      },
      {
        heading: "Dulang takungan dan air yang bertakung",
        paragraphs: [
          "Air kondensat bukan air bersih. Ia membawa habuk, sel kulit dan nutrien yang menyuburkan biofilm. Jika saluran ada titik rendah, atau dulang tidak mencerun ke alur keluar, lopak cetek tinggal di situ antara kitaran dan menjadi masam.",
          "Mengalirkan saluran dengan air bersih dan mencuci dulang dengan detergen lembut ialah sebahagian daripada cucian kimia yang betul. Jika juruteknik hanya mencuci gegelung dan meninggalkan dulang, bau akan kembali dalam beberapa minggu.",
        ],
      },
      {
        heading: "Bau yang bukan daripada aircond",
        paragraphs: [
          "Bau tajam seperti pelarut biasanya cat, gam, perabot baharu atau bahan pencuci yang disedut unit dan diedarkan ke seluruh bilik. Bau terbakar ialah elektrik — matikan unit dan hubungi juruteknik hari itu juga.",
          "Bau yang muncul hanya dalam satu bilik, sedangkan unit bilik itu dimatikan, bukan daripada unit itu — periksa saliran dari tingkat atas, kipas ekzos bilik air, atau haiwan mati di ruang siling.",
        ],
      },
      {
        heading: "Apa yang benar-benar menyelesaikannya",
        paragraphs: [
          "Untuk unit hapak: cucian kimia yang merangkumi roda blower dan dulang, bukan gegelung sahaja. Kebanyakan kes selesai dalam satu lawatan dan kekal selesai selama setahun.",
          "Untuk unit yang berbau semula dalam beberapa minggu: saliran tidak mengalir, atau unit luar menghisap udara dari tempat yang tidak sepatutnya. Kedua-duanya boleh didiagnosis — dan tiada satu pun selesai dengan menyembur pewangi atau membiarkan kipas berjalan sejam.",
        ],
      },
      {
        heading: "Supaya ia tidak kembali",
        paragraphs: [
          "Jalankan kipas lima belas minit selepas penyejukan dimatikan pada petang lembap, supaya gegelung kering sebelum bilik kering. Cuci penapis setiap tiga hingga empat minggu. Jangan tutup bilik rapat dengan unit berjalan pada pemasa dan tingkap tertutup berminggu-minggu.",
          "Dan jika unit berada di bilik yang tidak pernah dibuka — bilik simpanan, bilik tetamu — jalankannya dua puluh minit sebulan sekali. Mesin yang tidak pernah berjalan tetap menumbuhkan biofilm yang sama, cuma lebih perlahan.",
        ],
      },
      {
        heading: "Jadual bau — padankan dahulu sebelum menempah apa-apa",
        paragraphs: [
          "Orang menyebut enam bau berbeza sebagai hapak, dan dua daripadanya bukan daripada aircond langsung. Memadankan apa yang anda hidu dengan permukaan asalnya menjimatkan satu lawatan: bau najis di bilik bersebelahan bilik air ialah perangkap lantai, dan tiada cucian kimia mengubahnya.",
        ],
        table: {
          head: ["Baunya seperti", "Dari mana asalnya", "Apa yang menyelesaikannya"],
          rows: [
            ["Tuala lembap, baju basah", "Biofilm pada gegelung dan roda blower", "Cucian kimia termasuk blower"],
            ["Susu masam, stoking lama", "Air bertakung dalam dulang saliran", "Cucian serta kumbahan saliran yang betul"],
            ["Najis, longkang", "Perangkap lantai, perangkap sinki atau paip kongsi", "Paip, bukan aircond"],
            ["Manis, pelarut, kimia samar", "Kemungkinan kebocoran refrigeran", "Ujian kebocoran sebelum apa-apa"],
            ["Plastik panas, habuk terbakar", "Kerosakan elektrik atau elemen pemanas berhabuk", "Matikan dan berhenti — kecemasan sebenar"],
            ["Rokok, masakan, jalan raya", "Udara ditarik dari luar", "Pengudaraan dan penapisan, bukan cucian"],
          ],
        },
      },
      {
        heading: "Kenapa semburan dan butang anti-bakteria tidak menyelesaikannya",
        paragraphs: [
          "Setiap kedai barangan elektrik menjual tin pencuci gegelung, dan setiap remote ada mod kering atau anti-bakteria. Kedua-duanya melakukan sesuatu. Namun tiada satu pun membuang lapisan tempat bau itu sebenarnya tinggal, iaitu filem biofilm dan habuk yang sudah melekat pada sirip dan bilah blower.",
        ],
        bullets: [
          "Semburan hanya sampai ke muka depan gegelung; roda blower, tempat kebanyakan bau berada, ada di belakangnya.",
          "Mod anti-bakteria mengeringkan gegelung. Ia tidak melarutkan filem itu, dan pada unit yang sangat kotor ia memanggangnya.",
          "Pewangi menutup bau selama seminggu dan menambah satu lagi lapisan pada permukaan yang sama.",
          "Menjalankan unit pada mod kipas selama sejam hanya membantu jika gegelung sudah bersih — jika tidak, ia menyebarkan bau ke seluruh bilik.",
        ],
      },
    ],
    zh: [
      {
        heading: "先分辨味道 —— 它指着原因",
        paragraphs: [
          "像湿毛巾的霉味是微生物：霉菌和细菌长在机内的潮湿表面上。像醋的酸味，多半是接水盘或排水管里积了死水。刺鼻的化学味，几乎从来不是冷气本身。",
          "开机才有、几分钟就散的，长在盘管或风轮上 —— 第一阵风正好扫过它。一直都有的，源头在排水或风管。",
        ],
      },
      {
        heading: "那些没人洗的潮湿表面",
        paragraphs: [
          "三个部件常年是湿的：风轮、盘管背面、接水盘。洗滤网，这三样一个都碰不到。风轮尤其会积一层细灰，像海绵一样存水 —— 味道就住在那里。",
          "所以便宜的保养做完，机器有时候比之前还臭：壳擦了、滤网冲了，里面那层湿灰原封不动。",
        ],
      },
      {
        heading: "接水盘与死水",
        paragraphs: [
          "冷凝水不是干净水。它带着灰尘、皮屑，还有喂养生膜的营养。排水管有低点，或水盘没向出水口倾斜，两轮运转之间就会积一洼浅水，很快发酸。",
          "用清水通管、用温和清洁剂洗盘，本来就是正规化学清洗的一部分。只洗盘管、不洗水盘的师傅，几周后味道就会回来。",
        ],
      },
      {
        heading: "不是冷气造成的味道",
        paragraphs: [
          "刺鼻、微甜、像溶剂的味道，通常来自油漆、胶水、新家具或清洁剂 —— 被机器吸进来再吹到全屋。烧焦味属于电气问题：立刻关机，当天找人。",
          "只有一个房间有味道、而那台的机器是关着的，那就不是它 —— 查楼上的排水、浴室抽风机，或天花板里有没有死掉的东西。",
        ],
      },
      {
        heading: "真正能解决的",
        paragraphs: [
          "霉味：做一次把风轮和接水盘一起洗到的化学清洗，不只是盘管。多数个案一次搞定，能干净一年。",
          "几周就又臭的：排水没在排，或者室外机从不该吸的地方吸气。两种都查得出来 —— 但喷香精、开风扇吹一小时，两种都治不好。",
        ],
      },
      {
        heading: "让它别再回来",
        paragraphs: [
          "潮湿的傍晚，关掉制冷后让风扇再跑十五分钟，让盘管在房间之前先干。三到四周洗一次滤网。别长期关着窗、用定时器让机器空转。",
          "机器待在从不通风的房间 —— 储藏室、客房 —— 每月开二十分钟。从不运转的机器，照样长同一层生膜，只是慢一点。",
        ],
      },
      {
        heading: "气味对照表 —— 预约之前先对号入座",
        paragraphs: [
          "大家把六种不同的气味都叫「霉味」，而其中两种根本不是冷气的问题。把您闻到的味道对上它来自的表面，可以省掉一趟上门：浴室隔壁房间的污水味来自地漏，洗多少次冷气都不会改变。",
        ],
        table: {
          head: ["闻起来像", "来自哪里", "该怎么处理"],
          rows: [
            ["湿毛巾、没晾干的衣服", "盘管与风轮上的生物膜", "含风轮的化学清洗"],
            ["酸牛奶、旧袜子", "接水盘里的积水", "清洗 + 正经疏通排水"],
            ["下水道、污水", "地漏、洗手盆存水弯或共用立管", "是管道问题，不是冷气"],
            ["甜味、溶剂味、淡淡化学味", "可能是冷媒泄漏", "先检漏，再谈其他"],
            ["塑料烧焦、灰尘烧焦", "电气故障或积尘的电加热", "立刻停机 —— 这是真的紧急"],
            ["香烟、油烟、马路味", "从外面吸进来的空气", "靠通风与过滤，不是靠洗"],
          ],
        },
      },
      {
        heading: "为什么喷罐和抗菌键治不好它",
        paragraphs: [
          "每间电器店都卖盘管清洁喷剂，每支遥控都有干燥或抗菌模式。两者都做了点什么，但都没有去掉气味真正居住的那一层 —— 已经黏在翅片和风轮叶片上的生物膜与灰尘。",
        ],
        bullets: [
          "喷剂只到盘管正面；气味主要在后面的风轮上。",
          "抗菌模式只是把盘管吹干。它不溶解那层膜，遇到很脏的机器反而是把它烤上去。",
          "香氛弹把味道盖住一星期，同时在同一个表面又加了一层。",
          "开送风一小时只有在盘管已经干净时才有用；否则它把气味吹满整个房间。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Will one chemical wash stop the smell for good?",
        answer: "Usually for a year, which is why we recommend one wash a year rather than a fragrance treatment every quarter. It comes back sooner if the drain is not draining, if the room is never aired, or if the unit is run with the windows shut for weeks — those are the three things that rebuild the film.",
      },
      {
        question: "Can I just clean the coil with vinegar or a DIY spray?",
        answer: "You can clean the filter and the accessible front of the coil, and it will help for a few weeks. What you cannot reach is the blower wheel, the back of the coil and the drain pan — and those are where a persistent smell lives. A DIY job that wets the electrics without isolating them is also the most common way people turn a smell into a repair.",
      },
      {
        question: "The smell is only in one room, and that unit is off. What is it?",
        answer: "Then it is probably not the unit. Check the drain from the floor above, a bathroom extractor that discharges into the ceiling void, a floor trap that has dried out, or standing water under a sink. If it persists with the unit switched off at the breaker, the air-cond is not the source and washing it will not help.",
      },
      {
        question: "The smell goes away after ten minutes of running. Does it still need work?",
        answer:
          "Yes. That pattern is mould on the coil drying out as the unit runs. It returns every time the unit sits wet. Cleaning the coil and the pan, then drying with the fan, breaks the cycle.",
      },
      {
        question: "Can a spray or a fragrance puck fix the smell?",
        answer:
          "For a week, at best. Fragrance covers the source and adds moisture; the biofilm underneath keeps growing. If a product claims to clean without water, ask what happens to what it loosens.",
      },
    ],
    ms: [
      {
        question: "Adakah satu cucian kimia menghilangkan bau itu selamanya?",
        answer: "Biasanya selama setahun, dan itulah sebabnya kami mencadangkan satu cucian setahun dan bukan rawatan pewangi setiap suku tahun. Ia kembali lebih awal jika saliran tidak mengalir, jika bilik tidak pernah dibuka tingkap, atau jika unit dijalankan dengan tingkap tertutup berminggu-minggu — itulah tiga perkara yang membina semula filem itu.",
      },
      {
        question: "Bolehkah saya cuci gegelung dengan cuka atau semburan DIY?",
        answer: "Anda boleh cuci penapis dan bahagian hadapan gegelung yang boleh dicapai, dan ia membantu untuk beberapa minggu. Yang tidak dapat dicapai ialah roda blower, belakang gegelung dan dulang saliran — dan di situlah bau yang berterusan tinggal. Kerja DIY yang membasahi bahagian elektrik tanpa mengasingkannya juga cara paling biasa orang menukar bau kepada pembaikan.",
      },
      {
        question: "Bau hanya di satu bilik, dan unit bilik itu dimatikan. Apa itu?",
        answer: "Maka ia mungkin bukan unit itu. Periksa saliran dari tingkat atas, pengekstrak bilik air yang melepaskan ke dalam siling, perangkap lantai yang sudah kering, atau air bertakung di bawah sinki. Jika ia kekal walaupun unit dimatikan pada pemutus, aircond bukan puncanya dan mencucinya tidak akan membantu.",
      },
      {
        question: "Bau hilang selepas sepuluh minit unit berjalan. Masih perlu kerja?",
        answer:
          "Ya. Corak itu ialah kulat pada gegelung yang mengering apabila unit berjalan. Ia kembali setiap kali unit dibiarkan basah. Membersihkan gegelung dan dulang, kemudian mengeringkan dengan kipas, memutuskan kitaran itu.",
      },
      {
        question: "Bolehkah semburan atau pewangi menyelesaikan bau itu?",
        answer:
          "Paling lama seminggu. Pewangi menutup sumber dan menambah lembapan; biofilem di bawahnya terus membesar. Jika produk mendakwa membersihkan tanpa air, tanya apa jadi kepada kotoran yang dilepaskannya.",
      },
    ],
    zh: [
      {
        question: "一次化学清洗能永久解决味道吗？",
        answer: "通常能撑一年，这也是我们建议一年洗一次、而不是每季做一次香氛的原因。若排水不畅、房间从不通风，或门窗紧闭连开数周，味道会提早回来 —— 反复长膜的就是这三件事。",
      },
      {
        question: "可以用醋或市售喷剂自己清盘管吗？",
        answer: "滤网和盘管正面可以，能顶几周。够不到的是风轮、盘管背面和接水盘 —— 而持续的气味就在那里。DIY 时没断电就把电气部位弄湿，也是把「味道」变成「维修」最常见的方式。",
      },
      {
        question: "只有一个房间有味道，而那台的机器是关着的？",
        answer: "那大概率不是它。检查楼上的排水、把废气排进天花夹层的浴室抽风机、已经干涸的地漏，或洗手盆下面的积水。如果关掉电闸后味道仍在，冷气不是源头，洗它也没用。",
      },
      {
        question: "异味开十分钟就没了，还需要处理吗？",
        answer:
          "需要。这个规律说明翅片上有霉菌，机器一跑就把它吹干。每次湿着停机它都会回来。洗翅片和接水盘，再用送风吹干，才算断了循环。",
      },
      {
        question: "喷剂或香氛能解决异味吗？",
        answer:
          "最多撑一个星期。香氛只是盖住来源，还添了湿气；里面的生物膜照长。标榜不用水就能清洗的产品，要问它松脱下来的东西最后去了哪里。",
      },
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["badSmell", "weakAirflow"],
  },
};

export default post;
