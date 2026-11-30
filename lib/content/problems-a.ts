import type { ProblemContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Problems 1–4: not cooling · water leaking · not turning on · noisy
   ──────────────────────────────────────────────────────────────────────────── */

export const notCooling: ProblemContent = {
  route: "notCooling",
  slug: "not-cooling",
  name: { en: "Air-cond Not Cooling", ms: "Aircond Tidak Sejuk", zh: "空调不冷" },
  headline: {
    en: "Air-cond running but not cooling? Here is the order we check it in",
    ms: "Aircond menyala tetapi tidak sejuk? Ini urutan pemeriksaan kami",
    zh: "空调有在运转却不冷？这是我们的检查顺序",
  },
  summary: {
    en: "A unit that blows air but never gets cold usually has one of six causes. Four are cheap to fix — two are not. This is how to tell which one you have.",
    ms: "Unit yang menghembus angin tetapi tidak sejuk biasanya mempunyai satu daripada enam punca. Empat murah untuk dibaiki — dua tidak. Ini cara mengenal pastinya.",
    zh: "出风但不冷的空调通常有六种原因，其中四种修起来不贵，两种则不然。以下教您判断属于哪一种。",
  },
  causes: {
    en: [
      { title: "Dirty evaporator coil or filter", body: "The most common cause by a wide margin. When dust and biofilm blanket the coil, air passes over it without losing heat. If airflow is weak and the unit is due a wash, start here." },
      { title: "Low refrigerant from a leak", body: "A sealed system does not consume gas. Low pressure means refrigerant escaped. Ice on the small copper pipe is a strong sign. Gas alone is not the fix — the leak must be found." },
      { title: "Dirty outdoor condenser", body: "If the outdoor unit cannot reject heat, the whole system underperforms. A condenser packed with dust, leaves or lint will cause poor cooling and high current draw." },
      { title: "Failing capacitor", body: "The compressor or fan motor may hum but not start. Capacitors degrade with heat; a weak one is inexpensive to replace and is caught in a proper diagnostic." },
      { title: "Compressor not running", body: "The indoor fan blows room-temperature air. This can be a capacitor, a contactor, a control board or the compressor itself. The diagnostic determines which before any part is quoted." },
      { title: "Undersized unit or wrong settings", body: "A 1.0 HP unit in a large west-facing room will never cool it, and a unit left in Fan or Dry mode will not cool either. We check both before recommending hardware." },
    ],
    ms: [
      { title: "Gegelung penyejat atau penapis kotor", body: "Punca paling biasa dengan jurang yang besar. Apabila habuk dan biofilem menutupi gegelung, udara melaluinya tanpa kehilangan haba. Jika aliran angin lemah dan unit sudah tiba masa dicuci, mulakan di sini." },
      { title: "Refrigeran rendah akibat kebocoran", body: "Sistem tertutup tidak menggunakan gas. Tekanan rendah bermakna refrigeran terlepas. Ais pada paip tembaga kecil ialah tanda kuat. Gas sahaja bukan penyelesaian — kebocoran mesti dicari." },
      { title: "Kondenser luaran kotor", body: "Jika unit luaran tidak dapat membuang haba, seluruh sistem kurang berkesan. Kondenser yang penuh habuk, daun atau serat akan menyebabkan penyejukan lemah dan tarikan arus tinggi." },
      { title: "Kapasitor lemah", body: "Kompressor atau motor kipas mungkin berdengung tetapi tidak bermula. Kapasitor merosot kerana haba; yang lemah murah diganti dan dikesan dalam diagnostik yang betul." },
      { title: "Kompressor tidak berjalan", body: "Kipas dalaman menghembus udara suhu bilik. Ini boleh jadi kapasitor, kontaktor, papan kawalan atau kompressor itu sendiri. Diagnostik menentukan yang mana sebelum apa-apa alat ganti disebut harga." },
      { title: "Unit kecil atau tetapan salah", body: "Unit 1.0 HP dalam bilik besar menghadap barat tidak akan menyejukkannya, dan unit dalam mod Kipas atau Kering juga tidak akan menyejukkan. Kami semak kedua-duanya sebelum mencadangkan perkakasan." },
    ],
    zh: [
      { title: "蒸发器盘管或滤网脏污", body: "最常见的原因，且差距极大。当灰尘与生物膜覆盖盘管，空气经过时无法散热。若风量变弱且已到清洗周期，先从这里查。" },
      { title: "冷媒不足（存在泄漏）", body: "密闭系统不会消耗冷媒。压力偏低说明冷媒已泄漏。细铜管结霜是明显征兆。单加冷媒并非解法 —— 必须找出漏点。" },
      { title: "室外冷凝器脏污", body: "室外机若无法散热，整机性能都会下降。冷凝器被灰尘、落叶或棉絮堵住，会导致制冷差、电流偏高。" },
      { title: "电容老化", body: "压缩机或风扇电机可能只是嗡嗡响而不启动。电容会因高温老化；更换费用不高，正规诊断即可发现。" },
      { title: "压缩机未运转", body: "室内风机吹出的是室温风。原因可能是电容、接触器、控制板或压缩机本体。诊断会先确定是哪一项，再报零件价。" },
      { title: "匹数不足或模式错误", body: "1.0 匹机装在朝西的大房间永远冷不下来；若机器停在送风或除湿模式，也不会制冷。推荐换机前，我们会先确认这两点。" },
    ],
  },
  selfChecks: {
    en: [
      "Clean the filter and confirm airflow improves.",
      "Set the remote to Cool mode, 16–24 °C, fan on High.",
      "Check the outdoor unit is running and its coil is not blocked by dust or objects.",
      "Look for ice on the small copper pipe — if present, stop using it and book a leak check.",
    ],
    ms: [
      "Bersihkan penapis dan pastikan aliran angin bertambah baik.",
      "Tetapkan alat kawalan pada mod Sejuk, 16–24 °C, kipas pada Tinggi.",
      "Semak unit luaran berjalan dan gegelungnya tidak tersekat oleh habuk atau objek.",
      "Periksa ais pada paip tembaga kecil — jika ada, hentikan penggunaan dan tempah semakan kebocoran.",
    ],
    zh: [
      "清洗滤网，确认风量是否改善。",
      "将遥控器设为制冷模式、16–24 °C、风速高。",
      "检查室外机是否运转，盘管有无被灰尘或杂物堵住。",
      "查看细铜管是否结霜 —— 若有，请停止使用并预约检漏。",
    ],
  },
  diagnostic: {
    en: [
      "Measure supply and return air temperature differential.",
      "Read suction and discharge pressures against ambient temperature.",
      "Check compressor and fan current draw.",
      "Test capacitor values under load.",
      "Inspect coil face and blower for fouling.",
      "Leak-test joints, flares and coil if pressure is low.",
    ],
    ms: [
      "Ukur perbezaan suhu udara masuk dan keluar.",
      "Baca tekanan sedutan dan pelepasan berbanding suhu persekitaran.",
      "Semak tarikan arus kompressor dan kipas.",
      "Uji nilai kapasitor di bawah beban.",
      "Periksa permukaan gegelung dan blower untuk kekotoran.",
      "Uji kebocoran sambungan, flare dan gegelung jika tekanan rendah.",
    ],
    zh: [
      "测量送风与回风温差。",
      "对照环境温度读取吸气与排气压力。",
      "检查压缩机与风扇的运行电流。",
      "在负载下测试电容容量。",
      "检视盘管表面与风轮的脏污程度。",
      "压力偏低时，对接口、扩口与盘管做检漏。",
    ],
  },
  repairVsReplace: {
    en: "If the unit is under eight years old and the compressor is sound, repair is almost always the right call — a wash, a capacitor or a leak repair costs a fraction of replacement. If the compressor has failed on a unit over ten years old, or the coil is corroded through, put the money towards a new, more efficient unit and a properly sized installation.",
    ms: "Jika unit berusia bawah lapan tahun dan kompressor masih baik, pembaikan hampir selalu pilihan tepat — cucian, kapasitor atau pembaikan kebocoran berharga sebahagian kecil daripada penggantian. Jika kompressor gagal pada unit melebihi sepuluh tahun, atau gegelung berkarat tembus, gunakan wang itu untuk unit baharu yang lebih cekap dan pemasangan bersaiz betul.",
    zh: "若机龄在八年以下且压缩机状况良好，维修几乎总是正确选择 —— 清洗、换电容或修漏点的费用远低于换机。若十年以上机器的压缩机已损坏，或盘管已锈穿，把这笔钱投入更节能的新机与规格正确的安装更划算。",
  },
  prevention: {
    en: [
      "Service every 3–4 months and chemical-wash every 12–18 months.",
      "Rinse the outdoor condenser every few months if it faces a road or a dusty area.",
      "Never ignore ice on the pipes — it always gets worse.",
      "Keep the remote out of Fan mode in hot weather.",
    ],
    ms: [
      "Servis setiap 3–4 bulan dan cuci kimia setiap 12–18 bulan.",
      "Bilas kondenser luaran setiap beberapa bulan jika ia menghadap jalan atau kawasan berhabuk.",
      "Jangan abaikan ais pada paip — ia sentiasa menjadi lebih teruk.",
      "Jauhkan alat kawalan daripada mod Kipas semasa cuaca panas.",
    ],
    zh: [
      "每 3–4 个月保养、每 12–18 个月化学清洗。",
      "室外机若临街或处于多尘环境，每隔数月冲洗冷凝器。",
      "切勿忽视管路结霜 —— 它只会越来越严重。",
      "炎热天气别让遥控器停在送风模式。",
    ],
  },
  primaryService: "chemicalWash",
  faqs: {
    en: [
      { question: "Can I just top up the gas?", answer: "Only if the system genuinely tested low and the leak has been found. Adding gas to a dirty or leaking unit is the most common way customers pay twice for the same problem." },
      { question: "Why does it cool at night but not in the afternoon?", answer: "Classic low-charge or dirty-condenser behaviour. As ambient temperature rises, the system's ability to reject heat falls. It is a useful clue to give the technician." },
      { question: "How much does a diagnosis cost?", answer: "A diagnostic fee applies and is credited against the repair if you proceed on the same visit. We confirm the amount before starting." },
    ],
    ms: [
      { question: "Bolehkah saya hanya tambah gas?", answer: "Hanya jika sistem benar-benar diuji rendah dan kebocoran telah ditemui. Menambah gas pada unit kotor atau bocor ialah cara paling biasa pelanggan membayar dua kali untuk masalah yang sama." },
      { question: "Mengapa ia sejuk pada waktu malam tetapi tidak pada petang?", answer: "Perilaku klasik cas rendah atau kondenser kotor. Apabila suhu persekitaran meningkat, keupayaan sistem membuang haba menurun. Ini petunjuk berguna untuk diberikan kepada juruteknik." },
      { question: "Berapa kos diagnosis?", answer: "Bayaran diagnostik dikenakan dan dikreditkan ke dalam pembaikan jika anda meneruskan pada lawatan yang sama. Kami sahkan jumlahnya sebelum bermula." },
    ],
    zh: [
      { question: "可以直接加冷媒吗？", answer: "只有在实测压力偏低、且已找到漏点时才适合。对脏污或漏气的机器加冷媒，是客户为同一个问题付两次钱最常见的方式。" },
      { question: "为什么晚上会冷，下午却不冷？", answer: "这是冷媒偏低或冷凝器脏污的典型表现。环境温度升高时，系统散热能力下降。这是很有用的线索，请告知技师。" },
      { question: "诊断要多少钱？", answer: "会收取诊断费；若您在同一次上门继续维修，费用可折抵。我们会在开始前确认金额。" },
    ],
  },
};

export const waterLeaking: ProblemContent = {
  route: "waterLeaking",
  slug: "water-leaking",
  name: { en: "Air-cond Leaking Water", ms: "Aircond Bocor Air", zh: "空调漏水" },
  headline: {
    en: "Water dripping from your air-cond: causes, risks and what to do now",
    ms: "Air menitis dari aircond anda: punca, risiko dan apa yang perlu dibuat sekarang",
    zh: "空调滴水：原因、风险与现在该怎么做",
  },
  summary: {
    en: "Indoor water leaks are rarely the unit 'sweating'. They are a drainage problem, an icing problem or a levelling problem — and they can damage ceilings, wiring and flooring fast.",
    ms: "Kebocoran air dalaman jarang disebabkan unit 'berpeluh'. Ia masalah saliran, masalah pembekuan ais atau masalah aras — dan boleh merosakkan siling, pendawaian serta lantai dengan cepat.",
    zh: "室内漏水很少是「机器出汗」。它通常是排水、结冰或水平问题 —— 而且可能很快损坏天花板、线路与地板。",
  },
  causes: {
    en: [
      { title: "Blocked drain pipe", body: "The single most common cause. Dust, biofilm and insect nests block the condensate line; water backs up in the tray and overflows. A quick blow-through or flush usually solves it." },
      { title: "Dirty drain pan or clogged tray outlet", body: "Slime builds up in the pan and blocks the outlet even when the pipe is clear. Cleaning the tray is part of every proper service." },
      { title: "Frozen evaporator coil", body: "When airflow is restricted or charge is low, the coil ices over. When it melts, water volume exceeds what the tray can handle. Fixing the cause — not just thawing — is essential." },
      { title: "Improper slope or a sagging drain line", body: "Condensate must run downhill. A line that sags, or a unit installed without a slight fall towards the drain, pools water and eventually overflows." },
      { title: "Unit not level", body: "If the indoor unit is tilted the wrong way, water collects on the wrong side of the tray and drips past the casing instead of draining." },
      { title: "Cracked tray or loose connection", body: "Age and heat embrittle plastic trays. A hairline crack will seep continuously and is only visible with the casing off." },
    ],
    ms: [
      { title: "Paip saliran tersumbat", body: "Punca paling biasa. Habuk, biofilem dan sarang serangga menyekat laluan kondensat; air terkumpul dalam dulang dan melimpah. Tiupan atau bilasan pantas biasanya menyelesaikannya." },
      { title: "Dulang saliran kotor atau alur tersumbat", body: "Lendir terkumpul dalam dulang dan menyekat alur walaupun paipnya bersih. Membersihkan dulang ialah sebahagian daripada setiap servis yang betul." },
      { title: "Gegelung penyejat beku", body: "Apabila aliran udara terhad atau cas rendah, gegelung menjadi ais. Apabila ia cair, isipadu air melebihi keupayaan dulang. Membaiki puncanya — bukan hanya mencairkan — amat penting." },
      { title: "Cerun tidak betul atau paip saliran melendut", body: "Kondensat mesti mengalir ke bawah. Paip yang melendut, atau unit dipasang tanpa sedikit kecondongan ke arah saliran, mengumpul air dan akhirnya melimpah." },
      { title: "Unit tidak rata", body: "Jika unit dalaman condong ke arah yang salah, air terkumpul di sisi dulang yang salah dan menitis melepasi selongsong dan bukan melalui saliran." },
      { title: "Dulang retak atau sambungan longgar", body: "Haba dan usia menjadikan dulang plastik rapuh. Retakan halus akan meresap berterusan dan hanya kelihatan apabila selongsong dibuka." },
    ],
    zh: [
      { title: "排水管堵塞", body: "最常见的原因。灰尘、生物膜与虫巢堵住冷凝水管，水在接水盘积满后溢出。通常一次疏通或冲洗即可解决。" },
      { title: "接水盘脏污或排水口堵塞", body: "黏液在盘内堆积，即使管道畅通也会堵住出口。清洁接水盘是每一次正规保养的必备项目。" },
      { title: "蒸发器结冰", body: "风量受限或冷媒偏低时，盘管结冰。冰融化后的水量超出接水盘负荷。关键在于治本 —— 而不只是除冰。" },
      { title: "坡度不当或排水管下垂", body: "冷凝水必须顺坡流下。管道下垂，或安装时未朝排水方向微倾，积水最终会溢出。" },
      { title: "机器不水平", body: "室内机若向错误方向倾斜，水会积在接水盘的另一侧，从外壳缝隙滴出而不是排走。" },
      { title: "接水盘破裂或接口松脱", body: "高温与老化让塑料盘变脆。细微裂纹会持续渗水，只有拆开外壳才看得见。" },
    ],
  },
  selfChecks: {
    en: [
      "Switch the unit off at the remote and, if water is near electrics, at the breaker.",
      "Check the filter — a fully blocked filter can cause icing and overflow.",
      "Look at the outdoor drain outlet: if no water is coming out, the line is blocked.",
      "Place a bucket and towel, and note roughly how fast it drips — useful for the technician.",
    ],
    ms: [
      "Matikan unit pada alat kawalan dan, jika air berhampiran elektrik, pada pemutus litar.",
      "Periksa penapis — penapis yang tersumbat sepenuhnya boleh menyebabkan ais dan limpahan.",
      "Lihat alur saliran luar: jika tiada air keluar, laluan tersumbat.",
      "Letakkan baldi dan tuala, dan catat kira-kira berapa cepat ia menitis — berguna untuk juruteknik.",
    ],
    zh: [
      "先用遥控器关机；若水接近电气部位，请关掉断路器。",
      "检查滤网 —— 完全堵塞的滤网会造成结冰与溢水。",
      "查看室外排水口：若没有水流出，说明管道堵塞。",
      "放上水桶与毛巾，并记录大约滴落速度 —— 对技师很有帮助。",
    ],
  },
  diagnostic: {
    en: [
      "Trace the full condensate path from tray to outdoor outlet.",
      "Check the tray for slime, cracks and correct seating.",
      "Measure the unit's level in both directions.",
      "Check for coil icing and airflow restriction.",
      "Verify drain slope and look for sagging pipe runs.",
    ],
    ms: [
      "Jejaki laluan kondensat penuh dari dulang ke alur luaran.",
      "Periksa dulang untuk lendir, retakan dan kedudukan yang betul.",
      "Ukur aras unit dalam kedua-dua arah.",
      "Semak pembekuan gegelung dan sekatan aliran udara.",
      "Sahkan cerun saliran dan cari laluan paip yang melendut.",
    ],
    zh: [
      "沿接水盘至室外排水口全程追查冷凝水路。",
      "检查接水盘是否有黏液、裂纹及安装是否到位。",
      "两个方向测量机器水平。",
      "检查盘管结冰与风量受阻情况。",
      "确认排水坡度并排查下垂管段。",
    ],
  },
  repairVsReplace: {
    en: "Almost every water leak is repairable, and most are inexpensive — a drain flush, a tray clean, a re-levelling. Replacement only becomes relevant if the tray is cracked in a way that cannot be sealed, or if the unit's casing has deformed with age. Ceiling and wall damage from an ignored leak, however, quickly costs more than the repair.",
    ms: "Hampir setiap kebocoran air boleh dibaiki, dan kebanyakannya tidak mahal — bilasan saliran, cucian dulang, penyejajaran semula. Penggantian hanya relevan jika dulang retak sehingga tidak boleh dimeterai, atau selongsong unit telah berubah bentuk kerana usia. Namun, kerosakan siling dan dinding akibat kebocoran yang diabaikan cepat menelan kos lebih tinggi daripada pembaikan.",
    zh: "几乎每个漏水问题都能修，且多数不贵 —— 疏通排水、清洁接水盘、重新找平。只有在接水盘裂到无法密封，或外壳因老化变形时，才需要考虑换机。但若放任不管，天花板与墙面的修复费用很快会超过维修本身。",
  },
  prevention: {
    en: [
      "Have the drain flushed at every service, not just when it leaks.",
      "Service before the rainy season, when humidity and condensate volume peak.",
      "Do not block airflow with furniture or curtains — restricted airflow causes icing.",
      "Fix the first drip immediately; overflow damage is always worse than the repair.",
    ],
    ms: [
      "Bilas saliran pada setiap servis, bukan hanya apabila bocor.",
      "Servis sebelum musim hujan, apabila kelembapan dan isipadu kondensat memuncak.",
      "Jangan sekat aliran udara dengan perabot atau langsir — aliran terhad menyebabkan ais.",
      "Baiki titisan pertama dengan segera; kerosakan limpahan sentiasa lebih teruk daripada pembaikan.",
    ],
    zh: [
      "每次保养都要冲洗排水，而不是等到漏水才做。",
      "在雨季前保养，此时湿度与冷凝水量最高。",
      "别让家具或窗帘挡住出风 —— 风量受限会结冰。",
      "第一滴漏水就立刻处理；泡水的损失永远比维修更严重。",
    ],
  },
  safety: {
    en: "Water and electricity do not mix. If water is running near the indoor unit's electrical box, the wall socket or any wiring, switch off the breaker before touching anything and do not use the unit until it has been inspected.",
    ms: "Air dan elektrik tidak boleh bercampur. Jika air mengalir berhampiran kotak elektrik unit dalaman, soket dinding atau mana-mana pendawaian, matikan pemutus litar sebelum menyentuh apa-apa dan jangan gunakan unit sehingga ia diperiksa.",
    zh: "水与电绝不能相遇。若水靠近室内机电气盒、墙插或任何线路，请先关掉断路器再处理，并在检查完成前不要使用该空调。",
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Is a leaking air-cond dangerous?", answer: "The leak itself is not, but water reaching electrical components is. It also damages ceilings and encourages mould. Treat it as urgent if the drip is near wiring or above a bed or socket." },
      { question: "Can I keep using it while it leaks?", answer: "Short answer: no. Continued use risks electrical contact and makes ceiling damage worse. Switch it off until it is checked." },
      { question: "Why does it leak only sometimes?", answer: "Intermittent leaks usually track humidity or icing cycles — it drips heavily on humid days or after long runs. That pattern points to a partially blocked drain or marginal airflow." },
    ],
    ms: [
      { question: "Adakah aircond bocor berbahaya?", answer: "Kebocoran itu sendiri tidak, tetapi air yang sampai ke komponen elektrik berbahaya. Ia juga merosakkan siling dan menggalakkan kulat. Anggap ia kecemasan jika titisan berhampiran pendawaian atau di atas katil atau soket." },
      { question: "Bolehkah saya terus menggunakannya semasa bocor?", answer: "Jawapan ringkas: tidak. Penggunaan berterusan berisiko sentuhan elektrik dan memburukkan kerosakan siling. Matikan sehingga diperiksa." },
      { question: "Mengapa ia bocor hanya kadang-kadang?", answer: "Kebocoran berselang biasanya mengikut kelembapan atau kitaran ais — ia menitis lebat pada hari lembap atau selepas penggunaan panjang. Corak itu menunjukkan saliran tersumbat separa atau aliran udara marginal." },
    ],
    zh: [
      { question: "空调漏水危险吗？", answer: "漏水本身不危险，但水接触到电气部件就危险了。它还会损坏天花板并滋生霉菌。若滴水靠近线路，或在床铺、插座上方，应视为紧急情况。" },
      { question: "漏水时还能继续使用吗？", answer: "简短回答：不可以。继续使用有触电风险，也会加重天花板损坏。请关机等待检查。" },
      { question: "为什么只是偶尔漏水？", answer: "间歇性漏水通常跟湿度或结冰周期有关 —— 潮湿天或长时间运行后滴得特别多。这种规律指向排水部分堵塞或风量偏弱。" },
    ],
  },
};

