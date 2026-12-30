import type { BlogPost } from "@/lib/content/types";

/**
 * Energy guide — what an inverter is actually doing at 3am.
 *
 * The saving is real, but it lives in a particular place: long hours at part
 * load in a room that holds its air. Where that condition is missing, the
 * inverter never gets to do the thing it is good at.
 */
const post: BlogPost = {
  slug: "inverter-at-low-load",
  categoryKey: "energy",
  category: { en: "Energy", ms: "Tenaga", zh: "能耗" },
  title: {
    en: "What an inverter unit is doing at 3am — and the rooms where it saves nothing",
    ms: "Apa yang unit inverter lakukan pada 3 pagi — dan bilik di mana ia tidak menjimatkan apa-apa",
    zh: "凌晨三点，变频机在干什么 —— 以及那些它一分钱也省不下来的房间",
  },
  excerpt: {
    en: "An inverter slows the compressor instead of switching it off, and most of its saving happens at low load — which is exactly where a leaky room or an over-sized unit never gets to.",
    ms: "Inverter memperlahankan kompressor dan bukan mematikannya, dan sebahagian besar penjimatannya berlaku pada beban rendah — iaitu tepat di mana bilik bocor atau unit terlebih besar tidak pernah sampai.",
    zh: "变频机是把压缩机降速，而不是关掉；它省下来的钱大部分发生在低负荷 —— 而那正是漏风的房间或者过大的机器永远到不了的地方。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/inverter-at-low-load.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A quiet bedroom at night with a slim white wall-mounted air-conditioner running at low output, its louvres just open, soft light from a bedside lamp",
      ms: "Bilik tidur yang sunyi pada waktu malam dengan penghawa dingin dinding putih nipis berjalan pada output rendah, louvrenya terbuka sedikit, cahaya lembut dari lampu sisi katil",
      zh: "夜里的安静卧室，一台薄型白色壁挂空调以低输出运行，导风板只开了一点，床头灯投下柔和的光",
    },
  },
  body: {
    en: [
      {
        heading: "Two different machines wearing the same name",
        paragraphs: [
          "A conventional split has a compressor with one speed: on or off. To hold a temperature it runs until the room reaches the setpoint, stops, waits for the room to warm a degree, and starts again. Every start is a surge of current, and every stop means the room is about to drift.",
          "An inverter has a compressor it can slow down. Instead of stopping when the room reaches the setpoint, it reduces speed and holds the room there, drawing a fraction of the current. At 3am in a bedroom that is, in principle, the cheapest way to keep a room at 25 °C.",
          "That is the whole mechanism, and it is honest. The saving is not a trick of the label; it is the difference between a machine that is either off or at full output and one that can sit at 20 or 30 per cent for six hours.",
        ],
      },
      {
        heading: "Where the saving actually lives",
        paragraphs: [
          "It lives in long hours at part load. A bedroom overnight, an office through the working day, a living room through a hot afternoon — those are the conditions an inverter is designed for, because most of the time the room is already near its setpoint and the machine only needs to top up.",
          "It lives in a room that holds its air. If the cold air is leaving through a door gap and the walls are gaining heat through a west window, the unit never settles into part load — it stays near full output, which is the least efficient place for it to be.",
          "And it lives in a unit that is correctly sized. An over-sized inverter reaches the setpoint very quickly, throttles right down, and spends its life at the bottom of its range where its efficiency advantage is smallest and its control is least stable.",
        ],
        table: {
          head: ["Situation", "What the inverter does", "Does it save?"],
          rows: [
            ["Bedroom, closed, correctly sized, overnight", "Settles at low speed and holds", "Yes — this is the case it is built for"],
            ["Bedroom with a door gap and a west window", "Stays near full output all evening", "Barely; the room is the problem"],
            ["Over-sized unit in a small room", "Short bursts at minimum speed", "Less than the label suggests"],
            ["Shop or open space with the front open", "Runs flat out, continuously", "Not at all — nothing is holding the air"],
            ["Office used only four hours a day", "Long idle periods, then full output", "Modest; the run is too short to matter"],
          ],
        },
      },
      {
        heading: "The two things people get wrong about them",
        paragraphs: [
          "The first is expecting an inverter to fix a hot room. It cannot deliver more cooling than its capacity; it can only deliver it more smoothly. A room that needs 12,000 BTU and has a 9,000 BTU inverter will be warm whether the compressor modulates or not.",
          "The second is switching it off and on. An inverter is happiest running for hours; a household that switches the unit off whenever they leave the room for twenty minutes, and on again when they come back, removes most of the advantage and adds hard starts. If you are out for an hour, leave it on at a higher setpoint.",
          "What is true is the repair cost: an inverter board is RM 650–1,500 against RM 350–550 for a universal board on a conventional unit, and the diagnosis is RM 180 rather than RM 120–150. That is part of the arithmetic on a cheap unit, and it is worth knowing before the first repair rather than after.",
        ],
      },
      {
        heading: "How to tell whether yours is modulating",
        paragraphs: [
          "Listen to the outdoor unit on a quiet evening half an hour after the room has reached its setpoint. A conventional unit is either silent or at full fan noise, alternating. An inverter settles into a steady, quieter note and stays there for a long time.",
          "Then measure: air-out temperature against room temperature, with a thermometer, in the evening. An inverter at part load delivers a smaller drop — 5–7 °C rather than 8–10 — because it is deliberately cooling gently. That is not a fault; it is the machine doing the thing that makes it efficient.",
          "This matters when somebody diagnoses by feel. A technician who expects 10 °C from every unit will condemn a perfectly healthy inverter at part load, and start talking about gas.",
        ],
      },
      {
        heading: "The honest comparison for a Malaysian bedroom",
        paragraphs: [
          "Run the same bedroom both ways for a week: 25 °C on an inverter with a fan on low, then 25 °C on a conventional unit, and read the meter. That is the only comparison that includes your room, your habits and your tariff — and it is worth more than any brochure figure.",
          "As a rule, the inverter wins on comfort and on running cost where the unit runs long hours, and it loses on purchase price and on repair cost. Over ten years in a bedroom that is used every night, the running saving is usually the bigger number; over two years in a rental, it often is not.",
          "What we will not do is quote a percentage saving. The number depends on the room, the hours and the tariff, and any vendor who gives a fixed percentage before seeing the room is guessing in your favour to close a sale.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua mesin berbeza dengan nama yang sama",
        paragraphs: [
          "Split konvensional ada kompressor satu kelajuan: hidup atau mati. Untuk menahan suhu ia berjalan sehingga bilik mencapai titik set, berhenti, menunggu bilik menghangat satu darjah, dan bermula semula. Setiap permulaan ialah lonjakan arus, dan setiap berhenti bermakna bilik akan terpesong.",
          "Inverter ada kompressor yang boleh diperlahankan. Daripada berhenti apabila bilik mencapai titik set, ia mengurangkan kelajuan dan menahan bilik di situ, menarik sebahagian kecil arus. Pada 3 pagi di bilik tidur, itu pada dasarnya cara termurah mengekalkan bilik pada 25 °C.",
          "Itulah seluruh mekanismenya, dan ia jujur. Penjimatan itu bukan helah label; ia perbezaan antara mesin yang sama ada mati atau output penuh dan mesin yang boleh duduk pada 20 atau 30 peratus selama enam jam.",
        ],
      },
      {
        heading: "Di mana penjimatan itu sebenarnya berada",
        paragraphs: [
          "Ia berada dalam jam panjang pada beban separa. Bilik tidur semalaman, pejabat sepanjang hari bekerja, ruang tamu sepanjang petang panas — itulah keadaan yang inverter direka untuknya, kerana sebahagian besar masa bilik sudah hampir ke titik set dan mesin hanya perlu menambah.",
          "Ia berada dalam bilik yang menahan udaranya. Jika udara sejuk keluar melalui celah pintu dan dinding mendapat haba melalui tingkap barat, unit tidak pernah tenang pada beban separa — ia kekal hampir output penuh, iaitu tempat paling tidak cekap untuknya.",
          "Dan ia berada dalam unit yang bersaiz betul. Inverter terlebih besar mencapai titik set dengan sangat cepat, tercekik ke bawah, dan menghabiskan hayatnya di dasar julatnya, di mana kelebihan kecekapannya paling kecil dan kawalannya paling tidak stabil.",
        ],
        table: {
          head: ["Keadaan", "Apa yang inverter lakukan", "Adakah ia menjimatkan"],
          rows: [
            ["Bilik tidur, tertutup, saiz betul, semalaman", "Tenang pada kelajuan rendah dan menahan", "Ya — inilah kes yang ia dibina untuknya"],
            ["Bilik tidur dengan celah pintu dan tingkap barat", "Kekal hampir output penuh sepanjang petang", "Hampir tidak; bilik itu masalahnya"],
            ["Unit terlebih besar dalam bilik kecil", "Letusan pendek pada kelajuan minimum", "Kurang daripada yang label cadangkan"],
            ["Kedai atau ruang terbuka dengan depan terbuka", "Berjalan penuh, berterusan", "Langsung tidak — tiada yang menahan udara"],
            ["Pejabat digunakan empat jam sehari", "Tempoh melahu panjang, kemudian output penuh", "Sederhana; jangkaannya terlalu pendek untuk bermakna"],
          ],
        },
      },
      {
        heading: "Dua perkara yang orang salah faham tentangnya",
        paragraphs: [
          "Pertama, mengharapkan inverter membaiki bilik panas. Ia tidak boleh menghantar penyejukan lebih daripada kapasitinya; ia hanya boleh menghantarnya dengan lebih lancar. Bilik yang perlukan 12,000 BTU dan ada inverter 9,000 BTU akan tetap hangat sama ada kompressor bermodulasi atau tidak.",
          "Kedua, mematikannya dan menghidupkannya. Inverter paling gembira berjalan berjam-jam; isi rumah yang mematikan unit setiap kali keluar bilik dua puluh minit, dan menghidupkannya semula apabila balik, menghapuskan sebahagian besar kelebihan dan menambah permulaan berat. Jika anda keluar sejam, biarkan ia hidup pada titik set lebih tinggi.",
          "Apa yang benar ialah kos pembaikannya: papan inverter RM 650–1,500 berbanding RM 350–550 untuk papan universal pada unit konvensional, dan diagnosisnya RM 180 dan bukan RM 120–150. Itu sebahagian daripada kira-kira pada unit murah, dan wajar diketahui sebelum pembaikan pertama dan bukan selepasnya.",
        ],
      },
      {
        heading: "Cara tahu sama ada unit anda bermodulasi",
        paragraphs: [
          "Dengar unit luar pada petang sunyi setengah jam selepas bilik mencapai titik set. Unit konvensional sama ada senyap atau pada bunyi kipas penuh, berselang-seli. Inverter tenang pada nada yang lebih senyap dan stabil serta kekal di situ lama.",
          "Kemudian ukur: suhu udara keluar berbanding suhu bilik, dengan termometer, pada waktu petang. Inverter pada beban separa menghantar penurunan lebih kecil — 5–7 °C dan bukan 8–10 — kerana ia sengaja menyejukkan dengan lembut. Itu bukan kerosakan; itu mesin melakukan perkara yang menjadikannya cekap.",
          "Ini penting apabila seseorang mendiagnosis secara rasa. Juruteknik yang mengharapkan 10 °C daripada setiap unit akan menghukum inverter yang sihat pada beban separa, dan mula bercakap tentang gas.",
        ],
      },
      {
        heading: "Perbandingan jujur untuk bilik tidur Malaysia",
        paragraphs: [
          "Jalankan bilik tidur yang sama dengan dua cara selama seminggu: 25 °C pada inverter dengan kipas perlahan, kemudian 25 °C pada unit konvensional, dan baca meter. Itulah satu-satunya perbandingan yang merangkumi bilik anda, tabiat anda dan tarif anda — dan ia lebih bernilai daripada mana-mana angka brosur.",
          "Sebagai peraturan, inverter menang pada keselesaan dan kos operasi di mana unit berjalan berjam-jam, dan ia kalah pada harga belian dan kos pembaikan. Sepanjang sepuluh tahun di bilik tidur yang digunakan setiap malam, penjimatan operasi biasanya angka yang lebih besar; sepanjang dua tahun di rumah sewa, selalunya tidak.",
          "Apa yang kami tidak akan lakukan ialah menyebut peratus penjimatan. Angkanya bergantung pada bilik, jam dan tarif, dan mana-mana penjual yang memberi peratus tetap sebelum melihat bilik sedang meneka memihak kepada anda untuk menutup jualan.",
        ],
      },
    ],
    zh: [
      {
        heading: "两台不同的机器，同一个名字",
        paragraphs: [
          "定频分体机的压缩机只有一个速度：开或者关。为了守住温度，它跑到房间到设定温度、停、等房间回暖一度、再启动。每次启动都是电流冲击，每次停机都意味着房间马上要漂。",
          "变频机的压缩机可以降速。房间到设定温度时它不停机，而是降速把房间稳在那儿，只取一小部分电流。凌晨三点的卧室，原则上这就是把房间稳在 25 °C 最便宜的办法。",
          "机理就这些，而且它是诚实的。省下来的不是标签上的花招，而是「要么关、要么全输出」和「能以两成、三成跑六个小时」之间的差别。",
        ],
      },
      {
        heading: "省下来的钱到底在哪儿",
        paragraphs: [
          "在长时间的部分负荷里。卧室过夜、办公室整个工作日、客厅一整个热下午 —— 那正是变频机被设计来处理的条件，因为大部分时间房间已经接近设定温度，机器只需要补一点。",
          "在一个留得住空气的房间里。如果冷气从门缝走掉、墙又从西窗进热，机器永远安定不到部分负荷 —— 它一直贴着全输出，那是它效率最差的位置。",
          "在一台匹数配对的机器上。过大的变频机很快到设定温度、立刻收到最低，一辈子的多数时间待在自己量程的底部 —— 那儿它的效率优势最小、控制也最不稳。",
        ],
        table: {
          head: ["情况", "变频机在做什么", "省不省"],
          rows: [
            ["卧室、关门、匹数合适、过夜", "在低速安定下来并守住", "省 —— 这正是它被设计来处理的情况"],
            ["卧室有门缝、又有西窗", "整个傍晚贴着全输出", "几乎不省；问题在房间"],
            ["小房间里过大的机器", "在最低速上短促地抽", "比标签说的少"],
            ["店面或者敞开的空间", "全速、连续地跑", "完全不省 —— 没有东西在留空气"],
            ["一天只用四小时的办公室", "长时间闲置，然后全输出", "有限；跑的时间太短，省不出什么"],
          ],
        },
      },
      {
        heading: "人们对它常有的两个误解",
        paragraphs: [
          "第一，指望变频机治好一间热房间。它送不出超过匹数的冷量，只能送得更平顺。需要 12,000 BTU 的房间装了 9,000 BTU 的变频机，压缩机调不调节，房间都是暖的。",
          "第二，随手关开关。变频机最喜欢的是连续跑几个钟头；一个家庭每次出门二十分钟就关掉、回来再开，把大部分优势都抵消了，还多加了几次重启动。要出去一个钟头，就把它留在较高的设定温度上开着。",
          "真实的是维修价钱：变频板 RM 650–1,500，定频机换通用板 RM 350–550，诊断是 RM 180 而不是 RM 120–150。这是买便宜机器时要算进去的一笔，而且该在第一次维修之前知道，不是之后。",
        ],
      },
      {
        heading: "怎么知道您那台在不在调节",
        paragraphs: [
          "挑一个安静的傍晚，在房间到设定温度半小时之后听室外机。定频机要么没声、要么全速风扇声，来回切换。变频机会落在一个更轻、更稳的音上，然后在那儿待很久。",
          "然后测量：傍晚用温度计测出风温度跟室温的差。部分负荷的变频机给出的温差更小 —— 5–7 °C 而不是 8–10 —— 因为它是故意轻轻地制冷。那不是故障，那是它在做让它高效的那件事。",
          "这一点在有人「凭手感」诊断时很要紧。一个期待每台都降 10 °C 的师傅，会把一台健康的、正在部分负荷运行的变频机判成故障，然后开始谈加冷媒。",
        ],
      },
      {
        heading: "马来西亚卧室里诚实的比较",
        paragraphs: [
          "同一间卧室，两种机器各跑一周：变频机 25 °C 配低档风扇，然后定频机 25 °C，去读电表。那是唯一把您的房间、您的习惯、您的电价都算进去的比较 —— 它比任何宣传数字都值钱。",
          "大致上，机器要跑长工时的场合，变频机在舒服程度和运行成本上赢，在购机价和维修费上输。每晚都用的卧室、算十年，运行省下的通常是大头；住两年的出租房，常常不是。",
          "我们不会报一个省电百分比。那个数取决于房间、时长和电价；任何在看到房间之前就给出固定百分比的卖家，是在向好里猜，为了把单签下来。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Does an inverter air-cond really save electricity?",
        answer:
          "Yes, where it runs long hours at part load, and that depends on the room holding its air and the unit being correctly sized. In a leaky room or an over-sized unit, the saving shrinks towards nothing.",
      },
      {
        question: "Why does my inverter only drop the air temperature by 5–7 °C?",
        answer:
          "Because it is at part load, deliberately cooling gently to hold the setpoint. A 10 °C drop is what a unit shows at full output; neither number is the target on its own.",
      },
      {
        question: "Should I switch the unit off when I leave the room?",
        answer:
          "For a few minutes, no — raise the setpoint instead. Inverters are happiest running for long periods, and repeated off-and-on removes most of the advantage and adds hard starts.",
      },
      {
        question: "Is an inverter more expensive to repair?",
        answer:
          "Yes. An inverter board is RM 650–1,500 against RM 350–550 for a universal board, and the diagnosis is RM 180 rather than RM 120–150. That belongs in the arithmetic when buying a cheap unit.",
      },
      {
        question: "Can you tell me the percentage I will save?",
        answer:
          "No, and nobody honest can without seeing the room, the hours and the tariff. The fixed percentages in brochures are a sales device, not a measurement.",
      },
    ],
    ms: [
      {
        question: "Adakah aircond inverter benar-benar menjimatkan elektrik?",
        answer:
          "Ya, di mana ia berjalan berjam-jam pada beban separa, dan itu bergantung pada bilik yang menahan udaranya dan unit yang bersaiz betul. Dalam bilik bocor atau unit terlebih besar, penjimatannya mengecil hampir kepada tiada.",
      },
      {
        question: "Mengapa inverter saya hanya menurunkan suhu udara 5–7 °C?",
        answer:
          "Kerana ia pada beban separa, sengaja menyejukkan dengan lembut untuk menahan titik set. Penurunan 10 °C ialah apa yang unit tunjukkan pada output penuh; tiada satu pun angka itu sasaran dengan sendirinya.",
      },
      {
        question: "Patutkah saya mematikan unit apabila keluar bilik?",
        answer:
          "Untuk beberapa minit, tidak — naikkan titik set. Inverter paling gembira berjalan untuk tempoh panjang, dan hidup-mati berulang menghapuskan sebahagian besar kelebihan serta menambah permulaan berat.",
      },
      {
        question: "Adakah inverter lebih mahal untuk dibaiki?",
        answer:
          "Ya. Papan inverter RM 650–1,500 berbanding RM 350–550 untuk papan universal, dan diagnosisnya RM 180 dan bukan RM 120–150. Itu wajar dimasukkan dalam kira-kira apabila membeli unit murah.",
      },
      {
        question: "Bolehkah anda beritahu peratus yang akan saya jimat?",
        answer:
          "Tidak, dan tiada siapa yang jujur boleh tanpa melihat bilik, jam dan tarif. Peratus tetap dalam brosur ialah alat jualan, bukan ukuran.",
      },
    ],
    zh: [
      {
        question: "变频空调真的省电吗？",
        answer:
          "在长时间部分负荷运行的场合确实省，而这取决于房间留不留得住空气、机器匹数配不配。漏风的房间、过大的机器，省下来的会缩到几乎没有。",
      },
      {
        question: "我的变频机为什么出风只降 5–7 °C？",
        answer:
          "因为它在部分负荷、故意轻轻制冷来守住设定温度。降 10 °C 是全输出时的表现；两个数字本身都不是「目标」。",
      },
      {
        question: "离开房间该关机吗？",
        answer:
          "只离开几分钟就别关 —— 把设定温度调高。变频机最喜欢连续长跑，反复启停会抵消大部分优势，还多加几次重启动。",
      },
      {
        question: "变频机维修更贵吗？",
        answer:
          "更贵。变频板 RM 650–1,500，定频换通用板 RM 350–550；诊断是 RM 180 而不是 RM 120–150。买便宜机器时该把这一笔算进去。",
      },
      {
        question: "能告诉我能省百分之几吗？",
        answer:
          "不能；没看过房间、时长和电价，诚实的谁都说不出来。宣传单上的固定百分比是销售手段，不是测量。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["highBill", "notCooling"],
    posts: ["inverter-vs-non-inverter-aircond", "aircond-electricity-cost-per-hour", "sleep-mode-and-timer"],
  },
};

export default post;
