import type { ProblemContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Problems 9–12: not turning on · PCB · remote · switching off · tripping
   (PCB, remote, switching-off and tripping live here; "not turning on" opens
   the file so the order matches the route list.)
   ──────────────────────────────────────────────────────────────────────────── */

export const notTurningOn: ProblemContent = {
  route: "notTurningOn",
  slug: "not-turning-on",
  name: { en: "Air-cond Not Turning On", ms: "Aircond Tidak Hidup", zh: "空调无法开机" },
  headline: {
    en: "Air-cond completely dead? Work through it in this order",
    ms: "Aircond mati sepenuhnya? Ikuti urutan ini",
    zh: "空调完全没反应？按这个顺序排查",
  },
  summary: {
    en: "No lights, no beep, no response. Start at the power source and work towards the unit — most 'dead' air-conds are a supply or remote problem, not a broken machine.",
    ms: "Tiada lampu, tiada bip, tiada tindak balas. Mulakan dari punca kuasa dan bergerak ke arah unit — kebanyakan aircond 'mati' ialah masalah bekalan atau alat kawalan, bukan mesin rosak.",
    zh: "没有灯、没有提示音、毫无反应。请从电源端开始往机器排查 —— 多数「死机」是供电或遥控问题，不是机器坏了。",
  },
  causes: {
    en: [
      { title: "Tripped breaker or blown fuse", body: "The most common reason a unit goes completely dead. Reset once only — if it trips again, there is a fault and it must be found, not reset repeatedly." },
      { title: "No power at the isolator or socket", body: "Outdoor units often have a separate isolator switch. It may have been turned off during repairs or by a previous occupant." },
      { title: "Dead remote batteries or wrong mode", body: "Batteries fail silently. So does a remote that has been knocked into a mode the unit will not respond to from a distance." },
      { title: "Faulty receiver board", body: "The unit has power but does not respond to the remote. Testing with a manual override or a known-good remote proves whether the receiver is at fault." },
      { title: "Failed control board", body: "No display, no relay click, no fan command. Board failure is confirmed by measuring supply at the board input and outputs." },
      { title: "Loose or burnt wiring", body: "Heat-cycled terminal screws loosen over years; burnt insulation at a terminal is a fire risk and needs prompt attention." },
    ],
    ms: [
      { title: "Pemutus litar trip atau fius terbakar", body: "Sebab paling biasa unit menjadi mati sepenuhnya. Set semula sekali sahaja — jika ia trip lagi, ada kerosakan dan ia mesti dicari, bukan diulang set semula." },
      { title: "Tiada kuasa pada pengasing atau soket", body: "Unit luaran selalunya mempunyai suis pengasing berasingan. Ia mungkin dimatikan semasa pembaikan atau oleh penghuni terdahulu." },
      { title: "Bateri alat kawalan mati atau mod salah", body: "Bateri gagal secara senyap. Begitu juga alat kawalan yang tersalah mod sehingga unit tidak bertindak balas dari jauh." },
      { title: "Papan penerima rosak", body: "Unit ada kuasa tetapi tidak bertindak balas kepada alat kawalan. Menguji dengan override manual atau alat kawalan yang diketahui baik membuktikan sama ada penerima yang bersalah." },
      { title: "Papan kawalan gagal", body: "Tiada paparan, tiada klik relay, tiada arahan kipas. Kegagalan papan disahkan dengan mengukur bekalan pada input dan output papan." },
      { title: "Pendawaian longgar atau terbakar", body: "Skru terminal menjadi longgar akibat kitaran haba selama bertahun; penebat terbakar pada terminal ialah risiko kebakaran dan perlu diberi perhatian segera." },
    ],
    zh: [
      { title: "断路器跳闸或保险丝烧断", body: "整机完全没电最常见的原因。只复位一次 —— 若再次跳闸，说明存在故障，必须查出原因，而不是反复复位。" },
      { title: "隔离开关或插座无电", body: "室外机通常有独立隔离开关，可能在维修时或前住户手上被关掉。" },
      { title: "遥控器电池没电或模式错误", body: "电池会无声失效；遥控器被误按到某个模式，也会让机器对远距离指令无反应。" },
      { title: "接收板故障", body: "机器有电却不响应遥控。用强制启动或已知正常的遥控器测试，即可判断接收板是否有问题。" },
      { title: "控制板失效", body: "无显示、无继电器动作声、无风机指令。测量控制板输入的供电与输出，才能确认板子故障。" },
      { title: "线路松脱或烧焦", body: "端子螺丝经多年热胀冷缩会松动；端子处绝缘烧焦属火灾隐患，必须立即处理。" },
    ],
  },
  selfChecks: {
    en: [
      "Check the breaker and reset once if tripped.",
      "Test the remote with a phone camera — the IR LED should flash on the screen.",
      "Replace the remote batteries and try a different mode.",
      "Check the outdoor isolator switch is on.",
    ],
    ms: [
      "Semak pemutus litar dan set semula sekali jika trip.",
      "Uji alat kawalan dengan kamera telefon — LED IR sepatutnya berkelip pada skrin.",
      "Ganti bateri alat kawalan dan cuba mod berbeza.",
      "Semak suis pengasing luaran berada dalam kedudukan hidup.",
    ],
    zh: [
      "检查断路器，若跳闸只复位一次。",
      "用手机摄像头测试遥控器 —— 红外灯应在屏幕上闪动。",
      "更换遥控器电池，并试试其他模式。",
      "确认室外机隔离开关是开启状态。",
    ],
  },
  diagnostic: {
    en: [
      "Measure supply voltage at the indoor unit and at the isolator.",
      "Confirm remote output with an IR test.",
      "Check the receiver board for response.",
      "Test control board inputs and outputs.",
      "Inspect terminal blocks for heat damage or looseness.",
      "Check earth continuity.",
    ],
    ms: [
      "Ukur voltan bekalan pada unit dalaman dan pada pengasing.",
      "Sahkan keluaran alat kawalan dengan ujian IR.",
      "Semak papan penerima untuk tindak balas.",
      "Uji input dan output papan kawalan.",
      "Periksa blok terminal untuk kerosakan haba atau kelonggaran.",
      "Semak kesinambungan bumi.",
    ],
    zh: [
      "在室内机与隔离开关处测量供电电压。",
      "用红外测试确认遥控器输出。",
      "检查接收板是否响应。",
      "测试控制板输入与输出。",
      "检查端子排有无受热损坏或松动。",
      "检查接地连续性。",
    ],
  },
  repairVsReplace: {
    en: "Most 'dead' units need a board, a receiver or a wiring repair — all repairable. Replacement only comes up when the board is obsolete and unavailable, which happens on units over about twelve years old. We check parts availability before quoting either option.",
    ms: "Kebanyakan unit 'mati' memerlukan papan, penerima atau pembaikan pendawaian — semuanya boleh dibaiki. Penggantian hanya timbul apabila papan sudah usang dan tidak tersedia, yang berlaku pada unit melebihi kira-kira dua belas tahun. Kami semak ketersediaan alat ganti sebelum menyebut harga mana-mana pilihan.",
    zh: "多数「死机」只需换板、换接收器或修线路 —— 都能修。只有当控制板已停产、无货时才需考虑换机，这通常发生在十二年以上机龄。报价前我们会先确认零件供应。",
  },
  prevention: {
    en: [
      "Use a surge protector on outdoor supplies in areas with unstable voltage.",
      "Avoid repeatedly resetting a tripping breaker — get it looked at.",
      "Service regularly so terminals are checked before they overheat.",
      "Keep remotes away from heat and moisture.",
    ],
    ms: [
      "Gunakan pelindung lonjakan pada bekalan luaran di kawasan dengan voltan tidak stabil.",
      "Elakkan berulang kali set semula pemutus yang trip — dapatkan pemeriksaan.",
      "Servis secara berkala supaya terminal diperiksa sebelum terlalu panas.",
      "Jauhkan alat kawalan daripada haba dan kelembapan.",
    ],
    zh: [
      "电压不稳地区为室外机加装浪涌保护器。",
      "不要反复复位跳闸的断路器 —— 应安排检查。",
      "定期保养，让端子在被烧热前就被检查到。",
      "遥控器远离高温与潮湿。",
    ],
  },
  safety: {
    en: "If you smell burning, see scorch marks around a socket or the unit, or the breaker will not stay reset, stop and call a technician. Do not keep resetting it — that is how electrical fires start.",
    ms: "Jika anda terhidu bau terbakar, melihat kesan hangus di sekeliling soket atau unit, atau pemutus tidak kekal set semula, berhenti dan hubungi juruteknik. Jangan terus set semula — begitulah kebakaran elektrik bermula.",
    zh: "若闻到焦味、看到插座或机器周围有烧焦痕迹，或断路器的开关无法保持复位，请停止操作并联络技师。不要反复复位 —— 电气火灾就是这样发生的。",
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Why does my air-cond turn on but the fan does not blow?", answer: "That is a different fault — likely the blower motor, capacitor or control board. It is covered on our weak-airflow and PCB pages. The unit has power, so the breaker is not the issue." },
      { question: "Can a power surge kill my air-cond?", answer: "Yes. Surges can damage the control board even when the compressor survives. A surge protector at the outdoor isolator is cheap insurance." },
      { question: "How much does a board replacement cost?", answer: "It depends on the model and availability. We confirm the exact part and price before ordering, and we do not take payment until the repair is complete." },
    ],
    ms: [
      { question: "Mengapa aircond saya hidup tetapi kipas tidak berhembus?", answer: "Itu kerosakan berbeza — kemungkinan motor blower, kapasitor atau papan kawalan. Ia dibincangkan di halaman aliran angin lemah dan PCB kami. Unit ada kuasa, jadi pemutus bukan isunya." },
      { question: "Bolehkah lonjakan kuasa merosakkan aircond saya?", answer: "Boleh. Lonjakan boleh merosakkan papan kawalan walaupun kompressor terselamat. Pelindung lonjakan pada pengasing luaran ialah insurans murah." },
      { question: "Berapa kos penggantian papan?", answer: "Ia bergantung pada model dan ketersediaan. Kami sahkan alat ganti dan harga tepat sebelum memesan, dan kami tidak mengambil bayaran sehingga pembaikan selesai." },
    ],
    zh: [
      { question: "为什么空调开机了但风扇不吹？", answer: "那是另一种故障 —— 多半是风机电机、电容或控制板。我们的「风量弱」与「控制板」页面有说明。机器有电，所以不是断路器问题。" },
      { question: "电压突波会烧坏空调吗？", answer: "会。即使压缩机幸存，突波也可能损坏控制板。在室外机隔离开关处加装浪涌保护器，是便宜又实用的保险。" },
      { question: "换控制板要多少钱？", answer: "视型号与零件供应而定。订货前我们会确认确切零件与价格，且在维修完成前不收款。" },
    ],
  },
};