export const noisy: ProblemContent = {
  route: "noisy",
  slug: "noisy",
  name: { en: "Noisy Air-cond", ms: "Aircond Bising", zh: "空调噪音" },
  headline: {
    en: "Rattling, humming or grinding: what each air-cond noise means",
    ms: "Berbunyi, berdengung atau mengisar: apa maksud setiap bunyi aircond",
    zh: "咔哒、嗡嗡或摩擦声：每种空调异响代表什么",
  },
  summary: {
    en: "The type of noise tells you where the problem is. A rattle is mechanical, a hum is electrical, a grind is serious. Here is how to read it before it becomes a breakdown.",
    ms: "Jenis bunyi memberitahu anda di mana masalahnya. Bunyi bergetar ialah mekanikal, dengung ialah elektrik, bunyi mengisar serius. Ini cara membacanya sebelum menjadi kerosakan.",
    zh: "噪音的类型会告诉你问题在哪。咔哒声是机械问题，嗡嗡声是电气问题，摩擦声则很严重。以下教您在演变成故障前读懂它。",
  },
  causes: {
    en: [
      { title: "Loose fan blade or dirt imbalance", body: "A blower wheel with uneven dirt build-up becomes unbalanced and vibrates. Cleaning the wheel often removes the noise entirely." },
      { title: "Worn blower bearing", body: "A dry or worn bearing produces a persistent whine or rumble that gets worse over weeks. It is inexpensive to replace and cheap to ignore until the motor seizes." },
      { title: "Loose mounting or bracket", body: "Vibration transmitted into the wall or ceiling sounds much louder than the unit itself. Tightening or re-seating the bracket can solve it in minutes." },
      { title: "Debris in the outdoor unit", body: "Leaves, twigs or a plastic bag caught in the condenser fan cause a rhythmic ticking. It is also a fire and motor-damage risk." },
      { title: "Electrical hum from a failing capacitor or contactor", body: "A loud 50 Hz hum, sometimes with a click that never quite starts the compressor, points to electrical components rather than mechanical ones." },
      { title: "Compressor wear", body: "A deep grinding or knocking from the outdoor unit is the most serious sound. Stop using the unit and get it assessed — continued running can destroy the compressor." },
    ],
    ms: [
      { title: "Bilah kipas longgar atau tidak seimbang kerana kotoran", body: "Roda blower dengan himpunan kotoran tidak sekata menjadi tidak seimbang dan bergetar. Membersihkan roda selalunya menghilangkan bunyi sepenuhnya." },
      { title: "Bearing blower haus", body: "Bearing kering atau haus menghasilkan desiran atau gemuruh berterusan yang semakin teruk dalam beberapa minggu. Murah untuk diganti dan murah untuk diabaikan sehingga motor tersekat." },
      { title: "Pemasangan atau braket longgar", body: "Getaran yang disalurkan ke dinding atau siling kedengaran jauh lebih kuat daripada unit itu sendiri. Mengetatkan atau memasang semula braket boleh menyelesaikannya dalam beberapa minit." },
      { title: "Serpihan dalam unit luaran", body: "Daun, ranting atau beg plastik yang tersangkut pada kipas kondenser menyebabkan ketukan berirama. Ia juga risiko kebakaran dan kerosakan motor." },
      { title: "Dengung elektrik daripada kapasitor atau kontaktor yang gagal", body: "Dengung 50 Hz yang kuat, kadang-kadang dengan klik yang tidak memulakan kompressor, menunjukkan komponen elektrik dan bukan mekanikal." },
      { title: "Kehausan kompressor", body: "Bunyi mengisar atau mengetuk dalam dari unit luaran ialah bunyi paling serius. Hentikan penggunaan dan dapatkan penilaian — penggunaan berterusan boleh merosakkan kompressor." },
    ],
    zh: [
      { title: "风叶松动或脏污失衡", body: "风轮积污不均会失去平衡并产生振动。清洁风轮往往就能彻底消除噪音。" },
      { title: "风轮轴承磨损", body: "干涩或磨损的轴承会发出持续的啸叫或低鸣，数周内逐渐加重。更换不贵，但放着不管直到电机卡死就不便宜了。" },
      { title: "安装或挂架松动", body: "振动传导到墙面或天花板，听起来比机器本身响得多。锁紧或重新固定挂架，几分钟就能解决。" },
      { title: "室外机内有异物", body: "落叶、树枝或塑料袋卡在冷凝风扇上，会产生有节奏的敲击声，同时是火灾与电机损坏的隐患。" },
      { title: "电容或接触器故障造成的电气嗡鸣", body: "响亮的 50 Hz 嗡鸣，有时伴随「咔」一声却始终启动不了压缩机，指向电气部件而非机械部件。" },
      { title: "压缩机磨损", body: "室外机传出低沉的摩擦声或敲击声是最严重的讯号。请停止使用并送检 —— 继续运转可能直接毁掉压缩机。" },
    ],
  },
  selfChecks: {
    en: [
      "Identify whether the noise comes from the indoor or outdoor unit.",
      "Note when it happens: on start-up, constantly, or only at certain fan speeds.",
      "Clean the filter and check nothing is touching the casing.",
      "Look into the outdoor unit for visible debris — do not reach inside.",
    ],
    ms: [
      "Kenal pasti sama ada bunyi datang dari unit dalaman atau luaran.",
      "Catat bila ia berlaku: semasa mula, berterusan, atau hanya pada kelajuan kipas tertentu.",
      "Bersihkan penapis dan pastikan tiada apa-apa menyentuh selongsong.",
      "Lihat ke dalam unit luaran untuk serpihan yang kelihatan — jangan masukkan tangan.",
    ],
    zh: [
      "先分辨噪音来自室内机还是室外机。",
      "记录出现时机：启动时、持续不断，或只在某个风速档。",
      "清洁滤网，并确认没有东西碰到外壳。",
      "查看室外机是否有明显异物 —— 切勿把手伸进去。",
    ],
  },
  diagnostic: {
    en: [
      "Isolate the sound to a specific component by controlled running.",
      "Check blower wheel balance and bearing play.",
      "Verify bracket and casing fixings.",
      "Inspect condenser fan for debris and blade damage.",
      "Test capacitor and contactor under load.",
      "Measure compressor vibration and current draw.",
    ],
    ms: [
      "Asingkan bunyi kepada komponen tertentu melalui penggunaan terkawal.",
      "Semak keseimbangan roda blower dan kelegaan bearing.",
      "Sahkan pengikat braket dan selongsong.",
      "Periksa kipas kondenser untuk serpihan dan kerosakan bilah.",
      "Uji kapasitor dan kontaktor di bawah beban.",
      "Ukur getaran dan tarikan arus kompressor.",
    ],
    zh: [
      "通过分段运行，把噪音定位到具体部件。",
      "检查风轮平衡与轴承间隙。",
      "确认挂架与外壳的紧固情况。",
      "检查冷凝风扇是否有异物与叶片损伤。",
      "在负载下测试电容与接触器。",
      "测量压缩机振动与运行电流。",
    ],
  },
  repairVsReplace: {
    en: "Most noises are cheap: a clean, a bearing, a tightened bracket. Grinding from the compressor is the exception — if the compressor is failing on an older unit, replacement is usually more sensible than a compressor swap. We will give you the repair figure and the replacement figure side by side.",
    ms: "Kebanyakan bunyi murah: cucian, bearing, braket diketatkan. Bunyi mengisar dari kompressor ialah pengecualian — jika kompressor gagal pada unit lama, penggantian biasanya lebih wajar daripada menukar kompressor. Kami akan berikan angka pembaikan dan penggantian bersebelahan.",
    zh: "多数噪音都不贵：清洁、换轴承、锁紧挂架。压缩机摩擦声是例外 —— 老机器压缩机若已损坏，换机通常比换压缩机更合理。我们会把维修价与换机价并列给您。",
  },
  prevention: {
    en: [
      "Clean filters regularly — dirt is the root of most vibration.",
      "Have the blower wheel cleaned during every chemical wash.",
      "Keep the outdoor unit clear of leaves and stored items.",
      "Investigate new noises early; they rarely resolve themselves.",
    ],
    ms: [
      "Bersihkan penapis secara berkala — kotoran ialah punca kebanyakan getaran.",
      "Pastikan roda blower dibersihkan pada setiap cuci kimia.",
      "Jauhkan unit luaran daripada daun dan barang simpanan.",
      "Siasat bunyi baharu lebih awal; ia jarang hilang sendiri.",
    ],
    zh: [
      "定期清洁滤网 —— 脏污是多数振动的根源。",
      "每次化学清洗都要清洁风轮。",
      "保持室外机周围无落叶与堆放物。",
      "出现新噪音要及早排查，它很少会自己消失。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Is a noisy air-cond an emergency?", answer: "A rattle or hum is usually not. A grinding or knocking from the outdoor unit is — stop using it and get it checked before the compressor is damaged." },
      { question: "Can I fix the noise myself?", answer: "You can clean filters and check for loose items around the unit. Do not open the casing or reach into the outdoor fan — capacitors hold charge and blades can start without warning." },
      { question: "Why is it noisier at night?", answer: "Background noise drops, so the same unit sounds louder. Cooler air also changes fan load slightly. If it is genuinely louder, bearing wear is the usual reason." },
    ],
    ms: [
      { question: "Adakah aircond bising kecemasan?", answer: "Bunyi bergetar atau dengung biasanya tidak. Bunyi mengisar atau mengetuk dari unit luaran ialah kecemasan — hentikan penggunaan dan periksa sebelum kompressor rosak." },
      { question: "Bolehkah saya baiki bunyi itu sendiri?", answer: "Anda boleh membersihkan penapis dan memeriksa barang longgar di sekeliling unit. Jangan buka selongsong atau masukkan tangan ke kipas luaran — kapasitor menyimpan cas dan bilah boleh berpusing tanpa amaran." },
      { question: "Mengapa ia lebih bising pada waktu malam?", answer: "Bunyi latar belakang menurun, jadi unit yang sama kedengaran lebih kuat. Udara lebih sejuk juga mengubah beban kipas sedikit. Jika ia benar-benar lebih kuat, kehausan bearing ialah sebab biasa." },
    ],
    zh: [
      { question: "空调噪音算紧急吗？", answer: "咔哒或嗡鸣通常不算。室外机传出摩擦或敲击声则算 —— 请停止使用并在压缩机受损前检查。" },
      { question: "可以自己处理噪音吗？", answer: "您可以清洁滤网、检查机器周围是否有松动物品。请勿打开外壳或伸手进室外风扇 —— 电容仍带电，扇叶也可能突然启动。" },
      { question: "为什么晚上特别吵？", answer: "背景噪音降低，同一台机器听起来更响。夜间气温较低也会略微改变风扇负载。若确实变得更响，通常是轴承磨损。" },
    ],
  },
};
