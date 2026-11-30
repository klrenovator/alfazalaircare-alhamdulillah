import type { ProblemContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Problems 5–8: bad smell · freezing · weak airflow · compressor
   ──────────────────────────────────────────────────────────────────────────── */

export const badSmell: ProblemContent = {
  route: "badSmell",
  slug: "bad-smell",
  name: { en: "Air-cond Smells Bad", ms: "Aircond Berbau", zh: "空调异味" },
  headline: {
    en: "Why your air-cond smells musty — and why spraying it will not fix it",
    ms: "Mengapa aircond anda berbau hapak — dan mengapa menyemburnya tidak akan menyelesaikannya",
    zh: "空调为什么有霉味 —— 以及为什么喷香氛解决不了",
  },
  summary: {
    en: "A musty smell means microbial growth on the coil or in the drain pan. Air fresheners mask it; only a proper clean removes the colony and the food source it lives on.",
    ms: "Bau hapak bermakna pertumbuhan mikroba pada gegelung atau dalam dulang saliran. Penyegar udara menyembunyikannya; hanya cucian betul yang menghilangkan koloni dan sumber makanannya.",
    zh: "霉味意味着盘管或接水盘上长了微生物。香氛只能掩盖，唯有正规清洗才能去除菌落及其赖以生存的污垢。",
  },
  causes: {
    en: [
      { title: "Mould and biofilm on the evaporator coil", body: "The coil stays wet for hours after every cycle. Combined with dust, that is a perfect growing surface. This is the number one cause of musty air-cond smell." },
      { title: "Slime in the drain pan", body: "Standing condensate in a dirty tray breeds bacteria and produces a sour, stagnant smell that gets pushed into the room with the air." },
      { title: "Dirty blower wheel", body: "The blower collects a sticky film of dust and moisture that harbours odour-causing organisms and reduces airflow at the same time." },
      { title: "Clogged or dry drain trap", body: "A dry trap lets sewer or drain odours travel back up the condensate line — a distinct, sharper smell than mould." },
      { title: "Dead pests or debris in the casing", body: "Insects and small lizards get inside units. The resulting smell is strong and unmistakable, and needs the casing opened to remove." },
      { title: "New unit 'plastic smell'", body: "Genuinely new units can smell of manufacturing oils for a few days. If it persists beyond two weeks, treat it as a cleaning issue." },
    ],
    ms: [
      { title: "Kulat dan biofilem pada gegelung penyejat", body: "Gegelung kekal basah selama berjam-jam selepas setiap kitaran. Digabungkan dengan habuk, itu permukaan tumbuh yang sempurna. Ini punca nombor satu bau hapak aircond." },
      { title: "Lendir dalam dulang saliran", body: "Kondensat bertakung dalam dulang kotor membiak bakteria dan menghasilkan bau masam dan bertakung yang ditolak ke dalam bilik bersama udara." },
      { title: "Roda blower kotor", body: "Blower mengumpul filem melekit habuk dan kelembapan yang menempatkan organisma penyebab bau dan pada masa sama mengurangkan aliran udara." },
      { title: "Perangkap saliran tersumbat atau kering", body: "Perangkap kering membolehkan bau pembetung atau saliran naik semula melalui laluan kondensat — bau yang lebih tajam daripada kulat." },
      { title: "Haiwan mati atau serpihan dalam selongsong", body: "Serangga dan cicak kecil masuk ke dalam unit. Bau yang terhasil kuat dan tidak dapat disalah tafsir, dan perlu selongsong dibuka untuk dibuang." },
      { title: "'Bau plastik' unit baharu", body: "Unit baharu yang benar-benar baharu boleh berbau minyak pembuatan selama beberapa hari. Jika ia berterusan melebihi dua minggu, anggap ia isu cucian." },
    ],
    zh: [
      { title: "蒸发器盘管上的霉菌与生物膜", body: "每次停机后盘管会保持湿润数小时，加上灰尘就是完美的培养基。这是空调霉味的头号原因。" },
      { title: "接水盘内的黏液", body: "脏盘中的滞留冷凝水滋生细菌，产生酸腐、闷滞的气味，并随出风被吹进房间。" },
      { title: "风轮脏污", body: "风轮会积一层灰尘与水分混合的黏膜，既滋生异味微生物，也同时降低风量。" },
      { title: "排水存水弯堵塞或干涸", body: "存水弯干涸后，下水道气味会沿冷凝水管倒灌 —— 这种气味比霉味更刺鼻。" },
      { title: "外壳内有死虫或杂物", body: "昆虫和小壁虎会钻进机内。产生的气味强烈且难以错认，必须拆开外壳清除。" },
      { title: "新机的「塑料味」", body: "全新机器可能带有几天制造油的气味。若超过两周仍在，就应按清洗问题处理。" },
    ],
  },
  selfChecks: {
    en: [
      "Clean or replace the filter and see if the smell reduces.",
      "Check whether the smell is stronger at start-up or continuous.",
      "Sniff near the drain outlet outside — a sewer-like smell points to the trap.",
      "Do not use aerosol 'coil cleaners' sold for consumer use; they often make it worse.",
    ],
    ms: [
      "Bersihkan atau ganti penapis dan lihat sama ada bau berkurangan.",
      "Periksa sama ada bau lebih kuat semasa mula atau berterusan.",
      "Hidu berhampiran alur saliran di luar — bau seperti pembetung menunjukkan perangkap.",
      "Jangan guna 'pencuci gegelung' aerosol untuk pengguna; ia sering memburukkan keadaan.",
    ],
    zh: [
      "清洗或更换滤网，观察气味是否减轻。",
      "确认气味是开机时更重还是持续存在。",
      "闻一下室外排水口 —— 若像下水道味，问题在存水弯。",
      "不要使用市售的喷雾式「盘管清洁剂」，往往越喷越糟。",
    ],
  },
  diagnostic: {
    en: [
      "Inspect coil face, blower and tray for visible biological growth.",
      "Check the drain trap condition and drain flow.",
      "Open the casing to check for debris or pests.",
      "Assess whether a wash or a full overhaul is required.",
      "Confirm the smell is gone with a post-clean run test.",
    ],
    ms: [
      "Periksa permukaan gegelung, blower dan dulang untuk pertumbuhan biologi yang kelihatan.",
      "Semak keadaan perangkap saliran dan aliran saliran.",
      "Buka selongsong untuk memeriksa serpihan atau haiwan perosak.",
      "Nilai sama ada cucian atau overhaul penuh diperlukan.",
      "Sahkan bau hilang dengan ujian penggunaan selepas cucian.",
    ],
    zh: [
      "检查盘管表面、风轮与接水盘是否有可见的生物滋生。",
      "检查存水弯状况与排水流量。",
      "拆开外壳查看杂物或虫害。",
      "评估需要清洗还是整机大修。",
      "清洗后运行测试，确认气味已消除。",
    ],
  },
  repairVsReplace: {
    en: "Smell is almost always a cleaning problem, not a replacement problem. A chemical wash fixes the majority; a full overhaul fixes the rest. Replacement is only warranted if the coil's fins have corroded to the point where they hold moisture permanently — and that is visible on inspection.",
    ms: "Bau hampir selalu masalah cucian, bukan masalah penggantian. Cuci kimia menyelesaikan majoriti; overhaul penuh menyelesaikan selebihnya. Penggantian hanya wajar jika sirip gegelung telah berkarat sehingga menahan kelembapan secara kekal — dan itu kelihatan semasa pemeriksaan.",
    zh: "异味几乎总是清洗问题，而不是换机问题。化学清洗能解决大多数，整机大修解决其余。只有当盘管翅片锈蚀到会长期滞留水分时才需要换机 —— 这在检查时看得见。",
  },
  prevention: {
    en: [
      "Run the fan for 10–15 minutes after switching to off, to dry the coil.",
      "Service every 3–4 months and chemical-wash yearly in humid areas.",
      "Keep the drain trap wet in units that are used seasonally.",
      "Never block airflow — a damp, air-starved coil grows mould faster.",
    ],
    ms: [
      "Jalankan kipas selama 10–15 minit selepas mematikan penyejukan, untuk mengeringkan gegelung.",
      "Servis setiap 3–4 bulan dan cuci kimia setiap tahun di kawasan lembap.",
      "Kekalkan perangkap saliran basah pada unit yang digunakan secara bermusim.",
      "Jangan sekat aliran udara — gegelung lembap yang kekurangan udara menumbuhkan kulat lebih cepat.",
    ],
    zh: [
      "关机前先开送风 10–15 分钟，吹干盘管。",
      "潮湿地区每 3–4 个月保养、每年化学清洗。",
      "季节性使用的机器要保持存水弯有水。",
      "切勿阻挡风量 —— 潮湿缺氧的盘管长霉更快。",
    ],
  },
  primaryService: "chemicalWash",
  faqs: {
    en: [
      { question: "Will a chemical wash remove the smell completely?", answer: "In most cases yes, because the source — the biological growth — is removed. If the smell returns within weeks, the underlying cause (usually restricted airflow or a wet trap) has not been addressed, and we will check that." },
      { question: "Can I use a disinfectant spray?", answer: "Consumer sprays treat the surface, not the colony inside the coil. They can also leave residue that traps more dust. We do not recommend them." },
      { question: "Is the smell a health risk?", answer: "Prolonged exposure to mould spores can aggravate allergies and asthma. If occupants have symptoms, treat it as a priority rather than a cosmetic issue." },
    ],
    ms: [
      { question: "Adakah cuci kimia menghilangkan bau sepenuhnya?", answer: "Dalam kebanyakan kes ya, kerana puncanya — pertumbuhan biologi — dibuang. Jika bau kembali dalam beberapa minggu, punca asas (biasanya aliran udara terhad atau perangkap basah) belum ditangani, dan kami akan menyemaknya." },
      { question: "Bolehkah saya guna semburan disinfektan?", answer: "Semburan pengguna merawat permukaan, bukan koloni di dalam gegelung. Ia juga boleh meninggalkan sisa yang memerangkap lebih banyak habuk. Kami tidak mengesyorkannya." },
      { question: "Adakah bau itu risiko kesihatan?", answer: "Pendedahan berpanjangan kepada spora kulat boleh memburukkan alahan dan asma. Jika penghuni mempunyai simptom, anggap ia keutamaan dan bukan isu kosmetik." },
    ],
    zh: [
      { question: "化学清洗能彻底消除异味吗？", answer: "多数情况可以，因为源头（生物滋生）已被清除。若数周内气味回来，说明根本原因（通常是风量受阻或存水弯潮湿）未被处理，我们会再检查。" },
      { question: "可以用消毒喷雾吗？", answer: "市售喷雾只处理表面，触及不到盘管内部的菌落，还可能留下黏性残留吸附更多灰尘。我们不建议使用。" },
      { question: "异味是健康风险吗？", answer: "长期接触霉菌孢子会加重过敏与哮喘。若居住者已有症状，应视为优先事项而非外观问题。" },
    ],
  },
};

export const freezing: ProblemContent = {
  route: "freezing",
  slug: "freezing",
  name: { en: "Air-cond Freezing Up", ms: "Aircond Berais", zh: "空调结冰" },
  headline: {
    en: "Ice on your air-cond pipes: what it means and why it always gets worse",
    ms: "Ais pada paip aircond anda: apa maknanya dan mengapa ia sentiasa menjadi lebih teruk",
    zh: "空调管路结冰：代表什么，以及为什么只会越来越糟",
  },
  summary: {
    en: "Ice is a symptom, never a condition to live with. It means the coil is running below freezing, and that stops cooling, strains the compressor and can flood your room when it melts.",
    ms: "Ais ialah simptom, bukan keadaan untuk dibiarkan. Ia bermakna gegelung beroperasi di bawah takat beku, menghentikan penyejukan, membebankan kompressor dan boleh membanjiri bilik anda apabila cair.",
    zh: "结冰是一个症状，绝不是可以放着不管的状态。它意味着盘管温度低于冰点，制冷停止、压缩机过载，融冰时还可能淹水。",
  },
  causes: {
    en: [
      { title: "Restricted airflow", body: "Blocked filters, a fouled coil or furniture in front of the return air path drop the coil temperature below freezing. This is the most common cause and the cheapest to fix." },
      { title: "Low refrigerant charge", body: "Less refrigerant means lower suction pressure, which means a colder coil. Ice forms on the larger pipe first. This always indicates a leak." },
      { title: "Faulty blower motor", body: "If the indoor fan runs slowly or not at all, the coil stops absorbing heat and ices over within an hour." },
      { title: "Faulty thermistor or control", body: "A sensor reading the wrong temperature can keep the compressor running past the point where ice forms." },
      { title: "Oversized unit in a small room", body: "A unit that cools too fast cycles short, never drying the coil fully, and can ice up in high humidity." },
      { title: "Blocked capillary tube or expansion valve", body: "A restriction in the metering device causes a pressure drop that freezes the coil — a job for a technician, not a DIY fix." },
    ],
    ms: [
      { title: "Aliran udara terhad", body: "Penapis tersumbat, gegelung kotor atau perabot di hadapan laluan udara mengembalikan suhu gegelung di bawah takat beku. Ini punca paling biasa dan paling murah dibaiki." },
      { title: "Cas refrigeran rendah", body: "Lebih sedikit refrigeran bermakna tekanan sedutan lebih rendah, yang bermakna gegelung lebih sejuk. Ais terbentuk pada paip lebih besar dahulu. Ini sentiasa menunjukkan kebocoran." },
      { title: "Motor blower rosak", body: "Jika kipas dalaman berjalan perlahan atau tidak langsung, gegelung berhenti menyerap haba dan berais dalam masa sejam." },
      { title: "Termistor atau kawalan rosak", body: "Sensor yang membaca suhu salah boleh membiarkan kompressor berjalan melepasi titik pembentukan ais." },
      { title: "Unit terlalu besar untuk bilik kecil", body: "Unit yang menyejukkan terlalu cepat akan berkitar pendek, tidak pernah mengeringkan gegelung sepenuhnya, dan boleh berais dalam kelembapan tinggi." },
      { title: "Tiub kapilari atau injap pengembangan tersumbat", body: "Sekatan dalam peranti pemeteran menyebabkan penurunan tekanan yang membekukan gegelung — kerja untuk juruteknik, bukan pembaikan DIY." },
    ],
    zh: [
      { title: "风量受阻", body: "滤网堵塞、盘管脏污或家具挡住回风路径，都会让盘管温度降到冰点以下。这是最常见也最便宜就能解决的原因。" },
      { title: "冷媒不足", body: "冷媒少则吸气压力低，盘管温度更低，通常先从较粗的管子结霜。这始终意味着存在泄漏。" },
      { title: "风轮电机故障", body: "室内风机若转速过慢或停转，盘管无法吸热，一小时内就会结冰。" },
      { title: "温度传感器或控制故障", body: "传感器读数错误，会让压缩机一直运行到结冰之后仍未停机。" },
      { title: "小房间装了过大匹数", body: "制冷过快会造成短循环，盘管来不及完全干燥，在高湿环境中可能结冰。" },
      { title: "毛细管或膨胀阀堵塞", body: "节流装置阻塞会造成压降并冻住盘管 —— 这是技师的工作，不是 DIY 项目。" },
    ],
  },
  selfChecks: {
    en: [
      "Switch the unit to Fan mode and let the ice melt completely before testing again.",
      "Clean the filter thoroughly.",
      "Make sure no furniture or curtains block the return air grille.",
      "If ice returns within a day of melting, stop using it and book a leak/airflow check.",
    ],
    ms: [
      "Tukar unit ke mod Kipas dan biarkan ais cair sepenuhnya sebelum menguji semula.",
      "Bersihkan penapis dengan teliti.",
      "Pastikan tiada perabot atau langsir menyekat gril udara masuk.",
      "Jika ais kembali dalam sehari selepas cair, hentikan penggunaan dan tempah semakan kebocoran/aliran udara.",
    ],
    zh: [
      "把机器切到送风模式，等冰完全融化后再测试。",
      "彻底清洗滤网。",
      "确认回风格栅前没有家具或窗帘遮挡。",
      "若融冰后一天内又结冰，请停止使用并预约检漏／风量检查。",
    ],
  },
  diagnostic: {
    en: [
      "Confirm ice location: small pipe only, or the whole coil.",
      "Measure suction pressure and superheat.",
      "Check blower speed, current and filter restriction.",
      "Leak-test the circuit if pressure is low.",
      "Verify thermistor readings against actual temperature.",
      "Check the metering device for restriction.",
    ],
    ms: [
      "Sahkan lokasi ais: paip kecil sahaja, atau seluruh gegelung.",
      "Ukur tekanan sedutan dan superheat.",
      "Semak kelajuan blower, arus dan sekatan penapis.",
      "Uji kebocoran litar jika tekanan rendah.",
      "Sahkan bacaan termistor berbanding suhu sebenar.",
      "Semak peranti pemeteran untuk sekatan.",
    ],
    zh: [
      "确认结冰位置：只在细管，还是整片盘管。",
      "测量吸气压力与过热度。",
      "检查风机转速、电流与滤网阻力。",
      "压力偏低时对回路做检漏。",
      "核对温度传感器读数与实际温度。",
      "检查节流装置是否堵塞。",
    ],
  },
  repairVsReplace: {
    en: "Most icing is a service issue — a clean, a filter, a blower repair — and is inexpensive. If the ice is caused by a leak in the evaporator coil itself, coil replacement is often uneconomical on an older unit, and we will say so rather than sell a repair that will not last.",
    ms: "Kebanyakan pembekuan ais ialah isu servis — cucian, penapis, pembaikan blower — dan tidak mahal. Jika ais disebabkan kebocoran pada gegelung penyejat itu sendiri, penggantian gegelung selalunya tidak ekonomi pada unit lama, dan kami akan beritahu demikian daripada menjual pembaikan yang tidak akan bertahan.",
    zh: "多数结冰属于保养问题 —— 清洗、滤网、风机维修，费用不高。若结冰源于蒸发器盘管本身的泄漏，老机器换盘管通常不划算，我们会直说，而不是推销撑不久的维修。",
  },
  prevention: {
    en: [
      "Keep filters clean — this alone prevents most icing.",
      "Never cover the indoor unit or block the return grille.",
      "Fix low gas properly: find the leak, then recharge.",
      "Do not run a unit with a failing fan motor — it will ice within an hour.",
    ],
    ms: [
      "Pastikan penapis bersih — ini sahaja mencegah kebanyakan pembekuan ais.",
      "Jangan tutup unit dalaman atau sekat gril udara masuk.",
      "Betulkan gas rendah dengan betul: cari kebocoran, kemudian isi semula.",
      "Jangan jalankan unit dengan motor kipas rosak — ia akan berais dalam sejam.",
    ],
    zh: [
      "保持滤网清洁 —— 仅此一项就能预防多数结冰。",
      "切勿遮盖室内机或堵住回风格栅。",
      "冷媒不足要正本清源：先找漏点，再充注。",
      "风机电机故障时别硬开 —— 一小时内就会结冰。",
    ],
  },
  primaryService: "gasTopUp",
  faqs: {
    en: [
      { question: "Can I just knock the ice off?", answer: "No. Breaking ice can bend coil fins and puncture the coil, turning a cheap fix into a refrigerant leak. Melt it in Fan mode or let it thaw." },
      { question: "Why does it freeze only at night?", answer: "Lower night temperatures and reduced load change the pressure balance. It is common with a marginal charge or a partially restricted filter." },
      { question: "Does icing mean I need gas?", answer: "Sometimes, but not always. Airflow problems cause icing too, and adding gas to a system with a blocked filter wastes money. The diagnostic tells us which." },
    ],
    ms: [
      { question: "Bolehkah saya ketuk ais itu?", answer: "Tidak. Memecahkan ais boleh membengkokkan sirip gegelung dan menembusi gegelung, menukar pembaikan murah kepada kebocoran refrigeran. Cairkannya dalam mod Kipas atau biarkan ia cair." },
      { question: "Mengapa ia berais hanya pada waktu malam?", answer: "Suhu malam yang lebih rendah dan beban berkurangan mengubah keseimbangan tekanan. Ia biasa berlaku dengan cas marginal atau penapis tersekat separa." },
      { question: "Adakah pembekuan ais bermakna saya perlukan gas?", answer: "Kadang-kadang, tetapi tidak selalu. Masalah aliran udara juga menyebabkan ais, dan menambah gas pada sistem dengan penapis tersumbat membazirkan wang. Diagnostik akan memberitahu yang mana." },
    ],
    zh: [
      { question: "可以直接把冰敲掉吗？", answer: "不可以。敲冰会压弯翅片甚至戳穿盘管，把便宜的维修变成冷媒泄漏。请用送风模式融冰或自然解冻。" },
      { question: "为什么只在晚上结冰？", answer: "夜间气温较低、负荷减少，会改变压力平衡。冷媒临界不足或滤网部分堵塞时特别常见。" },
      { question: "结冰就代表要加冷媒吗？", answer: "有时是，但不一定。风量问题也会造成结冰，对滤网堵塞的系统加冷媒只是浪费钱。诊断会告诉我们答案。" },
    ],
  },
};

export const weakAirflow: ProblemContent = {
  route: "weakAirflow",
  slug: "weak-airflow",
  name: { en: "Weak Airflow", ms: "Aliran Angin Lemah", zh: "风量弱" },
  headline: {
    en: "Air-cond blowing weakly? The fault is almost always on the air side",
    ms: "Aircond menghembus lemah? Kerosakan hampir selalu pada bahagian udara",
    zh: "空调出风弱？问题几乎总在风路一侧",
  },
  summary: {
    en: "Weak airflow is a mechanical or blockage problem, not usually a refrigerant one. Diagnosing it correctly avoids paying for gas you do not need.",
    ms: "Aliran angin lemah ialah masalah mekanikal atau sekatan, biasanya bukan masalah refrigeran. Mendiagnosisnya dengan betul mengelakkan anda membayar gas yang tidak diperlukan.",
    zh: "风量弱通常是机械或堵塞问题，而非冷媒问题。正确判断可以避免为不需要的冷媒付费。",
  },
  causes: {
    en: [
      { title: "Blocked filters", body: "The simplest cause and the first thing to check. A filter that has not been cleaned in months can cut airflow by half." },
      { title: "Fouled blower wheel", body: "Dust builds on the blades and changes their shape, reducing the volume of air they can move. This is not fixed by cleaning the filter." },
      { title: "Dirty evaporator coil", body: "When the coil's fins are packed with dust, air cannot pass through it even if the blower is running normally." },
      { title: "Blower motor running slow", body: "A failing capacitor or worn motor windings reduce fan speed. The unit sounds normal but moves far less air." },
      { title: "Collapsed or disconnected ducting", body: "For ducted and cassette systems, a torn or disconnected duct dumps air into the ceiling void instead of the room." },
      { title: "Blocked return air path", body: "Furniture, boxes or a closed door can starve the unit of return air, which reduces the volume it can deliver." },
    ],
    ms: [
      { title: "Penapis tersumbat", body: "Punca paling mudah dan perkara pertama untuk disemak. Penapis yang tidak dicuci berbulan-bulan boleh memotong aliran udara separuh." },
      { title: "Roda blower kotor", body: "Habuk terkumpul pada bilah dan mengubah bentuknya, mengurangkan isipadu udara yang boleh digerakkan. Ini tidak diselesaikan dengan mencuci penapis." },
      { title: "Gegelung penyejat kotor", body: "Apabila sirip gegelung penuh habuk, udara tidak dapat melaluinya walaupun blower berjalan normal." },
      { title: "Motor blower berjalan perlahan", body: "Kapasitor yang gagal atau belitan motor haus mengurangkan kelajuan kipas. Unit kedengaran normal tetapi menggerakkan udara jauh lebih sedikit." },
      { title: "Saluran udara runtuh atau tercabut", body: "Untuk sistem bersalur dan cassette, saluran koyak atau tercabut membuang udara ke dalam ruang siling dan bukan ke bilik." },
      { title: "Laluan udara masuk tersekat", body: "Perabot, kotak atau pintu tertutup boleh menyebabkan unit kekurangan udara masuk, mengurangkan isipadu yang boleh dihantar." },
    ],
    zh: [
      { title: "滤网堵塞", body: "最简单的原因，也是第一个该检查的地方。数月未洗的滤网能让风量减少一半。" },
      { title: "风轮脏污", body: "灰尘堆积在叶片上改变其形状，能推动的风量随之下降。这可不是清洗滤网就能解决的。" },
      { title: "蒸发器盘管脏污", body: "翅片被灰尘塞满时，即使风机运转正常，空气也无法穿过盘管。" },
      { title: "风机电机转速偏低", body: "电容老化或电机绕组磨损会降低转速。机器听起来正常，实际送风量却少很多。" },
      { title: "风管塌陷或脱落", body: "风管机与天花机若风管破损或脱开，风会吹进天花板夹层而不是房间。" },
      { title: "回风路径受阻", body: "家具、纸箱或紧闭的房门会让机器回风不足，送风量随之下降。" },
    ],
  },
  selfChecks: {
    en: [
      "Clean the filter and re-test before anything else.",
      "Open all supply grilles and confirm none are closed.",
      "Move furniture away from the return air grille.",
      "Compare airflow at different fan speeds — if High feels like Low, suspect the motor or capacitor.",
    ],
    ms: [
      "Bersihkan penapis dan uji semula sebelum apa-apa lagi.",
      "Buka semua gril bekalan dan pastikan tiada yang tertutup.",
      "Alihkan perabot daripada gril udara masuk.",
      "Bandingkan aliran udara pada kelajuan kipas berbeza — jika Tinggi terasa seperti Rendah, syak motor atau kapasitor.",
    ],
    zh: [
      "先清洗滤网再重新测试。",
      "打开所有送风口，确认没有关闭。",
      "把家具移离回风格栅。",
      "比较不同风速档的风量 —— 若「高」档像「低」档，怀疑电机或电容。",
    ],
  },
  diagnostic: {
    en: [
      "Measure airflow at the supply grille.",
      "Inspect blower wheel and coil for fouling.",
      "Test capacitor and measure blower current.",
      "Check ducting integrity on cassette and ducted units.",
      "Verify filter condition and return air path.",
    ],
    ms: [
      "Ukur aliran udara pada gril bekalan.",
      "Periksa roda blower dan gegelung untuk kekotoran.",
      "Uji kapasitor dan ukur arus blower.",
      "Semak integriti saluran pada unit cassette dan bersalur.",
      "Sahkan keadaan penapis dan laluan udara masuk.",
    ],
    zh: [
      "在送风口测量风量。",
      "检查风轮与盘管的脏污程度。",
      "测试电容并测量风机电流。",
      "检查天花机与风管机的管路完整性。",
      "确认滤网状况与回风路径。",
    ],
  },
  repairVsReplace: {
    en: "Weak airflow is nearly always fixable — cleaning, a capacitor, a motor. It only becomes a replacement conversation when the blower housing or coil is physically damaged. If someone has told you it needs gas, get a second measurement of airflow first.",
    ms: "Aliran angin lemah hampir selalu boleh dibaiki — cucian, kapasitor, motor. Ia hanya menjadi perbualan penggantian apabila perumahan blower atau gegelung rosak secara fizikal. Jika seseorang memberitahu anda ia perlukan gas, dapatkan ukuran aliran udara kedua dahulu.",
    zh: "风量弱几乎总能修好 —— 清洗、换电容、修电机。只有当风轮壳或盘管实体损坏时，才需要谈换机。若有人告诉你要加冷媒，请先另测一次风量。",
  },
  prevention: {
    en: [
      "Clean filters monthly in dusty areas.",
      "Have the blower wheel cleaned at every chemical wash.",
      "Keep return grilles clear of furniture and storage.",
      "Replace collapsed flexible ducting before it wastes cooling.",
    ],
    ms: [
      "Bersihkan penapis setiap bulan di kawasan berhabuk.",
      "Pastikan roda blower dibersihkan pada setiap cuci kimia.",
      "Jauhkan gril udara masuk daripada perabot dan barang simpanan.",
      "Ganti saluran fleksibel yang runtuh sebelum ia membazirkan penyejukan.",
    ],
    zh: [
      "多尘环境每月清洗滤网。",
      "每次化学清洗都要清洁风轮。",
      "回风格栅周围不放家具与杂物。",
      "塌陷的软风管要及时更换，别让它白白浪费冷气。",
    ],
  },
  primaryService: "servicing",
  faqs: {
    en: [
      { question: "Can weak airflow be caused by low gas?", answer: "No — low gas affects temperature, not the volume of air moved. If the airflow is weak, the cause is on the air side: filter, blower, coil or duct." },
      { question: "Why is one room weaker than the others?", answer: "On multi-split or ducted systems, that usually points to a duct issue, a partially closed grille, or a unit that is undersized for the room's heat load." },
      { question: "Does a dirty blower really reduce airflow that much?", answer: "Yes. Heavy fouling can reduce delivered airflow by 30–50%, which also makes the unit run longer and use more electricity." },
    ],
    ms: [
      { question: "Bolehkah aliran angin lemah disebabkan gas rendah?", answer: "Tidak — gas rendah menjejaskan suhu, bukan isipadu udara yang digerakkan. Jika aliran lemah, puncanya di bahagian udara: penapis, blower, gegelung atau saluran." },
      { question: "Mengapa satu bilik lebih lemah daripada yang lain?", answer: "Pada sistem berbilang atau bersalur, itu biasanya menunjukkan isu saluran, gril tertutup separa, atau unit yang terlalu kecil untuk beban haba bilik." },
      { question: "Adakah blower kotor benar-benar mengurangkan aliran udara sebanyak itu?", answer: "Ya. Kekotoran tebal boleh mengurangkan aliran udara yang dihantar sebanyak 30–50%, yang juga menyebabkan unit berjalan lebih lama dan menggunakan lebih banyak elektrik." },
    ],
    zh: [
      { question: "风量弱会是冷媒不足造成的吗？", answer: "不会 —— 冷媒不足影响温度，不影响送风量。风量弱的原因在风路一侧：滤网、风轮、盘管或风管。" },
      { question: "为什么只有一个房间风弱？", answer: "在多联机或风管系统中，通常指向风管问题、风口被部分关闭，或该房间的机器匹数不足以应付热负荷。" },
      { question: "风轮脏了真会让风量掉这么多？", answer: "会。严重积污可让实际送风量下降 30–50%，同时使机器运行更久、更耗电。" },
    ],
  },
};

export const compressor: ProblemContent = {
  route: "compressor",
  slug: "compressor",
  name: { en: "Compressor Fault", ms: "Kerosakan Kompressor", zh: "压缩机故障" },
  headline: {
    en: "Compressor problems: how to know if it is really the compressor",
    ms: "Masalah kompressor: cara mengetahui sama ada ia benar-benar kompressor",
    zh: "压缩机问题：如何确认真的是压缩机坏了",
  },
  summary: {
    en: "The compressor is the most expensive part in the unit, and the most over-diagnosed. Before anyone quotes a replacement, these checks must be done.",
    ms: "Kompressor ialah komponen paling mahal dalam unit, dan paling kerap salah didiagnosis. Sebelum sesiapa menyebut harga penggantian, semakan ini mesti dilakukan.",
    zh: "压缩机是整机最贵的部件，也最常被误判。在任何换件报价出现之前，这些检查必须先做。",
  },
  causes: {
    en: [
      { title: "Failed start capacitor or relay", body: "The compressor hums but does not start. This mimics a dead compressor perfectly and costs a fraction to fix. It must be ruled out first." },
      { title: "Contactor or control board fault", body: "No power reaches the compressor even though the board commands it. Testing at the terminals proves where the break is." },
      { title: "Seized compressor from lack of use", body: "Units left off for months can seize. Sometimes a controlled start attempt frees them; sometimes it does not." },
      { title: "Electrical winding failure", body: "Measured with a multimeter across the terminals. Open, shorted or grounded windings confirm a genuine compressor failure." },
      { title: "Mechanical wear from overheating", body: "Years of running with a dirty condenser raises discharge temperature and breaks down the oil, which destroys the compressor." },
      { title: "Refrigerant loss run to destruction", body: "A system run for months on low charge overheats and eventually fails. This is why leak-first gas policy matters." },
    ],
    ms: [
      { title: "Kapasitor mula atau relay gagal", body: "Kompressor berdengung tetapi tidak bermula. Ini meniru kompressor mati dengan sempurna dan kos pembaikan jauh lebih rendah. Ia mesti disingkirkan dahulu." },
      { title: "Kerosakan kontaktor atau papan kawalan", body: "Tiada kuasa sampai ke kompressor walaupun papan mengarahkannya. Pengujian pada terminal membuktikan di mana pemutusnya." },
      { title: "Kompressor tersekat kerana tidak digunakan", body: "Unit yang dibiarkan mati berbulan-bulan boleh tersekat. Kadang-kadang percubaan mula terkawal melepaskannya; kadang-kadang tidak." },
      { title: "Kegagalan belitan elektrik", body: "Diukur dengan multimeter merentas terminal. Belitan terbuka, terpintas atau terbumi mengesahkan kegagalan kompressor sebenar." },
      { title: "Kehausan mekanikal akibat terlalu panas", body: "Bertahun beroperasi dengan kondenser kotor menaikkan suhu pelepasan dan merosakkan minyak, yang memusnahkan kompressor." },
      { title: "Kehilangan refrigeran dibiarkan hingga musnah", body: "Sistem yang berjalan berbulan-bulan dengan cas rendah menjadi terlalu panas dan akhirnya gagal. Inilah sebabnya dasar cari-kebocoran-dahulu penting." },
    ],
    zh: [
      { title: "启动电容或继电器故障", body: "压缩机嗡嗡响却不启动，症状与压缩机损坏几乎一样，维修费却低得多。必须先排除这一项。" },
      { title: "接触器或控制板故障", body: "控制板已发出指令，但电力没送到压缩机。在端子处测量即可判断断点在哪。" },
      { title: "长期停用导致卡缸", body: "闲置数月的机器可能卡死。有时受控启动能救回，有时不能。" },
      { title: "绕组电气故障", body: "用万用表跨端子测量。断路、短路或对地导通，才能确认压缩机真的坏了。" },
      { title: "过热造成的机械磨损", body: "多年在脏冷凝器下运行会抬高排气温度、劣化冷冻油，最终毁掉压缩机。" },
      { title: "冷媒流失拖到烧机", body: "在冷媒不足状态下长期运行会过热并最终损坏。这正是「先检漏再充注」原则的意义。" },
    ],
  },
  selfChecks: {
    en: [
      "Confirm the indoor fan runs and the remote is in Cool mode.",
      "Listen at the outdoor unit: a hum with no start, or complete silence.",
      "Check the breaker has not tripped.",
      "Do not attempt to test the compressor yourself — the voltages and pressures involved are dangerous.",
    ],
    ms: [
      "Sahkan kipas dalaman berjalan dan alat kawalan dalam mod Sejuk.",
      "Dengar di unit luaran: dengung tanpa mula, atau senyap sepenuhnya.",
      "Semak pemutus litar tidak trip.",
      "Jangan cuba menguji kompressor sendiri — voltan dan tekanan yang terlibat berbahaya.",
    ],
    zh: [
      "确认室内风机运转、遥控器处于制冷模式。",
      "在室外机旁听：是嗡嗡响却不启动，还是完全无声。",
      "检查断路器是否跳闸。",
      "切勿自行测试压缩机 —— 涉及的电压与压力有致命风险。",
    ],
  },
  diagnostic: {
    en: [
      "Test capacitor and start relay first.",
      "Measure voltage at the compressor terminals under a start command.",
      "Check winding resistance and insulation to ground.",
      "Measure running and starting current.",
      "Confirm suction and discharge pressures.",
      "Assess condenser condition and oil condition where accessible.",
    ],
    ms: [
      "Uji kapasitor dan relay mula terlebih dahulu.",
      "Ukur voltan pada terminal kompressor di bawah arahan mula.",
      "Semak rintangan belitan dan penebatan ke bumi.",
      "Ukur arus berjalan dan arus mula.",
      "Sahkan tekanan sedutan dan pelepasan.",
      "Nilai keadaan kondenser dan keadaan minyak jika boleh diakses.",
    ],
    zh: [
      "先测试电容与启动继电器。",
      "在启动指令下测量压缩机端子电压。",
      "检查绕组电阻与对地绝缘。",
      "测量运行电流与启动电流。",
      "确认吸气与排气压力。",
      "在可检视范围内评估冷凝器与冷冻油状况。",
    ],
  },
  repairVsReplace: {
    en: "Compressor replacement is only worth it when the rest of the unit is sound and the unit is recent enough that a new compressor will outlive the coil. On a unit over eight to ten years old, replacement of the whole unit is usually the better financial decision — and it comes with a new warranty, better efficiency and no risk of the next component failing in six months. We give both figures, with the warranty terms for each.",
    ms: "Penggantian kompressor hanya berbaloi apabila seluruh unit masih baik dan unit cukup baharu sehingga kompressor baharu akan bertahan lebih lama daripada gegelung. Pada unit melebihi lapan hingga sepuluh tahun, penggantian seluruh unit biasanya keputusan kewangan lebih baik — ia datang dengan waranti baharu, kecekapan lebih baik dan tiada risiko komponen seterusnya gagal dalam enam bulan. Kami berikan kedua-dua angka, dengan terma waranti masing-masing.",
    zh: "只有当整机其余部分状况良好、机龄尚新到新压缩机寿命能超过盘管时，换压缩机才划算。机龄八至十年以上的机器，整机更换通常在财务上更明智 —— 附带新保修、更高能效，也不必担心半年后又有别的部件坏掉。我们会把两组数字连同各自保修条款一起给您。",
  },
  prevention: {
    en: [
      "Keep the condenser clean — overheating is what kills compressors.",
      "Never run the unit on low refrigerant; fix the leak.",
      "Service on schedule so airflow stays within design limits.",
      "Use a surge protector on the outdoor unit supply in areas with unstable power.",
    ],
    ms: [
      "Pastikan kondenser bersih — terlalu panas itulah yang membunuh kompressor.",
      "Jangan sekali-kali jalankan unit dengan refrigeran rendah; baiki kebocoran.",
      "Servis mengikut jadual supaya aliran udara kekal dalam had reka bentuk.",
      "Gunakan pelindung lonjakan pada bekalan unit luaran di kawasan dengan kuasa tidak stabil.",
    ],
    zh: [
      "保持冷凝器清洁 —— 过热才是压缩机的杀手。",
      "绝不要在冷媒不足的状态下运行，先修漏点。",
      "按时保养，让风量维持在设计范围内。",
      "供电不稳的地区，为室外机加装浪涌保护器。",
    ],
  },
  safety: {
    en: "Compressor terminals carry dangerous voltage and the refrigerant circuit is under high pressure. Never open the outdoor unit's electrical cover or attempt to test the compressor yourself.",
    ms: "Terminal kompressor membawa voltan berbahaya dan litar refrigeran berada di bawah tekanan tinggi. Jangan sekali-kali membuka penutup elektrik unit luaran atau cuba menguji kompressor sendiri.",
    zh: "压缩机端子带有危险电压，制冷回路处于高压状态。切勿打开室外机电气盖板，也不要自行测试压缩机。",
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "How do I know it is really the compressor?", answer: "Only after the capacitor, relay, contactor, control board and supply voltage have been tested, and the windings have been measured. A technician who declares 'compressor spoilt' without those measurements is guessing." },
      { question: "Can a compressor be repaired?", answer: "Not in practice. Compressors are sealed units and are replaced, not repaired. The only exception is a seized compressor that can sometimes be freed." },
      { question: "How long should a compressor last?", answer: "A well-maintained unit in Malaysia typically gives 8–12 years. Poor condenser maintenance and running on low charge are the two things that shorten that most." },
    ],
    ms: [
      { question: "Bagaimana saya tahu ia benar-benar kompressor?", answer: "Hanya selepas kapasitor, relay, kontaktor, papan kawalan dan voltan bekalan diuji, serta belitan diukur. Juruteknik yang mengisytiharkan 'kompressor rosak' tanpa ukuran itu sedang meneka." },
      { question: "Bolehkah kompressor dibaiki?", answer: "Secara praktikalnya tidak. Kompressor ialah unit tertutup dan diganti, bukan dibaiki. Satu-satunya pengecualian ialah kompressor tersekat yang kadang-kadang boleh dilepaskan." },
      { question: "Berapa lama kompressor sepatutnya bertahan?", answer: "Unit yang diselenggara dengan baik di Malaysia biasanya bertahan 8–12 tahun. Penyelenggaraan kondenser yang lemah dan beroperasi dengan cas rendah ialah dua perkara yang paling memendekkan hayatnya." },
    ],
    zh: [
      { question: "怎么确认真的是压缩机坏了？", answer: "必须测试过电容、继电器、接触器、控制板与供电电压，并测量过绕组之后才能确认。没做这些测量就宣布「压缩机坏了」的技师，是在猜。" },
      { question: "压缩机可以修吗？", answer: "实务上不行。压缩机是密闭部件，只能更换不能维修。唯一例外是卡缸，有时可以救回。" },
      { question: "压缩机寿命多长？", answer: "保养良好的机器在马来西亚通常可用 8–12 年。冷凝器维护差和长期低冷媒运行，是最缩短寿命的两件事。" },
    ],
  },
};
