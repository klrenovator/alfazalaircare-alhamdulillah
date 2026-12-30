import type { BlogPost } from "@/lib/content/types";

/**
 * Energy guide — the water-drop button.
 *
 * Dry mode is mistranslated in half the manuals and misunderstood in most
 * bedrooms. This explains what the mode does to fan, coil and setpoint, when it
 * is the right tool in Malaysian humidity, and when it just undercools a room.
 */
const post: BlogPost = {
  slug: "dry-mode-aircond-humidity",
  categoryKey: "energy",
  category: { en: "Energy", ms: "Tenaga", zh: "能耗" },
  title: {
    en: "Dry mode in Malaysian humidity: what the water-drop button really does",
    ms: "Mod kering dalam kelembapan Malaysia: apa sebenarnya butang titisan air lakukan",
    zh: "马来西亚湿度下的除湿模式：那个水滴键到底在做什么",
  },
  excerpt: {
    en: "Dry mode makes the coil colder and the fan quieter so more water comes out of the air and less heat leaves the room. That is why 26 °C in dry mode can feel colder than 24 °C in cool — and why it undercools a hot afternoon.",
    ms: "Mod kering menjadikan gegelung lebih sejuk dan kipas lebih senyap supaya lebih banyak air keluar dari udara dan kurang haba meninggalkan bilik. Sebab itulah 26 °C dalam mod kering boleh terasa lebih sejuk daripada 24 °C dalam mod sejuk — dan sebabnya ia kurang menyejukkan pada petang panas.",
    zh: "除湿模式让盘管更冷、风速更低，于是从空气里拿出更多的水、房间里的热出去得更少。这就是为什么除湿 26 °C 可能比制冷 24 °C 更凉 —— 也是为什么它在闷热的下午会「不够冷」。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/dry-mode-aircond-humidity.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Rain running down a window and mist on the glass in a Malaysian apartment, with a wall-mounted air-conditioner running in the background",
      ms: "Hujan mengalir di tingkap dan kabus pada kaca di apartmen Malaysia, dengan penghawa dingin dinding beroperasi di latar belakang",
      zh: "马来西亚公寓里雨水顺着窗户流下、玻璃起雾，背景是一台正在运转的壁挂空调",
    },
  },
  body: {
    en: [
      {
        heading: "It is not a fan, and it is not a dehumidifier",
        paragraphs: [
          "The water-drop icon on a Malaysian remote is dry mode, and it is not a separate appliance inside the unit. There is no desiccant wheel and no second coil. Dry mode is cool mode with the machine's behaviour changed: the fan runs low, the compressor keeps the coil cold, and the setpoint is held close to the room so that very little sensible cooling happens.",
          "The result is that most of the work goes into condensing water rather than lowering the thermometer. Water comes out of the drain, the air gets drier, and the temperature barely moves.",
          "That is a feature, not a limitation. In a room at 27 °C and 80 % humidity, removing the moisture is most of what makes the room comfortable. It is also why a dry-mode room can feel cold at a number that would feel stuffy in cool mode.",
        ],
      },
      {
        heading: "What changes inside the machine",
        paragraphs: [
          "The fan drops to its lowest speed. Less room air crosses the coil per minute, so the coil runs colder and sits further below the dew point — which is exactly the condition for condensing the most water.",
          "The compressor cycles or modulates to hold that cold coil without driving the room temperature far down. On many units the setpoint in dry mode is not adjustable at all, or adjusts within a narrow band, because the mode's purpose is moisture rather than temperature.",
          "The louvre usually stops swinging, so the dry air is delivered in one direction. And the unit is quiet — quieter than cool mode at the same setting, which is why people leave it on overnight and then wonder why the room is 26 °C in the morning.",
        ],
        table: {
          head: ["Mode", "What the machine does", "Best for", "What it is not"],
          rows: [
            ["Cool", "Fan at the speed you chose; compressor to setpoint", "A hot room that needs the temperature down", "Not a dehumidifier — but it dehumidifies as it cools"],
            ["Dry", "Fan at minimum, coil held cold, small temperature drop", "Humid, musty rooms; rainy season; a cool but clammy bedroom", "Not a substitute for cooling a hot afternoon"],
            ["Fan only", "No compressor; air movement only", "Air movement when the room is already cool", "Removes no moisture and no heat"],
            ["Auto", "Chooses between cool and dry by the gap to setpoint", "Everyday use when you do not want to think", "Not predictable enough for a laundry or a store room"],
          ],
        },
      },
      {
        heading: "When dry mode is the right tool",
        paragraphs: [
          "In the wet season, when the room is cool but everything feels damp — towels that never dry, a bed that feels clammy, a wardrobe that smells of the wall behind it. The air is already at a comfortable temperature and what it needs is water removal, not more cold.",
          "In a store room, a utility room or a closed-up spare bedroom that is only used occasionally. Running dry mode for an hour a day keeps mould from getting a foothold in a room nobody is ventilating, and it costs less than cooling the whole room to 22 °C to achieve the same dryness.",
          "After a leak has been fixed and the room has been dried with towels — before the furniture goes back, a few hours of dry mode pulls the residual moisture out of the air rather than letting it settle into fabric and plaster.",
        ],
      },
      {
        heading: "When it is the wrong tool",
        paragraphs: [
          "On a hot afternoon with sun on the wall, dry mode will not cool the room. The fan is at minimum, the temperature drop is small, and the room will sit at 28 °C while the machine works hard at the wrong task. Use cool mode; the moisture comes out anyway as a by-product.",
          "In a room with restricted airflow — a matted filter, furniture against the return, a dirty coil — dry mode is the mode most likely to ice the coil, because the coil is deliberately running colder than usual on less air. Ice on the indoor coil is the machine telling you it cannot do this until it can breathe.",
          "On an older non-inverter unit whose dry mode has no temperature control at all, an overnight run can take a bedroom well below what you wanted, and the compressor cycles hard in the morning to recover. If the remote allows a setpoint in dry mode, use it; if it does not, do not leave it on all night in a small room.",
        ],
      },
      {
        heading: "Does it save electricity?",
        paragraphs: [
          "Not by itself. Removing water takes energy — the coil has to be cold, and that means the compressor is running. What dry mode can do is let you be comfortable at a higher number, and every degree of setpoint is worth more than any mode button on the remote.",
          "The honest comparison is not \"dry versus cool\" but \"dry at 26 versus cool at 22\". The first uses less, because the compressor has less temperature to chase, and it feels better, because the moisture is going somewhere. Between those two, dry wins.",
          "Where it loses is the room that genuinely needs cooling: dry mode there runs the compressor for hours without reaching a temperature the occupant will accept, and then the occupant turns cool mode on as well. That is the most expensive sequence available.",
        ],
      },
      {
        heading: "How to check your unit's version of it",
        paragraphs: [
          "Set dry mode and watch the remote: if the temperature number can be changed, the unit is controlling the room; if it cannot, the unit is running a fixed dehumidifying cycle and you should treat it as a timer, not a thermostat.",
          "Then listen. Dry mode should sound quieter than cool mode at the same setting. A dry-mode unit that sounds the same as cool mode is probably not dropping the fan, and the coil will not be running cold enough to condense much — a mode that exists on the label and not in the machine.",
          "And check the drain is running. A dry-mode room that feels no drier after an hour is either a blocked drain, a matted coil, or a mode button that does nothing at all — and the first two are serviced from RM 120.",
        ],
      },
    ],
    ms: [
      {
        heading: "Ia bukan kipas, dan bukan penyahlembap",
        paragraphs: [
          "Ikon titisan air pada alat kawalan Malaysia ialah mod kering, dan ia bukan alat berasingan di dalam unit. Tiada roda pengering dan tiada gegelung kedua. Mod kering ialah mod sejuk dengan tingkah laku mesin diubah: kipas berjalan perlahan, kompressor mengekalkan gegelung sejuk, dan titik set dipegang hampir dengan suhu bilik supaya sangat sedikit penyejukan sensible berlaku.",
          "Hasilnya, sebahagian besar kerja pergi kepada mengkondensasi air dan bukan menurunkan termometer. Air keluar dari saliran, udara menjadi lebih kering, dan suhu hampir tidak berubah.",
          "Itu ciri, bukan kekurangan. Dalam bilik 27 °C dan 80 % kelembapan, membuang kelembapan ialah sebahagian besar yang menjadikan bilik selesa. Ia juga sebabnya bilik mod kering boleh terasa sejuk pada angka yang akan terasa hapak dalam mod sejuk.",
        ],
      },
      {
        heading: "Apa yang berubah di dalam mesin",
        paragraphs: [
          "Kipas turun ke kelajuan paling rendah. Kurang udara bilik merentasi gegelung setiap minit, jadi gegelung berjalan lebih sejuk dan berada lebih jauh di bawah takat embun — iaitu tepat keadaan untuk mengkondensasi air paling banyak.",
          "Kompressor berputar atau bermodulasi untuk mengekalkan gegelung sejuk itu tanpa menolak suhu bilik jauh ke bawah. Pada banyak unit, titik set dalam mod kering langsung tidak boleh dilaraskan, atau dilaraskan dalam jalur sempit, kerana tujuan mod ini ialah kelembapan dan bukan suhu.",
          "Louvre biasanya berhenti berayun, jadi udara kering dihantar dalam satu arah. Dan unit menjadi senyap — lebih senyap daripada mod sejuk pada tetapan yang sama, sebab itulah orang membiarkannya menyala semalaman dan kemudian tertanya-tanya mengapa bilik 26 °C pada waktu pagi.",
        ],
        table: {
          head: ["Mod", "Apa mesin lakukan", "Terbaik untuk", "Apa ia bukan"],
          rows: [
            ["Sejuk", "Kipas pada kelajuan pilihan anda; kompressor ke titik set", "Bilik panas yang perlukan suhu diturunkan", "Bukan penyahlembap — tetapi ia menyahlembap semasa menyejukkan"],
            ["Kering", "Kipas minimum, gegelung dikekalkan sejuk, penurunan suhu kecil", "Bilik lembap dan hapak; musim hujan; bilik tidur sejuk tetapi melekit", "Bukan pengganti penyejukan pada petang panas"],
            ["Kipas sahaja", "Tiada kompressor; pergerakan udara sahaja", "Pergerakan udara apabila bilik sudah sejuk", "Tidak membuang kelembapan dan tidak membuang haba"],
            ["Auto", "Memilih antara sejuk dan kering mengikut jurang ke titik set", "Penggunaan harian apabila anda tidak mahu berfikir", "Tidak cukup boleh dijangka untuk bilik cucian atau stor"],
          ],
        },
      },
      {
        heading: "Bila mod kering ialah alat yang betul",
        paragraphs: [
          "Pada musim hujan, apabila bilik sejuk tetapi semuanya terasa lembap — tuala yang tidak kering, katil yang terasa melekit, almari yang berbau dinding di belakangnya. Udara sudah pada suhu selesa dan apa yang diperlukannya ialah penyingkiran air, bukan lebih banyak sejuk.",
          "Di bilik stor, bilik utiliti atau bilik tetamu tertutup yang hanya digunakan sekali-sekala. Menjalankan mod kering sejam sehari menghalang kulat mendapat pijakan di bilik yang tiada siapa mengudarakan, dan ia lebih murah daripada menyejukkan seluruh bilik ke 22 °C untuk mencapai kekeringan yang sama.",
          "Selepas kebocoran dibaiki dan bilik dikeringkan dengan tuala — sebelum perabot dikembalikan, beberapa jam mod kering menarik kelembapan sisa keluar dari udara dan bukan membiarkannya mendap ke kain dan plaster.",
        ],
      },
      {
        heading: "Bila ia alat yang salah",
        paragraphs: [
          "Pada petang panas dengan matahari pada dinding, mod kering tidak akan menyejukkan bilik. Kipas pada minimum, penurunan suhu kecil, dan bilik akan duduk pada 28 °C sementara mesin bekerja keras pada tugas yang salah. Guna mod sejuk; kelembapan tetap keluar sebagai hasil sampingan.",
          "Di bilik dengan aliran udara terhad — penapis berlapis, perabot menghalang aliran kembali, gegelung kotor — mod kering ialah mod paling cenderung membekukan gegelung, kerana gegelung sengaja berjalan lebih sejuk daripada biasa dengan udara lebih sedikit. Ais pada gegelung dalaman ialah mesin memberitahu anda ia tidak boleh melakukan ini sehingga ia boleh bernafas.",
          "Pada unit lama bukan inverter yang mod keringnya langsung tiada kawalan suhu, semalaman beroperasi boleh membawa bilik tidur jauh di bawah apa yang anda mahu, dan kompressor berputar kuat pada waktu pagi untuk pulih. Jika alat kawalan membenarkan titik set dalam mod kering, gunakannya; jika tidak, jangan biarkannya menyala sepanjang malam di bilik kecil.",
        ],
      },
      {
        heading: "Adakah ia menjimatkan elektrik?",
        paragraphs: [
          "Bukan dengan sendirinya. Membuang air memerlukan tenaga — gegelung mesti sejuk, dan itu bermakna kompressor berjalan. Apa yang mod kering boleh lakukan ialah membolehkan anda selesa pada angka lebih tinggi, dan setiap darjah titik set bernilai lebih daripada mana-mana butang mod pada alat kawalan.",
          "Perbandingan jujurnya bukan \"kering lawan sejuk\" tetapi \"kering pada 26 lawan sejuk pada 22\". Yang pertama menggunakan kurang, kerana kompressor ada kurang suhu untuk dikejar, dan ia terasa lebih baik, kerana kelembapan pergi ke suatu tempat. Antara dua itu, kering menang.",
          "Di mana ia kalah ialah bilik yang benar-benar perlukan penyejukan: mod kering di situ menjalankan kompressor berjam-jam tanpa mencapai suhu yang boleh diterima penghuni, dan kemudian penghuni menghidupkan mod sejuk juga. Itulah urutan paling mahal yang ada.",
        ],
      },
      {
        heading: "Cara memeriksa versi unit anda",
        paragraphs: [
          "Tetapkan mod kering dan perhatikan alat kawalan: jika angka suhu boleh diubah, unit mengawal bilik; jika tidak, unit menjalankan kitaran penyahlembapan tetap dan anda patut menganggapnya sebagai pemasa, bukan termostat.",
          "Kemudian dengar. Mod kering sepatutnya kedengaran lebih senyap daripada mod sejuk pada tetapan yang sama. Unit mod kering yang kedengaran sama dengan mod sejuk mungkin tidak menurunkan kipas, dan gegelung tidak akan cukup sejuk untuk mengkondensasi banyak — mod yang ada pada label dan bukan pada mesin.",
          "Dan periksa saliran berjalan. Bilik mod kering yang tidak terasa lebih kering selepas sejam sama ada salirannya tersumbat, gegelungnya berlapis, atau butang mod yang tidak melakukan apa-apa — dan dua yang pertama diservis dari RM 120.",
        ],
      },
    ],
    zh: [
      {
        heading: "它不是风扇，也不是除湿机",
        paragraphs: [
          "马来西亚遥控器上那个水滴图标就是除湿模式，它不是机器里另装的一台设备。没有干燥轮，也没有第二个盘管。除湿就是制冷，只是机器行为变了：风速压到最低，压缩机把盘管维持得很冷，设定值贴着室温，于是「显热」降温几乎不发生。",
          "结果是大部分功夫用来凝水，不是降温度计。水从排水管出去，空气变干，室温几乎没动。",
          "这是特性，不是缺陷。27 °C、80% 湿度的房间，把水分拿掉就是舒服的大部分；这也是为什么除湿模式下一个「会闷」的数字，在这里反而觉得凉。",
        ],
      },
      {
        heading: "机器里变了什么",
        paragraphs: [
          "风速降到最低档。每分钟穿过盘管的室内空气更少，盘管就更冷、离露点更远 —— 这正是凝出最多水的条件。",
          "压缩机间歇或调节运行，把盘管维持在那个冷度，同时不把室温推得太低。很多机器除湿模式的设定值根本不可调，或只在很窄的范围内可调，因为这个模式要的是湿气，不是温度。",
          "导风板通常停止摆动，干风朝一个方向送。机器也安静 —— 比同档制冷更安静，所以人们开着过夜，第二天早上才奇怪房间怎么是 26 °C。",
        ],
        table: {
          head: ["模式", "机器在做什么", "适合", "它不是什么"],
          rows: [
            ["制冷", "风速按您选的档位；压缩机追设定值", "需要把温度降下来的热房间", "不是除湿机 —— 但它在降温的同时也在除湿"],
            ["除湿", "风速最低、盘管维持低温、温降很小", "潮湿发闷的房间、雨季、凉但黏的卧室", "不是闷热下午的降温替代品"],
            ["送风", "压缩机不工作，只有空气流动", "房间本来就凉、只需要空气动起来", "既不去湿也不降温"],
            ["自动", "按与设定值的差距在制冷和除湿之间切换", "不想操心的日常使用", "不够可预测，不适合洗衣房或储藏间"],
          ],
        },
      },
      {
        heading: "什么时候除湿是对的",
        paragraphs: [
          "雨季里，房间是凉的，但什么都潮 —— 毛巾不干、床单发黏、衣柜有墙的味道。空气温度已经舒服了，它要的是把水拿掉，不是再多一点冷。",
          "储藏间、杂物间，或者一年只用几次的客房。每天开一小时除湿，能让没人通风的房间长不出霉，也比把整间房压到 22 °C 来达到同样干燥更省钱。",
          "漏水修好、用毛巾吸过水之后 —— 家具搬回去之前，开几小时除湿，把残余水分从空气里抽走，而不是让它沉进布料和批灰里。",
        ],
      },
      {
        heading: "什么时候它是错的工具",
        paragraphs: [
          "闷热的下午、太阳晒在墙上，除湿降不了温。风速最低、温降很小，机器在干一件错的事，房间稳在 28 °C。用制冷；水分本来就会作为副产物出来。",
          "风量受限的房间 —— 滤网结毡、家具挡住回风、盘管脏 —— 除湿是最容易让盘管结冰的模式，因为它故意用更少的风把盘管跑得更冷。室内盘管结冰，是机器在说：在能呼吸之前，这件事它做不到。",
          "老式定频机，除湿模式完全没有温度控制，开一整夜能把卧室压到低于您想要的温度，早上压缩机再猛跑一场补回来。遥控器允许在除湿下调温度的，就设一个；不允许的，别在小房间里开整夜。",
        ],
      },
      {
        heading: "省电吗？",
        paragraphs: [
          "本身不省。把水拿掉是要花电的 —— 盘管必须冷，意味着压缩机在转。除湿能做的，是让您在一个更高的数字上就舒服；而设定值每升高一度，比遥控器上任何一个模式键都值钱。",
          "诚实的比较不是「除湿对制冷」，是「除湿 26 对制冷 22」。前者用电更少，因为压缩机要追的温差更小；体感还更好，因为水分确实被拿走了。这两者之间，除湿赢。",
          "它输的地方，是真正需要降温的房间：除湿在那儿让压缩机转了几个钟头也到不了住户能接受的温度，然后住户再把制冷打开。这是最贵的一种顺序。",
        ],
      },
      {
        heading: "怎么验您家这台是哪种",
        paragraphs: [
          "切到除湿，看遥控器：温度数字能改，说明机器在控温；改不了，说明它在跑一个固定的除湿循环，那就把它当定时器用，别当恒温器。",
          "再听。除湿应该比同档制冷安静。除湿和制冷听起来一模一样，多半是风速没降下来，盘管不够冷，凝不出多少水 —— 那是标签上有、机器里没有的模式。",
          "再看排水有没有在走。开一小时还觉得不干，要么排水堵了、要么盘管结毡了、要么那个键什么都不做 —— 前两样从 RM 120 起就能处理。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Should I use dry mode every night?",
        answer:
          "If the room is cool but damp, yes — it is the mode for that. If you need the temperature down, cool mode does it and dehumidifies as a by-product. Running dry mode in a hot room all night just leaves you at 28 °C in the morning.",
      },
      {
        question: "Does dry mode use less electricity than cool mode?",
        answer:
          "Not at the same setpoint — removing water costs energy. It uses less than cool mode at a much lower setpoint, which is the honest comparison: dry at 26 against cool at 22. Every degree you raise the number saves more than any mode choice.",
      },
      {
        question: "Why does my unit ice up in dry mode?",
        answer:
          "Because dry mode deliberately runs the coil colder on less airflow, so any restriction — a matted filter, a dirty coil, furniture against the return — pushes it below freezing. Ice means clean it and check the airflow before using the mode again.",
      },
      {
        question: "Is dry mode the same as a dehumidifier?",
        answer:
          "No. A dehumidifier has its own fan and coil and adds heat back to the room; dry mode is your air-cond cooling very gently. It removes less water per hour than a dedicated dehumidifier, but it does it with a machine you already own.",
      },
      {
        question: "My remote has no temperature setting in dry mode. Is it broken?",
        answer:
          "No — many units run dry mode as a fixed cycle with no room control, which is why it can overcool a small bedroom overnight. Treat it as a timer: an hour or two, then back to cool mode at a sensible setpoint.",
      },
    ],
    ms: [
      {
        question: "Patutkah saya guna mod kering setiap malam?",
        answer:
          "Jika bilik sejuk tetapi lembap, ya — itulah modnya. Jika anda perlukan suhu diturunkan, mod sejuk melakukannya dan menyahlembap sebagai hasil sampingan. Menjalankan mod kering di bilik panas sepanjang malam hanya meninggalkan anda pada 28 °C pada waktu pagi.",
      },
      {
        question: "Adakah mod kering menggunakan kurang elektrik daripada mod sejuk?",
        answer:
          "Bukan pada titik set yang sama — membuang air memerlukan tenaga. Ia menggunakan kurang daripada mod sejuk pada titik set jauh lebih rendah, iaitu perbandingan jujurnya: kering pada 26 berbanding sejuk pada 22. Setiap darjah yang anda naikkan menjimatkan lebih daripada mana-mana pilihan mod.",
      },
      {
        question: "Mengapa unit saya berais dalam mod kering?",
        answer:
          "Kerana mod kering sengaja menjalankan gegelung lebih sejuk dengan aliran udara lebih sedikit, jadi apa-apa sekatan — penapis berlapis, gegelung kotor, perabot menghalang aliran kembali — menolaknya di bawah takat beku. Ais bermakna cuci dan periksa aliran udara sebelum menggunakan mod itu lagi.",
      },
      {
        question: "Adakah mod kering sama dengan penyahlembap?",
        answer:
          "Tidak. Penyahlembap mempunyai kipas dan gegelung sendiri dan menambah haba semula ke bilik; mod kering ialah aircond anda menyejukkan dengan sangat lembut. Ia membuang kurang air sejam daripada penyahlembap khusus, tetapi ia melakukannya dengan mesin yang anda sudah ada.",
      },
      {
        question: "Alat kawalan saya tiada tetapan suhu dalam mod kering. Adakah ia rosak?",
        answer:
          "Tidak — banyak unit menjalankan mod kering sebagai kitaran tetap tanpa kawalan bilik, sebab itulah ia boleh menyejukkan berlebihan bilik tidur kecil semalaman. Anggapnya sebagai pemasa: sejam atau dua, kemudian kembali ke mod sejuk pada titik set yang wajar.",
      },
    ],
    zh: [
      {
        question: "每晚都开除湿可以吗？",
        answer:
          "房间凉但潮，可以 —— 那正是它的用途。需要把温度降下来，制冷会做这件事，除湿是附带的。热房间里开一夜除湿，早上只会在 28 °C 里醒来。",
      },
      {
        question: "除湿比制冷省电吗？",
        answer:
          "同样的设定温度下不省 —— 拿掉水是要花电的。它比低得多的设定温度下的制冷省，这才是诚实的比较：除湿 26 对制冷 22。把数字往上调一度，比选哪个模式更省钱。",
      },
      {
        question: "为什么开除湿会结冰？",
        answer:
          "因为除湿故意用更少的风把盘管跑得更冷，任何限制 —— 滤网结毡、盘管脏、家具挡住回风 —— 都会把它压到冰点以下。结冰就是该洗、该查风量，再谈这个模式。",
      },
      {
        question: "除湿模式和除湿机一样吗？",
        answer:
          "不一样。除湿机有自己的风扇和盘管，还会把热加回房间；除湿模式是您的空调在很轻地制冷。它每小时拿掉的水比专用除湿机少，但用的是您已经有的机器。",
      },
      {
        question: "遥控器在除湿下调不了温度，是坏了吗？",
        answer:
          "不是 —— 很多机器的除湿就是一个固定循环，没有房间控制，所以才会在小卧室里一夜过冷。把它当定时器用：开一两个小时，然后回到合理的制冷设定。",
      },
    ],
  },
  related: {
    services: ["servicing", "chemicalWash"],
    problems: ["badSmell", "mouldInUnit"],
    posts: ["aircond-electricity-cost-malaysia", "reduce-aircond-electricity-bill", "aircond-mould-prevention"],
  },
};

export default post;
