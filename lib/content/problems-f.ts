import type { ProblemContent } from "@/lib/content/types";

/* ────────────────────────────────────────────────────────────────────────────
   Problems 28–34: dust from vents · clicking · ceiling stain · high bill
   undersized unit · gas every few months · wrong refrigerant
   ──────────────────────────────────────────────────────────────────────────── */

export const dustFromVents: ProblemContent = {
  route: "dustFromVents",
  slug: "dust-from-vents",
  name: { en: "Dust Blowing From Vents", ms: "Habuk Keluar Dari Vent", zh: "出风口吹灰" },
  headline: {
    en: "Black specks on the wall and dust settling on everything after the unit starts",
    ms: "Bintik hitam pada dinding dan habuk mendap selepas unit dihidupkan",
    zh: "开机后墙上出现黑点、家具上一层灰",
  },
  summary: {
    en: "Dust blowing out of an air-cond is not dust from your room. It is what has grown on the blower wheel and the coil, and it means the airflow path is coated.",
    ms: "Habuk yang bertiup keluar dari aircond bukan habuk dari bilik anda. Ia yang telah tumbuh pada roda blower dan gegelung, dan ia bermakna laluan aliran udara bersalut.",
    zh: "空调吹出来的灰，不是您房间里的灰。那是长在风轮和盘管上的东西，说明整条风道已经结了层。",
  },
  causes: {
    en: [
      { title: "Blower wheel coated in dust and biofilm", body: "The barrel collects a mat of dust that the fan then throws out a little at a time. This is the usual cause, and it is not reached by a coil-only wash." },
      { title: "Mould releasing spores", body: "The black specks are often mould fragments coming off the coil or the casing. Dust and mould travel together, and the fix is the same wash that removes both." },
      { title: "Dirty filter passing material", body: "A filter that has torn, or one that is so matted that air bypasses it around the edges, sends dust straight to the coil." },
      { title: "Ceiling void debris", body: "On a cassette, dust settled on the ceiling tiles or in the void around the body blows through on first use. Construction dust can take weeks to clear, and a filter does not stop it." },
      { title: "Return path pulling from an unclean space", body: "A cassette drawing return air from a ceiling void, or a unit close to a balcony door with road dust, coats itself far faster than a bedroom unit." },
    ],
    ms: [
      { title: "Roda blower bersalut habuk dan biofilem", body: "Tong mengumpul lapisan habuk yang kemudian dilemparkan kipas sedikit demi sedikit. Ini punca biasa, dan ia tidak dicapai oleh cucian gegelung sahaja." },
      { title: "Kulat melepaskan spora", body: "Bintik hitam itu kerap serpihan kulat daripada gegelung atau selongsong. Habuk dan kulat bergerak bersama, dan penyelesaiannya cucian yang sama." },
      { title: "Penapis kotor meloloskan bahan", body: "Penapis yang koyak, atau yang begitu mampat sehingga udara memintas di tepinya, menghantar habuk terus ke gegelung." },
      { title: "Serpihan ruang siling", body: "Pada cassette, habuk yang mendap pada papan siling atau di ruang sekeliling badan bertiup keluar pada penggunaan pertama. Habuk pembinaan boleh mengambil minggu untuk hilang, dan penapis tidak menghalangnya." },
      { title: "Laluan balik menyedut dari ruang tidak bersih", body: "Kaset yang menyedut udara balik dari ruang siling, atau unit berhampiran pintu balkoni berhabuk jalan, menyalut dirinya jauh lebih cepat daripada unit bilik tidur." },
    ],
    zh: [
      { title: "风轮糊上灰尘与生物膜", body: "风筒上积的那层灰，会被风机一点点甩出来。这是最常见的原因，而只洗盘管根本洗不到它。" },
      { title: "霉菌在释放孢子", body: "那些黑点常常是从盘管或外壳上掉下来的霉。灰和霉是一起来的，去掉它们靠同一次清洗。" },
      { title: "滤网破了或边缘漏风", body: "破了的滤网，或者糊到空气从边上绕过去的滤网，等于把灰直接送到盘管。" },
      { title: "吊顶空腔里的积灰", body: "天花机周围吊顶板上沉积的灰，第一次开机就会吹出来。装修灰可能要好几个星期才清完，滤网挡不住。" },
      { title: "回风抽的是不干净的空间", body: "天花机从吊顶里回风，或者机器靠着临街的阳台门 —— 结灰的速度比卧室机快得多。" },
    ],
  },
  selfChecks: {
    en: [
      "Wipe the louvre and the wall above it with a white tissue to see what the specks actually are.",
      "Check the filter: hold it up to the light, and look for tears at the edges.",
      "Run the fan on high for ten minutes and see whether the dust settles or keeps coming.",
    ],
    ms: [
      "Sapu louvre dan dinding di atasnya dengan tisu putih untuk melihat apa sebenarnya bintik itu.",
      "Periksa penapis: angkat ke arah cahaya, dan cari koyakan di tepinya.",
      "Jalankan kipas pada tinggi sepuluh minit dan lihat sama ada habuk mendap atau terus keluar.",
    ],
    zh: [
      "用白纸巾擦出风口和它上方的墙，看看那些点到底是什么。",
      "把滤网对着光看，注意边缘有没有破。",
      "开高档送风十分钟，看灰是落定了还是继续吹出来。",
    ],
  },
  diagnostic: {
    en: [
      "Inspect the blower wheel through the outlet — a coated barrel is visible from below.",
      "Check the coil face and tray for the same film.",
      "Confirm airflow before and after cleaning so the improvement is measurable.",
      "On a cassette, check the return grille and the ceiling tiles around it for settled debris.",
    ],
    ms: [
      "Periksa roda blower melalui alur keluar — tong bersalut kelihatan dari bawah.",
      "Periksa muka gegelung dan dulang untuk lapisan yang sama.",
      "Sahkan aliran udara sebelum dan selepas cucian supaya peningkatan boleh diukur.",
      "Pada cassette, periksa gril pemulangan dan papan siling di sekelilingnya untuk serpihan mendap.",
    ],
    zh: [
      "从出风口看风轮 —— 结层的风筒从下面就能看见。",
      "查盘管表面和接水盘上有没有同样的膜。",
      "清洗前后各量一次风量，让改善看得见。",
      "天花机要查回风格栅和周围吊顶板上的沉积。",
    ],
  },
  repairVsReplace: {
    en: "This is a cleaning job, not a repair, and the only choice is which clean: a coil-only wash will not reach a coated blower. A chemical overhaul is the version that removes the barrel and the tray, and it is the one that stops the dust instead of thinning it out for a few weeks.",
    ms: "Ini kerja pembersihan, bukan pembaikan, dan satu-satunya pilihan ialah cucian yang mana: cucian gegelung sahaja tidak akan mencapai blower bersalut. Baik pulih kimia ialah versi yang menanggalkan tong dan dulang, dan itulah yang menghentikan habuk dan bukan menipiskannya untuk beberapa minggu.",
    zh: "这是清洗活，不是维修活，唯一的区别是清哪一种：只洗盘管够不到结层的风轮。化学大修是拆风筒、拆接水盘的那一版，也只有它能让灰停下来，而不是薄几周又回来。",
  },
  prevention: {
    en: [
      "Wash filters monthly; do not just tap them.",
      "Vacuum the return grille on a cassette every few months.",
      "After renovation, have the unit and the ceiling void cleaned.",
    ],
    ms: [
      "Cuci penapis setiap bulan; jangan hanya mengetuknya.",
      "Vakum gril pemulangan pada cassette setiap beberapa bulan.",
      "Selepas renovasi, cuci unit dan ruang siling.",
    ],
    zh: [
      "滤网每月洗，不要只是拍一拍。",
      "天花机的回风格栅每隔几个月吸一次。",
      "装修之后，机器和吊顶空腔都要清。",
    ],
  },
  primaryService: "chemicalOverhaul",
  faqs: {
    en: [
      { question: "Is the black dust dangerous?", answer: "It is mostly dust and mould fragments. For anyone with asthma or allergies it matters, and either way it is a sign the airflow path needs cleaning rather than a filter rinse." },
      { question: "Will a normal service stop it?", answer: "Only if the source is the filter. When the blower wheel is coated — which is the usual case — a service reaches the coil but not the barrel, and the dust returns." },
      { question: "Why did it start after renovation?", answer: "Because construction dust entered the ceiling void or the return path. It keeps blowing out until that void is cleaned, not just the unit." },
    ],
    ms: [
      { question: "Habuk hitam itu bahaya?", answer: "Kebanyakannya habuk dan serpihan kulat. Bagi penghidap asma atau alahan ia penting, dan dalam apa jua keadaan ia tanda laluan aliran udara perlu dicuci, bukan penapis dibilas." },
      { question: "Adakah servis biasa menghentikannya?", answer: "Hanya jika punca ialah penapis. Bila roda blower bersalut — iaitu kebiasaannya — servis mencapai gegelung tetapi bukan tong, dan habuk kembali." },
      { question: "Mengapa ia bermula selepas renovasi?", answer: "Kerana habuk pembinaan masuk ke ruang siling atau laluan balik. Ia terus bertiup sehingga ruang itu dicuci, bukan hanya unit." },
    ],
    zh: [
      { question: "那些黑灰危险吗？", answer: "主要是灰尘和霉的碎片。对哮喘或过敏的人有影响；无论如何，它说明要清洗的是整条风道，不是冲一冲滤网。" },
      { question: "普通保养能止住吗？", answer: "只有源头是滤网才行。风轮结层是常态，保养够得到盘管却够不到风筒，灰迟早回来。" },
      { question: "为什么装修之后才开始？", answer: "因为装修灰进了吊顶空腔或回风路径。不洗那个空腔，只洗机器，它会一直吹。" },
    ],
  },
};

