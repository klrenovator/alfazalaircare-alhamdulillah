import type { ProblemContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Problems 21–27: cools then warm · burning smell · will not switch off
   swing flap · fan speed stuck · noisy outdoor unit · one room not cooling
   ──────────────────────────────────────────────────────────────────────────── */

export const coolsThenWarm: ProblemContent = {
  route: "coolsThenWarm",
  slug: "cools-then-warm",
  name: { en: "Cools Then Warms Up", ms: "Sejuk Kemudian Panas", zh: "先冷后热" },
  headline: {
    en: "Cold for twenty minutes, then warm — the cooling that walks away",
    ms: "Sejuk dua puluh minit, kemudian panas — kesejukan yang beransur hilang",
    zh: "冷二十分钟、然后就变热 —— 冷气自己走掉了",
  },
  summary: {
    en: "A unit that cools and then stops cooling is not the same fault as one that never cools. The pattern tells you whether the compressor is dropping out, the coil is icing, or the room is simply winning.",
    ms: "Unit yang menyejuk kemudian berhenti menyejuk bukan kerosakan yang sama seperti unit yang tidak pernah sejuk. Coraknya memberitahu sama ada kompressor berhenti, gegelung berais, atau bilik yang menang.",
    zh: "「先冷后热」和「从来不冷」不是同一个故障。看节奏就知道：是压缩机掉线、盘管结冰，还是房间赢了你。",
  },
  causes: {
    en: [
      { title: "Coil icing then thawing", body: "The coil cools well, then ices over until airflow stops, then the ice melts and the cycle repeats. Low charge or restricted airflow causes it, and the wash alone will not." },
      { title: "Compressor tripping on protection", body: "It runs until the overload or low-pressure switch opens, waits, and restarts. Each cycle gets shorter as the unit heat-soaks." },
      { title: "Thermostat reaching setpoint and staying there", body: "On a hot afternoon a setpoint of 16 °C with a marginal unit means long runs and no rest; a well-sized unit on 24 °C may simply be doing its job correctly." },
      { title: "Outdoor unit overheating", body: "A condenser boxed in by a wall, a plastic cover left on, or a coil packed with lint stops rejecting heat after half an hour of running." },
      { title: "Room load exceeding the unit after midday", body: "West glass, an uninsulated roof or a door that is opened all afternoon adds load the unit cannot hold. Night comfort and afternoon discomfort is the signature." },
    ],
    ms: [
      { title: "Gegelung berais kemudian mencair", body: "Gegelung menyejuk dengan baik, kemudian berais sehingga aliran udara berhenti, kemudian ais mencair dan kitaran berulang. Cas rendah atau aliran terhad puncanya, dan cucian sahaja tidak menyelesaikannya." },
      { title: "Kompressor trip pada perlindungan", body: "Ia berjalan sehingga beban lebih atau suis tekanan rendah terbuka, menunggu, dan bermula semula. Setiap kitaran menjadi lebih pendek apabila unit semakin panas." },
      { title: "Termostat mencapai sasaran dan kekal di situ", body: "Pada petang panas, sasaran 16 °C dengan unit marginal bermakna berjalan panjang tanpa rehat; unit bersaiz baik pada 24 °C mungkin hanya menjalankan tugasnya dengan betul." },
      { title: "Unit luar terlampau panas", body: "Kondenser yang terkepung dinding, penutup plastik yang tertinggal, atau gegelung penuh serat berhenti membuang haba selepas setengah jam berjalan." },
      { title: "Beban bilik melebihi unit selepas tengah hari", body: "Kaca barat, bumbung tanpa penebat atau pintu yang dibuka sepanjang petang menambah beban yang unit tidak dapat tahan. Selesa malam, tidak selesa petang ialah tandanya." },
    ],
    zh: [
      { title: "盘管先结冰再化冰", body: "盘管一开始很冷，接着结冰到风都出不来，冰化掉之后又重复。原因是冷媒不足或风量受限，单靠清洗治不了。" },
      { title: "压缩机保护跳停", body: "它一直跑到过载或低压开关断开，等一会儿又启动。机器越热，每个循环就越短。" },
      { title: "其实是到了设定温度在待机", body: "炎热的下午、匹数勉强、设定 16 °C，那就是长时间运行没有休息；而匹数合适的机器设在 24 °C，可能只是正确地工作。" },
      { title: "室外机过热", body: "冷凝器被墙围住、塑料罩忘了拿掉、或者翅片塞满棉絮，跑半小时就散不出热。" },
      { title: "午后房间负荷超过机器", body: "西晒玻璃、没保温的屋顶、整个下午开着的门，都会加上机器扛不住的负荷。晚上舒服、下午难受，就是它的签名。" },
    ],
  },
  selfChecks: {
    en: [
      "Time it: how many minutes of cold, how many of warm?",
      "Look for ice on the indoor coil through the louvre, or frost on the small pipe.",
      "Check the outdoor unit is not covered or boxed in, and that its fan is turning.",
    ],
    ms: [
      "Masa ia: berapa minit sejuk, berapa minit panas?",
      "Cari ais pada gegelung dalaman melalui louvre, atau fros pada paip kecil.",
      "Pastikan unit luar tidak bertutup atau terkepung, dan kipasnya berputar.",
    ],
    zh: [
      "掐表：冷几分钟、热几分钟？",
      "从出风口看室内盘管有没有结冰，细铜管有没有结霜。",
      "确认室外机没被罩住、没被围死，风机也在转。",
    ],
  },
  diagnostic: {
    en: [
      "Measure pressures cold and after twenty minutes of running.",
      "Check superheat to confirm whether the charge is actually low.",
      "Observe the coil for icing and confirm airflow against the filter and blower.",
      "Record compressor current and compare it to the nameplate.",
    ],
    ms: [
      "Ukur tekanan semasa sejuk dan selepas dua puluh minit berjalan.",
      "Semak haba lampau untuk mengesahkan sama ada cas benar-benar rendah.",
      "Perhatikan gegelung untuk ais dan sahkan aliran udara berbanding penapis dan blower.",
      "Rekod arus kompressor dan bandingkan dengan plat nama.",
    ],
    zh: [
      "冷机时测一次压力，运行二十分钟后再测一次。",
      "用过热度过热判断冷媒是不是真的不足。",
      "观察盘管结冰，并把风量跟滤网、风轮状况对上。",
      "记录压缩机电流，跟铭牌比对。",
    ],
  },
  repairVsReplace: {
    en: "If charge or airflow is the cause, this is an ordinary repair and the unit will behave again. If the compressor is tripping because it is drawing current beyond its rating, repair rarely lasts — that is the case where replacement is the better use of the money, and we will show you the readings rather than just say so.",
    ms: "Jika cas atau aliran udara puncanya, ini pembaikan biasa dan unit akan berkelakuan baik semula. Jika kompressor trip kerana menarik arus melebihi kadarnya, pembaikan jarang bertahan — itulah kes di mana penggantian lebih wajar, dan kami akan tunjukkan bacaan, bukan sekadar berkata.",
    zh: "如果是冷媒量或风量的问题，这就是普通修理，机器会恢复正常。如果压缩机是因为电流超过额定值而跳停，修了通常撑不久 —— 那种情况换机更值，而且我们会把读数给您看，不是只说一句话。",
  },
  prevention: {
    en: [
      "Watch for ice and stop using the unit if you see it.",
      "Keep the outdoor coil clear, including any cover left on it.",
      "Book a service before the hot season, not during it.",
    ],
    ms: [
      "Perhatikan ais dan hentikan penggunaan jika anda nampaknya.",
      "Jaga gegelung luar lapang, termasuk sebarang penutup yang tertinggal.",
      "Tempah servis sebelum musim panas, bukan semasa.",
    ],
    zh: [
      "注意结冰，看到了就停用。",
      "室外盘管保持通畅，包括别把罩子留在上面。",
      "在热季之前保养，不要等热季到了才约。",
    ],
  },
  primaryService: "servicing",
  faqs: {
    en: [
      { question: "Why does it work at night and fail at 3pm?", answer: "Because the room load peaks in the afternoon while the unit's ability to reject heat drops in the same hours. It points to a marginal system rather than a dead one." },
      { question: "Is ice on the coil an emergency?", answer: "Not an emergency, but stop using it: running an iced coil can slug the compressor with liquid refrigerant, which is how a repairable fault becomes an expensive one." },
      { question: "Will a gas top-up fix it?", answer: "Only if the charge is genuinely low and the leak is found. A top-up on a sealed system that is not leaking is money spent on nothing." },
    ],
    ms: [
      { question: "Mengapa ia berfungsi pada malam tetapi gagal pada 3 petang?", answer: "Kerana beban bilik memuncak pada petang sementara keupayaan unit membuang haba menurun pada jam yang sama. Ia menunjuk kepada sistem marginal, bukan mati." },
      { question: "Ais pada gegelung kecemasan ke?", answer: "Bukan kecemasan, tetapi hentikan penggunaan: menjalankan gegelung berais boleh menolak refrigeran cecair ke kompressor, dan itu menjadikan kerosakan yang boleh dibaiki menjadi mahal." },
      { question: "Adakah tambah gas menyelesaikannya?", answer: "Hanya jika cas benar-benar rendah dan kebocoran dijumpai. Tambahan pada sistem tertutup yang tidak bocor ialah wang terbuang." },
    ],
    zh: [
      { question: "为什么晚上行、下午三点不行？", answer: "因为房间负荷在下午冲顶，而机器散热能力恰好在同一时段下降。这指向「勉强够用」的系统，不是坏掉的系统。" },
      { question: "盘管结冰要不要紧？", answer: "不算紧急，但要停用：带着冰跑会把液态冷媒打进压缩机，本来能修的故障就变贵了。" },
      { question: "加冷媒能治好吗？", answer: "只有冷媒量确实偏低、并且找到漏点才行。没漏的密闭系统加气，就是白花钱。" },
    ],
  },
};

export const burningSmell: ProblemContent = {
  route: "burningSmell",
  slug: "burning-smell",
  name: { en: "Burning Smell From Air-cond", ms: "Bau Terbakar Dari Aircond", zh: "空调有烧焦味" },
  headline: {
    en: "A burning smell is the one fault you switch off first and diagnose second",
    ms: "Bau terbakar ialah kerosakan yang dimatikan dahulu, didiagnosis kemudian",
    zh: "闻到烧焦味，先断电，再查原因",
  },
  summary: {
    en: "Plastic, dust and electrical insulation all smell different when hot. Whichever it is, the unit should be off at the breaker until someone has looked inside — a smell is cheaper to fix than a fire.",
    ms: "Plastik, habuk dan penebat elektrik semuanya berbeza baunya apabila panas. Apa pun puncanya, unit patut dimatikan pada pemutus sehingga seseorang melihat ke dalam — bau lebih murah dibaiki daripada kebakaran.",
    zh: "塑料、灰尘、电线绝缘，受热时的味道各不相同。无论是哪一种，都该先断总闸，等有人看过内部再说 —— 修味道永远比救火便宜。",
  },
  causes: {
    en: [
      { title: "Dust burning on the heater or coil", body: "The mildest version: a layer of dust on the coil or the heating element of a unit with a heat function cooks off over the first minutes. It smells like a hair dryer on first use." },
      { title: "Fan motor winding overheating", body: "A motor with a failing bearing or a wrong capacitor draws more current, gets hot, and its varnish smells sharp and chemical. Stop using it — this is the one that starts fires." },
      { title: "Loose terminal or burnt wire", body: "A screw terminal that was never tight enough carbonises over months. You will find a brown or black mark at the connector and a plastic smell rather than dust." },
      { title: "Capacitor failing hot", body: "A bulging capacitor under the outdoor cover smells of hot plastic and often leaves a sticky residue. Cheap to replace, dangerous to ignore." },
      { title: "Rodent damage to wiring", body: "Chewed insulation in the ceiling or the outdoor conduit produces a smell and an intermittent trip. It is common in shop rows and older terraces." },
    ],
    ms: [
      { title: "Habuk terbakar pada pemanas atau gegelung", body: "Versi paling ringan: lapisan habuk pada gegelung atau elemen pemanas unit berfungsi haba dimasak dalam beberapa minit pertama. Baunya seperti pengering rambut kali pertama digunakan." },
      { title: "Belitan motor kipas terlampau panas", body: "Motor dengan galas gagal atau kapasitor salah menarik arus lebih, menjadi panas, dan warnisnya berbau tajam dan kimia. Hentikan penggunaan — inilah yang memulakan kebakaran." },
      { title: "Terminal longgar atau wayar terbakar", body: "Terminal skru yang tidak cukup ketat menjadi hangus dalam beberapa bulan. Anda akan jumpa kesan perang atau hitam pada penyambung dan bau plastik, bukan habuk." },
      { title: "Kapasitor gagal panas", body: "Kapasitor kembung di bawah penutup luar berbau plastik panas dan sering meninggalkan sisa melekit. Murah diganti, bahaya diabaikan." },
      { title: "Kerosakan wayar oleh tikus", body: "Penebat digigit di siling atau konduit luar menghasilkan bau dan trip berselang. Biasa di deretan kedai dan teres lama." },
    ],
    zh: [
      { title: "灰尘在盘管或加热件上被烤", body: "最轻的一种：带制热功能的机器，盘管或加热元件上那层灰，头几分钟就被烤掉。味道像第一次用吹风机。" },
      { title: "风机马达绕组过热", body: "轴承坏了或电容配错的马达，电流更大、温度更高，漆包线的味道又尖又冲。立刻停用 —— 这一种会引发火灾。" },
      { title: "端子松了或者线烧了", body: "没锁紧的螺丝端子，几个月就碳化。接头处会出现褐色或黑色的痕迹，闻起来是塑料味，不是灰尘味。" },
      { title: "电容过热失效", body: "室外机罩里的鼓包电容，闻着是热塑料味，还常留有黏黏的残渍。换起来便宜，放着才危险。" },
      { title: "线路被老鼠咬坏", body: "吊顶或室外线管里的绝缘被咬，会有味道，也会间歇跳闸。店铺排屋和老排屋很常见。" },
    ],
  },
  selfChecks: {
    en: [
      "Switch off at the breaker now, not just the remote.",
      "Smell where it is strongest: indoor louvre, outdoor cover, or the wall between them.",
      "Look at the plug and isolator for browning or a hot plastic smell before re-energising.",
    ],
    ms: [
      "Matikan pada pemutus sekarang, bukan hanya alat kawalan.",
      "Hidu di tempat paling kuat: louvre dalaman, penutup luar, atau dinding di antaranya.",
      "Periksa palam dan isolator untuk keperangan atau bau plastik panas sebelum menghidupkan semula.",
    ],
    zh: [
      "现在就去断总闸，不只是关遥控器。",
      "闻最浓的地方：室内出风口、室外机罩，还是两者之间的墙上。",
      "重新送电之前，先看插头和隔离开关有没有发褐、有没有热塑料味。",
    ],
  },
  diagnostic: {
    en: [
      "Inspect terminals, contactor and capacitor for heat marks before energising.",
      "Check motor current and winding resistance against the rating.",
      "Look for rodent damage along the conduit and in the ceiling void.",
      "Confirm the unit is clean enough that dust is not the source of the smell.",
    ],
    ms: [
      "Periksa terminal, kontaktor dan kapasitor untuk kesan haba sebelum memberi tenaga.",
      "Semak arus motor dan rintangan belitan berbanding kadar.",
      "Cari kerosakan tikus di sepanjang konduit dan dalam ruang siling.",
      "Sahkan unit cukup bersih supaya habuk bukan punca bau.",
    ],
    zh: [
      "送电之前先查端子、接触器和电容有没有过热痕迹。",
      "测马达电流和绕组电阻，跟额定值比。",
      "沿线管和吊顶空腔找老鼠咬过的痕迹。",
      "确认机器够干净，排除灰尘这个来源。",
    ],
  },
  repairVsReplace: {
    en: "Dust burn-off and a capacitor are small repairs. A burnt terminal block or a damaged cable is a repair with real labour but no reason to replace the machine. A motor that has cooked its winding, or a board with heat damage, is priced against a new unit — but only after the fire risk has been removed, which comes first every time.",
    ms: "Habuk terbakar dan kapasitor ialah pembaikan kecil. Blok terminal terbakar atau kabel rosak ialah pembaikan dengan buruh sebenar tetapi bukan sebab untuk mengganti mesin. Motor yang memasak belitannya, atau papan dengan kerosakan haba, dinilai berbanding unit baharu — tetapi hanya selepas risiko kebakaran dibuang, dan itu sentiasa dahulu.",
    zh: "灰尘烤掉、电容坏了，都是小修。端子排烧了、电缆伤了，工钱有，但没有换机的理由。马达绕组烧熟、或者主板有热损伤，才会跟新机比价 —— 而且永远先把火灾风险排除掉，这一步在最前。",
  },
  safety: {
    en: "Treat any burning smell as an electrical fault until proven otherwise. Do not open the outdoor unit's electrical cover yourself, and do not reset a breaker that trips again — that is how a small fault becomes a fire.",
    ms: "Anggap mana-mana bau terbakar sebagai kerosakan elektrik sehingga terbukti sebaliknya. Jangan buka penutup elektrik unit luar sendiri, dan jangan reset pemutus yang terpelantik semula — begitulah kerosakan kecil menjadi kebakaran.",
    zh: "任何烧焦味，在证明不是电气故障之前都当电气故障处理。不要自己打开室外机的电气罩，也不要反复复位已经跳闸的断路器 —— 小故障就是这样变成火灾的。",
  },
  prevention: {
    en: [
      "Switch off at the breaker whenever the smell appears, without exception.",
      "Have terminals checked at every service, not only when something fails.",
      "Keep the outdoor cover and conduit closed so rodents stay out.",
    ],
    ms: [
      "Matikan pada pemutus setiap kali bau muncul, tanpa pengecualian.",
      "Periksa terminal pada setiap servis, bukan hanya apabila sesuatu gagal.",
      "Tutup penutup luar dan konduit supaya tikus tidak masuk.",
    ],
    zh: [
      "只要闻到味道就断总闸，没有例外。",
      "每次保养都检查端子，不要等出事才看。",
      "室外机罩和线管要封好，别给老鼠留门。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "It only smells for a minute when it starts. Is that fine?", answer: "If it is a unit with a heater and the smell fades, it is usually dust burning off. If the smell is sharp or chemical and returns every time, it is not dust — stop using it." },
      { question: "Can I use the unit until the technician comes?", answer: "Not if the smell is electrical. Dust smells fade; insulation and motor smells get worse with every start, and the risk sits in the ceiling while you sleep." },
      { question: "What does a repair like this cost?", answer: "A capacitor or a terminal is a small bill; a motor or a wiring run is larger. We inspect first, quote before touching anything, and never fit a part to \"see if it helps\"." },
    ],
    ms: [
      { question: "Ia hanya berbau seminit ketika mula. Boleh tahan?", answer: "Jika unit ada pemanas dan baunya hilang, biasanya habuk terbakar. Jika baunya tajam atau kimia dan berulang setiap kali, itu bukan habuk — hentikan penggunaan." },
      { question: "Boleh guna sehingga juruteknik datang?", answer: "Tidak jika baunya elektrik. Bau habuk hilang; bau penebat dan motor menjadi lebih teruk setiap kali dihidupkan, dan risikonya berada di siling semasa anda tidur." },
      { question: "Berapa kos pembaikan begini?", answer: "Kapasitor atau terminal bil kecil; motor atau laluan wayar lebih besar. Kami periksa dahulu, sebut sebelum menyentuh apa-apa, dan tidak memasang alat ganti untuk \"melihat sama ada ia membantu\"." },
    ],
    zh: [
      { question: "只有开机那一分钟有味道，要紧吗？", answer: "带制热功能的机器，味道很快散掉，通常是灰尘被烤。如果味道又尖又冲、每次都回来，那就不是灰 —— 停用。" },
      { question: "技师来之前还能用吗？", answer: "电气味就不能。灰尘味会散，绝缘和马达的味道每启动一次就更重，而风险就悬在您睡觉时头顶的吊顶里。" },
      { question: "这种修起来多少钱？", answer: "电容或端子是小单；马达或整段线路就大一些。我们先检查、动手前先报价，绝不「先装上试试看」。" },
    ],
  },
};

export const wontTurnOff: ProblemContent = {
  route: "wontTurnOff",
  slug: "wont-turn-off",
  name: { en: "Air-cond Will Not Switch Off", ms: "Aircond Tidak Boleh Dimatikan", zh: "空调关不掉" },
  headline: {
    en: "It keeps running after you press off — and the bill keeps running with it",
    ms: "Ia terus berjalan selepas anda tekan mati — dan bil terus berjalan bersamanya",
    zh: "按了关机它还在跑 —— 电表也一起跑",
  },
  summary: {
    en: "A unit that will not stop is usually a stuck relay on the board or a signal the board is not receiving. It is rarely the remote, and it is always worth fixing before a month of continuous running.",
    ms: "Unit yang tidak mahu berhenti biasanya geganti tersangkut pada papan atau isyarat yang tidak diterima papan. Ia jarang alat kawalan, dan sentiasa wajar dibaiki sebelum sebulan berjalan berterusan.",
    zh: "关不掉的机器，通常是主板上的继电器黏住了，或者主板收不到信号。很少是遥控器的问题，而且绝对值得在「连续跑一个月」之前修掉。",
  },
  causes: {
    en: [
      { title: "Welded relay contact on the board", body: "The relay that switches the compressor can weld shut after years of arcing. The board thinks it has switched off, but the contact stays closed." },
      { title: "Remote signal not reaching the unit", body: "Flat batteries, a wrong mode lock or a receiver board that has failed all produce the same thing: you press off, nothing happens, and the unit keeps its last command." },
      { title: "Auto mode with a badly placed sensor", body: "In Auto, a room sensor sitting in the supply airstream keeps telling the board the room is cold, so the compressor cycles but never settles. It is not truly \"not switching off\" so much as never satisfied." },
      { title: "Timer or app schedule left active", body: "A weekly timer set months ago by someone else keeps restarting the unit. It is the cheapest cause to rule out and the most embarrassing to miss." },
      { title: "Board logic fault after a voltage spike", body: "A surge can leave the control board in a state where outputs latch. Cutting power at the breaker for a minute clears some; a board that latches again needs replacing." },
    ],
    ms: [
      { title: "Sesentuh geganti pada papan melekat", body: "Geganti yang menyalakan kompressor boleh melekat rapat selepas bertahun-tahun arka. Papan menyangka ia sudah mematikan, tetapi sesentuhnya kekal tertutup." },
      { title: "Isyarat alat kawalan tidak sampai ke unit", body: "Bateri habis, kunci mod salah atau papan penerima rosak semuanya menghasilkan perkara sama: anda tekan mati, tiada apa berlaku, dan unit kekal dengan arahan terakhir." },
      { title: "Mod auto dengan sensor salah tempat", body: "Dalam Auto, sensor bilik dalam aliran bekalan terus memberitahu papan bilik sejuk, jadi kompressor berkitar tetapi tidak pernah stabil. Ia bukan benar-benar \"tidak mahu mati\", cuma tidak pernah puas." },
      { title: "Pemasa atau jadual aplikasi masih aktif", body: "Pemasa mingguan yang ditetapkan berbulan lalu oleh orang lain terus menghidupkan semula unit. Ia punca termurah untuk disingkirkan dan paling memalukan untuk terlepas pandang." },
      { title: "Kerrosakan logik papan selepas lonjakan voltan", body: "Lonjakan boleh meninggalkan papan kawalan dalam keadaan keluaran terkunci. Memutuskan kuasa pada pemutus selama seminit meleraikan sesetengah; papan yang terkunci semula perlu diganti." },
    ],
    zh: [
      { title: "主板上的继电器触点黏死", body: "切换压缩机的继电器，多年拉弧之后可能黏在一起。主板以为已经关掉，触点却还是闭合的。" },
      { title: "遥控信号到不了机器", body: "电池没电、模式锁住、或者接收板坏了，结果都一样：按了关机没反应，机器保持最后一个指令。" },
      { title: "自动模式配上位置不对的传感器", body: "自动模式下，坐在送风里的房间传感器一直说房间冷，压缩机就反复启停、始终不安定。这其实不是「关不掉」，而是永远不满足。" },
      { title: "定时或 App 排程还开着", body: "几个月前别人设的每周定时，一直在把机器叫醒。这是最便宜就能排除、也最容易漏掉的原因。" },
      { title: "电压冲击后主板逻辑锁死", body: "浪涌可能让控制板的输出锁住。断闸一分钟能解掉一部分；再锁死的板就得换。" },
    ],
  },
  selfChecks: {
    en: [
      "Take the batteries out of the remote for a minute and press off at the unit's own button, if it has one.",
      "Check the remote's timer and any app schedule.",
      "Reset at the breaker for one minute — if the unit stays off, the board latched rather than failed.",
    ],
    ms: [
      "Keluarkan bateri alat kawalan selama seminit dan tekan mati pada butang unit sendiri, jika ada.",
      "Periksa pemasa alat kawalan dan mana-mana jadual aplikasi.",
      "Reset pada pemutus selama seminit — jika unit kekal mati, papan terkunci dan bukan rosak.",
    ],
    zh: [
      "把遥控器电池取出一分钟，然后按机身上的按键关机（如果有）。",
      "查遥控器的定时和 App 里的排程。",
      "断闸一分钟 —— 如果机器就此关住，说明主板是锁死，不是坏了。",
    ],
  },
  diagnostic: {
    en: [
      "Confirm the remote transmits, using a phone camera or a meter.",
      "Test the board's output relay and check for welded contacts.",
      "Rule out timers in the remote, the app and the board.",
      "Check supply voltage history for spikes where the building is old.",
    ],
    ms: [
      "Sahkan alat kawalan memancar, menggunakan kamera telefon atau meter.",
      "Uji geganti keluaran papan dan periksa sesentuh melekat.",
      "Singen pemasa pada alat kawalan, aplikasi dan papan.",
      "Semak sejarah voltan bekalan untuk lonjakan di bangunan lama.",
    ],
    zh: [
      "用手机摄像头或仪表确认遥控器真的在发射。",
      "测主板的输出继电器，看触点有没有黏住。",
      "把遥控器、App 与主板里的定时都排除掉。",
      "老楼的话，查一下进线电压有没有浪涌。",
    ],
  },
  repairVsReplace: {
    en: "A relay or a receiver board is a repair, and on most units the part is available. A control board that has died after a surge is the expensive case, and it is where we price the board against a new unit rather than assuming. Nothing here justifies replacing a compressor, and no one should be quoted for one.",
    ms: "Geganti atau papan penerima ialah pembaikan, dan pada kebanyakan unit alat ganti tersedia. Papan kawalan yang mati selepas lonjakan ialah kes mahal, dan di situlah kami menilai papan berbanding unit baharu tanpa andaian. Tiada apa di sini mewajarkan penggantian kompressor, dan tiada siapa patut disebut harga untuknya.",
    zh: "继电器或接收板是修，多数机型都有件。浪涌打死的主板才是贵的那一种，这时我们拿主板价跟新机价比，而不是先假设。这里没有任何情况需要换压缩机，也不该有人被报这个价。",
  },
  prevention: {
    en: [
      "Check timers in the remote and the app before booking anything.",
      "Have the board and relay checked after any voltage spike.",
      "Ask for surge protection where the building's supply is unstable.",
    ],
    ms: [
      "Periksa pemasa dalam alat kawalan dan aplikasi sebelum menempah apa-apa.",
      "Periksa papan dan geganti selepas mana-mana lonjakan voltan.",
      "Minta perlindungan lonjakan di tempat bekalan bangunan tidak stabil.",
    ],
    zh: [
      "报修之前，先查遥控器和 App 里的定时。",
      "电压有过冲击，就检查主板和继电器。",
      "大楼供电不稳的话，加装浪涌保护。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Is it dangerous to leave it running?", answer: "Not usually dangerous, but expensive and wearing: the compressor runs without rest, the coil ices, and the electricity bill tells you before anything else does." },
      { question: "Can I just switch it off at the breaker every night?", answer: "You can, and it will stop the waste while you wait for the visit. A relay that is welding, though, will not fix itself, and the arcing continues each time." },
      { question: "My remote works for everything except off. Why?", answer: "That is the signature of a receiver or board fault rather than the remote, since the same signal carries the on and the off command." },
    ],
    ms: [
      { question: "Bahaya ke jika dibiarkan berjalan?", answer: "Biasanya tidak bahaya, tetapi mahal dan menghauskan: kompressor berjalan tanpa rehat, gegelung berais, dan bil elektrik memberitahu anda sebelum apa-apa lagi." },
      { question: "Boleh saya matikan pada pemutus setiap malam?", answer: "Boleh, dan ia menghentikan pembaziran sementara menunggu lawatan. Namun geganti yang melekat tidak akan membaiki sendiri, dan arka berterusan setiap kali." },
      { question: "Alat kawalan berfungsi untuk semua kecuali mati. Mengapa?", answer: "Itu tanda kerosakan penerima atau papan, bukan alat kawalan, kerana isyarat yang sama membawa arahan hidup dan mati." },
    ],
    zh: [
      { question: "一直让它跑危险吗？", answer: "通常不危险，但贵、也磨机器：压缩机没得休息、盘管结冰，最先告诉你的会是电费单。" },
      { question: "我每晚去断闸可以吗？", answer: "可以，等上门之前至少止住浪费。但正在黏死的继电器不会自愈，每次还是会拉弧。" },
      { question: "遥控器除了关机什么都行，为什么？", answer: "这正是接收板或主板故障的特征 —— 开机的信号和关机的是同一条。" },
    ],
  },
};

