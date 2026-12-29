import type { BrandContent } from "@/lib/content/types";
import { haier, hisense, midea } from "./brands-more-a";
import { lg, samsung, sharp } from "./brands-more-b";
import { hitachi, toshiba, york } from "./brands-more-c";
import { aux, carrier, gree } from "./brands-more-d";
import { dunhamBush, fujiaire, fujitsuGeneral, isonic, tcl } from "./brands-more-e";

/**
 * Brand pages, tier 1: the four brands that make up most of the air-cond
 * installed in a Klang Valley home. Every entry is written from what a
 * technician actually meets — never from a brochure.
 */

export const daikin: BrandContent = {
  slug: "daikin",
  name: "Daikin",
  tier: 1,
  origin: { en: "Japan", ms: "Jepun", zh: "日本" },
  headline: {
    en: "Daikin Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Daikin",
    zh: "大金空调保养与安装",
  },
  summary: {
    en: "The most common air-cond in Malaysian homes, which means parts are easy to find, and the faults are well understood rather than mysterious.",
    ms: "Aircond paling biasa di rumah Malaysia, bermakna alat ganti mudah dicari, dan kerosakannya difahami dan bukan misteri.",
    zh: "马来西亚住家最常见的冷气 —— 零件好找，毛病也已经被摸透，不会变成谜。",
  },
  overview: {
    en: [
      "Daikin is the brand we see most often, in every housing type from a single-bedroom flat to a bungalow with six indoor units. Because the installed base is so large, the failure patterns are predictable and the parts are on the shelf: a flare joint, a capacitor, a fan motor or a PCB can usually be sourced the same week rather than ordered from overseas.",
      "Most of the units in service here are wall-mounted splits in the 1.0 to 2.0 HP range, with a growing number of ceiling cassettes in offices and newer apartments. The older inverter boards are the part that fails most often on units past their eighth year, and that is the point at which the repair-versus-replace question becomes a real calculation rather than a sales pitch.",
      "What we do not do is treat a Daikin as self-maintaining because it is a good brand. A fouled coil on a well-built unit still delivers half its rated capacity, and the most common complaint we get about Daikin is not a failure at all — it is a unit that was never washed.",
    ],
    ms: [
      "Daikin ialah jenama yang paling kerap kami lihat, dalam setiap jenis kediaman daripada flat satu bilik tidur hingga banglo dengan enam unit dalaman. Kerana pangkalan pemasangannya besar, corak kerosakannya boleh dijangka dan alat gantinya ada di rak: sambungan flare, kapasitor, motor kipas atau PCB biasanya boleh didapati dalam minggu yang sama dan bukan ditempah dari luar negara.",
      "Kebanyakan unit yang beroperasi di sini ialah split dinding dalam julat 1.0 hingga 2.0 HP, dengan bilangan kaset siling yang bertambah di pejabat dan apartmen baharu. Papan inverter lama ialah bahagian yang paling kerap gagal pada unit melepasi tahun kelapan, dan di situlah persoalan baiki-lawan-ganti menjadi kiraan sebenar dan bukan jualan.",
      "Apa yang kami tidak lakukan ialah menganggap Daikin boleh menyelenggara sendiri kerana jenamanya baik. Gegelung kotor pada unit yang dibina baik masih memberi separuh kapasiti kadarnya, dan aduan paling biasa kami tentang Daikin sebenarnya bukan kerosakan — ia unit yang tidak pernah dicuci.",
    ],
    zh: [
      "大金是我们见得最多的牌子，从一房组屋到六台室内机的独立屋，每种住宅都有。因为存量太大，故障模式可预测，零件也在货架上：喇叭口、电容、风马达或电路板，通常当周就找得到，不用等海外订货。",
      "这里在用的多是 1.0 到 2.0 HP 的壁挂分体机，办公室和较新公寓里的嵌入式机组也越来越多。过了第八年的机器，最常坏的是旧的变频板；到这个阶段，「修还是换」才变成一笔真正的算术，而不是销售话术。",
      "我们不会因为品牌好，就当它不需要保养。再好的机器，盘管一脏，出的还是额定冷量的一半；而我们接到关于大金最多的投诉，根本不是故障 —— 是一台从没洗过的机。",
    ],
  },
  faults: {
    en: [
      {
        title: "A fouled coil long before anything breaks",
        body: "The most common Daikin job is a wash, not a repair. Because the units last, they are often left ten years without a chemical clean, and by then the blower is out of balance and the room smells. A wash at the right interval is cheaper than any part.",
      },
      {
        title: "Inverter board failure past year eight",
        body: "When an older inverter unit stops with a flashing timer light and no cooling, the board is usually the cause. We test the sensors and the outdoor board before replacing anything, because a sensor fault can imitate a board fault exactly.",
      },
      {
        title: "Gas loss at a flare joint, not in the coil",
        body: "On a Daikin the leak is usually at a flare connection that was made years ago and never re-torqued, not in the evaporator. We leak-test the joints before quoting a coil, and we pressure-test after any repair rather than topping up and hoping.",
      },
    ],
    ms: [
      {
        title: "Gegelung kotor jauh sebelum apa-apa rosak",
        body: "Kerja Daikin paling biasa ialah cucian, bukan pembaikan. Kerana unitnya tahan lama, ia sering dibiarkan sepuluh tahun tanpa cucian kimia, dan menjelang itu blower tidak seimbang serta bilik berbau. Cucian pada selang yang betul lebih murah daripada mana-mana alat ganti.",
      },
      {
        title: "Kegagalan papan inverter selepas tahun kelapan",
        body: "Apabila unit inverter lama berhenti dengan lampu pemasa berkelip dan tiada penyejukan, papan biasanya puncanya. Kami menguji sensor dan papan luar sebelum mengganti apa-apa, kerana kerosakan sensor boleh meniru kerosakan papan dengan tepat.",
      },
      {
        title: "Kehilangan gas pada sambungan flare, bukan dalam gegelung",
        body: "Pada Daikin, kebocoran biasanya pada sambungan flare yang dibuat bertahun lalu dan tidak pernah diketatkan semula, bukan pada penyejat. Kami menguji kebocoran sambungan sebelum menyebut harga gegelung, dan menguji tekanan selepas sebarang pembaikan dan bukan sekadar menambah gas.",
      },
    ],
    zh: [
      {
        title: "什么都还没坏，盘管先脏了",
        body: "大金最常见的活是清洗，不是修理。机器耐用，反而常常十年没做过化学清洗，到那时风轮已经失衡、房间也有味道。按间隔清洗，比任何零件都便宜。",
      },
      {
        title: "第八年之后的变频板故障",
        body: "老变频机停掉、定时灯闪、不制冷，通常是板的问题。但换任何东西之前，我们会先测传感器和室外板 —— 传感器故障可以把板故障模仿得一模一样。",
      },
      {
        title: "漏气在喇叭口，不在盘管",
        body: "大金的漏点通常在多年前做过、之后再没复紧过的喇叭口接头，而不是蒸发器。报价换盘管之前，我们先给接头试漏；任何修补之后都打压，而不是加点雪种赌一把。",
      },
    ],
  },
  parts: {
    en: "Daikin parts are the easiest in the market to obtain here: fan motors, capacitors, PCBs and remote handsets are held by local distributors and most spare-parts shops in the Klang Valley. That means a repair is usually a same-week job rather than a two-week wait, and it is the main practical reason this brand is worth repairing when something fails.",
    ms: "Alat ganti Daikin paling mudah diperoleh di pasaran: motor kipas, kapasitor, PCB dan alat kawalan dipegang oleh pengedar tempatan dan kebanyakan kedai alat ganti di Lembah Klang. Itu bermakna pembaikan biasanya kerja minggu yang sama dan bukan menunggu dua minggu, dan itulah sebab praktikal utama jenama ini berbaloi dibaiki apabila sesuatu rosak.",
    zh: "大金的零件在这里最好找：风马达、电容、电路板、遥控器，本地代理和巴生谷多数零件店都有货。所以修理通常是当周的活，而不是等两个星期 —— 这也是这个牌子出问题时值得修的主要现实理由。",
  },
  installation: {
    en: "Daikin installation is straightforward if two things are respected: the pipe length limit for the model, and a proper vacuum before the gas is released. We see a lot of units installed without either, and both faults look like a weak air-cond rather than an installation error. Every install we do is pressure-tested and vacuumed, and the pipe length and additional charge are written on the job sheet.",
    ms: "Pemasangan Daikin mudah jika dua perkara dihormati: had panjang paip untuk model itu, dan vakum yang betul sebelum gas dilepaskan. Kami melihat banyak unit dipasang tanpa kedua-duanya, dan kedua-dua kerosakan itu kelihatan seperti aircond lemah dan bukan kesilapan pemasangan. Setiap pemasangan kami diuji tekanan dan divakum, dan panjang paip serta cas tambahan ditulis pada helaian kerja.",
    zh: "大金的安装，只要守住两件事就简单：该型号的管长上限，以及放雪种前做好抽真空。我们见过太多两样都没做的安装，而这两种差错看起来都像「冷气不够冷」，而不是安装失误。我们每一单都打压、抽真空，管长和追加充注量都写在工单上。",
  },
  faqs: {
    en: [
      {
        question: "My Daikin is flashing a timer light and not cooling. Is the board gone?",
        answer:
          "Not always. A faulty thermistor or a low-pressure sensor produces the same symptom, and those are far cheaper than a board. We read the fault code, test the sensors and check the gas pressure before quoting a PCB — replacing a board on a sensor fault fixes nothing.",
      },
      {
        question: "Is a Daikin worth repairing at ten years old?",
        answer:
          "Usually yes for a mechanical fault, because the parts are cheap and available. It becomes a real question when the compressor or the inverter board has failed, since that is half the price of a new unit. We give both numbers and let you decide rather than pushing the replacement.",
      },
      {
        question: "Are Daikin parts easy to find in Malaysia?",
        answer:
          "Usually yes. Daikin has the largest installed base of any brand here, so the common failures — a flare joint, a capacitor, a fan motor, a PCB — are typically sourced the same week rather than ordered from overseas. Older inverter boards are the exception, and we confirm availability before quoting a repair.",
      },
    ],
    ms: [
      {
        question: "Daikin saya berkelip lampu pemasa dan tidak menyejuk. Papan sudah rosak?",
        answer:
          "Belum tentu. Termistor rosak atau sensor tekanan rendah menghasilkan gejala yang sama, dan itu jauh lebih murah daripada papan. Kami membaca kod kerosakan, menguji sensor dan memeriksa tekanan gas sebelum menyebut harga PCB — mengganti papan pada kerosakan sensor tidak menyelesaikan apa-apa.",
      },
      {
        question: "Berbaloikah membaiki Daikin berusia sepuluh tahun?",
        answer:
          "Biasanya ya untuk kerosakan mekanikal, kerana alat gantinya murah dan mudah didapati. Ia menjadi persoalan sebenar apabila kompresor atau papan inverter gagal, kerana itu separuh harga unit baharu. Kami beri kedua-dua angka dan biarkan anda memutuskan dan bukan mendesak penggantian.",
      },
      {
        question: "Adakah alat ganti Daikin mudah didapati di Malaysia?",
        answer:
          "Biasanya ya. Daikin mempunyai pangkalan pemasangan terbesar antara semua jenama di sini, jadi kerosakan biasa — sambungan flare, kapasitor, motor kipas, PCB — biasanya diperoleh dalam minggu yang sama dan bukan ditempah dari luar negara. Papan inverter lama ialah pengecualian, dan kami sahkan ketersediaan sebelum menyebut harga pembaikan.",
      },
    ],
    zh: [
      {
        question: "我的大金定时灯在闪、不制冷，是电路板坏了吗？",
        answer:
          "不一定。热敏电阻或低压传感器坏了，症状一模一样，而它们比板便宜得多。我们会先读故障码、测传感器、查雪种压力，再谈电路板的价 —— 传感器故障却换了板，等于什么都没修好。",
      },
      {
        question: "用了十年的大金还值得修吗？",
        answer:
          "机械类故障通常值得，因为零件便宜又好找。真正要算的时候，是压缩机或变频板坏了 —— 那差不多是新机一半的价。我们会把两个数字都给您，让您决定，而不是推着您换机。",
      },
      {
        question: "大金的零件在马来西亚容易找吗？",
        answer:
          "通常容易。这里大金的存量是所有品牌里最大的，常见故障 —— 喇叭口、电容、风马达、电路板 —— 一般当周就能调到，不必等海外订货。旧的变频板是例外，报价前我们会先确认有没有货。",
      },
    ],
  },
  confirmed: true,
};