export const clickingNoise: ProblemContent = {
  route: "clickingNoise",
  slug: "clicking-noise",
  name: { en: "Clicking Noise", ms: "Bunyi Klik", zh: "咔哒响声" },
  headline: {
    en: "A click every few minutes — relay, thermostat or something else deciding",
    ms: "Klik setiap beberapa minit — geganti, termostat atau sesuatu yang membuat keputusan",
    zh: "每隔几分钟咔一声 —— 是继电器、温控，还是别的在决策",
  },
  summary: {
    en: "An occasional click on start and stop is normal. A unit that clicks repeatedly without starting, or clicks every few minutes while running, is telling you which part is cycling.",
    ms: "Klik sekali-sekala semasa mula dan berhenti adalah normal. Unit yang berklik berulang tanpa bermula, atau berklik setiap beberapa minit semasa berjalan, memberitahu anda bahagian mana yang berkitar.",
    zh: "开机、停机时偶尔一声是正常的。反复咔咔却起不动，或者运行中每隔几分钟就咔一声，那是某个零件在反复动作 —— 而且是有话要说。",
  },
  causes: {
    en: [
      { title: "Contactor or relay chattering", body: "A coil with low voltage, or contacts that are pitted, makes the relay pull in and drop out repeatedly. The click is loud, rhythmic, and stops when the circuit is isolated." },
      { title: "Capacitor too weak to start the compressor", body: "The compressor tries, the protection trips, and it tries again — a click, a hum, then silence, on a loop. This one should be switched off before it damages the winding." },
      { title: "Thermostat cycling normally", body: "A unit that reaches setpoint, stops, and restarts a few minutes later clicks once at each change. That is ordinary behaviour, not a fault." },
      { title: "Loose casing or louvre vibrating", body: "A click that is really a tap: a panel or a louvre moving with airflow. Pressing the panel while it runs confirms it." },
      { title: "Board or sensor fault cycling the load", body: "A sensor reading on the edge of threshold makes the board switch the compressor in and out. The click is the symptom; the reading is the fault." },
    ],
    ms: [
      { title: "Kontaktor atau geganti bergetar", body: "Gegelung dengan voltan rendah, atau sesentuh berlekuk, membuat geganti menarik dan terlepas berulang. Kliknya kuat, berirama, dan berhenti apabila litar diasingkan." },
      { title: "Kapasitor terlalu lemah untuk memulakan kompressor", body: "Kompressor cuba, perlindungan trip, dan ia cuba lagi — klik, dengung, kemudian senyap, berulang. Yang ini patut dimatikan sebelum merosakkan belitan." },
      { title: "Termostat berkitar secara normal", body: "Unit yang mencapai sasaran, berhenti, dan bermula semula beberapa minit kemudian berklik sekali pada setiap perubahan. Itu kelakuan biasa, bukan kerosakan." },
      { title: "Selongsong longgar atau louvre bergetar", body: "Klik yang sebenarnya ketukan: panel atau louvre bergerak dengan aliran udara. Menekan panel semasa ia berjalan mengesahkannya." },
      { title: "Kerrosakan papan atau sensor mengkitar beban", body: "Bacaan sensor di tepi ambang membuat papan menghidup-matikan kompressor. Klik ialah gejala; bacaan itu kerosakannya." },
    ],
    zh: [
      { title: "接触器或继电器抖动", body: "线圈电压偏低，或者触点烧坑，继电器就会反复吸合、掉落。咔哒声大而有节奏，隔离电路后就停。" },
      { title: "电容弱到起不动压缩机", body: "压缩机试一下、保护跳、再试一下 —— 咔一声、嗡一下、然后静音，循环。这一种要在烧绕组之前断掉。" },
      { title: "其实是温控正常循环", body: "到了设定就停、几分钟后再启动的机器，每次切换都会咔一声。这是正常动作，不是故障。" },
      { title: "外壳松了或导风板在颤", body: "听起来像咔哒，其实是敲击：面板或导风板跟着气流晃。开机时按住面板就能确认。" },
      { title: "主板或传感器在来回切换负载", body: "传感器读数卡在阈值边上，主板就反复启停压缩机。咔哒是症状，读数是故障。" },
    ],
  },
  selfChecks: {
    en: [
      "Time the clicks: with a rhythm of seconds it is electrical; with minutes it is usually the thermostat.",
      "Press gently on the casing and the flap while it clicks.",
      "If it clicks and hums without starting, switch off at the breaker and stop retrying.",
    ],
    ms: [
      "Masa kliknya: irama beberapa saat bermakna elektrik; beberapa minit biasanya termostat.",
      "Tekan perlahan selongsong dan flap semasa ia berklik.",
      "Jika ia berklik dan berdengung tanpa bermula, matikan pada pemutus dan berhenti mencuba.",
    ],
    zh: [
      "给咔哒计时：几秒一次的节奏是电气；几分钟一次通常是温控。",
      "响的时候轻轻按住外壳和导风板。",
      "如果是咔一声、嗡一下却起不动，断闸，别再反复试。",
    ],
  },
  diagnostic: {
    en: [
      "Measure voltage at the contactor coil while it chatters.",
      "Test the start capacitor and the compressor's winding resistance.",
      "Check thermostat behaviour against the room's actual temperature.",
      "Isolate the casing and flap to separate a mechanical tap from an electrical click.",
    ],
    ms: [
      "Ukur voltan pada gegelung kontaktor semasa ia bergetar.",
      "Uji kapasitor mula dan rintangan belitan kompressor.",
      "Semak kelakuan termostat berbanding suhu bilik sebenar.",
      "Asingkan selongsong dan flap untuk memisahkan ketukan mekanikal daripada klik elektrik.",
    ],
    zh: [
      "它抖动的时候量接触器线圈电压。",
      "测启动电容和压缩机绕组电阻。",
      "把温控动作跟房间实际温度对照。",
      "隔离外壳与导风板，把机械敲击跟电气咔哒分开。",
    ],
  },
  repairVsReplace: {
    en: "A contactor or a capacitor is a small repair and the usual answer. A compressor that clicks and trips on every attempt is the case where you should stop and get readings before spending — sometimes it is still the capacitor, and sometimes it is the compressor, and the difference is measured, not guessed.",
    ms: "Kontaktor atau kapasitor ialah pembaikan kecil dan jawapan biasa. Kompressor yang berklik dan trip pada setiap percubaan ialah kes di mana anda patut berhenti dan dapatkan bacaan sebelum berbelanja — kadangkala ia masih kapasitor, kadangkala kompressor, dan bezanya diukur, bukan diteka.",
    zh: "接触器或电容是小修，也是常见答案。每次尝试都咔一声然后跳停的压缩机，是该先停下来拿读数再花钱的情况 —— 有时还是电容，有时真是压缩机，差别靠量，不靠猜。",
  },
  safety: {
    en: "If the click is followed by a trip at the breaker, stop resetting it. Repeated restarts put full starting current through a fault and are how a compressor failure becomes a board failure as well.",
    ms: "Jika klik diikuti trip pada pemutus, berhenti meresetnya. Permulaan berulang menyalurkan arus mula penuh melalui kerosakan dan begitulah kegagalan kompressor menjadi kegagalan papan juga.",
    zh: "如果咔一声之后断路器跟着跳，就别再复位。反复启动会把满启动电流灌进一个故障里，压缩机故障就是这样连带把主板也打坏的。",
  },
  prevention: {
    en: [
      "Stop resetting the breaker when the unit clicks and will not start.",
      "Have the contactor and capacitor checked at the first repeated clicking.",
      "Keep the casing screws tight — panels work loose over years.",
    ],
    ms: [
      "Berhenti mereset pemutus apabila unit berklik dan tidak bermula.",
      "Periksa kontaktor dan kapasitor pada klik berulang pertama.",
      "Pastikan skru selongsong ketat — panel longgar dengan usia.",
    ],
    zh: [
      "咔哒又起不动时，不要再复位断路器。",
      "第一次出现反复咔哒，就检查接触器和电容。",
      "外壳螺丝随时锁紧 —— 面板用久了会松。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "Is a click every few minutes normal?", answer: "If the room is holding temperature, it can be the thermostat doing its job. If the room swings hot and cold, it is cycling too often and the cause should be measured." },
      { question: "The unit clicks but nothing starts. What is it?", answer: "Usually a capacitor or a contactor. Both are cheap and both are confirmed in minutes. Continuing to let it click is what turns it into a compressor." },
      { question: "Can a dirty filter cause clicking?", answer: "Indirectly: it can push the unit into protection, which cycles the compressor. Clean it, then listen again before booking." },
    ],
    ms: [
      { question: "Klik setiap beberapa minit normal ke?", answer: "Jika bilik mengekalkan suhu, ia mungkin termostat menjalankan tugas. Jika bilik naik-turun panas, ia berkitar terlalu kerap dan puncanya perlu diukur." },
      { question: "Unit berklik tetapi tiada yang bermula. Apa itu?", answer: "Biasanya kapasitor atau kontaktor. Keduanya murah dan disahkan dalam beberapa minit. Membiarkannya berklik itulah yang menjadikannya masalah kompressor." },
      { question: "Boleh penapis kotor menyebabkan klik?", answer: "Secara tidak langsung: ia boleh menolak unit ke mod perlindungan, yang mengkitar kompressor. Cuci, kemudian dengar semula sebelum menempah." },
    ],
    zh: [
      { question: "每隔几分钟咔一声正常吗？", answer: "房间温度稳得住，那可能是温控在正常工作。房间一冷一热地摆，就是循环太频繁，该量原因了。" },
      { question: "咔咔响但起不动，是什么？", answer: "通常是电容或接触器，都便宜、几分钟能确认。继续让它咔，才是把它变成压缩机问题。" },
      { question: "滤网脏会引起咔哒吗？", answer: "间接会：它能把机器推进保护模式，从而反复启停。先洗滤网，再听一遍，然后才决定要不要报修。" },
    ],
  },
};