export const pcb: ProblemContent = {
  route: "pcb",
  slug: "pcb",
  name: { en: "PCB / Control Board Fault", ms: "Kerosakan PCB / Papan Kawalan", zh: "控制板故障" },
  headline: {
    en: "PCB faults: the symptoms, the tests and when a board is really dead",
    ms: "Kerosakan PCB: simptom, ujian dan bila papan benar-benar mati",
    zh: "控制板故障：症状、检测，以及什么时候真的该换板",
  },
  summary: {
    en: "Boards rarely fail for no reason. Before replacing one, a technician should find out what damaged it — otherwise the new board fails the same way.",
    ms: "Papan jarang gagal tanpa sebab. Sebelum menggantikannya, juruteknik perlu mencari apa yang merosakkannya — jika tidak, papan baharu akan gagal dengan cara yang sama.",
    zh: "控制板很少无缘无故坏掉。换板之前，技师应先找出是什么弄坏了它 —— 否则新板会以同样方式再坏。",
  },
  causes: {
    en: [
      { title: "Voltage surge or lightning", body: "The most common cause in Malaysia. A board may survive the surge and fail weeks later, which is why the failure seems sudden." },
      { title: "Water ingress", body: "A blocked or overflowing drain, or condensate running down the wall, can reach the board room. Corrosion on the board is visible evidence." },
      { title: "Pest damage", body: "Lizards and insects bridge terminals or nest on the board. Look for droppings and burnt insect residue." },
      { title: "Failed relay or capacitor on the board", body: "A single component on the board can be replaced by a competent technician — much cheaper than a whole board." },
      { title: "Loose or corroded connectors", body: "Intermittent faults — the unit works, then does not — are often connectors, not the board itself." },
      { title: "Age-related solder fatigue", body: "Heat cycling cracks solder joints over years. Sometimes a re-solder fixes a board that was declared dead." },
    ],
    ms: [
      { title: "Lonjakan voltan atau kilat", body: "Punca paling biasa di Malaysia. Papan mungkin terselamat daripada lonjakan dan gagal beberapa minggu kemudian, sebab itulah kegagalan kelihatan mendadak." },
      { title: "Kemasukan air", body: "Saliran tersumbat atau melimpah, atau kondensat mengalir di dinding, boleh sampai ke ruang papan. Kakisan pada papan ialah bukti yang kelihatan." },
      { title: "Kerosakan haiwan perosak", body: "Cicak dan serangga menyambung terminal atau bersarang pada papan. Cari najis dan sisa serangga terbakar." },
      { title: "Relay atau kapasitor pada papan gagal", body: "Satu komponen pada papan boleh diganti oleh juruteknik yang cekap — jauh lebih murah daripada seluruh papan." },
      { title: "Penyambung longgar atau berkarat", body: "Kerosakan berselang — unit berfungsi, kemudian tidak — selalunya penyambung, bukan papan itu sendiri." },
      { title: "Kelesuan pateri akibat usia", body: "Kitaran haba meretakkan sambungan pateri selama bertahun. Kadang-kadang pateri semula membaiki papan yang diisytiharkan mati." },
    ],
    zh: [
      { title: "电压突波或雷击", body: "马来西亚最常见的原因。控制板可能挺过突波却在数周后失效，所以故障看起来总是很突然。" },
      { title: "进水", body: "排水堵塞、溢水，或冷凝水沿墙流下，都可能进入电路板仓。板上的锈蚀就是可见证据。" },
      { title: "虫害", body: "壁虎与昆虫会在端子上形成通路或在板上筑巢。留意粪便与烧焦的虫尸。" },
      { title: "板上的继电器或电容失效", body: "板上的单个元件可由有经验的技师更换 —— 远比整块换板便宜。" },
      { title: "接插件松动或腐蚀", body: "时好时坏的故障，多半是接插件问题，而不是板子本身。" },
      { title: "老化焊点疲劳", body: "多年热循环会让焊点开裂。有时补焊就能救回一块被判死刑的板子。" },
    ],
  },
  selfChecks: {
    en: [
      "Note exactly what the unit does: no display, display but no response, or random behaviour.",
      "Check whether the fault started after a thunderstorm.",
      "Look for water marks or stains around the indoor unit.",
      "Do not open the unit to inspect the board yourself.",
    ],
    ms: [
      "Catat dengan tepat apa yang unit lakukan: tiada paparan, paparan tetapi tiada tindak balas, atau tingkah laku rawak.",
      "Semak sama ada kerosakan bermula selepas ribut petir.",
      "Cari tanda air atau kesan pada sekeliling unit dalaman.",
      "Jangan buka unit untuk memeriksa papan sendiri.",
    ],
    zh: [
      "准确记录机器表现：无显示、有显示但不响应，还是行为异常。",
      "回想故障是否在雷雨后开始。",
      "查看室内机周围有无水痕或污渍。",
      "不要自行拆机查看电路板。",
    ],
  },
  diagnostic: {
    en: [
      "Measure supply voltage at the board input.",
      "Check board outputs to fan, compressor contactor and valves.",
      "Inspect the board for corrosion, burn marks and pest residue.",
      "Test relay and capacitor on the board where serviceable.",
      "Confirm the root cause — surge, water, pest — before replacement.",
      "Verify operation after replacement with a full run test.",
    ],
    ms: [
      "Ukur voltan bekalan pada input papan.",
      "Semak output papan ke kipas, kontaktor kompressor dan injap.",
      "Periksa papan untuk kakisan, kesan terbakar dan sisa haiwan perosak.",
      "Uji relay dan kapasitor pada papan jika boleh diservis.",
      "Sahkan punca asas — lonjakan, air, perosak — sebelum penggantian.",
      "Sahkan operasi selepas penggantian dengan ujian penggunaan penuh.",
    ],
    zh: [
      "测量控制板输入的供电电压。",
      "检查控制板对风机、压缩机接触器与阀件的输出。",
      "检视板上有无锈蚀、烧痕与虫害残留。",
      "可维修的继电器与电容先单独测试。",
      "换板前确认根本原因 —— 突波、进水或虫害。",
      "更换后做完整运行测试确认正常。",
    ],
  },
  repairVsReplace: {
    en: "Boards can often be repaired at component level if the fault is a relay, capacitor or a cracked solder joint — ask before accepting a whole-board quote. Whole-board replacement is right when the processor or multiple traces are damaged. If the board is obsolete and unavailable, compare the cost of replacement against a new unit rather than accepting a used board of unknown history.",
    ms: "Papan selalunya boleh dibaiki pada peringkat komponen jika kerosakan ialah relay, kapasitor atau sambungan pateri retak — tanya sebelum menerima sebut harga seluruh papan. Penggantian seluruh papan betul apabila pemproses atau banyak jalur rosak. Jika papan usang dan tidak tersedia, bandingkan kos penggantian dengan unit baharu daripada menerima papan terpakai yang sejarahnya tidak diketahui.",
    zh: "若故障只是继电器、电容或焊点开裂，控制板往往能在元件层面修好 —— 接受整板报价前先问清楚。处理器或多条线路受损时，换整块板才正确。若板子已停产缺货，请把换板成本与换新机比较，而不是接受来源不明的二手板。",
  },
  prevention: {
    en: [
      "Install surge protection on the outdoor supply.",
      "Keep drains clear so water never reaches the electrical side.",
      "Seal cable entries against insects and lizards.",
      "Service regularly so corrosion and loose connectors are caught early.",
    ],
    ms: [
      "Pasang perlindungan lonjakan pada bekalan luaran.",
      "Pastikan saliran bersih supaya air tidak sampai ke bahagian elektrik.",
      "Tutup laluan kabel daripada serangga dan cicak.",
      "Servis secara berkala supaya kakisan dan penyambung longgar dikesan awal.",
    ],
    zh: [
      "为室外机供电加装浪涌保护。",
      "保持排水畅通，让水永远到不了电气一侧。",
      "封好进线口，防昆虫与壁虎。",
      "定期保养，及早发现锈蚀与松动的接插件。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "How long does a board replacement take?", answer: "Usually 1–2 hours once the correct board is on site. Ordering time depends on the model and is confirmed before you commit." },
      { question: "Will a new board fix everything?", answer: "Only if the board was the actual fault. If a surge, water leak or pest problem damaged it, that cause must be fixed too or the replacement will fail." },
      { question: "Can you source boards for older units?", answer: "Often yes, through parts suppliers, but availability and lead time vary. We tell you honestly if a board is no longer obtainable." },
    ],
    ms: [
      { question: "Berapa lama penggantian papan mengambil masa?", answer: "Biasanya 1–2 jam setelah papan yang betul ada di lokasi. Masa pesanan bergantung pada model dan disahkan sebelum anda komited." },
      { question: "Adakah papan baharu menyelesaikan segala-galanya?", answer: "Hanya jika papan itu punca sebenar. Jika lonjakan, kebocoran air atau masalah perosak merosakkannya, punca itu juga mesti dibaiki atau penggantian akan gagal." },
      { question: "Bolehkah anda mendapatkan papan untuk unit lama?", answer: "Selalunya boleh, melalui pembekal alat ganti, tetapi ketersediaan dan masa menunggu berbeza. Kami beritahu dengan jujur jika papan tidak lagi diperoleh." },
    ],
    zh: [
      { question: "换控制板需要多久？", answer: "正确板子到场后通常 1–2 小时。订货时间视型号而定，会在您决定前确认。" },
      { question: "换了新板就一切搞定吗？", answer: "只有在板子确实是故障点时才成立。若它是被突波、漏水或虫害弄坏的，那些原因也必须一并解决，否则新板会再坏。" },
      { question: "旧机型的板子找得到吗？", answer: "多数可以，透过零件供应商，但供应与交期不一。若板子确实已无法取得，我们会如实告知。" },
    ],
  },
};

