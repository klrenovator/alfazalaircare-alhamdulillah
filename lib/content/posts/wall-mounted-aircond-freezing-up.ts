import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "wall-mounted-aircond-freezing-up",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Penyelesaian masalah", zh: "故障排查" },
  title: {
    en: "Why a wall-mounted air-cond freezes up",
    ms: "Kenapa aircond dinding berais",
    zh: "壁挂空调为什么会结冰",
  },
  excerpt: {
    en: "Ice on the coil is a symptom, never the fault. What it tells you, why switching it off is the only correct first move, and how to tell a blocked filter from a gas leak before anyone quotes you.",
    ms: "Ais pada gegelung ialah simptom, bukan kerosakan. Apa yang ia beritahu, kenapa mematikannya satu-satunya langkah pertama yang betul, dan cara membezakan penapis tersumbat daripada kebocoran gas sebelum sesiapa memberi sebut harga.",
    zh: "盘管结冰是症状，从来不是故障本身。它说明了什么、为什么第一步只能关机，以及在被报价之前怎么分辨是滤网堵了还是漏了冷媒。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/wall-mounted-aircond-freezing-up.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An open wall-mounted unit with white frost across the indoor coil",
      ms: "Unit dinding terbuka dengan fros putih menutupi gegelung dalam",
      zh: "打开的壁挂机，室内盘管上覆着一层白霜",
    },
  },
  body: {
    en: [
      {
        heading: "What freezing actually means",
        paragraphs: [
          "A working coil runs at around four to eight degrees. It is cold enough to condense water out of the air, and the airflow keeps it from going colder than that. If the coil drops below zero, the condensate becomes ice instead of running to the drain.",
          "The coil only gets that cold for two reasons: not enough air passing over it, or not enough refrigerant inside it. Every cause below is one of those two, wearing a different costume.",
          "That is the whole value of understanding it. A technician who arrives and sees ice can start from the split — airflow or charge — instead of guessing, and you can tell from the questions being asked whether the diagnosis is real.",
        ],
      },
      {
        heading: "First: switch it off and leave it off",
        paragraphs: [
          "Running a frozen unit does two harmful things. It keeps the compressor working against a coil that cannot absorb heat, and it sends liquid refrigerant back to the compressor, which is the failure mode that ends with a replacement rather than a repair.",
          "Switch it off at the remote, and if the ice is heavy, at the isolator too. Then leave it for several hours. Do not chip at the ice with a screwdriver, a knife or a key: the coil fins are thin aluminium, and a punctured coil turns a cheap fault into a gas leak.",
          "Put towels down while it thaws, because a frozen coil holds a surprising amount of water. If the ice is on the outdoor pipe and the indoor unit is dry, the same advice applies — that pipe is the symptom, the indoor coil is the problem.",
        ],
      },
      {
        heading: "Cause one: air cannot get through",
        paragraphs: [
          "This is the common one, and the cheapest. A filter that has not been washed in a year, a blower wheel furred with dust, a return grille blocked by a wardrobe or a curtain pulled over the unit, or a room where every door and window is shut so the unit recirculates its own cold air.",
          "The clues point indoors: the unit blows weakly even before it freezes, the filter is visibly grey, and the room is cool but never cold. Ice appears first at the bottom of the coil and spreads upwards as airflow through the fin pack collapses.",
          "The fix is a service — filter, blower, coil face — and a look at what is standing in front of the return. If the unit freezes again within a month of that service, the cause was not airflow and somebody stopped looking too early.",
        ],
      },
      {
        heading: "Cause two: not enough refrigerant",
        paragraphs: [
          "A slow leak starves the coil. Less refrigerant enters the evaporator, the pressure drops, the temperature drops with it, and ice forms on the part of the coil nearest the expansion device and spreads outwards.",
          "The clues are different: the unit may blow hard but not cold, the outdoor pipe frosts up right at the valve, and the freezing returns quickly after every thaw. A top-up will make it work for a month or a season and then the same thing happens, because the gas went somewhere.",
          "The correct order is a leak test, a repair or a joint replacement, then a vacuum and a weighed charge. A company that quotes a top-up without a leak test is selling you a repeat visit, whether it means to or not.",
        ],
      },
      {
        heading: "Cause three: the parts that decide when to stop",
        paragraphs: [
          "A thermistor reading the coil temperature wrong, a PCB that never signals the compressor to cycle, or a fan motor that has slowed to a crawl all produce the same result — a coil held below zero while everything else looks normal.",
          "These are the cases where the unit freezes even with a clean filter and a full charge, and where a second visit is genuinely needed, because the first one only proved what it was not.",
          "The tell is behaviour over time: freezing at the same point in every cycle, regardless of how clean the unit is, and often with the fan running slower than it used to. A fan motor that is failing is the most common of the three and the easiest to hear.",
        ],
        table: {
          head: ["What you notice", "Points to", "First test", "What it costs you"],
          rows: [
            ["Weak airflow before any ice", "Blocked filter, blower or return", "Filter out, look at the wheel", "A service, not a repair"],
            ["Blows hard but never cold", "Low refrigerant", "Frost at the outdoor valve; pressures", "Leak test, repair, re-charge"],
            ["Freezes again within weeks of a service", "Charge, not airflow", "Coil temperature and pressures", "Leak test before any top-up"],
            ["Freezes in every cycle, clean filter", "Thermistor, PCB or fan motor", "Compare fan speed and coil sensor", "Parts, after a diagnosis"],
          ],
        },
      },
      {
        heading: "Why it always seems to happen in the rainy season",
        paragraphs: [
          "Two reasons, and neither is the weather causing it. The first is that the coil is running colder relative to the air, so the ice that was a thin skin in March becomes a visible block in November.",
          "The second is that a unit used less in the wet months is often a unit whose filter was never washed in between. The freezing was building all year; the rain only made it obvious.",
          "If a unit has frozen twice, do not wait for the third time to book a diagnosis. The second freeze is the point where a repair is still a repair.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa sebenarnya ertinya berais",
        paragraphs: [
          "Gegelung yang berfungsi beroperasi sekitar empat hingga lapan darjah. Ia cukup sejuk untuk memeluwap air daripada udara, dan aliran udara menghalangnya menjadi lebih sejuk daripada itu. Jika gegelung turun di bawah sifar, kondensat menjadi ais dan bukan mengalir ke saliran.",
          "Gegelung hanya menjadi sesjuk itu kerana dua sebab: udara yang melaluinya tidak cukup, atau bahan pendingin di dalamnya tidak cukup. Setiap punca di bawah ialah salah satu daripada dua itu, dengan pakaian yang berbeza.",
          "Itulah nilai memahaminya. Juruteknik yang tiba dan melihat ais boleh bermula daripada pembahagian itu — aliran udara atau cas — dan bukan meneka, dan anda boleh tahu daripada soalan yang diajar sama ada diagnosis itu benar.",
        ],
      },
      {
        heading: "Pertama: matikannya dan biarkan mati",
        paragraphs: [
          "Mengendalikan unit berais melakukan dua perkara buruk. Ia memaksa kompressor bekerja menentang gegelung yang tidak dapat menyerap haba, dan ia menghantar bahan pendingin cecair kembali ke kompressor, iaitu cara kegagalan yang berakhir dengan penggantian dan bukan pembaikan.",
          "Matikan pada alat kawalan, dan jika ais tebal, pada pengasing juga. Kemudian biarkan beberapa jam. Jangan ketuk ais dengan pemutar skru, pisau atau kunci: sirip gegelung ialah aluminium nipis, dan gegelung yang tertusuk menukar kerosakan murah menjadi kebocoran gas.",
          "Letakkan tuala semasa ia mencair, kerana gegelung berais menyimpan air yang banyak. Jika ais berada pada paip luar sedangkan unit dalam kering, nasihat yang sama terpakai — paip itu simptom, gegelung dalam masalahnya.",
        ],
      },
      {
        heading: "Punca satu: udara tidak dapat melaluinya",
        paragraphs: [
          "Ini yang biasa, dan paling murah. Penapis yang tidak dibasuh setahun, roda blower berbulu habuk, gril laluan balik dihalang almari atau langsir yang ditarik menutupi unit, atau bilik yang semua pintu dan tingkapnya tertutup sehingga unit mengitar semula udara sejuknya sendiri.",
          "Petunjuknya menunjuk ke dalam: unit meniup lemah walaupun sebelum berais, penapis kelihatan kelabu, dan bilik sejuk tetapi tidak pernah dingin. Ais muncul dahulu di bahagian bawah gegelung dan merebak ke atas apabila aliran udara melalui sirip runtuh.",
          "Penyelesaiannya ialah servis — penapis, blower, permukaan gegelung — dan pemerhatian apa yang berdiri di hadapan laluan balik. Jika unit berais semula dalam sebulan selepas servis itu, puncanya bukan aliran udara dan seseorang berhenti mencari terlalu awal.",
        ],
      },
      {
        heading: "Punca dua: bahan pendingin tidak cukup",
        paragraphs: [
          "Kebocoran perlahan membuat gegelung kekurangan. Kurang bahan pendingin memasuki penyejat, tekanan turun, suhu turun bersamanya, dan ais terbentuk pada bahagian gegelung yang paling hampir dengan alat pengembangan lalu merebak ke luar.",
          "Petunjuknya berbeza: unit mungkin meniup kuat tetapi tidak sejuk, paip luar berfros tepat pada injap, dan pembekuan kembali cepat selepas setiap pencairan. Tambah gas akan menjadikannya berfungsi sebulan atau satu musim dan kemudian perkara sama berlaku, kerana gas itu pergi ke suatu tempat.",
          "Urutan yang betul ialah ujian kebocoran, pembaikan atau penggantian sambungan, kemudian vakum dan cas mengikut berat. Syarikat yang memberikan sebut harga tambah gas tanpa ujian kebocoran sedang menjual lawatan berulang, sama ada ia berniat atau tidak.",
        ],
      },
      {
        heading: "Punca tiga: bahagian yang menentukan bila perlu berhenti",
        paragraphs: [
          "Termistor yang membaca suhu gegelung dengan salah, PCB yang tidak pernah memberi isyarat kepada kompressor untuk berkitar, atau motor kipas yang melambat sehingga merangkak — semuanya menghasilkan keputusan yang sama: gegelung ditahan di bawah sifar sementara segala-galanya kelihatan normal.",
          "Inilah kes di mana unit berais walaupun penapis bersih dan cas penuh, dan di mana lawatan kedua benar-benar diperlukan, kerana lawatan pertama hanya membuktikan apa yang bukan puncanya.",
          "Petandanya ialah tingkah laku dari semasa ke semasa: berais pada titik yang sama dalam setiap kitaran, tanpa mengira sebersih mana unit itu, dan selalunya dengan kipas berjalan lebih perlahan daripada dahulu. Motor kipas yang gagal ialah yang paling biasa antara ketiga-tiganya dan paling mudah didengar.",
        ],
        table: {
          head: ["Apa yang anda perhatikan", "Menunjuk kepada", "Ujian pertama", "Apa kosnya"],
          rows: [
            ["Aliran udara lemah sebelum ada ais", "Penapis, blower atau laluan balik tersumbat", "Keluarkan penapis, lihat roda", "Servis, bukan pembaikan"],
            ["Meniup kuat tetapi tidak sejuk", "Bahan pendingin rendah", "Fros pada injap luar; tekanan", "Ujian bocor, baiki, cas semula"],
            ["Berais semula dalam beberapa minggu selepas servis", "Cas, bukan aliran udara", "Suhu gegelung dan tekanan", "Ujian bocor sebelum tambah gas"],
            ["Berais setiap kitaran, penapis bersih", "Termistor, PCB atau motor kipas", "Bandingkan kelajuan kipas dan sensor gegelung", "Alat ganti, selepas diagnosis"],
          ],
        },
      },
      {
        heading: "Kenapa ia selalu berlaku pada musim hujan",
        paragraphs: [
          "Dua sebab, dan cuaca bukan penyebabnya. Yang pertama ialah gegelung beroperasi lebih sejuk berbanding udara, jadi ais yang hanya selaput nipis pada Mac menjadi ketulan yang kelihatan pada November.",
          "Yang kedua ialah unit yang kurang digunakan pada bulan basah selalunya unit yang penapisnya tidak pernah dibasuh di antaranya. Pembekuan itu terbina sepanjang tahun; hujan hanya menjadikannya jelas.",
          "Jika sesuatu unit sudah berais dua kali, jangan tunggu kali ketiga untuk menempah diagnosis. Pembekuan kedua ialah titik di mana pembaikan masih benar-benar pembaikan.",
        ],
      },
    ],
    zh: [
      {
        heading: "结冰到底说明了什么",
        paragraphs: [
          "正常运行的盘管温度大约在四到八度。它冷到足以把空气中的水凝结出来，而风量让它不至于更冷。盘管一旦降到零度以下，冷凝水就结成冰，而不是流进排水管。",
          "盘管之所以会冷到这个程度，只有两个原因：经过它的空气不够，或者里面的冷媒不够。下面每一条原因都是这两者之一，只是换了件衣服。",
          "理解这一点就是它的价值。技师上門看到冰，可以从「风量还是冷媒」这条分界线开始查，而不是猜；你也能从他被问的问题判断这次诊断是不是真的。",
        ],
      },
      {
        heading: "第一步：关机，并且保持关机",
        paragraphs: [
          "让结冰的机器继续跑有两重害处。它逼着压缩机对着一块吸不了热的盘管工作，还会把液态冷媒送回压缩机 —— 那是「只能换机、不能修」的失效方式。",
          "先用遥控器关机；冰厚的话，在隔离开关处断电。然后放着几个小时。不要拿螺丝刀、小刀或钥匙去敲冰：翅片是薄铝，戳穿一块盘管，就把一个便宜的故障变成漏冷媒。",
          "化冰时铺上毛巾，因为一块结冰的盘管存的水比你想的多。如果冰在室外管上、室内机却是干的，建议一样 —— 那根管子是症状，室内盘管才是问题。",
        ],
      },
      {
        heading: "原因一：风过不去",
        paragraphs: [
          "这是最常见、也最便宜的一种。一年没洗的滤网、积满灰的风轮、被衣柜挡住或被窗帘盖住的回风口，或者门窗全关、机器只能反复循环自己冷风的房间。",
          "线索都指向室内：结冰之前出风就已经弱、滤网明显发灰、房间凉却总是不够冷。冰先从盘管下缘出现，随着翅片间风量塌掉而往上长。",
          "处理是一次保养 —— 滤网、风轮、盘管正面 —— 顺带看一眼回风前面堆了什么。如果保养后一个月内又结冰，那原因就不是风量，而是有人查得太早收手了。",
        ],
      },
      {
        heading: "原因二：冷媒不够",
        paragraphs: [
          "缓慢的泄漏会让盘管「饿着」。进入蒸发器的冷媒少了，压力降下来，温度跟着降，冰就长在离节流装置最近的那一段，再往外扩。",
          "线索不一样：风可能很大但不冷、室外管在阀门处结霜、每次化完冰很快又冻上。加一次气能让它撑一个月或一个季节，然后同样的事再来一遍 —— 因为气跑到别处去了。",
          "正确的顺序是查漏、修漏或换接头，再抽真空、按重量充注。不查漏就报「加气」的公司，无论有意无意，卖给你的都是下一次上门。",
        ],
      },
      {
        heading: "原因三：决定「什么时候该停」的零件",
        paragraphs: [
          "测温不准的热敏电阻、从不给压缩机循环信号的电路板、或者慢到几乎转不动的风扇电机 —— 结果都一样：一切看起来正常，盘管却一直待在零度以下。",
          "这类情况是滤网干净、冷媒充足却仍然结冰，也确实是需要第二次上门的场合，因为第一次上门只证明了「不是什么」。",
          "线索是长期的行为：每个循环都在同一个位置结冰，无论机器多干净，而且风扇往往比从前慢。三种里最常见、也最容易听出来的，是风扇电机在衰退。",
        ],
        table: {
          head: ["你注意到的", "指向", "第一个测试", "代价"],
          rows: [
            ["结冰前出风就弱", "滤网、风轮或回风堵塞", "拆滤网，看风轮", "一次保养，不是维修"],
            ["风大但不冷", "冷媒不足", "室外阀结霜；测压力", "查漏、修、重新充注"],
            ["保养后几周内又结冰", "是冷媒，不是风量", "盘管温度与压力", "加气之前先查漏"],
            ["每个循环都结冰，滤网干净", "热敏电阻、电路板或风扇电机", "比较风速与盘管传感器", "先诊断，再换件"],
          ],
        },
      },
      {
        heading: "为什么总在雨季发生",
        paragraphs: [
          "两个原因，都不是天气造成的。第一，盘管相对空气跑得更冷，三月只是薄薄一层冰，到十一月就成了看得见的一块。",
          "第二，雨季用得少的机器，往往也是中间一直没洗过滤网的机器。结冰其实全年在累积，雨水只是让它现形。",
          "一台机器结过两次冰，就不要等第三次才预约检查。第二次结冰，还是「修一修就能好」的那个点。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can I just turn it off, let it thaw and use it again?",
        answer:
          "You can, and it will work — until it freezes again. Thawing treats the symptom. If it freezes a second time in the same season, the cause is still there and the next freeze is the expensive one.",
      },
      {
        question: "Is low gas always the reason?",
        answer:
          "No, and it is the diagnosis most often given without evidence. A blocked filter freezes a coil just as effectively, and it is far more common. Ask what the pressures were and what the airflow test showed before accepting a gas top-up.",
      },
      {
        question: "How long does a frozen unit take to thaw?",
        answer:
          "Two to four hours with the unit off, longer if the ice is thick or the room is cold. Do not speed it up with hot water — the coil is thin and a thermal shock can crack a braze.",
      },
      {
        question: "Can I just switch it to fan mode and carry on?",
        answer:
          "For a few minutes, to thaw it, yes. Running it in cool again straight away re-freezes it, and every freeze cycle puts water where it does not belong. Find the cause before the next cooling run.",
      },
      {
        question: "Gas is not the only reason it freezes. What else?",
        answer:
          "A blocked filter or coil, a fan that is not moving air, or a restriction in the line set. All three reduce the heat the coil can absorb, and the coil drops below zero with a perfectly correct charge.",
      },
    ],
    ms: [
      {
        question: "Bolehkah saya matikannya, biar cair dan guna semula?",
        answer:
          "Boleh, dan ia akan berfungsi — sehingga ia berais lagi. Mencairkan hanya merawat simptom. Jika ia berais kali kedua dalam musim yang sama, puncanya masih ada dan pembekuan seterusnya yang mahal.",
      },
      {
        question: "Adakah gas rendah selalu puncanya?",
        answer:
          "Tidak, dan itulah diagnosis yang paling kerap diberikan tanpa bukti. Penapis tersumbat membekukan gegelung sama berkesannya, dan ia lebih biasa. Tanya berapa tekanan dan apa keputusan ujian aliran udara sebelum menerima tambah gas.",
      },
      {
        question: "Berapa lama unit berais mengambil masa untuk mencair?",
        answer:
          "Dua hingga empat jam dengan unit dimatikan, lebih lama jika ais tebal atau bilik sejuk. Jangan percepatkan dengan air panas — gegelung itu nipis dan kejutan haba boleh meretakkan kimpalan.",
      },
      {
        question: "Bolehkah saya tukar ke mod kipas dan teruskan?",
        answer:
          "Untuk beberapa minit, untuk mencairkan ais, boleh. Menjalankannya semula dalam mod sejuk serta-merta membekukannya semula, dan setiap kitaran beku meletakkan air di tempat yang salah. Cari puncanya sebelum pendinginan seterusnya.",
      },
      {
        question: "Gas bukan satu-satunya sebab ia membeku. Apa lagi?",
        answer:
          "Penapis atau gegelung tersumbat, kipas yang tidak menggerakkan udara, atau sekatan dalam set paip. Ketiga-tiganya mengurangkan haba yang boleh diserap gegelung, dan gegelung turun di bawah sifar walaupun isian betul.",
      },
    ],
    zh: [
      {
        question: "关机等它化开再继续用，可以吗？",
        answer:
          "可以，而且它确实会好 —— 直到再冻上一次。化冰只是处理症状。同一个季节里冻第二次，原因还在，而下一次结冰就是贵的那一次。",
      },
      {
        question: "一定是冷媒不足吗？",
        answer:
          "不是，而这是最常在没有证据的情况下给出的诊断。滤网堵住一样能把盘管冻起来，而且更常见。接受加气之前，先问压力读数是多少、风量测试的结果是什么。",
      },
      {
        question: "结冰的机器要多久才化开？",
        answer:
          "关机状态下两到四个小时，冰厚或者房间冷会更久。不要用热水催 —— 盘管很薄，热冲击会把钎焊接头震裂。",
      },
      {
        question: "可以切到送风模式继续用吗？",
        answer:
          "化冰时开几分钟可以。马上又切回制冷会再结冰，而每一次结冰都把水留在不该有水的方。下一次制冷前，先找出原因。",
      },
      {
        question: "结冰不只是缺冷媒吧，还有什么原因？",
        answer:
          "滤网或翅片堵了、风机不送风、或管路里有阻塞。这三种都会让翅片吸不到热，就算冷媒量完全正确也会结冰。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["freezing", "notCooling", "weakAirflow"],
    posts: ["wall-mounted-aircond-water-dripping", "aircond-gas-leak-check", "wall-mounted-aircond-service-walkthrough"],
  },
};

export default post;