export const panasonic: BrandContent = {
  slug: "panasonic",
  name: "Panasonic",
  tier: 1,
  origin: { en: "Japan", ms: "Jepun", zh: "日本" },
  headline: {
    en: "Panasonic Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Panasonic",
    zh: "松下空调保养与安装",
  },
  summary: {
    en: "Extremely common in Malaysian bedrooms, with parts on the shelf and a habit of failing at the remote, the sensor or the drain before anything mechanical.",
    ms: "Sangat biasa di bilik tidur Malaysia, dengan alat ganti di rak dan kecenderungan gagal pada alat kawalan, sensor atau saliran sebelum apa-apa yang mekanikal.",
    zh: "马来西亚卧室里极为常见 —— 零件在货架上，而且往往先坏遥控、传感器或排水，机械部分反而最后。",
  },
  overview: {
    en: [
      "Panasonic units are everywhere in the 1.0 to 1.5 HP range, usually in bedrooms, and they tend to give good service for a long time. That means most of the work we do is maintenance and small electrical faults rather than compressor or coil failures.",
      "The pattern we see most is a unit that responds oddly: it beeps but does not start, it starts and stops on a timer nobody set, or the remote appears dead. Nine times out of ten that is a handset, a receiver board or a thermistor rather than anything expensive, and it is worth diagnosing properly before quoting a PCB.",
      "The other very common issue is drainage. Panasonic indoor units have a shallow drain pan, and in a humid room with a dusty filter the pan outlet clogs faster than owners expect. A unit that drips indoors is usually a blocked pan, not a broken pipe.",
    ],
    ms: [
      "Unit Panasonic ada di mana-mana dalam julat 1.0 hingga 1.5 HP, biasanya di bilik tidur, dan ia cenderung memberi perkhidmatan baik untuk masa yang lama. Itu bermakna kebanyakan kerja kami ialah penyelenggaraan dan kerosakan elektrik kecil dan bukan kegagalan kompresor atau gegelung.",
      "Corak yang paling kerap kami lihat ialah unit yang bertindak ganjil: ia berbunyi tetapi tidak bermula, ia bermula dan berhenti pada pemasa yang tiada siapa tetapkan, atau alat kawalan kelihatan mati. Sembilan daripada sepuluh kali itu ialah alat kawalan, papan penerima atau termistor dan bukan sesuatu yang mahal, dan ia berbaloi didiagnosis dengan betul sebelum menyebut harga PCB.",
      "Isu lain yang sangat biasa ialah saliran. Unit dalaman Panasonic mempunyai dulang takungan cetek, dan dalam bilik lembap dengan penapis berdebu, alur keluar dulang tersumbat lebih cepat daripada jangkaan pemilik. Unit yang menitis di dalam biasanya dulang tersumbat, bukan paip rosak.",
    ],
    zh: [
      "松下机组到处都是，多在 1.0 到 1.5 HP，通常装在卧室，而且往往能用很久。所以我们做的多半是保养和小电路故障，不是压缩机或盘管报废。",
      "最常见的模式是「行为怪怪的」：会响但不起动、自己开开停停像有人设了定时、或者遥控看起来死了。十次有九次是遥控器、接收板或热敏电阻，不是什么贵的部件 —— 报价换板之前，值得好好诊断。",
      "另一个非常常见的是排水。松下室内机的接水盘浅，在潮湿房间加上滤网积灰，出水口堵得比屋主预想的快。往室内滴水的机，通常是盘堵了，不是管子破了。",
    ],
  },
  faults: {
    en: [
      {
        title: "Remote and receiver faults",
        body: "A handset that no longer transmits, or a receiver that no longer hears it, looks exactly like a dead unit. We test with a known-good remote before touching the board, because a replacement handset is a fraction of the cost.",
      },
      {
        title: "Thermistor drift on older units",
        body: "When a Panasonic runs for a few minutes and then cuts out, the room sensor is often reading wrong. It is a cheap part in an awkward place, and it mimics a board fault closely enough that plenty of boards get changed for nothing.",
      },
      {
        title: "Shallow drain pan that clogs",
        body: "The pan holds little water and the outlet is narrow. In a humid bedroom the outlet slimes up within a year, the unit drips, and the ceiling below stains. Clearing the pan is part of every wash we do on this brand.",
      },
    ],
    ms: [
      {
        title: "Kerosakan alat kawalan dan penerima",
        body: "Alat kawalan yang tidak lagi menghantar, atau penerima yang tidak lagi mendengarnya, kelihatan sama seperti unit mati. Kami menguji dengan alat kawalan yang diketahui berfungsi sebelum menyentuh papan, kerana penggantian alat kawalan hanya sebahagian kecil kosnya.",
      },
      {
        title: "Hanyutan termistor pada unit lama",
        body: "Apabila Panasonic beroperasi beberapa minit dan kemudian terputus, sensor bilik sering membaca salah. Ia alat ganti murah di tempat yang sukar, dan ia meniru kerosakan papan cukup hampir sehingga banyak papan ditukar tanpa hasil.",
      },
      {
        title: "Dulang takungan cetek yang tersumbat",
        body: "Dulang menampung sedikit air dan alur keluarnya sempit. Dalam bilik tidur lembap, alur keluar berlendir dalam setahun, unit menitis, dan siling di bawah bernoda. Membersihkan dulang ialah sebahagian daripada setiap cucian kami pada jenama ini.",
      },
    ],
    zh: [
      {
        title: "遥控与接收板故障",
        body: "遥控不发讯号，或接收板收不到讯号，看起来就跟机器死了一样。我们会先用一支确定好的遥控测试，再去碰电路板 —— 换一支遥控只是换板的一小部分钱。",
      },
      {
        title: "老机的热敏电阻漂移",
        body: "松下开几分钟就停，常常是室温传感器读数错了。零件便宜但位置难搞，而且它模仿电路板故障模仿得够像，导致不少板被白换。",
      },
      {
        title: "积垢的浅接水盘",
        body: "盘装不了多少水，出水口又窄。潮湿卧室里，出水口一年内就发黏，机器开始滴水，楼下天花出印子。这个牌子每次清洗，我们都会清盘。",
      },
    ],
  },
  parts: {
    en: "Panasonic parts are widely stocked here: handsets, thermistors, fan motors and PCBs are held by distributors and spare-parts shops across the Klang Valley. Boards for older inverter models are the exception and sometimes need to be ordered, which is worth knowing before you decide whether to repair.",
    ms: "Alat ganti Panasonic banyak distok di sini: alat kawalan, termistor, motor kipas dan PCB dipegang oleh pengedar dan kedai alat ganti di seluruh Lembah Klang. Papan untuk model inverter lama ialah pengecualian dan kadang-kadang perlu ditempah, yang berbaloi diketahui sebelum anda memutuskan sama ada mahu membaiki.",
    zh: "松下的零件这里备货很足：遥控、热敏电阻、风马达、电路板，巴生谷的代理和零件店都有。例外是老变频型号的板，有时要订 —— 这一点在您决定修不修之前最好先知道。",
  },
  installation: {
    en: "Panasonic installations are quick, which is why so many were done badly. The two things that matter are a proper vacuum and a drain with real fall — the shallow pan has no tolerance for a drain that runs flat. On replacements we also check that the new indoor unit matches the existing pipe size, because a mismatched flare is the most common slow leak we find on this brand.",
    ms: "Pemasangan Panasonic cepat, sebab itulah banyak yang dibuat dengan buruk. Dua perkara yang penting ialah vakum yang betul dan saliran yang benar-benar menurun — dulang cetek tidak bertolak ansur dengan saliran rata. Pada penggantian, kami juga memastikan unit dalaman baharu sepadan dengan saiz paip sedia ada, kerana flare yang tidak sepadan ialah kebocoran perlahan paling biasa kami temui pada jenama ini.",
    zh: "松下安装快，所以很多装得很糟。要紧的两件事是抽真空和真正有落差的排水 —— 浅盘完全不容忍平走的排水。换机时我们还会核对新室内机与原有管径是否匹配，因为这个牌子上最常见的慢漏，就是规格不对的喇叭口。",
  },
  faqs: {
    en: [
      {
        question: "My Panasonic beeps but will not start. Is it the compressor?",
        answer:
          "Almost never. A beep with no start points at the receiver, the handset or a sensor, not the compressor. Compressor failure usually shows as a unit that starts and trips, or one that hums and does nothing. We test the remote and the sensors first because they are cheap.",
      },
      {
        question: "The unit drips indoors even after a wash. Why?",
        answer:
          "Because a wash clears the coil but not always the pan outlet. Panasonic's pan is shallow with a narrow outlet, and if that outlet is not cleared the water backs up and overflows inside the unit. We clear it on every visit, and a repeat drip usually means the drain run itself has no fall.",
      },
      {
        question: "Is a Panasonic fault usually the remote or the board?",
        answer:
          "Often it is the remote or the receiver. Handsets, thermistors, fan motors and PCBs are stocked widely across the Klang Valley, so most electrical faults here are finished in a single visit; the boards for older inverter models are the part that sometimes has to be ordered, which is worth knowing before you decide whether to repair.",
      },
    ],
    ms: [
      {
        question: "Panasonic saya berbunyi tetapi tidak bermula. Kompresor rosak?",
        answer:
          "Hampir tidak pernah. Bunyi tanpa mula menunjuk kepada penerima, alat kawalan atau sensor, bukan kompresor. Kegagalan kompresor biasanya kelihatan sebagai unit yang bermula dan melompat, atau berdengung dan tidak berbuat apa-apa. Kami menguji alat kawalan dan sensor dahulu kerana ia murah.",
      },
      {
        question: "Unit menitis di dalam walaupun selepas dicuci. Kenapa?",
        answer:
          "Kerana cucian membersihkan gegelung tetapi tidak semestinya alur keluar dulang. Dulang Panasonic cetek dengan alur keluar sempit, dan jika alur itu tidak dibersihkan, air bertakung dan melimpah di dalam unit. Kami membersihkannya setiap lawatan, dan titisan berulang biasanya bermakna laluan saliran sendiri tiada kecerunan.",
      },
      {
        question: "Adakah kerosakan Panasonic biasanya pada alat kawalan atau papan litar?",
        answer:
          "Selalunya alat kawalan atau penerima isyarat. Alat kawalan, termistor, motor kipas dan PCB banyak distok di sekitar Lembah Klang, jadi kebanyakan kerosakan elektrik di sini selesai dalam satu lawatan; papan untuk model inverter lama ialah bahagian yang kadang-kadang perlu ditempah, dan itu wajar diketahui sebelum anda memutuskan sama ada mahu membaiki.",
      },
    ],
    zh: [
      {
        question: "我的松下会响但不起动，是压缩机坏了吗？",
        answer:
          "几乎从来不是。有响声却不起动，指向接收板、遥控或传感器，不是压缩机。压缩机坏通常是能启动但跳闸，或者嗡嗡响什么都不做。我们会先测遥控和传感器，因为它们便宜。",
      },
      {
        question: "洗完还是往室内滴水，为什么？",
        answer:
          "因为清洗清了盘管，不一定清到接水盘出水口。松下的盘浅、出水口窄，那个口没通，水就倒灌在机内溢出。我们每趟都会清；如果还是滴，通常意味着排水管路本身没有坡度。",
      },
      {
        question: "松下的故障通常是遥控器还是电路板？",
        answer:
          "往往是遥控器或接收板。遥控器、热敏电阻、风马达与电路板在巴生谷备货充足，所以这里大多数电气故障一次上门就能处理；较旧变频机型的电路板则有时需要订货，在决定修不修之前值得先知道。",
      },
    ],
  },
  confirmed: true,
};

