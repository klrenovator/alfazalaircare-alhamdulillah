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
    ],
  },
  related: {
    services: ["chemicalWash", "servicing"],
    problems: ["badSmell", "weakAirflow"],
  },
};

export default post;