export const ceilingStain: ProblemContent = {
  route: "ceilingStain",
  slug: "ceiling-stain",
  name: { en: "Ceiling Stain Under Air-cond", ms: "Siling Berbekas Di Bawah Aircond", zh: "吊顶出现水渍" },
  headline: {
    en: "A brown ring on the ceiling is a leak report written in water",
    ms: "Bulatan perang pada siling ialah laporan kebocoran yang ditulis dengan air",
    zh: "天花板上那个褐色圈，是一份用水写的漏水报告",
  },
  summary: {
    en: "A stain appears long after the drip started: water travels along the slab or the tray edge before it finds a way through. By the time you see it, the source has been leaking for days.",
    ms: "Bekas muncul lama selepas titisan bermula: air bergerak di sepanjang papak atau tepi dulang sebelum menemui jalan keluar. Bila anda nampaknya, punca sudah bocor berhari-hari.",
    zh: "水渍总是在滴水开始很久之后才出现：水先沿着楼板或接水盘边缘走，才找到出路。等您看见圈的时候，源头已经漏了好几天。",
  },
  causes: {
    en: [
      { title: "Overflowing drain tray", body: "The classic. Blocked drain or failed pump fills the tray, and the overflow runs along the casing to the lowest point of the ceiling." },
      { title: "Condensation on an uninsulated pipe", body: "Copper inside a cold ceiling void sweats when the insulation is missing or split. The stain is usually a line, not a ring, and it appears directly along the pipe's route." },
      { title: "Roof or slab leak above", body: "Not everything is the air-cond. If the stain grows in the rain or when the unit is off, the water is coming from above and the unit is a bystander." },
      { title: "Loose drain connection at the unit", body: "The push-fit hose between the tray and the drain line works loose, especially after a service where the casing was moved." },
      { title: "Ceiling board absorbing a slow seep", body: "On cassette installations the board around the opening wicks water from a small leak and shows it as a widening patch rather than a drip." },
    ],
    ms: [
      { title: "Dulang saliran melimpah", body: "Yang klasik. Saliran tersumbat atau pam gagal memenuhi dulang, dan limpahan mengalir di sepanjang selongsong ke titik terendah siling." },
      { title: "Kondensasi pada paip tanpa penebat", body: "Tembaga dalam ruang siling sejuk berpeluh apabila penebat tiada atau terbelah. Bekasnya biasanya garis, bukan bulatan, dan muncul terus di sepanjang laluan paip." },
      { title: "Kebocoran bumbung atau papak di atas", body: "Bukan semuanya aircond. Jika bekas membesar semasa hujan atau apabila unit dimatikan, air datang dari atas dan unit hanyalah penonton." },
      { title: "Sambungan saliran longgar pada unit", body: "Hos tekan-pasang antara dulang dan paip saliran terlepas, terutamanya selepas servis yang menggerakkan selongsong." },
      { title: "Papan siling menyerap resapan perlahan", body: "Pada pemasangan kaset, papan di sekeliling bukaan menyerap air dari kebocoran kecil dan menunjukkannya sebagai tompok melebar dan bukan titisan." },
    ],
    zh: [
      { title: "接水盘满了溢出", body: "最经典的一种。排水堵了或泵坏了，盘里积满，溢出来的水沿外壳流到吊顶最低处。" },
      { title: "没保温的管子结露", body: "冷吊顶里的铜管，保温缺失或裂开就会出汗。水渍通常是条状不是圆圈，而且就沿着管路的走向出现。" },
      { title: "上面屋顶或楼板在漏", body: "不一定都是空调。如果下雨天、或者关机时水渍还在扩大，水是从上面来的，空调只是旁观者。" },
      { title: "机器上的排水接口松了", body: "接水盘到排水管之间那段插接软管会松，尤其是保养时动过外壳之后。" },
      { title: "吊顶板在吸一道慢慢渗的水", body: "天花机开口四周的板材会吸住小漏，表现成一块越来越大的水斑，而不是滴水。" },
    ],
  },
  selfChecks: {
    en: [
      "Mark the edge of the stain with pencil and photograph it — measuring growth tells you if it is active.",
      "Check whether it grows when it rains or only when the unit runs.",
      "Look at the tray through the grille and at the drain outlet outside.",
    ],
    ms: [
      "Tandakan tepi bekas dengan pensel dan ambil gambar — mengukur pertumbuhan memberitahu sama ada ia aktif.",
      "Periksa sama ada ia membesar semasa hujan atau hanya apabila unit berjalan.",
      "Lihat dulang melalui grille dan alur saliran di luar.",
    ],
    zh: [
      "用铅笔描一下水渍边缘并拍照 —— 量它长不长，就知道还在不在漏。",
      "看它是在下雨时扩大，还是只在开机时扩大。",
      "从格栅看接水盘，也看室外的排水出口。",
    ],
  },
  diagnostic: {
    en: [
      "Trace the water path from the tray to the stain before opening anything.",
      "Confirm the drain runs and the pump clears within a minute.",
      "Check insulation along the whole pipe run inside the void.",
      "Rule out a slab or roof leak by testing with the unit off during rain.",
    ],
    ms: [
      "Jejaki laluan air dari dulang ke bekas sebelum membuka apa-apa.",
      "Sahkan saliran mengalir dan pam mengosongkan dalam satu minit.",
      "Periksa penebat di sepanjang laluan paip dalam ruang siling.",
      "Singen kebocoran papak atau bumbung dengan menguji semasa unit dimatikan dalam hujan.",
    ],
    zh: [
      "开东西之前，先把水路从接水盘追到水渍处。",
      "确认排水能走、泵一分钟内抽干。",
      "沿吊顶里的整段管路检查保温。",
      "下雨时关机试一次，把楼板或屋顶漏水排除掉。",
    ],
  },
  repairVsReplace: {
    en: "Almost every ceiling stain is a cleaning or insulation repair, not a unit replacement. A blocked drain, a loose hose or a split in the insulation is a modest bill. Replacing the ceiling board is a different trade, and we will name it rather than quietly include it.",
    ms: "Hampir setiap bekas siling ialah pembaikan pembersihan atau penebat, bukan penggantian unit. Saliran tersumbat, hos longgar atau penebat terbelah ialah bil sederhana. Mengganti papan siling ialah kerja tukang lain, dan kami akan namakannya dan bukan memasukkannya secara senyap.",
    zh: "几乎每个吊顶水渍都是清洗或保温的修，不是换机。通排水、接软管、补保温，账都不大。换吊顶板属于别的工种，我们会点名说清，不会悄悄算进去。",
  },
  safety: {
    en: "Water above a ceiling reaches light fittings, smoke detectors and junction boxes before it reaches the floor. If the stain is near any of those, switch that circuit off and leave it off until the ceiling is dry.",
    ms: "Air di atas siling sampai ke lampu, pengesan asap dan kotak simpang sebelum sampai ke lantai. Jika bekas berhampiran mana-mana daripadanya, matikan litar itu dan biarkan mati sehingga siling kering.",
    zh: "吊顶上方的水，会先碰到灯具、烟感和接线盒，才滴到地面。水渍靠近这些东西时，先断那一回路，干透之前不要送电。",
  },
  prevention: {
    en: [
      "Flush the drain at every service and confirm the pump clears.",
      "Check insulation on any pipe inside a cold void.",
      "Fix the first stain; a second one usually means a bigger leak.",
    ],
    ms: [
      "Bilas saliran pada setiap servis dan sahkan pam mengosongkan.",
      "Periksa penebat pada mana-mana paip dalam ruang sejuk.",
      "Baiki bekas pertama; yang kedua biasanya bermakna kebocoran lebih besar.",
    ],
    zh: [
      "每次保养都冲洗排水，并确认泵抽得干。",
      "冷吊顶里的管子都要检查保温。",
      "第一个水渍就修 —— 出现第二个，通常漏得更大了。",
    ],
  },
  primaryService: "repair",
  faqs: {
    en: [
      { question: "The stain is dry now. Can I ignore it?", answer: "Check it again during the next rain and after the next long run. A dry ring with a wet season behind it usually means it will return unless the cause was fixed." },
      { question: "Do you repair the ceiling?", answer: "No — we repair the cause and leave the ceiling dry. Board replacement, skim and paint are a different trade, and we will say so rather than quote for it vaguely." },
      { question: "Could it be the roof rather than the air-cond?", answer: "Yes, and it is worth ruling out first: if the stain grows while the unit is switched off, the air-cond is not the source." },
    ],
    ms: [
      { question: "Bekas sudah kering. Boleh abaikan?", answer: "Periksa semula pada hujan berikutnya dan selepas penggunaan panjang berikutnya. Bulatan kering yang didahului musim basah biasanya akan kembali melainkan puncanya dibaiki." },
      { question: "Adakah anda membaiki siling?", answer: "Tidak — kami membaiki puncanya dan membiarkan siling kering. Penggantian papan, lepa dan cat ialah kerja tukang lain, dan kami akan beritahu, bukan menyebut secara kabur." },
      { question: "Boleh jadi bumbung dan bukan aircond?", answer: "Boleh, dan wajar disingkirkan dahulu: jika bekas membesar semasa unit dimatikan, aircond bukan puncanya." },
    ],
    zh: [
      { question: "水渍现在干了，可以不管吗？", answer: "下一场雨、下一次长时间开机之后再检查。干掉的圈背后是一个湿季，除非原因修掉，不然它会回来。" },
      { question: "你们修天花板吗？", answer: "不修 —— 我们修原因，让吊顶干下来。换板、批灰、油漆是另一个工种，我们会直说，不会含糊地报进来。" },
      { question: "会不会是屋顶不是空调？", answer: "有可能，而且该先排除：关机时水渍还在扩大，源头就不是空调。" },
    ],
  },
};