export const mitsubishi: BrandContent = {
  slug: "mitsubishi",
  name: "Mitsubishi Electric",
  tier: 1,
  origin: { en: "Japan", ms: "Jepun", zh: "日本" },
  headline: {
    en: "Mitsubishi Electric Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Mitsubishi Electric",
    zh: "三菱电机空调保养与安装",
  },
  summary: {
    en: "Quiet, well-built units that are usually over-specified for the room — which means the faults we meet are installation and drainage, not the machine.",
    ms: "Unit senyap dan dibina baik yang biasanya melebihi keperluan bilik — bermakna kerosakan yang kami temui ialah pemasangan dan saliran, bukan mesinnya.",
    zh: "安静、做得扎实，而且通常比房间需要的更足 —— 所以我们遇到的毛病多是安装和排水，不是机器本身。",
  },
  overview: {
    en: [
      "Mitsubishi Electric units — the ones sold here simply as \"Mitsubishi\" — are common in apartments and in offices that care about noise. They are quiet, and they are usually installed by contractors who were told to buy slightly more capacity than the room needs, which is why we rarely see a genuinely undersized one.",
      "What we do see is drainage and access. The indoor units are deep, the drain pan sits high, and the pipe route often runs through a bulkhead that nobody wants to open twice. When a leak starts, it usually starts in that bulkhead, a metre or two from the unit.",
      "Parts are the practical difference from a Daikin or a Panasonic. Not every spare is held locally, and some boards and fan motors need to be ordered, so the repair takes longer. We tell customers that at quotation stage instead of after the part fails to arrive.",
    ],
    ms: [
      "Unit Mitsubishi Electric — yang dijual di sini ringkasnya sebagai \"Mitsubishi\" — biasa di apartmen dan pejabat yang mementingkan bunyi. Ia senyap, dan biasanya dipasang oleh kontraktor yang diminta membeli kapasiti sedikit melebihi keperluan bilik, sebab itulah kami jarang melihat unit yang benar-benar kurang saiz.",
      "Yang kami lihat ialah saliran dan akses. Unit dalamannya dalam, dulang takungan duduk tinggi, dan laluan paip sering melalui rasuk yang tiada siapa mahu buka dua kali. Apabila kebocoran bermula, ia biasanya bermula dalam rasuk itu, satu dua meter dari unit.",
      "Alat ganti ialah perbezaan praktikal berbanding Daikin atau Panasonic. Bukan setiap alat ganti distok tempatan, dan sesetengah papan serta motor kipas perlu ditempah, jadi pembaikan mengambil masa lebih lama. Kami beritahu pelanggan pada peringkat sebut harga dan bukan selepas alat ganti gagal tiba.",
    ],
    zh: [
      "三菱电机 —— 这里就简称「Mitsubishi」—— 在公寓和重视安静的办公室里很常见。机器安静，而且往往是被要求「买大一档」的承包商装的，所以我们很少见到真正配小的。",
      "我们见得多的是排水和检修位。室内机机身厚、接水盘位置高，管路常走假梁，而那个假梁谁都不想开第二次。一旦漏水，漏点通常就在那道梁里，离机器一两米。",
      "跟大金、松下最实际的区别是零件。不是每样都在本地备货，有些板和风马达要订，所以修得慢一点。这一点我们在报价阶段就讲，而不是等零件迟迟不到才说。",
    ],
  },
  faults: {
    en: [
      {
        title: "Leaks that start in the bulkhead",
        body: "The drain joint that fails is usually the one hidden above the ceiling or inside a bulkhead, a metre or two from the indoor unit. Finding it means tracing the run rather than opening the unit, and it is why we pressure-test before cutting plaster.",
      },
      {
        title: "Fan motor noise at low speed",
        body: "On quieter units the first complaint is a faint tick or hum at night, not a loss of cooling. That is usually a worn bearing or a blower that is out of balance from dust. Cleaning and, if needed, a motor change restores the quiet that was the reason for buying the brand.",
      },
      {
        title: "Parts that have to be ordered",
        body: "Boards and some fan motors are not always on a local shelf. That changes the timeline, not the price, and we say so at quotation so nobody is waiting a fortnight without knowing why.",
      },
    ],
    ms: [
      {
        title: "Kebocoran yang bermula dalam rasuk",
        body: "Sambungan saliran yang gagal biasanya yang tersembunyi di atas siling atau dalam rasuk, satu dua meter dari unit dalaman. Mencarinya bermakna mengesan laluan dan bukan membuka unit, dan sebab itulah kami menguji tekanan sebelum memotong plaster.",
      },
      {
        title: "Bunyi motor kipas pada kelajuan rendah",
        body: "Pada unit yang senyap, aduan pertama ialah tik atau dengung perlahan pada waktu malam, bukan kehilangan penyejukan. Itu biasanya galas haus atau blower tidak seimbang kerana habuk. Cucian dan, jika perlu, penggantian motor memulihkan kesenyapan yang menjadi sebab jenama ini dibeli.",
      },
      {
        title: "Alat ganti yang perlu ditempah",
        body: "Papan dan sesetengah motor kipas tidak selalu ada di rak tempatan. Itu mengubah garis masa, bukan harga, dan kami nyatakan pada sebut harga supaya tiada siapa menunggu dua minggu tanpa tahu sebabnya.",
      },
    ],
    zh: [
      {
        title: "从假梁里开始的漏水",
        body: "坏的排水接头，通常藏在天花上方或假梁里，离室内机一两米。找它要追整条管路，而不是拆机器；这也是我们切石膏板之前先打压的原因。",
      },
      {
        title: "低风量时的风马达噪音",
        body: "安静的机器上，第一宗投诉往往是夜里的轻微嗒声或嗡嗡声，而不是不冷。那通常是轴承磨损，或积灰让风轮失衡。清洗、必要时换马达，才把当初买这个牌子的安静还回来。",
      },
      {
        title: "需要订货的零件",
        body: "板和部分风马达不一定在本地货架上。这改变的是时间，不是价钱；我们在报价时就说清楚，免得有人干等两个星期还不知为什么。",
      },
    ],
  },
  parts: {
    en: "Mitsubishi Electric spares are available in Malaysia but not always off the shelf. Consumables — filters, drain parts, capacitors — are easy; inverter boards and some fan motors may need to be ordered through a distributor. We confirm availability before quoting a repair, so the timeline is honest from the start.",
    ms: "Alat ganti Mitsubishi Electric tersedia di Malaysia tetapi tidak selalu di rak. Bahan habis — penapis, bahagian saliran, kapasitor — mudah; papan inverter dan sesetengah motor kipas mungkin perlu ditempah melalui pengedar. Kami mengesahkan ketersediaan sebelum menyebut harga pembaikan, jadi garis masa jujur dari awal.",
    zh: "三菱电机零件在马来西亚有供应，但不一定现货。耗材 —— 滤网、排水件、电容 —— 好找；变频板和部分风马达可能要经代理订货。报价修之前我们先确认货期，所以时间表从一开始就是老实的。",
  },
  installation: {
    en: "Because these units are quiet, the installation has to be quiet too: a solid bracket, anti-vibration pads and a drain with real fall. The most common mistake we correct is a condenser fitted hard against a wall in a screened recess, which quietly costs capacity on exactly the afternoon you need it. Pipe length and additional charge are recorded on every install.",
    ms: "Kerana unit ini senyap, pemasangannya juga mesti senyap: pendakap kukuh, pad anti-getaran dan saliran yang benar-benar menurun. Kesilapan paling biasa yang kami betulkan ialah kondenser dipasang rapat ke dinding dalam ruang berskrin, yang senyap mengurangkan kapasiti tepat pada petang anda memerlukannya. Panjang paip dan cas tambahan direkod pada setiap pemasangan.",
    zh: "机器安静，安装也必须安静：支架要扎实、加减震垫、排水要真有落差。我们最常纠正的错误，是把冷凝器贴墙塞进带屏风的凹位 —— 它会悄悄在你最需要的那个下午少给你冷量。每一单安装的管长和追加充注量都有记录。",
  },
  faqs: {
    en: [
      {
        question: "Which Mitsubishi range do you service?",
        answer:
          "Mitsubishi Electric — when we say Mitsubishi on this site, that is the range we mean. Nameplates and shop signs are not always precise, so tell us the exact model number when you book and we will confirm before the visit rather than after.",
      },
      {
        question: "Why does my Mitsubishi take longer to repair than my other unit?",
        answer:
          "Because not every spare is stocked locally. Consumables are quick, but an inverter board or a fan motor may need ordering through a distributor. We check availability before quoting, so you get a realistic timeline rather than an optimistic one.",
      },
      {
        question: "Are Mitsubishi Electric parts available here, and how long does a repair take?",
        answer:
          "Consumables — filters, drain parts, capacitors — are easy. Inverter boards and some fan motors may need to be ordered through a distributor, so we confirm availability before quoting a repair and the timeline is honest from the start. This page covers Mitsubishi Electric units sold here simply as \"Mitsubishi\"; Heavy Industries is a different product line with different parts.",
      },
    ],
    ms: [
      {
        question: "Julat Mitsubishi yang mana anda servis?",
        answer:
          "Mitsubishi Electric — apabila kami menyebut Mitsubishi di laman ini, itulah julat yang kami maksudkan. Plat nama dan papan tanda kedai tidak selalu tepat, jadi beritahu nombor model tepat semasa menempah dan kami akan mengesahkannya sebelum lawatan, bukan selepasnya.",
      },
      {
        question: "Kenapa Mitsubishi saya mengambil masa lebih lama untuk dibaiki daripada unit lain?",
        answer:
          "Kerana bukan setiap alat ganti distok tempatan. Bahan habis cepat, tetapi papan inverter atau motor kipas mungkin perlu ditempah melalui pengedar. Kami menyemak ketersediaan sebelum menyebut harga, jadi anda mendapat garis masa realistik dan bukan yang optimistik.",
      },
      {
        question: "Adakah alat ganti Mitsubishi Electric tersedia di sini, dan berapa lama pembaikan mengambil masa?",
        answer:
          "Barang habis — penapis, bahagian saliran, kapasitor — mudah. Papan inverter dan sesetengah motor kipas mungkin perlu ditempah melalui pengedar, jadi kami sahkan ketersediaan sebelum menyebut harga dan tempohnya jujur dari awal. Halaman ini untuk unit Mitsubishi Electric yang dijual di sini sebagai \"Mitsubishi\"; Heavy Industries ialah barisan produk berbeza dengan alat ganti berbeza.",
      },
    ],
    zh: [
      {
        question: "你们做哪一个三菱？",
        answer:
          "三菱电机——本站写 Mitsubishi，指的就是这个系列。铭牌和店招不一定写得准，预约时把确切型号告诉我们，我们会在上门前确认，而不是上门后才说。",
      },
      {
        question: "为什么我的三菱比其他机修得慢？",
        answer:
          "因为不是每样零件都在本地备货。耗材快，但变频板或风马达可能要经代理订。我们报价前先确认货期，您拿到的是现实的时间表，不是乐观的那个。",
      },
      {
        question: "三菱电机的零件在这里有货吗？维修要多久？",
        answer:
          "耗材 —— 滤网、排水件、电容 —— 容易找。变频板与部分风马达可能要经代理商订货，所以报价前我们会先确认货期，一开始就把时间讲清楚。本页讲的是这里以「Mitsubishi」名义销售的 Mitsubishi Electric 机型；Heavy Industries 是另一条产品线，零件也不同。",
      },
    ],
  },
  confirmed: true,
};

