import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-noise-causes",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Air-cond noisy? Seven sounds and what each one means",
    ms: "Aircond bising? Tujuh bunyi dan maksud setiap satu",
    zh: "冷气很吵？七种声音，各自的含义",
  },
  excerpt: {
    en: "A rattle, a hum, a gurgle and a click are four different faults. Listening properly tells you whether it is a screwdriver job or a repair.",
    ms: "Berdetar, berdengung, berkelukar dan berklik ialah empat kerosakan berbeza. Mendengar dengan betul memberitahu anda sama ada ia kerja pemutar skru atau pembaikan.",
    zh: "咔哒、嗡嗡、咕噜、咔一声 —— 是四种不同的毛病。听对了，就知道是「一把螺丝刀的事」还是「要修的事」。",
  },
  date: "2026-11-30",
  readingMinutes: 4,
  image: {
    src: "/blog/aircond-noise-causes.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician with a stethoscope-like listening probe against the casing of a working air-cond indoor unit",
      ms: "Juruteknik dengan probe pendengar di selongsong unit aircond dalaman yang sedang beroperasi",
      zh: "技师用听音探杆贴着运转中的冷气机外壳",
    },
  },
  body: {
    en: [
      {
        heading: "First, which end of the system?",
        paragraphs: [
          "Indoor noise is usually airflow, mechanical or thermal. Outdoor noise is usually the compressor, the fan, or the bracket transmitting vibration into the building. Standing outside for thirty seconds tells you which conversation to have.",
          "And note when it happens: at startup, constantly, only at a certain fan speed, or only after the room has been cool for a while. Each pattern points somewhere different.",
        ],
      },
      {
        heading: "1. A rattle or vibration that stops when you press the casing",
        paragraphs: [
          "This is the most common and the cheapest. A panel screw has loosened, a clip has aged, or the front cover is not seated. Press lightly on different parts while it runs — if it quietens under your hand, you have found it.",
          "It is also worth checking the wall fixings. A bracket that has worked slightly loose turns the whole wall into a speaker, and that noise is loudest in the room behind.",
        ],
      },
      {
        heading: "2. A deep hum or drone that gets louder over months",
        paragraphs: [
          "On the indoor unit, this is often the blower bearing or a blower wheel that has become unbalanced — dirt accumulates unevenly on the blades and the whole cylinder starts to vibrate.",
          "On the outdoor unit, a hum that is louder than it used to be usually means the compressor is working harder than it should: a dirty condenser, a low charge or a failing capacitor. That is worth a proper check rather than a new mounting pad.",
        ],
      },
      {
        heading: "3. A gurgle, hiss or trickle",
        paragraphs: [
          "A slight hiss at startup is normal — that is refrigerant moving through the expansion device. A continuous trickle or gurgle is water, and water moving where it should not be means the drain is partly blocked or the pan is not draining properly.",
          "If the gurgle is coming from the outdoor unit and the cooling is weak at the same time, it can be refrigerant — which is a leak, not a noise problem.",
        ],
      },
      {
        heading: "4. A click, then silence, then a click",
        paragraphs: [
          "That cycle is the compressor trying to start and dropping out on overload. Common causes are a weak capacitor, low voltage, or a compressor that is failing. Do not keep resetting it; each attempt is hard on the windings.",
          "On an inverter unit, a click followed by a fault code and a blinking light is the board telling you what it thinks — write the code down before you call.",
        ],
      },
      {
        heading: "5. Creaking and ticking that comes and goes",
        paragraphs: [
          "Thermal expansion: plastic parts expanding and contracting as the coil heats and cools. It is normal, it is louder on some models, and it is worst in the first minutes after the unit starts or stops.",
          "If it is a sharp tick that repeats with the fan rotation, it is physical contact — a blade touching the housing or a wire touching the fan. That needs opening, not waiting.",
        ],
      },
      {
        heading: "6. A scraping or grinding sound",
        paragraphs: [
          "Something is touching something it should not, or a bearing has run dry. Stop using the unit: grinding usually means metal on metal, and continuing turns a bearing replacement into a motor replacement.",
        ],
      },
      {
        heading: "7. The noise the neighbours complain about",
        paragraphs: [
          "Outdoor units are allowed to make some noise; a failing one makes a different noise. A compressor that has become loud and hot, a fan blade with a chipped edge, or a bracket that has rusted through all need attention — and two of those are safety issues, not comfort ones.",
          "Rubber pads under the feet and a rigid bracket reduce the low-frequency hum that travels through walls. That is installation, and it is worth doing properly the first time.",
        ],
      },
      {
        heading: "The sound, the part, and whether to keep using it",
        paragraphs: [
          "Every noise on this list comes from a part, and each part has a different answer to one question: can the unit keep running while you decide? The middle column is the part; the right-hand one is the honest answer about urgency.",
        ],
        table: {
          head: ["The sound", "The part making it", "Keep running it?"],
          rows: [
            ["Rattle that stops when you press the casing", "Loose clip, screw or a sagging bracket", "Yes, and it is a ten-minute fix"],
            ["Deep hum that grows over months", "Compressor mounts, or a fan bearing losing grease", "Yes, but book it — a worn bearing becomes a seized motor"],
            ["Gurgle or hiss at start-up", "Refrigerant moving through the expansion device", "Yes, if brief; if constant, that is a leak sign"],
            ["Click, silence, click", "Capacitor or the short-cycle protection", "No — repeated attempts wear the compressor"],
            ["Creak or tick that comes and goes", "Plastic expanding as the coil changes temperature", "Yes, it is cosmetic and harmless"],
            ["Scraping or grinding, with poor cooling", "Fan blade touching ice or a collapsed bearing", "No — switch off and call"],
          ],
        },
      },
      {
        heading: "How to record it so the first visit fixes it",
        paragraphs: [
          "A technician cannot hear a noise you describe in words, and a recording is worth more than five minutes of adjectives. Five short clips, taken properly, often settle the diagnosis before anyone opens the casing.",
        ],
        bullets: [
          "Film from a metre away, with the unit in frame, so the noise can be matched to the part.",
          "Hold still for the first thirty seconds — a moving phone adds its own sounds.",
          "Record one clip of the start-up and one of it running after ten minutes.",
          "Note the time of day when it happens, and whether the room was hot when it started.",
          "Send the clip with the model number, not just the brand.",
        ],
      },
    ],
    ms: [
      {
        heading: "Pertama, hujung mana sistem itu?",
        paragraphs: [
          "Bunyi dalaman biasanya aliran udara, mekanikal atau terma. Bunyi luaran biasanya kompressor, kipas, atau braket yang memindahkan getaran ke bangunan. Berdiri di luar selama tiga puluh saat memberitahu anda perbualan mana yang perlu dibuat.",
          "Dan perhatikan bila ia berlaku: semasa mula, berterusan, hanya pada kelajuan kipas tertentu, atau hanya selepas bilik sejuk beberapa ketika. Setiap corak menunjuk ke tempat berbeza.",
        ],
      },
      {
        heading: "1. Berdetar atau bergetar yang berhenti apabila anda tekan selongsong",
        paragraphs: [
          "Ini paling biasa dan paling murah. Skru panel longgar, klip sudah tua, atau penutup hadapan tidak duduk betul. Tekan perlahan pada bahagian berbeza semasa ia berjalan — jika ia senyap di bawah tangan anda, anda sudah menjumpainya.",
          "Wajar juga memeriksa pengikat dinding. Braket yang sedikit longgar menjadikan seluruh dinding sebagai pembesar suara, dan bunyi itu paling kuat di bilik di belakangnya.",
        ],
      },
      {
        heading: "2. Dengung dalam yang menjadi lebih kuat dari bulan ke bulan",
        paragraphs: [
          "Pada unit dalaman, ini selalunya galas blower atau roda blower yang tidak seimbang — habuk terkumpul tidak sekata pada bilah dan seluruh silinder mula bergetar.",
          "Pada unit luaran, dengung yang lebih kuat daripada biasa biasanya bermakna kompressor bekerja lebih kuat daripada sepatutnya: kondenser kotor, cas rendah atau kapasitor yang lemah. Itu wajar diperiksa dengan betul, bukan sekadar ditukar pad pemasangan.",
        ],
      },
      {
        heading: "3. Berkelukar, berdesir atau menitik",
        paragraphs: [
          "Desiran sedikit semasa mula adalah normal — itu refrigeran bergerak melalui peranti pengembangan. Titisan atau kelukar berterusan ialah air, dan air bergerak di tempat yang tidak sepatutnya bermakna saliran separa tersumbat atau dulang tidak mengalir dengan betul.",
          "Jika kelukar itu datang dari unit luaran dan penyejukan lemah pada masa yang sama, ia boleh jadi refrigeran — itu kebocoran, bukan masalah bunyi.",
        ],
      },
      {
        heading: "4. Klik, kemudian senyap, kemudian klik",
        paragraphs: [
          "Kitaran itu ialah kompressor cuba bermula dan terhenti kerana beban lebih. Punca biasa ialah kapasitor lemah, voltan rendah, atau kompressor yang sedang gagal. Jangan terus menekan reset; setiap percubaan berat kepada belitan.",
          "Pada unit inverter, klik diikuti kod kerosakan dan lampu berkelip ialah papan memberitahu apa yang ia fikirkan — catat kod itu sebelum anda menelefon.",
        ],
      },
      {
        heading: "5. Berkeriut dan berketik yang datang dan pergi",
        paragraphs: [
          "Pengembangan terma: bahagian plastik mengembang dan mengecut apabila gegelung panas dan sejuk. Ia normal, lebih kuat pada sesetengah model, dan paling teruk pada minit pertama selepas unit mula atau berhenti.",
          "Jika ia ketikan tajam yang berulang mengikut putaran kipas, itu sentuhan fizikal — bilah menyentuh selongsong atau wayar menyentuh kipas. Itu perlu dibuka, bukan ditunggu.",
        ],
      },
      {
        heading: "6. Bunyi menggeser atau menggerinda",
        paragraphs: [
          "Ada sesuatu menyentuh sesuatu yang tidak sepatutnya, atau galas sudah kering. Hentikan penggunaan: menggerinda biasanya bermakna logam pada logam, dan meneruskannya menukar penggantian galas menjadi penggantian motor.",
        ],
      },
      {
        heading: "7. Bunyi yang dirungutkan jiran",
        paragraphs: [
          "Unit luar dibenarkan membuat sedikit bunyi; unit yang gagal membuat bunyi yang berbeza. Kompressor yang menjadi kuat dan panas, bilah kipas yang serpihan tepinya, atau braket yang berkarat habis semuanya perlukan perhatian — dan dua daripadanya isu keselamatan, bukan keselesaan.",
          "Pad getah di bawah kaki dan braket kaku mengurangkan dengung frekuensi rendah yang merambat melalui dinding. Itu pemasangan, dan wajar dibuat dengan betul kali pertama.",
        ],
      },
      {
        heading: "Bunyi, bahagian, dan sama ada boleh terus digunakan",
        paragraphs: [
          "Setiap bunyi dalam senarai ini datang dari satu bahagian, dan setiap bahagian ada jawapan berbeza bagi satu soalan: bolehkah unit terus berjalan sementara anda membuat keputusan? Lajur tengah ialah bahagiannya; lajur kanan ialah jawapan jujur tentang segera atau tidak.",
        ],
        table: {
          head: ["Bunyi", "Bahagian yang menghasilkannya", "Teruskan guna?"],
          rows: [
            ["Bergetar yang berhenti bila anda tekan selongsong", "Klip, skru longgar atau braket melendut", "Ya, dan ia pembaikan sepuluh minit"],
            ["Dengung dalam yang membesar berbulan-bulan", "Tapak kompressor, atau galas kipas kehilangan gris", "Ya, tetapi tempah — galas haus menjadi motor tersekat"],
            ["Berdegup atau desis semasa mula", "Refrigeran bergerak melalui alat pengembangan", "Ya, jika sebentar; jika berterusan, itu tanda kebocoran"],
            ["Klik, senyap, klik", "Kapasitor atau perlindungan kitaran pendek", "Tidak — percubaan berulang menghauskan kompressor"],
            ["Berkeriut atau berdetik yang datang dan pergi", "Plastik mengembang ketika suhu gegelung berubah", "Ya, ia kosmetik dan tidak berbahaya"],
            ["Menggeser atau mengisar, dengan penyejukan lemah", "Bilah kipas menyentuh ais atau galas runtuh", "Tidak — matikan dan hubungi"],
          ],
        },
      },
      {
        heading: "Cara merakamnya supaya lawatan pertama menyelesaikannya",
        paragraphs: [
          "Juruteknik tidak boleh mendengar bunyi yang anda huraikan dengan perkataan, dan rakaman lebih bernilai daripada lima minit kata adjektif. Lima klip pendek, dirakam dengan betul, sering menyelesaikan diagnosis sebelum sesiapa membuka selongsong.",
        ],
        bullets: [
          "Rakam dari jarak satu meter, dengan unit dalam bingkai, supaya bunyi boleh dipadankan dengan bahagiannya.",
          "Pegang telefon tetap pada tiga puluh saat pertama — telefon yang bergerak menambah bunyinya sendiri.",
          "Rakam satu klip permulaan dan satu klip selepas sepuluh minit berjalan.",
          "Catat waktu ia berlaku, dan sama ada bilik itu panas ketika ia bermula.",
          "Hantar klip bersama nombor model, bukan hanya jenama.",
        ],
      },
    ],
    zh: [
      {
        heading: "先分清：声音来自哪一头",
        paragraphs: [
          "室内的声音多半是风、机械或热胀冷缩；室外的声音多半是压缩机、风扇，或支架把震动传进楼体。站在外面三十秒，就知道该谈哪一头。",
          "还要记下什么时候响：一开机、一直响、只在某个风速、还是房间凉了一阵之后才响。每种规律指向的地方都不一样。",
        ],
      },
      {
        heading: "一、按一下外壳就不响的「哒哒」",
        paragraphs: [
          "最常见，也最便宜。面板螺丝松了、卡扣老化了、前盖没扣到位。机器转着的时候轻轻按不同部位 —— 手一按就安静，那就找到了。",
          "也值得查一下墙上的固定。支架稍微松一点，整面墙就变成音箱，而那个声音在隔壁房间最大。",
        ],
      },
      {
        heading: "二、几个月里越来越大的低频嗡嗡",
        paragraphs: [
          "室内机这一头，常是风轮轴承，或者风轮不平衡 —— 灰在叶片上积得一边多一边少，整个圆筒就开始震。",
          "室外机这一头，比原来更响的嗡嗡，通常表示压缩机比它该有的更吃力：散热器脏、冷媒不足、或电容衰弱。这个值得认真查一次，而不是换一块脚垫。",
        ],
      },
      {
        heading: "三、咕噜、嘶嘶、滴流",
        paragraphs: [
          "刚开机一点嘶声是正常的 —— 冷媒经过节流装置。持续的滴流或咕噜是水，而水在它不该走的地方流动，说明排水半堵、或水盘排不出去。",
          "如果咕噜来自室外机、同时制冷又弱，那可能是冷媒 —— 那是漏，不是噪音问题。",
        ],
      },
      {
        heading: "四、咔一声、静了、又咔一声",
        paragraphs: [
          "那是压缩机在尝试启动、又因过载掉下来。常见原因：电容衰弱、电压偏低、或压缩机正在坏。别一直按复位；每一次尝试都在磨绕组。",
          "变频机上，咔一声之后跟着故障码和闪灯 —— 那是主板在说话。打电话之前，先把码记下来。",
        ],
      },
      {
        heading: "五、时有时无的咯吱和轻响",
        paragraphs: [
          "热胀冷缩：盘管热了冷了，塑料件跟着胀缩。正常，某些机型更明显，开机或关机后的头几分钟最厉害。",
          "如果是跟着风扇转速重复的「嗒」—— 那是实体接触：叶片碰到了壳，或者线碰到了风叶。那要拆开看，不能等。",
        ],
      },
      {
        heading: "六、摩擦声或研碎声",
        paragraphs: [
          "有东西碰到了不该碰的东西，或者一个轴承已经干磨。停用：研磨声通常代表金属磨金属，继续用会把「换个轴承」变成「换个马达」。",
        ],
      },
      {
        heading: "七、邻居投诉的那种声音",
        paragraphs: [
          "室外机本来就有声音；坏掉的机器声音不一样。压缩机变得又响又烫、风叶缺了一角、支架锈穿 —— 这三样都要处理，而其中两样是安全问题，不是舒适问题。",
          "脚上的橡胶垫和刚性的支架，能削掉沿墙传播的低频嗡嗡。那属于安装，值得第一次就做对。",
        ],
      },
      {
        heading: "声音、部件，以及还能不能继续用",
        paragraphs: [
          "这张表里的每种声音都来自一个部件，而每个部件对同一个问题有不同答案：在您决定之前，机器还能不能继续开？中间一列是部件，右边一列是关于「急不急」的诚实回答。",
        ],
        table: {
          head: ["声音", "发出声音的部件", "还能继续用吗"],
          rows: [
            ["按住外壳就停的抖动", "松掉的卡扣、螺丝，或下垂的支架", "能，而且十分钟就能修好"],
            ["几个月里越来越大的低频嗡嗡声", "压缩机脚垫，或风扇轴承缺油", "能，但要预约 —— 轴承磨坏会变成卡死的马达"],
            ["开机时的咕噜声或嘶声", "冷媒经过膨胀装置", "短促就能；一直响，那是漏的迹象"],
            ["咔一声、安静、再咔一声", "电容，或短循环保护", "不能 —— 反复尝试只会磨掉压缩机"],
            ["时有时无的吱吱和嗒嗒", "盘管温度变化时塑料在胀缩", "能，这属于外观问题，无害"],
            ["刮擦、研磨声，同时不冷", "风叶碰到冰，或轴承塌了", "不能 —— 关机，叫人"],
          ],
        },
      },
      {
        heading: "怎么录，才能一趟上门就解决",
        paragraphs: [
          "技师没法听见您用形容词描述的声音，一段录音比五分钟的形容词值钱。五段短片段，拍对了，常常在人打开机壳之前就定了诊断。",
        ],
        bullets: [
          "在一米外拍，把整台机器拍进画面，声音才能对上部件。",
          "头三十秒手要稳住 —— 手机在动，会混进它自己的声音。",
          "一段录开机，另一段录开机十分钟之后。",
          "记下它出现的时间，以及当时房间是不是很热。",
          "片段连型号一起发过去，不要只报品牌。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["noisy", "switchingOff"],
  },
  faqs: {
    en: [
      {
        question: "Is a noisy air-cond dangerous?",
        answer: "Most noises are mechanical wear, not hazard. The two worth acting on immediately are a scraping fan and a burning smell with the noise, because both point to a blade striking something or an electrical part overheating. A hum alone is a booking, not an emergency.",
      },
      {
        question: "Will rubber pads under the outdoor unit stop the noise?",
        answer: "They reduce vibration transmitted into the wall, which is what neighbours usually hear. They do nothing for a worn bearing, a loose fan blade or a compressor that is failing. If the sound is inside the machine, pads only make it quieter for the person next door.",
      },
      {
        question: "Why does it only make the noise at night?",
        answer: "Three reasons, and all are testable: the room is quieter so you hear it, the unit has been running for hours and something has warmed up or iced over, and demand is lower so the compressor cycles more often. Note the time in your recording and the diagnosis gets shorter.",
      },
      {
        question: "The noise starts only in the afternoon, what does that suggest?",
        answer:
          "Heat. A fan blade that has lost a balance weight, a loose bracket or a compressor working harder all become audible as the day warms up. Note the time and the outdoor temperature: it narrows the list before anyone opens the casing.",
      },
      {
        question: "Can I chase a rattle myself before calling anyone?",
        answer:
          "For two causes, yes: press the casing to see whether the rattle stops, and check the unit sits level on its bracket. Anything inside the casing, from the blower to the motor mounts, should not be a DIY job.",
      },
    ],
    ms: [
      {
        question: "Adakah aircond berbunyi berbahaya?",
        answer: "Kebanyakan bunyi ialah haus mekanikal, bukan bahaya. Dua yang perlu ditindak serta-merta ialah kipas yang menggeser dan bau terbakar bersama bunyi, kerana kedua-duanya menunjuk kepada bilah yang memukul sesuatu atau bahagian elektrik yang terlalu panas. Dengung semata-mata ialah tempahan, bukan kecemasan.",
      },
      {
        question: "Adakah pad getah di bawah unit luaran menghentikan bunyi?",
        answer: "Ia mengurangkan getaran yang dipindahkan ke dinding, iaitu yang biasanya didengar jiran. Ia tidak melakukan apa-apa untuk galas haus, bilah kipas longgar atau kompressor yang sedang gagal. Jika bunyi itu di dalam mesin, pad hanya menjadikannya lebih senyap bagi jiran sebelah.",
      },
      {
        question: "Kenapa bunyi hanya pada waktu malam?",
        answer: "Tiga sebab, dan semuanya boleh diuji: bilik lebih senyap jadi anda mendengarnya, unit sudah berjalan berjam-jam dan sesuatu sudah panas atau berais, dan permintaan lebih rendah jadi kompressor berkitar lebih kerap. Catat waktunya dalam rakaman dan diagnosis menjadi lebih pendek.",
      },
      {
        question: "Bunyi hanya bermula pada waktu petang, apa maksudnya?",
        answer:
          "Haba. Bilah kipas yang hilang pemberat imbangan, braket longgar atau kompresor yang bekerja lebih kuat semuanya kedengaran apabila hari semakin panas. Catat waktu dan suhu luar: ia menyempitkan senarai sebelum sesiapa membuka selongsong.",
      },
      {
        question: "Bolehkah saya siasat bunyi berdetar sendiri sebelum memanggil?",
        answer:
          "Untuk dua punca, boleh: tekan selongsong untuk lihat sama ada detaran berhenti, dan periksa unit duduk rata pada braket. Apa-apa di dalam selongsong, dari blower ke tapak motor, bukan kerja sendiri.",
      },
    ],
    zh: [
      {
        question: "冷气有声音危险吗？",
        answer: "大多数声音是机械磨损，不是危险。真正要马上处理的有两种：风扇在刮擦，以及声音伴随焦味 —— 前者是叶片在打东西，后者是电气部件过热。单纯嗡嗡响是「该预约」，不是紧急情况。",
      },
      {
        question: "室外机下面垫橡胶垫能消音吗？",
        answer: "它能减少传到墙上的振动，也就是邻居通常听到的那种。对磨损的轴承、松掉的风叶、正在坏的压缩机毫无作用。声音如果来自机器内部，垫子只是让隔壁的人觉得安静了。",
      },
      {
        question: "为什么只在晚上响？",
        answer: "三个原因，都能验证：房间安静了所以您听得见；机器已经开了几个小时，某个部件热了或结了冰；负荷低，压缩机的循环次数反而更多。录音时记下时间，诊断就短一半。",
      },
      {
        question: "噪音只在下午出现，说明什么？",
        answer:
          "说明和温度有关。风叶掉了配重、支架松了、压缩机负荷变重，都会随着白天变热而变得听得到。记下时间与室外温度，在有人拆壳之前就能把范围缩小。",
      },
      {
        question: "叫人之前我可以自己先查异响吗？",
        answer:
          "有两种原因可以：按压外壳看异响是否停止，检查机器是否平放在支架上。壳子里面的一切 —— 从风轮到电机脚垫 —— 都不该自己动手。",
      },
    ],
  },
  };

export default post;