export const highBill: ProblemContent = {
  route: "highBill",
  slug: "high-electricity-bill",
  name: { en: "High Electricity Bill", ms: "Bil Elektrik Tinggi", zh: "电费偏高" },
  headline: {
    en: "The bill went up and nothing changed — except the way the air-cond is running",
    ms: "Bil naik dan tiada yang berubah — kecuali cara aircond berjalan",
    zh: "电费涨了，什么都没变 —— 只是空调的运行方式变了",
  },
  summary: {
    en: "An air-cond that has lost efficiency does not announce it; it simply runs longer for the same comfort. A dirty coil, a low charge or a short-cycling unit can add a third to its own consumption.",
    ms: "Aircond yang kehilangan kecekapan tidak mengumumkannya; ia hanya berjalan lebih lama untuk keselesaan yang sama. Gegelung kotor, cas rendah atau unit berkitar pendek boleh menambah satu pertiga kepada penggunaannya sendiri.",
    zh: "效率掉了的空调不会告诉你；它只是用更长的运行时间换同样的舒适。盘管脏、冷媒不足、频繁启停，都能让它自己的耗电多出三分之一。",
  },
  causes: {
    en: [
      { title: "Dirty coil and filter", body: "Heat transfer falls, so the compressor runs longer for the same result. It is the single most common efficiency loss and the cheapest to fix." },
      { title: "Low refrigerant charge", body: "A system short of gas runs continuously and achieves less. The compressor works hardest for the smallest result, which is exactly what shows on a bill." },
      { title: "Short cycling", body: "Every start draws a surge, and a unit that restarts often spends more energy getting to temperature than it does holding it." },
      { title: "Outdoor unit starved of air", body: "A condenser boxed in, or one with a blocked coil, rejects less heat and raises the compressor's current draw for the whole run." },
      { title: "Setpoint and fan mode", body: "16 °C on high fan all night, or Fan mode in a hot room, are habits rather than faults — and they cost more than any part on this page." },
    ],
    ms: [
      { title: "Gegelung dan penapis kotor", body: "Pemindahan haba menurun, jadi kompressor berjalan lebih lama untuk hasil yang sama. Ia kehilangan kecekapan paling biasa dan termurah dibaiki." },
      { title: "Cas refrigeran rendah", body: "Sistem yang kekurangan gas berjalan berterusan dan mencapai kurang. Kompressor bekerja paling kuat untuk hasil terkecil, dan itulah yang muncul pada bil." },
      { title: "Kitaran pendek", body: "Setiap permulaan menarik lonjakan, dan unit yang kerap bermula semula membelanjakan lebih tenaga untuk sampai ke suhu daripada untuk mengekalkannya." },
      { title: "Unit luar kekurangan udara", body: "Kondenser terkepung, atau gegelung tersumbat, membuang kurang haba dan meningkatkan tarikan arus kompressor sepanjang masa berjalan." },
      { title: "Sasaran suhu dan mod kipas", body: "16 °C pada kipas tinggi sepanjang malam, atau mod Kipas dalam bilik panas, ialah tabiat dan bukan kerosakan — dan ia lebih mahal daripada mana-mana alat di halaman ini." },
    ],
    zh: [
      { title: "盘管和滤网脏", body: "换热变差，压缩机为同样的效果跑更久。这是最常见的效率损失，也最好修。" },
      { title: "冷媒不足", body: "缺冷媒的系统一直跑却出不了效果。压缩机用最大的力气换最小的结果，电费单上就是这件事。" },
      { title: "频繁启停", body: "每次启动都要一次冲击电流，反复重启的机器，把能量花在「到达温度」上，而不是「维持温度」上。" },
      { title: "室外机喘不过气", body: "冷凝器被围住，或者盘管堵了，散不出热，整个运行过程里压缩机电流都在升。" },
      { title: "设定温度和风速习惯", body: "整晚 16 °C 配高速风，或者在热房间里开送风模式，那是习惯不是故障 —— 但它们比这页上任何一个零件都贵。" },
    ],
  },
  selfChecks: {
    en: [
      "Compare this month's units against the same month last year, at the same tariff.",
      "Set 23–24 °C with fan on medium for a week and note the difference.",
      "Clean the filter, then look at the outdoor coil through the grille for a mat of dust.",
    ],
    ms: [
      "Bandingkan unit bulan ini dengan bulan sama tahun lalu, pada tarif yang sama.",
      "Tetapkan 23–24 °C dengan kipas sederhana selama seminggu dan catat bezanya.",
      "Cuci penapis, kemudian lihat gegelung luar melalui grille untuk lapisan habuk.",
    ],
    zh: [
      "拿本月度数跟去年同月、同一电价对比。",
      "设 23–24 °C、中风速跑一周，记下差别。",
      "洗滤网，然后从格栅看室外盘管有没有糊上一层灰。",
    ],
  },
  diagnostic: {
    en: [
      "Measure supply and return temperatures to see how much cooling each hour buys.",
      "Read pressures and superheat to check the charge rather than assuming it.",
      "Measure compressor current against the nameplate.",
      "Check the condenser for airflow restriction and the filter for bypass.",
    ],
    ms: [
      "Ukur suhu bekalan dan balik untuk melihat berapa banyak penyejukan setiap jam dibeli.",
      "Baca tekanan dan haba lampau untuk menyemak cas, bukan mengandaikan.",
      "Ukur arus kompressor berbanding plat nama.",
      "Periksa kondenser untuk sekatan aliran dan penapis untuk pintasan.",
    ],
    zh: [
      "量进出风温度，看每小时到底买到多少冷。",
      "读压力与过热度，去核对冷媒量而不是假设。",
      "量压缩机电流，跟铭牌比。",
      "查冷凝器风路是否受阻，滤网是否在漏风。",
    ],
  },
  repairVsReplace: {
    en: "Most high bills are fixed by a wash, a corrected charge or a change of habit — not by a new unit. Replacement makes sense when the machine is over ten years old, has needed two compressor-level repairs, and a modern inverter unit would genuinely run less. We would rather show you a month of readings than a brochure.",
    ms: "Kebanyakan bil tinggi diselesaikan dengan cucian, cas yang dibetulkan atau perubahan tabiat — bukan unit baharu. Penggantian wajar apabila mesin melebihi sepuluh tahun, telah memerlukan dua pembaikan peringkat kompressor, dan unit inverter moden benar-benar akan berjalan lebih singkat. Kami lebih suka tunjukkan bacaan sebulan daripada risalah.",
    zh: "大多数高电费，靠一次清洗、一次冷媒校正、或者改一个习惯就解决 —— 不是换机。真正该换的是：超过十年、已经做过两次压缩机级别的修理、而且现代变频机确实会更省。我们宁可给您看一个月的读数，也不给您看宣传册。",
  },
  prevention: {
    en: [
      "Set 23–24 °C and use a medium fan instead of 16 °C on high.",
      "Service every 3–4 months so the coil keeps its heat transfer.",
      "Switch off units in rooms nobody is using.",
    ],
    ms: [
      "Tetapkan 23–24 °C dan guna kipas sederhana, bukan 16 °C pada tinggi.",
      "Servis setiap 3–4 bulan supaya gegelung mengekalkan pemindahan haba.",
      "Matikan unit di bilik yang tiada orang.",
    ],
    zh: [
      "设 23–24 °C、用中风速，而不是 16 °C 拉满。",
      "每 3–4 个月保养，盘管的换热才保得住。",
      "没人用的房间，机器关掉。",
    ],
  },
  primaryService: "servicing",
  faqs: {
    en: [
      { question: "How much can a dirty coil add to the bill?", answer: "It is not a fixed number, but a coated coil and filter routinely lengthen run time by a third. On a household with three units, that is the difference you are looking at." },
      { question: "Does a lower setpoint cool faster?", answer: "No. It only makes the unit run longer to reach a temperature the room may never hold. 23–24 °C with a medium fan is the efficient setting here." },
      { question: "Is an old unit always the reason?", answer: "No. A clean ten-year-old unit can beat a neglected three-year-old one. Measure the machine before blaming its age." },
    ],
    ms: [
      { question: "Berapa banyak gegelung kotor menambah bil?", answer: "Bukan angka tetap, tetapi gegelung dan penapis bersalut lazimnya memanjangkan masa berjalan sebanyak satu pertiga. Pada rumah dengan tiga unit, itulah bezanya." },
      { question: "Sasaran lebih rendah menyejuk lebih cepat?", answer: "Tidak. Ia hanya membuat unit berjalan lebih lama untuk mencapai suhu yang bilik mungkin tidak dapat kekalkan. 23–24 °C dengan kipas sederhana ialah tetapan cekap di sini." },
      { question: "Unit lama selalu puncanya?", answer: "Tidak. Unit sepuluh tahun yang bersih boleh mengalahkan unit tiga tahun yang diabaikan. Ukur mesin sebelum menyalahkan usianya." },
    ],
    zh: [
      { question: "脏盘管会让电费多多少？", answer: "没有固定数字，但糊住的盘管和滤网，通常会把运行时间拉长三分之一。三台机的家庭，差的就是这个。" },
      { question: "设更低会冷得更快吗？", answer: "不会。它只让机器跑更久去追一个房间可能维持不住的温度。23–24 °C 配中风速，在这里才是省电的设定。" },
      { question: "旧机一定是原因吗？", answer: "不一定。一台干净的十年机，可以打败一台被忽略的三年机。先量机器，再怪年龄。" },
    ],
  },
};

