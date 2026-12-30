import type { BlogPost } from "@/lib/content/types";

/**
 * Commercial guide — the hours nobody plans.
 *
 * Most office air-cond waste is not an inefficient machine. It is a machine
 * running in an empty room because nobody owns the remote.
 */
const post: BlogPost = {
  slug: "after-hours-aircond-scheduling",
  categoryKey: "commercial",
  category: { en: "Commercial", ms: "Komersial", zh: "商用" },
  title: {
    en: "Who switches the office air-cond off? After-hours scheduling that survives staff changes",
    ms: "Siapa yang mematikan aircond pejabat? Penjadualan selepas waktu kerja yang bertahan perubahan kakitangan",
    zh: "谁负责关办公室的空调？一套熬得过人事变动的下班后定时方案",
  },
  excerpt: {
    en: "In most small offices, the air-cond runs until somebody remembers. A schedule, a set-back temperature and one named owner cost nothing and beat any hardware upgrade.",
    ms: "Di kebanyakan pejabat kecil, aircond berjalan sehingga seseorang teringat. Jadual, suhu set-back dan seorang pemilik yang dinamakan tidak berbelanja apa-apa dan mengalahkan mana-mana naik taraf perkakasan.",
    zh: "大多数小办公室里，空调一直开到有人想起来为止。一张排班表、一个回退温度、一个有名有姓的负责人 —— 不要钱，而且胜过任何硬件升级。",
  },
  date: "2026-11-30",
  pricesChecked: "2026-11-30",
  readingMinutes: 5,
  image: {
    src: "/blog/after-hours-aircond-scheduling.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "An empty Malaysian office at night with desks, monitors still glowing and a cassette air-conditioner running above the darkened room",
      ms: "Pejabat Malaysia yang kosong pada waktu malam dengan meja, monitor masih menyala dan penghawa dingin cassette berjalan di atas bilik yang gelap",
      zh: "夜里空无一人的马来西亚办公室，桌上显示器还亮着，一台天花机在昏暗的房间里运行",
    },
  },
  body: {
    en: [
      {
        heading: "The waste is not the machine",
        paragraphs: [
          "An office split or cassette that runs from 9am to 9pm because the last person out does not know which switch does what is not an inefficient machine. It is a machine doing exactly what it was told for four hours after everybody left, and no amount of servicing changes that.",
          "The scale is easy to underestimate. Four units running four extra hours a day, five days a week, is eighty unit-hours a week of cooling an empty room — and the compressor hours add up in the maintenance spreadsheet as well as on the bill.",
          "So the first job is not a part. It is a schedule, an owner and a way for the next person to know what the owner knew.",
        ],
      },
      {
        heading: "Three levers, cheapest first",
        paragraphs: [
          "Set-back rather than switch-off. Raising the setpoint to 27–28 °C in the last hour costs nothing, keeps the room from baking, and means the morning cool-down is short. Switching everything off at 6pm and back on at 9am is cheaper again, if the room does not become a sauna.",
          "A timer on the unit. Most remotes carry one, and it is free. The weakness is that it needs somebody to press it every day, which is exactly the failure mode you are trying to remove.",
          "A schedule that survives people. That means a written rule at the door, a named person per floor, and a monthly check of which units were left on. Hardware helps — a central controller for a cassette system, or a timer that lives in the isolator circuit — but the written rule is what makes it stick.",
        ],
        table: {
          head: ["Approach", "What it costs", "What it fixes", "Where it fails"],
          rows: [
            ["Ask staff to switch off", "Nothing", "The obvious evenings", "The evening the last person is in a hurry"],
            ["Remote timer on each unit", "Nothing", "Repeatable switch-off time", "Nobody sets it, or one remote goes missing"],
            ["A named owner per floor", "Nothing", "Accountability", "Staff turnover, unless the rule is written down"],
            ["Central controller or wired timer", "A capital cost, quoted per site", "Consistency without human memory", "Needs somebody to own the settings"],
            ["Zoning — cooling only the rooms in use", "A layout or controls change", "The bigger share of the waste", "Needs a floor plan and a decision"],
          ],
        },
      },
      {
        heading: "Zoning is where the real saving is",
        paragraphs: [
          "A ten-unit office where three people work late does not need ten units running. It needs the three units over those desks, and a floor plan that says which ones those are. That is a decision, not a purchase.",
          "The practical version is a labelled switch panel: each unit numbered on the plan, each switch labelled with the room, and a rule that after 7pm only the labelled \"late\" zone runs. Any office manager can do this in an afternoon with a marker and a walk around the floor.",
          "What it is not is a controls project. We do not design building management systems, and a small office does not need one; the honest advice at this scale is a plan, labels and a habit.",
        ],
      },
      {
        heading: "What the schedule does to the machines",
        paragraphs: [
          "A unit that runs twelve hours a day instead of sixteen accumulates a quarter fewer compressor hours, and reaches its service interval later. Over a year that is a real difference in what the maintenance contract costs, and in how long the units last.",
          "There is one thing to be careful about: a schedule that switches units off and on repeatedly through the day, or that cuts power at the isolator while a unit is running, is worse than a longer run. Compressors need about three minutes between stop and start, and a plug or breaker that cycles them is the thing that damages them.",
          "The good pattern is one long run with the setpoint raised late in the day, and a clean stop at the end — not a series of hard interruptions to chase a few ringgit.",
        ],
      },
      {
        heading: "What an office contract should actually include",
        paragraphs: [
          "Published annual maintenance rows for offices are RM 1,299 and RM 2,199, and the commercial row is RM 3,999. What matters is what a visit includes: filters, coil, drain, gas pressures checked rather than topped up, and a note of which units are working harder than the others.",
          "Ask for the visit report to include each unit's filter condition and any unit that is being run outside its hours. That last line is how an office discovers that one unit is left on every night, and it costs the contractor nothing to write.",
          "And ask for the units to be numbered to match a floor plan. It is the single change that makes every future conversation — a fault, a warranty claim, a quote for a wash — shorter and more accurate.",
        ],
      },
    ],
    ms: [
      {
        heading: "Pembazirannya bukan mesinnya",
        paragraphs: [
          "Split atau cassette pejabat yang berjalan dari 9 pagi hingga 9 malam kerana orang terakhir keluar tidak tahu suis mana membuat apa bukan mesin yang tidak cekap. Ia mesin yang melakukan tepat apa yang diberitahu selama empat jam selepas semua orang pulang, dan tiada jumlah servis mengubahnya.",
          "Skalanya mudah dipandang rendah. Empat unit berjalan empat jam tambahan sehari, lima hari seminggu, ialah lapan puluh unit-jam seminggu menyejukkan bilik kosong — dan jam kompressor terkumpul dalam hamparan penyelenggaraan serta pada bil.",
          "Jadi kerja pertama bukan bahagian. Ia jadual, pemilik, dan cara orang seterusnya mengetahui apa yang pemilik tahu.",
        ],
      },
      {
        heading: "Tiga tuas, termurah dahulu",
        paragraphs: [
          "Set-back dan bukan matikan. Menaikkan titik set kepada 27–28 °C pada jam terakhir tidak berbelanja apa-apa, menghalang bilik daripada terpanggang, dan bermakna penyejukan pagi singkat. Mematikan semuanya pada 6 petang dan menghidupkan semula pada 9 pagi lebih murah lagi, jika bilik tidak menjadi sauna.",
          "Pemasa pada unit. Kebanyakan alat kawalan ada satu, dan ia percuma. Kelemahannya ialah ia perlukan seseorang menekannya setiap hari, iaitu tepat mod kegagalan yang anda cuba hapuskan.",
          "Jadual yang bertahan orang. Itu bermakna peraturan bertulis di pintu, orang yang dinamakan bagi setiap tingkat, dan pemeriksaan bulanan unit mana yang ditinggalkan hidup. Perkakasan membantu — pengawal pusat untuk sistem cassette, atau pemasa dalam litar pengasing — tetapi peraturan bertulis yang menjadikannya melekat.",
        ],
        table: {
          head: ["Pendekatan", "Kosnya", "Apa yang ia baiki", "Di mana ia gagal"],
          rows: [
            ["Minta kakitangan mematikan", "Tiada", "Petang yang jelas", "Petang apabila orang terakhir tergesa-gesa"],
            ["Pemasa alat kawalan pada setiap unit", "Tiada", "Masa mati yang boleh diulang", "Tiada siapa menetapkannya, atau satu alat kawalan hilang"],
            ["Pemilik dinamakan bagi setiap tingkat", "Tiada", "Akauntabiliti", "Pusing ganti kakitangan, melainkan peraturan ditulis"],
            ["Pengawal pusat atau pemasa berwayar", "Kos modal, disebut per tapak", "Konsistensi tanpa ingatan manusia", "Perlu seseorang memiliki tetapannya"],
            ["Penzonan — sejukkan hanya bilik yang digunakan", "Perubahan susun atur atau kawalan", "Bahagian pembaziran yang lebih besar", "Perlu pelan lantai dan keputusan"],
          ],
        },
      },
      {
        heading: "Penzonan tempat penjimatan sebenar",
        paragraphs: [
          "Pejabat sepuluh unit di mana tiga orang bekerja lewat tidak perlukan sepuluh unit berjalan. Ia perlukan tiga unit di atas meja itu, dan pelan lantai yang menyatakan yang mana. Itu keputusan, bukan pembelian.",
          "Versi praktikalnya panel suis berlabel: setiap unit bernombor pada pelan, setiap suis berlabel bilik, dan peraturan bahawa selepas 7 malam hanya zon \"lewat\" yang berlabel berjalan. Mana-mana pengurus pejabat boleh melakukannya dalam satu petang dengan pen penanda dan satu pusingan sekitar tingkat.",
          "Apa yang ia bukan ialah projek kawalan. Kami tidak mereka bentuk sistem pengurusan bangunan, dan pejabat kecil tidak memerlukannya; nasihat jujur pada skala ini ialah pelan, label dan tabiat.",
        ],
      },
      {
        heading: "Apa jadual itu lakukan kepada mesin",
        paragraphs: [
          "Unit yang berjalan dua belas jam sehari dan bukan enam belas mengumpul suku lebih sedikit jam kompressor, dan mencapai selang servisnya lebih lewat. Sepanjang tahun itu perbezaan nyata dalam kos kontrak penyelenggaraan, dan dalam berapa lama unit bertahan.",
          "Ada satu perkara yang perlu berhati-hati: jadual yang mematikan dan menghidupkan unit berulang kali sepanjang hari, atau yang memotong kuasa pada pengasing semasa unit berjalan, lebih teruk daripada jangkaan yang lebih panjang. Kompressor perlukan sekitar tiga minit antara berhenti dan bermula, dan palam atau pemutus yang mengitarnya ialah perkara yang merosakkannya.",
          "Corak yang baik ialah satu jangkaan panjang dengan titik set dinaikkan lewat petang, dan berhenti bersih di hujungnya — bukan satu siri gangguan keras untuk mengejar beberapa ringgit.",
        ],
      },
      {
        heading: "Apa yang kontrak pejabat sepatutnya mengandungi",
        paragraphs: [
          "Baris penyelenggaraan tahunan terbitan untuk pejabat ialah RM 1,299 dan RM 2,199, dan baris komersial RM 3,999. Yang penting ialah apa yang lawatan itu liputi: penapis, gegelung, saliran, tekanan gas diperiksa dan bukan ditambah, dan catatan unit mana yang bekerja lebih keras daripada yang lain.",
          "Minta laporan lawatan menyertakan keadaan penapis setiap unit dan mana-mana unit yang dijalankan di luar waktunya. Baris terakhir itu ialah bagaimana pejabat menemui bahawa satu unit ditinggalkan hidup setiap malam, dan ia tidak berbelanja apa-apa untuk kontraktor menulisnya.",
          "Dan minta unit bernombor sepadan dengan pelan lantai. Ia satu-satunya perubahan yang menjadikan setiap perbualan akan datang — kerosakan, tuntutan jaminan, sebut harga cucian — lebih singkat dan lebih tepat.",
        ],
      },
    ],
    zh: [
      {
        heading: "浪费不在机器上",
        paragraphs: [
          "办公室的分体机或者天花机从早上九点开到晚上九点，只因为最后走的那个人不知道哪个开关管什么 —— 那不是一台低效率的机器。那台机器准确执行了它的指令，在所有的人都走了之后又干了四个小时，而洗多少次都改变不了这件事。",
          "规模很容易被低估。四台机器每天多跑四小时、一周五天，就是每周八十个「机时」在给一间空房间降温 —— 而压缩机小时数既会进电费单，也会进保养表。",
          "所以第一件活不是零件。是一张排班表、一个负责人，以及让下一个人知道负责人知道的事的办法。",
        ],
      },
      {
        heading: "三个杠杆，从最便宜的来",
        paragraphs: [
          "回退，而不是关掉。最后那一个小时把设定升到 27–28 °C 不要钱、房间也不会闷成烤箱，第二天早上降温很快。六点全关、九点全开更便宜 —— 只要房间不会变成桑拿房。",
          "机器上的定时器。多数遥控器都有，免费。弱点是它每天都要有人按一下，而那正是您想消除的那种失效方式。",
          "一套熬得过人的排班。意思是门口一条写下来的规矩、每层一个有名有姓的人、每月查一次哪几台被忘着开了。硬件能帮上忙 —— 天花机系统的集中控制器，或者装在隔离开关回路里的定时器 —— 但真正让它站得住的是那条写下来的规矩。",
        ],
        table: {
          head: ["做法", "成本", "解决什么", "在哪儿失效"],
          rows: [
            ["让员工自己关", "不要钱", "那些明显的晚上", "最后那个人赶时间的那一晚"],
            ["每台机器用遥控器定时", "不要钱", "可重复的关机时间", "没人去设，或者一个遥控器不见了"],
            ["每层指定一个负责人", "不要钱", "责任归属", "人员流动 —— 除非规矩写了下来"],
            ["集中控制器或者有线定时", "一笔设备钱，按现场报", "不靠人的记忆也一致", "得有人负责那套设定"],
            ["分区 —— 只冷在用的房间", "布局或者控制上的改动", "浪费里更大的一份", "要一张平面图和一次决定"],
          ],
        },
      },
      {
        heading: "真正的节省在分区",
        paragraphs: [
          "一间十台机器的办公室，如果只有三个人在加班，不需要十台都开。它需要那三张桌子上面的三台，以及一张写明是哪三台的平面图。那是决定，不是采购。",
          "实用的版本是标了号的面板：平面图上每台机器有编号，每个开关标着房间，一条规矩是晚上七点之后只开标为「加班」的那个区。任何一个行政主管拿一支马克笔、在楼面走一圈，一个下午就能做完。",
          "它不是一件控制系统工程。我们不做楼宇自控系统，小办公室也不需要 —— 这个体量上诚实的建议是平面图、标签和习惯。",
        ],
      },
      {
        heading: "这张排班表对机器意味着什么",
        paragraphs: [
          "一天跑十二小时而不是十六小时的机器，压缩机小时数少四分之一，保养周期也会推后。一年下来，这在保养合同的价钱上、在机器的寿命上都是真实的差别。",
          "有一件事要小心：一张让机器一天里反复启停的排班，或者在机器运行中直接在隔离开关断电的排班，比让它多跑一会儿更糟。压缩机两次启停之间需要大约三分钟，而一个反复给它通断电的插头或者断路器，正是伤它的东西。",
          "好的模式是：一次长跑，下午稍晚把设定升高，最后干净地停 —— 而不是为了追几块钱，做一串硬性中断。",
        ],
      },
      {
        heading: "办公室合同到底该包含什么",
        paragraphs: [
          "办公室的年保公布价是 RM 1,299 和 RM 2,199，商用那一档是 RM 3,999。要紧的是每次上门包含什么：滤网、盘管、排水、压力是「检查」而不是「加气」，以及一张写明哪几台比别的更辛苦的记录。",
          "要求上门报告里写上每台的滤网状态、以及有没有机器在本该关的时间还在跑。最后这一行，就是办公室发现「有一台每晚都被忘着开」的方式，而承包商写它一分钱不花。",
          "还要求机器编号跟平面图一致。这是唯一一个能让以后每一次对话 —— 故障、保修、清洗报价 —— 都更短、更准确的改动。",
        ],
      },
    ],
  },
  faqs: {
    en: [
      {
        question: "What is the cheapest way to cut office air-cond hours?",
        answer:
          "A written rule, a named owner per floor, and a setpoint raised to 27–28 °C in the last hour. None of it costs anything, and it removes the evenings nobody switched off.",
      },
      {
        question: "Should we switch units off or raise the setpoint?",
        answer:
          "Raise the setpoint late in the day, then switch off cleanly. Repeated on-and-off cycles through the day are worse for the compressor than one longer run.",
      },
      {
        question: "Do we need a building management system?",
        answer:
          "For a small office, no. Number the units to a floor plan, label the switches, and zone by room. That is a controls project only when the building is large enough to justify one.",
      },
      {
        question: "How much does an office maintenance contract cost?",
        answer:
          "The published annual rows are RM 1,299 and RM 2,199 for offices, and RM 3,999 for commercial. What matters is what a visit includes and whether the report names the units.",
      },
      {
        question: "Can a timer damage the unit?",
        answer:
          "A timer that stops and starts the compressor repeatedly can. Compressors need about three minutes between stop and start; one long run with a raised setpoint is the safe pattern.",
      },
    ],
    ms: [
      {
        question: "Apakah cara termurah mengurangkan jam aircond pejabat?",
        answer:
          "Peraturan bertulis, pemilik dinamakan bagi setiap tingkat, dan titik set dinaikkan kepada 27–28 °C pada jam terakhir. Tiada satu pun berbelanja apa-apa, dan ia menghapuskan petang yang tiada siapa mematikan.",
      },
      {
        question: "Patutkah kami mematikan unit atau menaikkan titik set?",
        answer:
          "Naikkan titik set lewat petang, kemudian matikan dengan bersih. Kitaran hidup-mati berulang sepanjang hari lebih teruk untuk kompressor daripada satu jangkaan lebih panjang.",
      },
      {
        question: "Adakah kami perlukan sistem pengurusan bangunan?",
        answer:
          "Untuk pejabat kecil, tidak. Nomborkan unit sepadan pelan lantai, labelkan suis, dan zonkan mengikut bilik. Ia menjadi projek kawalan hanya apabila bangunan cukup besar untuk mewajarkannya.",
      },
      {
        question: "Berapa kos kontrak penyelenggaraan pejabat?",
        answer:
          "Baris tahunan terbitan ialah RM 1,299 dan RM 2,199 untuk pejabat, dan RM 3,999 untuk komersial. Yang penting ialah apa yang lawatan liputi dan sama ada laporan itu menamakan unitnya.",
      },
      {
        question: "Bolehkah pemasa merosakkan unit?",
        answer:
          "Pemasa yang menghentikan dan memulakan kompressor berulang kali boleh. Kompressor perlukan sekitar tiga minit antara berhenti dan bermula; satu jangkaan panjang dengan titik set dinaikkan ialah corak yang selamat.",
      },
    ],
    zh: [
      {
        question: "最便宜地减少办公室空调工时的办法是什么？",
        answer:
          "一条写下来的规矩、每层一个指名的人、最后那一小时把设定升到 27–28 °C。一样都不要钱，而且消掉了那些没人关机的晚上。",
      },
      {
        question: "该关机还是该升设定温度？",
        answer:
          "下午晚些时候升设定，然后干净地关掉。一天里反复启停对压缩机的伤害，比跑一段更长时间更大。",
      },
      {
        question: "需要装楼宇自控系统吗？",
        answer:
          "小办公室不需要。按平面图给机器编号、给开关贴标签、按房间分区。只有楼够大的时候，它才值得变成一个控制项目。",
      },
      {
        question: "办公室保养合同多少钱？",
        answer:
          "年保公布价是办公室 RM 1,299 和 RM 2,199，商用 RM 3,999。要紧的是每次上门包含什么、报告里有没有点名到台。",
      },
      {
        question: "定时器会伤机器吗？",
        answer:
          "反复启停压缩机的那种会。压缩机两次启停之间要大约三分钟；一次长跑加上升高的设定，才是安全的模式。",
      },
    ],
  },
  related: {
    services: ["commercial", "maintenance"],
    problems: ["highBill", "notCooling"],
    posts: ["office-aircond-service-kl", "reduce-aircond-electricity-bill", "commercial-aircond-amc-malaysia"],
  },
};

export default post;
