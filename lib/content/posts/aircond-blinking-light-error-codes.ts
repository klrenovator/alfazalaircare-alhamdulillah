import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-blinking-light-error-codes",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Air-cond light blinking? How to read the error code before you call anyone",
    ms: "Lampu aircond berkelip? Cara baca kod ralat sebelum anda menghubungi sesiapa",
    zh: "空调指示灯在闪？先读出故障码，再叫人",
  },
  excerpt: {
    en: "A blinking light is not a fault, it is a message. Here is how to get the code out of the machine, what the common ones mean, and which ones you can safely ignore.",
    ms: "Lampu berkelip bukan kerosakan, ia mesej. Ini cara mengeluarkan kod daripada mesin, apa maksud yang biasa, dan mana yang boleh anda abaikan dengan selamat.",
    zh: "指示灯闪烁不是故障，是讯息。以下是从机器里把码读出来的方法、常见码的含义，以及哪些可以放心先不管。",
  },
  date: "2026-12-01",
  readingMinutes: 7,
  image: {
    src: "/blog/aircond-blinking-light-error-codes.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A small green LED blinking on the front panel of an air-cond indoor unit",
      ms: "Lampu LED hijau kecil berkelip pada panel hadapan unit dalaman aircond",
      zh: "室内机面板上一颗闪烁的绿色小指示灯",
    },
  },
  body: {
    en: [
      {
        heading: "What the blinking actually means",
        paragraphs: [
          "The control board in your indoor unit runs a self-test continuously. When a sensor reads outside its expected range, or a component does not respond when commanded, or an outdoor unit fails to talk to an indoor unit, the board stores a code and blinks a lamp. The blink is not the fault. It is the machine telling you it has already diagnosed something and wants you to read it.",
          "This matters because the code narrows the search enormously. A technician who arrives without the code tests everything; a technician who arrives with it tests one subsystem. That is the difference between a half-hour visit and a two-hour visit, and it usually shows up in the bill.",
          "It also protects you from a specific kind of bad advice: 'the board is spoiled, RM 800'. A board is one of the last things that fails. Most codes point at a sensor or a motor that costs a fraction of that.",
        ],
      },
      {
        heading: "Getting the code out of the machine",
        paragraphs: [
          "Most modern wall units store the last code and will show it on demand. The usual method is a button combination on the remote held for around five seconds while pointing at the unit — commonly the timer-cancel or the fan-speed plus temperature pair. The indoor display then shows a two-character alphanumeric code, sometimes followed by a second one.",
          "Daikin units typically show codes like A5, C4, U0 or H6. Panasonic units generally use an H or F prefix followed by two digits, such as H11 or F90. Mitsubishi and Acson differ again. Because the mapping varies by model and generation, treat any code you read on a forum as a hint and confirm it against your own model's service manual or the sticker inside the indoor unit's front panel.",
          "If your remote has no code function, count the blinks. Many units blink a set number of times, pause, then repeat. The count and the pause pattern are the code. Photograph or film it — a video is far easier to interpret than a description over the phone.",
        ]
      },
      {
        heading: "The codes worth knowing",
        paragraphs: [
          "Across the common brands sold in Malaysia, a handful of failures account for most blinking-light calls, and they group into four families.",
          "Sensor faults — codes in the C and H families depending on brand — mean a thermistor has failed or is reading implausibly. The symptoms are usually the opposite of what people expect: the unit may run continuously and ice up, or short-cycle every few minutes because it thinks the room is already cold. The part is inexpensive and the diagnosis is quick.",
          "Communication faults — codes beginning with U — mean the indoor and outdoor units have stopped talking. This is often a wiring problem, a loose terminal, or a board on one side. It is rarely the cheapest repair but it is rarely the most expensive either, and it should never be diagnosed over the phone.",
          "Refrigerant and pressure faults — U0, F90-series and similar — indicate a system that is short of gas or has a pressure abnormality. This is the one family where the code and the cause are furthest apart: the code tells you the system is unhappy about pressure, not whether the gas leaked, the valve failed, or the coil is blocked.",
          "Motor and position faults — fan motor codes and position-sensor codes — mean a fan is not turning when told to, or the compressor cannot establish its rotor position. Fan motor codes are common after years of dust; position-sensor faults often point at the inverter board.",
        ],
        table: {
          head: ["What you see", "What it usually means", "What to do before we arrive"],
          rows: [
            ["A repeating blink count, then a pause", "The machine is reporting a stored fault code", "Count the blinks and note the pattern"],
            ["Only the timer light flashing", "Often a filter reminder or a schedule", "Clean the filter, reset the timer"],
            ["Blinks, runs, then stops", "A protection cut-out", "Stop restarting it and let it rest"],
            ["No light at all", "Power or the control board", "Check the breaker once, then call"],
          ],
        }
      },
      {
        heading: "What you can safely do before the technician arrives",
        paragraphs: [
          "Four things, and no more. Switch the unit off at the isolator and back on after a minute — a genuine transient fault clears, and a real fault comes straight back. Check the remote is not locked or in a mode that looks like a fault. Confirm the outdoor unit has power at its own isolator, because a tripped outdoor supply trips nothing indoors and reads exactly like a board failure.",
          "Look at the drain. A unit that has overflowed onto the wall may blink as a secondary symptom if water has reached a connector or the float switch, and that is a cheap fix if you catch it early.",
          "What not to do: do not open the indoor unit's electrical cover, do not reset the breaker repeatedly hoping it holds, and do not let anyone talk you into a board replacement before the code has been read and the sensor values measured. Those three are how people spend RM 800 on a RM 120 fault.",
        ],
      },
      {
        heading: "When it is not an error code at all",
        paragraphs: [
          "Not every blink is a diagnostic. Some units blink the lamp when the filter needs cleaning, which is a reminder rather than a fault and resets when you clean and replace it. Some blink in defrost mode during cooling operation in very humid weather, which is normal and stops on its own.",
          "A single slow blink with the unit running normally is usually the filter reminder. A rapid repeated blink with the unit stopped is a code. If you cannot tell which you have, film ten seconds of it and send it — that resolves the question in one message instead of a visit.",
        ],
      },
      {
        heading: "Why the code matters even if you do not understand it",
        paragraphs: [
          "You do not need to know what A5 means to benefit from having it. What you need is for the person quoting you to be able to connect that code to a specific test, a specific part and a specific price.",
          "So when you call, lead with the code and the model number. A company that responds with 'we will send someone to check' is being honest. A company that responds with a price before asking for the code is guessing, and you should notice that.",
        ],
      },
      {
        heading: "What to have ready when you call",
        paragraphs: [
          "The model number from the outdoor unit's rating plate, the code as displayed, a ten-second video of the blink pattern if there is no display, the age of the unit, and whether anything changed recently — a service, a thunderstorm, a renovation, a move. That last one is more diagnostic than people realise; a code that appeared the day after electrical work is a different investigation from a code that appeared on its own.",
          "With those five things, a good technician can often tell you which parts to bring before leaving the workshop. Without them, the first visit is a diagnosis and the second is the repair, and you pay for both.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa maksud lampu berkelip itu sebenarnya",
        paragraphs: [
          "Papan kawalan dalam unit dalaman anda menjalankan ujian kendiri secara berterusan. Apabila penderia membaca di luar julat yang dijangkakan, atau komponen tidak bertindak balas apabila diarahkan, atau unit luaran gagal berhubung dengan unit dalaman, papan itu menyimpan kod dan mengelipkan lampu. Kelipan itu bukan kerosakan. Ia mesin memberitahu anda bahawa ia sudah mendiagnosis sesuatu dan mahu anda membacanya.",
          "Ini penting kerana kod itu menyempitkan carian dengan sangat banyak. Juruteknik yang tiba tanpa kod akan menguji semuanya; juruteknik yang tiba dengan kod menguji satu subsistem. Itulah perbezaan antara lawatan setengah jam dan lawatan dua jam, dan biasanya ia kelihatan pada bil.",
          "Ia juga melindungi anda daripada sejenis nasihat buruk: 'papan rosak, RM 800'. Papan ialah antara komponen terakhir yang gagal. Kebanyakan kod menunjuk kepada penderia atau motor yang berharga sebahagian kecil daripada itu.",
        ],
      },
      {
        heading: "Mengeluarkan kod daripada mesin",
        paragraphs: [
          "Kebanyakan unit dinding moden menyimpan kod terakhir dan akan menunjukkannya atas permintaan. Kaedah biasa ialah gabungan butang pada alat kawalan yang ditekan sekitar lima saat sambil menghalakannya ke unit — lazimnya butang batal pemasa atau pasangan kelajuan kipas dengan suhu. Paparan dalaman kemudian menunjukkan kod alfanumerik dua aksara, kadangkala diikuti dengan satu lagi.",
          "Unit Daikin lazimnya menunjukkan kod seperti A5, C4, U0 atau H6. Unit Panasonic umumnya menggunakan awalan H atau F diikuti dua digit, seperti H11 atau F90. Mitsubishi dan Acson berbeza lagi. Kerana pemetaannya berbeza mengikut model dan generasi, anggap apa-apa kod yang anda baca di forum sebagai petunjuk dan sahkan dengan manual servis model anda sendiri atau pelekat di dalam panel hadapan unit dalaman.",
          "Jika alat kawalan anda tiada fungsi kod, kira kelipannya. Banyak unit berkelip beberapa kali, berhenti, kemudian mengulanginya. Bilangan dan corak jeda itulah kodnya. Ambil gambar atau rakam video — video jauh lebih mudah ditafsirkan daripada penerangan melalui telefon.",
        ]
      },
      {
        heading: "Kod yang wajar diketahui",
        paragraphs: [
          "Merentas jenama biasa yang dijual di Malaysia, beberapa kerosakan menyumbang majoriti panggilan lampu berkelip, dan ia terbahagi kepada empat keluarga.",
          "Kerosakan penderia — kod dalam keluarga C dan H bergantung pada jenama — bermakna termistor telah gagal atau membaca nilai yang tidak masuk akal. Gejalanya biasanya bertentangan dengan jangkaan orang: unit mungkin berjalan berterusan dan berais, atau berkitar pendek setiap beberapa minit kerana ia menyangka bilik sudah sejuk. Alat gantinya murah dan diagnosisnya cepat.",
          "Kerosakan komunikasi — kod bermula dengan U — bermakna unit dalaman dan luaran berhenti berhubung. Ini sering masalah pendawaian, terminal longgar, atau papan pada satu sisi. Ia jarang pembaikan paling murah tetapi jarang paling mahal juga, dan ia tidak sepatutnya didiagnosis melalui telefon.",
          "Kerosakan refrigeran dan tekanan — U0, siri F90 dan seumpamanya — menunjukkan sistem kekurangan gas atau mempunyai kelainan tekanan. Ini satu keluarga di mana kod dan puncanya paling jauh berjarak: kod memberitahu sistem tidak senang dengan tekanan, bukan sama ada gas bocor, injap gagal, atau gegelung tersumbat.",
          "Kerosakan motor dan kedudukan — kod motor kipas dan kod penderia kedudukan — bermakna kipas tidak berpusing apabila diarahkan, atau kompressor tidak dapat menetapkan kedudukan rotornya. Kod motor kipas biasa selepas bertahun habuk; kerosakan penderia kedudukan sering menunjuk kepada papan inverter.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Maksud biasanya", "Apa yang patut dibuat sebelum kami tiba"],
          rows: [
            ["Bilangan kelip berulang, kemudian berhenti", "Mesin melaporkan kod kerosakan tersimpan", "Kira kelip dan catat coraknya"],
            ["Hanya lampu pemasa berkelip", "Selalunya peringatan penapis atau jadual", "Cuci penapis, set semula pemasa"],
            ["Berkelip, berjalan, kemudian berhenti", "Perlindungan terputus", "Berhenti menghidupkan semula"],
            ["Tiada lampu langsung", "Kuasa atau papan kawalan", "Periksa pemutus sekali, kemudian hubungi"],
          ],
        }
      },
      {
        heading: "Apa yang boleh anda lakukan dengan selamat sebelum juruteknik tiba",
        paragraphs: [
          "Empat perkara, tidak lebih. Matikan unit pada pengasing dan hidupkan semula selepas seminit — kerosakan sementara yang tulen akan hilang, dan kerosakan sebenar akan kembali serta-merta. Periksa alat kawalan tidak terkunci atau dalam mod yang kelihatan seperti kerosakan. Sahkan unit luaran mempunyai bekalan kuasa pada pengasingnya sendiri, kerana bekalan luaran yang trip tidak men-trip apa-apa di dalam dan kelihatan tepat seperti kegagalan papan.",
          "Lihat saliran. Unit yang telah melimpah ke dinding mungkin berkelip sebagai gejala sekunder jika air telah sampai ke penyambung atau suis pelampung, dan itu pembaikan murah jika anda perasan awal.",
          "Apa yang tidak patut dilakukan: jangan buka penutup elektrik unit dalaman, jangan reset pemutus litar berulang kali berharap ia bertahan, dan jangan biarkan sesiapa meyakinkan anda menggantikan papan sebelum kod dibaca dan nilai penderia diukur. Ketiga-tiganya ialah cara orang membelanjakan RM 800 untuk kerosakan RM 120.",
        ],
      },
      {
        heading: "Apabila ia bukan kod ralat langsung",
        paragraphs: [
          "Bukan setiap kelipan ialah diagnostik. Sesetengah unit mengelipkan lampu apabila penapis perlu dicuci, yang merupakan peringatan dan bukan kerosakan serta terpadam apabila anda cuci dan pasang semula. Sesetengah berkelip dalam mod nyahbeku semasa operasi penyejukan dalam cuaca sangat lembap, yang normal dan berhenti sendiri.",
          "Satu kelipan perlahan dengan unit berjalan normal biasanya peringatan penapis. Kelipan berulang pantas dengan unit berhenti ialah kod. Jika anda tidak dapat membezakan, rakam sepuluh saat dan hantarkan — itu menyelesaikan soalan dalam satu mesej dan bukan satu lawatan.",
        ],
      },
      {
        heading: "Mengapa kod itu penting walaupun anda tidak memahaminya",
        paragraphs: [
          "Anda tidak perlu tahu maksud A5 untuk mendapat manfaat daripada memilikinya. Apa yang anda perlukan ialah orang yang menyebut harga kepada anda dapat menghubungkan kod itu dengan ujian tertentu, alat ganti tertentu dan harga tertentu.",
          "Jadi apabila anda menelefon, mulakan dengan kod dan nombor model. Syarikat yang menjawab dengan 'kami akan hantar orang untuk periksa' sedang berterus terang. Syarikat yang menjawab dengan harga sebelum bertanya kod sedang meneka, dan anda patut perhatikan itu.",
        ],
      },
      {
        heading: "Apa yang perlu disediakan apabila anda menelefon",
        paragraphs: [
          "Nombor model dari plat penarafan unit luaran, kod seperti yang dipaparkan, video sepuluh saat corak kelipan jika tiada paparan, usia unit, dan sama ada apa-apa berubah kebelakangan ini — servis, ribut petir, renovasi, perpindahan. Yang terakhir itu lebih diagnostik daripada yang orang sedari; kod yang muncul sehari selepas kerja elektrik ialah siasatan berbeza daripada kod yang muncul sendiri.",
          "Dengan lima perkara itu, juruteknik yang baik selalunya dapat memberitahu alat ganti mana untuk dibawa sebelum meninggalkan bengkel. Tanpanya, lawatan pertama ialah diagnosis dan kedua ialah pembaikan, dan anda membayar kedua-duanya.",
        ],
      },
    ],
    zh: [
      {
        heading: "闪烁到底意味着什么",
        paragraphs: [
          "室内机的控制板一直在做自检。当某个传感器读数超出预期范围、某个部件接到指令却不响应、或者室外机与室内机失去通讯时，控制板会存下一个码并让灯闪。闪烁本身不是故障 —— 是机器在告诉您：它已经诊断出什么了，请您读出来。",
          "这很重要，因为这个码能把排查范围收得很窄。没带码来的技师要把所有东西都测一遍；带着码来的技师只测一个子系统。那是半小时上门和两小时上门的差别，通常也会体现在账单上。",
          "它还保护您不被一种特定的坏建议坑到：「板子坏了，RM 800」。控制板是最不容易坏的部件之一。大多数码指向的，是一个传感器或一个电机 —— 价钱只有那的零头。",
        ],
      },
      {
        heading: "怎么把码读出来",
        paragraphs: [
          "大多数现代壁挂机会保存最后一个码，并按需显示。常见做法是对着机器按住遥控器上的一组按键约五秒 —— 通常是「取消定时」键，或者风速加上温度的按键组合。室内机显示屏随后会给出一个两位的字母数字码，有时后面还跟第二个。",
          "大金（Daikin）通常显示 A5、C4、U0、H6 这类码。松下（Panasonic）一般用 H 或 F 开头加两位数字，例如 H11 或 F90。三菱和 Acson 又不同。因为映射随机型和代数而变，您在网上看来的任何码都只当线索，务必对照您自己机型的维修手册，或室内机前面板内侧那张贴纸确认。",
          "如果遥控器没有读码功能，就数闪烁次数。很多机器会闪固定次数、停顿、再重复。次数和停顿的节奏就是码。拍照或录视频 —— 视频比电话里口述好理解太多。",
        ]
      },
      {
        heading: "值得知道的几类码",
        paragraphs: [
          "在马来西亚常见的几个品牌里，少数几种故障占了大部分「灯在闪」的上门，而它们分成四类。",
          "传感器故障 —— 视品牌落在 C 类或 H 类 —— 说明某个热敏电阻坏了或读数不合理。症状往往与人们的预期相反：机器可能一直制冷直到结冰，或者每隔几分钟就短循环一次，因为它以为房间已经凉了。零件不贵，诊断也快。",
          "通讯故障 —— U 开头的码 —— 说明室内机与室外机不再对话。这常常是接线问题、端子松动，或某一侧的板子。它很少是最便宜的维修，但也很少是最贵的，而且绝不该在电话里下结论。",
          "冷媒与压力故障 —— U0、F90 系列等 —— 表示系统缺冷媒或压力异常。这是四类里「码和原因离得最远」的一类：码只告诉您系统对压力不满意，并没有告诉您是漏了气、阀坏了，还是盘管堵了。",
          "电机与位置故障 —— 风扇电机码和位置传感器码 —— 说明某个风扇接到指令却没转，或者压缩机建立不了转子位置。风扇电机码在积灰多年后很常见；位置传感器故障往往指向变频板。",
        ],
        table: {
          head: ["你看到的", "通常表示", "我们到达前你能做的"],
          rows: [
            ["固定次数的闪烁，然后停顿", "机器在报出已存储的故障码", "数清闪几下并记下节奏"],
            ["只有定时灯在闪", "多半是滤网提醒或定时设置", "清洗滤网，重置定时"],
            ["闪、运行、然后停机", "保护装置跳开", "别再反复开机，让它休息"],
            ["完全不亮", "电源或控制板", "检查一次断路器，然后联系我们"],
          ],
        }
      },
      {
        heading: "技师来之前，您可以安全地做四件事",
        paragraphs: [
          "就四件，不要再多了。在隔离开关处断电，一分钟后重新上电 —— 真正的瞬时故障会消失，真正的故障会立刻回来。检查遥控器有没有被锁住或处在看起来像故障的模式。确认室外机在它自己的隔离开关处有电，因为室外供电跳了而室内什么都没跳，看起来和板子坏了完全一样。",
          "看看排水。已经溢到墙上的机器，如果水碰到了接头或浮子开关，也可能作为次生症状闪灯 —— 早发现的话这是个便宜的修法。",
          "不该做的：不要打开室内机的电气盖板、不要反复复位断路器指望它能撑住、也不要让任何人在码还没读出来、传感器还没测之前说服您换板子。这三件事，就是人们花 RM 800 修一个 RM 120 故障的方法。",
        ],
      },
      {
        heading: "根本不是故障码的时候",
        paragraphs: [
          "不是每一次闪烁都是诊断。有些机器在滤网需要清洗时会让灯闪，那是提醒不是故障，您洗完装回就自己复位了。有些在非常潮湿的天气里制冷运行时会因除霜而闪，那是正常的，自己会停。",
          "单次缓慢闪烁、机器运转正常 —— 通常是滤网提醒。快速反复闪烁、机器停机 —— 那是故障码。分不清的话，录十秒发过来，一条讯息就能定，不用跑一趟。",
        ],
      },
      {
        heading: "即使您看不懂，这个码为什么还是重要",
        paragraphs: [
          "您不需要懂 A5 是什么意思，才能从「有这个码」里获益。您需要的是：给您报价的那个人，能把那个码对应到一项具体检测、一个具体零件和一个具体价钱。",
          "所以打电话时，先报码和型号。回答「我们派人去看看」的公司是诚实的。还没问码就先报一个价钱的公司是在猜 —— 这一点您应该记住。",
        ],
      },
      {
        heading: "打电话前请准备好这五样",
        paragraphs: [
          "室外机铭牌上的型号、屏幕上显示的码、没有显示屏时那段十秒的闪烁录像、机器的机龄，以及最近有没有发生什么变化 —— 保养过、打过雷、装修过、搬过家。最后这一项比人们以为的更有诊断价值：电工作业后第二天出现的码，和凭空出现的码，是两种不同的调查。",
          "有了这五样，好的技师常常能在出门前就告诉你该带哪些零件；没有这五样，第一次上门是诊断、第二次才是维修，而两次都是您付钱。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["pcb", "notTurningOn"],
  },
faqs: {
  en: [
    {
      question: "Can I look up the code online and fix it myself?",
      answer: "You can look it up, and it will tell you which circuit the board is unhappy about — not which component has failed. Use it to describe the fault accurately on the phone, and leave the diagnosis to a meter. The code narrows the search; it does not do the work.",
    },
    {
      question: "How do I read a code that blinks in a pattern rather than a number?",
      answer: "Count the long and short flashes separately and write them down, then repeat the count twice to be sure. A timer light that blinks three long and two short is a two-part code, and the model manual lists it far more reliably than a forum post.",
    },
    {
      question: "Does clearing the code fix anything?",
      answer: "It clears the display and lets you try again, which is useful once. If the same code returns within a day or two, nothing was fixed, and repeatedly resetting a protection can cost a compressor — the code is telling you which protection tripped, not asking to be silenced.",
    },
    {
      question: "Should I reset the unit to clear the code?",
      answer:
        "Once, to see whether it returns. A code that comes straight back is a hard fault and resetting again only erases the timing that helps diagnosis. Write the blink pattern down before you touch anything.",
    },
    {
      question: "Do all brands use the same blink codes?",
      answer:
        "No. The same pattern means different things on different brands and even across models. That is why the manual, or the sticker inside the indoor unit's cover, beats any list found online.",
    },
  ],
  ms: [
    {
      question: "Bolehkah saya cari kod dalam talian dan baiki sendiri?",
      answer: "Anda boleh cari, dan ia akan memberitahu litar mana yang tidak disenangi papan — bukan komponen mana yang rosak. Gunakannya untuk menerangkan kerosakan dengan tepat di telefon, dan biarkan diagnosis kepada meter. Kod menyempitkan carian; ia tidak membuat kerja itu.",
    },
    {
      question: "Bagaimana saya membaca kod yang berkelip mengikut corak dan bukan nombor?",
      answer: "Kira kilauan panjang dan pendek secara berasingan dan catat, kemudian ulang kiraan dua kali untuk pasti. Lampu pemasa yang berkelip tiga panjang dan dua pendek ialah kod dua bahagian, dan manual model menyenaraikannya jauh lebih boleh dipercayai daripada catatan forum.",
    },
    {
      question: "Adakah menghapuskan kod membaiki apa-apa?",
      answer: "Ia menghapuskan paparan dan membolehkan anda cuba sekali lagi, yang berguna sekali. Jika kod sama kembali dalam sehari dua, tiada apa diperbaiki, dan mereset perlindungan berulang boleh merugikan kompressor — kod itu memberitahu perlindungan mana yang melantik, bukan meminta didiamkan.",
    },
    {
      question: "Patutkah saya set semula unit untuk memadam kod?",
      answer:
        "Sekali, untuk lihat sama ada ia kembali. Kod yang kembali serta-merta ialah kerosakan keras dan menetap semula hanya memadam masa yang membantu diagnosis. Catat corak kelip sebelum menyentuh apa-apa.",
    },
    {
      question: "Adakah semua jenama menggunakan kod kelip yang sama?",
      answer:
        "Tidak. Corak yang sama bermaksud berbeza pada jenama berbeza dan juga antara model. Sebab itulah manual, atau pelekat di dalam penutup unit dalam, lebih baik daripada senarai dalam talian.",
    },
  ],
  zh: [
    {
      question: "能在网上查到代码，自己修吗？",
      answer: "能查，它会告诉您电板对哪个回路不满意 —— 不是哪个元件坏了。拿它在电话里把故障讲准，诊断留给表去做。代码只是把搜索范围缩小，它不干活。",
    },
    {
      question: "代码是闪灯次数而不是数字，怎么读？",
      answer: "把长闪和短闪分开数、写下来，然后重复数两次确认。定时灯「三长两短」，那是一个两段式代码；说明书上列的，比论坛帖子可靠得多。",
    },
    {
      question: "把代码清掉，能修好吗？",
      answer: "能清掉显示、让您再试一次，一次有用。如果同一个代码一两天内回来，那什么都没修好；反复复位一个保护，代价可能是一台压缩机 —— 代码是在告诉您哪个保护跳了，不是在求您把它静音。",
    },
    {
      question: "要不要复位把故障码清掉？",
      answer:
        "复一次，看看它会不会回来。马上又出现的码是硬故障，再复只会抹掉有助于判断的时间信息。动手之前先把闪灯规律记下来。",
    },
    {
      question: "所有品牌的闪灯码一样吗？",
      answer:
        "不一样。同一个规律在不同品牌、甚至不同机型上意义都不同。所以手册，或室内机盖板内侧的贴纸，比网上的清单可靠。",
    },
  ],
},
};

export default post;
