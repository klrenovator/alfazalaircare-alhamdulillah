import type { BlogPost } from "@/lib/content/types";

/**
 * The "why is my air-cond not cold" guide. Ranked by what a technician
 * actually finds, cheapest cause first — not by what sells a repair.
 */
const post: BlogPost = {
  slug: "aircond-not-cold-causes",
  categoryKey: "troubleshooting",
  category: { en: "Troubleshooting", ms: "Mengatasi masalah", zh: "故障排查" },
  title: {
    en: "Air-cond running but not cold? Seven causes, cheapest first",
    ms: "Aircond menyala tetapi tidak sejuk? Tujuh punca, dari yang paling murah",
    zh: "冷气开着却不冷？七个原因，从最便宜的开始查",
  },
  excerpt: {
    en: "A unit that blows air at room temperature is usually one of seven things. Four are cheap, two are not, and one means the compressor is already gone.",
    ms: "Unit yang menghembus udara sejuk bilik biasanya salah satu daripada tujuh perkara. Empat murah, dua tidak, dan satu bermakna kompressor sudah rosak.",
    zh: "吹出来的风只是室温，通常跑不出七种原因。四种便宜、两种不便宜，还有一种代表压缩机已经没救了。",
  },
  date: "2026-11-30",
  differentiator: {
    en:
      "This is the symptom map: every reason a unit stops cooling, cheapest first. If the unit was serviced recently and is still not cold, the after-service guide is the more useful one.",
    ms:
      "Ini peta gejala: setiap sebab unit berhenti menyejukkan, bermula dengan yang paling murah. Jika unit baru diservis dan masih tidak sejuk, panduan selepas servis lebih berguna.",
    zh:
      "这是症状地图：机器不冷的每一个原因，从最便宜的查起。如果刚保养过还是不冷，看「保养后仍不冷」那篇更有用。",
  },
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-not-cold-causes.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Hand holding a thermometer in front of an air-cond vent, with the remote showing 24 °C",
      ms: "Tangan memegang termometer di hadapan lubang angin aircond, remote menunjukkan 24 °C",
      zh: "手持测温仪对着冷气出风口，遥控器显示 24 °C",
    },
  },
  body: {
    en: [
      {
        heading: "Before anything else: is the machine actually cooling at all?",
        paragraphs: [
          "Set it to 16 °C, fan speed high, wait ten minutes, then hold a thermometer in the airflow about 15 cm from the louvre. A healthy unit delivers air roughly 8 to 11 °C colder than the room. If the room is 30 °C and the vent is blowing 28 °C, the compressor is not running or is not transferring heat.",
          "That single measurement separates two very different problems. If the air is cold but the room never gets cold, you have a leak, a sizing problem or a room that gains heat faster than the unit removes it. If the air itself is not cold, the machine is not refrigerating.",
        ],
      },
      {
        heading: "1. A filter packed with dust — the free fix",
        paragraphs: [
          "A filter that has not been cleaned in three months can cut airflow by half. Less air across the coil means less heat absorbed, so the room cools slowly and the compressor runs longer. In a Malaysian home on a main road, three months is generous — six weeks is often closer to the truth.",
          "Lift the front panel, slide out the two filter screens, rinse them under a tap from the clean side, and let them dry before putting them back. Do not put wet filters in — the moisture feeds the mould you are trying to avoid.",
        ],
      },
      {
        heading: "2. A coil that is blocked on the outside — the cheap service",
        paragraphs: [
          "Between the filter and the fan sits the coil: rows of thin aluminium fins that the air passes through. Over a year the gaps between those fins fill with a felt-like mat of dust, and no amount of filter cleaning reaches it. Airflow drops and the coil cannot absorb heat even when it is cold inside.",
          "This is exactly what a chemical wash is for. If the fins look grey and furry through the front grille, with the light blocked behind them, the unit does not need a repair — it needs a wash.",
        ],
      },
      {
        heading: "3. A blocked drain that has tripped the safety switch",
        paragraphs: [
          "Most wall units have a float switch in the drain pan. When the pan fills — usually because the drain line is clogged with slime — the switch cuts the compressor to stop water running down your wall. The indoor fan keeps blowing, so the unit looks on. It is not.",
          "The giveaway is water in the pan under the louvre, or a unit that runs for twenty minutes and then stops cooling while the fan continues. Clearing the drain line and washing the pan restores it; nothing electrical has failed.",
        ],
      },
      {
        heading: "4. Dirty condenser or a fan that is not turning — outdoors",
        paragraphs: [
          "The outdoor unit gets none of the attention the indoor one does, and it does half the work. If its coil is caked with dust, leaves or the fluff from a nearby dryer vent, it cannot dump heat. The compressor gets hot, efficiency collapses and the unit eventually trips on overload.",
          "Look at it: is the fan turning, is the coil clean, is there a metre of clear space in front of it? An outdoor unit boxed in by a wall, a store of boxes or a plastic cover left on is a very common and very cheap diagnosis.",
        ],
      },
      {
        heading: "5. Low refrigerant from a leak — the one that comes back",
        paragraphs: [
          "A sealed system does not consume gas. If the pressure is low, gas has escaped, and the only honest fix is to find the leak, repair it, then charge the system. Topping up without a leak check buys you a few weeks and then the same call again.",
          "Signs that point here: the indoor coil ices up, the suction pipe outdoors is not cold, or the unit cools for an hour and then stops. A technician should show you the pressure reading and the leak location before quoting a repair.",
        ],
      },
      {
        heading: "6. A failing capacitor or a dirty contactor — cheap part, big symptom",
        paragraphs: [
          "A capacitor worth tens of ringgit starts the compressor and the outdoor fan. When it weakens, the fan may turn slowly or the compressor may hum and drop out after a few seconds, then try again. From inside the house it looks exactly like a dead compressor.",
          "This is why a technician measures the capacitor before condemning anything expensive. It is the single most common \"the compressor is gone\" that is not.",
        ],
      },
      {
        heading: "7. A compressor that has actually failed",
        paragraphs: [
          "When the compressor is dead, the indoor fan runs normally, the outdoor fan may run, and the air stays at room temperature forever. A clamp meter showing no current draw on the compressor, with a good capacitor and correct voltage reaching it, is the proof.",
          "On a unit older than about ten years, replacing the compressor usually costs more than the machine is worth. On a newer unit it is worth pricing against a new installation — and worth asking why it failed, because a blocked coil or a chronic leak will kill the replacement too.",
        ],
      },
      {
        heading: "Five checks before you call anyone",
        paragraphs: [
          "Most of the calls we take could be narrowed to one of the seven causes on this page in five minutes, with nothing but a thermometer a hand can hold and a look at the outdoor unit. Do these in order — each one removes a whole group of causes before you spend anything.",
        ],
        bullets: [
          "Confirm the remote is in cool mode, the setpoint is 16 to 22 °C, and the fan is not on low.",
          "Lift the front panel and look at the filters. Grey and furry means start there.",
          "Measure the vent temperature against the room temperature; a healthy split is 8 to 11 °C.",
          "Stand at the outdoor unit: is the fan turning, is the coil clean, is the cover off?",
          "Look for water in the indoor drain pan, and check whether the breaker has tripped.",
        ],
      },
      {
        heading: "What the symptom points to, and what it usually costs",
        paragraphs: [
          "This is the same information as a table, because a table is how people actually use it on the phone with a technician. The price column is what we charge, not a range invented to look competitive — and the sources are the same ones used on our pricing page.",
        ],
        table: {
          head: ["What you see", "Most likely cause", "Typical cost"],
          rows: [
            ["Vent air 8–11 °C colder than the room", "Nothing wrong; look at sizing or heat gain", "No charge"],
            ["Air not cold at all, fan runs normally", "Capacitor, compressor or gas loss", "RM 120 diagnostic"],
            ["Filters grey, airflow weak", "Blocked filters and coil", "RM 120–160"],
            ["Unit ices up on the indoor coil", "Leak or restricted airflow", "RM 120 + repair"],
            ["Cools 20 minutes, then stops", "Drain float switch tripped", "RM 120–160"],
            ["Trips the breaker on start", "Electrical fault, stop using it", "RM 120 diagnostic"],
          ],
        },
      },
    ],
    ms: [
      {
        heading: "Sebelum apa-apa: adakah mesin itu benar-benar menyejukkan?",
        paragraphs: [
          "Tetapkan 16 °C, kelajuan kipas tinggi, tunggu sepuluh minit, kemudian letakkan termoter di aliran udara kira-kira 15 cm dari louvre. Unit sihat mengeluarkan udara kira-kira 8 hingga 11 °C lebih sejuk daripada bilik. Jika bilik 30 °C dan lubang angin menghembus 28 °C, kompressor tidak berjalan atau tidak memindahkan haba.",
          "Satu ukuran itu memisahkan dua masalah yang sangat berbeza. Jika udara sejuk tetapi bilik tidak pernah sejuk, anda ada kebocoran, masalah saiz, atau bilik yang menyerap haba lebih cepat daripada unit membuangnya. Jika udara itu sendiri tidak sejuk, mesin tidak menyejukkan.",
        ],
      },
      {
        heading: "1. Penapis penuh habuk — pembaikan percuma",
        paragraphs: [
          "Penapis yang tidak dicuci tiga bulan boleh memotong aliran udara sehingga separuh. Kurang udara merentasi gegelung bermakna kurang haba diserap, jadi bilik lambat sejuk dan kompressor berjalan lebih lama. Di rumah Malaysia di tepi jalan besar, tiga bulan sudah longgar — enam minggu lebih dekat dengan kebenaran.",
          "Angkat panel hadapan, tarik keluar dua penapis, bilas di bawah paip dari sisi bersih, dan biarkan kering sebelum dipasang semula. Jangan masukkan penapis basah — kelembapan itu menyuburkan kulat yang anda sedang cuba elakkan.",
        ],
      },
      {
        heading: "2. Gegelung tersumbat di luar — servis yang murah",
        paragraphs: [
          "Antara penapis dan kipas terletaknya gegelung: barisan sirip aluminium nipis yang dilalui udara. Dalam setahun, celah antara sirip itu dipenuhi habuk seperti felt, dan cucian penapis tidak sampai ke situ. Aliran udara jatuh dan gegelung tidak dapat menyerap haba walaupun dalamnya sejuk.",
          "Inilah kerja cucian kimia. Jika sirip kelihatan kelabu dan berbulu melalui grill hadapan, dengan cahaya tersekat di belakangnya, unit itu tidak perlu pembaikan — ia perlu dicuci.",
        ],
      },
      {
        heading: "3. Saliran tersumbat yang telah mematikan suis keselamatan",
        paragraphs: [
          "Kebanyakan unit dinding mempunyai suis pelampung dalam dulang takungan. Apabila dulang penuh — biasanya kerana saluran tersumbat lendir — suis memutuskan kompressor supaya air tidak menitik ke dinding. Kipas dalaman terus berputar, jadi unit kelihatan menyala. Sebenarnya tidak.",
          "Petunjuknya ialah air dalam dulang di bawah louvre, atau unit yang berjalan dua puluh minit kemudian berhenti menyejukkan sementara kipas terus berpusing. Membersihkan saluran dan mencuci dulang memulihkannya; tiada komponen elektrik yang rosak.",
        ],
      },
      {
        heading: "4. Kondenser kotor atau kipas luar tidak berpusing",
        paragraphs: [
          "Unit luar tidak mendapat perhatian seperti unit dalaman, sedangkan ia melakukan separuh kerja. Jika gegelungnya diselaputi habuk, daun atau bulu dari pengering pakaian berdekatan, ia tidak dapat membuang haba. Kompressor menjadi panas, kecekapan menjunam dan akhirnya unit terhenti kerana beban lebih.",
          "Periksanya: kipas berpusing ke tidak, gegelung bersih ke tidak, ada ruang lapang satu meter di hadapannya ke tidak? Unit luar yang terkurung oleh dinding, kotak simpanan atau penutup plastik yang tertinggal ialah diagnosis yang sangat biasa dan sangat murah.",
        ],
      },
      {
        heading: "5. Refrigeran rendah kerana kebocoran — yang akan berulang",
        paragraphs: [
          "Sistem tertutup tidak memakan gas. Jika tekanan rendah, gas telah keluar, dan satu-satunya pembaikan jujur ialah cari kebocoran, baiki, kemudian isi semula sistem. Tambah gas tanpa pemeriksaan kebocoran membeli beberapa minggu sahaja, kemudian panggilan yang sama berulang.",
          "Tanda ke arah ini: gegelung dalaman berais, paip sedutan di luar tidak sejuk, atau unit menyejukkan sejam kemudian berhenti. Juruteknik patut menunjukkan bacaan tekanan dan lokasi kebocoran sebelum memberi sebut harga pembaikan.",
        ],
      },
      {
        heading: "6. Kapasitor lemah atau kontaktor kotor — alat murah, gejala besar",
        paragraphs: [
          "Kapasitor berharga puluhan ringgit menghidupkan kompressor dan kipas luar. Apabila ia lemah, kipas mungkin berpusing perlahan atau kompressor berdengung dan mati selepas beberapa saat, kemudian cuba lagi. Dari dalam rumah, ia kelihatan sama seperti kompressor mati.",
          "Sebab itulah juruteknik mengukur kapasitor sebelum mengisytiharkan perkara mahal. Inilah \"kompressor sudah rosak\" yang paling kerap sebenarnya tidak.",
        ],
      },
      {
        heading: "7. Kompressor yang benar-benar rosak",
        paragraphs: [
          "Apabila kompressor mati, kipas dalaman berjalan normal, kipas luar mungkin berjalan, dan udara kekal pada suhu bilik selamanya. Meter pengapit yang menunjukkan tiada arus pada kompressor, dengan kapasitor baik dan voltan betul sampai ke terminalnya, ialah buktinya.",
          "Pada unit lebih sepuluh tahun, menggantikan kompressor biasanya lebih mahal daripada nilai mesin. Pada unit baharu ia wajar dibandingkan dengan pemasangan baharu — dan tanya kenapa ia rosak, kerana gegelung tersumbat atau kebocoran kronik akan membunuh pengganti itu juga.",
        ],
      },
      {
        heading: "Lima pemeriksaan sebelum anda menghubungi sesiapa",
        paragraphs: [
          "Kebanyakan panggilan yang kami terima boleh dihadkan kepada salah satu daripada tujuh punca di halaman ini dalam lima minit, hanya dengan termometer mudah pegang dan satu pandangan pada unit luaran. Lakukan mengikut urutan — setiap satu menyingkirkan satu kumpulan punca sebelum anda berbelanja.",
        ],
        bullets: [
          "Pastikan remote dalam mod sejuk, suhu ditetapkan 16 hingga 22 °C, dan kipas bukan pada tahap rendah.",
          "Buka panel hadapan dan lihat penapis. Kelabu dan berbulu bermakna mula dari situ.",
          "Ukur suhu lubang angin berbanding suhu bilik; perbezaan sihat ialah 8 hingga 11 °C.",
          "Berdiri di unit luaran: kipas berpusing, gegelung bersih, penutup sudah dibuka?",
          "Periksa air dalam dulang saliran dalaman, dan sama ada pemutus telah trip.",
        ],
      },
      {
        heading: "Apa yang ditunjukkan oleh simptom, dan berapa kos biasanya",
        paragraphs: [
          "Ini maklumat yang sama dalam bentuk jadual, kerana jaduallah cara orang benar-benar menggunakannya semasa bertelefon dengan juruteknik. Lajur harga ialah apa yang kami caj, bukan julat rekaan untuk nampak kompetitif — dan sumbernya sama dengan halaman harga kami.",
        ],
        table: {
          head: ["Apa yang anda lihat", "Punca paling mungkin", "Kos biasa"],
          rows: [
            ["Udara lubang angin 8–11 °C lebih sejuk daripada bilik", "Tiada kerosakan; lihat saiz unit atau haba masuk", "Tiada caj"],
            ["Udara tidak sejuk langsung, kipas berjalan normal", "Kapasitor, kompressor atau kehilangan gas", "Diagnostik RM 120"],
            ["Penapis kelabu, aliran udara lemah", "Penapis dan gegelung tersumbat", "RM 120–160"],
            ["Unit berais pada gegelung dalaman", "Kebocoran atau aliran udara terhad", "RM 120 + pembaikan"],
            ["Sejuk 20 minit, kemudian berhenti", "Suis apungan saliran trip", "RM 120–160"],
            ["Trip pemutus semasa mula", "Kerosakan elektrik, hentikan penggunaan", "Diagnostik RM 120"],
          ],
        },
      },
    ],
    zh: [
      {
        heading: "先做一件事：它到底还在制冷吗？",
        paragraphs: [
          "调到 16 °C、风速最大，等十分钟，把温度计放在出风口前约 15 公分。健康的机器吹出的风比室温低 8 到 11 °C。如果房间 30 °C、出风 28 °C，那就是压缩机没在跑，或者跑了却不搬热。",
          "量这一下，就把两种完全不同的问题分开了。风是冷的、房间却始终不冷 —— 那是漏冷媒、匹数不够，或房间进热比机器排热快。连风都不冷 —— 那是机器根本没在制冷。",
        ],
      },
      {
        heading: "一、滤网被灰堵满 —— 免费的修法",
        paragraphs: [
          "三个月没洗的滤网，能把风量砍掉一半。穿过盘管的风少了，吸走的热就少，房间慢慢才凉，压缩机却一直跑。在大马路边上的住家，三个月已经算客气 —— 六周更接近现实。",
          "打开面板，抽出两片滤网，从干净那面冲水，晾干再装回。湿的别装回去 —— 那点水分正好喂大您想赶走的霉。",
        ],
      },
      {
        heading: "二、盘管外面堵了 —— 该做的那次清洗",
        paragraphs: [
          "滤网和风轮之间是盘管：一排排薄铝片，空气就从缝里过。一年下来，片缝被灰填成一层毡，洗滤网根本进不去。风量掉下去，盘管内部再冷也吸不到热。",
          "这就是化学清洗的活儿。从前面格栅看进去，铝片发灰发毛、后面透不过光 —— 那台机器不需要修，需要洗。",
        ],
      },
      {
        heading: "三、排水堵了，浮球开关把压缩机切了",
        paragraphs: [
          "多数壁挂机的接水盘里有浮子开关。水盘满了 —— 通常是排水管被黏液堵住 —— 开关就切断压缩机，免得水顺着墙流下来。室内风轮照转，机器看起来还开着，其实没在制冷。",
          "线索是出风口下方水盘里有水，或者跑二十分钟后不冷了、风却还在吹。通排水管、洗水盘就能恢复，没有任何电子零件坏掉。",
        ],
      },
      {
        heading: "四、室外机脏了，或外风扇不转",
        paragraphs: [
          "室外机没人照顾，却干了一半的活。它的盘管被灰、落叶、隔壁烘衣机的棉絮糊住，热就排不出去。压缩机越来越烫，效率崩掉，最后过载跳机。",
          "去看一眼：风扇转不转、盘管脏不脏、前面有没有一米空档？被墙、堆放的纸箱或忘了拆的塑胶罩围住的室外机，是最常见也最便宜的答案。",
        ],
      },
      {
        heading: "五、漏冷媒导致压力不足 —— 会再回来的那种",
        paragraphs: [
          "密闭系统不会「吃掉」冷媒。压力低只有一个解释：气跑掉了。唯一诚实的修法是找到漏点、修好、再定量充填。不查漏只补气，换来几个星期，然后同一通电话再打一次。",
          "指向这里的三件事：室内盘管结霜、室外细管不凉、开一小时就停。师傅应该先给您看压力读数和漏点位置，再报修理价。",
        ],
      },
      {
        heading: "六、电容老化或接触器脏 —— 零件便宜，症状很吓人",
        paragraphs: [
          "一个几十块的电容，负责启动压缩机和室外风扇。它衰弱后，风扇转得慢，或者压缩机嗡嗡响几秒就停、过一会再试。从屋里看，跟压缩机死了没两样。",
          "所以师傅会先量电容，再宣判贵的东西。那些「压缩机完了」的说法里，最多的一种其实不是。",
        ],
      },
      {
        heading: "七、压缩机真的坏了",
        paragraphs: [
          "压缩机死了的表现是：室内风照吹，室外风可能也转，风永远只是室温。钳表夹在压缩机线上没有电流、电容良好、电压正常送到端子 —— 这才是证据。",
          "十年以上的机器，换压缩机的钱通常超过机器本身的价值。较新的机器，值得跟换新机比一比价 —— 同时要问清楚它为什么坏，因为堵死的盘管或慢性漏气，会把新压缩机也一起带走。",
        ],
      },
      {
        heading: "打电话之前，先做这五项检查",
        paragraphs: [
          "我们接到的电话里，大部分都能在五分钟内归到本页七种原因中的一种 —— 只需要一支手持温度计，外加看一眼室外机。请按顺序做，每做一项就排除一整类原因，然后再谈花钱。",
        ],
        bullets: [
          "确认遥控在制冷模式、设定 16 到 22 °C，风量不在最低档。",
          "打开面板看滤网。灰白起毛，就从这个开始。",
          "量出风口温度与室温的差值；健康的差距是 8 到 11 °C。",
          "走到室外机前：风扇在转吗？盘管干净吗？罩子拿掉了吗？",
          "看室内接水盘有没有积水，再看电闸有没有跳。",
        ],
      },
      {
        heading: "症状指向什么，通常要花多少钱",
        paragraphs: [
          "同样的信息换成表格，因为大家其实是拿着这张表在电话里和师傅对话的。价格栏是我们实际收的，不是为了让报价看起来有竞争力而编的区间 —— 来源与本站价格页相同。",
        ],
        table: {
          head: ["你看到的", "最可能的原因", "常见费用"],
          rows: [
            ["出风比室温低 8–11 °C", "没坏；看匹数是否够、房间是否进热", "不收费"],
            ["完全不冷，风扇正常转", "电容、压缩机或漏气", "RM 120 检测"],
            ["滤网灰白、风量弱", "滤网与盘管堵塞", "RM 120–160"],
            ["室内盘管结冰", "漏气或风量不足", "RM 120 ＋ 维修"],
            ["冷 20 分钟就停", "排水浮子开关跳开", "RM 120–160"],
            ["启动即跳闸", "电气故障，请先停用", "RM 120 检测"],
          ],
        },
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "If the vent air is cold but the room stays warm, is that still a fault?",
        answer: "Not necessarily a fault in the machine. Cold air that never cools the room usually means the unit is undersized for the space, the room gains heat faster than the unit removes it, or a door or window is open somewhere out of sight. A 1.0HP unit in a west-facing living room with single glazing will lose this argument every afternoon, no matter how often it is washed.",
      },
      {
        question: "Should I keep running a unit that is not cold?",
        answer: "For a day or two, yes, if the air is still moving and nothing trips. Stop immediately if the indoor coil has iced over, if the breaker trips, or if there is a burning smell — those three are the cases where running it turns a repair into a replacement.",
      },
      {
        question: "Can a unit that is only two years old be the problem?",
        answer: "It happens more than people expect, and it is almost never the compressor. New units fail on installation details: a flare that was not torqued, a drain with the wrong fall, or a unit charged by feel instead of by weight. The first-month symptoms are documented on our guide to new units that do not cool.",
      },
        {
          question:
            "Is there anything I can check before booking a visit?",
          answer:
            "Three things, safely: whether the filter is clean, whether the remote is set to cool rather than dry or fan, and whether the outdoor unit is running at all. If the outdoor fan never starts, stop restarting it and book a diagnostic.",
        },
        {
          question:
            "Does a normal service fix a unit that is low on gas?",
          answer:
            "No. A service cleans; it does not add refrigerant. If the pressure is low, the leak has to be found first, and the top-up is a separate line at the published rate.",
        },
        {
          question:
            "How do I know whether it is the compressor before anyone arrives?",
          answer:
            "You cannot, reliably — and that is the point of the diagnostic. A compressor that has failed usually trips the breaker or starts and cuts out within seconds, but the same symptoms come from a capacitor, a control board or a blocked drain safety switch.",
        },
    ],
    ms: [
      {
        question: "Jika udara lubang angin sejuk tetapi bilik kekal panas, adakah itu masih kerosakan?",
        answer: "Belum tentu kerosakan pada mesin. Udara sejuk yang tidak pernah menyejukkan bilik biasanya bermakna unit terlalu kecil untuk ruang itu, bilik menerima haba lebih cepat daripada unit membuangnya, atau ada pintu atau tingkap terbuka di tempat yang tidak kelihatan. Unit 1.0HP di ruang tamu menghadap matahari barat dengan kaca tunggal akan kalah setiap petang, tidak kira berapa kali dicuci.",
      },
      {
        question: "Patutkah saya terus menghidupkan unit yang tidak sejuk?",
        answer: "Untuk sehari dua, boleh, jika udara masih bergerak dan tiada apa yang trip. Hentikan serta-merta jika gegelung dalaman sudah berais, jika pemutus trip, atau jika ada bau terbakar — tiga keadaan inilah yang menukar pembaikan kepada penggantian.",
      },
      {
        question: "Bolehkah unit berusia dua tahun sahaja sudah bermasalah?",
        answer: "Ia berlaku lebih kerap daripada sangkaan orang, dan hampir tidak pernah kompressor. Unit baharu gagal pada butiran pemasangan: flare yang tidak diketatkan dengan tork betul, saliran dengan cerun salah, atau unit yang diisi mengikut rasa dan bukan mengikut berat. Simptom bulan pertama didokumenkan dalam panduan unit baharu kami yang tidak sejuk.",
      },
        {
          question:
            "Ada apa-apa yang boleh saya periksa sebelum menempah lawatan?",
          answer:
            "Tiga perkara, dengan selamat: sama ada penapis bersih, sama ada alat kawalan jauh ditetapkan ke sejuk dan bukan kering atau kipas, dan sama ada unit luaran berjalan langsung. Jika kipas luaran tidak bermula, berhenti menghidupkan semula dan tempah diagnostik.",
        },
        {
          question:
            "Adakah servis biasa membaiki unit yang kekurangan gas?",
          answer:
            "Tidak. Servis membersihkan; ia tidak menambah refrijeran. Jika tekanan rendah, kebocoran perlu dicari dahulu, dan tambah gas ialah baris berasingan pada kadar yang diterbitkan.",
        },
        {
          question:
            "Bagaimana saya tahu sama ada kompresor yang rosak sebelum sesiapa tiba?",
          answer:
            "Anda tidak boleh, dengan pasti — dan itulah sebabnya diagnostik. Kompresor yang gagal biasanya memutuskan pemutus atau hidup dan mati dalam beberapa detik, tetapi gejala sama datang dari kapasitor, papan kawalan atau suis keselamatan saliran yang tersumbat.",
        },
    ],
    zh: [
      {
        question: "出风口是冷的，但房间一直不凉，这也算故障吗？",
        answer: "不一定是机器故障。风是冷的却始终不凉，通常意味着匹数不够、房间进热比机器排热快，或者某处有门窗没关。1.0 匹机器装在朝西、单层玻璃的客厅，每个下午都会输，洗多少次都一样。",
      },
      {
        question: "不冷的机器还能继续开吗？",
        answer: "一两天可以，前提是风还在吹、没有跳闸。但如果室内盘管结冰、电闸跳开，或有烧焦味 —— 这三种情况请立刻停用，因为继续开会把「修」变成「换」。",
      },
      {
        question: "才两年的机器也会有问题吗？",
        answer: "比大家想的常见，而且几乎从来不是压缩机。新机出问题多在安装细节：喇叭口扭力不对、排水坡度做反、凭感觉而不是按重量充注。第一个月的症状，在我们那篇「新机不冷」的指南里写得更细。",
      },
        {
          question:
            "预约之前我自己能先查什么？",
          answer:
            "三件安全的事：滤网是否干净、遥控器是否设在制冷而不是除湿或送风、室外机到底有没有在运转。如果室外风扇根本不启动，别再反复开机，直接安排诊断。",
        },
        {
          question:
            "常规保养能修好坏疑冷媒偏少的机器吗？",
          answer:
            "不能。保养是清洁，不加冷媒。压力偏低要先查漏，补充冷媒是单独一行，按公布价收取。",
        },
        {
          question:
            "在人来之前，我怎么知道是不是压缩机坏了？",
          answer:
            "靠猜并不可靠 —— 这正是要上门诊断的原因。压缩机故障通常会跳闸或启动几秒即停，但同样的症状也可能来自电容、控制板或堵塞的排水安全开关。",
        },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "repair"],
    problems: ["notCooling", "weakAirflow", "freezing"],
  },
};

export default post;
