import type { ProblemContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Problems 14–20: gas leak · outdoor unit dead · indoor fan still
   blinking light · drain pump · mould · short cycling
   ──────────────────────────────────────────────────────────────────────────── */

export const gasLeak: ProblemContent = {
  route: "gasLeak",
  slug: "gas-leak",
  name: { en: "Air-cond Gas Leak", ms: "Kebocoran Gas Aircond", zh: "空调漏冷媒" },
  headline: {
    en: "Losing gas again? A leak you have not found is a leak you have not fixed",
    ms: "Gas hilang lagi? Kebocoran yang belum dijumpai belum dibaiki",
    zh: "又漏冷媒？找不到的漏点，就等于没修",
  },
  summary: {
    en: "A sealed system never uses gas up. If pressure keeps dropping, refrigerant is escaping somewhere — and topping it up is a rental, not a repair.",
    ms: "Sistem tertutup tidak pernah menghabiskan gas. Jika tekanan terus menurun, refrigeran sedang terlepas di suatu tempat — dan menambahnya hanyalah sewa, bukan pembaikan.",
    zh: "密闭系统不会「用完」冷媒。压力一直下降，就说明有地方在漏 —— 而反复加气只是租用，不是修理。",
  },
  causes: {
    en: [
      { title: "Flare joints that were never torqued", body: "The most common leak on a split system is at the flare nuts, especially where the pipe was shortened on site. A joint that was tightened by feel rather than with a torque wrench seeps slowly for years." },
      { title: "Vibration rubbing through copper", body: "Pipe resting on a bracket, a wall edge or another pipe wears through its wall over time. The leak appears where the pipe touches something, not where it looks damaged." },
      { title: "Corroded evaporator or condenser coil", body: "Coastal air and long-term moisture attack aluminium fins and the return bends. Once a coil is porous in several places, it is a replacement, not a repair." },
      { title: "Service valve packing worn", body: "The valves on the outdoor unit carry rubber seals that harden with heat. A faint oil stain around a valve cap is refrigerant oil escaping with the gas." },
      { title: "A previous top-up that hid the leak", body: "Gas added without testing seals nothing. The system runs for a season, then fails again in the same place — which is why the pressure test comes before the gas." },
    ],
    ms: [
      { title: "Sambungan fler yang tidak diketatkan dengan tork", body: "Kebocoran paling biasa pada sistem split ialah pada nat fler, terutamanya di tempat paip dipendekkan di tapak. Sambungan yang diketatkan dengan rasa, bukan sepana tork, meresap perlahan selama bertahun-tahun." },
      { title: "Getaran yang menghakis tembaga", body: "Paip yang bersandar pada pendakap, tepi dinding atau paip lain menghakis dindingnya dari semasa ke semasa. Kebocoran muncul di tempat paip bersentuhan, bukan di tempat yang kelihatan rosak." },
      { title: "Gegelung penyejat atau kondenser berkarat", body: "Udara pesisir dan kelembapan jangka panjang menyerang sirip aluminium dan selekohnya. Setelah gegelung berliang di beberapa tempat, ia perlu diganti, bukan dibaiki." },
      { title: "Gegelang injap servis haus", body: "Injap pada unit luar membawa kedap getah yang mengeras kerana haba. Kesan minyak samar di sekeliling penutup injap ialah minyak refrigeran yang terlepas bersama gas." },
      { title: "Tambahan gas lalu yang menyembunyikan kebocoran", body: "Gas yang ditambah tanpa ujian tidak mengedap apa-apa. Sistem berjalan satu musim, kemudian gagal semula di tempat yang sama — sebab itulah ujian tekanan dibuat sebelum gas." },
    ],
    zh: [
      { title: "喇叭口没按扭矩锁紧", body: "分体机最常见的漏点就在喇叭口螺母，尤其现场裁短过管路的机器。靠手感而不是扭力扳手锁紧的接头，会慢慢渗好几年。" },
      { title: "振动磨穿铜管", body: "管子压在支架、墙边或另一根管上，长期摩擦会把管壁磨穿。漏点出现在管子碰到东西的地方，而不是看起来破损的地方。" },
      { title: "蒸发器或冷凝器盘管腐蚀", body: "海边空气与长期潮气会侵蚀铝翅片与回弯。盘管一旦多处沙眼，就是换，不是修。" },
      { title: "检修阀密封老化", body: "室外机阀门上的橡胶密封会随高温硬化。阀帽周围一圈淡淡的油迹，就是冷冻油随冷媒跑出来。" },
      { title: "上一次「加气」把漏点盖住了", body: "不测就加气，什么也没封住。系统跑一个季度，又在同一处坏 —— 所以打压测试一定要在加气之前。" },
    ],
  },
  selfChecks: {
    en: [
      "Look at the flare joints at both units for oil residue or green corrosion.",
      "Check whether the small copper pipe frosts up within minutes of starting.",
      "Note how long the last top-up lasted — weeks means a big leak, seasons means a small one.",
    ],
    ms: [
      "Periksa sambungan fler pada kedua-dua unit untuk sisa minyak atau karat hijau.",
      "Semak sama ada paip tembaga kecil berais dalam beberapa minit selepas dihidupkan.",
      "Catat berapa lama tambahan gas terakhir bertahan — beberapa minggu bermakna bocor besar, beberapa musim bermakna kecil.",
    ],
    zh: [
      "看两台机器的喇叭口接头有没有油迹或绿色腐蚀。",
      "开机几分钟内细铜管是否结霜。",
      "记下上次加气撑了多久 —— 几周就是大漏，几个季度就是小漏。",
    ],
  },
  diagnostic: {
    en: [
      "Pressure-test the line set with dry nitrogen and watch it hold.",
      "Soap-test every flare, brazed joint and service valve, one at a time.",
      "Use an electronic detector on the coil faces where pressure testing cannot reach.",
      "Recover, vacuum to below 500 microns and weigh in the charge rather than guessing.",
    ],
    ms: [
      "Uji tekanan talian paip dengan nitrogen kering dan perhatikan ia bertahan.",
      "Uji sabun pada setiap fler, sambungan bras dan injap servis, satu demi satu.",
      "Guna pengesan elektronik pada muka gegelung yang tidak dapat dicapai ujian tekanan.",
      "Pulihkan, vakum bawah 500 mikron dan timbang cas, bukan meneka.",
    ],
    zh: [
      "用干燥氮气给管路打压，看压力能不能站住。",
      "逐个对喇叭口、钎焊接头与检修阀做皂液检漏。",
      "打压测不到的盘管表面，用电子检漏仪扫。",
      "回收、抽真空到 500 微米以下，按重量充注，而不是凭感觉加。",
    ],
  },
  repairVsReplace: {
    en: "A flare or valve leak is a repair worth doing on any unit still under ten years old. A coil that has gone porous in several places on an old machine is different: the repair is close to the price of a new indoor unit, and the rest of the system is the same age. We quote both and let the numbers decide, rather than talking you into the more expensive one.",
    ms: "Kebocoran fler atau injap wajar dibaiki pada mana-mana unit di bawah sepuluh tahun. Gegelung yang berliang di beberapa tempat pada mesin lama berbeza: kos pembaikan hampir sama dengan unit dalaman baharu, dan seluruh sistem seusia dengannya. Kami sebut kedua-duanya dan biar angka menentukan, bukan memujuk anda ke pilihan lebih mahal.",
    zh: "喇叭口或阀门漏，十年以内的机器都值得修。老旧机器盘管多处沙眼就不一样：修价接近换一台室内机，而系统其余部分也是同年份的。两个价钱都给，让数字说话，不劝您选贵的那个。",
  },
  safety: {
    en: "Refrigerant displaces air in a closed room. If you smell a sweet, solvent-like odour near the indoor unit, ventilate, switch off at the breaker and do not keep running the unit to \"see if it helps\".",
    ms: "Refrigeran menyesarkan udara dalam bilik tertutup. Jika anda menghidu bau manis seperti pelarut berhampiran unit dalaman, buka pengudaraan, matikan pada pemutus litar dan jangan terus menghidupkan unit untuk \"melihat sama ada ia membantu\".",
    zh: "冷媒会把密闭房间里的空气挤走。若室内机附近闻到甜味、类似溶剂的气味，先通风、断总闸，不要为了「试试看」继续开机器。",
  },
  prevention: {
    en: [
      "Have every flare torqued to spec with a wrench, not by feel, at installation.",
      "Support long pipe runs so nothing rests on a bracket or a wall edge.",
      "After any leak repair, insist on a held pressure test, not a quick soap look.",
    ],
    ms: [
      "Setiap fler diketatkan mengikut spesifikasi dengan sepana, bukan dengan rasa, semasa pemasangan.",
      "Sokong laluan paip panjang supaya tiada yang bersandar pada pendakap atau tepi dinding.",
      "Selepas mana-mana pembaikan kebocoran, minta ujian tekanan yang ditahan, bukan tinjauan sabun sekejap.",
    ],
    zh: [
      "安装时每一个喇叭口都用扳手按扭矩锁紧，不靠手感。",
      "长管路要有支撑，别让管子压在支架或墙边上。",
      "修完漏点，坚持要做能站住的打压，不是看一眼皂泡就算。",
    ],
  },
  primaryService: "gasTopUp",
  faqs: {
    en: [
      { question: "How much is a leak test?", answer: "A pressure test is part of a diagnostic visit, and the fee is credited against the repair if you proceed the same day. Finding the leak is the work; the gas is the last step." },
      { question: "Why does the gas keep running out every few months?", answer: "Because nothing was sealed. Refrigerant is not consumed by running the unit — a system losing charge every few months is leaking at a rate you can hear if you test for it properly." },
      { question: "Can you just top up and skip the test?", answer: "We can, and it will work for a while. We would rather tell you what that costs over three years than take the money quietly." },
    ],
    ms: [
      { question: "Berapa kos ujian kebocoran?", answer: "Ujian tekanan ialah sebahagian daripada lawatan diagnostik, dan bayarannya dikreditkan ke pembaikan jika anda meneruskan hari yang sama. Mencari kebocoran itulah kerjanya; gas ialah langkah terakhir." },
      { question: "Mengapa gas habis setiap beberapa bulan?", answer: "Kerana tiada apa yang dimeterai. Refrigeran tidak digunakan oleh unit yang berjalan — sistem yang kehilangan cas setiap beberapa bulan bocor pada kadar yang boleh dikesan jika diuji dengan betul." },
      { question: "Boleh tambah gas sahaja tanpa ujian?", answer: "Boleh, dan ia akan berkesan seketika. Kami lebih suka beritahu kosnya dalam tiga tahun daripada mengambil wang itu secara senyap." },
    ],
    zh: [
      { question: "检漏要多少钱？", answer: "打压测试包含在诊断上门里，当天继续维修可折抵。找漏点才是工作，加冷媒是最后一步。" },
      { question: "为什么每隔几个月就漏光？", answer: "因为什么都没封住。机器运转不会消耗冷媒 —— 几个月漏一次的机器，漏速其实大到能测出来，只要认真测。" },
      { question: "能不能只加气、不测漏？", answer: "可以，而且能撑一阵子。但我们更愿意把三年下来要花多少钱告诉您，而不是悄悄收这笔钱。" },
    ],
  },
};

export const outdoorNotRunning: ProblemContent = {
  route: "outdoorNotRunning",
  slug: "outdoor-unit-not-running",
  name: { en: "Outdoor Unit Not Running", ms: "Unit Luar Tidak Berjalan", zh: "室外机不转" },
  headline: {
    en: "Indoor fan is blowing but the outdoor unit is silent — what that means",
    ms: "Kipas dalaman berputar tetapi unit luar senyap — apa maksudnya",
    zh: "室内风机在转、室外机却是静的 —— 这意味着什么",
  },
  summary: {
    en: "If the indoor unit runs and the outdoor unit does not, the room will only ever get fan-speed air. The cause is electrical far more often than mechanical, and it is usually found in one visit.",
    ms: "Jika unit dalaman berjalan dan unit luar tidak, bilik hanya akan mendapat udara sepantas kipas. Puncanya jauh lebih kerap elektrik daripada mekanikal, dan biasanya dijumpai dalam satu lawatan.",
    zh: "室内机转、室外机不转，房间得到的永远只是风扇级的风。原因更多是电气而不是机械，通常一次上门就能定案。",
  },
  causes: {
    en: [
      { title: "Tripped breaker or isolator left off", body: "Outdoor units sit on their own circuit. A trip that happened during a storm, or an isolator someone switched off during renovation, leaves the indoor unit working and the condenser dead." },
      { title: "Blown capacitor", body: "The compressor and the condenser fan both need a start capacitor. A bulged or dried-out capacitor is the single most common electrical failure on older units, and it is inexpensive." },
      { title: "Contactor not pulling in", body: "The contactor is the relay that switches power to the compressor. Pitted contacts or a burnt coil stop it closing, so the indoor unit asks for cooling and nothing answers." },
      { title: "Control board or communication fault", body: "On inverter units the indoor and outdoor boards talk to each other. A failed outdoor board, or a signal wire damaged by rodents, presents exactly like a dead compressor." },
      { title: "Compressor protection locked out", body: "After an overload the compressor's internal protector or the board's lockout keeps it off until it cools or is reset. Repeated lockouts mean the cause is upstream — voltage, charge or airflow." },
    ],
    ms: [
      { title: "Pemutus litar terpelantik atau isolator dimatikan", body: "Unit luar mempunyai litar sendiri. Pelantikan semasa ribut, atau isolator yang dimatikan seseorang semasa renovasi, meninggalkan unit dalaman berfungsi dan kondenser mati." },
      { title: "Kapasitor terbakar", body: "Kompressor dan kipas kondenser kedua-duanya memerlukan kapasitor mula. Kapasitor yang kembung atau kering ialah kegagalan elektrik paling biasa pada unit lama, dan ia murah." },
      { title: "Kontaktor tidak menarik", body: "Kontaktor ialah geganti yang menyalakan kuasa ke kompressor. Sesentuh berlekuk atau gegelung terbakar menghalangnya menutup, jadi unit dalaman meminta penyejukan dan tiada yang menyahut." },
      { title: "Kerrosakan papan kawalan atau komunikasi", body: "Pada unit inverter, papan dalaman dan luaran berkomunikasi. Papan luar yang rosak, atau wayar isyarat digigit tikus, kelihatan sama seperti kompressor mati." },
      { title: "Perlindungan kompressor terkunci", body: "Selepas beban lebih, pelindung dalaman kompressor atau kunci papan menahannya sehingga sejuk atau direset. Kunci berulang bermakna puncanya di hulu — voltan, cas atau aliran udara." },
    ],
    zh: [
      { title: "跳闸或隔离开关被关掉", body: "室外机是独立回路。打雷跳了一次闸，或装修时有人关掉隔离开关，就会出现室内机照转、冷凝器没电的情况。" },
      { title: "电容爆了", body: "压缩机与冷凝风机都要启动电容。鼓包或干掉的电容是老机最常见的电气故障，而且不贵。" },
      { title: "接触器不吸合", body: "接触器就是把电送到压缩机的继电器。触点烧坑或线圈烧断，它就不会闭合 —— 室内机要求制冷，外面没有回应。" },
      { title: "控制板或通讯故障", body: "变频机的内外机主板互相通讯。室外板坏了，或者信号线被老鼠咬断，表现出来的样子跟压缩机死了完全一样。" },
      { title: "压缩机保护锁死", body: "过载之后，压缩机内部保护器或主板锁定会把它停住，等它冷却或复位。反复锁死说明原因在上游 —— 电压、冷媒量或风量。" },
    ],
  },
  selfChecks: {
    en: [
      "Check the breaker panel for a tripped MCB labelled air-cond.",
      "Confirm the outdoor isolator is on, and that the unit is not in Fan or Dry mode.",
      "Listen at the outdoor unit for a hum without the fan turning — that points to a capacitor.",
    ],
    ms: [
      "Periksa papan pemutus untuk MCB berlabel aircond yang terpelantik.",
      "Pastikan isolator luar dihidupkan, dan unit bukan dalam mod Kipas atau Kering.",
      "Dengar di unit luar untuk dengung tanpa kipas berputar — itu menunjuk ke kapasitor.",
    ],
    zh: [
      "看配电箱里标着空调的 MCB 有没有跳。",
      "确认室外隔离开关是开的，机器也不在送风或除湿模式。",
      "靠近室外机听：有嗡嗡声但风扇不转，多半是电容。",
    ],
  },
  diagnostic: {
    en: [
      "Measure supply voltage at the isolator and at the contactor.",
      "Test the start capacitor under load and compare to its rating.",
      "Check the contactor coil and contacts, then the compressor windings.",
      "Read the board's fault indication before replacing anything electronic.",
    ],
    ms: [
      "Ukur voltan bekalan di isolator dan di kontaktor.",
      "Uji kapasitor mula di bawah beban dan bandingkan dengan kadarnya.",
      "Semak gegelung dan sesentuh kontaktor, kemudian belitan kompressor.",
      "Baca petunjuk kerosakan papan sebelum mengganti apa-apa yang elektronik.",
    ],
    zh: [
      "在隔离开关与接触器处量进线电压。",
      "带负载测启动电容，跟标称值对比。",
      "查接触器线圈与触点，再测压缩机绕组。",
      "换任何电子件之前，先读主板的故障指示。",
    ],
  },
  repairVsReplace: {
    en: "A capacitor, contactor or breaker is a repair on any unit. A failed outdoor board is worth repairing up to about half the price of a new outdoor unit, and on a machine past twelve years the arithmetic usually flips. A seized or shorted compressor is the point where replacement is the honest recommendation, not before.",
    ms: "Kapasitor, kontaktor atau pemutus ialah pembaikan pada mana-mana unit. Papan luar yang rosak wajar dibaiki sehingga kira-kira separuh harga unit luar baharu, dan pada mesin melebihi dua belas tahun kiraannya biasanya berubah. Kompressor tersekat atau terpintas ialah titik di mana penggantian ialah cadangan jujur, bukan sebelum itu.",
    zh: "电容、接触器、断路器，任何机器都是修。室外板坏了，修到新室外机价格的一半左右还合理；超过十二年的机器，这笔账通常就反过来了。压缩机卡死或短路的机器，才是该老实建议换机的时候 —— 不是更早。",
  },
  prevention: {
    en: [
      "Have the outdoor circuit checked after any renovation or storm trip.",
      "Keep the isolator labelled so nobody switches it off by accident.",
      "Do not reset a breaker more than once if it trips again immediately.",
    ],
    ms: [
      "Periksa litar luar selepas mana-mana renovasi atau pelantikan ribut.",
      "Labelkan isolator supaya tiada siapa mematikannya secara tidak sengaja.",
      "Jangan reset pemutus lebih daripada sekali jika ia terpelantik semula serta-merta.",
    ],
    zh: [
      "装修之后、打雷跳闸之后，都要检查室外回路。",
      "把隔离开关标清楚，别让人随手关掉。",
      "如果立刻又跳，断路器最多复位一次。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "The indoor unit runs but nothing cools. Is the compressor dead?", answer: "Not usually. Capacitors, contactors and breakers account for most of these calls, and all three are cheap. The compressor is the last thing we test, not the first." },
      { question: "How long does the repair take?", answer: "A capacitor, contactor or breaker is typically under an hour once confirmed. A board is a parts order, so plan for a second visit." },
      { question: "Can I reset it myself?", answer: "You can reset the breaker once. If it trips again immediately, stop — repeating it stresses the compressor and the wiring, and the fault will still be there." },
    ],
    ms: [
      { question: "Unit dalaman berjalan tetapi tiada yang sejuk. Kompressor mati ke?", answer: "Biasanya tidak. Kapasitor, kontaktor dan pemutus menyumbang majoriti panggilan ini, dan ketiganya murah. Kompressor ialah perkara terakhir yang kami uji, bukan yang pertama." },
      { question: "Berapa lama pembaikan?", answer: "Kapasitor, kontaktor atau pemutus biasanya kurang sejam setelah disahkan. Papan pula pesanan alat ganti, jadi rancang untuk lawatan kedua." },
      { question: "Boleh saya reset sendiri?", answer: "Anda boleh reset pemutus sekali. Jika ia terpelantik semula serta-merta, berhenti — mengulanginya membebankan kompressor dan pendawaian, dan kerosakannya masih di situ." },
    ],
    zh: [
      { question: "室内机在转但完全不冷，是压缩机死了吗？", answer: "通常不是。电容、接触器、断路器占了这类报修的大多数，而且都便宜。压缩机是我们最后测的，不是第一个。" },
      { question: "修要多久？", answer: "电容、接触器或断路器确认后一般一小时内。主板要订件，请预留第二次上门。" },
      { question: "我自己能复位吗？", answer: "断路器可以复位一次。如果立刻又跳，就停手 —— 反复复位会给压缩机和线路加压，而故障还在原处。" },
    ],
  },
};

export const fanNotSpinning: ProblemContent = {
  route: "fanNotSpinning",
  slug: "indoor-fan-not-spinning",
  name: { en: "Indoor Fan Not Spinning", ms: "Kipas Dalam Tidak Berputar", zh: "室内风机不转" },
  headline: {
    en: "The unit is on, the display lights up, but no air comes out",
    ms: "Unit menyala, paparan hidup, tetapi tiada angin keluar",
    zh: "机器开着、显示屏亮着，却没有风出来",
  },
  summary: {
    en: "A silent blower with a live display is one of the clearest faults to diagnose: the fan motor, its capacitor, or the board driving it. The risk of running it is a frozen coil and a wet ceiling.",
    ms: "Blower senyap dengan paparan hidup ialah antara kerosakan paling jelas untuk didiagnosis: motor kipas, kapasitornya, atau papan yang memandunya. Risiko menghidupkannya ialah gegelung berais dan siling basah.",
    zh: "显示屏亮着、风轮不转，是最好判断的故障之一：风机马达、它的电容，或者驱动它的主板。继续开的风险是盘管结冰、天花板受潮。",
  },
  causes: {
    en: [
      { title: "Fan motor capacitor failed", body: "The motor hums and gets warm but will not start. This is the cheapest and most common cause, and it is confirmed in minutes with a meter." },
      { title: "Seized blower bearing", body: "Dust and dried grease stiffen the bearing until the motor cannot turn the barrel. You can usually feel it by hand with the power off — it should spin freely." },
      { title: "Motor winding burnt out", body: "After years of heat, or after running with a bad capacitor, the winding opens. A burnt smell near the indoor unit and no movement at all point here." },
      { title: "Board not sending voltage to the fan", body: "On inverter units the indoor board drives the fan through a triac or a module. If the motor is good but receives no supply, the board is the fault." },
      { title: "Fan mode set but temperature reached", body: "Occasionally nothing is broken: the unit is in Auto and has simply stopped the fan because the setpoint was met. Confirm the mode before booking a repair." },
    ],
    ms: [
      { title: "Kapasitor motor kipas gagal", body: "Motor berdengung dan menjadi panas tetapi tidak bermula. Ini punca paling murah dan paling biasa, dan disahkan dalam beberapa minit dengan meter." },
      { title: "Galas blower tersekat", body: "Habuk dan gris kering mengeraskan galas sehingga motor tidak dapat memusingkan tong. Biasanya boleh dirasa dengan tangan apabila kuasa dimatikan — ia patut berputar bebas." },
      { title: "Belitan motor terbakar", body: "Selepas bertahun-tahun panas, atau selepas berjalan dengan kapasitor rosak, belitan terputus. Bau terbakar berhampiran unit dalaman dan tiada pergerakan langsung menunjuk ke sini." },
      { title: "Papan tidak menghantar voltan ke kipas", body: "Pada unit inverter, papan dalaman memandu kipas melalui triac atau modul. Jika motor baik tetapi tiada bekalan, papan itu kerosakannya." },
      { title: "Mod kipas dipilih atau suhu sudah tercapai", body: "Kadangkala tiada yang rosak: unit dalam mod Auto dan kipas berhenti kerana suhu sasaran tercapai. Sahkan mod sebelum menempah pembaikan." },
    ],
    zh: [
      { title: "风机电容失效", body: "马达嗡嗡响、发热，但不启动。这是最便宜也最常见的原因，用表几分钟就能确认。" },
      { title: "风轮轴承卡死", body: "灰尘和干掉的润滑脂把轴承卡紧，马达转不动风筒。断电后用手拨一下通常能感觉出来 —— 正常应该转得很顺。" },
      { title: "马达绕组烧断", body: "多年高温，或者带着坏电容硬跑，绕组就断了。室内机附近有焦味、风轮完全不动，就指这里。" },
      { title: "主板不给风机供电", body: "变频机的室内板通过可控硅或模块驱动风机。马达是好的却没有供电，问题就在主板。" },
      { title: "其实是送风模式或已到温", body: "有时什么都没坏：机器在自动模式，到了设定温度风机就停。报修之前先确认模式。" },
    ],
  },
  selfChecks: {
    en: [
      "Set the remote to Cool, 16 °C, fan High — and check the display responds.",
      "Switch off at the breaker and turn the blower by hand through the outlet louvre; it should move freely.",
      "Smell near the indoor unit for a burnt winding odour before switching it back on.",
    ],
    ms: [
      "Tetapkan alat kawalan pada Sejuk, 16 °C, kipas Tinggi — dan pastikan paparan bertindak balas.",
      "Matikan pada pemutus dan pusingkan blower dengan tangan melalui louvre keluar; ia patut bergerak bebas.",
      "Hidu berhampiran unit dalaman untuk bau belitan terbakar sebelum menghidupkannya semula.",
    ],
    zh: [
      "遥控器设制冷、16 °C、风速高 —— 看屏幕有没有反应。",
      "断总闸后从出风口用手拨风轮，应该转得动。",
      "重新开机之前，先闻一闻室内机附近有没有绕组烧焦味。",
    ],
  },
  diagnostic: {
    en: [
      "Confirm supply voltage reaches the fan motor plug.",
      "Test the fan capacitor and compare the motor current to its rating.",
      "Spin the barrel by hand to separate a bearing fault from an electrical one.",
      "Check the board's fan output where the motor is proven good.",
    ],
    ms: [
      "Sahkan voltan bekalan sampai ke palam motor kipas.",
      "Uji kapasitor kipas dan bandingkan arus motor dengan kadarnya.",
      "Pusingkan tong dengan tangan untuk memisahkan kerosakan galas daripada elektrik.",
      "Semak keluaran kipas papan apabila motor disahkan baik.",
    ],
    zh: [
      "确认电压到了风机马达插头。",
      "测风机电容，并把马达电流跟铭牌比对。",
      "用手拨风筒，把轴承问题和电气问题分开。",
      "马达确认好的情况下，查主板的风机输出。",
    ],
  },
  repairVsReplace: {
    en: "A capacitor or a freed bearing is a straightforward repair, and worth doing on almost any unit. A burnt motor is a part with a real price, but still cheaper than a new indoor unit on a machine under ten years old. A board failure on an old inverter unit is where we price both options honestly, because the board alone can approach half the cost of a replacement.",
    ms: "Kapasitor atau galas yang dibebaskan ialah pembaikan mudah, dan wajar pada hampir mana-mana unit. Motor terbakar ialah alat ganti dengan harga sebenar, tetapi masih lebih murah daripada unit dalaman baharu pada mesin bawah sepuluh tahun. Kegagalan papan pada unit inverter lama ialah tempat kami menyebut kedua-dua pilihan dengan jujur, kerana papan sahaja boleh menghampiri separuh kos penggantian.",
    zh: "电容、或者把轴承弄顺，都是简单修理，几乎任何机器都值得做。马达烧了是有实际价钱的零件，但十年以内的机器仍比换室内机便宜。老变频机主板坏了，我们会老实把两个方案都报出来 —— 单主板就可能接近换机价的一半。",
  },
  prevention: {
    en: [
      "Switch to fan-only for a few minutes after heavy use so the coil dries.",
      "Keep the filter clean — a matted filter is what forces motors to work hot.",
      "Never keep switching a stalled fan on to \"see if it starts\".",
    ],
    ms: [
      "Tukar ke mod kipas beberapa minit selepas penggunaan berat supaya gegelung kering.",
      "Jaga penapis bersih — penapis mampat yang memaksa motor bekerja panas.",
      "Jangan terus menghidupkan kipas yang tersekat untuk \"melihat sama ada ia bermula\".",
    ],
    zh: [
      "重负荷使用后开几分钟送风，让盘管干下来。",
      "滤网保持干净 —— 糊住的滤网正是逼着马达发热的原因。",
      "卡住的风机不要反复开机去「试试看会不会转」。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Is it safe to keep using it with the fan stopped?", answer: "No. The coil freezes without airflow, and when it thaws the water goes where the tray cannot cope. Switch it off at the breaker until it is looked at." },
      { question: "Fan or motor — how do I know which?", answer: "The technician confirms it in minutes: voltage at the plug, capacitor value, current draw and a hand-spin of the barrel. If the barrel turns freely and voltage is present, the motor or capacitor is at fault." },
      { question: "Can a dirty blower stop the fan completely?", answer: "It can make it stiff enough that a weak motor will not start, especially in a kitchen or a room with pets. A wash often restores it without any part being changed." },
    ],
    ms: [
      { question: "Selamatkah terus menggunakan bila kipas berhenti?", answer: "Tidak. Gegelung membeku tanpa aliran udara, dan apabila cair air pergi ke tempat dulang tidak mampu menampung. Matikan pada pemutus sehingga diperiksa." },
      { question: "Kipas atau motor — bagaimana nak tahu?", answer: "Juruteknik mengesahkannya dalam beberapa minit: voltan di palam, nilai kapasitor, tarikan arus dan pusingan tong dengan tangan. Jika tong berpusing bebas dan voltan ada, motor atau kapasitor yang bersalah." },
      { question: "Bolehkah blower kotor menghentikan kipas sepenuhnya?", answer: "Ia boleh menjadikannya cukup ketat sehingga motor lemah tidak dapat bermula, terutamanya di dapur atau bilik berhaiwan. Cucian selalunya memulihkannya tanpa menukar alat ganti." },
    ],
    zh: [
      { question: "风机停了还继续开安全吗？", answer: "不安全。没有风量盘管会结冰，化冰的水会流到接水盘接不住的地方。在检查之前，先断总闸。" },
      { question: "是风机还是马达，怎么分？", answer: "技师几分钟就能定：插头有没有电压、电容值、运行电流、再用手拨风筒。风筒转得动、电压也有，问题就在马达或电容。" },
      { question: "风轮脏了会让风机完全不转吗？", answer: "会脏到发涩，让本来就弱的马达起不动，厨房和养宠物的房间尤其如此。一次清洗往往不用换件就恢复了。" },
    ],
  },
};

