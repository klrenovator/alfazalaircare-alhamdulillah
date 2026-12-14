import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "inverter-vs-non-inverter-aircond",
  categoryKey: "guides",
  category: { en: "Buying guides", ms: "Panduan pembelian", zh: "选购指南" },
  title: {
    en: "Inverter or non-inverter? The difference that actually shows up on your bill",
    ms: "Inverter atau bukan inverter? Perbezaan yang benar-benar muncul pada bil anda",
    zh: "变频还是定频？真正的差别在您账单上才看得见",
  },
  excerpt: {
    en: "The sales pitch says inverters save electricity. That is true, but not in the way it is usually explained — and it is not the main reason to buy one.",
    ms: "Jualan kata inverter menjimatkan elektrik. Itu betul, tetapi bukan dengan cara yang selalu dijelaskan — dan ia bukan sebab utama untuk membelinya.",
    zh: "销售说变频省电。这是对的，但不是他们通常解释的那种对法 —— 而且那也不是买它的主要理由。",
  },
  date: "2026-12-01",
  readingMinutes: 6,
  image: {
    src: "/blog/inverter-vs-non-inverter-aircond.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An older and a newer outdoor condenser unit side by side on a house wall",
      ms: "Unit kondensor luaran lama dan baharu bersebelahan di dinding rumah",
      zh: "墙上一旧一新两台室外冷凝器并排安装",
    },
  },
  body: {
    en: [
      {
        heading: "The mechanism, properly explained",
        paragraphs: [
          "A non-inverter compressor has two states: on at full speed, or off. To hold a room at 24 degrees it runs until the thermostat is satisfied, stops, then restarts when the room warms by a degree or so. Over a night that is a few dozen start-stop cycles.",
          "An inverter compressor runs at variable speed. It starts, then slows to whatever output matches the current heat load — often remarkably slowly. Instead of switching on and off it modulates, spending most of its life at perhaps a third of full capacity, holding the temperature almost flat.",
          "Two consequences follow directly. The first is comfort: no swings, no cold blast then warm spell. The second is efficiency: a compressor running at low speed is more efficient per unit of cooling than one running at full speed, and the starting current spike of a non-inverter — which is several times running current — disappears entirely.",
        ],
      },
      {
        heading: "Where the savings actually come from",
        paragraphs: [
          "The savings are not evenly distributed through the day. An inverter's advantage is largest when the load is partial, which is most of the time in a bedroom overnight and least of the time in a living room on a hot afternoon with the doors open.",
          "If your unit runs eight hours a night and reaches its setpoint within the first hour, an inverter will spend seven hours modulating and will save meaningfully. If your unit runs four hours and never quite gets there, the inverter spends those hours near full output and the saving shrinks toward nothing.",
          "This is why the honest answer to 'how much will I save' is a range, not a number. Anybody who quotes you a fixed percentage without asking how you use the room is selling, not advising.",
        ],
        table: {
          head: ["How the room is used", "Inverter advantage", "Why"],
          rows: [
            ["Overnight, setpoint reached early", "Largest", "Hours spent modulating at low output"],
            ["Evening, room cools within the hour", "Moderate", "Some modulating time, some full output"],
            ["Afternoon, doors open, setpoint never reached", "Small to none", "Runs near full output either way"],
          ],
        }
      },
      {
        heading: "The reason that matters more than the bill",
        paragraphs: [
          "Temperature stability is the underrated part. A non-inverter unit overshoots — it keeps cooling until the thermostat says stop, by which time the room is below the setpoint, then it drifts back up. In Malaysian humidity that cycle also means the coil spends part of its life warm and wet, which is when biological growth gets its chance.",
          "An inverter that modulates gently keeps the coil cold and the airflow steady, which dehumidifies more consistently. Customers notice this as a room that feels dry and even rather than cold-then-sticky. It is a real difference and it is the one people miss when they only compare purchase prices.",
          "The second reason is compressor life. A compressor that starts and stops fifty times a night wears from starting current and from oil migration. One that runs continuously at low speed does neither. This is part of why inverters tend to last longer in hard-working bedrooms.",
        ],
      },
      {
        heading: "What an inverter will not fix",
        paragraphs: [
          "It will not fix an oversized unit. An inverter tolerates slight oversizing better than a non-inverter because it can turn down rather than cycle, but a two-step oversize will still short-cycle or run at minimum output while never properly dehumidifying.",
          "It will not fix an undersized unit either, and this is the more common mistake. If the room needs 12,000 BTU and you install a 9,000 BTU inverter, it will run at maximum output all night, which is exactly the condition where it is least efficient. You will have paid the inverter premium and got none of the benefit.",
          "It will not survive a bad installation. A system that was not evacuated properly, or was charged by gauge rather than by weight, will underperform regardless of compressor type. The installation quality matters more than the inverter badge, and a cheap installer on an expensive unit is a worse combination than the reverse.",
        ],
      },
      {
        heading: "The repair side nobody mentions at the counter",
        paragraphs: [
          "Inverter units have an inverter board — the electronics that convert fixed supply into variable frequency. It is an expensive part, typically in the several-hundred-ringgit range, and it is one of the more common failures on units past their warranty.",
          "A non-inverter unit has a capacitor and a contactor instead. Both are cheap and both are replaceable in twenty minutes. So the total cost of ownership calculation is not purely electricity: it is electricity saved against a higher expected repair bill in year six or seven.",
          "That does not make inverters a bad buy. It means the decision is closer than the marketing suggests, and if you are buying a unit for a room that runs two hours a day, a non-inverter is not the irrational choice it is made out to be.",
        ],
      },
      {
        heading: "How to decide for your own room",
        paragraphs: [
          "If the room runs more than six hours a day, most days, buy an inverter. The duty cycle is high enough that both the comfort and the running cost advantages land.",
          "If the room runs under three hours a day, the inverter premium will take years to return and a well-installed non-inverter is defensible — provided you accept the temperature swing.",
          "If the room is a bedroom used every night, buy an inverter and make sure it is correctly sized, because that is the case where the modulating behaviour earns its keep. If the room is a guest room, buy whatever is correctly sized and stop worrying about the badge.",
        ],
      },
      {
        heading: "What to check on the label instead of the badge",
        paragraphs: [
          "The inverter/non-inverter question is the noisiest one and not the most important. The number that matters is the energy efficiency figure on the MEPS label — the star rating and the CSPF value. A five-star non-inverter can beat a two-star inverter on running cost in a lightly used room.",
          "Check the rated capacity in BTU per hour against your room, not the horsepower label. Check the input power in watts, because that is what you pay for. Check the refrigerant type, because it determines what future servicing involves.",
          "And check who is installing it. None of the figures on the box survive an installation that skipped the vacuum, reused a corroded line set, or sized the pipe wrongly. The badge is the last thing to decide, not the first.",
        ],
      },
      {
        heading: "The thirty-second showroom test",
        paragraphs: [
          "You do not need the manual to tell an inverter from a fixed-speed unit, and you do not need to trust the sticker on the display model either. These four checks take half a minute and one of them is decisive.",
        ],
        bullets: [
          "The rated input on the label is written as a range, for example 0.30–1.20 kW. A fixed-speed unit states one figure.",
          "The model code usually carries the letters IN, INV or a series name the brand uses for inverter ranges.",
          "Ask for the annual energy consumption figure in kWh; inverter models publish one, fixed-speed models often do not.",
          "The price difference is real — a fixed-speed unit is typically a few hundred ringgit cheaper for the same capacity, which is the honest way to frame the decision.",
        ],
      },
    ],
    ms: [
      {
        heading: "Mekanisme, dijelaskan dengan betul",
        paragraphs: [
          "Kompressor bukan inverter mempunyai dua keadaan: hidup pada kelajuan penuh, atau mati. Untuk mengekalkan bilik pada 24 darjah ia berjalan sehingga termostat puas, berhenti, kemudian bermula semula apabila bilik menjadi panas kira-kira satu darjah. Sepanjang malam itu beberapa dozen kitaran mula-berhenti.",
          "Kompressor inverter berjalan pada kelajuan berubah-ubah. Ia bermula, kemudian memperlahankan kepada output yang sepadan dengan beban haba semasa — selalunya sangat perlahan. Daripada menghidup-matikan, ia memodulasi, menghabiskan sebahagian besar hayatnya pada mungkin satu pertiga kapasiti penuh, memegang suhu hampir rata.",
          "Dua akibat menyusul terus. Pertama ialah keselesaan: tiada ayunan, tiada hembusan sejuk kemudian tempoh hangat. Kedua ialah kecekapan: kompressor yang berjalan pada kelajuan rendah lebih cekap bagi setiap unit penyejukan berbanding yang berjalan pada kelajuan penuh, dan lonjakan arus permulaan unit bukan inverter — beberapa kali arus berjalan — hilang sepenuhnya.",
        ],
      },
      {
        heading: "Dari mana penjimatan sebenarnya datang",
        paragraphs: [
          "Penjimatan tidak bertaburan sekata sepanjang hari. Kelebihan inverter paling besar apabila beban separa, iaitu kebanyakan masa di bilik tidur sepanjang malam dan paling sedikit di ruang tamu pada petang panas dengan pintu terbuka.",
          "Jika unit anda beroperasi lapan jam semalam dan mencapai setpoint dalam jam pertama, inverter akan memodulasi selama tujuh jam dan akan menjimatkan dengan bermakna. Jika unit anda beroperasi empat jam dan tidak pernah benar-benar sampai, inverter menghabiskan jam-jam itu hampir pada output penuh dan penjimatan mengecil hampir kepada sifar.",
          "Itulah sebabnya jawapan jujur kepada 'berapa banyak saya akan jimat' ialah satu julat, bukan satu angka. Sesiapa yang menyebut peratusan tetap tanpa bertanya bagaimana anda menggunakan bilik itu sedang menjual, bukan menasihati.",
        ],
        table: {
          head: ["Cara bilik digunakan", "Kelebihan inverter", "Sebabnya"],
          rows: [
            ["Malam, suhu sasaran dicapai awal", "Paling besar", "Berjam-jam melaras pada output rendah"],
            ["Petang, bilik sejuk dalam sejam", "Sederhana", "Sebahagian masa melaras, sebahagian output penuh"],
            ["Tengah hari, pintu terbuka, sasaran tidak dicapai", "Kecil atau tiada", "Berjalan hampir output penuh juga"],
          ],
        }
      },
      {
        heading: "Sebab yang lebih penting daripada bil",
        paragraphs: [
          "Kestabilan suhu ialah bahagian yang dipandang rendah. Unit bukan inverter terlebih laku — ia terus menyejukkan sehingga termostat berkata berhenti, dan pada masa itu bilik sudah di bawah setpoint, kemudian ia melayang kembali naik. Dalam kelembapan Malaysia kitaran itu juga bermakna gegelung menghabiskan sebahagian hayatnya hangat dan basah, iaitu peluang pertumbuhan biologi.",
          "Inverter yang memodulasi dengan lembut mengekalkan gegelung sejuk dan aliran udara stabil, yang menyahlembap dengan lebih konsisten. Pelanggan perasan ini sebagai bilik yang terasa kering dan sekata dan bukan sejuk-kemudian-lembap. Ia perbezaan sebenar dan itulah yang orang terlepas apabila mereka hanya membandingkan harga belian.",
          "Sebab kedua ialah hayat kompressor. Kompressor yang bermula dan berhenti lima puluh kali semalam haus akibat arus permulaan dan pemindahan minyak. Yang berjalan berterusan pada kelajuan rendah tidak mengalami kedua-duanya. Ini sebahagian sebab mengapa inverter cenderung bertahan lebih lama dalam bilik tidur yang bekerja keras.",
        ],
      },
      {
        heading: "Apa yang inverter tidak akan perbaiki",
        paragraphs: [
          "Ia tidak akan memperbaiki unit yang terlebih saiz. Inverter menanggung terlebih saiz sedikit dengan lebih baik daripada bukan inverter kerana ia boleh memperlahankan dan bukan berkitar, tetapi terlebih saiz dua tahap tetap akan berkitar pendek atau berjalan pada output minimum tanpa pernah menyahlembap dengan betul.",
          "Ia juga tidak akan memperbaiki unit yang kurang saiz, dan ini kesilapan yang lebih biasa. Jika bilik perlukan 12,000 BTU dan anda memasang inverter 9,000 BTU, ia akan berjalan pada output maksimum sepanjang malam, iaitu tepat keadaan di mana ia paling tidak cekap. Anda telah membayar premium inverter dan tidak mendapat apa-apa manfaatnya.",
          "Ia tidak akan terselamat daripada pemasangan yang teruk. Sistem yang tidak divakum dengan betul, atau diisi mengikut tolok dan bukan mengikut berat, akan kurang berprestasi tanpa mengira jenis kompressor. Kualiti pemasangan lebih penting daripada lencana inverter, dan pemasang murah pada unit mahal ialah gabungan yang lebih buruk daripada sebaliknya.",
        ],
      },
      {
        heading: "Sisi pembaikan yang tiada siapa sebut di kaunter",
        paragraphs: [
          "Unit inverter mempunyai papan inverter — elektronik yang menukar bekalan tetap kepada frekuensi berubah. Ia alat ganti yang mahal, lazimnya dalam julat beberapa ratus ringgit, dan ia salah satu kerosakan lebih biasa pada unit yang melepasi waranti.",
          "Unit bukan inverter mempunyai kapasitor dan kontaktor. Kedua-duanya murah dan kedua-duanya boleh diganti dalam dua puluh minit. Jadi pengiraan jumlah kos pemilikan bukan semata-mata elektrik: ia elektrik yang dijimatkan berbanding bil pembaikan yang dijangka lebih tinggi pada tahun keenam atau ketujuh.",
          "Itu tidak menjadikan inverter pembelian yang buruk. Ia bermakna keputusannya lebih rapat daripada yang dicadangkan pemasaran, dan jika anda membeli unit untuk bilik yang beroperasi dua jam sehari, bukan inverter bukan pilihan tidak rasional seperti yang digambarkan.",
        ],
      },
      {
        heading: "Cara membuat keputusan untuk bilik anda sendiri",
        paragraphs: [
          "Jika bilik beroperasi lebih enam jam sehari, hampir setiap hari, beli inverter. Kitar tugasnya cukup tinggi sehingga kedua-dua kelebihan keselesaan dan kos operasi tercapai.",
          "Jika bilik beroperasi kurang tiga jam sehari, premium inverter akan mengambil masa bertahun untuk kembali dan bukan inverter yang dipasang dengan baik adalah wajar — dengan syarat anda menerima ayunan suhu.",
          "Jika bilik itu bilik tidur yang digunakan setiap malam, beli inverter dan pastikan saiznya betul, kerana itulah kes di mana tingkah laku modulasi berbaloi. Jika bilik itu bilik tetamu, beli apa sahaja yang bersaiz betul dan berhenti risau tentang lencana itu.",
        ],
      },
      {
        heading: "Apa yang perlu diperiksa pada label dan bukan pada lencana",
        paragraphs: [
          "Soalan inverter/bukan inverter ialah yang paling bising dan bukan yang paling penting. Angka yang penting ialah angka kecekapan tenaga pada label MEPS — penarafan bintang dan nilai CSPF. Bukan inverter lima bintang boleh mengalahkan inverter dua bintang dari segi kos operasi dalam bilik yang jarang digunakan.",
          "Periksa kapasiti berkadar dalam BTU sejam berbanding bilik anda, bukan label kuda kuasa. Periksa kuasa masukan dalam watt, kerana itulah yang anda bayar. Periksa jenis refrigeran, kerana ia menentukan apa yang melibatkan servis masa depan.",
          "Dan periksa siapa yang memasangnya. Tiada satu pun angka pada kotak itu terselamat daripada pemasangan yang melangkau vakum, menggunakan semula paip terhakis, atau menyalah saizkan paip. Lencana ialah perkara terakhir untuk diputuskan, bukan yang pertama.",
        ],
      },
      {
        heading: "Ujian tiga puluh saat di bilik pameran",
        paragraphs: [
          "Anda tidak perlu manual untuk membezakan inverter daripada unit kelajuan tetap, dan anda juga tidak perlu mempercayai pelekat pada model pameran. Empat pemeriksaan ini mengambil setengah minit dan salah satunya muktamad.",
        ],
        bullets: [
          "Input berkadar pada label ditulis sebagai julat, contohnya 0.30–1.20 kW. Unit kelajuan tetap menyatakan satu angka.",
          "Kod model biasanya membawa huruf IN, INV atau nama siri yang digunakan jenama untuk rangkaian inverter.",
          "Minta angka penggunaan tenaga tahunan dalam kWj; model inverter menerbitkannya, model kelajuan tetap selalunya tidak.",
          "Perbezaan harga itu nyata — unit kelajuan tetap biasanya beberapa ratus ringgit lebih murah untuk kapasiti yang sama, dan itulah cara jujur untuk membingkai keputusan ini.",
        ],
      },
    ],
    zh: [
      {
        heading: "原理，好好讲一遍",
        paragraphs: [
          "定频压缩机只有两种状态：全速运转，或者停。要把房间稳在 24 度，它一直跑到温控器满足、停掉，等房间回升大约一度再启动。一个晚上就是几十次启停。",
          "变频压缩机的转速是可变的。它启动，然后降到与当前热负荷匹配的输出 —— 往往低得惊人。它不是开开关关，而是调节，大部分寿命都跑在大概三分之一的能力上，把温度压得几乎一条直线。",
          "两个结果直接跟着来。第一是舒适：没有忽冷忽热。第二是效率：压缩机低速运转时，每单位制冷量比全速运转更省，而定频机那一下启动电流（是运行电流的好几倍）完全消失了。",
        ],
      },
      {
        heading: "省下来的电到底从哪来",
        paragraphs: [
          "省电并不是一天里平均分布的。变频的优势在部分负荷时最大 —— 卧室整夜的大部分时间都是部分负荷，而炎热下午开着门的客厅，恰恰是最少的部分负荷。",
          "如果您的机器每晚跑八小时、头一小时就达到设定温度，变频会有七个小时在调节，省得实实在在。如果您的机器只跑四小时而且从来没真正凉下来，那这几个小时它几乎都在满输出，节省就趋近于零。",
          "这就是为什么「我能省多少」这个问题的老实答案是一个区间，不是一个数字。谁不先问您怎么用这个房间、就报您一个固定百分比，那是在卖东西，不是给建议。",
        ],
        table: {
          head: ["房间怎么用", "变频优势", "原因"],
          rows: [
            ["整夜开机，很快达到设定温度", "最大", "大部分时间在低输出下调频"],
            ["傍晚，一小时内降到设定温度", "中等", "一部分时间调频，一部分满输出"],
            ["下午，门常开，始终达不到设定温度", "很小或没有", "两种机型都接近满输出"],
          ],
        }
      },
      {
        heading: "比账单更重要的那个理由",
        paragraphs: [
          "温度稳定是被低估的部分。定频机会过冲 —— 它一直制冷到温控器叫停，那时房间已经低于设定值，然后再飘回来。在马来西亚的湿度下，这个循环还意味着盘管有一部分时间是温的、湿的 —— 而那正是生物膜的机会。",
          "温和调节的变频机让盘管保持冷、风量保持稳，除湿更连续。客户的感受是房间干爽、均匀，而不是「先冷后黏」。这是实实在在的差别，而只比购买价的人恰恰会漏掉它。",
          "第二个理由是压缩机寿命。一晚启停五十次的压缩机，磨损来自启动电流和润滑油的迁移。低速连续运转的压缩机两样都没有。这也是能干的卧室里变频机往往更耐用的部分原因。",
        ],
      },
      {
        heading: "变频修不好的那些事",
        paragraphs: [
          "它救不了超配的机器。变频对「稍微偏大」的容忍比定频好，因为可以降速而不是启停；但大两档的超配依然会短循环，或者一直跑在最低输出、却从来没有真正除湿。",
          "它也救不了配小了的机器 —— 而这才是更容易犯的错。房间需要 12,000 BTU，您装了一台 9,000 BTU 的变频机，它会整晚跑在最大输出，而那恰好是它效率最低的状态。您付了变频的溢价，却一点好处都没拿到。",
          "它也扛不住糟糕的安装。没抽干净真空、或者照表而不按重量充注的系统，不管压缩机是什么类型都会表现不佳。安装质量比那个变频标更重要 —— 贵机器配便宜安装，比便宜机器配好安装更糟。",
        ],
      },
      {
        heading: "柜台上没人提的维修那一面",
        paragraphs: [
          "变频机有一块变频板 —— 把固定电源转成可变频率的电子部件。它是贵件，通常在几百令吉这个量级，而且是过了保修期的机器上比较常见的故障之一。",
          "定频机换成了电容和接触器。两样都便宜，两样都能二十分钟换好。所以总拥有成本这笔账并不只是电费：它是省下的电，对上第六、七年更高的一笔预期维修费。",
          "这不代表变频不值得买。它代表这个决定比营销说的更接近平衡点 —— 而如果您买的机器一天只跑两小时，定频并不是他们说的那种不理性选择。",
        ],
      },
      {
        heading: "针对您自己的房间怎么决定",
        paragraphs: [
          "房间一天用超过六小时、而且大多数日子都这样，买变频。占空比够高，舒适和省钱两个好处都落得到。",
          "房间一天用不到三小时，变频的溢价要好几年才回本，一台装得好的定频是站得住的选择 —— 前提是您接受温度波动。",
          "房间是每晚都用的卧室，买变频，并且务必配对匹数，因为这正是「调节」这个特性最值钱的场景。房间是客房，就买一个匹数对的，别再纠结那个标。",
        ],
      },
      {
        heading: "该看标签上的什么，而不是那个标",
        paragraphs: [
          "「变频还是定频」是最吵的问题，却不是最重要的问题。真正重要的数字是 MEPS 能效标签上的那两个 —— 星级和 CSPF 值。在轻度使用的房间里，一台五星定频的运行成本可以打赢一台二星变频。",
          "核对铭牌上的额定制冷量（BTU/小时）与您的房间是否匹配，而不是看匹数标签。核对以瓦特计的输入功率，因为那才是您付的钱。核对冷媒种类，因为它决定了将来的保养牵扯什么。",
          "还要核对是谁来装。箱子上的任何一个数字，都扛不住一次跳过抽真空、复用腐蚀管路、或者管径配错的安装。那个标是该最后决定的事，不是第一件。",
        ],
      },
      {
        heading: "在展示厅花三十秒就能分辨",
        paragraphs: [
          "分辨变频和定频，不需要翻说明书，也不需要相信展示机上的贴纸。下面四项检查半分钟就够，其中任何一项都能定案。",
        ],
        bullets: [
          "铭牌上的额定输入写成一个区间，例如 0.30–1.20 kW；定频机只写一个数字。",
          "型号代码里通常带 IN、INV，或该品牌用于变频系列的系列名。",
          "请对方给出年耗电量（kWh）：变频机会公布，定频机通常没有。",
          "价差是真的 —— 同匹数下定频机通常便宜几百令吉，这才是诚实的比较方式。",
        ],
      },
    ],
  },
  related: {
    services: ["installation", "servicing"],
    problems: ["notCooling"],
  },
