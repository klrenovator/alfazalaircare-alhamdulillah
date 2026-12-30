import type { BlogPost } from "@/lib/content/types";

/**
 * Troubleshooting guide — the unit that never stops.
 *
 * Three different complaints share one sentence. Separating them is the whole
 * job, and two of the three are not faults.
 */
const post: BlogPost = {
  slug: "aircond-running-continuously",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian Masalah", zh: "故障排查" },
  title: {
    en: "The air-cond that never stops: three faults, one complaint",
    ms: "Aircond yang tidak berhenti: tiga kerosakan, satu aduan",
    zh: "不停机的空调：三种故障，一句抱怨",
  },
  excerpt: {
    en: "\"It never switches off\" can mean the fan, the compressor, or the whole machine — and only one of the three is usually a fault. How to tell them apart with a thermometer and five minutes.",
    ms: "\"Ia tidak pernah mati\" boleh bermakna kipas, kompressor, atau seluruh mesin — dan hanya satu daripada tiga biasanya kerosakan. Cara membezakannya dengan termometer dan lima minit.",
    zh: "「它一直不停」可能是风扇、可能是压缩机、也可能是整台机器 —— 而三个里通常只有一个是故障。用一个温度计和五分钟把它们分开。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-running-continuously.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A wall-mounted air-conditioner running with its louvres open in a warm Malaysian room, a thermometer on a side table showing a warm reading",
      ms: "Penghawa dingin dinding berjalan dengan louvre terbuka di bilik Malaysia yang hangat, termometer di meja sisi menunjukkan bacaan hangat",
      zh: "一间闷热的马来西亚房间里，壁挂空调开着、导风板打开，边桌上温度计显示偏高的读数",
    },
  },
  body: {
    en: [
      {
        heading: "Three complaints, one sentence",
        paragraphs: [
          "\"My air-cond never stops\" is used for three different things. The indoor fan keeps blowing after you switch it off. The outdoor unit runs without pause, all night. Or the whole machine runs and the room never gets cold enough to satisfy it.",
          "They have different causes, different prices, and one of them is not a fault at all. Separating them is the first thing to do, and a customer can do it before anybody visits.",
          "Start with what is actually running: the indoor fan alone, the indoor fan plus the outdoor unit, or both plus a room that never gets cold. That single observation removes two thirds of the possibilities.",
        ],
      },
      {
        heading: "The indoor fan that keeps running after switch-off",
        paragraphs: [
          "On many units the indoor fan continues for a minute or two after the unit is switched off, to dry the coil and to finish sampling the room air. That is designed behaviour, and it is not the fault anybody is complaining about.",
          "If the fan runs for ten minutes or indefinitely, the likely causes are a remote that is sending a fan-only or dry signal, a control board that has not reset, or — on units with a motion sensor — the occupancy function holding the fan on. Those are diagnosis-order questions, not a big repair.",
          "The one to watch is a fan that keeps running after the unit is switched off at the isolator. That should stop everything, and if it does not, switch off at the main switch and call somebody.",
        ],
      },
      {
        heading: "The compressor that never cuts out",
        paragraphs: [
          "This is the common one and it is usually not a fault. The unit runs until the return-air sensor reads the setpoint, and in a Malaysian afternoon a 1.0 HP unit in a room at 32 °C may take an hour or more to bring the room to 25 °C — and if the room is losing air through gaps or gaining heat through a west wall, it may never get there.",
          "That distinction is measurable: check the air coming out of the louvres against the room. A healthy unit delivers air 8–10 °C colder than the room. If it is delivering 26 °C air into a 32 °C room, it is small but working; if it is delivering 29 °C air into a 32 °C room, the machine has a problem.",
          "A three-degree drop points at airflow (a matted filter or coil), refrigerant (a leak, not a top-up) or a failing compressor. A ten-degree drop in a room that never cools points at the room, and at the unit's capacity.",
        ],
        table: {
          head: ["What you observe", "Most likely", "Quick test", "Next step"],
          rows: [
            ["Fan runs 1–2 minutes after switching off", "Normal coil-dry behaviour", "Time it", "Nothing"],
            ["Fan runs indefinitely after switch-off", "Remote, board or occupancy setting", "Try a second remote, or the button on the unit", "Diagnosis at RM 120–180"],
            ["Outdoor unit runs all night, room stays cold", "The room is losing air, or the setpoint is very low", "Thermometer in the room; check the setpoint", "Gaps, setpoint, or a service"],
            ["Outdoor unit runs all night, room never gets cold", "Low refrigerant or restricted airflow", "Measure the air-out temperature drop", "Fault-find, then a leak repair — not a top-up"],
            ["Runs, cools, then stops for a few minutes and restarts", "Normal cycling, or a short cycle from a dirty filter", "Check the filter; is the room at setpoint?", "Rinse the filter; service if the coil is dirty"],
          ],
        },
      },
      {
        heading: "When it is the machine: the three-degree drop",
        paragraphs: [
          "Put a thermometer in the airflow at the louvre for a minute, and another in the room, well away from the unit. The difference is the number that decides everything.",
          "A drop of 3–4 °C means the machine is moving air but not removing much heat from it. In this climate the usual cause is restricted airflow — a matted filter, a coil that has never been washed, a blower wheel loaded with dust. The second is refrigerant, and a system short of gas is a system with a leak, which is a repair and not a top-up.",
          "A drop of 8–10 °C is a healthy machine. If a healthy machine never satisfies the room, then the room's heat load is bigger than the unit, or the cold air is leaving through a door gap. Both are cheaper to fix than replacing the unit, and both are worth checking first.",
        ],
      },
      {
        heading: "What it costs to leave it running",
        paragraphs: [
          "A unit that never reaches its setpoint runs the compressor continuously, and the compressor is the part that uses the electricity. Over a month, a machine that cannot satisfy the room is a machine that never gets to rest — and it is also a machine whose fan, boards and compressor accumulate hours faster than they should.",
          "That is the argument for fixing the cause rather than raising the setpoint to make the symptom go away. Setting it to 16 °C makes the unit run longer, not colder: the room only reaches 16 °C if the unit is enormously oversized, and the compressor simply runs until somebody switches it off.",
          "The maintenance that prevents most of this is a filter rinse monthly and a coil wash annually. A wash is RM 160–250 for a wall unit; a compressor that has run hot for two years is a repair at RM 450–800, and a replacement unit is more than both.",
        ],
      },
      {
        heading: "When not to wait",
        paragraphs: [
          "Switch it off at the isolator and call somebody if the outdoor unit is making a metallic or grinding noise, if there is ice on the indoor coil or the outdoor pipes, if the unit trips the circuit breaker, or if there is any smell of burning.",
          "Ice on the coil is worth understanding: it is a symptom of restricted airflow or low refrigerant, and it will not clear by itself while the unit keeps running. Thawing it and running the unit again without fixing the cause just re-forms it.",
          "Anything else can wait for a scheduled visit. The one thing not to do is to keep running a machine that is tripping the breaker, because the next thing to fail is usually the board — RM 350–550 at best.",
        ],
      },
    ],
    ms: [
      {
        heading: "Tiga aduan, satu ayat",
        paragraphs: [
          "\"Aircond saya tidak pernah berhenti\" digunakan untuk tiga perkara berbeza. Kipas dalaman terus bertiup selepas anda mematikannya. Unit luaran berjalan tanpa henti, sepanjang malam. Atau seluruh mesin berjalan dan bilik tidak pernah cukup sejuk untuk memuaskannya.",
          "Ia ada punca berbeza, harga berbeza, dan salah satunya bukan kerosakan langsung. Membezakannya ialah perkara pertama, dan pelanggan boleh melakukannya sebelum sesiapa datang.",
          "Mulakan dengan apa yang sebenarnya berjalan: kipas dalaman sahaja, kipas dalaman ditambah unit luaran, atau kedua-duanya ditambah bilik yang tidak pernah sejuk. Satu pemerhatian itu membuang dua pertiga kemungkinan.",
        ],
      },
      {
        heading: "Kipas dalaman yang terus berjalan selepas dimatikan",
        paragraphs: [
          "Pada banyak unit, kipas dalaman berterusan satu dua minit selepas unit dimatikan, untuk mengeringkan gegelung dan menghabiskan persampelan udara bilik. Itu tingkah laku yang direka, dan ia bukan kerosakan yang diadukan sesiapa.",
          "Jika kipas berjalan sepuluh minit atau tanpa had, puncanya mungkin alat kawalan yang menghantar isyarat kipas sahaja atau kering, papan kawalan yang tidak set semula, atau — pada unit dengan sensor gerakan — fungsi penghunian yang menahan kipas hidup. Itu soalan urutan diagnosis, bukan pembaikan besar.",
          "Yang perlu diperhatikan ialah kipas yang terus berjalan selepas unit dimatikan pada pengasing. Itu sepatutnya menghentikan semuanya, dan jika tidak, matikan pada suis utama dan hubungi seseorang.",
        ],
      },
      {
        heading: "Kompressor yang tidak pernah berhenti",
        paragraphs: [
          "Ini yang biasa dan biasanya bukan kerosakan. Unit berjalan sehingga sensor udara pulangan membaca titik set, dan pada petang Malaysia, unit 1.0 HP dalam bilik 32 °C boleh mengambil sejam atau lebih untuk membawa bilik ke 25 °C — dan jika bilik kehilangan udara melalui celah atau mendapat haba melalui dinding barat, ia mungkin tidak pernah sampai.",
          "Perbezaan itu boleh diukur: bandingkan udara yang keluar dari louvre dengan bilik. Unit sihat menghantar udara 8–10 °C lebih sejuk daripada bilik. Jika ia menghantar udara 26 °C ke bilik 32 °C, ia kecil tetapi berfungsi; jika ia menghantar udara 29 °C ke bilik 32 °C, mesin ada masalah.",
          "Penurunan tiga darjah menunjuk kepada aliran udara (penapis atau gegelung berlapis), refrigeran (kebocoran, bukan tambahan) atau kompressor yang gagal. Penurunan sepuluh darjah dalam bilik yang tidak pernah sejuk menunjuk kepada bilik, dan kepada kapasiti unit.",
        ],
        table: {
          head: ["Apa yang anda perhatikan", "Paling mungkin", "Ujian pantas", "Langkah seterusnya"],
          rows: [
            ["Kipas berjalan 1–2 minit selepas dimatikan", "Tingkah laku kering gegelung yang normal", "Ukur masanya", "Tiada apa-apa"],
            ["Kipas berjalan tanpa had selepas dimatikan", "Alat kawalan, papan atau tetapan penghunian", "Cuba alat kawalan kedua, atau butang pada unit", "Diagnosis RM 120–180"],
            ["Unit luaran berjalan sepanjang malam, bilik kekal sejuk", "Bilik kehilangan udara, atau titik set sangat rendah", "Termometer dalam bilik; periksa titik set", "Celah, titik set, atau servis"],
            ["Unit luaran berjalan sepanjang malam, bilik tidak pernah sejuk", "Refrigeran rendah atau aliran udara terhad", "Ukur penurunan suhu udara keluar", "Cari kerosakan, kemudian baiki kebocoran — bukan tambahan gas"],
            ["Berjalan, menyejuk, kemudian berhenti beberapa minit dan mula semula", "Kitaran normal, atau kitaran pendek daripada penapis kotor", "Periksa penapis; adakah bilik pada titik set?", "Bilas penapis; servis jika gegelung kotor"],
          ],
        },
      },
      {
        heading: "Bila ia mesinnya: penurunan tiga darjah",
        paragraphs: [
          "Letakkan termometer dalam aliran udara pada louvre selama seminit, dan satu lagi dalam bilik, jauh dari unit. Perbezaannya angka yang menentukan segala-galanya.",
          "Penurunan 3–4 °C bermakna mesin menggerakkan udara tetapi tidak membuang banyak haba daripadanya. Dalam iklim ini punca biasa ialah aliran udara terhad — penapis berlapis, gegelung yang tidak pernah dicuci, roda blower sarat habuk. Kedua ialah refrigeran, dan sistem kekurangan gas ialah sistem yang bocor, iaitu pembaikan dan bukan tambahan.",
          "Penurunan 8–10 °C ialah mesin sihat. Jika mesin sihat tidak pernah memuaskan bilik, maka beban haba bilik lebih besar daripada unit, atau udara sejuk keluar melalui celah pintu. Kedua-duanya lebih murah dibaiki daripada menggantikan unit, dan kedua-duanya wajar diperiksa dahulu.",
        ],
      },
      {
        heading: "Berapa kosnya membiarkannya berjalan",
        paragraphs: [
          "Unit yang tidak pernah mencapai titik set menjalankan kompressor secara berterusan, dan kompressor ialah bahagian yang menggunakan elektrik. Sepanjang bulan, mesin yang tidak boleh memuaskan bilik ialah mesin yang tidak pernah berehat — dan ia juga mesin yang kipas, papan dan kompressornya mengumpul jam lebih cepat daripada sepatutnya.",
          "Itulah hujah untuk membaiki puncanya dan bukan menaikkan titik set supaya gejalanya hilang. Menetapkannya pada 16 °C membuatkan unit berjalan lebih lama, bukan lebih sejuk: bilik hanya sampai 16 °C jika unit jauh terlebih besar, dan kompressor hanya berjalan sehingga seseorang mematikannya.",
          "Penyelenggaraan yang mencegah sebahagian besarnya ialah bilasan penapis bulanan dan cucian gegelung tahunan. Cucian RM 160–250 untuk unit dinding; kompressor yang berjalan panas selama dua tahun ialah pembaikan RM 450–800, dan unit pengganti lebih daripada kedua-duanya.",
        ],
      },
      {
        heading: "Bila tidak patut tunggu",
        paragraphs: [
          "Matikannya pada pengasing dan hubungi seseorang jika unit luaran mengeluarkan bunyi logam atau menggerinding, jika ada ais pada gegelung dalaman atau paip luaran, jika unit melompat pemutus litar, atau jika ada bau terbakar.",
          "Ais pada gegelung wajar difahami: ia gejala aliran udara terhad atau refrigeran rendah, dan ia tidak akan hilang sendiri selagi unit terus berjalan. Mencairkannya dan menjalankan unit semula tanpa membaiki puncanya hanya membentuknya semula.",
          "Selain itu boleh tunggu lawatan berjadual. Satu perkara yang tidak patut dilakukan ialah terus menjalankan mesin yang melompat pemutus, kerana perkara seterusnya yang gagal biasanya papan — RM 350–550 pada harga terbaik.",
        ],
      },
    ],
    zh: [
      {
        heading: "三种毛病，一句话",
        paragraphs: [
          "「我的空调一直不停」被用来讲三件不同的事。室内风扇在关机之后还吹。室外机整夜不停地跑。或者整台机器在跑，房间却从来没有凉到让它满足。",
          "三件事原因不同、价钱不同，其中一件根本不是故障。先把它分开，而客户在任何人上门之前就能分开。",
          "先看到底是哪个在运行：只有室内风扇、室内风扇加室外机、还是两个都在跑而房间一直不凉。只看这一眼，就排掉三分之二的可能。",
        ],
      },
      {
        heading: "关机之后还在转的室内风扇",
        paragraphs: [
          "很多机器在关机后室内风扇会再转一两分钟，吹干盘管、顺便把室内空气采样跑完。那是设计行为，不是任何人在抱怨的那个故障。",
          "如果风扇转十分钟、或者一直转，可能的原因是遥控器在发「只送风」或者「除湿」的信号、控制板没复位、或者带人体感应的机器被「有人」功能把风扇扣着。这些是排查顺序的问题，不是大修。",
          "真正要注意的，是在隔离开关已经关掉之后风扇还在转。那应该把所有东西都停掉；如果停不了，去总闸关掉，然后找人。",
        ],
      },
      {
        heading: "永远不停机的压缩机",
        paragraphs: [
          "这是最常见的一种，而且通常不是故障。机器一直跑到回风传感器读到设定温度为止；马来西亚的下午，1.0 匹在 32 °C 的房间里，把房间拉到 25 °C 可能要一小时以上 —— 而如果房间在从缝里漏风、或者从西墙进热，它可能永远到不了。",
          "这个区别是可以测的：把出风口的空气跟房间比。健康的机器送出比房间低 8–10 °C 的风。往 32 °C 的房间送 26 °C 的风，是机器偏小但在干活；往 32 °C 的房间送 29 °C 的风，机器有问题。",
          "只降三度，指向风量（滤网或盘管结了毡）、冷媒（漏了，不是加气）、或者压缩机不行了。降十度而房间还是不凉，指向房间，以及机器的匹数。",
        ],
        table: {
          head: ["您观察到什么", "最可能", "快速测法", "下一步"],
          rows: [
            ["关机后风扇再转 1–2 分钟", "正常的吹干盘管行为", "掐一下时间", "什么都不用做"],
            ["关机后风扇一直转", "遥控器、板子，或者「有人」设定", "换一个遥控器试，或者按机身上的按钮", "诊断上门 RM 120–180"],
            ["室外机整夜跑，房间仍然是凉的", "房间在漏风，或者设定温度太低", "房间放温度计；看设定值", "补缝、调设定，或者做保养"],
            ["室外机整夜跑，房间一直不凉", "冷媒不足，或者风量被憋住", "测出风温差", "先查故障，再补漏 —— 不是加气"],
            ["转、凉、停几分钟再启动", "正常循环，或者脏滤网造成的短循环", "看滤网；房间到设定值了吗", "冲滤网；盘管脏就做保养"],
          ],
        },
      },
      {
        heading: "机器的问题：那个三度",
        paragraphs: [
          "把温度计放在出风口的风里一分钟，另一个放在房间里、离机器远的地方。两者之差就是决定一切的数。",
          "只降 3–4 °C，意思是机器在送风，但没从风里搬走多少热。这个气候里最常见的原因是风量被憋住 —— 滤网结毡、盘管从来没洗过、风轮上积满灰。第二是冷媒，而冷媒不够的系统，就是一个漏的系统，那是维修，不是加气。",
          "降 8–10 °C 是健康的机器。如果一台健康的机器始终无法满足房间，那么房间的热负荷比机器大，或者冷气正从门缝里走。两样都比换机器便宜，而且两样都该先查。",
        ],
      },
      {
        heading: "让它一直跑要多少钱",
        paragraphs: [
          "到不了设定温度的机器，压缩机就连续跑，而用电的就是压缩机。一个月下来，一台满足不了房间的机器，就是一台永远休息不了的机器 —— 也是风扇、板子、压缩机累积工时远超正常的机器。",
          "这就是「修原因」而不是「调高设定让症状消失」的理由。设到 16 °C 只会让它跑得更久，不会更冷：房间能到 16 °C，只可能是机器大得离谱；实际上压缩机只是跑到有人把它关掉。",
          "防住大部分问题的保养，是每月冲滤网、每年洗盘管。壁挂机清洗 RM 160–250；跑热了两年的压缩机是 RM 450–800 的维修，换一台比这两样都贵。",
        ],
      },
      {
        heading: "什么时候不能等",
        paragraphs: [
          "出现这些情况，关掉隔离开关并找人：室外机发出金属声或者摩擦声、室内盘管或者室外管上结冰、机器跳闸、或者有任何烧焦味。",
          "盘管结冰值得弄明白：它是风量被憋住或者冷媒不足的症状，只要机器还在跑，它不会自己化。化了冰、不修原因又开机，它只会重新结上。",
          "其他情况可以等预约上门。唯一不要做的，是继续开一台在跳闸的机器 —— 下一个坏的通常是板子，往好里说 RM 350–550。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "My outdoor unit runs all night. Is that a fault?",
        answer:
          "Not necessarily. It runs until the room reaches the setpoint — if the room loses air or gains heat, it may never get there. Measure the air-out temperature drop: 8–10 °C means the machine is fine and the room is the problem.",
      },
      {
        question: "The fan keeps running after I switch it off. Why?",
        answer:
          "A minute or two is designed behaviour — it dries the coil. Ten minutes or indefinitely points at a remote sending a fan or dry signal, a board that has not reset, or an occupancy setting. If it runs after the isolator is off, switch off at the main and call.",
      },
      {
        question: "Setting it to 16 °C will cool the room faster, right?",
        answer:
          "No. It makes the compressor run longer, not colder. Air-cond at 25 °C with a fan on low is cheaper and more comfortable, and it lets the machine rest.",
      },
      {
        question: "Could it just need gas?",
        answer:
          "If the air-out drop is 3–4 °C, possibly — but a system short of gas has a leak, so the fix is a leak repair, not a top-up. Filling it without finding the leak means paying twice.",
      },
      {
        question: "When should I switch it off and call someone?",
        answer:
          "Metallic or grinding noise from the outdoor unit, ice on the coil or pipes, a tripped breaker, or any smell of burning. Those are the four that should not wait.",
      },
    ],
    ms: [
      {
        question: "Unit luaran saya berjalan sepanjang malam. Adakah itu kerosakan?",
        answer:
          "Tidak semestinya. Ia berjalan sehingga bilik mencapai titik set — jika bilik kehilangan udara atau mendapat haba, ia mungkin tidak pernah sampai. Ukur penurunan suhu udara keluar: 8–10 °C bermakna mesin baik dan bilik itu masalahnya.",
      },
      {
        question: "Kipas terus berjalan selepas saya matikannya. Mengapa?",
        answer:
          "Satu dua minit ialah tingkah laku yang direka — ia mengeringkan gegelung. Sepuluh minit atau tanpa had menunjuk kepada alat kawalan yang menghantar isyarat kipas atau kering, papan yang tidak set semula, atau tetapan penghunian. Jika ia berjalan selepas pengasing dimatikan, matikan pada suis utama dan hubungi.",
      },
      {
        question: "Menetapkannya pada 16 °C akan menyejukkan bilik lebih cepat, bukan?",
        answer:
          "Tidak. Ia membuatkan kompressor berjalan lebih lama, bukan lebih sejuk. Aircond pada 25 °C dengan kipas perlahan lebih murah dan lebih selesa, dan ia membolehkan mesin berehat.",
      },
      {
        question: "Mungkinkah ia hanya perlukan gas?",
        answer:
          "Jika penurunan udara keluar 3–4 °C, mungkin — tetapi sistem kekurangan gas ada kebocoran, jadi pembaikannya pembaikan kebocoran, bukan tambahan. Mengisinya tanpa mencari kebocoran bermakna membayar dua kali.",
      },
      {
        question: "Bilakah saya patut mematikannya dan menghubungi seseorang?",
        answer:
          "Bunyi logam atau menggerinding dari unit luaran, ais pada gegelung atau paip, pemutus litar yang melompat, atau apa-apa bau terbakar. Itu empat yang tidak patut ditunggu.",
      },
    ],
    zh: [
      {
        question: "室外机整夜在跑，是坏了吗？",
        answer:
          "不一定。它跑到房间到设定温度为止 —— 房间漏风或者进热的话，可能永远到不了。测出风温差：8–10 °C 说明机器没问题，问题在房间。",
      },
      {
        question: "关机之后风扇还在转，为什么？",
        answer:
          "一两分钟是设计好的 —— 吹干盘管。十分钟或者一直转，指向遥控器在发送风或除湿信号、板子没复位、或者「有人」设定。如果关了隔离开关它还在转，去总闸关掉然后找人。",
      },
      {
        question: "设到 16 °C 会凉得更快，对吧？",
        answer:
          "不会。它让压缩机跑更久，不是更冷。空调 25 °C 配低档风扇又省又舒服，而且能让机器歇一下。",
      },
      {
        question: "是不是加点气就好了？",
        answer:
          "出风只降 3–4 °C 的话有可能 —— 但缺冷媒的系统就是漏的系统，要修的是漏，不是加气。找不到漏就加，等于付两次钱。",
      },
      {
        question: "什么时候该关掉并找人？",
        answer:
          "室外机发出金属声或摩擦声、盘管或管子上结冰、跳闸、或者有烧焦味。这四种不该等。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["notCooling", "weakAirflow", "highBill"],
    posts: ["aircond-not-cold-causes", "aircond-not-cold-after-service", "reduce-aircond-electricity-bill"],
  },
};

export default post;