export const acson: BrandContent = {
  slug: "acson",
  name: "Acson",
  tier: 1,
  origin: { en: "Malaysia", ms: "Malaysia", zh: "马来西亚" },
  headline: {
    en: "Acson Air-Cond Service & Installation",
    ms: "Servis & Pemasangan Aircond Acson",
    zh: "Acson 空调保养与安装",
  },
  summary: {
    en: "A Malaysian brand with a strong commercial presence — cassettes in shops and offices, and splits in homes that need cheap, repairable cooling.",
    ms: "Jenama Malaysia dengan kehadiran komersial yang kukuh — kaset di kedai serta pejabat, dan split di rumah yang memerlukan penyejukan murah serta boleh dibaiki.",
    zh: "马来西亚品牌，商业场合能见度高 —— 店里和办公室的天花机，住家里则是便宜、好修的分体机。",
  },
  overview: {
    en: [
      "Acson is the brand we meet most often in commercial premises: shop-lots, small offices, clinics and restaurants, usually as a ceiling cassette rather than a wall split. It is priced for volume work, parts are held locally, and most repairs are finished in a single visit rather than split across two.",
      "The jobs are different from a bedroom split. A cassette in a shop has to be serviced with the ceiling void opened, the drain pan cleaned properly and the four-way louvres checked, and that takes longer than most customers expect. Ducted and concealed systems sit outside what we do, so every commercial Acson job we take is a cassette or a wall unit.",
      "In homes, Acson splits are usually bought on price and installed on price, which is where the trouble starts. We see more short cuts on cheap installs than on any brand-specific fault: no vacuum, no pressure test, a drain with no fall. The machine is usually fine; the installation is what fails.",
    ],
    ms: [
      "Acson ialah jenama yang paling kerap kami temui di premis komersial: lot kedai, pejabat kecil, klinik dan restoran, biasanya sebagai kaset siling dan bukan split dinding. Harganya untuk kerja volum, alat gantinya dipegang tempatan, dan juruteknik biasanya boleh menghidupkannya semula pada hari yang sama.",
      "Kerjanya berbeza daripada split bilik tidur. Kaset di kedai mesti diservis dengan ruang siling dibuka, dulang takungan dibersihkan dengan betul dan louvers empat arah diperiksa, dan itu mengambil masa lebih lama daripada jangkaan kebanyakan pelanggan. Sistem ducted dan tersorok di luar bidang kami, jadi setiap kerja Acson komersial yang kami ambil ialah cassette atau unit dinding.",
      "Di rumah, split Acson biasanya dibeli atas harga dan dipasang atas harga, dan di situlah masalah bermula. Kami melihat lebih banyak jalan pintas pada pemasangan murah daripada kerosakan khusus jenama: tiada vakum, tiada ujian tekanan, saliran tanpa kecerunan. Mesinnya biasanya baik; pemasangannya yang gagal.",
    ],
    zh: [
      "Acson 是我们在商业场所最常遇到的牌子：店屋、小办公室、诊所、餐厅，多是天花机，而不是壁挂分体机。定价走量、零件本地有货，师傅通常当天就能让它重新跑起来。",
      "这活跟卧室分体机不一样。店里那台嵌入式，要打开天花夹层、认真清洗接水盘、检查四面导风板，比多数客人预期更久。风管机与隐藏式系统不在我们范围内，所以我们接的商用 Acson 只有天花机和壁挂机。",
      "住家里，Acson 分体机通常是按价格买、按价格装，麻烦就从这里开始。在便宜的安装上，我们看到的偷工比品牌本身的毛病更多：没抽真空、没打压、排水没坡度。机器通常没问题，出问题的是安装。",
    ],
  },
  faults: {
    en: [
      {
        title: "Cassette drain pans full of grease",
        body: "In shop and restaurant installations the pan collects cooking vapour and dust into a sludge that blocks the outlet. The unit then drips onto the counter below. Clearing the pan and the outlet is a bigger job than on a wall unit and has to be done every visit.",
      },
      {
        title: "Cassettes installed with no filter access",
        body: "Plenty of cassette installations have their return grille and access panel sealed over during a renovation. The coil then fouls from the inside out and airflow drops for years without anyone noticing where it went.",
      },
      {
        title: "Cheap installs with no vacuum",
        body: "The most common cause of poor performance on a home Acson is an installation that skipped vacuuming and pressure testing. Moisture in the system forms acid, the compressor works harder, and the failure arrives two years later looking like a machine fault.",
      },
    ],
    ms: [
      {
        title: "Dulang takungan kaset penuh minyak",
        body: "Dalam pemasangan kedai dan restoran, dulang mengumpul wap masakan dan habuk menjadi enapcemar yang menyumbat alur keluar. Unit kemudian menitis ke kaunter di bawah. Membersihkan dulang dan alur keluar ialah kerja lebih besar daripada pada unit dinding dan mesti dibuat setiap lawatan.",
      },
      {
        title: "Kaset dipasang tanpa akses penapis",
        body: "Banyak pemasangan kaset mempunyai gril pemulangan dan panel akses yang dimeterai semasa renovasi. Gegelung kemudian kotor dari dalam ke luar dan aliran udara menurun bertahun-tahun tanpa sesiapa perasan ke mana ia pergi.",
      },
      {
        title: "Pemasangan murah tanpa vakum",
        body: "Punca paling biasa prestasi lemah pada Acson rumah ialah pemasangan yang melangkau vakum dan ujian tekanan. Lembapan dalam sistem membentuk asid, kompresor bekerja lebih keras, dan kegagalan tiba dua tahun kemudian kelihatan seperti kerosakan mesin.",
      },
    ],
    zh: [
      {
        title: "塞满油垢的接水盘",
        body: "在店面和餐厅的安装里，盘会把油烟和灰尘收成一坨泥，堵住出水口。机器随后滴到下面的柜台上。清盘和清出水口比壁挂机费事得多，而且每次上门都得做。",
      },
      {
        title: "够不着滤网的天花机",
        body: "很多 Acson 天花机没有像样的回风格栅，或者那格栅在装修时被封掉了。盘管于是从里往外脏，风量逐年下降，还没人知道风去哪了。",
      },
      {
        title: "不抽真空的便宜安装",
        body: "住家 Acson 性能差，最常见的原因是安装跳过了抽真空和打压。系统里的水分形成酸，压缩机更辛苦，两年后的故障看起来像机器坏了。",
      },
    ],
  },
  parts: {
    en: "Acson parts are held locally, which is one of the reasons the brand is popular with commercial operators: fan motors, drain pumps, capacitors and boards are usually available within days. For older cassette models some panels and louvre parts have to be ordered, and we confirm that before quoting rather than after.",
    ms: "Alat ganti Acson dipegang tempatan, salah satu sebab jenama ini popular dengan pengendali komersial: motor kipas, pam saliran, kapasitor dan papan biasanya tersedia dalam beberapa hari. Untuk model kaset lama, sesetengah panel dan bahagian louver perlu ditempah, dan kami mengesahkannya sebelum menyebut harga dan bukan selepasnya.",
    zh: "Acson 零件本地有货，这也是商业客户喜欢它的原因之一：风马达、排水泵、电容、板，通常几天内到手。老款嵌入式有些面板和导风件要订，我们在报价前就确认，而不是之后。",
  },
  installation: {
    en: "Cassette installation is where the money is saved and where the problems are created. A cassette needs a ceiling void deep enough for the body plus the drain fall, and a return grille you can actually reach. We check the void and the access before quoting, because a cassette that does not fit is an expensive mistake to discover later. Ducted and concealed systems are not installation work we take.",
    ms: "Pemasangan kaset di situlah wang dijimatkan dan di situlah masalah dicipta. Kaset memerlukan ruang siling cukup dalam untuk badan serta kecerunan saliran, dan gril pemulangan yang benar-benar boleh dicapai. Kami memeriksa ruang dan akses sebelum menyebut harga, kerana kaset yang tidak muat ialah kesilapan mahal untuk ditemui kemudian. Sistem ducted dan tersorok bukan kerja pemasangan yang kami ambil.",
    zh: "省钱的、也是造问题的地方，都在天花机安装上。天花机要夹层放得下机身加排水坡度，还要一个真够得着的回风口。报价前我们先看夹层和检修位 —— 装不进去的天花机，是发现得越晚越贵的错误。风管机与隐藏式系统不是我们接的安装工程。",
  },
  faqs: {
    en: [
      {
        question: "My shop cassette drips onto the counter. Is the unit failing?",
        answer:
          "Usually the pan, not the machine. In a shop or restaurant the pan collects grease and dust into a sludge that blocks the outlet, and the water then overflows inside the unit. Clearing the pan and outlet is part of every cassette service and cannot be skipped.",
      },
      {
        question: "Do you service ducted or concealed Acson systems?",
        answer:
          "No. Ducted and concealed systems, VRV and VRF are outside what we do, and we say so before anyone books a visit. Our commercial Acson work is cassettes — including opening a sealed access panel once, properly, so the unit can be serviced from then on.",
      },
      {
        question: "Can Acson parts be obtained quickly for a shop or office unit?",
        answer:
          "Yes. Acson parts are held locally, which is one of the reasons commercial operators like the brand: fan motors, drain pumps, capacitors and boards are usually available within days. Some panels and louvre parts for older cassette models have to be ordered, and we confirm that before quoting rather than after.",
      },
    ],
    ms: [
      {
        question: "Kaset kedai saya menitis ke kaunter. Unit rosak?",
        answer:
          "Biasanya dulang, bukan mesin. Di kedai atau restoran, dulang mengumpul minyak dan habuk menjadi enapcemar yang menyumbat alur keluar, dan air kemudian melimpah di dalam unit. Membersihkan dulang dan alur keluar ialah sebahagian daripada setiap servis kaset dan tidak boleh dilangkau.",
      },
      {
        question: "Adakah anda menservis sistem Acson ducted atau tersorok?",
        answer:
          "Tidak. Sistem ducted dan tersorok, VRV dan VRF di luar bidang kami, dan kami beritahu begitu sebelum sesiapa menempah lawatan. Kerja komersial Acson kami ialah cassette — termasuk membuka panel akses yang dimeterai sekali, dengan betul, supaya unit itu boleh diservis selepas itu.",
      },
      {
        question: "Bolehkah alat ganti Acson diperoleh cepat untuk unit kedai atau pejabat?",
        answer:
          "Boleh. Alat ganti Acson dipegang secara tempatan, dan itu salah satu sebab pengendali komersial menyukai jenama ini: motor kipas, pam saliran, kapasitor dan papan biasanya tersedia dalam beberapa hari. Sesetengah panel dan bahagian louvre untuk model cassette lama perlu ditempah, dan kami sahkan sebelum menyebut harga, bukan selepas.",
      },
    ],
    zh: [
      {
        question: "我店里的嵌入式往柜台滴水，是机器坏了吗？",
        answer:
          "通常是盘，不是机器。店里或餐厅的盘把油和灰收成泥，堵住出水口，水就在机内溢出。清盘和清出水口是每次嵌入式保养的一部分，跳不得。",
      },
      {
        question: "风管式或隐藏式 Acson 你们保养吗？",
        answer:
          "不做。风管机与隐藏式系统、VRV 与 VRF 都不在我们的范围内，我们在任何人预约之前就说清楚。我们做的商用 Acson 是天花机 —— 包括把被封住的检修口认真开一次，让它以后修得到。",
      },
      {
        question: "店铺或办公室用的 Acson 零件能很快拿到吗？",
        answer:
          "能。Acson 的零件本地备货，这也是商用客户喜欢这个牌子的原因之一：风马达、排水泵、电容与电路板通常几天内就有。旧款卡式机的部分面板与出风口件要订货，我们会在报价前先确认，而不是报价后才说。",
      },
    ],
  },
  confirmed: true,
};

export const brands: BrandContent[] = [
  daikin,
  panasonic,
  mitsubishi,
  acson,
  midea,
  haier,
  hisense,
  lg,
  samsung,
  sharp,
  toshiba,
  hitachi,
  york,
  carrier,
  gree,
  aux,
  tcl,
  fujitsuGeneral,
  fujiaire,
  isonic,
  dunhamBush,
];

export const publishedBrands = brands.filter((brand) => brand.confirmed);

export const brandBySlug = Object.fromEntries(brands.map((brand) => [brand.slug, brand])) as Record<
  string,
  BrandContent | undefined
>;