export const remote: ProblemContent = {
  route: "remote",
  slug: "remote",
  name: { en: "Remote Not Working", ms: "Alat Kawalan Tidak Berfungsi", zh: "遥控器失灵" },
  headline: {
    en: "Remote not working? Test it in 30 seconds before calling anyone",
    ms: "Alat kawalan tidak berfungsi? Uji dalam 30 saat sebelum menghubungi sesiapa",
    zh: "遥控器失灵？先花 30 秒自测，再决定要不要叫人",
  },
  summary: {
    en: "Most 'remote not working' calls are batteries, mode confusion or a blocked receiver — all easy to check. Here is the sequence that identifies the real fault.",
    ms: "Kebanyakan panggilan 'alat kawalan tidak berfungsi' ialah bateri, kekeliruan mod atau penerima tersekat — semuanya mudah disemak. Ini urutan yang mengenal pasti kerosakan sebenar.",
    zh: "多数「遥控失灵」其实是电池、模式混乱或接收窗被挡 —— 都很好查。以下顺序能找出真正故障。",
  },
  causes: {
    en: [
      { title: "Flat batteries", body: "The single most common cause. Even 'new' batteries can be old stock. Test the IR output before assuming the unit is at fault." },
      { title: "Wrong mode or blocked signal", body: "A remote set to Heat, Fan or Timer may appear unresponsive. So may one pointed away from the receiver or used behind a curtain." },
      { title: "Dirty or blocked receiver window", body: "Dust, a sticker or furniture can block the indoor unit's IR receiver. A quick wipe often restores response." },
      { title: "Remote needs resetting", body: "Some remotes lock after a battery change or a fall. Removing the batteries for a minute and refitting them resolves it." },
      { title: "Failed remote", body: "Dropped, water-damaged or simply worn out. Testing against a known-good unit or with an IR camera confirms it." },
      { title: "Failed receiver board", body: "The unit accepts manual commands but not infrared ones. That points to the receiver, not the remote." },
    ],
    ms: [
      { title: "Bateri habis", body: "Punca paling biasa. Malah bateri 'baharu' boleh jadi stok lama. Uji keluaran IR sebelum menganggap unit yang bersalah." },
      { title: "Mod salah atau isyarat tersekat", body: "Alat kawalan yang ditetapkan kepada Panas, Kipas atau Pemasa mungkin kelihatan tidak bertindak balas. Begitu juga yang dihalakan jauh dari penerima atau digunakan di belakang langsir." },
      { title: "Tetingkap penerima kotor atau tersekat", body: "Habuk, pelekat atau perabot boleh menyekat penerima IR unit dalaman. Sapuan pantas selalunya memulihkan tindak balas." },
      { title: "Alat kawalan perlu set semula", body: "Sesetengah alat kawalan terkunci selepas pertukaran bateri atau terjatuh. Menanggalkan bateri selama seminit dan memasangnya semula menyelesaikannya." },
      { title: "Alat kawalan rosak", body: "Terjatuh, terdedah kepada air atau sekadar haus. Menguji terhadap unit yang diketahui baik atau dengan kamera IR mengesahkannya." },
      { title: "Papan penerima rosak", body: "Unit menerima arahan manual tetapi bukan inframerah. Itu menunjukkan penerima, bukan alat kawalan." },
    ],
    zh: [
      { title: "电池没电", body: "最常见的原因。「新」电池也可能是旧库存。先测红外输出，再判断是不是机器的问题。" },
      { title: "模式错误或信号被挡", body: "遥控器若停在制热、送风或定时模式，看起来就像没反应；对着别处或在窗帘后使用也一样。" },
      { title: "接收窗脏污或被挡", body: "灰尘、贴纸或家具会挡住室内机的红外接收窗。擦一擦往往就恢复正常。" },
      { title: "遥控器需要重置", body: "部分遥控器在换电池或跌落后会锁死。取出电池一分钟再装回即可解决。" },
      { title: "遥控器损坏", body: "跌落、进水或单纯老化。用已知正常的机器或红外摄像头测试即可确认。" },
      { title: "接收板故障", body: "机器接受手动指令，却不接受红外指令。这说明问题在接收板，不在遥控器。" },
    ],
  },
  selfChecks: {
    en: [
      "Point the remote at a phone camera and press a button — a purple/white flash on screen means it is transmitting.",
      "Replace the batteries with fresh ones and confirm polarity.",
      "Remove the batteries for one minute, refit and try again.",
      "Wipe the receiver window on the indoor unit and remove anything blocking it.",
      "Try the unit's manual override button if it has one.",
    ],
    ms: [
      "Halakan alat kawalan pada kamera telefon dan tekan butang — kilatan ungu/putih pada skrin bermakna ia menghantar.",
      "Ganti bateri dengan yang baharu dan sahkan kekutuban.",
      "Tanggalkan bateri selama seminit, pasang semula dan cuba lagi.",
      "Sapu tetingkap penerima pada unit dalaman dan buang apa-apa yang menyekatnya.",
      "Cuba butang override manual unit jika ada.",
    ],
    zh: [
      "把遥控器对准手机摄像头按一下 —— 屏幕上出现紫白色闪光，说明它在发射。",
      "换上全新电池，并确认正负极正确。",
      "取出电池一分钟再装回，重新尝试。",
      "擦拭室内机接收窗，移开遮挡物。",
      "若机器有强制启动键，试按一下。",
    ],
  },
  diagnostic: {
    en: [
      "Confirm the remote transmits using an IR test.",
      "Test the unit with a known-good remote or manual override.",
      "Inspect the receiver window and board.",
      "Measure receiver supply voltage.",
      "Replace or repair the faulty side only.",
    ],
    ms: [
      "Sahkan alat kawalan menghantar menggunakan ujian IR.",
      "Uji unit dengan alat kawalan yang diketahui baik atau override manual.",
      "Periksa tetingkap dan papan penerima.",
      "Ukur voltan bekalan penerima.",
      "Ganti atau baiki bahagian yang rosak sahaja.",
    ],
    zh: [
      "用红外测试确认遥控器是否在发射。",
      "用已知正常的遥控器或强制启动键测试机器。",
      "检查接收窗与接收板。",
      "测量接收板供电电压。",
      "只更换或维修真正故障的一侧。",
    ],
  },
  repairVsReplace: {
    en: "This is almost never a replacement conversation. A remote costs little to replace, and a receiver is a small board-level repair. If anything, replacing a worn universal remote with the correct model remote improves usability.",
    ms: "Ini hampir tidak pernah menjadi perbualan penggantian. Alat kawalan murah diganti, dan penerima ialah pembaikan kecil pada peringkat papan. Jika apa-apa, menggantikan alat kawalan universal yang haus dengan alat kawalan model yang betul menambah baik kegunaan.",
    zh: "这几乎从来不需要谈换机。遥控器更换成本很低，接收器也只是小规模板级维修。反而把老旧万能遥控换成对应机型原厂遥控，会更好用。",
  },
  prevention: {
    en: [
      "Keep remotes away from heat, water and direct sunlight.",
      "Use good-quality alkaline batteries and replace them yearly.",
      "Do not point the remote at the unit through glass or furniture.",
      "Keep a spare set of batteries at home.",
    ],
    ms: [
      "Jauhkan alat kawalan daripada haba, air dan cahaya matahari langsung.",
      "Gunakan bateri alkali berkualiti baik dan ganti setiap tahun.",
      "Jangan halakan alat kawalan pada unit melalui kaca atau perabot.",
      "Simpan set bateri ganti di rumah.",
    ],
    zh: [
      "遥控器远离高温、水与阳光直射。",
      "使用优质碱性电池，每年更换。",
      "不要隔着玻璃或家具操作遥控。",
      "家里常备一组备用电池。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "How do I know if the remote or the unit is broken?", answer: "Use the phone-camera test. If the remote flashes, it is transmitting — so the problem is in the unit's receiver. If it does not flash, the remote is the problem." },
      { question: "Can I use a universal remote?", answer: "Yes, if the code set covers your brand. It will usually control the basics but may not expose every function. An original remote is better if you can get one." },
      { question: "Why does the remote work only up close?", answer: "Weak batteries or a dirty receiver window. Both reduce effective range. If it persists with fresh batteries, the receiver may be degrading." },
    ],
    ms: [
      { question: "Bagaimana saya tahu alat kawalan atau unit yang rosak?", answer: "Gunakan ujian kamera telefon. Jika alat kawalan berkelip, ia menghantar — jadi masalahnya pada penerima unit. Jika tidak berkelip, alat kawalan yang bermasalah." },
      { question: "Bolehkah saya guna alat kawalan universal?", answer: "Boleh, jika set kod meliputi jenama anda. Ia biasanya mengawal fungsi asas tetapi mungkin tidak mendedahkan setiap fungsi. Alat kawalan asal lebih baik jika anda boleh mendapatkannya." },
      { question: "Mengapa alat kawalan hanya berfungsi dari dekat?", answer: "Bateri lemah atau tetingkap penerima kotor. Kedua-duanya mengurangkan julat berkesan. Jika ia berterusan dengan bateri baharu, penerima mungkin semakin lemah." },
    ],
    zh: [
      { question: "怎么知道是遥控器坏还是机器坏？", answer: "用手机摄像头测试。遥控器若闪光就是在发射，问题在机器的接收端；若不闪光，问题就在遥控器。" },
      { question: "可以用万能遥控器吗？", answer: "可以，前提是代码库涵盖您的品牌。通常能控制基本功能，但未必能开启全部功能。能取得原厂遥控更好。" },
      { question: "为什么遥控要靠近才有用？", answer: "电池偏弱或接收窗脏污，都会缩短有效距离。若换新电池仍如此，可能是接收器老化。" },
    ],
  },
};