export const blinkingLight: ProblemContent = {
  route: "blinkingLight",
  slug: "blinking-light",
  name: { en: "Blinking Light on Air-cond", ms: "Lampu Aircond Berkelip", zh: "空调指示灯闪烁" },
  headline: {
    en: "The light is blinking a pattern — that is the unit telling you where to look",
    ms: "Lampu berkelip mengikut corak — itu unit memberitahu anda di mana perlu dilihat",
    zh: "灯在按节奏闪 —— 那是机器在告诉你该往哪里查",
  },
  summary: {
    en: "A blinking timer or operation light is a fault code, not a decoration. Count the flashes and how long the pause is, and you already have the first thing the technician needs.",
    ms: "Lampu pemasa atau operasi yang berkelip ialah kod kerosakan, bukan hiasan. Kira bilangan kelip dan tempoh jedanya, dan anda sudah ada perkara pertama yang juruteknik perlukan.",
    zh: "定时灯或运行灯在闪，是故障码，不是装饰。数一下闪几下、停多久，你手上就已经有技师要的第一个信息。",
  },
  causes: {
    en: [
      { title: "Communication fault between boards", body: "The most common meaning of a repeating blink on inverter units. A signal wire disturbed by rodents, moisture in a joint or a failing outdoor board interrupts the conversation." },
      { title: "Drain or float switch triggered", body: "On many cassettes a blink means the float has risen — the drain is blocked or the pump has stopped. The unit is protecting your ceiling." },
      { title: "Outdoor unit protection active", body: "High pressure, low pressure or overcurrent protection trips the compressor off and flags it on the indoor display. The light is a symptom; the pressure is the fault." },
      { title: "Sensor reading implausible", body: "A room or coil thermistor that has drifted makes the board refuse to run, because it cannot trust the temperature it is being given." },
      { title: "Voltage sag below the board's tolerance", body: "In older buildings and shop rows, low voltage during peak hours makes the board reset in a loop. The light blinks, the unit never settles, and no part is actually broken." },
    ],
    ms: [
      { title: "Kerosakan komunikasi antara papan", body: "Makna paling biasa bagi kelip berulang pada unit inverter. Wayar isyarat yang diganggu tikus, kelembapan dalam sambungan atau papan luar yang gagal mengganggu perbualan." },
      { title: "Suis saliran atau apungan tercetus", body: "Pada banyak kaset, kelip bermakna apungan telah naik — saliran tersumbat atau pam berhenti. Unit sedang melindungi siling anda." },
      { title: "Perlindungan unit luar aktif", body: "Perlindungan tekanan tinggi, tekanan rendah atau arus lebih mematikan kompressor dan menandakannya pada paparan dalaman. Lampu ialah gejala; tekanannya kerosakan." },
      { title: "Bacaan sensor tidak masuk akal", body: "Termistor bilik atau gegelung yang melencong menyebabkan papan enggan berjalan, kerana ia tidak boleh mempercayai suhu yang diberi." },
      { title: "Voltan jatuh di bawah toleransi papan", body: "Di bangunan lama dan deretan kedai, voltan rendah pada waktu puncak membuat papan reset berulang. Lampu berkelip, unit tidak pernah stabil, dan tiada alat ganti yang sebenarnya rosak." },
    ],
    zh: [
      { title: "主板之间通讯故障", body: "变频机上反复闪灯最常见的含义。信号线被老鼠动过、接头受潮，或室外板坏掉，都会让两边「说不出话」。" },
      { title: "排水或浮子开关触发", body: "很多天花机闪灯就是浮子浮起来了 —— 排水堵了，或者水泵停了。机器在保护你的天花板。" },
      { title: "室外机保护动作", body: "高压、低压或过流保护把压缩机停掉，并在室内屏上标记。灯是症状，压力才是故障。" },
      { title: "传感器读数不合理", body: "房间或盘管热敏电阻漂移，主板就不肯开机，因为它不相信收到的温度。" },
      { title: "电压低到主板容限以下", body: "旧楼和店铺排屋里，用电高峰电压偏低会让主板循环复位。灯一直闪，机器始终稳不住，而其实没有任何零件坏。" },
    ],
  },
  selfChecks: {
    en: [
      "Count the flashes and the pause: three short then a pause is a different code from one long.",
      "Photograph or film the pattern — far more reliable than describing it on the phone.",
      "Check the drain: water in the tray, or the cassette dripping, changes the answer completely.",
    ],
    ms: [
      "Kira kelip dan jedanya: tiga pendek kemudian jeda berbeza daripada satu panjang.",
      "Ambil gambar atau rakam coraknya — jauh lebih boleh dipercayai daripada menerangkannya di telefon.",
      "Periksa saliran: air dalam dulang, atau kaset menitis, mengubah jawapannya sepenuhnya.",
    ],
    zh: [
      "数闪几下、停多久：三短一停跟一长是完全不同的码。",
      "拍照或录下来 —— 比在电话里描述可靠得多。",
      "看排水：盘里有水，或者天花机在滴，答案就完全不同。",
    ],
  },
  diagnostic: {
    en: [
      "Read the code from the pattern or from the board's own indicator.",
      "Check the float switch and drain before touching anything electrical.",
      "Measure voltage and communication signal at the outdoor unit.",
      "Compare sensor readings against a calibrated thermometer.",
    ],
    ms: [
      "Baca kod daripada corak atau daripada penunjuk papan itu sendiri.",
      "Semak suis apungan dan saliran sebelum menyentuh apa-apa elektrik.",
      "Ukur voltan dan isyarat komunikasi di unit luar.",
      "Bandingkan bacaan sensor dengan termometer yang ditentukur.",
    ],
    zh: [
      "从闪灯节奏或主板自身的指示灯读出代码。",
      "动任何电气之前，先查浮子开关和排水。",
      "在室外机测电压与通讯信号。",
      "把传感器读数与校准过的温度计比对。",
    ],
  },
  repairVsReplace: {
    en: "Most of these are repairs: a drain cleared, a float reset, a signal wire repaired, a sensor replaced. Board replacement is the expensive one, and it is worth comparing against a new unit only when the machine is past ten years and the board is no longer available new. A voltage problem is not a repair at all — it needs an electrician and, sometimes, a stabiliser.",
    ms: "Kebanyakannya pembaikan: saliran dibersihkan, apungan direset, wayar isyarat dibaiki, sensor diganti. Penggantian papan yang mahal, dan ia wajar dibandingkan dengan unit baharu hanya apabila mesin melebihi sepuluh tahun dan papan tidak lagi tersedia baharu. Masalah voltan bukan pembaikan langsung — ia perlukan juruelektrik dan, kadangkala, penstabil.",
    zh: "大部分都是修：通排水、复位浮子、修信号线、换传感器。换主板才贵，而且只有机器超过十年、主板又没有新件时，才值得跟换机比较。电压问题根本不是维修问题 —— 它需要电工，有时还需要稳压器。",
  },
  prevention: {
    en: [
      "Keep the drain clear and flush it at every service.",
      "Photograph the blink pattern before the technician arrives.",
      "If voltage sags in your area, have a stabiliser sized for the unit.",
    ],
    ms: [
      "Jaga saliran lapang dan bilas pada setiap servis.",
      "Ambil gambar corak kelip sebelum juruteknik tiba.",
      "Jika voltan di kawasan anda menjunam, pasang penstabil yang bersaiz untuk unit.",
    ],
    zh: [
      "排水保持畅通，每次保养都冲洗一次。",
      "技师来之前先把闪灯节奏拍下来。",
      "所在区域电压偏低，就配一台匹配的稳压器。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Can you tell the fault from the blink alone?", answer: "Often yes, but the pattern differs by brand and by how many flashes precede the pause. Send us a short video and we will usually know what to bring." },
      { question: "The light blinks and the unit still cools. Should I worry?", answer: "It is running in a protection mode with a fault logged. It may cool for now, but the underlying condition — pressure, voltage or communication — does not improve on its own." },
      { question: "Is it ever just a dirty filter?", answer: "A blocked filter can trigger a protection blink on some models, especially where airflow is monitored. Clean it, reset at the breaker, and see if the pattern returns." },
    ],
    ms: [
      { question: "Boleh kenal pasti kerosakan hanya daripada kelip?", answer: "Kerap boleh, tetapi coraknya berbeza mengikut jenama dan berapa kelip sebelum jeda. Hantar video pendek dan kami biasanya tahu apa perlu dibawa." },
      { question: "Lampu berkelip tetapi unit masih sejuk. Perlu risau?", answer: "Ia berjalan dalam mod perlindungan dengan kerosakan direkod. Ia mungkin sejuk buat masa ini, tetapi keadaan asasnya — tekanan, voltan atau komunikasi — tidak pulih sendiri." },
      { question: "Adakah ia kadang-kadang hanya penapis kotor?", answer: "Penapis tersumbat boleh mencetuskan kelip perlindungan pada sesetengah model, terutamanya yang memantau aliran udara. Cuci, reset pada pemutus, dan lihat sama ada corak kembali." },
    ],
    zh: [
      { question: "只看闪灯就能判断故障吗？", answer: "常常可以，但节奏随品牌和「闪几下再停」而不同。发一段短视频过来，我们通常就知道该带什么件。" },
      { question: "灯在闪但还有冷，要不要紧？", answer: "它是在保护模式下运行，同时记下了一个故障。现在可能还有冷，但底层条件 —— 压力、电压或通讯 —— 不会自己变好。" },
      { question: "有没有可能只是滤网脏？", answer: "堵死的滤网在部分机型上会触发保护闪灯，尤其是带风量监测的。先洗滤网、断闸复位，看节奏会不会再出现。" },
    ],
  },
};

