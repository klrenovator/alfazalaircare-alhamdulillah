import type { BlogPost } from "@/lib/content/types";

/**
 * Pillar explainer — the machine, in plain language.
 *
 * The site had a page for every symptom and none for the cycle that produces
 * them, so this is the page the fault guides can link back to when a reader
 * needs the mechanism before the diagnosis.
 */
const post: BlogPost = {
  slug: "how-an-aircond-works",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "How an air-cond actually works: four parts, one loop, and no cold air made anywhere",
    ms: "Bagaimana aircond sebenarnya berfungsi: empat bahagian, satu gelung, dan tiada udara sejuk dihasilkan",
    zh: "空调到底怎么工作：四个部件、一个循环，并没有哪里在「制造冷气」",
  },
  excerpt: {
    en: "A split unit does not make cold. It carries heat out of the room and dumps it on the balcony, and the water in the drain is the humidity that came with it. Once you can see the loop, every fault has a place to sit.",
    ms: "Unit split tidak menghasilkan sejuk. Ia membawa haba keluar dari bilik dan membuangnya di balkoni, dan air dalam saliran ialah kelembapan yang datang bersamanya. Setelah anda nampak gelungnya, setiap kerosakan ada tempatnya.",
    zh: "分体机不「制冷」，它把热量搬出房间、丢到阳台，排水管里的水就是跟着一起出来的湿气。看懂了循环，每一个故障都有它该在的位置。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 7,
  image: {
    src: "/blog/how-an-aircond-works.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A split air-conditioner's indoor and outdoor units photographed together with the insulated copper pipes running between them",
      ms: "Unit dalaman dan luaran penghawa dingin split difoto bersama paip tembaga bertebat yang menghubungkan keduanya",
      zh: "分体空调的室内机与室外机一同入镜，中间是连接两者的保温铜管",
    },
  },
  body: {
    en: [
      {
        heading: "It does not make cold. It moves heat.",
        paragraphs: [
          "There is no cooling element inside an air-conditioner. Nothing in the indoor unit gets cold in the way a fridge's freezer plate does, and nothing is burned to produce chill. The machine is a heat pump: it takes heat out of the air in your room and puts it somewhere else — on the balcony, on the ledge, into the afternoon.",
          "That is why the outdoor unit is not an accessory. It is where the heat goes. A split unit with a blocked outdoor coil is a machine trying to empty a room into a sealed box, and every fault that looks mysterious — weak cooling, a unit that trips, a compressor that dies young — usually traces back to that half of the system.",
          "The whole thing runs on one loop of refrigerant that changes state twice: liquid to gas inside, gas to liquid outside. Learn the loop and the rest of this site reads differently, because each guide is about one point on it.",
        ],
      },
      {
        heading: "The four parts, in the order the refrigerant meets them",
        paragraphs: [
          "The compressor sits in the outdoor unit and is the only part that does work in the thermodynamic sense. It takes low-pressure gas from the indoor coil and squeezes it — which raises both its pressure and its temperature, well above the outdoor air.",
          "The condenser is the outdoor coil, the finned block behind the fan. Hot high-pressure gas enters it and gives up heat to the outside air as the fan pulls air through. It condenses into a liquid on the way, which is the whole trick: the heat that was in your bedroom is now in the air outside.",
          "The expansion device — a capillary tube on most Malaysian splits, an electronic valve on inverter models — is a restriction. The liquid squeezes through it, its pressure drops sharply, and with the pressure goes the temperature. What arrives at the indoor coil is a cold, low-pressure mist.",
          "The evaporator is the indoor coil. Room air is pulled across those cold fins by the blower, gives up its heat to the refrigerant, and comes out of the louvres several degrees cooler. The refrigerant, having absorbed that heat, boils back into a gas and returns to the compressor. The loop closes.",
        ],
        table: {
          head: ["Part", "What it does", "Where it is", "What usually fails"],
          rows: [
            ["Compressor", "Raises pressure and temperature; the only powered stage", "Outdoor unit", "Windings, start capacitor, valve — RM 450–800 to repair"],
            ["Condenser", "Rejects heat to outside air", "Outdoor unit, behind the fan", "Matted fins, blocked airflow, corrosion at the coast"],
            ["Expansion device", "Drops pressure, and with it temperature", "Outdoor unit (capillary or EEV)", "Blockage by moisture or copper oxide after a bad install"],
            ["Evaporator", "Absorbs heat from room air", "Indoor unit", "Matted coil, mould, a leak at a joint — RM 180–300 for a minor copper repair"],
            ["Blower", "Moves room air across the evaporator", "Indoor unit", "Dirty wheel, worn motor RM 350–500"],
            ["Drain tray and pipe", "Carries the condensate away", "Indoor unit to outside", "Blockage inside a service RM 120–170; pump RM 350–550"],
          ],
        },
      },
      {
        heading: "The indoor unit recirculates — it never brings in outside air",
        paragraphs: [
          "A split unit takes air from the room, cools it, and puts it back. It does not ventilate, and on a modern sealed unit there is no fresh-air intake at all. That is why a room with the air-cond on all night can feel stale by morning, and why the CO₂ from two sleeping people keeps climbing.",
          "It also explains the haze question. During a bad haze week a split unit is not pulling the smoke in — the air it moves is the air already in the room. What it does do is filter the particles that pass through its mesh filter, which is a coarse screen, not a HEPA stage.",
          "And it explains why the filter matters so much for so little. The same air passes through that mesh for eight hours a night; a matted filter starves the coil of airflow, the coil ices, and the machine runs longer for less cooling.",
        ],
      },
      {
        heading: "The water in the drain is your humidity leaving",
        paragraphs: [
          "The indoor coil is below the dew point of Malaysian air almost all the time, so water condenses on it the way it condenses on a cold glass. That water runs into the tray under the coil and out through the drain pipe.",
          "This is also why an air-cond feels colder than the number on the remote suggests. Part of the cooling you notice is not temperature at all — it is the removal of moisture, which is what lets sweat evaporate and makes 24 °C feel like 24 °C instead of a warm bath.",
          "So when the tray overflows, the diagnosis is not mysterious: either the pipe is blocked, or the tray has lost its slope, or on a cassette there is a pump that has stopped. The water is supposed to be there; it is only supposed to leave by the pipe.",
        ],
      },
      {
        heading: "The sensors, and the decisions they make",
        paragraphs: [
          "A split unit has a thermistor in the return air path, measuring the air coming back to it, and usually a second on the coil or the pipe. It compares the return air to the setpoint and decides whether the compressor runs — which is why the temperature at chest height and the temperature the machine believes can differ by a degree or two in a tall room.",
          "There is also a float switch or a level sensor in the tray on many units, and pressure switches protecting the compressor. When one of these opens, the machine does not fail gracefully; it stops and blinks a code, which is what the error-code guide on this site is for.",
          "And there is a timer: the three-minute rule. After the compressor stops, it will not restart for about three minutes, because the pressures either side have to equalise first. A unit that seems to hesitate before starting is usually obeying that rule, not failing.",
        ],
      },
      {
        heading: "What the loop explains about your faults",
        paragraphs: [
          "Air leaving the louvres 8–10 °C below room temperature is a healthy machine; 3–4 °C below is a fault. That single measurement, taken with any thermometer after ten minutes of running, tells you whether to book a repair or a wash.",
          "Setting 16 °C does not cool faster, because the compressor does not run harder for a lower number — it simply runs until the return air reaches the setpoint, which it may never do in a hot room. The machine's capacity is fixed by its size; the setpoint only decides when it stops.",
          "Ice on the indoor coil is an airflow problem far more often than a gas problem, because a tropical unit that is short of refrigerant usually just underperforms — it is a starved coil that freezes, and the starved coil is usually a dirty one. And a unit that trips the breaker is usually telling you about the outdoor half: a condenser that cannot reject heat draws more current, not less.",
        ],
      },
      {
        heading: "Where to go next",
        paragraphs: [
          "If the machine is running but the room is not cooling, start with the not-cold guide, which ranks the six causes by what they cost to fix. If the coil is visibly matted, the wash guide explains which row you need. If the outdoor fan is not turning, the outdoor-unit guide covers that side.",
          "None of it requires knowing the pressure-enthalpy diagram. It requires knowing that the machine moves heat rather than making cold, that the outdoor half is half the machine, and that the water in the drain is your own humidity going out.",
        ],
      },
    ],
    ms: [
      {
        heading: "Ia tidak menghasilkan sejuk. Ia memindahkan haba.",
        paragraphs: [
          "Tiada elemen penyejuk di dalam penghawa dingin. Tiada apa dalam unit dalaman menjadi sejuk seperti plat penyejuk peti ais, dan tiada apa dibakar untuk menghasilkan dingin. Mesin ini ialah pam haba: ia mengambil haba daripada udara di bilik anda dan meletakkannya di tempat lain — di balkoni, di birai, ke dalam udara petang.",
          "Sebab itulah unit luar bukan aksesori. Di situlah haba pergi. Unit split dengan gegelung luar tersumbat ialah mesin yang cuba mengosongkan bilik ke dalam kotak tertutup, dan setiap kerosakan yang kelihatan misteri — penyejukan lemah, unit terpadam, kompressor mati muda — biasanya berpunca daripada separuh sistem itu.",
          "Keseluruhannya berjalan pada satu gelung refrigeran yang bertukar keadaan dua kali: cecair kepada gas di dalam, gas kepada cecair di luar. Fahami gelungnya dan seluruh laman ini terbaca berbeza, kerana setiap panduan ialah tentang satu titik padanya.",
        ],
      },
      {
        heading: "Empat bahagian, mengikut urutan refrigeran menemuinya",
        paragraphs: [
          "Kompressor berada dalam unit luar dan merupakan satu-satunya bahagian yang melakukan kerja dalam erti termodinamik. Ia mengambil gas tekanan rendah dari gegelung dalaman dan memampatkannya — yang menaikkan tekanan dan suhunya, jauh melebihi udara luar.",
          "Kondenser ialah gegelung luar, blok bersirip di belakang kipas. Gas panas bertekanan tinggi masuk dan melepaskan haba kepada udara luar ketika kipas menarik udara melaluinya. Ia terkondensasi menjadi cecair dalam perjalanan, dan itulah seluruh muslihatnya: haba yang tadi berada di bilik tidur anda kini berada di udara luar.",
          "Alat pengembangan — tiub kapilari pada kebanyakan unit split Malaysia, injap elektronik pada model inverter — ialah sekatan. Cecair memicit melaluinya, tekanannya menjunam, dan bersama tekanan pergi suhunya. Apa yang tiba di gegelung dalaman ialah kabus sejuk bertekanan rendah.",
          "Penyejat ialah gegelung dalaman. Udara bilik ditarik merentasi sirip sejuk itu oleh blower, melepaskan habanya kepada refrigeran, dan keluar dari louvre beberapa darjah lebih sejuk. Refrigeran, setelah menyerap haba itu, mendidih kembali menjadi gas dan kembali ke kompressor. Gelung tertutup.",
        ],
        table: {
          head: ["Bahagian", "Apa ia buat", "Di mana", "Apa yang selalu rosak"],
          rows: [
            ["Kompressor", "Menaikkan tekanan dan suhu; satu-satunya peringkat bermotor", "Unit luar", "Gegelung wayar, kapasitor mula, injap — RM 450–800 untuk dibaiki"],
            ["Kondenser", "Membuang haba ke udara luar", "Unit luar, di belakang kipas", "Sirip berlapis, aliran udara tersekat, kakisan di pesisir"],
            ["Alat pengembangan", "Menjatuhkan tekanan, dan bersamanya suhu", "Unit luar (kapilari atau EEV)", "Tersumbat oleh lembapan atau oksida tembaga selepas pemasangan buruk"],
            ["Penyejat", "Menyerap haba daripada udara bilik", "Unit dalaman", "Gegelung berlapis, kulat, kebocoran pada sambungan — RM 180–300 pembaikan tembaga kecil"],
            ["Blower", "Menggerakkan udara bilik merentasi penyejat", "Unit dalaman", "Roda kotor, motor haus RM 350–500"],
            ["Dulang dan paip saliran", "Membawa kondensat keluar", "Unit dalaman ke luar", "Tersumbat dalam servis RM 120–170; pam RM 350–550"],
          ],
        },
      },
      {
        heading: "Unit dalaman mengedar semula — ia tidak pernah membawa masuk udara luar",
        paragraphs: [
          "Unit split mengambil udara dari bilik, menyejukkannya, dan memasukkannya semula. Ia tidak mengudarakan, dan pada unit tertutup moden tiada langsung pengambilan udara segar. Sebab itulah bilik dengan aircond menyala sepanjang malam boleh terasa hapak menjelang pagi, dan sebabnya CO₂ daripada dua orang tidur terus meningkat.",
          "Ia juga menjelaskan soalan jerebu. Pada minggu jerebu teruk, unit split tidak menarik asap masuk — udara yang digerakkannya ialah udara yang memang sudah ada di dalam bilik. Apa yang ia lakukan ialah menapis zarah yang melalui penapis meshnya, iaitu ayak kasar, bukan peringkat HEPA.",
          "Dan ia menjelaskan mengapa penapis begitu penting dengan begitu sedikit usaha. Udara yang sama melalui ayak itu selama lapan jam setiap malam; penapis berlapis membunuh aliran udara ke gegelung, gegelung berais, dan mesin berjalan lebih lama untuk penyejukan lebih sedikit.",
        ],
      },
      {
        heading: "Air dalam saliran ialah kelembapan anda yang keluar",
        paragraphs: [
          "Gegelung dalaman berada di bawah takat embun udara Malaysia hampir sepanjang masa, jadi air terkondensasi padanya seperti ia terkondensasi pada gelas sejuk. Air itu mengalir ke dulang di bawah gegelung dan keluar melalui paip saliran.",
          "Inilah juga sebabnya aircond terasa lebih sejuk daripada angka pada alat kawalan. Sebahagian penyejukan yang anda rasa bukan suhu langsung — ia penyingkiran kelembapan, yang membolehkan peluh menyejat dan menjadikan 24 °C terasa seperti 24 °C dan bukan seperti mandi air suam.",
          "Jadi apabila dulang melimpah, diagnosisnya tidak misteri: sama ada paip tersumbat, atau dulang hilang cerunnya, atau pada cassette ada pam yang sudah berhenti. Air itu sepatutnya ada; ia hanya sepatutnya keluar melalui paip.",
        ],
      },
      {
        heading: "Sensor, dan keputusan yang dibuatnya",
        paragraphs: [
          "Unit split mempunyai termistor di laluan udara kembali, mengukur udara yang kembali kepadanya, dan biasanya satu lagi pada gegelung atau paip. Ia membandingkan udara kembali dengan titik set dan memutuskan sama ada kompressor berjalan — sebab itulah suhu pada paras dada dan suhu yang mesin percaya boleh berbeza satu dua darjah dalam bilik tinggi.",
          "Ada juga suis pelampung atau sensor aras dalam dulang pada banyak unit, dan suis tekanan yang melindungi kompressor. Apabila salah satunya terbuka, mesin tidak gagal dengan tenang; ia berhenti dan mengelipkan kod, dan itulah kegunaan panduan kod ralat di laman ini.",
          "Dan ada pemasa: peraturan tiga minit. Selepas kompressor berhenti, ia tidak akan hidup semula selama kira-kira tiga minit, kerana tekanan di kedua-dua belah perlu menyamai dahulu. Unit yang kelihatan teragak-agak sebelum hidup biasanya mematuhi peraturan itu, bukan rosak.",
        ],
      },
      {
        heading: "Apa yang gelung ini jelaskan tentang kerosakan anda",
        paragraphs: [
          "Udara keluar dari louvre 8–10 °C di bawah suhu bilik ialah mesin sihat; 3–4 °C di bawah ialah kerosakan. Satu ukuran itu, diambil dengan termometer apa pun selepas sepuluh minit beroperasi, memberitahu anda sama ada perlu menempah pembaikan atau cucian.",
          "Menetapkan 16 °C tidak menyejukkan lebih cepat, kerana kompressor tidak berjalan lebih kuat untuk angka lebih rendah — ia hanya berjalan sehingga udara kembali mencapai titik set, yang mungkin tidak pernah dicapai dalam bilik panas. Kapasiti mesin ditetapkan oleh saiznya; titik set hanya menentukan bila ia berhenti.",
          "Ais pada gegelung dalaman ialah masalah aliran udara jauh lebih kerap daripada masalah gas, kerana unit tropika yang kekurangan refrigeran biasanya hanya kurang berprestasi — gegelung yang kelaparan udara itulah yang membeku, dan gegelung yang kelaparan itu biasanya gegelung kotor. Dan unit yang memutuskan pemutus litar biasanya memberitahu anda tentang separuh luar: kondenser yang tidak dapat membuang haba menarik arus lebih tinggi, bukan lebih rendah.",
        ],
      },
      {
        heading: "Ke mana selepas ini",
        paragraphs: [
          "Jika mesin berjalan tetapi bilik tidak sejuk, mulakan dengan panduan tidak sejuk, yang menyusun enam punca mengikut kos membaikinya. Jika gegelung kelihatan berlapis, panduan cucian menjelaskan baris mana yang anda perlukan. Jika kipas luar tidak berpusing, panduan unit luar merangkumi bahagian itu.",
          "Tiada satu pun memerlukan pemahaman rajah tekanan-entalpi. Ia memerlukan pemahaman bahawa mesin ini memindahkan haba dan bukan menghasilkan sejuk, bahawa separuh luar ialah separuh mesin, dan bahawa air dalam saliran ialah kelembapan anda sendiri yang keluar.",
        ],
      },
    ],
    zh: [
      {
        heading: "它不制造冷，它搬走热",
        paragraphs: [
          "空调里没有任何「制冷元件」。室内机里没有哪块地方像冷冻室那样变冷，也没有什么东西被烧掉来产生凉意。它是一台热泵：把您房间空气里的热量取出来，放到别的地方 —— 阳台、窗台、下午的空气里。",
          "所以室外机不是配件，那是热量的去处。室外盘管堵住的分体机，等于想把一个房间倒进一个封死的盒子里；那些看起来很玄的故障 —— 不冷、跳闸、压缩机早死 —— 大多能追到这一半系统上。",
          "整台机器靠一条冷媒循环跑，状态变两次：在室内由液变气，在室外由气变液。看懂了这条循环，这个站上每一篇都读得不一样，因为每篇讲的都是循环上的某一点。",
        ],
      },
      {
        heading: "四个部件，按冷媒遇到的顺序",
        paragraphs: [
          "压缩机在室外机里，是热力学意义上唯一「做功」的部件。它把室内盘管回来的低压气体压缩 —— 压力和温度同时升高，高过室外气温。",
          "冷凝器就是室外盘管，风扇后面那块翅片。高温高压气体进去，把热交给室外空气，风扇把空气抽过翅片。它在路上凝成液体，这就是整件事的窍门：原本在您卧室里的热，现在在室外空气里。",
          "节流装置 —— 马来西亚多数分体机是毛细管，变频机是电子膨胀阀 —— 是一道收紧。液体挤过去，压力骤降，温度跟着压力一起掉。到达室内盘管的是低温低压的雾状冷媒。",
          "蒸发器就是室内盘管。房间空气被风轮抽过那些冷翅片，把热交给冷媒，从出风口出来时低了好几度。吸了热的冷媒蒸发回气体，回到压缩机。循环闭合。",
        ],
        table: {
          head: ["部件", "它做什么", "在哪里", "通常坏什么"],
          rows: [
            ["压缩机", "升压升温；唯一带动力的一级", "室外机", "绕组、启动电容、阀片 —— 维修 RM 450–800"],
            ["冷凝器", "把热排到室外空气", "室外机，风扇后面", "翅片结毡、风道堵、海边腐蚀"],
            ["节流装置", "降压，温度随之下降", "室外机（毛细管或电子膨胀阀）", "被水分或铜氧化物堵塞，多因安装不严"],
            ["蒸发器", "从房间空气吸热", "室内机", "盘管结毡、发霉、接头渗漏 —— 铜管小修 RM 180–300"],
            ["风轮", "把房间空气推过蒸发器", "室内机", "风轮脏、马达磨损 RM 350–500"],
            ["水盘与排水管", "把冷凝水带走", "室内机到室外", "保养内通开 RM 120–170；泵 RM 350–550"],
          ],
        },
      },
      {
        heading: "室内机只做内循环 —— 从不引入室外空气",
        paragraphs: [
          "分体机从房间里取风、降温、再送回去。它不换气，现代密闭机型根本没有新风入口。所以开一整夜空调的房间，早上会觉得闷；两个人睡觉产生的 CO₂ 一直在升。",
          "这也回答了雾霾的疑问。雾霾周里，分体机不会把烟抽进来 —— 它吹动的就是房间里本来就有的空气。它做的只是把经过滤网的颗粒拦住，而那是粗滤网，不是 HEPA。",
          "它还解释了为什么一张小小的滤网这么要紧。同一批空气，一夜八小时反复穿过那张网；滤网结毡，盘管拿不到风量，就结冰，机器转更久却更不冷。",
        ],
      },
      {
        heading: "排水管里的水，是您的湿气出去了",
        paragraphs: [
          "室内盘管几乎全年都低于马来西亚空气的露点，水就像在冷玻璃杯上那样凝出来。水落到盘管下面的水盘，经排水管流走。",
          "这也是为什么空调感觉上比遥控器上的数字更冷。您感觉到的那部分凉，有一半不是温度 —— 是湿气被拿掉了，汗才能蒸发，24 °C 才像 24 °C，而不是温水澡。",
          "所以水盘溢水，诊断一点都不玄：要么管子堵了，要么水盘坡度没了，要么天花机的泵停了。水本来就该在那儿，只是本该从管子里走。",
        ],
      },
      {
        heading: "传感器，和它做的决定",
        paragraphs: [
          "分体机在回风口有热敏电阻，量回到机器的空气，通常盘管或管路上还有第二个。它拿回风温度和设定值比，决定压缩机开不开 —— 所以挑高房间里，胸口高度的温度和机器以为的温度能差一两度。",
          "很多机器水盘里还有浮子开关或液位传感器，压缩机有过压、低压保护。其中任何一个动作，机器都不会优雅降级：它停机，闪码 —— 这就是站上那份故障码指南的用处。",
          "还有一个计时器：三分钟规则。压缩机停后约三分钟不重启，因为两侧压力要先平衡。看起来「犹豫一下才启动」的机器，多半是在遵守这条规则，不是坏了。",
        ],
      },
      {
        heading: "这条循环解释了什么",
        paragraphs: [
          "出风口比室温低 8–10 °C 是健康的机器；只低 3–4 °C 就是故障。开机十分钟后用任何温度计量一下，这一个数就告诉您该约维修还是该约清洗。",
          "设 16 °C 不会冷得更快。设得低，压缩机并不更卖力，它只是一直转到回风达标 —— 在热房间里那个标可能永远到不了。能力由机器大小定死了，设定值只决定什么时候停。",
          "室内盘管结冰，绝大多数是风量问题而不是缺冷媒：热带机器缺冷媒通常只是不够冷 —— 会结冰的是「饿风」的盘管，而饿风的盘管通常是脏的。跳闸的机器通常说的是室外那一半：冷凝器散不出热，电流只会更大，不会更小。",
        ],
      },
      {
        heading: "接下来看哪一篇",
        paragraphs: [
          "机器在转、房间不冷，从不冷那篇开始，它把六个原因按修起来的价钱排好了。盘管明显结毡，看清洗那篇，它会说清您要的是哪一行。室外风扇不转，室外机那篇管这一半。",
          "这些都不需要看懂压焓图。需要的只有三件事：这台机器搬热、不造冷；室外那一半是半台机器；排水管里的水，是您自己的湿气在出去。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Does an air-cond bring in fresh air from outside?",
        answer:
          "Not a split unit. It recirculates the air already in the room — there is no fresh-air intake. That is why a sealed bedroom feels stale after a night with the door shut, and why a split unit during haze is filtering room air, not smoke from outside.",
      },
      {
        question: "Why does the outdoor unit matter so much?",
        answer:
          "Because it is where the heat goes, and where the compressor lives. A blocked or dirty outdoor coil cannot reject heat, so head pressure rises, current rises, cooling falls and the compressor wears. Half the machine is on the other side of the wall.",
      },
      {
        question: "Where does the water in the drain come from?",
        answer:
          "From your room's humidity condensing on the cold indoor coil, exactly as it condenses on a cold glass. It is supposed to leave by the drain pipe — a full tray means a blocked pipe, a lost slope, or a failed pump on a cassette.",
      },
      {
        question: "Is it true that a lower setting cools faster?",
        answer:
          "No. The compressor runs at its capacity regardless of the number; a lower setpoint only means it keeps running longer, often until you switch it off. 24 °C with the fan on a comfortable speed is the cheapest setting that still feels cold in Malaysia.",
      },
      {
        question: "Why does my unit pause before starting again?",
        answer:
          "The three-minute rule. After the compressor stops, the pressures either side must equalise before it restarts, or the compressor starts against a load it was not designed for. A pause of about three minutes is protection, not a fault.",
      },
    ],
    ms: [
      {
        question: "Adakah aircond membawa masuk udara segar dari luar?",
        answer:
          "Bukan unit split. Ia mengedar semula udara yang sudah ada di dalam bilik — tiada pengambilan udara segar. Sebab itulah bilik tidur tertutup terasa hapak selepas semalaman pintu ditutup, dan sebabnya unit split semasa jerebu menapis udara bilik, bukan asap dari luar.",
      },
      {
        question: "Mengapa unit luar begitu penting?",
        answer:
          "Kerana di situlah haba pergi, dan di situlah kompressor berada. Gegelung luar yang tersumbat atau kotor tidak dapat membuang haba, jadi tekanan tinggi naik, arus naik, penyejukan jatuh dan kompressor haus. Separuh mesin berada di sebelah sana dinding.",
      },
      {
        question: "Dari mana datangnya air dalam saliran?",
        answer:
          "Daripada kelembapan bilik anda yang terkondensasi pada gegelung dalaman yang sejuk, sama seperti ia terkondensasi pada gelas sejuk. Ia sepatutnya keluar melalui paip saliran — dulang penuh bermakna paip tersumbat, cerun hilang, atau pam cassette yang rosak.",
      },
      {
        question: "Betulkah tetapan lebih rendah menyejukkan lebih cepat?",
        answer:
          "Tidak. Kompressor berjalan pada kapasitinya tanpa mengira angka itu; titik set lebih rendah hanya bermakna ia terus berjalan lebih lama, selalunya sehingga anda mematikannya. 24 °C dengan kipas pada kelajuan selesa ialah tetapan termurah yang masih terasa sejuk di Malaysia.",
      },
      {
        question: "Mengapa unit saya berhenti seketika sebelum hidup semula?",
        answer:
          "Peraturan tiga minit. Selepas kompressor berhenti, tekanan di kedua-dua belah perlu menyamai sebelum ia bermula semula, jika tidak kompressor bermula melawan beban yang ia tidak direka untuknya. Jeda kira-kira tiga minit itu perlindungan, bukan kerosakan.",
      },
    ],
    zh: [
      {
        question: "空调会从外面引进新风吗？",
        answer:
          "分体机不会。它把房间里已有的空气反复循环 —— 没有新风入口。所以关着门睡一夜的房间早上会闷；雾霾周里分体机过滤的是室内空气，不是外面的烟。",
      },
      {
        question: "室外机为什么这么要紧？",
        answer:
          "因为热量往那儿去，压缩机也在那儿。室外盘管堵了或脏了，热排不出去，高压侧压力升高、电流升高、制冷量下降、压缩机磨损。半台机器在墙的另一边。",
      },
      {
        question: "排水管里的水从哪来？",
        answer:
          "来自您房间的湿气，在冷的室内盘管上凝出来，跟冷玻璃杯外面结水一个道理。它本该从排水管走 —— 水盘满了，意味着管子堵了、坡度没了，或者天花机的泵坏了。",
      },
      {
        question: "设定温度越低，冷得越快吗？",
        answer:
          "不是。压缩机的能力是固定的，跟您设几度无关；设得低只是让它转得更久，常常转到您手动关掉为止。在马来西亚，24 °C 加合适风速，是最省又还觉得冷的设定。",
      },
      {
        question: "为什么机器停机后会停一下才再启动？",
        answer:
          "三分钟保护。压缩机停下后，两侧压力要先平衡才能重启，否则压缩机是在顶着它不该顶的负载启动。约三分钟的停顿是保护，不是故障。",
      },
    ],
  },
  related: {
    services: ["servicing", "repair", "chemicalWash"],
    problems: ["notCooling", "weakAirflow", "waterLeaking"],
    posts: ["aircond-not-cold-causes", "wall-mounted-aircond-freezing-up", "aircond-3-minute-rule"],
  },
};

export default post;