export const swingFlap: ProblemContent = {
  route: "swingFlap",
  slug: "swing-flap-stuck",
  name: { en: "Swing Flap Stuck", ms: "Flap Ayun Tersangkut", zh: "导风板卡住" },
  headline: {
    en: "The louvre is stuck open, stuck shut, or clicking instead of swinging",
    ms: "Louvre tersangkut terbuka, tertutup, atau berklik dan bukan berayun",
    zh: "导风板卡在开、卡在关，或者只会咔咔响",
  },
  summary: {
    en: "A flap is a $30 part driven by a small motor, but a flap left stuck shut can freeze a coil and a flap stuck open drips on the floor. It is a small job that quietly causes big ones.",
    ms: "Flap ialah alat ganti kecil yang dipacu motor kecil, tetapi flap yang tersangkut tertutup boleh membekukan gegelung dan yang tersangkut terbuka menitis ke lantai. Kerja kecil yang senyap menyebabkan yang besar.",
    zh: "导风板是个小零件，由一台小马达带动；但卡在关会把盘管冻住，卡在开会往地上滴水。这是个小活，却会悄悄引出大问题。",
  },
  causes: {
    en: [
      { title: "Swing motor gear stripped", body: "The stepper motor that moves the flap has plastic gears. After years of cycling, teeth wear and the flap stops at whatever angle it was in." },
      { title: "Flap binding on dust or a bent blade", body: "Dust on the pivot, or a blade pushed by hand until it bent, makes the motor stall. The motor then clicks as it steps without moving." },
      { title: "Linkage popped out of its socket", body: "A small arm connects the motor to the flap. It can pop out when someone pushes the flap manually — which is exactly why the manual says not to." },
      { title: "Motor connector loose or unplugged", body: "The flap motor plugs into the board. A connector that works loose during a service or a casing refit leaves the flap dead while everything else works." },
      { title: "Board output not driving the motor", body: "Rare, but if the motor is good and the connector is seated, the board is not stepping it. This is confirmed by testing the motor on a bench." },
    ],
    ms: [
      { title: "Gear motor ayun haus", body: "Motor stepper yang menggerakkan flap mempunyai gear plastik. Selepas bertahun berkitar, giginya haus dan flap berhenti pada sudut ia berada." },
      { title: "Flap tersekat pada habuk atau bilah bengkok", body: "Habuk pada pangsi, atau bilah yang ditolak tangan sehingga bengkok, membuat motor tersekat. Motor kemudian berklik tanpa bergerak." },
      { title: "Pautan terkeluar dari soket", body: "Lengan kecil menghubungkan motor ke flap. Ia boleh terkeluar apabila seseorang menolak flap secara manual — sebab itulah manual melarangnya." },
      { title: "Penyambung motor longgar atau tertanggal", body: "Motor flap dipalamkan ke papan. Penyambung yang longgar semasa servis atau pemasangan semula selongsong meninggalkan flap mati sedangkan yang lain berfungsi." },
      { title: "Keluaran papan tidak memacu motor", body: "Jarang, tetapi jika motor baik dan penyambung duduk, papan tidak melangkahkannya. Ini disahkan dengan menguji motor di bangku." },
    ],
    zh: [
      { title: "摆动马达齿轮磨平", body: "带动导风板的步进马达是塑料齿轮。多年往复之后齿就磨了，导风板停在当时的角度。" },
      { title: "导风板被灰尘或变形卡住", body: "转轴上有灰，或者叶片被人手推弯，马达就堵转。之后它只会咔咔走步，不动。" },
      { title: "连杆从卡位脱出", body: "一小段摆臂把马达和导风板连起来，人手推导风板时它会脱出来 —— 说明书叫你手别推，就是这个原因。" },
      { title: "马达插头松了或没插", body: "导风板马达插在主板上。保养或装回外壳时松了，其它都正常，就导风板不动。" },
      { title: "主板输出不驱动马达", body: "少见，但若马达是好的、插头也到位，那就是主板不再给它走步信号。把马达拆下来单独试就能确认。" },
    ],
  },
  selfChecks: {
    en: [
      "Press swing on the remote and listen: a repeating click without movement is a stripped gear.",
      "Look for dust on the pivots and a blade that is visibly bent.",
      "Do not force the flap by hand — that is what breaks the linkage.",
    ],
    ms: [
      "Tekan ayun pada alat kawalan dan dengar: klik berulang tanpa pergerakan ialah gear haus.",
      "Cari habuk pada pangsi dan bilah yang jelas bengkok.",
      "Jangan paksa flap dengan tangan — itulah yang mematahkan pautan.",
    ],
    zh: [
      "按遥控器的摆风，听声音：反复咔咔却不动，就是齿轮磨了。",
      "看转轴有没有积灰、叶片有没有明显变形。",
      "不要用手去掰导风板 —— 掰坏连杆的就是这个动作。",
    ],
  },
  diagnostic: {
    en: [
      "Test the flap motor with the board's swing command and watch the linkage.",
      "Check the connector at the board before condemning the motor.",
      "Inspect the pivot for binding and the blade for distortion.",
      "Confirm the flap's default position on power-up, which tells you if the motor is being stepped.",
    ],
    ms: [
      "Uji motor flap dengan arahan ayun papan dan perhatikan pautannya.",
      "Periksa penyambung pada papan sebelum menghukum motor.",
      "Periksa pangsi untuk tersekat dan bilah untuk herotan.",
      "Sahkan kedudukan lalai flap semasa dihidupkan, yang memberitahu sama ada motor dilangkahkan.",
    ],
    zh: [
      "用主板的摆风指令试马达，看连杆动不动。",
      "在判马达死刑之前，先查主板上的插头。",
      "检查转轴是否卡、叶片是否变形。",
      "看通电时导风板的归位动作 —— 有归位就说明主板在驱动它。",
    ],
  },
  repairVsReplace: {
    en: "This is one of the cheapest repairs on the whole machine and there is never a case for replacing a unit over a flap. If the motor is not in stock the wait is a parts wait, not a reason to buy anything bigger.",
    ms: "Ini antara pembaikan termurah pada seluruh mesin dan tidak pernah ada alasan untuk mengganti unit kerana flap. Jika motor tiada stok, tungguannya ialah tungguan alat ganti, bukan alasan membeli apa-apa yang lebih besar.",
    zh: "这是整台机器上最便宜的修理之一，也从来没有「因为导风板换机」这种说法。马达没现货，那只是等件，不是买新机的理由。",
  },
  prevention: {
    en: [
      "Never push the flap by hand — use the remote.",
      "Wipe the pivots at each service so the motor does not have to fight dust.",
      "If it sticks, book it; do not hold the flap open with tape.",
    ],
    ms: [
      "Jangan tolak flap dengan tangan — guna alat kawalan.",
      "Sapu pangsi pada setiap servis supaya motor tidak perlu melawan habuk.",
      "Jika ia tersangkut, tempah; jangan tahan flap terbuka dengan pita.",
    ],
    zh: [
      "不要用手推导风板 —— 用遥控器。",
      "每次保养擦一下转轴，别让马达跟灰尘较劲。",
      "卡住就报修，不要用胶带把导风板粘在开的位置。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Can I leave it stuck open?", answer: "You can run it, but the cold air goes straight at whoever sits in front, and condensation drips from a flap held in one position. Better to have it fixed when convenient." },
      { question: "Can I leave it stuck shut?", answer: "No. With the flap closed the coil ices, airflow stops and the unit starts protecting itself. That turns a cheap part into a coil problem." },
      { question: "Is this covered in a normal service?", answer: "A service will clean the pivots and check the linkage, but a stripped gear is a part. We will tell you which one it is before ordering." },
    ],
    ms: [
      { question: "Boleh biarkan tersangkut terbuka?", answer: "Boleh dijalankan, tetapi udara sejuk terus ke arah sesiapa yang duduk di hadapan, dan kondensat menitis dari flap yang kekal satu kedudukan. Lebih baik dibaiki bila sesuai." },
      { question: "Boleh biarkan tersangkut tertutup?", answer: "Tidak. Dengan flap tertutup gegelung berais, aliran berhenti dan unit mula melindungi diri. Itu menukar alat murah menjadi masalah gegelung." },
      { question: "Adakah ia termasuk dalam servis biasa?", answer: "Servis akan mencuci pangsi dan memeriksa pautan, tetapi gear haus ialah alat ganti. Kami beritahu yang mana satu sebelum menempah." },
    ],
    zh: [
      { question: "卡在开可以不管吗？", answer: "能开，但冷风直吹坐在前面的人，而且固定一个角度的导风板会滴水。方便的时候修掉更好。" },
      { question: "卡在关可以不管吗？", answer: "不行。导风板关着盘管会结冰、风量断掉，机器开始自我保护。一个便宜零件就变成盘管问题。" },
      { question: "普通保养包含这个吗？", answer: "保养会清洁转轴、检查连杆，但齿轮磨了就是零件。订件之前我们会告诉您是哪一个。" },
    ],
  },
};