export const drainPump: ProblemContent = {
  route: "drainPump",
  slug: "drain-pump-failure",
  name: { en: "Drain Pump Failure", ms: "Pam Saliran Rosak", zh: "排水泵故障" },
  headline: {
    en: "Cassette dripping from the ceiling? The drain pump is the first thing to prove",
    ms: "Kaset menitis dari siling? Pam saliran ialah perkara pertama untuk dibuktikan",
    zh: "天花机从吊顶往下滴？先验排水泵",
  },
  summary: {
    en: "A cassette cannot drain by gravity, so it carries a small pump. When that pump stops, the tray fills and the ceiling stains — but the pump is not always the part at fault.",
    ms: "Kaset tidak boleh menyalir secara graviti, jadi ia membawa pam kecil. Bila pam berhenti, dulang penuh dan siling berbekas — tetapi pam bukan selalu bahagian yang rosak.",
    zh: "天花机不能靠重力排水，所以带一台小水泵。泵一停，接水盘满、天花板出水渍 —— 但坏的并不总是泵。",
  },
  causes: {
    en: [
      { title: "Pump impeller jammed with slime", body: "The most common failure is not electrical. Biofilm and dust build a film on the impeller until it cannot turn, and the motor hums without moving water." },
      { title: "Float switch stuck or failed", body: "The float tells the board the tray level. A float stuck up makes the unit stop cooling and blink; stuck down and the pump never starts, so the tray overflows." },
      { title: "Blocked discharge line", body: "The pump is fine but pushing against a blocked pipe. Water backs up, the float lifts, and the symptom looks exactly like a dead pump." },
      { title: "Pump motor burnt out", body: "Years of running dry, or a jammed impeller left running, burns the winding. This one is a replacement, and the new pump should come with a new float." },
      { title: "Wiring or board output failure", body: "The board may not be switching the pump at all. Testing the pump on a separate supply separates a dead pump from a board that stopped telling it to run." },
    ],
    ms: [
      { title: "Impeler pam tersekat oleh lendir", body: "Kegagalan paling biasa bukan elektrik. Biofilem dan habuk membentuk lapisan pada impeler sehingga ia tidak dapat berpusing, dan motor berdengung tanpa memindahkan air." },
      { title: "Suis apungan tersangkut atau gagal", body: "Apungan memberitahu papan paras dulang. Apungan tersangkut ke atas membuat unit berhenti menyejuk dan berkelip; tersangkut ke bawah dan pam tidak pernah bermula, jadi dulang melimpah." },
      { title: "Laluan buangan tersumbat", body: "Pam baik tetapi menolak ke paip tersumbat. Air berbalik, apungan naik, dan gejalanya kelihatan sama seperti pam mati." },
      { title: "Motor pam terbakar", body: "Bertahun berjalan kering, atau impeler tersekat dibiarkan berjalan, membakar belitan. Yang ini penggantian, dan pam baharu patut datang bersama apungan baharu." },
      { title: "Pendawaian atau keluaran papan gagal", body: "Papan mungkin tidak menghidupkan pam langsung. Menguji pam pada bekalan berasingan memisahkan pam mati daripada papan yang berhenti menyuruhnya berjalan." },
    ],
    zh: [
      { title: "叶轮被黏液卡住", body: "最常见的故障不是电气问题。生物膜和灰尘在叶轮上结层，转到转不动，马达在嗡嗡响却抽不动水。" },
      { title: "浮子开关卡住或坏了", body: "浮子把盘内水位告诉主板。浮子卡在上位，机器停冷并闪灯；卡在下位，泵永远不启动，接水盘就溢。" },
      { title: "排水管堵了", body: "泵是好的，但顶着堵住的管子推水。水倒回来、浮子抬起，症状跟泵死了完全一样。" },
      { title: "泵马达烧了", body: "长期干转，或者叶轮卡住还一直通电，绕组就烧了。这个要换，而且新泵应该连浮子一起换。" },
      { title: "线路或主板输出故障", body: "主板可能根本没给泵供电。用独立电源试泵，就能把「泵死了」和「主板不再叫它转」分开。" },
    ],
  },
  selfChecks: {
    en: [
      "Switch off at the breaker if water is anywhere near a light fitting.",
      "Look at the cassette tray through the grille for standing water.",
      "Note whether the unit stops cooling before it drips — that sequence points at the float.",
    ],
    ms: [
      "Matikan pada pemutus jika air hampir dengan lampu.",
      "Lihat dulang kaset melalui grille untuk air bertakung.",
      "Catat sama ada unit berhenti menyejuk sebelum menitis — urutan itu menunjuk ke apungan.",
    ],
    zh: [
      "水靠近灯具的话，先断总闸。",
      "从格栅看接水盘里有没有积水。",
      "注意机器是不是先停冷、后滴水 —— 这个顺序指向浮子。",
    ],
  },
  diagnostic: {
    en: [
      "Pour water into the tray and watch whether the pump clears it within a minute.",
      "Test the pump on a separate supply to isolate pump from board.",
      "Blow through the discharge line to prove it is clear.",
      "Check the float rises and falls freely and that the board reads it.",
    ],
    ms: [
      "Tuang air ke dalam dulang dan lihat sama ada pam mengosongkannya dalam satu minit.",
      "Uji pam pada bekalan berasingan untuk memisahkan pam daripada papan.",
      "Tiup melalui laluan buangan untuk membuktikan ia lapang.",
      "Semak apungan naik dan turun bebas dan papan membacanya.",
    ],
    zh: [
      "往接水盘倒水，看泵一分钟内能不能抽干。",
      "用独立电源试泵，把泵和主板分开。",
      "对着排水管吹气，确认管子是通的。",
      "检查浮子上下自如，主板也能读到它。",
    ],
  },
  repairVsReplace: {
    en: "A cleared line or a freed impeller is a service item, not a replacement. A pump and float set is a modest part on any cassette and is worth replacing on a machine with years left. On a very old cassette where the tray is brittle and the pump has been changed twice, the honest conversation is about the whole indoor unit rather than the third pump.",
    ms: "Laluan yang dibersihkan atau impeler yang dibebaskan ialah item servis, bukan penggantian. Set pam dan apungan ialah alat ganti sederhana pada mana-mana kaset dan wajar diganti pada mesin yang masih berbaki usia. Pada kaset sangat lama yang dulangnya rapuh dan pam sudah ditukar dua kali, perbualan jujurnya ialah tentang seluruh unit dalaman, bukan pam ketiga.",
    zh: "通管、解放叶轮属于保养项目，不是换件。泵加浮子这一套在天花机上不算贵，还有好几年可用的机器值得换。若是很旧的天花机、接水盘已经发脆、泵也换过两次，该谈的是整台室内机，而不是第三台泵。",
  },
  safety: {
    en: "Water and ceiling wiring do not mix. If the drip is anywhere near downlights or a socket, switch the circuit off before you touch the tray, and do not run the unit until it is dry.",
    ms: "Air dan pendawaian siling tidak boleh bercampur. Jika titisan berhampiran lampu siling atau soket, matikan litar sebelum menyentuh dulang, dan jangan jalankan unit sehingga kering.",
    zh: "水和吊顶线路不能混在一起。滴水靠近筒灯或插座时，先断该回路再碰接水盘，干之前不要开机。",
  },
  prevention: {
    en: [
      "Flush the drain at every service so slime never gets a hold.",
      "Ask for the float to be tested, not just the pump.",
      "Keep the ceiling access panel clear so the pump can be reached.",
    ],
    ms: [
      "Bilas saliran pada setiap servis supaya lendir tidak sempat mengeras.",
      "Minta apungan diuji, bukan hanya pam.",
      "Pastikan panel akses siling tidak terhalang supaya pam boleh dicapai.",
    ],
    zh: [
      "每次保养都冲洗排水，别让黏液站稳脚。",
      "要求测浮子，不是只测泵。",
      "吊顶检修口要留空，泵才够得到。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Can I keep using the cassette while it drips?", answer: "No. The water is coming from a tray that is already overflowing, and the next place it goes is the ceiling board or a light fitting." },
      { question: "Is the pump expensive?", answer: "The pump and float set is a modest part; the labour is the larger share because the unit has to be opened from below. We confirm both before starting." },
      { question: "Why does it only drip in the afternoon?", answer: "Because that is when the coil produces the most condensate. The tray is already near full — the afternoon load is simply what tips it over." },
    ],
    ms: [
      { question: "Boleh terus guna kaset semasa menitis?", answer: "Tidak. Air itu datang dari dulang yang sudah melimpah, dan tempat seterusnya ialah papan siling atau lampu." },
      { question: "Pam itu mahal ke?", answer: "Set pam dan apungan alat ganti sederhana; kos buruh lebih besar kerana unit perlu dibuka dari bawah. Kami sahkan kedua-duanya sebelum bermula." },
      { question: "Mengapa hanya menitis pada petang?", answer: "Kerana ketika itu gegelung menghasilkan kondensat paling banyak. Dulang sudah hampir penuh — beban petang cuma yang menjadikannya melimpah." },
    ],
    zh: [
      { question: "天花机在滴水还能继续用吗？", answer: "不能。水来自已经溢出的接水盘，下一个去的地方就是吊顶板或灯具。" },
      { question: "泵贵吗？", answer: "泵加浮子这一套不算贵；工钱占比更大，因为要从下方拆机。两项都会在开工前确认。" },
      { question: "为什么只有下午滴？", answer: "因为那时盘管产生的冷凝水最多。接水盘本来就快满了，下午的负荷只是把它推过临界。" },
    ],
  },
};