export const undersizedUnit: ProblemContent = {
  route: "undersizedUnit",
  slug: "undersized-unit",
  name: { en: "Undersized Unit", ms: "Unit Kurang Saiz", zh: "匹数不足" },
  headline: {
    en: "It runs all day and never quite gets there — sometimes the machine is simply too small",
    ms: "Ia berjalan sepanjang hari dan tidak pernah cukup — kadangkala mesin memang terlalu kecil",
    zh: "一整天都在跑却始终差一点 —— 有时候就是机器太小",
  },
  summary: {
    en: "An undersized unit is not broken. It works perfectly and still loses, because the room needs more cooling than the machine can deliver at the hottest hour of the day.",
    ms: "Unit kurang saiz bukan rosak. Ia berfungsi sempurna dan masih kalah, kerana bilik memerlukan lebih penyejukan daripada yang mesin mampu beri pada jam paling panas.",
    zh: "匹数不足不是坏。它工作得很好，却还是输 —— 因为房间在最热的那几个小时需要的冷量，超过了机器能给的。",
  },
  causes: {
    en: [
      { title: "Capacity chosen by floor area alone", body: "Area is only one input. A west wall, a top-floor roof, single glazing and four occupants can double the load the same room carried when it was empty." },
      { title: "Room use changed", body: "A bedroom turned into a home office with two monitors and a closed door; a living room that now has a glass extension. The unit was right for the old use." },
      { title: "Load added after installation", body: "A new skylight, an unshaded glass wall, or a server cabinet. Nothing about the air-cond changed; everything about the room did." },
      { title: "Airflow blocked by furniture or a partition", body: "A cabinet in front of the outlet or a new partition wall turns a correctly sized unit into an undersized one, because the cold air never reaches the far side." },
      { title: "Unit running below its nominal capacity", body: "Before accepting \"too small\", confirm the machine is actually delivering: a dirty coil or low charge makes a correctly sized unit behave exactly like an undersized one." },
    ],
    ms: [
      { title: "Kapasiti dipilih berdasarkan luas lantai sahaja", body: "Luas hanya satu input. Dinding barat, bumbung tingkat atas, kaca tunggal dan empat penghuni boleh menggandakan beban yang bilik sama tanggung ketika kosong." },
      { title: "Kegunaan bilik berubah", body: "Bilik tidur menjadi pejabat rumah dengan dua monitor dan pintu tertutup; ruang tamu yang kini ada sambungan kaca. Unit itu betul untuk kegunaan lama." },
      { title: "Beban ditambah selepas pemasangan", body: "Skylight baharu, dinding kaca tanpa teduhan, atau kabinet pelayan. Tiada apa pada aircond berubah; segalanya pada bilik berubah." },
      { title: "Aliran udara terhalang perabot atau sekatan", body: "Almari di hadapan alur keluar atau dinding sekatan baharu menjadikan unit bersaiz betul sebagai kurang saiz, kerana udara sejuk tidak sampai ke seberang." },
      { title: "Unit berjalan di bawah kapasiti nominalnya", body: "Sebelum menerima \"terlalu kecil\", sahkan mesin benar-benar memberi: gegelung kotor atau cas rendah membuat unit bersaiz betul berkelakuan tepat seperti kurang saiz." },
    ],
    zh: [
      { title: "只按面积选匹数", body: "面积只是其中一个输入。西晒墙、顶楼屋面、单层玻璃再加四个人，能让同一个房间的负荷翻倍。" },
      { title: "房间用法变了", body: "卧室变成放两台显示器的居家办公室、门还关着；客厅后来加了玻璃外扩。机器对「以前」是对的。" },
      { title: "装完之后又加了负荷", body: "新开的天窗、没有遮阳的玻璃墙、一台服务器柜。空调什么都没变，房间全变了。" },
      { title: "气流被家具或隔断挡住", body: "出风口前一个柜子，或者新砌的一道隔断，就能把匹数正确的机器变成「不够」，因为冷风根本到不了另一头。" },
      { title: "机器没有跑出额定能力", body: "在认定「太小」之前，先确认它真的在出力：脏盘管或冷媒不足，会让一台匹数正确的机器表现得跟不够一模一样。" },
    ],
  },
  selfChecks: {
    en: [
      "Measure the vent-to-return difference: a healthy unit gives a clear drop, a struggling one barely any.",
      "Note the hour it stops coping — late afternoon is load, midday is usually sun on glass.",
      "Check for a new heat source or a blocked outlet before considering a new unit.",
    ],
    ms: [
      "Ukur perbezaan alur keluar ke balik: unit sihat memberi penurunan jelas, yang bergelut hampir tiada.",
      "Catat jam ia mula gagal — lewat petang bermakna beban, tengah hari biasanya matahari pada kaca.",
      "Periksa sumber haba baharu atau alur keluar tersekat sebelum mempertimbangkan unit baharu.",
    ],
    zh: [
      "量出风与回风的温差：健康机器有明确的落差，吃力的几乎没有。",
      "记下它从几点开始撑不住 —— 傍晚多半是负荷，正午多半是玻璃晒。",
      "先查有没有新的热源、出风口有没有被挡，再考虑换机。",
    ],
  },
  diagnostic: {
    en: [
      "Measure the unit's actual delivered capacity, not just its nameplate.",
      "Check airflow, charge and coil condition to prove the machine is healthy.",
      "Estimate the room load from glazing, orientation, occupancy and roof.",
      "Compare the two numbers before recommending anything.",
    ],
    ms: [
      "Ukur kapasiti sebenar yang dihantar unit, bukan sekadar plat namanya.",
      "Semak aliran udara, cas dan keadaan gegelung untuk membuktikan mesin sihat.",
      "Anggarkan beban bilik daripada kaca, orientasi, penghuni dan bumbung.",
      "Bandingkan kedua-dua angka sebelum mencadangkan apa-apa.",
    ],
    zh: [
      "量机器实际交付的能力，而不是只看铭牌。",
      "查风量、冷媒量与盘管状态，先证明机器是健康的。",
      "按玻璃、朝向、人数和屋面估算房间负荷。",
      "两个数字摆在一起，再谈建议。",
    ],
  },
  repairVsReplace: {
    en: "If the machine is healthy and the load is genuinely higher, no repair changes the outcome — the honest options are a larger unit, better shading, or moving this unit to a room it fits. That last one is often the cheapest and the one nobody quotes for, so ask about it.",
    ms: "Jika mesin sihat dan bebannya memang lebih tinggi, tiada pembaikan mengubah hasilnya — pilihan jujurnya ialah unit lebih besar, teduhan lebih baik, atau memindahkan unit ini ke bilik yang sesuai. Yang terakhir kerap paling murah dan tiada siapa menyebutnya, jadi tanyakan.",
    zh: "机器是健康的、负荷确实更高，那就没有任何「修」能改变结果 —— 老实的选项是换大一号、加强遮阳，或者把这台挪到合适的房间。最后这一种常常最便宜，却没人会主动报，所以记得问。",
  },
  prevention: {
    en: [
      "Size from load — glazing, orientation, roof, occupancy — not area alone.",
      "Shade west glass before buying a bigger machine.",
      "Keep the outlet and return clear of furniture and partitions.",
    ],
    ms: [
      "Saizkan daripada beban — kaca, orientasi, bumbung, penghuni — bukan luas semata-mata.",
      "Teduhkan kaca barat sebelum membeli mesin lebih besar.",
      "Jauhkan alur keluar dan balik daripada perabot dan sekatan.",
    ],
    zh: [
      "按负荷选匹数 —— 玻璃、朝向、屋面、人数 —— 不是只看面积。",
      "先给西晒玻璃遮阳，再考虑换大机器。",
      "出风口和回风口不要被家具、隔断挡住。",
    ],
  },
  primaryService: "installation",
  faqs: {
    en: [
      { question: "How do I know the size I need?", answer: "Use the BTU calculator as a starting point, then confirm against the room's glazing and orientation. A 1.0 HP unit and a 1.5 HP unit cost the same to service, so the decision is about comfort and running cost, not the service bill." },
      { question: "Can I just run it colder?", answer: "No. A lower setpoint does not add capacity; it only makes the machine run continuously and use more electricity for the same result." },
      { question: "Would a second unit be better than one big one?", answer: "Often yes for a long or divided room: two smaller units reach both ends. One big unit in a partitioned room is how a correctly sized machine ends up losing." },
    ],
    ms: [
      { question: "Bagaimana saya tahu saiz yang saya perlukan?", answer: "Gunakan kalkulator BTU sebagai titik mula, kemudian sahkan dengan kaca dan orientasi bilik. Unit 1.0 HP dan 1.5 HP sama kos servisnya, jadi keputusannya tentang keselesaan dan kos berjalan, bukan bil servis." },
      { question: "Boleh saya tetapkan lebih sejuk sahaja?", answer: "Tidak. Sasaran lebih rendah tidak menambah kapasiti; ia hanya membuat mesin berjalan berterusan dan menggunakan lebih elektrik untuk hasil yang sama." },
      { question: "Dua unit lebih baik daripada satu besar?", answer: "Kerap ya untuk bilik panjang atau bersekat: dua unit lebih kecil sampai ke kedua hujung. Satu unit besar dalam bilik bersekat ialah cara mesin bersaiz betul akhirnya kalah." },
    ],
    zh: [
      { question: "怎么知道我该用多大匹数？", answer: "先用 BTU 计算器做起点，再按房间玻璃和朝向校正。1.0 匹和 1.5 匹的保养价一样，所以这个决定是舒适和运行成本，不是保养单。" },
      { question: "把它调更冷不就行了？", answer: "不行。设定更低不会增加能力，只会让机器一直跑，用更多电换同样的结果。" },
      { question: "两台小的比一台大的好吗？", answer: "长条形或隔断过的房间，通常是：两台小机能够到两头。隔断房间里放一台大机，正是「匹数正确却还是输」的典型。" },
    ],
  },
};