export const fanSpeedStuck: ProblemContent = {
  route: "fanSpeedStuck",
  slug: "fan-speed-stuck",
  name: { en: "Fan Speed Will Not Change", ms: "Laju Kipas Tidak Berubah", zh: "风速调不动" },
  headline: {
    en: "Low, medium and high all feel the same — or high is all you get",
    ms: "Rendah, sederhana dan tinggi terasa sama — atau hanya tinggi yang ada",
    zh: "低中高吹起来都一样 —— 或者只剩最高速",
  },
  summary: {
    en: "An air-cond fan is driven by a board that switches taps or a module that varies voltage. When one speed dies, the others usually still work — which makes this a precise, and often modest, repair.",
    ms: "Kipas aircond dipacu papan yang menukar tap atau modul yang mengubah voltan. Bila satu kelajuan mati, yang lain biasanya masih berfungsi — jadi ini pembaikan yang tepat, dan selalunya sederhana.",
    zh: "空调风机由主板切换抽头、或者由模块调压来变速。一个档位坏了，其它档通常还在 —— 所以这是个定位很准、通常也不贵的修理。",
  },
  causes: {
    en: [
      { title: "Fan capacitor value drifted", body: "On a PSC motor, the capacitor sets the speed. As it drifts, the motor settles into one speed and ignores the command — usually the slowest one." },
      { title: "Triac or relay on the board failed", body: "Each speed is switched by an output on the board. A dead triac takes one speed with it; the others keep working. This is diagnosed by measuring at the motor plug." },
      { title: "Motor winding partially open", body: "A multi-tap motor with one open tap loses only that speed. The motor is not dead, which is why \"it still blows\" does not mean \"it is fine\"." },
      { title: "Remote or receiver not sending the change", body: "The display changes but the unit does not, or the mode is locked by a set combination. Worth ruling out with the unit's own button first." },
      { title: "Blocked filter masking the change", body: "Sometimes all three speeds work and the duct or filter is so restricted that the difference is inaudible. Airflow measurement separates this from an electrical fault." },
    ],
    ms: [
      { title: "Nilai kapasitor kipas melencong", body: "Pada motor PSC, kapasitor menetapkan kelajuan. Apabila ia melencong, motor menetap pada satu kelajuan dan mengabaikan arahan — biasanya paling perlahan." },
      { title: "Triac atau geganti pada papan gagal", body: "Setiap kelajuan ditukar oleh keluaran pada papan. Triac mati membawa satu kelajuan bersamanya; yang lain terus berfungsi. Ini didiagnosis dengan mengukur di palam motor." },
      { title: "Belitan motor sebahagian terbuka", body: "Motor berbilang tap dengan satu tap terbuka kehilangan hanya kelajuan itu. Motor tidak mati, sebab itulah \"masih bertiup\" tidak bermakna \"masih baik\"." },
      { title: "Alat kawalan atau penerima tidak menghantar perubahan", body: "Paparan berubah tetapi unit tidak, atau mod terkunci oleh kombinasi tetapan. Wajar disingkirkan dengan butang unit sendiri dahulu." },
      { title: "Penapis tersumbat menyembunyikan perubahan", body: "Kadangkala ketiga-tiga kelajuan berfungsi dan penapis atau duct begitu terhad sehingga bezanya tidak kedengaran. Pengukuran aliran memisahkan ini daripada kerosakan elektrik." },
    ],
    zh: [
      { title: "风机电容值漂移", body: "在 PSC 马达上，电容决定转速。电容漂了，马达就固定在一个转速，不再听指令 —— 通常是最慢那一档。" },
      { title: "主板上的可控硅或继电器坏了", body: "每一档都由主板的一个输出来切换。可控硅坏了带走一档，其余照常。在马达插头处量电压就能定位。" },
      { title: "马达绕组局部断路", body: "多抽头马达断了一个抽头，就只丢那一档。马达没死 —— 所以「还会吹风」不等于「没问题」。" },
      { title: "遥控器或接收板没把变更发出去", body: "屏幕变了机器没变，或者模式被组合键锁住。先用机身按键排掉这一项。" },
      { title: "滤网堵住把差别盖住了", body: "有时三档都是好的，只是滤网太堵或回风口被封，差别听不出来。量风量就能把这种情况跟电气故障分开。" },
    ],
  },
  selfChecks: {
    en: [
      "Cycle Low, Medium and High slowly and listen for any change at the outlet.",
      "Try the unit's own fan button if it has one, to rule out the remote.",
      "Clean the filter, then repeat — restriction can hide a working fan.",
    ],
    ms: [
      "Kitar Rendah, Sederhana dan Tinggi perlahan-lahan dan dengar apa-apa perubahan di alur keluar.",
      "Cuba butang kipas unit sendiri jika ada, untuk menyingkirkan alat kawalan.",
      "Cuci penapis, kemudian ulang — sekatan boleh menyembunyikan kipas yang berfungsi.",
    ],
    zh: [
      "慢慢在低、中、高之间切换，听出风口有没有变化。",
      "如果有机身按键，试它，把遥控器排除掉。",
      "洗完滤网再试一次 —— 堵塞会把好风机藏起来。",
    ],
  },
  diagnostic: {
    en: [
      "Measure voltage at the fan plug in each speed to see which output is missing.",
      "Test the fan capacitor and compare the motor current in each tap.",
      "Check the motor's winding resistance tap by tap.",
      "Measure airflow at the outlet to confirm the repair restored the range.",
    ],
    ms: [
      "Ukur voltan di palam kipas pada setiap kelajuan untuk melihat keluaran mana yang tiada.",
      "Uji kapasitor kipas dan bandingkan arus motor pada setiap tap.",
      "Semak rintangan belitan motor tap demi tap.",
      "Ukur aliran udara di alur keluar untuk mengesahkan pembaikan memulihkan julatnya.",
    ],
    zh: [
      "在每个档位量风机插头的电压，看少了哪一路输出。",
      "测风机电容，并比较各抽头的马达电流。",
      "逐抽头量马达绕组电阻。",
      "修完在出风口量风量，确认档位差距回来了。",
    ],
  },
  repairVsReplace: {
    en: "A capacitor is the cheapest repair on the machine. A board output or a motor tap is a bigger part but still far below replacement on any unit with years left. Replacement is not a rational answer to a fan speed, and if anyone offers it, ask for the voltage readings first.",
    ms: "Kapasitor ialah pembaikan termurah pada mesin. Keluaran papan atau tap motor ialah alat lebih besar tetapi masih jauh di bawah penggantian pada mana-mana unit yang berbaki usia. Penggantian bukan jawapan rasional untuk kelajuan kipas, dan jika ada yang menawarkannya, minta bacaan voltan dahulu.",
    zh: "电容是整台机器上最便宜的修理。主板输出或马达抽头是大一点的件，但对还有寿命的机器仍远低于换机。为了一个风速去换机不合逻辑 —— 真有人这么建议，先要电压读数。",
  },
  prevention: {
    en: [
      "Clean the filter monthly so airflow differences stay audible and visible.",
      "Have the fan capacitor checked when the unit is serviced.",
      "Use a fixed fan speed rather than Auto for consistent airflow.",
    ],
    ms: [
      "Cuci penapis setiap bulan supaya perbezaan aliran kekal jelas.",
      "Periksa kapasitor kipas semasa unit diservis.",
      "Gunakan kelajuan kipas tetap dan bukan Auto untuk aliran yang konsisten.",
    ],
    zh: [
      "滤网每月洗，风量差别才留得住。",
      "保养时顺带测一下风机电容。",
      "用固定风速而不是自动，气流更稳定。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "It works on high but not low. Is that a big fault?", answer: "Usually a small one: a capacitor that has drifted or one board output. It is a precise diagnosis, which is why the voltage measurements matter more than the guess." },
      { question: "Could it be the remote?", answer: "It can. Test with the unit's own button; if the speeds change there but not from the remote, the remote or receiver is the fault, not the machine." },
      { question: "Will a service fix it?", answer: "A wash fixes it when the cause is restriction, not when it is electrical. Cleaning first is cheap and rules that out." },
    ],
    ms: [
      { question: "Ia berfungsi pada tinggi tetapi tidak rendah. Kerosakan besar ke?", answer: "Biasanya kecil: kapasitor yang melencong atau satu keluaran papan. Ia diagnosis tepat, sebab itulah ukuran voltan lebih penting daripada tekaan." },
      { question: "Boleh jadi alat kawalan?", answer: "Boleh. Uji dengan butang unit sendiri; jika kelajuan berubah di situ tetapi tidak dari alat kawalan, alat kawalan atau penerima yang bersalah, bukan mesin." },
      { question: "Adakah servis menyelesaikannya?", answer: "Cucian menyelesaikannya apabila puncanya sekatan, bukan elektrik. Mencuci dahulu murah dan menyingkirkan kemungkinan itu." },
    ],
    zh: [
      { question: "高档能用、低档不行，是大故障吗？", answer: "通常是小问题：电容漂了，或者主板少了一路输出。这是很精确的诊断，所以电压读数比猜更重要。" },
      { question: "会不会是遥控器？", answer: "有可能。用机身按键试；机身能变速、遥控不能，那问题就在遥控器或接收板，不在机器。" },
      { question: "保养能修好吗？", answer: "原因是堵塞时能；是电气问题时不能。先清洗很便宜，也能把这一项排除。" },
    ],
  },
};