export const switchingOff: ProblemContent = {
  route: "switchingOff",
  slug: "switching-off",
  name: { en: "Air-cond Switching Off By Itself", ms: "Aircond Terpadam Sendiri", zh: "空调自动关机" },
  headline: {
    en: "Air-cond keeps switching itself off? It is protecting something",
    ms: "Aircond kerap terpadam sendiri? Ia melindungi sesuatu",
    zh: "空调老是自动关机？它是在保护某个部件",
  },
  summary: {
    en: "Most self-shutdowns are protective: the unit is cutting out because a sensor, a pressure switch or a thermal limit has been reached. Suppressing the symptom is the wrong move.",
    ms: "Kebanyakan pemadaman sendiri bersifat perlindungan: unit memutuskan kerana sensor, suis tekanan atau had terma telah dicapai. Menekan simptom ialah langkah yang salah.",
    zh: "多数自动关机是保护机制：传感器、压力开关或温度上限被触发。压制症状是错误的处理方式。",
  },
  causes: {
    en: [
      { title: "Dirty condenser causing high-pressure cut-out", body: "The most common cause. The outdoor coil cannot reject heat, discharge pressure rises and the safety switch cuts the compressor. Cleaning the condenser usually resolves it." },
      { title: "Overheating compressor thermal trip", body: "A compressor that runs hot — from low charge, a dirty condenser or a failing fan — trips its internal protector and resets after cooling. The cycle repeats and worsens." },
      { title: "Loose wiring or a failing contactor", body: "Intermittent contact causes the unit to drop out randomly, often accompanied by a click. Heat damage at terminals is a fire risk." },
      { title: "Faulty thermistor", body: "A sensor reporting the wrong room temperature ends the cooling cycle early or triggers a fault code." },
      { title: "Timer or sleep setting", body: "Embarrassingly common: a sleep timer or weekly schedule switches the unit off at the same time every night." },
      { title: "Control board fault or fault code", body: "The board logs a fault and shuts down. Reading the blink code or the display code identifies the exact protection that tripped." },
    ],
    ms: [
      { title: "Kondenser kotor menyebabkan pemotongan tekanan tinggi", body: "Punca paling biasa. Gegelung luaran tidak dapat membuang haba, tekanan pelepasan meningkat dan suis keselamatan memutuskan kompressor. Membersihkan kondenser biasanya menyelesaikannya." },
      { title: "Trip terma kompressor terlalu panas", body: "Kompressor yang berjalan panas — akibat cas rendah, kondenser kotor atau kipas lemah — memicu pelindung dalamannya dan set semula selepas sejuk. Kitaran berulang dan bertambah teruk." },
      { title: "Pendawaian longgar atau kontaktor lemah", body: "Sentuhan berselang menyebabkan unit terputus secara rawak, sering disertai klik. Kerosakan haba pada terminal ialah risiko kebakaran." },
      { title: "Termistor rosak", body: "Sensor yang melaporkan suhu bilik salah menamatkan kitaran penyejukan lebih awal atau mencetuskan kod kerosakan." },
      { title: "Tetapan pemasa atau tidur", body: "Amat biasa: pemasa tidur atau jadual mingguan mematikan unit pada masa yang sama setiap malam." },
      { title: "Kerosakan papan kawalan atau kod kerosakan", body: "Papan merekod kerosakan dan mematikan unit. Membaca kod kelipan atau kod paparan mengenal pasti perlindungan yang tercetus." },
    ],
    zh: [
      { title: "冷凝器脏污导致高压保护跳脱", body: "最常见的原因。室外盘管无法散热，排气压力升高，安全开关切断压缩机。清洗冷凝器通常就能解决。" },
      { title: "压缩机过热保护跳脱", body: "压缩机因冷媒不足、冷凝器脏污或风扇偏弱而过热，触发内部保护器，冷却后再复位。如此循环，且越来越糟。" },
      { title: "线路松动或接触器老化", body: "接触不良会让机器随机断电，常伴随「咔」声。端子受热损坏属火灾隐患。" },
      { title: "温度传感器故障", body: "传感器报错室温，会让制冷周期提前结束或触发故障码。" },
      { title: "定时或睡眠设置", body: "这种情况意外地常见：睡眠定时或每周排程每晚在同一时间关机。" },
      { title: "控制板故障或故障码", body: "控制板记录故障并停机。读取闪灯码或显示码，就能知道是哪一项保护被触发。" },
    ],
  },
  selfChecks: {
    en: [
      "Cancel the sleep timer and any weekly schedule on the remote.",
      "Check the outdoor unit is clear of dust, leaves and stored items.",
      "Note whether it happens after a set number of minutes — that points to a thermal or pressure protection.",
      "Note the blink count or displayed error code if there is one.",
    ],
    ms: [
      "Batalkan pemasa tidur dan mana-mana jadual mingguan pada alat kawalan.",
      "Semak unit luaran bersih daripada habuk, daun dan barang simpanan.",
      "Catat sama ada ia berlaku selepas bilangan minit tertentu — itu menunjukkan perlindungan terma atau tekanan.",
      "Catat bilangan kelipan atau kod ralat yang dipaparkan jika ada.",
    ],
    zh: [
      "先取消遥控器上的睡眠定时与每周排程。",
      "确认室外机周围没有灰尘、落叶与堆放物。",
      "记录是否在固定分钟数后关机 —— 这指向温度或压力保护。",
      "若有闪灯次数或错误代码，请一并记录。",
    ],
  },
  diagnostic: {
    en: [
      "Read and interpret the fault or blink code.",
      "Measure discharge pressure and condenser condition.",
      "Check compressor current and temperature.",
      "Inspect contactor and terminal tightness.",
      "Verify thermistor readings against actual temperature.",
      "Confirm the protection resets only after the underlying cause is fixed.",
    ],
    ms: [
      "Baca dan tafsir kod kerosakan atau kelipan.",
      "Ukur tekanan pelepasan dan keadaan kondenser.",
      "Semak arus dan suhu kompressor.",
      "Periksa kontaktor dan ketatnya terminal.",
      "Sahkan bacaan termistor berbanding suhu sebenar.",
      "Sahkan perlindungan hanya set semula selepas punca asas dibaiki.",
    ],
    zh: [
      "读取并解读故障码或闪灯码。",
      "测量排气压力与冷凝器状况。",
      "检查压缩机电流与温度。",
      "检查接触器与端子紧固度。",
      "核对温度传感器读数与实际温度。",
      "确认根本原因解决后保护才会复位。",
    ],
  },
  repairVsReplace: {
    en: "A cleaning, a contactor or a sensor fixes the majority. If the compressor's internal protector is tripping because the compressor itself is worn, replacement of the unit usually becomes the better option — a compressor that trips repeatedly is already damaged.",
    ms: "Cucian, kontaktor atau sensor menyelesaikan majoriti. Jika pelindung dalaman kompressor tercetus kerana kompressor itu sendiri haus, penggantian unit biasanya menjadi pilihan lebih baik — kompressor yang kerap trip sudahpun rosak.",
    zh: "清洗、换接触器或传感器可解决大多数情况。若压缩机内部保护器跳脱是因为压缩机本体磨损，换机通常更合适 —— 反复跳脱的压缩机其实已经受损。",
  },
  prevention: {
    en: [
      "Keep the condenser clean — this prevents most high-pressure trips.",
      "Never run on low refrigerant.",
      "Have terminals checked at every service.",
      "Learn how to cancel the sleep timer — it accounts for a surprising number of call-outs.",
    ],
    ms: [
      "Pastikan kondenser bersih — ini mencegah kebanyakan trip tekanan tinggi.",
      "Jangan sekali-kali beroperasi dengan refrigeran rendah.",
      "Pastikan terminal diperiksa pada setiap servis.",
      "Pelajari cara membatalkan pemasa tidur — ia menyumbang jumlah panggilan yang mengejutkan.",
    ],
    zh: [
      "保持冷凝器清洁 —— 可预防多数高压跳脱。",
      "绝不在冷媒不足状态下运行。",
      "每次保养都要检查端子。",
      "学会取消睡眠定时 —— 它造成的报修数量出乎意料地多。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Why does it switch off after about 10 minutes?", answer: "That pattern strongly suggests a protection trip — usually high pressure from a dirty condenser, or a thermal trip from a hot compressor. It needs measuring, not guessing." },
      { question: "Is it safe to keep resetting it?", answer: "No. Repeated resets push a damaged component harder. Find the cause first." },
      { question: "Could it be the electricity supply?", answer: "Yes — a voltage drop or an overloaded circuit can cause the unit to cut out. If other appliances also misbehave, have the supply checked by an electrician." },
    ],
    ms: [
      { question: "Mengapa ia terpadam selepas kira-kira 10 minit?", answer: "Corak itu sangat menunjukkan trip perlindungan — biasanya tekanan tinggi daripada kondenser kotor, atau trip terma daripada kompressor panas. Ia perlu diukur, bukan diteka." },
      { question: "Adakah selamat untuk terus set semula?", answer: "Tidak. Set semula berulang menekan komponen yang sudah rosak dengan lebih kuat. Cari puncanya dahulu." },
      { question: "Mungkinkah ia berkaitan bekalan elektrik?", answer: "Ya — penurunan voltan atau litar terlebih beban boleh menyebabkan unit terputus. Jika perkakas lain juga bermasalah, dapatkan pemeriksaan bekalan oleh juruelektrik." },
    ],
    zh: [
      { question: "为什么大约 10 分钟后就关机？", answer: "这种规律高度指向保护跳脱 —— 通常是冷凝器脏污造成高压，或压缩机过热造成温度保护。需要测量，而不是猜。" },
      { question: "一直复位安全吗？", answer: "不安全。反复复位会让已受损的部件承受更大压力。应先找出原因。" },
      { question: "会是供电问题吗？", answer: "有可能 —— 电压下降或回路过载都会让机器断电。若其他电器也异常，请找电工检查供电。" },
    ],
  },
};

