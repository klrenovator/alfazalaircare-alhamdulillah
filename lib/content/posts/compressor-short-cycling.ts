import type { BlogPost } from "@/lib/content/types";

/**
 * Troubleshooting — the unit that starts and stops every few minutes.
 *
 * Short cycling is a symptom with four ordinary causes and one expensive one.
 * The order to check them, and how to tell normal cycling from the fault.
 */
const post: BlogPost = {
  slug: "compressor-short-cycling",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian Masalah", zh: "故障排查" },
  title: {
    en: "The air-cond that starts and stops every few minutes",
    ms: "Aircond yang hidup dan mati setiap beberapa minit",
    zh: "空调每隔几分钟就启动又停下",
  },
  excerpt: {
    en: "A unit that cycles every fifteen minutes is doing its job. One that cycles every three is usually either overheated, over-sized, or reading the wrong temperature — and only one of those needs a part.",
    ms: "Unit yang berkitar setiap lima belas minit sedang menjalankan tugasnya. Yang berkitar setiap tiga minit biasanya sama ada terlebih panas, terlebih besar, atau membaca suhu yang salah — dan hanya satu daripadanya perlukan bahagian.",
    zh: "每十五分钟一个循环的机器是在正常干活。每三分钟一个循环的，通常是过热、匹数过大、或者读错了温度 —— 只有其中一种需要换零件。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/compressor-short-cycling.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An air-conditioner outdoor condenser unit mounted on a wall bracket in a narrow Malaysian service yard, with laundry hanging close to its grille",
      ms: "Unit kondenser penghawa dingin luar dipasang pada braket dinding di ruang servis Malaysia yang sempit, dengan kain baju tergantung dekat dengan grillnya",
      zh: "马来西亚狭窄后院里，一台空调室外机装在墙架上，晾着的衣服紧贴它的格栅",
    },
  },
  body: {
    en: [
      {
        heading: "Cycling is what a non-inverter unit does",
        paragraphs: [
          "A conventional split has one speed. It runs flat out until the room reaches the setpoint, switches the compressor off, waits, and starts again when the air warms by a degree or so. In a normal bedroom that cycle is fifteen to twenty minutes long, and it is not a fault — it is the machine's only way of holding a temperature.",
          "An inverter unit does something different: it slows the compressor down and holds it there, so a healthy inverter may run continuously at low power and never appear to stop. Judging an inverter by whether it cycles is judging it by the wrong symptom.",
          "Short cycling is a cycle measured in two or three minutes: the compressor starts, runs briefly, stops, and repeats. It matters because every start is the expensive part of the cycle, and because a compressor that starts thirty times an hour is a compressor that will not last.",
        ],
      },
      {
        heading: "Cause one: the machine is too hot to run",
        paragraphs: [
          "The outdoor unit rejects heat, and it can only do that if air can pass through it. A condenser boxed in by laundry, surrounded by plants, pressed against a wall, or fitted under a low ledge will run until its internal protection cuts the compressor, then restart when it has cooled, then cut out again.",
          "This is the commonest cause in Malaysian flats, because the service yard is often the only place the unit can go and the only place the laundry can dry. The unit is not broken; it is being asked to work in a cupboard.",
          "The test is simple and free: on a hot afternoon, put your hand near the outdoor unit's grille. Air that feels only slightly warm, or that is barely moving, means the heat is not leaving. Clear 30 cm in front of the coil and check again.",
        ],
      },
      {
        heading: "Cause two: the unit is too big for the room",
        paragraphs: [
          "An over-sized unit reaches the setpoint quickly, switches off, and the room warms again within minutes — so it cycles more often, and each cycle removes less moisture than a correctly sized machine. The room feels cold and clammy at the same time, which is the signature of an over-sized air-cond.",
          "This is common after a renovation: a 1.5 HP unit that was right for a room that has since been partitioned, or a unit chosen by floor area in a room with a normal ceiling and a small window, where a 1.0 HP would have run longer and dehumidified better.",
          "It cannot be fixed with a part. The honest options are to accept the cycling, to run a fan so the room mixes and the unit runs longer per cycle, or to change the unit — and a service will not change it.",
        ],
        table: {
          head: ["Cycle length", "What it usually means", "What to check first", "What it costs"],
          rows: [
            ["15–20 minutes, room comfortable", "Normal cycling", "Nothing", "Nothing"],
            ["5–10 minutes, room comfortable", "Slightly over-sized", "Whether a smaller setpoint or a fan helps", "Nothing"],
            ["2–3 minutes, outdoor fan also stopping", "Outdoor unit overheating or a control fault", "Clear the airflow around the condenser", "Service RM 120–170; diagnosis RM 120–180 if it persists"],
            ["2–3 minutes, compressor cuts out hot", "High-pressure protection", "Coil condition, fan operation, gas charge", "Wash RM 160–250, or a fault-find"],
            ["Never stops at all", "Cannot reach setpoint — a different problem", "Air-out temperature drop", "See the guide on a unit that never stops"],
          ],
        },
      },
      {
        heading: "Cause three: it is reading the wrong temperature",
        paragraphs: [
          "The return-air thermistor decides when to stop. A sensor that reads low — because supply air is short-circuiting back into the return, or because the sensor has drifted — makes the unit stop early and start again soon after, which looks exactly like short cycling.",
          "The tell is that the room never quite settles. If the display hovers around the setpoint while the room is three degrees warmer, the machine is satisfied and the room is not, and the sensor is the place to look before any part is ordered.",
          "A thermistor is RM 150–200 fitted. A board, which is what gets replaced when nobody measures first, is RM 350–550 universal or up to RM 1,500 for an inverter board.",
        ],
      },
      {
        heading: "Cause four: the electrical side",
        paragraphs: [
          "A compressor drawing more current than it should will trip its protection and restart — through a failing capacitor (RM 180–230), a contactor or relay that is chattering (RM 180–250 and RM 150–200), or a supply that is sagging under load. Those are diagnosis-order repairs, not guesses, and the diagnosis is RM 120–180.",
          "A relay or contactor that is failing can also make a unit start and stop with an audible click every few seconds, which is a distinctly different sound from the fifteen-minute cycle and is worth describing on the phone.",
          "The one to treat as urgent is a unit that trips the breaker as well as cycling. That is a supply or insulation problem, and it should be switched off at the isolator and left alone.",
        ],
      },
      {
        heading: "What to do tonight, and what to book",
        paragraphs: [
          "Tonight: clear 30 cm around the outdoor unit, take the laundry off it, rinse the indoor filter, and set the temperature two degrees lower than the room you want. If the cycle lengthens, the cause was airflow or setpoint, and you have learned it for free.",
          "Book: if the cycle is still two or three minutes with clean airflow and a reasonable setpoint, or if the unit trips the breaker, or if the outdoor fan is not turning. A service at RM 120–170 plus a diagnosis if needed is cheaper than a compressor, and a compressor that has short-cycled for a year is a compressor repair at RM 450–800.",
          "Do not: keep restarting it at the isolator to see whether it settles. Every restart resets the three-minute protection and puts the compressor through another hard start, which is the thing that wears it out.",
        ],
      },
    ],
    ms: [
      {
        heading: "Berkitar ialah apa yang unit bukan inverter lakukan",
        paragraphs: [
          "Split konvensional ada satu kelajuan. Ia berjalan penuh sehingga bilik mencapai titik set, mematikan kompressor, menunggu, dan bermula semula apabila udara menghangat sekitar satu darjah. Dalam bilik tidur biasa kitaran itu lima belas hingga dua puluh minit, dan ia bukan kerosakan — ia satu-satunya cara mesin menahan suhu.",
          "Unit inverter melakukan sesuatu yang lain: ia memperlahankan kompressor dan menahannya di situ, jadi inverter yang sihat boleh berjalan berterusan pada kuasa rendah dan tidak pernah kelihatan berhenti. Menilai inverter dengan sama ada ia berkitar ialah menilainya dengan gejala yang salah.",
          "Kitaran pendek ialah kitaran yang diukur dalam dua tiga minit: kompressor bermula, berjalan sekejap, berhenti, dan berulang. Ia penting kerana setiap permulaan ialah bahagian mahal dalam kitaran, dan kerana kompressor yang bermula tiga puluh kali sejam ialah kompressor yang tidak akan tahan lama.",
        ],
      },
      {
        heading: "Punca satu: mesin terlalu panas untuk berjalan",
        paragraphs: [
          "Unit luar membuang haba, dan ia hanya boleh berbuat demikian jika udara boleh melaluinya. Kondenser yang terkepung kain baju, dikelilingi pokok, dirapatkan ke dinding, atau dipasang di bawah birai rendah akan berjalan sehingga perlindungan dalamannya memotong kompressor, kemudian bermula semula apabila ia sejuk, kemudian terpotong lagi.",
          "Ini punca paling biasa di flat Malaysia, kerana ruang servis sering satu-satunya tempat unit boleh diletakkan dan satu-satunya tempat kain boleh kering. Unit itu tidak rosak; ia diminta bekerja dalam almari.",
          "Ujiannya mudah dan percuma: pada petang panas, letakkan tangan dekat grill unit luar. Udara yang hanya suam sedikit, atau yang hampir tidak bergerak, bermakna haba tidak keluar. Kosongkan 30 cm di hadapan gegelung dan periksa lagi.",
        ],
      },
      {
        heading: "Punca dua: unit terlalu besar untuk bilik",
        paragraphs: [
          "Unit terlebih besar mencapai titik set dengan cepat, berhenti, dan bilik menghangat semula dalam beberapa minit — jadi ia berkitar lebih kerap, dan setiap kitaran membuang kurang kelembapan daripada mesin bersaiz betul. Bilik terasa sejuk dan melekit pada masa yang sama, iaitu tanda tangan aircond terlebih besar.",
          "Ini biasa selepas ubah suai: unit 1.5 HP yang betul untuk bilik yang sejak itu dipartisikan, atau unit dipilih mengikut luas lantai dalam bilik bersiling biasa dan tingkap kecil, di mana 1.0 HP akan berjalan lebih lama dan menyahlembap dengan lebih baik.",
          "Ia tidak boleh dibaiki dengan bahagian. Pilihan jujurnya ialah menerima kitaran itu, menjalankan kipas supaya bilik bercampur dan unit berjalan lebih lama setiap kitaran, atau menukar unit — dan servis tidak akan mengubahnya.",
        ],
        table: {
          head: ["Panjang kitaran", "Biasanya bermaksud", "Apa perlu diperiksa dahulu", "Berapa kosnya"],
          rows: [
            ["15–20 minit, bilik selesa", "Kitaran normal", "Tiada", "Tiada"],
            ["5–10 minit, bilik selesa", "Sedikit terlebih besar", "Sama ada titik set lebih rendah atau kipas membantu", "Tiada"],
            ["2–3 minit, kipas luar juga berhenti", "Unit luar terlebih panas atau kerosakan kawalan", "Bersihkan aliran udara sekeliling kondenser", "Servis RM 120–170; diagnosis RM 120–180 jika berterusan"],
            ["2–3 minit, kompressor terpotong panas", "Perlindungan tekanan tinggi", "Keadaan gegelung, operasi kipas, cas gas", "Cucian RM 160–250, atau cari kerosakan"],
            ["Tidak pernah berhenti langsung", "Tidak boleh mencapai titik set — masalah berbeza", "Penurunan suhu udara keluar", "Lihat panduan unit yang tidak berhenti"],
          ],
        },
      },
      {
        heading: "Punca tiga: ia membaca suhu yang salah",
        paragraphs: [
          "Termistor udara masuk menentukan bila berhenti. Sensor yang membaca rendah — kerana udara bekalan memintas kembali ke laluan masuk, atau kerana sensor sudah terpesong — membuatkan unit berhenti awal dan bermula semula tidak lama kemudian, yang kelihatan sama seperti kitaran pendek.",
          "Petunjuknya bilik tidak pernah benar-benar tenang. Jika paparan berlegar sekitar titik set sedangkan bilik tiga darjah lebih hangat, mesin sudah puas dan bilik belum, dan sensor itu tempat untuk dilihat sebelum apa-apa bahagian ditempah.",
          "Termistor RM 150–200 dipasang. Papan, yang diganti apabila tiada siapa mengukur dahulu, RM 350–550 universal atau sehingga RM 1,500 untuk papan inverter.",
        ],
      },
      {
        heading: "Punca empat: bahagian elektrik",
        paragraphs: [
          "Kompressor yang menarik arus lebih daripada sepatutnya akan memotong perlindungannya dan bermula semula — melalui kapasitor yang gagal (RM 180–230), kontaktor atau relay yang berdetar (RM 180–250 dan RM 150–200), atau bekalan yang menjunam di bawah beban. Itu pembaikan mengikut urutan diagnosis, bukan tekaan, dan diagnosisnya RM 120–180.",
          "Relay atau kontaktor yang gagal juga boleh membuatkan unit hidup dan mati dengan bunyi klik setiap beberapa saat, yang bunyinya jelas berbeza daripada kitaran lima belas minit dan wajar diterangkan melalui telefon.",
          "Yang perlu dianggap segera ialah unit yang melompat pemutus litar serta berkitar. Itu masalah bekalan atau penebat, dan ia patut dimatikan pada pengasing dan dibiarkan.",
        ],
      },
      {
        heading: "Apa perlu buat malam ini, dan apa perlu ditempah",
        paragraphs: [
          "Malam ini: kosongkan 30 cm sekeliling unit luar, angkat kain baju daripadanya, bilas penapis dalaman, dan tetapkan suhu dua darjah lebih rendah daripada bilik yang anda mahu. Jika kitaran memanjang, puncanya aliran udara atau titik set, dan anda telah mengetahuinya secara percuma.",
          "Tempah: jika kitaran masih dua tiga minit dengan aliran udara bersih dan titik set munasabah, atau jika unit melompat pemutus, atau jika kipas luar tidak berpusing. Servis RM 120–170 serta diagnosis jika perlu lebih murah daripada kompressor, dan kompressor yang berkitar pendek setahun ialah pembaikan kompressor RM 450–800.",
          "Jangan: terus memulakan semula pada pengasing untuk melihat sama ada ia tenang. Setiap permulaan semula menetapkan semula perlindungan tiga minit dan memaksa kompressor melalui satu lagi permulaan berat, iaitu perkara yang menghauskannya.",
        ],
      },
    ],
    zh: [
      {
        heading: "循环本来就是定频机的工作方式",
        paragraphs: [
          "传统分体机只有一个转速。它全速跑到房间到设定温度，压缩机停，等，空气暖了一度左右再启动。正常卧室里这个循环是十五到二十分钟，这不是故障 —— 这是机器保温的唯一办法。",
          "变频机做的是另一件事：把压缩机降速并稳住，所以一台健康的变频机可能一直在低功率跑、看起来从不停机。用「会不会循环」去判断变频机，是用错了症状。",
          "短循环是按两三分钟计的循环：压缩机启动、跑一下、停、再来。它在乎，是因为每一次启动都是循环里最贵的那一段；一台一小时启动三十次的压缩机，是活不长的压缩机。",
        ],
      },
      {
        heading: "原因一：机器太热，跑不动",
        paragraphs: [
          "室外机在排热，而有风穿过它才能排。被衣服围住、被植物围住、贴着墙、塞在低矮挑檐下的冷凝器，会一直跑到内部保护把压缩机切断、凉下来又重启、然后再断。",
          "这是马来西亚公寓最常见的原因：后阳台往往是机器唯一能装的地方，也是衣服唯一能晾的地方。机器没坏；它是被要求在柜子里干活。",
          "测法简单、不要钱：热天的下午，把手放在室外机格栅附近。风只是微温、或者几乎不动，就说明热没排出去。把盘管前面 30 cm 清空，再试一次。",
        ],
      },
      {
        heading: "原因二：匹数太大",
        paragraphs: [
          "过大的机器很快到设定温度、停机，房间几分钟就回温 —— 于是循环更频繁，而每个循环除的水比匹数合适的机器少。房间同时觉得冷和黏，这就是匹数过大的签名。",
          "装修之后很常见：一个对原来房间合适的 1.5 匹，房间后来被隔小了；或者按地面积选的机器，而层高正常、窗也不大，其实 1.0 匹会跑得更久、除湿更好。",
          "这不能用零件修。诚实的选项是接受这个循环、加一台风扇让房间混匀从而每次循环跑得更久，或者换机 —— 而一次保养改变不了它。",
        ],
        table: {
          head: ["循环长度", "通常意味着", "先查什么", "多少钱"],
          rows: [
            ["15–20 分钟，房间舒服", "正常循环", "什么都不用", "不要钱"],
            ["5–10 分钟，房间舒服", "略微偏大", "设定低一点或者加风扇有没有帮助", "不要钱"],
            ["2–3 分钟，室外风扇也停", "室外机过热，或者控制故障", "清空冷凝器周围的风路", "保养 RM 120–170；持续就诊断 RM 120–180"],
            ["2–3 分钟，压缩机热保护跳", "高压保护", "盘管状况、风扇、冷媒量", "清洗 RM 160–250，或者查故障"],
            ["完全不停机", "到不了设定温度 —— 另一个问题", "出风温差", "看「永不停机」那篇"],
          ],
        },
      },
      {
        heading: "原因三：它读错了温度",
        paragraphs: [
          "回风热敏电阻决定什么时候停。读数偏低的传感器 —— 因为送风短路回到回风口，或者传感器本身漂了 —— 让机器早早停机、很快又启动，看起来跟短循环一模一样。",
          "线索是房间永远安定不下来。如果显示在设定温度附近晃、而房间还高三度，机器满足了、房间没有，那么在看零件之前，先看传感器。",
          "热敏电阻连工带料 RM 150–200。板子 —— 也就是没人先测量时会被换掉的那个 —— 通用板 RM 350–550，变频板最高 RM 1,500。",
        ],
      },
      {
        heading: "原因四：电气这一侧",
        paragraphs: [
          "吃电超过正常的压缩机会触发保护再重启 —— 经由一颗失效的电容（RM 180–230）、一个打火的接触器或继电器（RM 180–250 和 RM 150–200）、或者一个带负载就塌下去的电源。这些是按排查顺序做的维修，不是猜，而排查是 RM 120–180。",
          "将坏的继电器或接触器还会让机器每隔几秒「咔」一声启停，那声音跟十五分钟的循环完全不同，值得在电话里描述清楚。",
          "要当紧急处理的是：机器既循环又跳闸。那是电源或者绝缘问题，应该在隔离开关关掉，然后别再碰它。",
        ],
      },
      {
        heading: "今晚做什么，什么时候预约",
        paragraphs: [
          "今晚：把室外机周围 30 cm 清空、把衣服拿开、冲一下室内滤网、把温度设成比您想要的房间低两度。如果循环变长了，原因是风路或者设定，您免费学到了答案。",
          "预约：如果风路干净、设定合理，循环还是两三分钟；或者机器跳闸；或者室外风扇不转。RM 120–170 的保养加一次排查，比一台压缩机便宜；而短循环了一年的压缩机，是 RM 450–800 的压缩机维修。",
          "不要：不停地在隔离开关上关掉再开，看它会不会自己好。每次重启都会重置三分钟保护，让压缩机再吃一次重启动 —— 那正是磨坏它的东西。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How often should a normal air-cond cycle?",
        answer:
          "A non-inverter unit in a bedroom typically runs fifteen to twenty minutes, then rests. Two or three minutes is short cycling, and fifteen minutes with the room comfortable is the machine working as designed.",
      },
      {
        question: "Is short cycling expensive?",
        answer:
          "Yes — each start draws a surge of current, and a compressor that starts thirty times an hour wears faster. It also removes less moisture per cycle, so the room can feel cold and clammy at once.",
      },
      {
        question: "Can I fix short cycling myself?",
        answer:
          "Sometimes. Clear 30 cm around the outdoor unit, rinse the indoor filter, and check the setpoint. If the cycle lengthens, it was airflow; if not, it needs a diagnosis at RM 120–180.",
      },
      {
        question: "My inverter unit never stops — is that short cycling?",
        answer:
          "No. An inverter slows the compressor and holds it there, so continuous low-power running is normal. Short cycling is a compressor that starts and stops repeatedly, which an inverter should not do.",
      },
      {
        question: "Could it be the capacitor?",
        answer:
          "Possibly — a failing capacitor at RM 180–230 makes the compressor hard to start and can trip its protection. That is a diagnosis-order repair, not a guess, and the diagnosis is RM 120–180.",
      },
    ],
    ms: [
      {
        question: "Berapa kerap aircond biasa patut berkitar?",
        answer:
          "Unit bukan inverter dalam bilik tidur biasanya berjalan lima belas hingga dua puluh minit, kemudian berehat. Dua tiga minit ialah kitaran pendek, dan lima belas minit dengan bilik selesa ialah mesin bekerja seperti direka.",
      },
      {
        question: "Adakah kitaran pendek mahal?",
        answer:
          "Ya — setiap permulaan menarik lonjakan arus, dan kompressor yang bermula tiga puluh kali sejam lebih cepat haus. Ia juga membuang kurang kelembapan setiap kitaran, jadi bilik boleh terasa sejuk dan melekit serentak.",
      },
      {
        question: "Bolehkah saya baiki kitaran pendek sendiri?",
        answer:
          "Kadangkala. Kosongkan 30 cm sekeliling unit luar, bilas penapis dalaman, dan periksa titik set. Jika kitaran memanjang, ia aliran udara; jika tidak, ia perlukan diagnosis RM 120–180.",
      },
      {
        question: "Unit inverter saya tidak pernah berhenti — adakah itu kitaran pendek?",
        answer:
          "Tidak. Inverter memperlahankan kompressor dan menahannya di situ, jadi berjalan berterusan pada kuasa rendah adalah normal. Kitaran pendek ialah kompressor yang berulang kali bermula dan berhenti, yang tidak sepatutnya dilakukan inverter.",
      },
      {
        question: "Mungkinkah ia kapasitornya?",
        answer:
          "Mungkin — kapasitor yang gagal pada RM 180–230 membuatkan kompressor sukar bermula dan boleh memotong perlindungannya. Itu pembaikan mengikut urutan diagnosis, bukan tekaan, dan diagnosisnya RM 120–180.",
      },
    ],
    zh: [
      {
        question: "正常的空调多久循环一次？",
        answer:
          "卧室里的定频机一般跑十五到二十分钟，然后歇一下。两三分钟就是短循环；十五分钟而房间舒服，就是机器按设计在工作。",
      },
      {
        question: "短循环费钱吗？",
        answer:
          "费。每次启动都有一个电流冲击，一小时启动三十次的压缩机老化得更快。它每个循环除的水也更少，所以房间可能同时觉得冷和黏。",
      },
      {
        question: "短循环我自己能处理吗？",
        answer:
          "有时候能。把室外机周围 30 cm 清空、冲室内滤网、看设定温度。循环变长就是风路问题；没变就需要 RM 120–180 的排查。",
      },
      {
        question: "我的变频机从不停机 —— 那是短循环吗？",
        answer:
          "不是。变频机把压缩机降速并稳住，所以低功率连续运行是正常的。短循环是压缩机反复启停，变频机不该这样。",
      },
      {
        question: "会不会是电容？",
        answer:
          "有可能 —— 失效的电容 RM 180–230，会让压缩机难启动、触发保护。那是按排查顺序做的维修，不是猜，而排查是 RM 120–180。",
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["notCooling", "tripping", "noisy"],
    posts: ["aircond-3-minute-rule", "aircond-outdoor-unit-placement", "capacitor-vs-compressor-failure"],
  },
};

export default post;