export const noisyOutdoor: ProblemContent = {
  route: "noisyOutdoor",
  slug: "noisy-outdoor-unit",
  name: { en: "Noisy Outdoor Unit", ms: "Unit Luar Bising", zh: "室外机噪音大" },
  headline: {
    en: "The noise outside is the one the neighbours hear — and it usually has a name",
    ms: "Bunyi di luar ialah yang jiran dengar — dan biasanya ia ada nama",
    zh: "室外的噪音是邻居听得见的那种 —— 而且它通常有名字",
  },
  summary: {
    en: "A rattle, a hum and a screech are three different faults. Identifying which one you have decides whether this is a ten-minute bracket tighten or a compressor on its way out.",
    ms: "Berderak, berdengung dan menjerit ialah tiga kerosakan berbeza. Mengenal yang mana satu menentukan sama ada ini pengetatan pendakap sepuluh minit atau kompressor yang hampir tamat.",
    zh: "咔哒、嗡嗡、尖啸，是三种完全不同的故障。先分清是哪一种，才知道这是十分钟紧一颗螺丝，还是压缩机快不行了。",
  },
  causes: {
    en: [
      { title: "Loose mounting bolts or worn rubber feet", body: "The most common and cheapest cause. Rubber pads harden in the sun, bolts loosen with vibration, and the whole casing rattles against the bracket." },
      { title: "Condenser fan blade out of balance", body: "A blade bent by a branch, or one with a cracked hub, produces a rhythmic whoosh or thump that rises with speed. It also loads the fan motor." },
      { title: "Fan motor bearing dry or worn", body: "A high-pitched squeal that appears after a few minutes is a bearing running dry. Left alone, it seizes and takes the motor with it." },
      { title: "Compressor mounts collapsed", body: "The compressor sits on rubber isolators inside the casing. When they perish, the compressor body touches metal and the hum becomes a knock that travels through the wall." },
      { title: "Casing panel resonating", body: "A panel that has lost a screw vibrates at the compressor's frequency. It sounds serious from a distance and is usually a two-minute fix." },
    ],
    ms: [
      { title: "Bolt pelekap longgar atau kaki getah haus", body: "Punca paling biasa dan termurah. Pad getah mengeras di bawah matahari, bolt longgar kerana getaran, dan seluruh selongsong berderak pada pendakap." },
      { title: "Bilah kipas kondenser tidak seimbang", body: "Bilah yang bengkok dilanggar dahan, atau hab nyata retak, menghasilkan desiran atau ketukan berirama yang meningkat dengan kelajuan. Ia juga membebankan motor kipas." },
      { title: "Galas motor kipas kering atau haus", body: "Jeritan tinggi yang muncul selepas beberapa minit ialah galas berjalan kering. Jika dibiarkan, ia tersekat dan membawa motor bersama." },
      { title: "Pelekap kompressor kempis", body: "Kompressor duduk pada pengasing getah dalam selongsong. Bila ia reput, badan kompressor menyentuh logam dan dengung menjadi ketukan yang merambat melalui dinding." },
      { title: "Panel selongsong bergetar", body: "Panel yang kehilangan skru bergetar pada frekuensi kompressor. Bunyinya serius dari jauh dan biasanya pembaikan dua minit." },
    ],
    zh: [
      { title: "固定螺栓松了或橡胶脚老化", body: "最常见也最便宜的原因。橡胶垫晒硬、螺栓被振动震松，整个外壳就在支架上咔咔响。" },
      { title: "冷凝风机叶片不平衡", body: "被树枝打弯的叶片，或者轮毂有裂纹，会产生随转速升高的规律呼啸或闷响。它同时也在加重风机马达的负担。" },
      { title: "风机马达轴承干涩磨损", body: "开机几分钟后出现的尖锐啸叫，就是轴承缺油。放着不管，它会卡死，顺便把马达一起带走。" },
      { title: "压缩机减震垫塌了", body: "压缩机坐在外壳内的橡胶隔振垫上。垫子老化之后压缩机本体碰到金属，嗡嗡声就变成敲击声，顺着墙传进屋。" },
      { title: "外壳面板共振", body: "掉了一颗螺丝的面板会跟着压缩机频率共振。远处听起来很严重，通常两分钟就能处理。" },
    ],
  },
  selfChecks: {
    en: [
      "Identify the sound: rattle, hum, squeal or thump — each points somewhere different.",
      "Press gently on the casing panels with the unit running to see if the noise changes.",
      "Check the bracket and feet: loose bolts are visible, and rubber that has gone hard is obvious to the touch.",
    ],
    ms: [
      "Kenal pasti bunyinya: berderak, dengung, jeritan atau ketukan — setiap satu menunjuk ke tempat berbeza.",
      "Tekan perlahan panel selongsong semasa unit berjalan untuk melihat sama ada bunyi berubah.",
      "Periksa pendakap dan kaki: bolt longgar kelihatan, dan getah yang mengeras jelas pada sentuhan.",
    ],
    zh: [
      "分清声音：咔哒、嗡嗡、尖啸、闷响 —— 各指向不同地方。",
      "机器运行时轻轻按住外壳面板，看声音有没有变化。",
      "检查支架和机脚：松的螺栓看得见，硬掉的橡胶一摸就知道。",
    ],
  },
  diagnostic: {
    en: [
      "Isolate the noise with the unit running: casing, fan, or compressor.",
      "Check fan blade balance and bearing play by hand with power off.",
      "Measure compressor vibration at the casing and inspect the isolators.",
      "Confirm fan and compressor currents are within rating, since noise often travels with load.",
    ],
    ms: [
      "Asingkan bunyi semasa unit berjalan: selongsong, kipas, atau kompressor.",
      "Periksa keseimbangan bilah kipas dan kelegaan galas dengan tangan apabila kuasa dimatikan.",
      "Ukur getaran kompressor pada selongsong dan periksa pengasingnya.",
      "Sahkan arus kipas dan kompressor dalam kadar, kerana bunyi sering datang bersama beban.",
    ],
    zh: [
      "开机状态下把噪音分离出来：外壳、风机，还是压缩机。",
      "断电后用手检查叶片平衡与轴承间隙。",
      "在外壳上量压缩机振动，并检查隔振垫。",
      "确认风机与压缩机电流都在额定内 —— 噪音常常跟着负荷一起来。",
    ],
  },
  repairVsReplace: {
    en: "Bolts, feet, panels and a fan blade are cheap repairs that restore quiet immediately. A fan motor bearing is a real part but worth fitting. Compressor isolators are also a part, and worth doing while the machine is otherwise healthy. A compressor that knocks internally is the only case where the noise means replacement, and it is diagnosed by vibration and current, not by ear alone.",
    ms: "Bolt, kaki, panel dan bilah kipas ialah pembaikan murah yang memulihkan ketenangan serta-merta. Galas motor kipas ialah alat sebenar tetapi wajar dipasang. Pengasing kompressor juga alat, dan wajar dibuat selagi mesin sihat. Kompressor yang berketuk dari dalam ialah satu-satunya kes di mana bunyi bermakna penggantian, dan ia didiagnosis melalui getaran dan arus, bukan telinga semata.",
    zh: "螺栓、机脚、面板、叶片都是便宜的修，修完立刻安静。风机马达轴承是有价的件，但值得换。压缩机隔振垫也是件，机器其它方面健康时值得做。只有压缩机内部敲缸才是「噪音意味着换机」，而且要靠振动和电流判断，不能只靠耳朵。",
  },
  prevention: {
    en: [
      "Have the bracket and rubber feet inspected yearly.",
      "Keep the outdoor unit clear of plants and stored items.",
      "Do not box it in or cover it to quieten it — that shortens its life.",
    ],
    ms: [
      "Periksa pendakap dan kaki getah setiap tahun.",
      "Jauhkan unit luar daripada tumbuhan dan barang simpanan.",
      "Jangan kurung atau tutup untuk mengurangkan bunyi — itu memendekkan usianya.",
    ],
    zh: [
      "支架和橡胶脚每年检查一次。",
      "室外机周围不要堆植物和杂物。",
      "不要为了降噪把它围起来或盖住 —— 那会缩短它的寿命。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "The neighbour is complaining. How fast can this be looked at?", answer: "Usually within the same week, and sooner if the noise is a squeal rather than a rattle — a dry bearing is on a clock." },
      { question: "Can I put a cover over it to quiet it?", answer: "No. A cover traps heat and turns a noise complaint into a compressor failure. Fix the cause instead." },
      { question: "Is a noisy unit using more electricity?", answer: "Often yes: a binding bearing or an unbalanced blade increases current draw. Quiet, in this case, is also cheaper to run." },
    ],
    ms: [
      { question: "Jiran mengadu. Berapa cepat boleh diperiksa?", answer: "Biasanya dalam minggu yang sama, dan lebih awal jika bunyinya jeritan bukan berderak — galas kering ada masanya." },
      { question: "Boleh saya letak penutup untuk mengurangkan bunyi?", answer: "Tidak. Penutup memerangkap haba dan menukar aduan bunyi menjadi kegagalan kompressor. Baiki puncanya." },
      { question: "Unit bising guna lebih elektrik ke?", answer: "Kerap ya: galas tersekat atau bilah tidak seimbang meningkatkan tarikan arus. Senyap, dalam kes ini, juga lebih murah." },
    ],
    zh: [
      { question: "邻居在投诉，多快能来看？", answer: "一般同一周内，如果声音是尖啸而不是咔哒，会更快 —— 轴承缺油是有时限的。" },
      { question: "能不能加个罩子把声音闷住？", answer: "不行。罩子会困住热，把噪音投诉变成压缩机故障。治因，别盖。" },
      { question: "噪音大的机器更费电吗？", answer: "常常是：卡住的轴承或不平衡的叶片都会拉高电流。这种情况下的「安静」也更省电。" },
    ],
  },
};