export const tripping: ProblemContent = {
  route: "tripping",
  slug: "tripping",
  name: { en: "Air-cond Tripping Electricity", ms: "Aircond Trip Elektrik", zh: "空调跳电" },
  headline: {
    en: "Air-cond tripping the breaker: why you must not just reset it",
    ms: "Aircond menyebabkan pemutus trip: mengapa anda tidak boleh hanya set semula",
    zh: "空调一开就跳闸：为什么不能只是复位了事",
  },
  summary: {
    en: "A breaker that trips is doing its job — it is stopping a fault from becoming a fire. Repeated resets are the dangerous response, not the fix.",
    ms: "Pemutus yang trip sedang menjalankan tugasnya — ia menghalang kerosakan daripada menjadi kebakaran. Set semula berulang ialah tindak balas berbahaya, bukan penyelesaian.",
    zh: "断路器跳闸是在履行职责 —— 阻止故障演变成火灾。反复复位才是危险的做法，而不是解决办法。",
  },
  causes: {
    en: [
      { title: "Earth leakage from moisture or damaged insulation", body: "The most serious cause. Water in the unit or worn insulation sends current to earth and the ELCB trips. This is exactly the fault the breaker exists to catch." },
      { title: "Short circuit in wiring or the compressor", body: "A short draws huge current and trips the MCB instantly. It must be located by insulation testing, never by trial and error." },
      { title: "Overloaded circuit", body: "The air-cond may share a circuit with a water heater or other heavy load. The total draw exceeds the breaker rating even though the unit itself is healthy." },
      { title: "Failing compressor drawing high current", body: "A worn compressor can draw far above its rated current, especially as it heats up. Current measurement confirms it." },
      { title: "Loose terminal causing arcing", body: "A loose connection arcs, heats and eventually trips — or starts a fire. Scorch marks at the terminal are the tell." },
      { title: "Faulty breaker or ELCB", body: "Occasionally the protective device itself is over-sensitive or worn. That is the last thing to suspect, not the first." },
    ],
    ms: [
      { title: "Kebocoran bumi daripada kelembapan atau penebat rosak", body: "Punca paling serius. Air dalam unit atau penebat haus menghantar arus ke bumi dan ELCB trip. Inilah tepat kerosakan yang pemutus wujud untuk menangkapnya." },
      { title: "Litar pintas dalam pendawaian atau kompressor", body: "Litar pintas menarik arus besar dan trip MCB serta-merta. Ia mesti dicari melalui ujian penebatan, bukan cuba-cuba." },
      { title: "Litar terlebih beban", body: "Aircond mungkin berkongsi litar dengan pemanas air atau beban berat lain. Jumlah tarikan melebihi kadaran pemutus walaupun unit itu sendiri sihat." },
      { title: "Kompressor lemah menarik arus tinggi", body: "Kompressor haus boleh menarik jauh melebihi arus kadaran, terutamanya apabila ia panas. Pengukuran arus mengesahkannya." },
      { title: "Terminal longgar menyebabkan arka", body: "Sambungan longgar berarka, panas dan akhirnya trip — atau mencetuskan kebakaran. Kesan hangus pada terminal ialah petandanya." },
      { title: "Pemutus atau ELCB rosak", body: "Kadang-kadang peranti pelindung itu sendiri terlalu sensitif atau haus. Itu perkara terakhir untuk disyaki, bukan yang pertama." },
    ],
    zh: [
      { title: "潮湿或绝缘破损导致漏电", body: "最严重的原因。机内进水或绝缘老化会把电流导向大地，漏电断路器跳闸。这正是断路器存在的目的。" },
      { title: "线路或压缩机短路", body: "短路会产生巨大电流，微型断路器瞬间跳闸。必须用绝缘测试找出位置，绝不能靠反复试。" },
      { title: "回路过载", body: "空调可能与热水器或其他大功率设备共用回路，总电流超过断路器额定值，即使机器本身没有问题。" },
      { title: "压缩机老化电流过高", body: "磨损的压缩机，尤其在升温后，电流可能远超额定值。测量电流即可确认。" },
      { title: "端子松动打火", body: "接触不良会打弧、发热，最终跳闸 —— 或者引发火灾。端子处的焦痕就是证据。" },
      { title: "断路器或漏电开关故障", body: "偶尔是保护装置本身过于灵敏或老化。这是最后才该怀疑的，而不是第一个。" },
    ],
  },
  selfChecks: {
    en: [
      "Reset the breaker once. If it trips again, stop.",
      "Unplug or switch off other appliances on the same circuit and test.",
      "Check for water around the indoor unit or the outdoor isolator.",
      "Do not tape the breaker on, and do not reset it repeatedly.",
    ],
    ms: [
      "Set semula pemutus sekali. Jika ia trip lagi, berhenti.",
      "Cabut atau matikan perkakas lain pada litar yang sama dan uji.",
      "Periksa air di sekeliling unit dalaman atau pengasing luaran.",
      "Jangan lekatkan pemutus dan jangan set semula berulang kali.",
    ],
    zh: [
      "复位一次。若再次跳闸，请停止。",
      "断开同一回路上的其他电器后测试。",
      "检查室内机或室外隔离开关周围是否有水。",
      "不要把断路器强制固定，也不要反复复位。",
    ],
  },
  diagnostic: {
    en: [
      "Insulation resistance test on the unit and wiring.",
      "Measure running and starting current against nameplate rating.",
      "Check earth continuity and ELCB operation.",
      "Inspect terminals for heat and arcing damage.",
      "Confirm circuit loading and breaker rating.",
      "Repair the fault before restoring supply.",
    ],
    ms: [
      "Ujian rintangan penebatan pada unit dan pendawaian.",
      "Ukur arus berjalan dan arus mula berbanding kadaran plat nama.",
      "Semak kesinambungan bumi dan operasi ELCB.",
      "Periksa terminal untuk kerosakan haba dan arka.",
      "Sahkan beban litar dan kadaran pemutus.",
      "Baiki kerosakan sebelum memulihkan bekalan.",
    ],
    zh: [
      "对机器与线路做绝缘电阻测试。",
      "对照铭牌额定值测量运行电流与启动电流。",
      "检查接地连续性与漏电断路器动作。",
      "检视端子受热与打火损坏情况。",
      "确认回路负荷与断路器额定值。",
      "修复故障后才恢复供电。",
    ],
  },
  repairVsReplace: {
    en: "Most tripping faults are repairable: insulation repair, a terminal re-termination, a compressor capacitor. If the compressor is shorted to earth, the repair cost usually exceeds the value of an older unit, and replacement becomes the sensible answer. Either way, the fault must be located before anything is energised again.",
    ms: "Kebanyakan kerosakan trip boleh dibaiki: pembaikan penebatan, penyambungan semula terminal, kapasitor kompressor. Jika kompressor terpintas ke bumi, kos pembaikan biasanya melebihi nilai unit lama, dan penggantian menjadi jawapan wajar. Apa pun, kerosakan mesti dicari sebelum apa-apa dihidupkan semula.",
    zh: "多数跳闸故障都能修：绝缘修复、端子重接、压缩机电容。若压缩机对地短路，维修费通常超过老机器本身价值，换机才是合理答案。无论如何，在重新送电前必须先找出故障点。",
  },
  prevention: {
    en: [
      "Give the air-cond its own circuit where possible.",
      "Keep water away from the electrical side — fix leaks promptly.",
      "Have terminals checked during servicing.",
      "Install a surge protector and confirm the ELCB is working.",
    ],
    ms: [
      "Berikan aircond litar sendiri jika boleh.",
      "Jauhkan air daripada bahagian elektrik — baiki kebocoran segera.",
      "Pastikan terminal diperiksa semasa servis.",
      "Pasang pelindung lonjakan dan sahkan ELCB berfungsi.",
    ],
    zh: [
      "尽可能让空调用独立回路。",
      "让水远离电气一侧 —— 漏水要及时修。",
      "保养时检查端子。",
      "加装浪涌保护器，并确认漏电断路器正常动作。",
    ],
  },
  safety: {
    en: "A breaker that keeps tripping is a warning, not an inconvenience. Never bypass it, never replace it with a larger rating, and never reset it repeatedly. If you smell burning or see scorch marks, switch off at the main and call a technician immediately.",
    ms: "Pemutus yang kerap trip ialah amaran, bukan gangguan. Jangan sekali-kali memintasnya, jangan gantikannya dengan kadaran lebih besar, dan jangan set semula berulang kali. Jika anda terhidu bau terbakar atau melihat kesan hangus, matikan pada suis utama dan hubungi juruteknik segera.",
    zh: "反复跳闸的断路器是警讯，不是麻烦。绝不要绕过它、绝不要换成更大额定值、绝不反复复位。若闻到焦味或看到烧痕，请关闭总开关并立即联络技师。",
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Is it dangerous if my air-cond trips the breaker?", answer: "Yes, potentially. Tripping usually means earth leakage or a short — both fire and shock risks. Treat it as urgent." },
      { question: "Can I use a bigger breaker to stop the tripping?", answer: "Absolutely not. A larger breaker lets a fault draw more current before it trips, which increases fire risk. The fault must be fixed, not hidden." },
      { question: "Why does it only trip sometimes?", answer: "Intermittent tripping often follows moisture or heat — it happens on humid days or after long runs. That pattern points to insulation that is degrading, which will only get worse." },
    ],
    ms: [
      { question: "Adakah berbahaya jika aircond saya trip pemutus?", answer: "Ya, berpotensi. Trip biasanya bermakna kebocoran bumi atau litar pintas — kedua-duanya risiko kebakaran dan kejutan elektrik. Anggap ia kecemasan." },
      { question: "Bolehkah saya guna pemutus lebih besar untuk menghentikan trip?", answer: "Sama sekali tidak. Pemutus lebih besar membiarkan kerosakan menarik lebih banyak arus sebelum trip, meningkatkan risiko kebakaran. Kerosakan mesti dibaiki, bukan disembunyikan." },
      { question: "Mengapa ia hanya trip kadang-kadang?", answer: "Trip berselang sering mengikut kelembapan atau haba — ia berlaku pada hari lembap atau selepas penggunaan panjang. Corak itu menunjukkan penebatan yang merosot, yang hanya akan bertambah teruk." },
    ],
    zh: [
      { question: "空调跳闸危险吗？", answer: "有可能。跳闸通常意味着漏电或短路 —— 两者都是火灾与触电风险。应视为紧急情况。" },
      { question: "换成更大的断路器就不跳了吗？", answer: "绝对不行。更大的断路器会让故障在跳闸前通过更多电流，反而增加火灾风险。必须修好故障，而不是把它藏起来。" },
      { question: "为什么只是偶尔跳闸？", answer: "间歇性跳闸常跟湿度或温度有关 —— 潮湿天或长时间运行后发生。这种规律指向正在劣化的绝缘，只会越来越严重。" },
    ],
  },
};
