import type { BlogPost } from "@/lib/content/types";

/**
 * Technical guide — the sensor, and why the number on the remote is not the
 * number in the room.
 *
 * A split has no wall thermostat. It has a thermistor in the return path, near
 * the ceiling, and everything about "the air-cond is not cold enough" starts
 * there.
 */
const post: BlogPost = {
  slug: "aircond-thermostat-and-sensor",
  categoryKey: "technical",
  category: { en: "Technical", ms: "Teknikal", zh: "技术" },
  title: {
    en: "There is no thermostat on your wall — so why does the air-cond think the room is cold?",
    ms: "Tiada termostat di dinding anda — jadi mengapa aircond menyangka bilik sudah sejuk?",
    zh: "墙上并没有温控器 —— 那为什么空调认为房间已经凉了？",
  },
  excerpt: {
    en: "A split unit measures the air coming back into it, near the ceiling, not the air at your bed. That single fact explains a setpoint of 25 that reads 28 where you sleep — and the two fixes that do not involve a repair.",
    ms: "Unit split mengukur udara yang masuk semula ke dalamnya, dekat siling, bukan udara di katil anda. Fakta tunggal itu menjelaskan titik set 25 yang terbaca 28 di tempat anda tidur — dan dua pembaikan yang tidak melibatkan kerja baiki.",
    zh: "分体机量的是回到机器里的空气，位置靠近天花板，而不是您床上那层空气。就这一件事，解释了为什么设 25 却读到 28 —— 以及两个不需要维修的解法。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-thermostat-and-sensor.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Hand holding an air-conditioner remote set to 25 degrees in front of a wall-mounted unit, with a separate room thermometer on a bedside table behind",
      ms: "Tangan memegang alat kawalan penghawa dingin yang ditetapkan 25 darjah di hadapan unit dinding, dengan termometer bilik berasingan di meja sisi di belakang",
      zh: "一只手拿着设为 25 度的空调遥控器，正对壁挂机，身后边桌上另有一个房间温度计",
    },
  },
  body: {
    en: [
      {
        heading: "The number you set is a target, not a measurement",
        paragraphs: [
          "A wall-mounted split has no thermostat on the wall. It has a small thermistor — a temperature-sensitive resistor — sitting in the path of the air returning to the unit, which for a wall unit is the air near the ceiling, a few centimetres from where the cold air is being thrown out.",
          "The unit runs until that sensor reads the setpoint. Everything else — where you sit, how high the bed is, whether a wardrobe is in the way — is invisible to it. So a display reading 25 °C means \"the air arriving at the top of the machine is 25 °C\", which is not the same claim as \"the room is 25 °C\".",
          "In a typical bedroom the difference is 2–3 °C, because cold air sinks and the sensor sits at the warmest point in the circulation. That is why a room can be set to 25 and still feel warm at the pillow at 2am.",
        ],
      },
      {
        heading: "Where the reading goes wrong",
        paragraphs: [
          "If the supply air is short-circuiting back into the return — a wardrobe, a curtain, a bed pushed up against the unit — the sensor reads air that has just been cooled and has not mixed with the room. The unit stops early, the room stays warm, and the machine looks like it is working perfectly.",
          "If the sensor itself has drifted, the unit reads a temperature that is several degrees off, and it either stops early or never stops. That is one of the few genuine sensor faults, and it is a RM 150–200 part rather than a board.",
          "And if the room is hot at head height but the unit is satisfied, the honest answer is usually that the machine was sized for the floor area and the ceiling is higher than the floor area suggests. A 1.0 HP unit in a room with a 3.6 m ceiling is a unit cooling a bigger volume than its price band was chosen for.",
        ],
        table: {
          head: ["What you see", "What the sensor is reading", "What to do"],
          rows: [
            ["Display says 25, thermometer at the bed says 28", "Air near the ceiling, mixed with supply air", "Set 23, and add a fan; check nothing blocks the return"],
            ["Unit stops after a few minutes, room still warm", "Supply air short-circuiting into the return", "Move the obstruction; the return is at the top of the unit"],
            ["Unit never stops even at 25 in a small room", "A sensor reading high, or a room gaining heat", "Measure the air-out drop first; then a thermistor at RM 150–200"],
            ["Display shows a temperature that never moves", "Sensor disconnected or failed", "Diagnosis at RM 120–180, then the part"],
            ["Cold at the ceiling, warm at the bed", "Correct reading, poor mixing", "Fan on low; the machine is doing what it was asked"],
          ],
        },
      },
      {
        heading: "Why a \"follow me\" remote changes the answer",
        paragraphs: [
          "Some remotes carry their own thermistor and send the room temperature back to the unit, so the setpoint is judged at the remote rather than at the ceiling. If your remote has that function, it is worth knowing whether it is on — a unit behaving differently depending on where the remote is lying is a unit using the remote's sensor.",
          "That function is genuinely useful in a bedroom: put the remote on the bedside table and the machine regulates at pillow height. It is useless if the remote is left in the sun, or on top of a warm appliance, because then the machine is regulating to the wrong number with more confidence.",
          "It is also the first thing to check when a customer says the air-cond \"used to work and now does not\". A remote that has been moved from the bed to a sunny window ledge can change the behaviour of the whole room.",
        ],
      },
      {
        heading: "The two fixes that need no repair",
        paragraphs: [
          "First, set the number two degrees lower than the temperature you actually want at the bed. If you want 26 at the pillow, set 24. That is not a workaround for a fault; it is what the control loop requires, and it is the cheapest thing anybody can do tonight.",
          "Second, move air. A fan on low mixes the room so the sensor sees a temperature closer to the average rather than the ceiling. The machine then runs a little longer, the room is more even, and the comfort at the bed improves more than two degrees of setpoint would achieve.",
          "What does not help is setting 16 °C. The unit cannot deliver colder air than it is capable of, the room will not reach 16, and the compressor simply runs until somebody switches it off.",
        ],
      },
      {
        heading: "When it really is the sensor",
        paragraphs: [
          "The test is a comparison: a thermometer at sitting height, well away from the airflow, against the temperature the unit displays when it has been running for half an hour with the room closed. A gap of three or four degrees that persists is worth investigating; a gap that closes once the fan is on was distribution.",
          "A failed thermistor is a small part — RM 150–200 fitted — and it is one of the few repairs where the symptom (a unit that behaves erratically around the setpoint) matches the price. A diagnosis visit is RM 120–180 depending on the work, and on an inverter unit RM 180.",
          "What we will not do is fit a board because the sensor is suspect. The order is: measure the air-out drop, check the thermistor's reading against a thermometer, and only then talk about the part.",
        ],
      },
    ],
    ms: [
      {
        heading: "Angka yang anda tetapkan ialah sasaran, bukan ukuran",
        paragraphs: [
          "Unit split dinding tiada termostat di dinding. Ia ada termistor kecil — perintang peka suhu — dalam laluan udara yang masuk semula ke unit, iaitu bagi unit dinding, udara dekat siling, beberapa sentimeter dari tempat udara sejuk dilemparkan keluar.",
          "Unit berjalan sehingga sensor itu membaca titik set. Segala-galanya — di mana anda duduk, setinggi mana katil, sama ada almari menghalang — tidak kelihatan kepadanya. Jadi paparan 25 °C bermaksud \"udara yang tiba di bahagian atas mesin ialah 25 °C\", yang bukan dakwaan sama dengan \"bilik ini 25 °C\".",
          "Dalam bilik tidur biasa perbezaannya 2–3 °C, kerana udara sejuk mendap dan sensor duduk di titik paling hangat dalam peredaran. Sebab itulah bilik boleh ditetapkan 25 dan masih terasa hangat pada bantal jam 2 pagi.",
        ],
      },
      {
        heading: "Di mana bacaannya tersasar",
        paragraphs: [
          "Jika udara bekalan memintas kembali ke laluan masuk — almari, langsir, katil ditolak rapat ke unit — sensor membaca udara yang baru disejukkan dan belum bercampur dengan bilik. Unit berhenti awal, bilik kekal hangat, dan mesin kelihatan berfungsi sempurna.",
          "Jika sensor itu sendiri sudah terpesong, unit membaca suhu beberapa darjah tersasar, dan ia sama ada berhenti awal atau tidak pernah berhenti. Itu salah satu daripada sedikit kerosakan sensor sebenar, dan ia bahagian RM 150–200 dan bukan papan.",
          "Dan jika bilik hangat pada ketinggian kepala tetapi unit sudah puas, jawapan jujurnya biasanya mesin itu dipilih untuk luas lantai sedangkan silingnya lebih tinggi daripada yang disangka luas lantai. Unit 1.0 HP dalam bilik bersiling 3.6 m ialah unit yang menyejukkan isi padu lebih besar daripada jalur harganya.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Apa yang sensor baca", "Apa perlu dibuat"],
          rows: [
            ["Paparan 25, termometer di katil 28", "Udara dekat siling, bercampur udara bekalan", "Tetapkan 23, tambah kipas; pastikan tiada yang menghalang laluan masuk"],
            ["Unit berhenti selepas beberapa minit, bilik masih hangat", "Udara bekalan memintas ke laluan masuk", "Alihkan penghalang; laluan masuk di bahagian atas unit"],
            ["Unit tidak pernah berhenti walaupun 25 dalam bilik kecil", "Sensor membaca tinggi, atau bilik mendapat haba", "Ukur penurunan udara keluar dahulu; kemudian termistor RM 150–200"],
            ["Paparan menunjukkan suhu yang tidak berubah", "Sensor tercabut atau gagal", "Diagnosis RM 120–180, kemudian bahagiannya"],
            ["Sejuk di siling, hangat di katil", "Bacaan betul, pencampuran lemah", "Kipas perlahan; mesin melakukan apa yang diminta"],
          ],
        },
      },
      {
        heading: "Mengapa alat kawalan \"ikuti saya\" mengubah jawapannya",
        paragraphs: [
          "Sesetengah alat kawalan membawa termistor sendiri dan menghantar suhu bilik kembali ke unit, jadi titik set dinilai pada alat kawalan dan bukan di siling. Jika alat kawalan anda ada fungsi itu, wajar diketahui sama ada ia dihidupkan — unit yang berkelakuan berbeza bergantung di mana alat kawalan diletakkan ialah unit yang menggunakan sensor alat kawalan.",
          "Fungsi itu benar-benar berguna dalam bilik tidur: letakkan alat kawalan di meja sisi dan mesin mengawal selia pada ketinggian bantal. Ia tidak berguna jika alat kawalan ditinggalkan di bawah matahari, atau di atas perkakas panas, kerana mesin mengawal selia kepada angka yang salah dengan lebih yakin.",
          "Ia juga perkara pertama untuk diperiksa apabila pelanggan berkata aircond \"dulu berfungsi, sekarang tidak\". Alat kawalan yang dipindahkan dari katil ke birai tingkap yang cerah boleh mengubah kelakuan seluruh bilik.",
        ],
      },
      {
        heading: "Dua pembaikan yang tidak perlukan kerja baiki",
        paragraphs: [
          "Pertama, tetapkan angka dua darjah lebih rendah daripada suhu yang anda mahu di katil. Jika anda mahu 26 pada bantal, tetapkan 24. Itu bukan jalan pintas untuk kerosakan; itulah yang diperlukan oleh gelung kawalan, dan ia perkara termurah yang boleh dilakukan sesiapa malam ini.",
          "Kedua, gerakkan udara. Kipas perlahan mencampur bilik supaya sensor melihat suhu lebih dekat kepada purata dan bukan siling. Mesin kemudian berjalan sedikit lebih lama, bilik lebih sekata, dan keselesaan di katil bertambah lebih daripada dua darjah titik set.",
          "Yang tidak membantu ialah menetapkan 16 °C. Unit tidak boleh menghantar udara lebih sejuk daripada kemampuannya, bilik tidak akan sampai 16, dan kompressor hanya berjalan sehingga seseorang mematikannya.",
        ],
      },
      {
        heading: "Bila ia benar-benar sensornya",
        paragraphs: [
          "Ujiannya perbandingan: termometer pada ketinggian duduk, jauh dari aliran udara, berbanding suhu yang dipaparkan unit selepas berjalan setengah jam dengan bilik tertutup. Jurang tiga empat darjah yang berterusan wajar disiasat; jurang yang menutup apabila kipas dihidupkan ialah pengagihan.",
          "Termistor rosak ialah bahagian kecil — RM 150–200 dipasang — dan ia salah satu daripada sedikit pembaikan di mana gejalanya (unit yang berkelakuan tidak menentu sekitar titik set) sepadan dengan harganya. Lawatan diagnosis RM 120–180 bergantung kerja, dan pada unit inverter RM 180.",
          "Apa yang kami tidak akan lakukan ialah memasang papan kerana sensornya disyaki. Urutannya: ukur penurunan udara keluar, bandingkan bacaan termistor dengan termometer, dan hanya kemudian bercakap tentang bahagian.",
        ],
      },
    ],
    zh: [
      {
        heading: "您设的数字是目标，不是测量值",
        paragraphs: [
          "壁挂分体机墙上没有温控器。它有一个小小的热敏电阻，装在回风经过的地方 —— 对壁挂机来说，那是靠近天花板、离出风口只有几厘米的那层空气。",
          "机器一直跑到这个传感器读到设定温度为止。其他一切 —— 您坐在哪、床有多高、有没有柜子挡着 —— 它都看不见。所以显示 25 °C 的意思是「到机器顶部的空气是 25 °C」，不是「这个房间是 25 °C」。",
          "典型卧室里差 2–3 °C，因为冷空气会往下沉，而传感器坐在这圈气流里最暖的那个点。这就是为什么设 25 的房间，凌晨两点枕头上还是温的。",
        ],
      },
      {
        heading: "读数在哪儿会错",
        paragraphs: [
          "如果送风短路回到回风口 —— 一个衣柜、一片窗帘、床被推到贴着机器 —— 传感器读的是刚被吹冷、还没跟房间混过的空气。机器早早停机，房间还是热的，而机器看起来一切正常。",
          "如果传感器本身漂了，机器读到的温度偏几度，它要么早早停机、要么永远不停。这是少数真正的传感器故障之一，价钱是 RM 150–200 的零件，不是一块板子。",
          "如果头顶高度是热的、而机器已经满足，诚实的答案通常是：这台机器是按地面积配的，而天花板比地面积所暗示的要高。3.6 米层高房间里的一台 1.0 匹，是在给一个比它价位所对应的更大的体积降温。",
        ],
        table: {
          head: ["您看到什么", "传感器在读什么", "该怎么办"],
          rows: [
            ["显示 25，床边温度计 28", "靠近天花板、混了送风的空气", "设 23，加风扇；检查回风口有没有被挡"],
            ["开几分钟就停，房间还是热", "送风短路进回风", "把挡着的东西挪开；回风口在机器顶部"],
            ["小房间里设 25 也永不停机", "传感器读高了，或者房间在进热", "先测出风温差；再查 RM 150–200 的热敏电阻"],
            ["显示的温度一直不动", "传感器脱了或者坏了", "诊断 RM 120–180，然后换件"],
            ["天花板冷、床上热", "读数正确，混合不好", "开低档风扇；机器在做它被要求做的事"],
          ],
        },
      },
      {
        heading: "「跟随我」遥控器会改变答案",
        paragraphs: [
          "有些遥控器自带热敏电阻，把室温送回机器，于是设定温度在遥控器那座、不在天花板那座被判断。如果您的遥控器有这个功能，值得弄清楚它开没开 —— 一台机器随遥控器放在哪儿而表现不同，它就是在用遥控器的传感器。",
          "这个功能在卧室里是真的有用：把遥控器放在床头柜上，机器就在枕头高度调节。但如果遥控器被丢在太阳下、或者放在热电器上面，它就没用了 —— 那时机器是在对一个错的数字做更自信的调节。",
          "它也是客户说「以前好好的，现在不行了」时第一个要看的地方。遥控器从床上挪到晒得着的窗台，整间房子的行为都能变。",
        ],
      },
      {
        heading: "两个不用修的解决办法",
        paragraphs: [
          "第一，把设定温度设成比您真正想要的低两度。想要枕头那儿 26，就设 24。这不是绕开故障的权宜之计，这是控制回路本来就需要的 —— 也是今晚谁都能做的最便宜的一件事。",
          "第二，让空气动起来。低档风扇把房间搅匀，传感器看到的温度更接近平均值、而不是天花板。机器因此多跑一会儿，房间更均匀，床上的舒服度提升比「降两度设定」还大。",
          "没用的做法是设 16 °C。机器送不出比它能力更冷的风，房间到不了 16，压缩机只是一直跑到有人关掉它。",
        ],
      },
      {
        heading: "什么时候真的是传感器",
        paragraphs: [
          "测法是比对：一个温度计放在坐高处、避开气流，跟机器在关着房间、开了半小时之后显示的温度比。三四度的差一直存在，值得查；风扇一开差就没了，那是分配问题。",
          "热敏电阻坏了是个小件 —— 连工包料 RM 150–200 —— 也是少数「症状（机器在设定温度附近行为古怪）跟价钱对得上」的维修。按工量一次诊断上门 RM 120–180，变频机 RM 180。",
          "我们不会因为怀疑传感器就换板子。顺序是：测出风温差、把热敏电阻的读数跟温度计比，然后才谈零件。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Why does my air-cond stop at 25 when the room is still 28?",
        answer:
          "Because it is measuring the air returning to the unit near the ceiling, not the air at your bed. Set two degrees lower than the temperature you want, and add a fan so the room mixes.",
      },
      {
        question: "Where is the temperature sensor in a wall-mounted unit?",
        answer:
          "In the return-air path behind the front grille, near the top of the indoor unit. It is the sensor that decides when the compressor stops, and it is why the display is not a room thermometer.",
      },
      {
        question: "What is the \"follow me\" button on my remote?",
        answer:
          "Some remotes carry their own sensor and send the room temperature back to the unit, so the setpoint is judged where the remote is. Useful bedside; misleading if the remote is left in the sun.",
      },
      {
        question: "Can a faulty sensor be replaced on its own?",
        answer:
          "Yes — a thermistor is RM 150–200 fitted, after a diagnosis visit at RM 120–180. It is one of the few repairs where the part, not a board, is the answer.",
      },
      {
        question: "Should I set 16 °C to cool the room faster?",
        answer:
          "No. The unit cannot deliver colder air than it is built for, and the room will not reach 16. It just runs until you switch it off, which costs more and does not cool faster.",
      },
    ],
    ms: [
      {
        question: "Mengapa aircond saya berhenti pada 25 sedangkan bilik masih 28?",
        answer:
          "Kerana ia mengukur udara yang masuk semula ke unit dekat siling, bukan udara di katil anda. Tetapkan dua darjah lebih rendah daripada suhu yang anda mahu, dan tambah kipas supaya bilik bercampur.",
      },
      {
        question: "Di mana sensor suhu dalam unit dinding?",
        answer:
          "Dalam laluan udara masuk di belakang grill depan, dekat bahagian atas unit dalaman. Ia sensor yang menentukan bila kompressor berhenti, dan sebab itulah paparan bukan termometer bilik.",
      },
      {
        question: "Apakah butang \"follow me\" pada alat kawalan saya?",
        answer:
          "Sesetengah alat kawalan membawa sensor sendiri dan menghantar suhu bilik kembali ke unit, jadi titik set dinilai di tempat alat kawalan berada. Berguna di sisi katil; mengelirukan jika alat kawalan ditinggalkan di bawah matahari.",
      },
      {
        question: "Bolehkah sensor rosak diganti bersendirian?",
        answer:
          "Boleh — termistor RM 150–200 dipasang, selepas lawatan diagnosis RM 120–180. Ia salah satu daripada sedikit pembaikan di mana bahagiannya, bukan papan, jawapannya.",
      },
      {
        question: "Patutkah saya tetapkan 16 °C supaya bilik lebih cepat sejuk?",
        answer:
          "Tidak. Unit tidak boleh menghantar udara lebih sejuk daripada yang ia dibina untuk, dan bilik tidak akan sampai 16. Ia hanya berjalan sehingga anda mematikannya, yang lebih mahal dan tidak lebih cepat.",
      },
    ],
    zh: [
      {
        question: "房间还 28 度，空调为什么 25 度就停了？",
        answer:
          "因为它量的是回到机器、靠近天花板的那层空气，不是您床上的空气。把设定比您想要的低两度，再加一台风扇让房间混匀。",
      },
      {
        question: "壁挂机的温度传感器在哪？",
        answer:
          "在前面板后面的回风路上，靠近室内机顶部。它就是决定压缩机什么时候停的那个传感器，也是为什么显示屏不是房间温度计。",
      },
      {
        question: "遥控器上的「follow me」是什么？",
        answer:
          "有些遥控器自带传感器，把房间温度送回机器，于是设定温度按遥控器所在的位置来判断。放在床头很有用；放在晒得着的地方就会误导。",
      },
      {
        question: "传感器坏了能单独换吗？",
        answer:
          "能 —— 热敏电阻连工带料 RM 150–200，在 RM 120–180 的诊断上门之后。这是少数「换零件、不换板子」的维修。",
      },
      {
        question: "设 16 °C 会凉得更快吗？",
        answer:
          "不会。机器送不出超过它设计能力更冷的风，房间也到不了 16 度。它只是一直跑到您关掉，更贵，也不会更快。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["notCooling", "highBill"],
    posts: ["aircond-remote-guide", "aircond-hp-btu-sizing", "furniture-blocking-airflow"],
  },
};

export default post;