export const oneRoomNotCooling: ProblemContent = {
  route: "oneRoomNotCooling",
  slug: "one-room-not-cooling",
  name: { en: "One Room Not Cooling", ms: "Satu Bilik Tidak Sejuk", zh: "只有一个房间不冷" },
  headline: {
    en: "Everything else is fine — it is only this one indoor unit that will not cool",
    ms: "Yang lain baik — hanya unit dalaman ini yang tidak sejuk",
    zh: "其它都正常 —— 就这一台室内机不冷",
  },
  summary: {
    en: "When one room out of several fails, the fault is almost always local to that indoor unit: its valve, its coil, its filter or its board — not the outdoor unit serving them all.",
    ms: "Bila satu bilik daripada beberapa gagal, kerosakannya hampir selalu setempat pada unit dalaman itu: injapnya, gegelungnya, penapisnya atau papannya — bukan unit luar yang melayani semuanya.",
    zh: "几台里只有一间不冷，故障几乎都出在那台室内机本身：它的阀门、盘管、滤网或主板 —— 而不是服务全部机器的那台室外机。",
  },
  causes: {
    en: [
      { title: "Line valve or flare partially closed", body: "On multi-split and multi-head systems each indoor unit has its own service valves. One left half-closed after a service starves that coil only." },
      { title: "That unit's coil is blocked", body: "Kitchens, pet rooms and rooms with a lot of fabric load their coil faster. One dirty coil in one room behaves exactly like a system fault from the outside." },
      { title: "Indoor board or receiver fault", body: "The unit accepts the command but never asks the outdoor unit for capacity. Its display works, its fan runs, and its coil stays at room temperature." },
      { title: "Blocked or kinked line set to that unit", body: "A pipe that was bent too tightly during installation, or crushed behind a casing, restricts that circuit and no amount of gas helps." },
      { title: "That room's load is simply bigger", body: "West-facing, larger, or with an extra window — the same capacity that works next door can be marginal here. This is a sizing answer, not a repair." },
    ],
    ms: [
      { title: "Injap talian atau fler separa tertutup", body: "Pada sistem multi-split dan multi-head setiap unit dalaman mempunyai injap servis sendiri. Satu yang ditinggalkan separa tertutup selepas servis hanya membiarkan gegelung itu kekurangan." },
      { title: "Gegelung unit itu tersumbat", body: "Dapur, bilik haiwan dan bilik penuh fabrik memuatkan gegelung lebih cepat. Satu gegelung kotor di satu bilik berkelakuan sama seperti kerosakan sistem dari luar." },
      { title: "Kerrosakan papan atau penerima dalaman", body: "Unit menerima arahan tetapi tidak pernah meminta kapasiti daripada unit luar. Paparannya hidup, kipasnya berjalan, dan gegelungnya kekal pada suhu bilik." },
      { title: "Talian paip tersumbat atau terlipat ke unit itu", body: "Paip yang dibengkokkan terlalu tajam semasa pemasangan, atau dihancurkan di belakang selongsong, menyekat litar itu dan berapa banyak gas pun tidak membantu." },
      { title: "Beban bilik itu memang lebih besar", body: "Menghadap barat, lebih besar, atau ada tingkap tambahan — kapasiti yang berkesan di sebelah boleh jadi marginal di sini. Ini jawapan saiz, bukan pembaikan." },
    ],
    zh: [
      { title: "管路阀门或喇叭口半开", body: "一拖多系统里每台室内机都有自己的检修阀。保养后有一个没完全打开，就只有那台盘管缺冷媒。" },
      { title: "那一台的盘管堵了", body: "厨房、宠物房、布料多的房间，盘管脏得快。一台脏盘管从外面看，跟系统故障一模一样。" },
      { title: "室内主板或接收板故障", body: "机器收得到指令，却从不向室外机要能力。屏亮、风机转、盘管就是室温。" },
      { title: "通往那台的管路被堵或被压扁", body: "安装时把管子折得太死，或者被外壳压扁，那一路就受限，加多少冷媒都没用。" },
      { title: "那个房间的负荷本来就更大", body: "西晒、面积更大、多一扇窗 —— 隔壁够用的匹数，到这里就可能不够。这是匹数问题，不是维修问题。" },
    ],
  },
  selfChecks: {
    en: [
      "Swap the remote with a working room's, or press the unit's own button.",
      "Compare airflow and vent temperature against a room that works.",
      "Note whether the failing room is west-facing, larger, or newly used differently.",
    ],
    ms: [
      "Tukar alat kawalan dengan bilik yang berfungsi, atau tekan butang unit itu sendiri.",
      "Bandingkan aliran udara dan suhu alur keluar dengan bilik yang berfungsi.",
      "Catat sama ada bilik yang gagal menghadap barat, lebih besar, atau baru berubah penggunaannya.",
    ],
    zh: [
      "拿正常房间的遥控器过来试，或者按机身上的按键。",
      "把这台的风量和出风温度跟正常的房间比较。",
      "记下这间是不是西晒、更大，或者最近用法变了。",
    ],
  },
  diagnostic: {
    en: [
      "Confirm the indoor unit is receiving the command and its fan responds.",
      "Measure the temperature split at that indoor unit only.",
      "Check that indoor's service valves are fully open and its pipe is not kinked.",
      "Test that coil's pressure behaviour against a working unit on the same system.",
    ],
    ms: [
      "Sahkan unit dalaman menerima arahan dan kipasnya bertindak balas.",
      "Ukur perbezaan suhu pada unit dalaman itu sahaja.",
      "Pastikan injap servis unit itu terbuka penuh dan paipnya tidak terlipat.",
      "Uji kelakuan tekanan gegelung itu berbanding unit yang berfungsi pada sistem sama.",
    ],
    zh: [
      "确认室内机收到指令、风机也有反应。",
      "只在这一台上量进出风温差。",
      "检查这台的检修阀是否全开、管路有没有压扁。",
      "在同一系统的正常机器上对比，测这一台的盘管压力表现。",
    ],
  },
  repairVsReplace: {
    en: "A valve, a blocked coil or a board on one indoor unit is a repair, and because the outdoor unit is shared it is almost always worth doing. The one case that is not a repair is a room whose load genuinely exceeds the unit — there the honest answer is a bigger indoor unit or better shading, and we will show the arithmetic before quoting either.",
    ms: "Injap, gegelung tersumbat atau papan pada satu unit dalaman ialah pembaikan, dan kerana unit luar dikongsi ia hampir selalu wajar dibuat. Satu kes yang bukan pembaikan ialah bilik yang bebannya benar-benar melebihi unit — jawapan jujurnya ialah unit dalaman lebih besar atau teduhan lebih baik, dan kami akan tunjukkan kiraannya sebelum menyebut mana-mana.",
    zh: "某一台的阀门、堵住的盘管或主板，都是修，而且因为室外机是共用的，几乎都值得修。唯一不算维修的情况是房间负荷确实超过这台机器 —— 那时老实的答案是换大一点的室内机或加强遮阳，而且两个报价之前都会先把账算给您看。",
  },
  prevention: {
    en: [
      "Keep each indoor unit's valve open and its coil clean.",
      "Match the remote to the right room after any reprogramming.",
      "Book each unit's service together so none falls behind.",
    ],
    ms: [
      "Pastikan injap setiap unit dalaman terbuka dan gegelungnya bersih.",
      "Padankan alat kawalan dengan bilik yang betul selepas mana-mana pemprograman semula.",
      "Tempah servis semua unit bersama supaya tiada yang tertinggal.",
    ],
    zh: [
      "每台室内机的阀门保持全开、盘管保持干净。",
      "重新对码之后，确认遥控器对的是正确的房间。",
      "几台机器一起排保养，才不会有一台被落下。",
    ],
  },
  primaryService: "servicing",
  faqs: {
    en: [
      { question: "Do all the rooms go through one outdoor unit?", answer: "On a multi-split, yes — which is why one failing room does not point at the outdoor unit. Its capacity is shared, and its faults usually affect every room at once." },
      { question: "Can one indoor unit be replaced on its own?", answer: "Often yes, if the system is a matched multi-split and the pipe sizes suit. We confirm the model compatibility first; mixing brands on one system is a false economy." },
      { question: "Why only in the afternoon?", answer: "That room's load peaks then. A marginal unit and a west-facing wall produce exactly this pattern, and it is worth measuring before assuming the machine is broken." },
    ],
    ms: [
      { question: "Adakah semua bilik melalui satu unit luar?", answer: "Pada multi-split, ya — sebab itulah satu bilik yang gagal tidak menunjuk kepada unit luar. Kapasitinya dikongsi, dan kerosakannya biasanya menjejaskan semua bilik serentak." },
      { question: "Boleh satu unit dalaman diganti sendiri?", answer: "Kerap boleh, jika sistemnya multi-split sepadan dan saiz paip sesuai. Kami sahkan keserasian model dahulu; mencampur jenama dalam satu sistem ialah penjimatan palsu." },
      { question: "Mengapa hanya pada petang?", answer: "Beban bilik itu memuncak ketika itu. Unit marginal dan dinding menghadap barat menghasilkan corak tepat ini, dan wajar diukur sebelum menganggap mesin rosak." },
    ],
    zh: [
      { question: "所有房间共用一台室外机吗？", answer: "一拖多的系统是的 —— 这也正是一间不冷不该指向室外机的原因。能力是共享的，室外机坏了通常所有房间同时出事。" },
      { question: "能单独换一台室内机吗？", answer: "多数可以，前提是配套的一拖多系统、管径也对得上。先确认型号兼容；同一系统里混品牌是假省钱。" },
      { question: "为什么只有下午不冷？", answer: "那间房的负荷在下午冲顶。勉强够用的机器加上西晒墙，正好是这个样子 —— 先量，再判断机器坏没坏。" },
    ],
  },
};
