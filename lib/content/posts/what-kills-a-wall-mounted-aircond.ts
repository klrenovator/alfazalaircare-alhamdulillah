import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "what-kills-a-wall-mounted-aircond",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "What kills a wall-mounted air-cond early",
    ms: "Apa yang mempercepat kerosakan aircond",
    zh: "什么让空调提前报废",
  },
  excerpt: {
    en: "Nine things shorten a split unit's life, and only three happen on their own. What each one does, how you notice it, and which are worth paying to fix.",
    ms: "Sembilan perkara memendekkan hayat unit dinding, dan hanya tiga berlaku sendiri. Apa kesannya, bagaimana menyedarinya, dan mana yang masih berbaloi dibaiki.",
    zh: "九件事会缩短分体机的寿命，其中只有三件是「自己坏的」。每一件会造成什么、你怎么察觉、以及哪些还值得花钱修。",
  },
  date: "2026-11-30",
  readingMinutes: 7,
  image: {
    src: "/blog/what-kills-a-wall-mounted-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An outdoor condenser on a rusted wall bracket, with rust streaks running down the plaster",
      ms: "Kondenser luar pada pendakap dinding berkarat, dengan kesan karat menuruni dinding plaster",
      zh: "室外冷凝器装在一个生锈的墙面上，锈痕顺着墙面往下流",
    },
  },
  body: {
    en: [
      {
        heading: "A split unit dies from accumulation, not from age",
        paragraphs: [
          "A wall-mounted split has very few parts that wear out on their own. The compressor is a sealed pump, the coil is aluminium and copper, the board has no moving pieces. What ends most units is a pattern of small neglect, or one installation decision made once and lived with for a decade.",
          "The nine below are ordered by how often they are the actual cause, not by how dramatic they sound. Three of them are the owner's habits; the rest are decisions made by whoever installed, serviced or specified the unit.",
          "None of them need a laboratory to spot. Each has a symptom you can see or hear before the unit fails, which is the only useful moment to act.",
        ],
      },
      {
        heading: "1. A filter that is never washed",
        paragraphs: [
          "The filter is the cheapest part of the system and the one that decides how hard everything behind it works. Blocked, it starves the coil of air, the coil freezes, the compressor runs hot, and the unit spends years doing a job it was not designed for.",
          "You notice it as cooling that fades gradually — nobody ever remembers the day it got worse, because it never did. The room just takes longer, then stops getting there.",
          "This one is entirely avoidable in ten minutes a month, which is what the monthly-check article on this site is for.",
        ],
      },
      {
        heading: "2. Running with a slow leak for months",
        paragraphs: [
          "A system that is a little short of refrigerant still cools, just worse, and the compressor has to run longer for the same result. Left for a season, that is how a repairable leak becomes a compressor replacement.",
          "The symptoms are subtle and get blamed on the weather: longer run times, a unit that never quite reaches the set temperature, and frost appearing at the outdoor valve on humid days.",
          "The rule is simple: if gas had to be added twice, the leak has to be found. Topping up a third time is paying for the same repair without getting it.",
        ],
      },
      {
        heading: "3. Short cycling, from an oversized unit",
        paragraphs: [
          "A unit that is too big for the room cools it in five minutes, switches off, and starts again shortly after. It never runs long enough to pull the humidity out of the air, so the room feels cold and clammy at the same time — and the compressor pays for every unnecessary start.",
          "You notice it as a unit that is always switching on and off, a room that never feels dry, and a smell that returns quickly after every wash.",
          "This is an installation decision, and the honest fix is a correctly sized unit. An oversized unit cannot be tuned into a right-sized one.",
        ],
      },
      {
        heading: "4. Running the wrong amount of gas, or the wrong gas",
        paragraphs: [
          "Undercooked charges and mixed refrigerants both shorten a compressor's life. R410A and R32 are not interchangeable, and a system charged by guesswork rather than by weight will run at the wrong pressure for as long as it lasts.",
          "You cannot see this one, which is why it matters: it is decided by whoever last touched the system. Ask for the charge to be weighed, and ask what refrigerant the unit takes before anyone opens a cylinder.",
          "On a unit over ten years old, note that the older R22 systems cannot simply be topped up with anything else. That is a conversation about replacement, not a top-up.",
        ],
      },
      {
        heading: "5. A long pipe run, or the wrong pipe size",
        paragraphs: [
          "Splits are designed for a certain distance and height between the indoor and outdoor unit. Push past it, or use a smaller pipe than the manual specifies because it was what the installer had on the van, and the system loses capacity permanently — not just on hot days.",
          "You notice reduced cooling that no amount of cleaning fixes, and often oil staining or noise at the outdoor unit.",
          "This is the most expensive mistake on the list to correct later, because it means moving the outdoor unit or re-running the line. It costs nothing to check before the installation starts: the manual states the maximum run and the pipe sizes.",
        ],
      },
      {
        heading: "6. Voltage that sags, and no isolator",
        paragraphs: [
          "Compressors are unforgiving about low voltage. A supply that dips when the compressor starts — common at the end of a long terrace row, or in an older building where everything shares one circuit — makes the motor draw more current to do the same work, and heat is what kills it.",
          "You notice flickering lights when the unit starts, a plug top that is warm, or a unit that trips the breaker on the hottest afternoons.",
          "Anything that needs the consumer unit opened is electrician's work, not a service company's. If a unit keeps tripping, the answer is a supply test before another service.",
        ],
      },
      {
        heading: "7. Rust at the bracket",
        paragraphs: [
          "The bracket is the one part of the system that holds several tens of kilograms over a walkway. Coastal air, a leaking drain above it, or a cheap bracket with a thin coating will all shorten its life, and none of that is visible from the ground.",
          "You notice rust streaks on the wall, a bracket that flexes when the unit starts, or a gap where the coating used to be.",
          "Replacing a bracket is inexpensive and should happen the first time rust is seen, not when the unit starts to lean. This is the one item on the list where the failure can hurt someone.",
        ],
      },
      {
        heading: "8. Grease, salt and the wrong cleaning chemical",
        paragraphs: [
          "A kitchen unit runs in grease, which coats the blower and the coil and holds dust. A coastal unit runs in salt, which corrodes the fins. Both need a shorter interval than a bedroom — and both are damaged by the wrong treatment.",
          "That is the third one worth naming: acid-based coil cleaners used at the wrong strength or left on too long eat into the aluminium fins. It looks like a thorough wash and behaves like a slow corrosion.",
          "You notice fins that crumble when touched, a coil that never gets properly clean again, or a smell that returns within days of a “deep clean”. A coil that has been eaten cannot be restored by cleaning it harder.",
        ],
      },
      {
        heading: "9. Never letting it dry out",
        paragraphs: [
          "A unit switched off straight after a night's use stays wet inside: the coil, the pan and the blower all hold moisture in a warm, dark box. That is the ideal environment for the biological growth that produces the musty smell people blame on the building.",
          "You notice a smell in the first ten minutes of running, which fades as the room dries — the classic pattern.",
          "The cheap habit: switch to fan-only for fifteen minutes before turning the unit off, once a day, in the humid months. It costs a little electricity and removes the moisture the growth needs.",
        ],
        table: {
          head: ["Cause", "Early sign", "Whose decision it was", "Worth fixing?"],
          rows: [
            ["Filter never washed", "Cooling fades slowly", "Owner's habit", "Yes — free"],
            ["Slow leak run for months", "Longer run times, frost at the valve", "Whoever skipped the leak test", "Yes, before the compressor goes"],
            ["Oversized unit short cycling", "Constant on-off, clammy room", "The original specification", "Only by replacing the unit"],
            ["Wrong charge or wrong gas", "Poor cooling, wrong pressures", "The last person with a cylinder", "Yes — weigh the charge"],
            ["Long run or undersized pipe", "Cooling that cleaning cannot fix", "The installer", "Only by re-running the line"],
            ["Low voltage", "Lights flicker on start, breaker trips", "The supply, not the unit", "Yes — electrician first"],
            ["Rusted bracket", "Rust streaks, flexing bracket", "Time and weather", "Yes — immediately"],
            ["Grease, salt, harsh chemicals", "Crumbling fins, smell returns fast", "Load, and the last wash", "Prevention only"],
            ["Never dried out", "Musty smell in the first ten minutes", "Owner's habit", "Yes — fan-only before off"],
          ],
        },
      },
      {
        heading: "When to stop spending",
        paragraphs: [
          "There is a point where the honest answer stops being a repair. A coil that crumbles, a compressor that has been running short of gas for a year, a unit whose pipe run can never be made right — those are units where every subsequent ringgit buys months, not years.",
          "The useful rule is not the age on the sticker. It is whether the next repair is a part that will outlast the rest of the machine. A capacitor, a fan motor or a drain pump on a coil that is still sound is money well spent at twelve years. A compressor on a coil that has been eaten is not, at eight.",
        ],
      },
    ],
    ms: [
      {
        heading: "Unit dinding mati kerana pengumpulan, bukan kerana usia",
        paragraphs: [
          "Unit dinding mempunyai sangat sedikit bahagian yang haus dengan sendirinya. Kompressor ialah pam tertutup, gegelung ialah aluminium dan tembaga, papan litar tiada bahagian bergerak. Yang menamatkan hayat kebanyakan unit ialah corak pengabaian kecil, atau satu keputusan pemasangan yang dibuat sekali dan ditanggung selama sedekad.",
          "Sembilan perkara di bawah disusun mengikut kekerapan ia menjadi punca sebenar, bukan mengikut betapa dramatik bunyinya. Tiga daripadanya ialah tabiat pemilik; selebihnya keputusan oleh pihak yang memasang, menyervis atau menentukan unit itu.",
          "Tiada satu pun memerlukan makmal untuk dikesan. Setiap satu ada simptom yang boleh dilihat atau didengar sebelum unit gagal, dan itulah satu-satunya masa berguna untuk bertindak.",
        ],
      },
      {
        heading: "1. Penapis yang tidak pernah dibasuh",
        paragraphs: [
          "Penapis ialah bahagian termurah dalam sistem dan yang menentukan betapa kuat segala-galanya di belakangnya bekerja. Tersumbat, ia menghalang udara ke gegelung, gegelung berais, kompressor berjalan panas, dan unit menghabiskan bertahun-tahun melakukan kerja yang ia tidak direka untuknya.",
          "Anda menyedarinya sebagai penyejukan yang pudar perlahan-lahan — tiada siapa pernah ingat hari ia menjadi lebih teruk, kerana ia tidak pernah menjadi lebih teruk secara tiba-tiba. Bilik hanya mengambil masa lebih lama, kemudian berhenti sampai ke sana.",
          "Ini sepenuhnya boleh dielakkan dalam sepuluh minit sebulan, dan itulah tujuan artikel pemeriksaan bulanan di laman ini.",
        ],
      },
      {
        heading: "2. Beroperasi dengan kebocoran perlahan selama berbulan-bulan",
        paragraphs: [
          "Sistem yang sedikit kekurangan bahan pendingin masih menyejukkan, cuma lebih teruk, dan kompressor perlu berjalan lebih lama untuk hasil yang sama. Dibiarkan satu musim, itulah cara kebocoran yang boleh dibaiki menjadi penggantian kompressor.",
          "Simptomnya halus dan disalahkan pada cuaca: masa operasi lebih panjang, unit yang tidak pernah benar-benar mencapai suhu yang ditetapkan, dan fros muncul pada injap luar pada hari lembap.",
          "Peraturannya mudah: jika gas terpaksa ditambah dua kali, kebocoran mesti dicari. Menambah kali ketiga ialah membayar pembaikan yang sama tanpa mendapatkannya.",
        ],
      },
      {
        heading: "3. Kitaran pendek, kerana unit terlalu besar",
        paragraphs: [
          "Unit yang terlalu besar untuk bilik menyejukkannya dalam lima minit, berhenti, dan mula semula tidak lama kemudian. Ia tidak pernah berjalan cukup lama untuk mengeluarkan kelembapan dari udara, jadi bilik terasa sejuk dan lembap pada masa yang sama — dan kompressor menanggung setiap permulaan yang tidak perlu.",
          "Anda menyedarinya sebagai unit yang sentiasa hidup dan mati, bilik yang tidak pernah terasa kering, dan bau yang cepat kembali selepas setiap cucian.",
          "Ini keputusan pemasangan, dan pembaikan yang jujur ialah unit bersaiz betul. Unit terlalu besar tidak boleh ditala menjadi unit yang sesuai.",
        ],
      },
      {
        heading: "4. Jumlah gas yang salah, atau gas yang salah",
        paragraphs: [
          "Cas yang tidak mencukupi dan bahan pendingin bercampur kedua-duanya memendekkan hayat kompressor. R410A dan R32 tidak boleh ditukar ganti, dan sistem yang dicas secara agak-agak dan bukan mengikut berat akan beroperasi pada tekanan yang salah sepanjang hayatnya.",
          "Anda tidak dapat melihat yang ini, dan sebab itulah ia penting: ia ditentukan oleh orang terakhir yang menyentuh sistem. Minta cas ditimbang, dan tanya bahan pendingin apa yang digunakan unit itu sebelum sesiapa membuka silinder.",
          "Pada unit berusia lebih sepuluh tahun, ambil perhatian bahawa sistem R22 lama tidak boleh hanya ditambah dengan apa-apa sahaja. Itu perbualan tentang penggantian, bukan tambah gas.",
        ],
      },
      {
        heading: "5. Larian paip yang panjang, atau saiz paip yang salah",
        paragraphs: [
          "Unit dinding direka untuk jarak dan ketinggian tertentu antara unit dalam dan luar. Melebihi had itu, atau menggunakan paip lebih kecil daripada yang dinyatakan manual kerana itulah yang ada dalam van, membuat sistem kehilangan kapasiti secara kekal — bukan hanya pada hari panas.",
          "Anda menyedarinya sebagai penyejukan berkurang yang tidak dapat dibaiki dengan apa-apa pencucian, dan selalunya kesan minyak atau bunyi pada unit luar.",
          "Ini kesilapan paling mahal untuk dibetulkan kemudian, kerana ia bermakna memindahkan unit luar atau memasang semula laluan. Ia tidak memerlukan kos untuk diperiksa sebelum pemasangan bermula: manual menyatakan larian maksimum dan saiz paip.",
        ],
      },
      {
        heading: "6. Voltan yang menjunam, dan tiada pengasing",
        paragraphs: [
          "Kompressor tidak memaafkan voltan rendah. Bekalan yang menjunam apabila kompressor bermula — biasa di hujung deretan teres yang panjang, atau di bangunan lama tempat semuanya berkongsi satu litar — membuat motor menarik arus lebih untuk kerja yang sama, dan haba itulah yang membunuhnya.",
          "Anda menyedarinya sebagai lampu berkelip apabila unit bermula, plag yang hangat, atau unit yang memicu pemutus litar pada petang paling panas.",
          "Apa-apa yang memerlukan papan agihan dibuka ialah kerja juruelektrik, bukan syarikat servis. Jika unit kerap memicu, jawapannya ialah ujian bekalan sebelum servis lain.",
        ],
      },
      {
        heading: "7. Karat pada pendakap",
        paragraphs: [
          "Pendakap ialah satu-satunya bahagian sistem yang menahan puluhan kilogram di atas laluan orang. Udara pesisir, saliran bocor di atasnya, atau pendakap murah dengan lapisan nipis semuanya memendekkan hayatnya, dan tiada satu pun kelihatan dari bawah.",
          "Anda menyedarinya sebagai kesan karat di dinding, pendakap yang melentur apabila unit bermula, atau jurang di tempat lapisan dahulu ada.",
          "Mengganti pendakap tidak mahal dan patut berlaku sebaik karat dilihat, bukan apabila unit mula senget. Ini satu-satunya perkara dalam senarai ini yang kegagalannya boleh mencederakan orang.",
        ],
      },
      {
        heading: "8. Minyak, garam dan bahan pencuci yang salah",
        paragraphs: [
          "Unit dapur beroperasi dalam minyak, yang menyaluti blower dan gegelung serta memerangkap habuk. Unit pesisir beroperasi dalam garam, yang menghakis sirip. Kedua-duanya memerlukan selang lebih pendek daripada bilik tidur — dan kedua-duanya rosak oleh rawatan yang salah.",
          "Itulah yang ketiga patut disebut: pencuci gegelung berasaskan asid yang digunakan pada kekuatan salah atau dibiarkan terlalu lama memakan sirip aluminium. Ia kelihatan seperti cucian menyeluruh dan berkelakuan seperti kakisan perlahan.",
          "Anda menyedarinya sebagai sirip yang hancur apabila disentuh, gegelung yang tidak pernah benar-benar bersih semula, atau bau yang kembali dalam beberapa hari selepas \"cucian mendalam\". Gegelung yang telah dimakan tidak boleh dipulihkan dengan mencuci lebih kuat.",
        ],
      },
      {
        heading: "9. Tidak pernah dibiarkan kering",
        paragraphs: [
          "Unit yang dimatikan terus selepas digunakan semalaman kekal basah di dalam: gegelung, dulang dan blower semuanya menyimpan lembapan dalam kotak hangat dan gelap. Itulah persekitaran ideal untuk pertumbuhan biologi yang menghasilkan bau hapak yang orang salahkan pada bangunan.",
          "Anda menyedarinya sebagai bau dalam sepuluh minit pertama operasi, yang pudar apabila bilik mengering — corak klasik.",
          "Tabiat murah: tukar kepada kipas sahaja selama lima belas minit sebelum mematikan unit, sekali sehari, pada bulan-bulan lembap. Ia menggunakan sedikit elektrik dan menyingkirkan lembapan yang diperlukan pertumbuhan itu.",
        ],
        table: {
          head: ["Punca", "Tanda awal", "Keputusan siapa", "Berbaloi dibaiki?"],
          rows: [
            ["Penapis tidak pernah dibasuh", "Penyejukan pudar perlahan", "Tabiat pemilik", "Ya — percuma"],
            ["Kebocoran perlahan dibiarkan berbulan", "Masa operasi panjang, fros pada injap", "Yang melangkau ujian bocor", "Ya, sebelum kompressor rosak"],
            ["Unit terlalu besar, kitaran pendek", "Hidup-mati berterusan, bilik lembap", "Spesifikasi asal", "Hanya dengan mengganti unit"],
            ["Cas atau gas salah", "Penyejukan lemah, tekanan salah", "Orang terakhir dengan silinder", "Ya — timbang cas"],
            ["Larian panjang atau paip kecil", "Penyejukan yang cucian tidak baiki", "Pemasang", "Hanya dengan laluan baharu"],
            ["Voltan rendah", "Lampu berkelip semasa mula, pemutus memicu", "Bekalan, bukan unit", "Ya — juruelektrik dahulu"],
            ["Pendakap berkarat", "Kesan karat, pendakap melentur", "Masa dan cuaca", "Ya — segera"],
            ["Minyak, garam, kimia keras", "Sirip hancur, bau cepat kembali", "Beban, dan cucian terakhir", "Pencegahan sahaja"],
            ["Tidak pernah dikeringkan", "Bau hapak dalam sepuluh minit pertama", "Tabiat pemilik", "Ya — kipas sahaja sebelum mati"],
          ],
        },
      },
      {
        heading: "Bila berhenti berbelanja",
        paragraphs: [
          "Ada satu titik di mana jawapan jujur berhenti menjadi pembaikan. Gegelung yang hancur, kompressor yang berjalan kekurangan gas selama setahun, unit yang laluan paipnya tidak boleh diperbetulkan — itu unit di mana setiap ringgit seterusnya membeli bulan, bukan tahun.",
          "Peraturan yang berguna bukan usia pada pelekat. Ia ialah sama ada pembaikan seterusnya ialah bahagian yang akan bertahan lebih lama daripada seluruh mesin. Kapasitor, motor kipas atau pam saliran pada gegelung yang masih sihat ialah wang yang berbaloi pada usia dua belas tahun. Kompressor pada gegelung yang telah dimakan bukan, pada usia lapan.",
        ],
      },
    ],
    zh: [
      {
        heading: "分体机是「积」死的，不是「老」死的",
        paragraphs: [
          "壁挂分体机的零件里，自己会磨损的很少。压缩机是密封泵，盘管是铝和铜，电路板没有活动件。真正结束大多数机器寿命的，是一连串小小的将就，或者一个装的时候就定下、要背十年的决定。",
          "下面九件事按「实际是元凶的频率」排序，不按听起来多吓人排。其中三件是业主的习惯，其余是装机的、保养的、或者选型的人做的决定。",
          "没有一件需要实验室才看得出来。每一件在机器坏之前都有看得见或听得见的迹象 —— 而那才是唯一有用的时机。",
        ],
      },
      {
        heading: "一、从来不洗的滤网",
        paragraphs: [
          "滤网是系统里最便宜的零件，却决定了它后面所有东西要多用力。堵住之后，盘管缺风、结冰、压缩机过热，机器花好几年干一件它没被设计来干的活。",
          "你察觉到的只是「越来越不冷」—— 没人记得是哪天变差的，因为它从来没有在哪天突然变差。房间只是越来越久才凉，然后凉不下来。",
          "这一条完全可以用每月十分钟避免，本站那篇「每月十分钟自检」就是为它写的。",
        ],
      },
      {
        heading: "二、带着慢漏跑了好几个月",
        paragraphs: [
          "冷媒少一点的系统还是制冷，只是更差，压缩机为了同样的结果要多跑一会儿。拖一个季节，一次能修的漏，就变成一次换压缩机。",
          "症状很轻，而且常被怪到天气头上：运行时间变长、永远差一点点到不了设定温度、潮天室外阀结霜。",
          "规矩很简单：如果加过两次气，就必须查漏。第三次加气，是付了钱却没买到那次修理。",
        ],
      },
      {
        heading: "三、机器太大，频繁启停",
        paragraphs: [
          "对房间来说过大的机器，五分钟就把温度打下来、停机、过一会儿又启动。它从来没有跑够长的时间去把空气里的水分抽掉，所以房间同时「冷」和「闷」—— 而每一次不必要的启动，都由压缩机付账。",
          "你察觉到的是：机器老是开关、房间总不干爽、每次洗完没几天味道又回来。",
          "这是选型决定，诚实的解决办法是换一台合适的。过大的机器调不成刚好的机器。",
        ],
      },
      {
        heading: "四、冷媒量不对，或者冷媒用错",
        paragraphs: [
          "充注不足、或者混用冷媒，都会缩短压缩机寿命。R410A 和 R32 不能互换；靠估而不是靠称重充注的系统，会一直以错误的压力运行到报废。",
          "这一条你看不见，所以它才重要 —— 它由上一个碰过系统的人决定。要求按重量充注，并在任何人打开钢瓶之前问清楚这台机用什么冷媒。",
          "超过十年的机器要注意：老 R22 系统不能随便补别的冷媒。那是「换不换机」的话题，不是「加不加气」的话题。",
        ],
      },
      {
        heading: "五、管路过长，或者管径不对",
        paragraphs: [
          "分体机对内外机之间的距离和落差有设计上限。超了，或者因为车上只有那种管就用了比手册更细的管，系统会永久性掉能力 —— 不只是热天掉。",
          "你察觉到的是：怎么洗都不够冷，室外机往往有油迹或者异响。",
          "这是在列表里事后纠正最贵的一条，因为要挪室外机或重新走管。而在开工前检查它不花钱：手册上写着最大管长和管径。",
        ],
      },
      {
        heading: "六、电压往下掉，又没有隔离开关",
        paragraphs: [
          "压缩机对低电压毫不宽容。压缩机启动时电压一塌 —— 在长排店屋的尽头、或者整层共用一个回路的老楼很常见 —— 电机就要多拉电流去干同样的活，而热就是杀它的东西。",
          "你察觉到的是：开机时灯闪、插头发热、最热的下午跳闸。",
          "任何要打开配电箱的活都是电工的，不是保养公司的。如果机器反复跳闸，答案是在下一次保养之前先测供电。",
        ],
      },
      {
        heading: "七、支架生锈",
        paragraphs: [
          "支架是整个系统里唯一一个「悬在通道上方、扛着几十公斤」的零件。海边空气、上面漏下来的排水、涂层很薄的便宜支架，都会缩短它的寿命，而这些从地面一样都看不见。",
          "你察觉到的是：墙上有锈痕、机器启动时支架会晃、原来有涂层的地方出现缺口。",
          "换支架不贵，而且应该在第一次看到锈的时候就换，不是等机器歪了才换。这是清单上唯一一条「坏了会伤到人」的。",
        ],
      },
      {
        heading: "八、油、盐，和用错的清洗剂",
        paragraphs: [
          "厨房机跑在油里，油糊住风轮和盘管、再把灰粘住。海边机器跑在盐里，盐腐蚀翅片。两台都需要比卧室更短的间隔 —— 而两台都会被错误的处理方式弄坏。",
          "这就是第三件值得点名的：酸性盘管清洗剂，浓度用错或者停留太久，会吃进铝翅片。看起来是一次彻底的清洗，实际是一次缓慢的腐蚀。",
          "你察觉到的是：翅片一碰就碎、盘管再也洗不干净、或者「深度清洗」后几天味道就回来。被吃掉一块的盘管，洗得再狠也回不来。",
        ],
      },
      {
        heading: "九、从来不让它干",
        paragraphs: [
          "用了一夜直接关机的机器，里面是湿的：盘管、接水盘、风轮，全都在一个温暖黑暗的箱子里存着水。那正是长出霉味的生物膜最理想的环境 —— 而人们通常把这味道怪到楼上去。",
          "你察觉到的是：开机头十分钟有味，房间干了味道就淡 —— 这是最典型的那个模式。",
          "便宜的习惯：潮湿的月份里，每天关机前先切到「只送风」吹十五分钟。花一点电，拿掉那层生物膜需要的水。",
        ],
        table: {
          head: ["原因", "早期迹象", "谁的决定", "还值得修吗"],
          rows: [
            ["滤网从不洗", "制冷慢慢变差", "业主的习惯", "值得 —— 而且免费"],
            ["慢漏拖了几个月", "运行变长、阀上结霜", "省掉查漏的那一次", "值得，趁压缩机还没坏"],
            ["机器过大频繁启停", "不停开关，房间发闷", "最初的选型", "只能换机"],
            ["冷媒量错或用错", "不冷、压力不对", "上一个拿钢瓶的人", "值得 —— 按重量充注"],
            ["管路过长或过细", "怎么洗都不冷", "装机的人", "只能重走管路"],
            ["电压偏低", "启动时灯闪、频繁跳闸", "供电，不是机器", "值得 —— 先找电工"],
            ["支架生锈", "锈痕、支架发晃", "时间和天气", "值得 —— 立刻"],
            ["油、盐、强酸清洗剂", "翅片碎、味道很快回来", "负荷，和上一次清洗", "只能预防"],
            ["从不吹干", "开机头十分钟有霉味", "业主的习惯", "值得 —— 关机前送风"],
          ],
        },
      },
      {
        heading: "什么时候该停止花钱",
        paragraphs: [
          "有一条线，过了它诚实的答案就不再是「修」。一碰就碎的盘管、缺气跑了一年的压缩机、管路永远纠正不回来的机器 —— 那些机器，之后每一分钱买的是几个月，不是几年。",
          "有用的判断标准不是铭牌上的年份，而是「下一个要换的零件，能不能活过这台机器剩下的部分」。盘管还健康的机器，十二岁换电容、风扇电机、排水泵，钱花得值；而盘管已经被吃掉的机器，八岁换压缩机，不值。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "How long should a wall-mounted unit last?",
        answer:
          "Twelve to fifteen years is a reasonable expectation in Malaysian conditions when it is serviced properly. Units that reach twenty usually had an easy installation — correct pipe run, good voltage, and a bracket that was replaced in time.",
      },
      {
        question: "Does a cheap chemical wash shorten the life?",
        answer:
          "A badly done one can. Strong acid left on the coil eats the aluminium fins, and once they are eaten nothing restores them. Ask what cleaner is used, and whether the coil is flushed properly afterwards.",
      },
      {
        question: "Is it worth repairing a twelve-year-old unit?",
        answer:
          "If the coil is sound: yes for a capacitor, a fan motor or a drain pump. If the compressor has failed on a coil that has been running short of gas, or the fins crumble when touched, replacement is usually the cheaper answer over three years.",
      },
      {
        question: "Which of these failures is the most common?",
        answer:
          "A filter that is never washed, by a wide margin. It costs nothing to prevent, it happens in most homes, and it starts the chain: restricted airflow, a frozen coil, then a compressor working in bad conditions.",
      },
      {
        question: "Does an oversized unit really die younger?",
        answer:
          "It cycles more: quick cold, quick stop, humidity left high, then start again. More starts means more wear on the compressor and the electricals, and the room never quite feels right.",
      },
    ],
    ms: [
      {
        question: "Berapa lama unit dinding sepatutnya bertahan?",
        answer:
          "Dua belas hingga lima belas tahun ialah jangkaan yang munasabah dalam keadaan Malaysia apabila ia diservis dengan betul. Unit yang mencecah dua puluh biasanya mempunyai pemasangan yang senang — laluan paip betul, voltan baik, dan pendakap yang diganti tepat pada masanya.",
      },
      {
        question: "Adakah cuci kimia murah memendekkan hayat?",
        answer:
          "Yang dilakukan dengan teruk boleh. Asid kuat yang ditinggalkan pada gegelung memakan sirip aluminium, dan setelah dimakan tiada yang memulihkannya. Tanya pencuci apa yang digunakan, dan sama ada gegelung dibilas dengan betul selepasnya.",
      },
      {
        question: "Berbaloikah membaiki unit berusia dua belas tahun?",
        answer:
          "Jika gegelung sihat: ya untuk kapasitor, motor kipas atau pam saliran. Jika kompressor rosak pada gegelung yang berjalan kekurangan gas, atau sirip hancur apabila disentuh, penggantian biasanya lebih murah dalam tempoh tiga tahun.",
      },
      {
        question: "Antara kegagalan ini, mana paling biasa?",
        answer:
          "Penapis yang tidak pernah dicuci, jauh mendahului. Ia percuma untuk dicegah, berlaku di kebanyakan rumah, dan ia memulakan rantaian: aliran udara terhad, gegelung beku, kemudian kompresor bekerja dalam keadaan buruk.",
      },
      {
        question: "Adakah unit terlalu besar benar-benar lebih cepat rosak?",
        answer:
          "Ia lebih kerap berkitar: sejuk cepat, berhenti cepat, kelembapan kekal tinggi, kemudian mula semula. Lebih banyak permulaan bermakna lebih banyak haus pada kompresor dan sistem elektrik, dan bilik tidak pernah betul-betul selesa.",
      },
    ],
    zh: [
      {
        question: "壁挂机正常能用多少年？",
        answer:
          "在马来西亚的条件下、保养得当，十二到十五年是可以期待的水平。能用到二十年的机器，通常装机装得好 —— 管长对、电压稳、支架及时换过。",
      },
      {
        question: "便宜的化学清洗会缩短寿命吗？",
        answer:
          "做得糙的会。强酸留在盘管上会吃掉铝翅片，吃掉之后没有任何办法复原。要问清楚用的是什么清洗剂、洗完有没有彻底冲净。",
      },
      {
        question: "十二年的机器还值得修吗？",
        answer:
          "盘管还健康的话：换电容、风扇电机、排水泵都值得。如果压缩机是缺气跑坏、或者翅片一碰就碎，三年摊下来通常是换机更便宜。",
      },
      {
        question: "这些死因里哪个最常见？",
        answer:
          "从不洗滤网，遥遥领先。预防不花钱，却发生在大多数家庭，而且它启动了那串链条：风量受限、翅片结冰、压缩机在恶劣条件下工作。",
      },
      {
        question: "匹数过大真的会短命吗？",
        answer:
          "它更频繁起停：快冷、快停、湿度还高，然后再启动。启动次数多，压缩机和电气部件磨损就多，房间也始终谈不上舒服。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalOverhaul", "repair"],
    problems: ["notCooling", "tripping", "compressor"],
    posts: ["wall-mounted-aircond-service-walkthrough", "signs-aircond-needs-overhaul", "wall-mounted-aircond-monthly-check"],
  },
};

export default post;