export const frequentGasTopUp: ProblemContent = {
  route: "frequentGasTopUp",
  slug: "frequent-gas-top-up",
  name: { en: "Gas Every Few Months", ms: "Tambah Gas Setiap Beberapa Bulan", zh: "每隔几个月就要加冷媒" },
  headline: {
    en: "If you are buying gas twice a year, you are paying for a leak in instalments",
    ms: "Jika anda membeli gas dua kali setahun, anda membayar kebocoran secara ansuran",
    zh: "一年加两次气，就是在分期付款买一个漏点",
  },
  summary: {
    en: "Refrigerant is not a consumable. A system that needs regular top-ups has an unresolved leak, and every top-up adds pressure to a joint that is already failing.",
    ms: "Refrigeran bukan bahan habis guna. Sistem yang memerlukan tambahan berkala mempunyai kebocoran yang belum selesai, dan setiap tambahan menambah tekanan pada sambungan yang sudah gagal.",
    zh: "冷媒不是消耗品。需要定期加气的系统，有一个还没解决的漏点，而每次加气都在给一个已经在漏的接头加压。",
  },
  causes: {
    en: [
      { title: "The leak was never located", body: "Each visit added gas and left. The pressure went up, the symptom went away, and the leak kept venting into the ceiling void." },
      { title: "A flare that is re-tightened instead of re-made", body: "Tightening a leaking flare buys weeks. The cone is already deformed; it needs cutting back and re-flaring with a torque wrench." },
      { title: "Coil corrosion at a coastal or industrial site", body: "Salt air and chemical fumes eat aluminium. A coil with several pits leaks faster than any top-up can compensate for." },
      { title: "Vibration damage in the line set", body: "Pipe rubbing on a bracket or a wall slowly thins the wall. It leaks at the same place each time, which is why a second leak at the same spot is not bad luck." },
      { title: "A mixed-refrigerant system", body: "A unit topped up with the wrong gas runs at the wrong pressures and can look like a permanent leak. Check what is actually in the system before buying more." },
    ],
    ms: [
      { title: "Kebocoran tidak pernah dijumpai", body: "Setiap lawatan menambah gas dan beredar. Tekanan naik, gejala hilang, dan kebocoran terus membebaskan gas ke ruang siling." },
      { title: "Fler diketatkan semula dan bukan dibuat semula", body: "Mengetatkan fler yang bocor membeli beberapa minggu. Konnya sudah cacat; ia perlu dipotong balik dan difler semula dengan sepana tork." },
      { title: "Karat gegelung di tapak pesisir atau industri", body: "Udara masin dan wasap kimia memakan aluminium. Gegelung dengan beberapa lubang bocor lebih cepat daripada kemampuan tambahan mengimbanginya." },
      { title: "Kerosakan getaran pada talian paip", body: "Paip bergesel pada pendakap atau dinding melonggarkan dindingnya perlahan-lahan. Ia bocor di tempat sama setiap kali, sebab itu kebocoran kedua di titik sama bukan nasib malang." },
      { title: "Sistem bercampur refrigeran", body: "Unit yang ditambah gas salah berjalan pada tekanan salah dan kelihatan seperti kebocoran kekal. Sahkan apa yang sebenarnya ada dalam sistem sebelum membeli lagi." },
    ],
    zh: [
      { title: "漏点从来没被找到", body: "每次上门都是加点气就走。压力上去了、症状消失了，漏点继续往吊顶里放冷媒。" },
      { title: "喇叭口只是再拧紧，而不是重做", body: "把漏的喇叭口再拧一遍，只是买几周。锥面已经变形，必须切回去、用扭矩扳手重新扩。" },
      { title: "海边或工业区盘管腐蚀", body: "盐雾和化学气体吃铝。已经多处沙眼的盘管，漏得比任何加气都快。" },
      { title: "管路振动磨伤", body: "管子磨在支架或墙上，管壁慢慢变薄。每次都漏在同一个地方 —— 同一处第二次漏，不是运气差。" },
      { title: "系统里混了冷媒", body: "加错气的机器，压力跑偏，看起来像永远在漏。再买气之前，先确认系统里到底是什么。" },
    ],
  },
  selfChecks: {
    en: [
      "Look at the service valve caps and flare joints for oil stains.",
      "Note the interval between top-ups: three months is a substantial leak, twelve is a slow one.",
      "Check whether the same workshop tested for a leak or only added gas.",
    ],
    ms: [
      "Lihat penutup injap servis dan sambungan fler untuk kesan minyak.",
      "Catat selang antara tambahan: tiga bulan ialah kebocoran besar, dua belas ialah perlahan.",
      "Periksa sama ada bengkel yang sama menguji kebocoran atau hanya menambah gas.",
    ],
    zh: [
      "看检修阀帽和喇叭口有没有油迹。",
      "记下每次加气的间隔：三个月是大漏，十二个月是慢漏。",
      "回想那家工场是做了检漏，还是只加了气。",
    ],
  },
  diagnostic: {
    en: [
      "Pressure-test and hold — a leak test that ends in ten minutes is not a leak test.",
      "Soap-test every joint, then use an electronic detector on the coil.",
      "Recover and weigh the charge so the next visit has a baseline.",
      "Confirm the correct refrigerant for the model before charging anything.",
    ],
    ms: [
      "Uji tekanan dan tahan — ujian kebocoran yang berakhir dalam sepuluh minit bukan ujian kebocoran.",
      "Uji sabun setiap sambungan, kemudian guna pengesan elektronik pada gegelung.",
      "Pulihkan dan timbang cas supaya lawatan berikutnya ada garis dasar.",
      "Sahkan refrigeran yang betul untuk model sebelum mengisi apa-apa.",
    ],
    zh: [
      "打压并且要站住 —— 十分钟就收工的，不叫检漏。",
      "每个接头做皂液测试，盘管用电子检漏仪扫。",
      "回收并称重，让下一次上门有基线。",
      "充注之前，先确认这个型号该用什么冷媒。",
    ],
  },
  repairVsReplace: {
    en: "Find the leak and repair it: that is the only version of this that ends. If the leak is in a coil that has gone porous in several places, the repair is a coil or an indoor unit, and the arithmetic should be shown in writing. Continuing to top up is the one option that costs the most over three years and fixes nothing.",
    ms: "Cari kebocoran dan baiki: itulah satu-satunya versi yang berakhir. Jika kebocoran pada gegelung yang berliang di beberapa tempat, pembaikannya gegelung atau unit dalaman, dan kiraannya patut ditunjukkan secara bertulis. Meneruskan tambahan ialah pilihan yang paling mahal dalam tiga tahun dan tidak membaiki apa-apa.",
    zh: "找到漏点、修掉它，这才是唯一会结束的版本。如果漏在已经多处沙眼的盘管上，修的就是盘管或整台室内机，这笔账应该写在纸上。继续加气，是三年下来最贵、又什么都没修好的那个选项。",
  },
  prevention: {
    en: [
      "Ask for a held pressure test before any gas goes in.",
      "Keep the receipt that records how much went in and when.",
      "Repair the leak the first time; the second top-up is the expensive habit.",
    ],
    ms: [
      "Minta ujian tekanan yang ditahan sebelum apa-apa gas dimasukkan.",
      "Simpan resit yang merekod berapa banyak diisi dan bila.",
      "Baiki kebocoran kali pertama; tambahan kedua ialah tabiat mahal.",
    ],
    zh: [
      "加气之前，先要一次能站住的打压测试。",
      "把加了多少、什么时候加的收据留好。",
      "第一次就把漏修掉；第二次加气开始，就是昂贵习惯。",
    ],
  },
  primaryService: "gasTopUp",
  faqs: {
    en: [
      { question: "Why do some workshops only top up?", answer: "Because it is fast and it works until it does not. A proper leak test takes time and sometimes a return visit, and it is the only version that stops you paying again." },
      { question: "How long should gas last?", answer: "The life of the system. A sealed system does not consume refrigerant, so \"it lasts about a year\" is a sentence that describes a leak, not a schedule." },
      { question: "Can you guarantee the leak is fixed?", answer: "We can guarantee we tested and where we repaired. Coil corrosion can develop elsewhere later; a joint we re-made should hold. Ask what was tested, and get it written down." },
    ],
    ms: [
      { question: "Mengapa sesetengah bengkel hanya tambah gas?", answer: "Kerana ia cepat dan berkesan sehingga tidak lagi. Ujian kebocoran yang betul mengambil masa dan kadangkala lawatan susulan, dan itulah satu-satunya versi yang menghentikan anda membayar lagi." },
      { question: "Berapa lama gas sepatutnya bertahan?", answer: "Sepanjang usia sistem. Sistem tertutup tidak menggunakan refrigeran, jadi \"ia bertahan sekitar setahun\" ialah ayat yang menerangkan kebocoran, bukan jadual." },
      { question: "Boleh jamin kebocoran dibaiki?", answer: "Kami boleh jamin kami menguji dan di mana kami membaiki. Karat gegelung boleh timbul di tempat lain kemudian; sambungan yang kami buat semula sepatutnya bertahan. Tanya apa yang diuji, dan minta ditulis." },
    ],
    zh: [
      { question: "为什么有些工场只会加气？", answer: "因为快，而且能撑到不能撑为止。认真检漏要时间，有时还要再上门一次 —— 但那是唯一能让您不用再付钱的版本。" },
      { question: "冷媒应该能撑多久？", answer: "整个系统的寿命。密闭系统不消耗冷媒，所以「大概一年加一次」这句话描述的是漏，不是保养计划。" },
      { question: "能保证漏修好吗？", answer: "我们能保证做过测试、以及修了哪里。盘管腐蚀日后可能在别处长出来；我们重做的接头应该能撑住。问清楚测了什么，并要求写下来。" },
    ],
  },
};