export const mouldInUnit: ProblemContent = {
  route: "mouldInUnit",
  slug: "mould-in-aircond",
  name: { en: "Mould Inside the Air-cond", ms: "Kulat Dalam Aircond", zh: "空调内部发霉" },
  headline: {
    en: "Black specks on the louvre and a musty room — mould, and why washing the filter does not fix it",
    ms: "Bintik hitam pada louvre dan bilik berbau apak — kulat, dan mengapa mencuci penapis tidak menyelesaikannya",
    zh: "出风口有黑点、房间有霉味 —— 是霉菌，而洗滤网治不好",
  },
  summary: {
    en: "Mould grows where the coil stays wet and the air stops moving. The visible black spots are the least of it: the growth is on the coil and in the tray, upstream of everything you can see.",
    ms: "Kulat tumbuh di tempat gegelung kekal basah dan udara berhenti bergerak. Bintik hitam yang kelihatan bukan perkara utama: pertumbuhannya ada pada gegelung dan dalam dulang, di hulu segala yang anda nampak.",
    zh: "霉菌长在盘管长期潮湿、空气又不流动的地方。看得见的黑点只是表面：真正生长的地方在盘管和接水盘上，在你能看见的一切上游。",
  },
  causes: {
    en: [
      { title: "Coil left wet after every cycle", body: "A unit switched off with a wet coil stays damp for hours. In a closed bedroom, that is a culture dish. The fix is a dry cycle and a wash, not a fragrance." },
      { title: "Blower and casing never reached by a wash", body: "A coil-only wash leaves the barrel and casing, where the spores actually settle. That is why the smell returns weeks after a cheap wash." },
      { title: "Drain tray holding standing water", body: "A tray that does not fully drain keeps a permanent film of water, and mould grows along it. Often the drain is partly blocked and nobody noticed." },
      { title: "Room humidity never comes down", body: "A unit that is undersized, or run only in short bursts, never removes enough moisture. Mould is a humidity symptom before it is an air-cond symptom." },
      { title: "Filter left dirty for months", body: "A matted filter reduces airflow, which keeps the coil wetter for longer and drops the coil temperature. It is the cheapest accelerant there is." },
    ],
    ms: [
      { title: "Gegelung dibiarkan basah selepas setiap kitaran", body: "Unit yang dimatikan dengan gegelung basah kekal lembap berjam-jam. Di bilik tidur tertutup, itu pinggan kultur. Penyelesaiannya kitaran kering dan cucian, bukan pewangi." },
      { title: "Blower dan selongsong tidak pernah dicapai cucian", body: "Cucian gegelung sahaja meninggalkan tong dan selongsong, tempat spora sebenarnya mendap. Sebab itulah bau kembali berminggu selepas cucian murah." },
      { title: "Dulang saliran menakung air", body: "Dulang yang tidak mengalir sepenuhnya menyimpan lapisan air kekal, dan kulat tumbuh di sepanjangnya. Selalunya saliran tersumbat sebahagian dan tiada siapa perasan." },
      { title: "Kelembapan bilik tidak pernah turun", body: "Unit yang kurang saiz, atau dihidupkan sekejap-sekejap, tidak membuang kelembapan cukup. Kulat ialah gejala kelembapan sebelum ia gejala aircond." },
      { title: "Penapis dibiarkan kotor berbulan-bulan", body: "Penapis mampat mengurangkan aliran udara, menjadikan gegelung lebih basah lebih lama dan menurunkan suhunya. Ia pemangkin termurah yang ada." },
    ],
    zh: [
      { title: "每个循环后盘管都是湿的", body: "带着湿盘管关机，潮气会保留好几个小时。在密闭卧室里，那就是培养皿。解法是干燥循环加清洗，不是香精。" },
      { title: "风轮和外壳从来没洗到", body: "只洗盘管，风筒和外壳就留在那里 —— 孢子真正落下的地方。这就是便宜清洗几周后味道又回来的原因。" },
      { title: "接水盘长期积水", body: "排不干净的接水盘留着一层常驻的水膜，霉菌就沿着它长。通常排水已经半堵，只是没人注意。" },
      { title: "房间湿度降不下来", body: "匹数不够、或者只开一小会儿的机器，除不掉足够的水分。发霉先是湿度问题，才是空调问题。" },
      { title: "滤网几个月没洗", body: "滤网糊住会减少风量，让盘管湿得更久、温度更低。这是最便宜的加速剂。" },
    ],
  },
  selfChecks: {
    en: [
      "Wipe the louvre with a white tissue — black residue confirms surface growth.",
      "Smell the air within a minute of switching on; a musty hit means the coil, not the room.",
      "Run the fan-only mode for twenty minutes after use and see if the smell reduces.",
    ],
    ms: [
      "Sapu louvre dengan tisu putih — sisa hitam mengesahkan pertumbuhan permukaan.",
      "Hidu udara dalam satu minit selepas dihidupkan; bau apak bermakna gegelung, bukan bilik.",
      "Jalankan mod kipas sahaja selama dua puluh minit selepas guna dan lihat sama ada bau berkurang.",
    ],
    zh: [
      "用白纸巾擦一下出风口 —— 有黑色残留就说明表面已经长了。",
      "开机一分钟内闻一下：一股霉味冲出来，问题在盘管不在房间。",
      "用完再开二十分钟送风，看味道会不会减轻。",
    ],
  },
  diagnostic: {
    en: [
      "Inspect the coil face, barrel and tray with a light, not just the grille.",
      "Check the drain for standing water and partial blockage.",
      "Measure room humidity and the unit's actual moisture removal.",
      "Confirm airflow is within spec after cleaning, so the coil dries between cycles.",
    ],
    ms: [
      "Periksa muka gegelung, tong dan dulang dengan lampu, bukan hanya grille.",
      "Semak saliran untuk air bertakung dan sekatan separa.",
      "Ukur kelembapan bilik dan pembuangan lembapan sebenar unit.",
      "Sahkan aliran udara dalam spesifikasi selepas cucian, supaya gegelung kering antara kitaran.",
    ],
    zh: [
      "打灯看盘管、风筒和接水盘，不要只看格栅。",
      "查排水有没有积水、有没有半堵。",
      "量房间湿度和机器实际的除湿量。",
      "清洗后确认风量达标，让盘管在每个循环之间能干。",
    ],
  },
  repairVsReplace: {
    en: "Mould is almost never a reason to replace a unit. A chemical overhaul — coil out, barrel cleaned off the machine, tray removed — is the repair, and it is the version of the job that reaches the growth rather than the version that perfumes it. Replacement only enters the conversation when the casing or insulation is itself degraded beyond cleaning.",
    ms: "Kulat hampir tidak pernah menjadi sebab untuk mengganti unit. Baik pulih kimia — gegelung keluar, tong dicuci di luar mesin, dulang ditanggalkan — ialah pembaikannya, dan itulah versi kerja yang sampai ke pertumbuhan, bukan versi yang mewangikannya. Penggantian hanya masuk perbualan apabila selongsong atau penebat sendiri sudah teruk hingga tidak boleh dicuci.",
    zh: "发霉几乎从来不是换机的理由。化学大修 —— 盘管取出、风筒拆到机外洗、接水盘拆下 —— 才是修理，而且是能洗到霉菌的那一版，不是把它喷香的那一版。只有当外壳或保温本身已经劣化到洗不回来，才谈得上换机。",
  },
  safety: {
    en: "If anyone in the household has asthma or a persistent cough, treat a mouldy unit as urgent rather than cosmetic. Do not spray household disinfectant into the running unit — it wets the coil and adds to the problem.",
    ms: "Jika seseorang di rumah menghidap asma atau batuk berterusan, anggap unit berkulat sebagai kecemasan, bukan kosmetik. Jangan sembur disinfektan rumah ke dalam unit yang sedang berjalan — ia membasahkan gegelung dan menambah masalah.",
    zh: "家里有人哮喘或者久咳，发霉的机器要当急事，不是外观问题。不要对着运转中的机器喷家用消毒剂 —— 那只会把盘管弄湿，问题更大。",
  },
  prevention: {
    en: [
      "Run fan-only for ten minutes before switching off for the day.",
      "Wash the filter monthly and chemical-clean every 12–18 months.",
      "Fix the drain so no water stands in the tray.",
    ],
    ms: [
      "Jalankan mod kipas sepuluh minit sebelum dimatikan untuk hari itu.",
      "Cuci penapis setiap bulan dan cuci kimia setiap 12–18 bulan.",
      "Baiki saliran supaya tiada air bertakung dalam dulang.",
    ],
    zh: [
      "每天关机前先开十分钟送风。",
      "滤网每月洗，每 12–18 个月做一次化学清洗。",
      "修好排水，别让接水盘积水。",
    ],
  },
  primaryService: "chemicalOverhaul",
  faqs: {
    en: [
      { question: "Will a normal service remove the mould?", answer: "It removes what is on the coil face. The barrel, casing and tray are where the growth usually sits, and reaching them is an overhaul, not a service." },
      { question: "Is the black on the louvre dangerous?", answer: "It is a visible sign of growth you cannot see elsewhere. Treat it as a warning rather than a diagnosis — the coil and tray are the part that matters." },
      { question: "How do I stop it coming back?", answer: "Dry the coil before shutdown, keep the filter clean, fix the drain so nothing stands, and keep the room ventilated. Chemistry treats the growth; habits stop it returning." },
    ],
    ms: [
      { question: "Adakah servis biasa menghilangkan kulat?", answer: "Ia menghilangkan yang ada pada muka gegelung. Tong, selongsong dan dulang tempat pertumbuhan biasanya berada, dan mencapainya ialah baik pulih, bukan servis." },
      { question: "Hitam pada louvre itu berbahaya?", answer: "Ia tanda pertumbuhan yang kelihatan, sedangkan yang lain tidak kelihatan. Anggap ia amaran, bukan diagnosis — gegelung dan dulang bahagian yang penting." },
      { question: "Bagaimana menghentikannya kembali?", answer: "Keringkan gegelung sebelum matikan, jaga penapis bersih, baiki saliran supaya tiada air bertakung, dan biarkan bilik berudara. Kimia merawat pertumbuhan; tabiat menghentikannya kembali." },
    ],
    zh: [
      { question: "普通保养能去掉霉菌吗？", answer: "能去掉盘管表面的。风筒、外壳和接水盘才是霉菌常驻的地方，要洗到它们，那是大修，不是保养。" },
      { question: "出风口的黑色危险吗？", answer: "那是看得见的生长迹象，而看不见的地方更多。把它当警号，不是诊断 —— 真正要紧的是盘管和接水盘。" },
      { question: "怎样才不再回来？", answer: "关机前把盘管吹干、滤网保持干净、修好排水别让水积着、房间要通风。化学处理治生长，习惯决定它回不回来。" },
    ],
  },
};