faqs: {
  en: [
    {
      question: "Will an inverter pay for itself in a bedroom used eight hours a night?",
      answer: "On eight hours a night, the difference is usually a few ringgit a month — real, but not a reason on its own. The stronger case is comfort: an inverter holds the setpoint instead of cycling, so the room stays at temperature instead of drifting between cool and warm.",
    },
    {
      question: "Do inverters fail more often than fixed-speed units?",
      answer: "Their control boards are the part that fails, and a board costs more than a capacitor. Set against that, fixed-speed units draw higher starting current and run the compressor flat out, which is its own wear. Neither is fragile; both die early from a coil that is never washed.",
    },
    {
      question: "Can I put an inverter unit on the old wiring and old pipework?",
      answer: "Usually yes on the wiring if the circuit is sound and dedicated, but the pipework matters more: an inverter system is more sensitive to moisture and to the wrong charge for the run length. If the old line set has been open, replace it rather than flush and hope.",
    },
    {
      question: "Does an inverter still save money if the room is used two hours a night?",
      answer:
        "Barely. The saving comes from running slowly for long periods; a short evening session is mostly pull-down, where the inverter has no advantage. Size and insulation matter more at that usage.",
    },
    {
      question: "Are inverter units more expensive to repair?",
      answer:
        "The board is, and that is the part that fails most. A non-inverter is simpler to diagnose and cheaper to fix, which is worth weighing against the running cost if the unit is in a rental.",
    },
  ],
  ms: [
    {
      question: "Adakah inverter akan berbaloi di bilik tidur yang digunakan lapan jam semalam?",
      answer: "Pada lapan jam semalam, perbezaannya biasanya beberapa ringgit sebulan — nyata, tetapi bukan alasan tersendiri. Hujah yang lebih kuat ialah keselesaan: inverter mengekalkan suhu yang ditetapkan dan bukan berulang-alik, jadi bilik kekal pada suhu itu dan tidak terapung antara sejuk dan suam.",
    },
    {
      question: "Adakah inverter lebih kerap rosak daripada unit kelajuan tetap?",
      answer: "Papan kawalannya ialah bahagian yang rosak, dan papan lebih mahal daripada kapasitor. Sebaliknya, unit kelajuan tetap menarik arus mula lebih tinggi dan menjalankan kompressor pada tahap penuh, yang juga satu bentuk kehausan. Kedua-duanya tidak rapuh; kedua-duanya mati awal kerana gegelung yang tidak pernah dicuci.",
    },
    {
      question: "Bolehkah saya pasang unit inverter pada pendawaian dan paip lama?",
      answer: "Selalunya boleh pada pendawaian jika litar itu sihat dan khusus, tetapi paip lebih penting: sistem inverter lebih sensitif terhadap kelembapan dan terhadap cas yang salah untuk panjang laluan. Jika set paip lama pernah terdedah, gantikan dan bukan bilas lalu berharap.",
    },
    {
      question: "Adakah inverter masih menjimatkan jika bilik digunakan dua jam semalam?",
      answer:
        "Hampir tidak. Penjimatan datang dari berjalan perlahan untuk tempoh panjang; sesi petang yang singkat kebanyakannya tarikan, di mana inverter tiada kelebihan. Saiz dan penebatan lebih penting pada penggunaan itu.",
    },
    {
      question: "Adakah unit inverter lebih mahal untuk dibaiki?",
      answer:
        "Papannya ya, dan itulah bahagian yang paling kerap rosak. Unit bukan inverter lebih mudah didiagnosis dan lebih murah dibaiki, yang wajar ditimbang dengan kos operasi jika unit di rumah sewa.",
    },
  ],
  zh: [
    {
      question: "卧室每晚开八小时，变频机回得了本吗？",
      answer: "每晚八小时，差额通常是一个月几令吉 —— 真实，但不足以单独成为理由。更站得住脚的是舒适度：变频机是维持设定温度，而不是反复启停，房间不会在「冷」和「温」之间来回漂。",
    },
    {
      question: "变频机比定频机更容易坏吗？",
      answer: "坏的是控制板，而电板比电容贵。反过来，定频机启动电流更大、压缩机全速运转，本身也是一种磨损。两者都不脆弱；两者的早死原因都是从来不洗的盘管。",
    },
    {
      question: "旧的线路和旧管路能装变频机吗？",
      answer: "线路只要回路健康且独立，通常可以；管路更关键：变频系统对水汽和「按管长该有的冷媒量」更敏感。旧管路如果曾经敞开过，换掉，不要冲一冲然后指望它。",
    },
    {
      question: "每晚只用两小时，变频还省吗？",
      answer:
        "几乎不省。省电来自长时间低速运行；一个短短的晚上主要是拉低温度的过程，变频在那时没有优势。这种用法下，匹数和隔热更关键。",
    },
    {
      question: "变频机的维修更贵吗？",
      answer:
        "主板更贵，而那正是最常坏的部件。定频机诊断简单、维修便宜；如果机器在出租房里，这一点值得和电费一起算。",
    },
  ],
},
};

export default post;