export const wrongGas: ProblemContent = {
  route: "wrongGas",
  slug: "wrong-refrigerant",
  name: { en: "Wrong Refrigerant", ms: "Gas Salah", zh: "冷媒用错" },
  headline: {
    en: "R22, R32, R410A — topping up with the wrong one is worse than not topping up",
    ms: "R22, R32, R410A — menambah yang salah lebih buruk daripada tidak menambah",
    zh: "R22、R32、R410A —— 加错，比不加更糟",
  },
  summary: {
    en: "Refrigerants are not interchangeable. Mixing them changes pressures, carries the wrong oil and can leave a machine running hot with a compressor that will not last the year.",
    ms: "Refrigeran tidak boleh ditukar ganti. Mencampurnya mengubah tekanan, membawa minyak yang salah dan boleh meninggalkan mesin berjalan panas dengan kompressor yang tidak akan bertahan setahun.",
    zh: "冷媒不能互换。混用会改变压力、带错冷冻油，还可能让机器在高温下运行，压缩机撑不到一年。",
  },
  causes: {
    en: [
      { title: "Top-up without checking the nameplate", body: "The single most common path to a mixed system. The model plate states the refrigerant; a workshop that does not read it is guessing with your compressor." },
      { title: "Reusing an old line set with a new unit", body: "An R22 line carrying mineral oil cannot serve an R32 or R410A machine, which needs POE oil. The residue reacts and the oil loses its lubricity." },
      { title: "Leftover gas in a recovery cylinder", body: "A cylinder that was not evacuated properly contaminates whatever is charged from it. This is why legitimate workshops keep one cylinder per refrigerant." },
      { title: "A previous \"conversion\" done halfway", body: "Changing the gas without changing the oil, the seals or the expansion device is not a conversion. The machine runs, badly, and fails early." },
      { title: "Unlabelled outdoor unit after a repair", body: "Someone replaced a component and topped up with whatever was on the van. The next technician has no way to know what is inside." },
    ],
    ms: [
      { title: "Tambah gas tanpa memeriksa plat nama", body: "Laluan paling biasa kepada sistem bercampur. Plat model menyatakan refrigerannya; bengkel yang tidak membacanya sedang meneka dengan kompressor anda." },
      { title: "Menggunakan talian paip lama dengan unit baharu", body: "Talian R22 yang membawa minyak mineral tidak boleh melayani mesin R32 atau R410A yang memerlukan minyak POE. Sisa bertindak balas dan minyak kehilangan pelincirannya." },
      { title: "Gas sisa dalam silinder pemulihan", body: "Silinder yang tidak dikosongkan dengan betul mencemarkan apa sahaja yang diisi daripadanya. Sebab itulah bengkel yang sah menyimpan satu silinder bagi setiap refrigeran." },
      { title: "\"Penukaran\" separuh jalan sebelumnya", body: "Menukar gas tanpa menukar minyak, kedap atau alat pengembangan bukan penukaran. Mesin berjalan, teruk, dan gagal awal." },
      { title: "Unit luar tidak berlabel selepas pembaikan", body: "Seseorang mengganti komponen dan menambah apa sahaja yang ada dalam van. Juruteknik seterusnya tiada cara mengetahui apa di dalamnya." },
    ],
    zh: [
      { title: "不看铭牌就加气", body: "通往混用系统最常见的路。铭牌上写着冷媒型号；不看就加的工场，是拿你的压缩机在猜。" },
      { title: "旧管路配新机", body: "走矿物油的 R22 管路，不能给需要 POE 油的 R32 或 R410A 机器用。残留物会起反应，油就失去润滑性。" },
      { title: "回收钢瓶里剩的旧气", body: "没抽干净的钢瓶，会污染从它充进去的一切。所以正规工场一种冷媒配一个瓶。" },
      { title: "以前做过半套「转换」", body: "不换油、不换密封件、不换节流装置，只换气，那不叫转换。机器能跑，跑得很差，然后早夭。" },
      { title: "修完之后室外机没有标识", body: "有人换了件，随手加了车上那瓶气。下一位技师无从得知里面是什么。" },
    ],
  },
  selfChecks: {
    en: [
      "Photograph the model plate on the outdoor unit — it names the refrigerant.",
      "Ask the last workshop what they charged, and in what quantity.",
      "Note whether the machine has run worse since the last top-up rather than better.",
    ],
    ms: [
      "Ambil gambar plat model pada unit luar — ia menyatakan refrigerannya.",
      "Tanya bengkel terakhir apa yang mereka isi, dan berapa banyak.",
      "Catat sama ada mesin berjalan lebih teruk sejak tambahan terakhir dan bukan lebih baik.",
    ],
    zh: [
      "拍下室外机的铭牌 —— 上面写着冷媒型号。",
      "问上一家工场加的是什么、加了多少。",
      "回想上次加气之后，机器是变好还是变差。",
    ],
  },
  diagnostic: {
    en: [
      "Read the nameplate and confirm the refrigerant the machine was built for.",
      "Compare running pressures against that refrigerant's expected range, not a generic table.",
      "Where the history is unknown, recover the charge and start again with a known gas and the correct oil.",
      "Check the oil type before reusing any line set.",
    ],
    ms: [
      "Baca plat nama dan sahkan refrigeran yang mesin dibina untuknya.",
      "Bandingkan tekanan berjalan dengan julat jangkaan refrigeran itu, bukan jadual generik.",
      "Jika sejarahnya tidak diketahui, pulihkan cas dan mulakan semula dengan gas yang diketahui dan minyak yang betul.",
      "Periksa jenis minyak sebelum menggunakan semula mana-mana talian paip.",
    ],
    zh: [
      "看铭牌，确认这台机器原本用的冷媒。",
      "把运行压力跟该冷媒的预期范围比，而不是跟一张通用表比。",
      "来路不明的话，回收掉，用确定的冷媒和正确的油重新做。",
      "沿用任何旧管路之前，先确认油型。",
    ],
  },
  repairVsReplace: {
    en: "If the system has been mixed, the repair is to recover everything, flush if the oils are incompatible, replace the dryer, vacuum and charge with the correct refrigerant — and to check the compressor survived. On an old machine that has been running on the wrong gas, the compressor may already be damaged, and that is when replacement is the honest recommendation.",
    ms: "Jika sistem telah dicampur, pembaikannya ialah memulihkan semuanya, membilas jika minyak tidak serasi, mengganti pengering, memvakum dan mengisi dengan refrigeran yang betul — serta memeriksa kompressor masih bertahan. Pada mesin lama yang berjalan dengan gas salah, kompressor mungkin sudah rosak, dan ketika itulah penggantian ialah cadangan jujur.",
    zh: "系统被混过的修法是：全部回收、油不相容就冲洗、换干燥过滤器、抽真空、充正确冷媒 —— 还要检查压缩机有没有撑过来。老机器长期跑错气，压缩机可能已经伤了，那种情况下换机才是老实的建议。",
  },
  safety: {
    en: "R32 is mildly flammable and must never be charged into a system designed for R410A or R22. If you smell gas or hear a hiss at the outdoor unit, keep ignition sources away, ventilate, and call rather than investigate.",
    ms: "R32 sedikit mudah terbakar dan tidak boleh sama sekali diisi ke dalam sistem yang direka untuk R410A atau R22. Jika anda menghidu gas atau mendengar desisan di unit luar, jauhkan sumber pencucuhan, buka pengudaraan, dan hubungi daripada menyiasat sendiri.",
    zh: "R32 略带可燃性，绝不能充进为 R410A 或 R22 设计的系统。在室外机闻到气味或听到嘶声，远离火源、保持通风，打电话而不是自己去查。",
  },
  prevention: {
    en: [
      "Photograph the outdoor nameplate and keep it on your phone.",
      "Tell the technician the model number before any gas is discussed.",
      "Insist the gas type and quantity are written on the invoice.",
    ],
    ms: [
      "Ambil gambar plat nama luar dan simpan dalam telefon.",
      "Beritahu juruteknik nombor model sebelum apa-apa perbincangan gas.",
      "Minta jenis dan kuantiti gas ditulis pada invois.",
    ],
    zh: [
      "拍下室外机铭牌，存在手机里。",
      "在谈加气之前，先把型号告诉技师。",
      "坚持在发票上写明冷媒型号和数量。",
    ],
  },
  primaryService: "gasTopUp",
  faqs: {
    en: [
      { question: "How do I know which gas my unit uses?", answer: "The outdoor unit's model plate states it, and the indoor unit's label usually repeats it. Photograph both; any technician who will not ask for the model number is not planning to check." },
      { question: "Can a technician convert my R22 unit to R32?", answer: "Not safely as a field job. The oil, the seals and the metering device all differ. What is sometimes done is replacing the whole unit, not converting it." },
      { question: "Is a mixed system immediately obvious?", answer: "No — it often runs for months with slightly wrong pressures and a warmer room, then fails. That is why the nameplate check before the first top-up matters more than the top-up itself." },
    ],
    ms: [
      { question: "Bagaimana saya tahu gas mana yang unit saya guna?", answer: "Plat model unit luar menyatakannya, dan label unit dalaman biasanya mengulanginya. Ambil gambar kedua-duanya; juruteknik yang enggan bertanya nombor model tidak merancang untuk memeriksa." },
      { question: "Boleh juruteknik menukar unit R22 saya ke R32?", answer: "Tidak selamat sebagai kerja lapangan. Minyak, kedap dan alat metering semuanya berbeza. Yang kadangkala dilakukan ialah mengganti seluruh unit, bukan menukarnya." },
      { question: "Sistem bercampur jelas serta-merta?", answer: "Tidak — ia kerap berjalan berbulan-bulan dengan tekanan sedikit salah dan bilik lebih panas, kemudian gagal. Sebab itulah pemeriksaan plat nama sebelum tambahan pertama lebih penting daripada tambahan itu sendiri." },
    ],
    zh: [
      { question: "怎么知道我这台用什么冷媒？", answer: "室外机铭牌上写着，室内机标签通常会重复一次。两个都拍下来；不肯问型号的技师，本来也没打算查。" },
      { question: "技师能把我的 R22 机改成 R32 吗？", answer: "作为现场作业不安全。油、密封件、节流装置全都不一样。有时所谓「改」其实是整台换掉，不是改。" },
      { question: "混了冷媒会马上看得出来吗？", answer: "不会 —— 它常常带着略微不对的压力和偏热的房间跑好几个月，然后坏掉。所以第一次加气之前查铭牌，比加气本身更重要。" },
    ],
  },
};