export const shortCycling: ProblemContent = {
  route: "shortCycling",
  slug: "short-cycling",
  name: { en: "Air-cond Short Cycling", ms: "Aircond Kerap Mula Henti", zh: "空调频繁启停" },
  headline: {
    en: "Starting and stopping every few minutes — the pattern that shortens a compressor's life",
    ms: "Mula dan berhenti setiap beberapa minit — corak yang memendekkan usia kompressor",
    zh: "每隔几分钟就启停一次 —— 这种节奏正在缩短压缩机寿命",
  },
  summary: {
    en: "Short cycling is the unit reaching its setpoint too fast and restarting too soon. It is uncomfortable, it is expensive, and left alone it wears out the one part you least want to replace.",
    ms: "Kitaran pendek bermakna unit mencapai sasaran terlalu cepat dan bermula semula terlalu awal. Ia tidak selesa, mahal, dan jika dibiarkan ia menghauskan bahagian yang paling anda tidak mahu ganti.",
    zh: "频繁启停，是机器太快到达设定、又太快重启。既不舒服也费电，放着不管，磨损的正是你最不想换的那个部件。",
  },
  causes: {
    en: [
      { title: "Unit oversized for the room", body: "The classic cause. A machine that is too big chills the air before it has removed the humidity, hits the setpoint in four minutes, and stops. The room then feels cold and clammy at once." },
      { title: "Thermostat sensor reading wrong", body: "A room sensor sitting in the cold airstream, or one that has drifted, tells the board the room is colder than it is. The board obeys the sensor, not the room." },
      { title: "Low refrigerant charge", body: "A marginal charge makes the unit cool poorly then trip on low-pressure protection. It looks like cycling and is often mistaken for a thermostat problem." },
      { title: "Restricted airflow", body: "A blocked filter, a closed door to the return path or furniture in front of the intake makes the coil too cold, which the board reads as \"done\"." },
      { title: "Setpoint set unrealistically low", body: "Asking for 16 °C in a Malaysian afternoon means the unit never rests and then over-corrects. 23–24 °C with a fan on medium is the setting that behaves." },
    ],
    ms: [
      { title: "Unit terlebih saiz untuk bilik", body: "Punca klasik. Mesin yang terlalu besar menyejukkan udara sebelum ia sempat membuang kelembapan, mencapai sasaran dalam empat minit, dan berhenti. Bilik kemudian terasa sejuk dan lembap serentak." },
      { title: "Sensor termostat salah membaca", body: "Sensor bilik yang berada dalam aliran sejuk, atau yang telah melencong, memberitahu papan bilik lebih sejuk daripada sebenarnya. Papan menurut sensor, bukan bilik." },
      { title: "Cas refrigeran rendah", body: "Cas marginal membuat unit menyejuk teruk kemudian trip pada perlindungan tekanan rendah. Ia kelihatan seperti kitaran dan sering disalah anggap masalah termostat." },
      { title: "Aliran udara terhad", body: "Penapis tersumbat, pintu ke laluan balik tertutup atau perabot di hadapan penyedut membuat gegelung terlalu sejuk, yang dibaca papan sebagai \"sudah cukup\"." },
      { title: "Sasaran suhu ditetapkan tidak realistik", body: "Meminta 16 °C pada petang Malaysia bermakna unit tidak pernah berehat kemudian terlebih membetulkan. 23–24 °C dengan kipas sederhana ialah tetapan yang berkelakuan baik." },
    ],
    zh: [
      { title: "匹数对房间来说过大", body: "经典原因。机器太大，还没来得及除湿就把空气吹冷了，四分钟就到设定就停。结果房间同时「冷」和「黏」。" },
      { title: "温控传感器读数不准", body: "房间传感器坐在冷风里，或者已经漂移，就告诉主板房间比实际更冷。主板听传感器的，不听房间的。" },
      { title: "冷媒量偏低", body: "冷媒边缘不足会让机器制冷差、随后低压保护跳停。看起来像频繁启停，常被误判成温控问题。" },
      { title: "风量受限", body: "滤网堵、回风路径的门关着、或者家具挡住进风口，盘管过冷，主板就判「够了」。" },
      { title: "设定温度不现实", body: "马来西亚的下午去要 16 °C，机器永远不会休息，然后又过度校正。23–24 °C 配中风速才是稳的设定。" },
    ],
  },
  selfChecks: {
    en: [
      "Set 23–24 °C, fan medium, and watch for ten minutes — does it still cycle?",
      "Clean the filter and clear anything in front of the return.",
      "Note the run time: under five minutes on, then off, is true short cycling.",
    ],
    ms: [
      "Tetapkan 23–24 °C, kipas sederhana, dan perhatikan sepuluh minit — masih berkitar?",
      "Cuci penapis dan jauhkan apa-apa di hadapan penyedut balik.",
      "Catat masa berjalan: bawah lima minit hidup, kemudian mati, ialah kitaran pendek sebenar.",
    ],
    zh: [
      "设到 23–24 °C、中风速，观察十分钟 —— 还在启停吗？",
      "洗滤网，把回风口前的东西挪开。",
      "记下运行时间：开机不到五分钟就停，才是真正的频繁启停。",
    ],
  },
  diagnostic: {
    en: [
      "Measure the actual on and off times against room load.",
      "Compare room and return-air temperatures with a calibrated meter.",
      "Check suction pressure — a low charge cycles exactly like this.",
      "Verify airflow across the coil and the filter's condition.",
    ],
    ms: [
      "Ukur masa hidup dan mati sebenar berbanding beban bilik.",
      "Bandingkan suhu bilik dan udara balik dengan meter ditentukur.",
      "Semak tekanan sedutan — cas rendah berkitar tepat seperti ini.",
      "Sahkan aliran udara merentas gegelung dan keadaan penapis.",
    ],
    zh: [
      "把实际开停时间跟房间负荷对上。",
      "用校准过的表比对房间温度与回风温度。",
      "测吸气压力 —— 冷媒不足的启停节奏就是这样。",
      "确认穿过盘管的风量和滤网状态。",
    ],
  },
  repairVsReplace: {
    en: "If the fault is a sensor, a charge or airflow, it is a repair with a modest bill. If the unit is simply oversized, no repair fixes it — the honest answer is a smaller unit, or moving the existing one to a room it fits, and using the money that would have gone into three more service visits.",
    ms: "Jika kerosakannya sensor, cas atau aliran udara, ia pembaikan dengan bil sederhana. Jika unit sememangnya terlebih saiz, tiada pembaikan menyelesaikannya — jawapan jujurnya ialah unit lebih kecil, atau memindahkan unit sedia ada ke bilik yang sesuai, dan menggunakan wang yang sepatutnya pergi ke tiga lawatan servis lagi.",
    zh: "如果是传感器、冷媒量或风量问题，修起来不贵。如果确实是匹数过大，那就没有「修」这回事 —— 老实的答案是换小一号，或者把这台挪到合适的房间，把原本还要花在三次保养上的钱省下来。",
  },
  prevention: {
    en: [
      "Set 23–24 °C rather than 16 °C and let the unit hold instead of chase.",
      "Clean filters monthly so the coil does not run too cold.",
      "Size the next unit from the room's load, not its floor area alone.",
    ],
    ms: [
      "Tetapkan 23–24 °C dan bukan 16 °C, biar unit mengekalkan dan bukan mengejar.",
      "Cuci penapis setiap bulan supaya gegelung tidak terlalu sejuk.",
      "Saizkan unit seterusnya daripada beban bilik, bukan luas lantai semata-mata.",
    ],
    zh: [
      "设 23–24 °C 而不是 16 °C，让机器维持而不是一直追。",
      "滤网每月洗，盘管才不会过冷。",
      "下一台按房间负荷选，不是只看面积。",
    ],
  },
  primaryService: "servicing",
  faqs: {
    en: [
      { question: "Is short cycling damaging?", answer: "It is the most wearing way to run a compressor: every start draws a surge current and every stop lets oil drain back. It also costs more per hour than running continuously." },
      { question: "Why does the room feel cold and damp at the same time?", answer: "Because the unit is chilling the air faster than it is drying it. Oversizing and short cycles produce exactly that combination." },
      { question: "Can I fix it with the remote?", answer: "Often you can reduce it: a higher setpoint, a fixed fan speed instead of Auto, and a clean filter. If it still cycles with those set, it needs measuring." },
    ],
    ms: [
      { question: "Adakah kitaran pendek merosakkan?", answer: "Ia cara paling menghauskan untuk menjalankan kompressor: setiap permulaan menarik arus lonjakan dan setiap henti membiarkan minyak mengalir balik. Ia juga lebih mahal sejam daripada berjalan berterusan." },
      { question: "Mengapa bilik terasa sejuk dan lembap serentak?", answer: "Kerana unit menyejukkan udara lebih cepat daripada mengeringkannya. Terlebih saiz dan kitaran pendek menghasilkan gabungan tepat itu." },
      { question: "Boleh dibaiki dengan alat kawalan?", answer: "Kerap boleh dikurangkan: sasaran lebih tinggi, kelajuan kipas tetap bukan Auto, dan penapis bersih. Jika masih berkitar dengan tetapan itu, ia perlu diukur." },
    ],
    zh: [
      { question: "频繁启停会伤机器吗？", answer: "这是最磨压缩机的运行方式：每次启动都要拉一次启动电流，每次停机都让冷冻油回流。按小时算也比连续运行更贵。" },
      { question: "为什么房间又冷又黏？", answer: "因为机器降温的速度比除湿快。匹数过大加频繁启停，正好产生这个组合。" },
      { question: "调遥控器能解决吗？", answer: "通常能减轻：把设定调高、风速固定不要用自动、滤网洗干净。这样还启停，就得靠仪表量了。" },
    ],
  },
};
