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
  readingMinutes: 8,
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
    ],
  },
  related: {
    services: ["servicing", "chemicalWash", "repair"],
    problems: ["notCooling", "weakAirflow", "freezing"],
  },
};

export default post;
