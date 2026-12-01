import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-remote-guide",
  categoryKey: "guides",
  category: { en: "Guides", ms: "Panduan", zh: "指南" },
  title: {
    en: "Every button on an air-cond remote, and the four that matter",
    ms: "Setiap butang pada remote aircond, dan empat yang penting",
    zh: "冷气遥控器上的每个按键，以及真正重要的那四个",
  },
  excerpt: {
    en: "Most remotes have twenty buttons and you need four. What cool, dry, fan and auto actually do, when dry mode helps, and why the timer saves more than the temperature setting.",
    ms: "Kebanyakan remote ada dua puluh butang dan anda perlukan empat. Apa sebenarnya cool, dry, fan dan auto buat, bila mod dry membantu, dan kenapa pemasa menjimatkan lebih daripada tetapan suhu.",
    zh: "多数遥控器有二十个键，您只需要四个。制冷、除湿、送风、自动各在做什么，除湿什么时候有用，以及为什么定时比调温度更省。",
  },
  date: "2026-11-30",
  readingMinutes: 6,
  image: {
    src: "/blog/aircond-remote-guide.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A white air-cond remote control held over a table with its buttons visible",
      ms: "Remote aircond putih dipegang di atas meja dengan butangnya kelihatan",
      zh: "白色冷气遥控器举在桌面上方，按键清晰可见",
    },
  },
  body: {
    en: [
      {
        heading: "The four modes, in plain language",
        paragraphs: [
          "Cool is the one you use. The compressor runs, the fan blows cold air, and the unit holds the setpoint you chose.",
          "Dry runs the compressor too, but slowly, with the fan kept low, to pull moisture out of the air with as little cooling as possible. The room ends up slightly cooler and noticeably less sticky.",
          "Fan moves air without the compressor. It costs a fraction of cooling and does not lower temperature or humidity — but in a room that is already comfortable, it is often all you need.",
          "Auto lets the unit decide between cooling and fanning based on how far the room is from the setpoint. It is fine, but it hides what the machine is doing, and on some models it settles at a setpoint you did not choose.",
        ],
      },
      {
        heading: "The buttons worth knowing",
        paragraphs: [
          "Temperature up and down — set it to 24 °C and leave it. Every degree lower keeps the compressor running longer for a comfort difference most people cannot feel.",
          "Fan speed — on a humid Malaysian evening, a higher fan speed at 25 °C often feels better than a low fan speed at 22 °C, and costs less.",
          "Swing — vertical swing distributes air around the room; set it to stop where it points at a person is the most common fix for \"my air-cond makes me sick\" complaints.",
          "Sleep — raises the setpoint gradually overnight and lowers the fan. It exists because your body's temperature falls while you sleep; a room held at 22 °C all night is colder than you need at 4 am.",
        ],
      },
      {
        heading: "Dry mode: useful, misunderstood",
        paragraphs: [
          "Dry mode is genuinely useful in the rainy season, in a bedroom that smells musty, or when the air is cold enough already but the room feels clammy. Run it for a few hours with the door closed and the difference is obvious.",
          "It is not a substitute for a whole-house dehumidifier, and it is not a fix for a wet wall or a leaking roof. If the room is damp because water is coming in, dry mode will run all day and the wall will still be wet.",
        ],
      },
      {
        heading: "Timer first, temperature second",
        paragraphs: [
          "The single biggest saving available on the remote is the timer, not the setpoint. Cooling a room from 6 pm for a family that arrives at 8 pm is two hours of paid comfort that nobody used.",
          "The pattern that works for most households: start an hour before bed, set 24–25 °C with sleep mode on, and let the timer switch it off in the early morning if the room holds its temperature.",
        ],
      },
      {
        heading: "Features you will probably never need",
        paragraphs: [
          "Turbo or powerful mode runs the compressor flat out for a short period to cool the room fast. It is useful exactly once — when you come home to a 34 °C room — and then it is just a button.",
          "Ioniser, plasma and \"purifying\" functions are secondary to the filter and to a clean coil. They cannot compensate for a blower wheel that has never been washed.",
          "\"Self-clean\" runs the fan after shutdown to dry the coil. It helps a little. It does not replace a chemical wash, and it does not clean the drain pan where the smell actually lives.",
        ],
      },
      {
        heading: "When the remote stops working",
        paragraphs: [
          "Check the batteries first, then whether the remote's display lights when you press a key. If it lights but nothing happens, point it at the indoor unit's receiver and watch for a beep — some receivers are hidden behind the louvre and a bad angle is enough to miss.",
          "If a second remote or a phone camera test (the IR LED shows as a purple dot) proves the remote is transmitting, the fault is the receiver board in the unit. That is a repair, not a remote problem.",
        ],
      },
    ],
    ms: [
      {
        heading: "Empat mod, dalam bahasa mudah",
        paragraphs: [
          "Cool ialah yang anda gunakan. Kompressor berjalan, kipas menghembus udara sejuk, dan unit mengekalkan setpoint yang anda pilih.",
          "Dry juga menjalankan kompressor, tetapi perlahan, dengan kipas dikekalkan rendah, untuk menarik kelembapan keluar dari udara dengan penyejukan minimum. Bilik menjadi sedikit lebih sejuk dan jelas kurang melekit.",
          "Fan menggerakkan udara tanpa kompressor. Ia berharga sebahagian kecil daripada penyejukan dan tidak menurunkan suhu atau kelembapan — tetapi dalam bilik yang sudah selesa, selalunya itu sahaja yang anda perlukan.",
          "Auto membiarkan unit memilih antara menyejukkan dan mengipas berdasarkan jarak bilik dari setpoint. Ia memadai, tetapi ia menyembunyikan apa yang mesin lakukan, dan pada sesetengah model ia menetap pada setpoint yang anda tidak pilih.",
        ],
      },
      {
        heading: "Butang yang wajar diketahui",
        paragraphs: [
          "Suhu naik dan turun — tetapkan 24 °C dan biarkan. Setiap darjah lebih rendah memanjangkan masa kompressor berjalan untuk perbezaan keselesaan yang kebanyakan orang tidak dapat rasa.",
          "Kelajuan kipas — pada petang Malaysia yang lembap, kelajuan kipas lebih tinggi pada 25 °C selalunya terasa lebih baik daripada kipas perlahan pada 22 °C, dan lebih murah.",
          "Swing — swing menegak mengagihkan udara ke seluruh bilik; menghentikannya pada arah yang menuju seseorang ialah pembetulan paling biasa untuk aduan \"aircond buat saya sakit\".",
          "Sleep — menaikkan setpoint secara beransur-ansur sepanjang malam dan merendahkan kipas. Ia wujud kerana suhu badan anda menurun semasa tidur; bilik yang dikekalkan 22 °C sepanjang malam lebih sejuk daripada yang anda perlukan pada pukul 4 pagi.",
        ],
      },
      {
        heading: "Mod dry: berguna, sering disalah faham",
        paragraphs: [
          "Mod dry benar-benar berguna pada musim hujan, di bilik tidur yang berbau hapak, atau apabila udara sudah cukup sejuk tetapi bilik terasa lembap. Jalankan beberapa jam dengan pintu tertutup dan perbezaannya jelas.",
          "Ia bukan pengganti penyahlembap seluruh rumah, dan bukan penyelesaian untuk dinding basah atau bumbung bocor. Jika bilik lembap kerana air masuk, mod dry akan berjalan sepanjang hari dan dinding tetap basah.",
        ],
      },
      {
        heading: "Pemasa dahulu, suhu kemudian",
        paragraphs: [
          "Penjimatan terbesar yang ada pada remote ialah pemasa, bukan setpoint. Menyejukkan bilik dari pukul 6 petang untuk keluarga yang tiba pukul 8 malam ialah dua jam keselesaan berbayar yang tiada siapa gunakan.",
          "Corak yang berkesan untuk kebanyakan isi rumah: mula sejam sebelum tidur, tetapkan 24–25 °C dengan mod sleep, dan biarkan pemasa mematikannya pada awal pagi jika bilik mengekalkan suhunya.",
        ],
      },
      {
        heading: "Ciri yang mungkin anda tidak perlukan",
        paragraphs: [
          "Mod turbo atau powerful menjalankan kompressor pada kadar penuh untuk tempoh singkat bagi menyejukkan bilik dengan cepat. Ia berguna tepat sekali — ketika anda pulang ke bilik 34 °C — dan selepas itu ia hanya sebutang.",
          "Fungsi ioniser, plasma dan \"penulenan\" adalah sekunder kepada penapis dan gegelung yang bersih. Ia tidak boleh menggantikan roda blower yang tidak pernah dicuci.",
          "\"Self-clean\" menjalankan kipas selepas dimatikan untuk mengeringkan gegelung. Ia membantu sedikit. Ia tidak menggantikan cucian kimia, dan ia tidak mencuci dulang takungan tempat bau itu sebenarnya tinggal.",
        ],
      },
      {
        heading: "Apabila remote berhenti berfungsi",
        paragraphs: [
          "Periksa bateri dahulu, kemudian sama ada paparan remote menyala apabila anda tekan butang. Jika ia menyala tetapi tiada apa berlaku, halakan ke penerima unit dalaman dan perhatikan bunyi bip — sesetengah penerima tersembunyi di sebalik louvre dan sudut yang salah sudah cukup untuk terlepas.",
          "Jika remote kedua atau ujian kamera telefon (LED IR kelihatan sebagai titik ungu) membuktikan remote menghantar, kerosakan ada pada papan penerima dalam unit. Itu pembaikan, bukan masalah remote.",
        ],
      },
    ],
    zh: [
      {
        heading: "四种模式，用白话讲",
        paragraphs: [
          "制冷，就是您常用的那个。压缩机跑、吹冷风、维持您设定的温度。",
          "除湿也开压缩机，但开得慢、风量压得低，用最少的冷量把空气里的水抽走。房间会凉一点点，黏腻感明显少了。",
          "送风只搬空气，压缩机不跑。电费只是制冷的一小部分，它不降温度也不降湿度 —— 但房间本来就舒服时，往往这样就够了。",
          "自动让机器自己决定制冷还是送风。能用，但它藏起了机器在做什么；有些机型还会自己停在一个您没选过的温度上。",
        ],
      },
      {
        heading: "值得认识的几个键",
        paragraphs: [
          "温度上下键 —— 设 24 °C，然后别动。每低一度，压缩机就多跑一段，换来的舒适差，多数人根本感觉不到。",
          "风速 —— 马来西亚潮湿的傍晚，25 °C 大风速往往比 22 °C 小风速更舒服，而且更便宜。",
          "摆风 —— 上下摆风把冷气送到全屋；把它停在「不吹人」的角度，是「冷气吹得我难受」这类抱怨最常见的解法。",
          "睡眠 —— 夜里慢慢把温度往上抬、风量往下压。它存在的理由是：人睡着后体温会降，整夜锁在 22 °C，到凌晨四点就比您需要的更冷。",
        ],
      },
      {
        heading: "除湿模式：有用，但常被误会",
        paragraphs: [
          "雨季、有霉味的卧室、或者空气已经够凉但房间黏黏的时候，除湿是真的有用。关上门开几个小时，差别很明显。",
          "它不是全屋除湿机的替代品，也不是墙面渗水或屋顶漏水的解法。如果房间湿是因为水在进来，除湿开一整天，墙还是湿的。",
        ],
      },
      {
        heading: "先改定时，再改温度",
        paragraphs: [
          "遥控器上最大的一笔节省是定时，不是温度。家人八点才到家，却从六点开始吹 —— 那是两小时没人用、却付了钱的舒适。",
          "多数住家有效的模式：睡前一小时开机，24–25 °C 加睡眠模式，若房间能保温，让定时在清晨关掉。",
        ],
      },
      {
        heading: "您大概用不到的功能",
        paragraphs: [
          "强力/急速模式是让压缩机短时间满负荷，快速降温。它真正有用的只有一种场合 —— 回家时房间 34 °C —— 之后它就只是个按键。",
          "负离子、等离子、「净化」这些，重要性远不如滤网和一个干净的盘管。它们补不了一直没洗过的风轮。",
          "「自清洁」是关机后让风扇继续吹干盘管。有点用。它替代不了化学清洗，也不会洗到真正藏味道的接水盘。",
        ],
      },
      {
        heading: "遥控器失灵时",
        paragraphs: [
          "先换电池，再看按键时屏幕亮不亮。亮着但没反应，就把遥控器对准室内机的接收窗，听有没有「哔」—— 有些接收窗藏在导风板后面，角度不对就收不到。",
          "如果第二个遥控器、或用手机摄像头测（红外灯会显示成一个紫点）证明遥控器在发信号，那问题在机器里的接收板。那是维修，不是遥控器的问题。",
        ],
      },
    ],
  },
  related: {
    services: ["servicing", "repair"],
    problems: ["remote", "notTurningOn"],
  },
};

export default post;
