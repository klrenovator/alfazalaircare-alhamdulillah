import type { BlogPost } from "@/lib/content/types";

/**
 * Energy guide — the smart plug, and what it can and cannot do to a split.
 *
 * People buy a RM 40 plug to solve a scheduling problem the remote already
 * solves, and sometimes create an electrical one.
 */
const post: BlogPost = {
  slug: "smart-plug-and-aircond-timer",
  categoryKey: "energy",
  category: { en: "Energy", ms: "Tenaga", zh: "能耗" },
  title: {
    en: "A smart plug on the air-cond: what it can do, and the two things it must not",
    ms: "Palam pintar pada aircond: apa yang ia boleh buat, dan dua perkara yang tidak boleh",
    zh: "空调接智能插座：它能做什么，以及两件绝对不能做的事",
  },
  excerpt: {
    en: "A smart plug can switch a unit on and off, and it cannot set a temperature, run the fan, or respect the compressor's restart delay. For scheduling, the remote's own timer is the better tool.",
    ms: "Palam pintar boleh menghidupkan dan mematikan unit, dan ia tidak boleh menetapkan suhu, menjalankan kipas, atau menghormati kelewatan mula semula kompressor. Untuk penjadualan, pemasa alat kawalan sendiri ialah alat yang lebih baik.",
    zh: "智能插座能开关机器，但它设不了温度、带不动风扇、也不会尊重压缩机的重启延时。要定时，遥控器自带的定时器才是更好的工具。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/smart-plug-and-aircond-timer.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A white smart plug inserted into a wall socket beneath a wall-mounted air-conditioner, with the unit's power plug beside it",
      ms: "Palam pintar putih dimasukkan ke soket dinding di bawah penghawa dingin dinding, dengan palam kuasa unit di sebelahnya",
      zh: "一个白色智能插座插在壁挂空调下方的墙插上，机器的电源插头就在旁边",
    },
  },
  body: {
    en: [
      {
        heading: "What a plug actually controls",
        paragraphs: [
          "A smart plug is a relay with a timer and a phone app. It can connect and disconnect the supply to whatever is plugged into it, which for an air-cond means on or off — the same thing the isolator does, and the same thing the remote's power button does.",
          "What it cannot do is change a setting. It cannot raise the setpoint at 2am, cannot switch the fan, cannot select dry mode, and cannot tell the machine to run for two hours and then stop gently. Those are commands on an infrared remote or a wired controller, and a plug has no way to send them.",
          "So the honest question is not \"is a smart plug useful\" but \"what am I trying to achieve\". If the goal is to have the bedroom cool when you arrive, a plug solves it. If the goal is to use less electricity overnight, a plug is the wrong tool and the remote's timer is the right one.",
        ],
      },
      {
        heading: "The two things it must not do",
        paragraphs: [
          "It must not cut and restore power to a running compressor repeatedly. The compressor needs about three minutes between stopping and restarting for the pressures to equalise, and a plug that cycles power on a schedule — or on a voice command somebody repeats — can restart it against pressure. That is the failure mode that damages compressors, and compressor repair is RM 450–800.",
          "It must not be used on a unit with no plug. Many splits are wired to a dedicated isolator switch rather than a 13 A socket, and a smart plug on an extension lead feeding a unit through a hacked connection is an electrical risk that no warranty covers. If the unit has an isolator, the plug has no place in the circuit.",
          "The third thing, less dangerous but more annoying: a plug that loses its schedule after a power cut. Some do, some do not, and the ones that do will have you waking up in a warm room the first time the supply trips overnight.",
        ],
      },
      {
        heading: "Where the plug genuinely earns its place",
        paragraphs: [
          "A rental flat with a split on a 13 A plug and no timer on the remote — a common combination in older Malaysian apartments. The plug gives a schedule the machine otherwise does not have.",
          "A room used at unpredictable hours, where you want the unit to start half an hour before you arrive rather than cooling an empty room all afternoon. That is a real saving, and it is the one case where the plug does something the remote cannot.",
          "And for a household where the remote has been lost or its timer is a puzzle, a plug with a physical button is easier to operate than a menu of clock settings — the honest reason many people buy one.",
        ],
        table: {
          head: ["Goal", "Smart plug", "Remote timer", "Sleep mode"],
          rows: [
            ["Cool the room before I arrive", "Yes — the plug's one real advantage", "Some remotes, awkwardly", "No"],
            ["Switch off after two hours", "Yes, but abruptly", "Yes, and the machine stops properly", "Sometimes"],
            ["Raise the setpoint overnight", "No", "No", "Yes"],
            ["Lower the bill while sleeping", "No — same energy, worse control", "Partly", "Yes, the right tool"],
            ["Stay off when the supply returns", "Depends on the plug", "Yes", "Yes"],
            ["Safe on an isolator-wired unit", "No — never", "Yes", "Yes"],
          ],
        },
      },
      {
        heading: "The electrical facts worth knowing",
        paragraphs: [
          "A 1.0 HP split draws around 3.5–4 A running, a 1.5 HP around 5–6 A, and a 2.5 HP more than that — comfortably inside a 13 A plug, which is why so many units are installed on one. What a plug must also survive is the starting surge of a non-inverter compressor, which is several times the running current for a fraction of a second.",
          "That means a cheap plug rated 13 A may be fine running and marginal on starts. It also means a plug that gets warm to the touch, or whose casing discolours, is being asked for more than it can give and should come out.",
          "If the unit is on an isolator with a dedicated circuit and an MCB, the circuit is doing its job and the plug adds nothing but a weak point. An extra plug point, if one is needed, is RM 150 as a published row — worth doing properly rather than through an extension lead.",
        ],
      },
      {
        heading: "The better version of the same idea",
        paragraphs: [
          "If the aim is a room that is cool when you get home, the cheapest and safest version is a thermostat-and-timer routine on the machine itself: set 26 °C, use the remote's timer to start an hour before you arrive, and let the unit reach a room that is already partly shaded.",
          "If the aim is a lower bill, the changes that work are the dull ones — a clean filter, 25 °C rather than 22 °C, a fan on low, gaps sealed, and the unit switched off in rooms nobody is in. None of them need a plug, and all of them beat one.",
          "What we would say plainly: a smart plug is a convenience device, not an efficiency device. It is fine on a plugged unit, it is dangerous on an isolator-wired one, and it will never do the thing the remote's timer does better.",
        ],
      },
    ],
    ms: [
      {
        heading: "Apa yang palam sebenarnya kawal",
        paragraphs: [
          "Palam pintar ialah relay dengan pemasa dan aplikasi telefon. Ia boleh menyambung dan memutuskan bekalan kepada apa sahaja yang dipalamkan, yang bagi aircond bermakna hidup atau mati — sama seperti pengasing, dan sama seperti butang kuasa pada alat kawalan.",
          "Apa yang ia tidak boleh buat ialah mengubah tetapan. Ia tidak boleh menaikkan titik set pada 2 pagi, tidak boleh menukar kipas, tidak boleh memilih mod kering, dan tidak boleh memberitahu mesin berjalan dua jam kemudian berhenti perlahan. Itu arahan pada alat kawalan inframerah atau pengawal berwayar, dan palam tiada cara menghantarnya.",
          "Jadi soalan jujurnya bukan \"adakah palam pintar berguna\" tetapi \"apa yang saya mahu capai\". Jika matlamatnya bilik tidur sejuk apabila anda tiba, palam menyelesaikannya. Jika matlamatnya guna elektrik kurang semalaman, palam alat yang salah dan pemasa alat kawalan alat yang betul.",
        ],
      },
      {
        heading: "Dua perkara yang ia tidak boleh buat",
        paragraphs: [
          "Ia tidak boleh memotong dan memulihkan kuasa kepada kompressor yang sedang berjalan berulang kali. Kompressor perlukan sekitar tiga minit antara berhenti dan bermula semula untuk tekanan menyamai, dan palam yang mengitar kuasa mengikut jadual — atau mengikut arahan suara yang diulang — boleh memulakannya menentang tekanan. Itulah mod kegagalan yang merosakkan kompressor, dan pembaikan kompressor RM 450–800.",
          "Ia tidak boleh digunakan pada unit tanpa palam. Banyak split berwayar ke suis pengasing khusus dan bukan soket 13 A, dan palam pintar pada sambungan yang menyuap unit melalui sambungan yang diubah ialah risiko elektrik yang tiada jaminan melindunginya. Jika unit ada pengasing, palam tiada tempat dalam litar itu.",
          "Perkara ketiga, kurang berbahaya tetapi lebih menyusahkan: palam yang kehilangan jadualnya selepas bekalan terputus. Sesetengah ya, sesetengah tidak, dan yang ya akan membuatkan anda bangun dalam bilik hangat kali pertama bekalan terputus semalaman.",
        ],
      },
      {
        heading: "Di mana palam benar-benar berbaloi",
        paragraphs: [
          "Flat sewa dengan split pada palam 13 A dan tiada pemasa pada alat kawalan — kombinasi biasa di apartmen Malaysia lama. Palam memberi jadual yang mesin itu tidak ada.",
          "Bilik yang digunakan pada jam tidak menentu, di mana anda mahu unit bermula setengah jam sebelum anda tiba dan bukan menyejukkan bilik kosong sepanjang petang. Itu penjimatan sebenar, dan ia satu-satunya kes di mana palam melakukan sesuatu yang alat kawalan tidak boleh.",
          "Dan bagi isi rumah yang alat kawalannya hilang atau pemasanya membingungkan, palam dengan butang fizikal lebih mudah dikendalikan daripada menu tetapan jam — sebab jujur ramai orang membelinya.",
        ],
        table: {
          head: ["Matlamat", "Palam pintar", "Pemasa alat kawalan", "Mod tidur"],
          rows: [
            ["Sejukkan bilik sebelum saya tiba", "Ya — satu-satunya kelebihan sebenar palam", "Sesetengah alat kawalan, janggal", "Tidak"],
            ["Matikan selepas dua jam", "Ya, tetapi secara mengejut", "Ya, dan mesin berhenti dengan betul", "Kadangkala"],
            ["Naikkan titik set semalaman", "Tidak", "Tidak", "Ya"],
            ["Turunkan bil semasa tidur", "Tidak — tenaga sama, kawalan lebih teruk", "Sebahagian", "Ya, alat yang betul"],
            ["Kekal mati apabila bekalan kembali", "Bergantung pada palam", "Ya", "Ya"],
            ["Selamat pada unit berwayar pengasing", "Tidak — jangan sekali-kali", "Ya", "Ya"],
          ],
        },
      },
      {
        heading: "Fakta elektrik yang wajar diketahui",
        paragraphs: [
          "Split 1.0 HP menarik sekitar 3.5–4 A semasa berjalan, 1.5 HP sekitar 5–6 A, dan 2.5 HP lebih daripada itu — selesa dalam palam 13 A, sebab itulah banyak unit dipasang pada satu. Apa yang palam juga mesti tahan ialah lonjakan permulaan kompressor bukan inverter, iaitu beberapa kali arus berjalan untuk sebahagian kecil saat.",
          "Maksudnya palam murah berkadar 13 A mungkin baik semasa berjalan dan marginal semasa permulaan. Ia juga bermakna palam yang menjadi suam bila disentuh, atau selongsongnya berubah warna, sedang diminta lebih daripada kemampuannya dan patut dikeluarkan.",
          "Jika unit pada pengasing dengan litar khusus dan MCB, litarnya sedang menjalankan tugas dan palam hanya menambah titik lemah. Titik palam tambahan, jika perlu, ialah RM 150 sebagai baris terbitan — wajar dibuat dengan betul dan bukan melalui sambungan.",
        ],
      },
      {
        heading: "Versi lebih baik bagi idea yang sama",
        paragraphs: [
          "Jika tujuannya bilik yang sejuk apabila anda balik, versi termurah dan paling selamat ialah rutin termostat-dan-pemasa pada mesin sendiri: tetapkan 26 °C, guna pemasa alat kawalan untuk bermula sejam sebelum anda tiba, dan biar unit mencapai bilik yang sudah sebahagiannya berlorek.",
          "Jika tujuannya bil yang lebih rendah, perubahan yang berkesan ialah yang membosankan — penapis bersih, 25 °C dan bukan 22 °C, kipas perlahan, celah dikedapkan, dan unit dimatikan di bilik yang tiada orang. Tiada satu pun perlukan palam, dan semuanya mengalahkan palam.",
          "Apa yang kami katakan secara terus: palam pintar ialah peranti kemudahan, bukan peranti kecekapan. Ia baik pada unit berpalam, ia berbahaya pada unit berwayar pengasing, dan ia tidak akan pernah melakukan perkara yang pemasa alat kawalan lakukan dengan lebih baik.",
        ],
      },
    ],
    zh: [
      {
        heading: "插座实际控制的是什么",
        paragraphs: [
          "智能插座就是一个带定时和手机 App 的继电器。它能给插在它上面的东西通电、断电 —— 对空调来说就是开和关，跟隔离开关一样、跟遥控器电源键一样。",
          "它做不到的是改设定。它不能在凌晨两点把温度调高、不能切风扇、不能选除湿、也不能让机器跑两小时然后轻轻停下。那些是指令，要用红外遥控器或者有线控制面板发，插座没有途径发送。",
          "所以真正该问的不是「智能插座有没有用」，而是「我想解决什么」。想让到家时卧室是凉的，插座能解决。想整夜少用电，插座是错的工具，遥控器上的定时才是对的。",
        ],
      },
      {
        heading: "两件绝对不能做的事",
        paragraphs: [
          "不能对运行中的压缩机反复断电再来电。压缩机停机之后需要大约三分钟让高低压平衡才能重启，而一个按日程循环通电的插座 —— 或者被语音指令反复触发的插座 —— 可能在压力没平衡时把它拉起来。这正是会伤压缩机的失效模式，而压缩机维修是 RM 450–800。",
          "不能用在没有插头的机器上。很多分体机是接到专用隔离开关、而不是 13 A 插座，把一个智能插座接到延长线、再接到改动过的线路上，是没有保修覆盖的电气风险。机器有隔离开关，插座就没有位置。",
          "第三件，不那么危险但更烦人：断电之后丢掉日程的插座。有些会丢、有些不会，会丢的那种，第一次夜里跳电就让您热着醒来。",
        ],
      },
      {
        heading: "插座真正值回票价的地方",
        paragraphs: [
          "出租房里的分体机挂在 13 A 插座上、遥控器又没有定时 —— 马来西亚老公寓里很常见。插座给了这台机器本来没有的日程。",
          "使用时间不固定的房间：想半小时前先开机，而不是让空房间凉一下午。那是真实的节省，也是插座唯一能做到、而遥控器做不到的事。",
          "还有遥控器丢了、或者定时菜单看不懂的家庭：带实体按钮的插座比时钟设定菜单好操作 —— 这是很多人买它的诚实理由。",
        ],
        table: {
          head: ["目标", "智能插座", "遥控器定时", "睡眠模式"],
          rows: [
            ["到家前把房间弄凉", "能 —— 插座唯一真正的优势", "部分遥控器能，但很别扭", "不能"],
            ["两小时后关掉", "能，但是硬断", "能，而且是机器自己正常停", "有时候"],
            ["夜里把温度调高", "不能", "不能", "能"],
            ["睡觉时少用电", "不能 —— 一样的电，更差的控制", "一部分", "能，这才是对的工具"],
            ["来电之后保持关闭", "看插座", "能", "能"],
            ["用在隔离开关接线的机器上", "不能 —— 绝对不行", "能", "能"],
          ],
        },
      },
      {
        heading: "值得知道的电气事实",
        paragraphs: [
          "1.0 匹分体机运行时约 3.5–4 A，1.5 匹约 5–6 A、2.5 匹更多 —— 在 13 A 插座里很宽裕，这也是这么多机器就装在一个插座上的原因。插座还得顶住的是定频压缩机启动那一下的冲击，它是运行电流的好几倍，只持续一瞬间。",
          "也就是说，标 13 A 的便宜插座运行没问题、启动时勉强。也意味着摸起来发热、或者外壳变色的插座，是被要求给了超出能力的东西，该拔掉。",
          "如果机器是隔离开关加专用回路加 MCB，那个回路已经在干它的活，插座只是多加一个薄弱点。真要加一个插座点位，公布价是 RM 150 —— 值得规规矩矩做，而不是靠延长线。",
        ],
      },
      {
        heading: "同一个想法更好的版本",
        paragraphs: [
          "如果目标是回家房间是凉的，最便宜、最安全的版本是机器自己的温控加定时：设 26 °C、用遥控器定时在到家前一小时启动，让机器去处理一间本来就已经一半遮阴的房间。",
          "如果目标是账单更低，真正有效的改变都很闷 —— 洗干净的滤网、25 °C 而不是 22 °C、低档风扇、把缝封上、没人的房间关掉。没有一样需要插座，而每一样都赢过插座。",
          "我们说清楚：智能插座是便利设备，不是节能设备。插头接线的机器上没问题，隔离开关接线的机器上很危险，而且它永远做不好遥控器定时做得更好的那件事。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "Can a smart plug lower my air-cond bill?",
        answer:
          "Rarely. It can switch the unit on before you arrive instead of cooling an empty room, which is a real saving. For overnight use it changes nothing and it removes the setpoint control that would have helped.",
      },
      {
        question: "Is it safe to put an air-cond on a smart plug?",
        answer:
          "Only where the unit is already on a 13 A plug and the plug is rated for the starting surge. Never on an isolator-wired unit, and never through an extension lead.",
      },
      {
        question: "Why does the compressor need three minutes?",
        answer:
          "The pressures across the compressor need to equalise before it can start again without strain. A plug that cycles power quickly can restart it against pressure, which is what damages compressors.",
      },
      {
        question: "Should I use the plug or the remote timer?",
        answer:
          "The remote timer, for anything to do with running the machine properly — it stops the unit cleanly and can change settings. The plug is only better for starting a unit before you get home.",
      },
      {
        question: "What if my unit has no plug at all?",
        answer:
          "Then it is wired to an isolator with its own circuit, which is the safer arrangement. A plug has no place in that circuit; adding a plug point properly is RM 150 if you genuinely need one.",
      },
    ],
    ms: [
      {
        question: "Bolehkah palam pintar menurunkan bil aircond saya?",
        answer:
          "Jarang. Ia boleh menghidupkan unit sebelum anda tiba dan bukan menyejukkan bilik kosong, yang merupakan penjimatan sebenar. Untuk penggunaan semalaman ia tidak mengubah apa-apa dan ia menghilangkan kawalan titik set yang sepatutnya membantu.",
      },
      {
        question: "Adakah selamat meletakkan aircond pada palam pintar?",
        answer:
          "Hanya di mana unit sudah pada palam 13 A dan palamnya berkadar untuk lonjakan permulaan. Jangan sekali-kali pada unit berwayar pengasing, dan jangan sekali-kali melalui sambungan.",
      },
      {
        question: "Mengapa kompressor perlukan tiga minit?",
        answer:
          "Tekanan merentasi kompressor perlu menyamai sebelum ia boleh bermula semula tanpa tekanan. Palam yang mengitar kuasa dengan cepat boleh memulakannya menentang tekanan, iaitu perkara yang merosakkan kompressor.",
      },
      {
        question: "Patutkah saya guna palam atau pemasa alat kawalan?",
        answer:
          "Pemasa alat kawalan, untuk apa-apa yang berkaitan menjalankan mesin dengan betul — ia menghentikan unit dengan bersih dan boleh mengubah tetapan. Palam hanya lebih baik untuk memulakan unit sebelum anda pulang.",
      },
      {
        question: "Bagaimana jika unit saya tiada palam langsung?",
        answer:
          "Maka ia berwayar ke pengasing dengan litar sendiri, iaitu susunan yang lebih selamat. Palam tiada tempat dalam litar itu; menambah titik palam dengan betul ialah RM 150 jika anda benar-benar perlukannya.",
      },
    ],
    zh: [
      {
        question: "智能插座能降低空调电费吗？",
        answer:
          "很少。它能在您到家前开机、而不是让空房间凉一下午，那是真实的节省。过夜使用它什么也改变不了，还去掉了本来能帮上忙的设定温度控制。",
      },
      {
        question: "空调接智能插座安全吗？",
        answer:
          "只有当机器本来就插在 13 A 插座上、而且插座额定能承受启动冲击时才安全。隔离开关接线的机器上绝对不行，通过延长线也绝对不行。",
      },
      {
        question: "压缩机为什么需要三分钟？",
        answer:
          "重启之前，压缩机两侧的压力要先平衡。一个快速通断电的插座可能在压力没平衡时把它拉起来，那正是伤压缩机的做法。",
      },
      {
        question: "该用插座还是遥控器定时？",
        answer:
          "跟「把机器正常运转」有关的事，用遥控器定时 —— 它让机器干净地停，还能改设定。插座只在「到家前先开机」这一件事上更好。",
      },
      {
        question: "机器完全没有插头怎么办？",
        answer:
          "那就是接到带独立回路的隔离开关，这是更安全的做法。插座在那个回路里没有位置；真需要加点位，规范做法是 RM 150。",
      },
    ],
  },
  related: {
    services: ["servicing", "installation"],
    problems: ["highBill", "tripping"],
    posts: ["sleep-mode-and-timer", "aircond-3-minute-rule", "reduce-aircond-electricity-bill"],
  },
};

export default post;
