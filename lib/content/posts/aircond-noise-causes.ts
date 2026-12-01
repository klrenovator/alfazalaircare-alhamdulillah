import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-noise-causes",
  categoryKey: "maintenance",
  category: { en: "Maintenance", ms: "Penyelenggaraan", zh: "保养" },
  title: {
    en: "Air-cond noisy? Seven sounds and what each one means",
    ms: "Aircond bising? Tujuh bunyi dan maksud setiap satu",
    zh: "冷气很吵？七种声音，各自的含义",
  },
  excerpt: {
    en: "A rattle, a hum, a gurgle and a click are four different faults. Listening properly tells you whether it is a screwdriver job or a repair.",
    ms: "Berdetar, berdengung, berkelukar dan berklik ialah empat kerosakan berbeza. Mendengar dengan betul memberitahu anda sama ada ia kerja pemutar skru atau pembaikan.",
    zh: "咔哒、嗡嗡、咕噜、咔一声 —— 是四种不同的毛病。听对了，就知道是「一把螺丝刀的事」还是「要修的事」。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-noise-causes.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A technician with a stethoscope-like listening probe against the casing of a working air-cond indoor unit",
      ms: "Juruteknik dengan probe pendengar di selongsong unit aircond dalaman yang sedang beroperasi",
      zh: "技师用听音探杆贴着运转中的冷气机外壳",
    },
  },
  body: {
    en: [
      {
        heading: "First, which end of the system?",
        paragraphs: [
          "Indoor noise is usually airflow, mechanical or thermal. Outdoor noise is usually the compressor, the fan, or the bracket transmitting vibration into the building. Standing outside for thirty seconds tells you which conversation to have.",
          "And note when it happens: at startup, constantly, only at a certain fan speed, or only after the room has been cool for a while. Each pattern points somewhere different.",
        ],
      },
      {
        heading: "1. A rattle or vibration that stops when you press the casing",
        paragraphs: [
          "This is the most common and the cheapest. A panel screw has loosened, a clip has aged, or the front cover is not seated. Press lightly on different parts while it runs — if it quietens under your hand, you have found it.",
          "It is also worth checking the wall fixings. A bracket that has worked slightly loose turns the whole wall into a speaker, and that noise is loudest in the room behind.",
        ],
      },
      {
        heading: "2. A deep hum or drone that gets louder over months",
        paragraphs: [
          "On the indoor unit, this is often the blower bearing or a blower wheel that has become unbalanced — dirt accumulates unevenly on the blades and the whole cylinder starts to vibrate.",
          "On the outdoor unit, a hum that is louder than it used to be usually means the compressor is working harder than it should: a dirty condenser, a low charge or a failing capacitor. That is worth a proper check rather than a new mounting pad.",
        ],
      },
      {
        heading: "3. A gurgle, hiss or trickle",
        paragraphs: [
          "A slight hiss at startup is normal — that is refrigerant moving through the expansion device. A continuous trickle or gurgle is water, and water moving where it should not be means the drain is partly blocked or the pan is not draining properly.",
          "If the gurgle is coming from the outdoor unit and the cooling is weak at the same time, it can be refrigerant — which is a leak, not a noise problem.",
        ],
      },
      {
        heading: "4. A click, then silence, then a click",
        paragraphs: [
          "That cycle is the compressor trying to start and dropping out on overload. Common causes are a weak capacitor, low voltage, or a compressor that is failing. Do not keep resetting it; each attempt is hard on the windings.",
          "On an inverter unit, a click followed by a fault code and a blinking light is the board telling you what it thinks — write the code down before you call.",
        ],
      },
      {
        heading: "5. Creaking and ticking that comes and goes",
        paragraphs: [
          "Thermal expansion: plastic parts expanding and contracting as the coil heats and cools. It is normal, it is louder on some models, and it is worst in the first minutes after the unit starts or stops.",
          "If it is a sharp tick that repeats with the fan rotation, it is physical contact — a blade touching the housing or a wire touching the fan. That needs opening, not waiting.",
        ],
      },
      {
        heading: "6. A scraping or grinding sound",
        paragraphs: [
          "Something is touching something it should not, or a bearing has run dry. Stop using the unit: grinding usually means metal on metal, and continuing turns a bearing replacement into a motor replacement.",
        ],
      },
      {
        heading: "7. The noise the neighbours complain about",
        paragraphs: [
          "Outdoor units are allowed to make some noise; a failing one makes a different noise. A compressor that has become loud and hot, a fan blade with a chipped edge, or a bracket that has rusted through all need attention — and two of those are safety issues, not comfort ones.",
          "Rubber pads under the feet and a rigid bracket reduce the low-frequency hum that travels through walls. That is installation, and it is worth doing properly the first time.",
        ],
      },
    ],
    ms: [
      {
        heading: "Pertama, hujung mana sistem itu?",
        paragraphs: [
          "Bunyi dalaman biasanya aliran udara, mekanikal atau terma. Bunyi luaran biasanya kompressor, kipas, atau braket yang memindahkan getaran ke bangunan. Berdiri di luar selama tiga puluh saat memberitahu anda perbualan mana yang perlu dibuat.",
          "Dan perhatikan bila ia berlaku: semasa mula, berterusan, hanya pada kelajuan kipas tertentu, atau hanya selepas bilik sejuk beberapa ketika. Setiap corak menunjuk ke tempat berbeza.",
        ],
      },
      {
        heading: "1. Berdetar atau bergetar yang berhenti apabila anda tekan selongsong",
        paragraphs: [
          "Ini paling biasa dan paling murah. Skru panel longgar, klip sudah tua, atau penutup hadapan tidak duduk betul. Tekan perlahan pada bahagian berbeza semasa ia berjalan — jika ia senyap di bawah tangan anda, anda sudah menjumpainya.",
          "Wajar juga memeriksa pengikat dinding. Braket yang sedikit longgar menjadikan seluruh dinding sebagai pembesar suara, dan bunyi itu paling kuat di bilik di belakangnya.",
        ],
      },
      {
        heading: "2. Dengung dalam yang menjadi lebih kuat dari bulan ke bulan",
        paragraphs: [
          "Pada unit dalaman, ini selalunya galas blower atau roda blower yang tidak seimbang — habuk terkumpul tidak sekata pada bilah dan seluruh silinder mula bergetar.",
          "Pada unit luaran, dengung yang lebih kuat daripada biasa biasanya bermakna kompressor bekerja lebih kuat daripada sepatutnya: kondenser kotor, cas rendah atau kapasitor yang lemah. Itu wajar diperiksa dengan betul, bukan sekadar ditukar pad pemasangan.",
        ],
      },
      {
        heading: "3. Berkelukar, berdesir atau menitik",
        paragraphs: [
          "Desiran sedikit semasa mula adalah normal — itu refrigeran bergerak melalui peranti pengembangan. Titisan atau kelukar berterusan ialah air, dan air bergerak di tempat yang tidak sepatutnya bermakna saliran separa tersumbat atau dulang tidak mengalir dengan betul.",
          "Jika kelukar itu datang dari unit luaran dan penyejukan lemah pada masa yang sama, ia boleh jadi refrigeran — itu kebocoran, bukan masalah bunyi.",
        ],
      },
      {
        heading: "4. Klik, kemudian senyap, kemudian klik",
        paragraphs: [
          "Kitaran itu ialah kompressor cuba bermula dan terhenti kerana beban lebih. Punca biasa ialah kapasitor lemah, voltan rendah, atau kompressor yang sedang gagal. Jangan terus menekan reset; setiap percubaan berat kepada belitan.",
          "Pada unit inverter, klik diikuti kod kerosakan dan lampu berkelip ialah papan memberitahu apa yang ia fikirkan — catat kod itu sebelum anda menelefon.",
        ],
      },
      {
        heading: "5. Berkeriut dan berketik yang datang dan pergi",
        paragraphs: [
          "Pengembangan terma: bahagian plastik mengembang dan mengecut apabila gegelung panas dan sejuk. Ia normal, lebih kuat pada sesetengah model, dan paling teruk pada minit pertama selepas unit mula atau berhenti.",
          "Jika ia ketikan tajam yang berulang mengikut putaran kipas, itu sentuhan fizikal — bilah menyentuh selongsong atau wayar menyentuh kipas. Itu perlu dibuka, bukan ditunggu.",
        ],
      },
      {
        heading: "6. Bunyi menggeser atau menggerinda",
        paragraphs: [
          "Ada sesuatu menyentuh sesuatu yang tidak sepatutnya, atau galas sudah kering. Hentikan penggunaan: menggerinda biasanya bermakna logam pada logam, dan meneruskannya menukar penggantian galas menjadi penggantian motor.",
        ],
      },
      {
        heading: "7. Bunyi yang dirungutkan jiran",
        paragraphs: [
          "Unit luar dibenarkan membuat sedikit bunyi; unit yang gagal membuat bunyi yang berbeza. Kompressor yang menjadi kuat dan panas, bilah kipas yang serpihan tepinya, atau braket yang berkarat habis semuanya perlukan perhatian — dan dua daripadanya isu keselamatan, bukan keselesaan.",
          "Pad getah di bawah kaki dan braket kaku mengurangkan dengung frekuensi rendah yang merambat melalui dinding. Itu pemasangan, dan wajar dibuat dengan betul kali pertama.",
        ],
      },
    ],
    zh: [
      {
        heading: "先分清：声音来自哪一头",
        paragraphs: [
          "室内的声音多半是风、机械或热胀冷缩；室外的声音多半是压缩机、风扇，或支架把震动传进楼体。站在外面三十秒，就知道该谈哪一头。",
          "还要记下什么时候响：一开机、一直响、只在某个风速、还是房间凉了一阵之后才响。每种规律指向的地方都不一样。",
        ],
      },
      {
        heading: "一、按一下外壳就不响的「哒哒」",
        paragraphs: [
          "最常见，也最便宜。面板螺丝松了、卡扣老化了、前盖没扣到位。机器转着的时候轻轻按不同部位 —— 手一按就安静，那就找到了。",
          "也值得查一下墙上的固定。支架稍微松一点，整面墙就变成音箱，而那个声音在隔壁房间最大。",
        ],
      },
      {
        heading: "二、几个月里越来越大的低频嗡嗡",
        paragraphs: [
          "室内机这一头，常是风轮轴承，或者风轮不平衡 —— 灰在叶片上积得一边多一边少，整个圆筒就开始震。",
          "室外机这一头，比原来更响的嗡嗡，通常表示压缩机比它该有的更吃力：散热器脏、冷媒不足、或电容衰弱。这个值得认真查一次，而不是换一块脚垫。",
        ],
      },
      {
        heading: "三、咕噜、嘶嘶、滴流",
        paragraphs: [
          "刚开机一点嘶声是正常的 —— 冷媒经过节流装置。持续的滴流或咕噜是水，而水在它不该走的地方流动，说明排水半堵、或水盘排不出去。",
          "如果咕噜来自室外机、同时制冷又弱，那可能是冷媒 —— 那是漏，不是噪音问题。",
        ],
      },
      {
        heading: "四、咔一声、静了、又咔一声",
        paragraphs: [
          "那是压缩机在尝试启动、又因过载掉下来。常见原因：电容衰弱、电压偏低、或压缩机正在坏。别一直按复位；每一次尝试都在磨绕组。",
          "变频机上，咔一声之后跟着故障码和闪灯 —— 那是主板在说话。打电话之前，先把码记下来。",
        ],
      },
      {
        heading: "五、时有时无的咯吱和轻响",
        paragraphs: [
          "热胀冷缩：盘管热了冷了，塑料件跟着胀缩。正常，某些机型更明显，开机或关机后的头几分钟最厉害。",
          "如果是跟着风扇转速重复的「嗒」—— 那是实体接触：叶片碰到了壳，或者线碰到了风叶。那要拆开看，不能等。",
        ],
      },
      {
        heading: "六、摩擦声或研碎声",
        paragraphs: [
          "有东西碰到了不该碰的东西，或者一个轴承已经干磨。停用：研磨声通常代表金属磨金属，继续用会把「换个轴承」变成「换个马达」。",
        ],
      },
      {
        heading: "七、邻居投诉的那种声音",
        paragraphs: [
          "室外机本来就有声音；坏掉的机器声音不一样。压缩机变得又响又烫、风叶缺了一角、支架锈穿 —— 这三样都要处理，而其中两样是安全问题，不是舒适问题。",
          "脚上的橡胶垫和刚性的支架，能削掉沿墙传播的低频嗡嗡。那属于安装，值得第一次就做对。",
        ],
      },
    ],
  },
  related: {
    services: ["repair", "servicing"],
    problems: ["noisy", "switchingOff"],
  },
};

export default post;
