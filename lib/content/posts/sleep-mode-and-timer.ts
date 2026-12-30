import type { BlogPost } from "@/lib/content/types";

/**
 * Energy guide — the two buttons people press at bedtime.
 *
 * Sleep mode and the timer do different things and are often confused. One
 * raises the setpoint over the night; the other switches the machine off and
 * leaves the room to warm up.
 */
const post: BlogPost = {
  slug: "sleep-mode-and-timer",
  categoryKey: "energy",
  category: { en: "Energy", ms: "Tenaga", zh: "能耗" },
  title: {
    en: "Sleep mode and the timer: what the two bedtime buttons actually do",
    ms: "Mod tidur dan pemasa: apa sebenarnya dua butang waktu tidur lakukan",
    zh: "睡眠模式与定时：睡前按的那两个键，到底在做什么",
  },
  excerpt: {
    en: "Sleep mode raises the setpoint through the night, because your body cools as you sleep. The timer switches the machine off and lets the room warm up. One saves money without waking you; the other usually ends with the unit running again at 4am.",
    ms: "Mod tidur menaikkan titik set sepanjang malam, kerana badan anda menyejuk semasa tidur. Pemasa mematikan mesin dan membiarkan bilik panas semula. Satu menjimatkan wang tanpa mengejutkan anda; satu lagi biasanya berakhir dengan unit menyala semula pada 4 pagi.",
    zh: "睡眠模式会整夜把设定温度往上抬，因为人睡着时体温在下降。定时则是把机器关掉、让房间自己热回去。一个让您不被吵醒还省钱；另一个通常在凌晨四点以「机器又开了」收场。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/sleep-mode-and-timer.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A bedroom at night with a wall-mounted air-conditioner running, its display dimly lit, and a clock showing the small hours",
      ms: "Bilik tidur pada waktu malam dengan penghawa dingin dinding beroperasi, paparannya bercahaya malap, dan jam menunjukkan waktu awal pagi",
      zh: "夜里的卧室，壁挂空调在运转，显示屏微亮，时钟指向凌晨时分",
    },
  },
  body: {
    en: [
      {
        heading: "Two buttons, two different jobs",
        paragraphs: [
          "Sleep mode is not a timer with a different icon. Where a unit has it, sleep mode changes the setpoint over the night — usually by a degree after the first hour and another degree later, sometimes with the fan dropping to its quietest speed and the display dimming.",
          "The reasoning is physiological rather than marketing: your core temperature falls as you sleep, so a room that felt right at 11pm is slightly too cold at 3am. Raising the setpoint follows your body instead of fighting it, and the compressor gets to rest in the second half of the night.",
          "The timer does the opposite thing. It runs the machine for a fixed number of hours and then switches it off entirely, leaving the room to drift back towards outdoor temperature until the sun or the heat wakes you.",
        ],
      },
      {
        heading: "What sleep mode saves, and what it costs you",
        paragraphs: [
          "Every degree you raise the setpoint is worth several per cent of the compressor's running cost, so a mode that ramps two degrees across the night is a real saving on a nightly basis — not a dramatic one, but a free one, and it happens on the nights you would have been asleep anyway.",
          "The cost is in the last hour before waking. A ramped setpoint means the room is at its warmest just before the alarm, which some people notice as a stuffy wake-up. Two degrees across a whole night is gentle; a unit that ramps further than that is being aggressive with your comfort to make its own number look good.",
          "Sleep mode also quietens the fan, which reduces dehumidification. In a damp bedroom in the wet season, that can mean waking to a clammy room even though the temperature is right — the number on the remote is not the whole story.",
        ],
        table: {
          head: ["What you press", "What the machine does", "Best for", "Where it goes wrong"],
          rows: [
            ["Sleep mode", "Raises the setpoint over hours, quietens the fan", "A bedroom occupied all night", "A humid room — the low fan removes less water"],
            ["Timer off in 2–4 hours", "Runs at full setpoint, then stops", "A room you will leave, or a nap", "Sleeping all night — the room warms by 4am"],
            ["Timer on before you arrive", "Starts the unit at a set time", "Coming home to a cool bedroom", "A hot room needs longer than the timer allows"],
            ["Setpoint 24–25 °C, fan auto", "Steady control, cycling when it reaches target", "Everyday sleeping", "Nothing, unless the room has a heat problem"],
          ],
        },
      },
      {
        heading: "Why the timer usually loses",
        paragraphs: [
          "A two-hour timer on a bedroom in Kuala Lumpur switches off at 1am and hands the room back to the night. By 4am the mattress and the walls have released the heat they absorbed during the evening, and the room is warmer than it was at midnight.",
          "Then two things happen. The sleeper wakes, restarts the unit at 16 °C in a bad temper — which costs more than running it steadily all night — or sleeps badly and blames the air-cond. Neither is a fault with the machine.",
          "A timer is the right tool for a room that will be empty: the living room after you go to bed, an office at closing time, a guest room used for an hour. For an occupied bedroom overnight, the honest advice is a steady setpoint or sleep mode, not a countdown.",
        ],
      },
      {
        heading: "The setting that beats both",
        paragraphs: [
          "Most of the saving in a bedroom comes from one decision made before you lie down: a setpoint of 24–25 °C rather than 16–22 °C, with the fan on auto or a comfortable fixed speed. The machine removes the same amount of heat either way; the difference is how long it runs and how much it overshoots.",
          "Add air movement — a ceiling fan on low, or the indoor fan on a higher speed — and 25 °C becomes comfortable, because moving air across skin does the work that a lower temperature would otherwise have to do. That combination is cheaper than any mode button.",
          "And keep the filter clean. A matted filter is a permanent penalty on every night's running cost, and it quietly cancels the savings from every other choice on this page.",
        ],
      },
      {
        heading: "How to see what your unit actually does",
        paragraphs: [
          "Press sleep mode and watch the remote's display over the first two hours. If the number moves up, the unit is ramping and you have the useful version of the mode. If nothing changes on the display, check whether the fan has dropped instead — some units express sleep mode only as noise.",
          "Then check the room at 3am once, on a night you are awake anyway. If the room is noticeably warmer than it was at bedtime, the ramp is steeper than your comfort needs, and a fixed setpoint may suit you better than the mode.",
          "For the timer, the test is simpler: set it for the hours you actually sleep, then notice whether you wake before it. If you do, the timer is too short, and the answer is not a colder setpoint — it is running the machine to the end of the night at the temperature you already chose.",
        ],
      },
    ],
    ms: [
      {
        heading: "Dua butang, dua kerja berbeza",
        paragraphs: [
          "Mod tidur bukan pemasa dengan ikon berbeza. Di tempat unit memilikinya, mod tidur mengubah titik set sepanjang malam — biasanya satu darjah selepas jam pertama dan satu lagi kemudian, kadangkala dengan kipas turun ke kelajuan paling senyap dan paparan malap.",
          "Alasannya fisiologi dan bukan pemasaran: suhu teras anda menurun semasa tidur, jadi bilik yang terasa betul pada 11 malam sedikit terlalu sejuk pada 3 pagi. Menaikkan titik set mengikut badan anda dan bukan melawannya, dan kompressor dapat berehat pada separuh malam kedua.",
          "Pemasa melakukan perkara bertentangan. Ia menjalankan mesin untuk bilangan jam tetap dan kemudian mematikannya sepenuhnya, membiarkan bilik hanyut kembali ke suhu luar sehingga matahari atau bahang membangunkan anda.",
        ],
      },
      {
        heading: "Apa yang mod tidur jimatkan, dan apa kosnya kepada anda",
        paragraphs: [
          "Setiap darjah anda menaikkan titik set bernilai beberapa peratus kos operasi kompressor, jadi mod yang menaikkan dua darjah sepanjang malam ialah penjimatan sebenar setiap malam — bukan dramatik, tetapi percuma, dan ia berlaku pada malam anda memang tidur.",
          "Kosnya pada jam terakhir sebelum bangun. Titik set berperingkat bermakna bilik paling panas tepat sebelum penggera, yang sesetengah orang rasa sebagai bangun yang hapak. Dua darjah sepanjang malam adalah lembut; unit yang menaikkan lebih daripada itu terlalu agresif dengan keselesaan anda supaya angkanya sendiri kelihatan baik.",
          "Mod tidur juga menyenyapkan kipas, yang mengurangkan penyahlembapan. Di bilik lembap pada musim hujan, itu boleh bermakna bangun dalam bilik melekit walaupun suhunya betul — angka pada alat kawalan bukan keseluruhan cerita.",
        ],
        table: {
          head: ["Apa yang anda tekan", "Apa mesin lakukan", "Terbaik untuk", "Di mana ia tersasar"],
          rows: [
            ["Mod tidur", "Menaikkan titik set berjam-jam, menyenyapkan kipas", "Bilik tidur yang diduduki sepanjang malam", "Bilik lembap — kipas perlahan membuang kurang air"],
            ["Pemasa mati dalam 2–4 jam", "Berjalan pada titik set penuh, kemudian berhenti", "Bilik yang akan anda tinggalkan, atau tidur sebentar", "Tidur sepanjang malam — bilik panas menjelang 4 pagi"],
            ["Pemasa hidup sebelum anda tiba", "Menghidupkan unit pada masa ditetapkan", "Pulang ke bilik tidur yang sejuk", "Bilik panas perlukan masa lebih daripada yang dibenarkan pemasa"],
            ["Titik set 24–25 °C, kipas auto", "Kawalan mantap, berhenti-mula apabila mencapai sasaran", "Tidur harian", "Tiada, kecuali bilik ada masalah haba"],
          ],
        },
      },
      {
        heading: "Mengapa pemasa biasanya kalah",
        paragraphs: [
          "Pemasa dua jam di bilik tidur di Kuala Lumpur memadam pada 1 pagi dan menyerahkan bilik kembali kepada malam. Menjelang 4 pagi tilam dan dinding telah melepaskan haba yang diserapnya pada waktu petang, dan bilik lebih panas daripada pada tengah malam.",
          "Kemudian dua perkara berlaku. Penghuni bangun, menghidupkan semula unit pada 16 °C dalam keadaan marah — yang lebih mahal daripada berjalan mantap sepanjang malam — atau tidur teruk dan menyalahkan aircond. Kedua-duanya bukan kerosakan mesin.",
          "Pemasa ialah alat yang betul untuk bilik yang akan kosong: ruang tamu selepas anda tidur, pejabat pada waktu tutup, bilik tetamu yang digunakan sejam. Untuk bilik tidur yang diduduki sepanjang malam, nasihat jujurnya ialah titik set mantap atau mod tidur, bukan kiraan detik.",
        ],
      },
      {
        heading: "Tetapan yang mengalahkan kedua-duanya",
        paragraphs: [
          "Sebahagian besar penjimatan di bilik tidur datang daripada satu keputusan sebelum anda berbaring: titik set 24–25 °C dan bukan 16–22 °C, dengan kipas pada auto atau kelajuan tetap yang selesa. Mesin membuang haba yang sama sama ada; bezanya berapa lama ia berjalan dan berapa jauh ia terlebih.",
          "Tambah pergerakan udara — kipas siling pada kelajuan rendah, atau kipas dalaman pada kelajuan lebih tinggi — dan 25 °C menjadi selesa, kerana udara bergerak merentasi kulit melakukan kerja yang sepatutnya dilakukan oleh suhu lebih rendah. Gabungan itu lebih murah daripada mana-mana butang mod.",
          "Dan pastikan penapis bersih. Penapis berlapis ialah penalti kekal pada kos operasi setiap malam, dan ia secara senyap membatalkan penjimatan daripada setiap pilihan lain di halaman ini.",
        ],
      },
      {
        heading: "Cara melihat apa yang unit anda sebenarnya lakukan",
        paragraphs: [
          "Tekan mod tidur dan perhatikan paparan alat kawalan pada dua jam pertama. Jika angkanya naik, unit sedang berperingkat dan anda mempunyai versi mod yang berguna. Jika tiada apa berubah pada paparan, periksa sama ada kipas telah turun — sesetengah unit menyatakan mod tidur hanya melalui bunyi.",
          "Kemudian periksa bilik pada 3 pagi sekali, pada malam anda memang terjaga. Jika bilik jelas lebih panas daripada waktu tidur, peringkatnya lebih curam daripada keperluan keselesaan anda, dan titik set tetap mungkin lebih sesuai daripada mod itu.",
          "Untuk pemasa, ujiannya lebih mudah: tetapkan untuk jam anda benar-benar tidur, kemudian perhatikan sama ada anda bangun sebelum ia tamat. Jika ya, pemasa terlalu pendek, dan jawapannya bukan titik set lebih sejuk — tetapi menjalankan mesin hingga hujung malam pada suhu yang sudah anda pilih.",
        ],
      },
    ],
    zh: [
      {
        heading: "两个键，两件不同的事",
        paragraphs: [
          "睡眠模式不是换了个图标的定时器。机器有这个功能的，睡眠模式会整夜改设定值 —— 通常第一小时升一度、之后再来一度，有时风速降到最安静、显示屏变暗。",
          "道理是生理的，不是营销的：人睡着时核心体温会下降，所以晚上十一点刚好的房间，凌晨三点就偏冷。把设定值往上抬，是跟着身体走而不是跟它对着干，压缩机也能在后半夜歇一歇。",
          "定时做的是相反的事。它让机器跑固定几个小时，然后整个关掉，让房间慢慢漂回室外温度，直到太阳或者闷热把您叫醒。",
        ],
      },
      {
        heading: "睡眠模式省下什么，又让您付出什么",
        paragraphs: [
          "设定值每升高一度，压缩机的运行成本就省下几个百分点；整夜抬两度，按晚算是实打实的节省 —— 不算夸张，但它是白来的，而且就发生在您本来就睡着的那些晚上。",
          "代价在醒来前那一小时。设定值一路上抬，房间在闹钟响之前最热，有些人会觉得「醒来发闷」。整夜两度算温和；抬得比这更多的机器，是拿您的舒适去换它自己的数字好看。",
          "睡眠模式还会把风速压低，除湿就变少了。雨季潮湿的卧室里，温度对了，人却可能在一间黏糊糊的房间里醒来 —— 遥控器上的数字不是故事的全部。",
        ],
        table: {
          head: ["您按了什么", "机器做了什么", "适合", "在哪里出错"],
          rows: [
            ["睡眠模式", "几小时内抬高设定值，压低风速", "整晚有人的卧室", "潮湿房间 —— 风小，水拿得少"],
            ["定时 2–4 小时后关", "按设定值跑满，然后停机", "您会离开的房间，或者小睡", "睡整夜的人 —— 凌晨四点房间已经热了"],
            ["回家前定时开机", "到点自动启动", "回家就有一间凉卧室", "热房间需要的时间比定时给的多"],
            ["设定 24–25 °C、风速自动", "稳定控制，到点就停", "每天睡觉", "没有问题，除非房间本身有热负荷问题"],
          ],
        },
      },
      {
        heading: "为什么定时通常输",
        paragraphs: [
          "吉隆坡的卧室定两小时，凌晨一点关机，把房间交还给夜晚。到四点，床垫和墙已经把傍晚吸的热放出来，房间比午夜时更热。",
          "然后两件事发生。人醒了，气呼呼地把机器重新开到 16 °C —— 那比整夜稳定运行更贵；或者一夜没睡好，怪空调。这两样都不是机器的毛病。",
          "定时是对的，用在会空的房间：您去睡之后的客厅、打烊之后的办公室、只用一小时的客房。整夜有人的卧室，诚实的建议是一个稳定的设定值或睡眠模式，不是倒计时。",
        ],
      },
      {
        heading: "比这两个都好的设定",
        paragraphs: [
          "卧室里大部分的省电，来自躺下之前的一个决定：设 24–25 °C 而不是 16–22 °C，风速用自动或者一个舒服的固定档。机器搬走的热量是一样的，差别在于它跑多久、会冲过头多少。",
          "再加上空气流动 —— 吊扇开低档，或者室内风速调高一档 —— 25 °C 就舒服了，因为流动的空气在皮肤上做的，正是更低的温度本来要做的。这个组合比遥控器上任何一个模式键都省。",
          "还有，保持滤网干净。结毡的滤网是每晚运行成本的一笔固定罚款，它悄悄地抵消掉这一页上其他所有选择省下来的钱。",
        ],
      },
      {
        heading: "怎么看出您家这台到底在做什么",
        paragraphs: [
          "按睡眠模式，头两小时盯着遥控器显示。数字往上涨，说明它真的在逐级抬，您用的是有用的那个版本。显示一点没变，就看风速有没有降 —— 有些机器只用「变安静」来表达睡眠模式。",
          "然后挑一个本来就会醒的夜里，三点看一眼房间。如果房间明显比睡前热，说明抬得比您需要的更陡，固定设定值可能比这个模式更适合您。",
          "定时的测法更简单：设成您真正睡觉的时长，然后留意自己会不会在它到点之前就醒。会，说明定得太短，而解法不是把温度调低，是把机器一直开到天亮，用您已经选好的那个温度。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Does sleep mode really save electricity?",
        answer:
          "Yes, because it raises the setpoint — every degree is worth several per cent of the compressor's running cost. It is a modest nightly saving rather than a dramatic one, and it happens on the nights you were asleep anyway.",
      },
      {
        question: "Why does my room get warm before morning when I use the timer?",
        answer:
          "Because the timer switches the machine off. The mattress and walls release the heat they absorbed in the evening, and by 4am the room is warmer than at midnight. A timer suits a room you will leave, not one you sleep in.",
      },
      {
        question: "Is 25 °C with a fan as good as 22 °C without one?",
        answer:
          "For comfort, often better — moving air increases evaporative cooling on the skin. For the bill, decisively better: the compressor runs less. The only thing the fan does not do is lower the actual room temperature.",
      },
      {
        question: "My remote has no sleep mode. What should I set?",
        answer:
          "24–25 °C with the fan on auto, and let the machine cycle. That captures most of the saving sleep mode offers, and it avoids the two failure modes — a timer that leaves you warm at 4am, and a setpoint low enough to run all night without cycling.",
      },
      {
        question: "Does sleep mode work in a baby's room?",
        answer:
          "It raises the temperature through the night, which is the opposite of what a small room with a cot usually needs. Keep an infant's room on a steady setpoint around 24–25 °C with air movement, and check the room with a thermometer rather than the remote.",
      },
    ],
    ms: [
      {
        question: "Adakah mod tidur benar-benar menjimatkan elektrik?",
        answer:
          "Ya, kerana ia menaikkan titik set — setiap darjah bernilai beberapa peratus kos operasi kompressor. Ia penjimatan malam yang sederhana dan bukan dramatik, dan ia berlaku pada malam anda memang tidur.",
      },
      {
        question: "Mengapa bilik saya panas sebelum pagi apabila saya guna pemasa?",
        answer:
          "Kerana pemasa mematikan mesin. Tilam dan dinding melepaskan haba yang diserap pada waktu petang, dan menjelang 4 pagi bilik lebih panas daripada tengah malam. Pemasa sesuai untuk bilik yang akan anda tinggalkan, bukan yang anda tiduri.",
      },
      {
        question: "Adakah 25 °C dengan kipas sama baik dengan 22 °C tanpa kipas?",
        answer:
          "Untuk keselesaan, selalunya lebih baik — udara bergerak meningkatkan penyejukan sejatan pada kulit. Untuk bil, jauh lebih baik: kompressor berjalan kurang. Satu-satunya yang kipas tidak lakukan ialah menurunkan suhu bilik sebenar.",
      },
      {
        question: "Alat kawalan saya tiada mod tidur. Apa patut saya tetapkan?",
        answer:
          "24–25 °C dengan kipas auto, dan biarkan mesin berhenti-mula. Itu menangkap sebahagian besar penjimatan yang ditawarkan mod tidur, dan ia mengelak dua cara gagal — pemasa yang meninggalkan anda panas pada 4 pagi, dan titik set cukup rendah untuk berjalan sepanjang malam tanpa berhenti.",
      },
      {
        question: "Adakah mod tidur sesuai untuk bilik bayi?",
        answer:
          "Ia menaikkan suhu sepanjang malam, iaitu bertentangan dengan apa yang biasanya diperlukan bilik kecil dengan katil bayi. Kekalkan bilik bayi pada titik set mantap sekitar 24–25 °C dengan pergerakan udara, dan periksa bilik dengan termometer dan bukan alat kawalan.",
      },
    ],
    zh: [
      {
        question: "睡眠模式真的省电吗？",
        answer:
          "省，因为它把设定值往上抬 —— 每度值压缩机运行成本的几个百分点。是按晚算的适度节省，不是戏剧性的，而且发生在您本来就睡着的晚上。",
      },
      {
        question: "用定时，为什么天亮前房间就热了？",
        answer:
          "因为定时把机器关掉了。床垫和墙把傍晚吸的热放出来，到凌晨四点房间比午夜更热。定时适合您会离开的房间，不适合您睡的房间。",
      },
      {
        question: "25 °C 加风扇，跟 22 °C 不加风扇一样好吗？",
        answer:
          "舒服程度上往往更好 —— 空气流动加强皮肤蒸发散热。电费上明显更好：压缩机跑得少。风扇唯一做不到的，是把真实的室温降下来。",
      },
      {
        question: "遥控器没有睡眠模式，该设什么？",
        answer:
          "24–25 °C、风速自动，让机器自己停启。睡眠模式能给的大部分节省这样就拿到了，还避开两种失败：定时让您凌晨四点热醒，和设定值太低整夜不停机。",
      },
      {
        question: "婴儿房适合用睡眠模式吗？",
        answer:
          "它整夜把温度往上抬，这跟有小床的小房间通常需要的正好相反。婴儿房保持 24–25 °C 左右的稳定设定值，配合空气流动，用温度计去看房间，不要看遥控器。",
      },
    ],
  },
  related: {
    services: ["servicing", "maintenance"],
    problems: ["highBill"],
    posts: ["reduce-aircond-electricity-bill", "dry-mode-aircond-humidity", "aircond-electricity-cost-per-hour"],
  },
};

export default post;
