import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-electricity-cost-malaysia",
  categoryKey: "energy",
  category: { en: "Energy saving", ms: "Penjimatan tenaga", zh: "省电" },
  title: {
    en: "What your air-cond actually costs to run, and the eight changes that move the bill",
    ms: "Berapa sebenarnya kos menjalankan aircond anda, dan lapan perubahan yang menggerakkan bil",
    zh: "空调到底耗多少钱，以及真正能改变账单的八个改动",
  },
  excerpt: {
    en: "You do not need a calculator app. Four numbers — capacity, hours, tariff and star rating — get you within ten percent, and then the habits decide the rest.",
    ms: "Anda tidak perlukan aplikasi kalkulator. Empat angka — kapasiti, jam, tarif dan penarafan bintang — membawa anda dalam sepuluh peratus, dan kemudian tabiat menentukan selebihnya.",
    zh: "您不需要什么计算器 App。四个数 —— 匹数、小时、电价、星级 —— 就能算到一成以内，剩下的由习惯决定。",
  },
  date: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-electricity-cost-malaysia.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "A domestic electricity meter with a paper bill and calculator on the table below",
      ms: "Meter elektrik domestik dengan bil kertas dan kalkulator di atas meja di bawahnya",
      zh: "墙上的家用电表，桌上有纸质账单和计算器",
    },
  },
  body: {
    en: [
      {
        heading: "The four numbers that matter",
        paragraphs: [
          "An air-cond's running cost is its input power in kilowatts, multiplied by the hours it runs, multiplied by your tariff. Everything else is a modifier.",
          "Input power is on the outdoor unit's rating plate, in watts, and it is not the same as cooling capacity. A 1.5HP unit might be rated around 1,200W of input for roughly 12,000 BTU of cooling. Use the plate figure, not the horsepower.",
          "Tariff: domestic rates are tiered, so the marginal rate matters more than the average. If you are already in the top tier, every additional kilowatt-hour costs the highest rate — which is exactly where air-conds live.",
          "Hours is the number people get wrong most often, because they forget the hours they are asleep and the hours the unit runs in a room nobody is in.",
        ],
      },
      {
        heading: "The two changes that cost nothing",
        paragraphs: [
          "Raise the setpoint. Every degree you move it up reduces consumption by a meaningful few percent. 24 is comfortable for most people in this climate, and 22 is not twice as comfortable — it is a compressor that never stops.",
          "Use the timer and the sleep function. A unit running from midnight to seven at a lower setpoint, in a room where the occupants are asleep and the outdoor temperature is falling, is doing unnecessary work. Set it to raise the temperature after two hours.",
          "Together those two are usually the largest single reduction available, and they cost nothing but a change of habit.",
        ],
      },
      {
        heading: "The three maintenance changes",
        paragraphs: [
          "Clean the filter every two to four weeks. A blocked filter starves the coil, the coil ices, the unit runs longer per cooling hour, and the electricity goes into fighting itself.",
          "Clear the drain and keep the coil clean. Biofilm on the coil acts as insulation between the air and the refrigerant — which is the opposite of what a heat exchanger is for. A fouled coil can cost a double-digit percentage of efficiency.",
          "Clear the condenser. An outdoor unit boxed against a wall, or buried under leaves, recirculates its own hot air and loses capacity at exactly the time of day you need it.",
        ],
      },
      {
        heading: "The two equipment decisions",
        paragraphs: [
          "Right-size the unit. An undersized unit runs continuously and never reaches setpoint, so it consumes more than a correctly sized one while delivering less. Oversizing costs more up front and short-cycles, which wastes energy in a different way.",
          "Choose the efficiency you will actually benefit from. The MEPS star rating and CSPF figure are the comparable numbers. Paying for five stars makes sense in a room that runs eight hours a night and not in a guest room.",
        ],
      },
      {
        heading: "What is not worth doing",
        paragraphs: [
          "Running the unit at 16 degrees to 'cool the room faster' does not cool it faster. It runs at full output until the thermostat is satisfied either way; you only pay for the extra hour it takes to climb back up.",
          "Turning the unit off and on repeatedly during the day is worse than leaving it running in a room you will return to within the hour, because the restart is the expensive part and the room has to be cooled from scratch.",
          "Buying a 'power saver' plug-in device. It does not interact with your air-cond's compressor, and there is no mechanism by which it could.",
        ],
      },
      {
        heading: "The thing nobody says about blankets",
        paragraphs: [
          "If your household regularly needs a blanket under a 22-degree setpoint, the unit is not the problem and neither is the tariff. Somebody has decided that cold equals comfortable, and that decision is costing the most per month of anything in this list.",
          "The most common version of this in Malaysia is a unit in a sealed bedroom at maximum fan and minimum temperature, all night, in a house whose occupants then complain about the bill. The fix is a setpoint change and a fan on the ceiling, in that order.",
          "It is also worth saying that a well-maintained unit at 25 degrees feels better than a fouled one at 20, because a clean coil dehumidifies properly and a fouled one just moves air around.",
        ],
      },
      {
        heading: "How to find your own biggest item",
        paragraphs: [
          "Take your last three bills and note the difference between the coolest and coolest-dry months. That gap is mostly air-cond. Then look at which units run the most hours: usually one bedroom, and usually the oldest unit in the house.",
          "Replace or service that one first. The cheapest intervention is always the highest-hour unit, because every percentage of efficiency you recover is multiplied by the most hours in the house.",
          "If you want the number rather than the direction: input watts × hours × tariff, from the rating plate. It will be within about ten percent, which is close enough to decide what to do.",
        ],
      },
    {
      heading: "Four lines on your bill, and what to do with them",
      paragraphs: [
        "You do not need to learn the tariff structure to control a bill. Four lines carry almost all the information, and three of them are on the page you already have.",
      ],
      table: {
        head: ["Line", "What it tells you", "What to do with it"],
        rows: [
          ["Total kWh for the month", "Whether anything changed at all", "Compare with the same month last year, not last month"],
          ["Total amount divided by kWh", "Your blended rate, the only rate worth using", "Put that figure into any estimate you make"],
          ["The change against last month", "Whether a change you made had an effect", "Wait two full months before judging"],
          ["The block your usage sits in", "How much each extra kWh costs you now", "This is why the last hour of the night is the expensive one"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Empat angka yang penting",
        paragraphs: [
          "Kos operasi aircond ialah kuasa masukannya dalam kilowatt, didarab dengan jam ia beroperasi, didarab dengan tarif anda. Selebihnya ialah pengubah suai.",
          "Kuasa masukan ada pada plat penarafan unit luaran, dalam watt, dan ia tidak sama dengan kapasiti penyejukan. Unit 1.5HP mungkin dinilai sekitar 1,200W masukan untuk kira-kira 12,000 BTU penyejukan. Gunakan angka plat, bukan kuda kuasa.",
          "Tarif: kadar domestik berperingkat, jadi kadar marginal lebih penting daripada purata. Jika anda sudah berada dalam tingkat tertinggi, setiap kilowatt-jam tambahan berharga kadar tertinggi — iaitu tepat di mana aircond berada.",
          "Jam ialah angka yang paling kerap disalahkan orang, kerana mereka lupa jam mereka tidur dan jam unit beroperasi dalam bilik yang tiada orang.",
        ],
      },
      {
        heading: "Dua perubahan yang tidak memerlukan kos",
        paragraphs: [
          "Naikkan setpoint. Setiap darjah anda menaikkannya mengurangkan penggunaan beberapa peratus yang bermakna. 24 selesa bagi kebanyakan orang dalam iklim ini, dan 22 bukan dua kali lebih selesa — ia kompressor yang tidak pernah berhenti.",
          "Gunakan pemasa dan fungsi tidur. Unit yang beroperasi dari tengah malam hingga tujuh pada setpoint lebih rendah, dalam bilik yang penghuninya tidur dan suhu luar menurun, sedang melakukan kerja yang tidak perlu. Tetapkan ia menaikkan suhu selepas dua jam.",
          "Bersama-sama, kedua-duanya biasanya pengurangan tunggal terbesar yang tersedia, dan ia tidak memerlukan kos selain perubahan tabiat.",
        ],
      },
      {
        heading: "Tiga perubahan penyelenggaraan",
        paragraphs: [
          "Cuci penapis setiap dua hingga empat minggu. Penapis tersumbat melaparkan gegelung, gegelung berais, unit beroperasi lebih lama bagi setiap jam penyejukan, dan elektrik pergi untuk bergelut dengan dirinya sendiri.",
          "Bersihkan saliran dan pastikan gegelung bersih. Biofilm pada gegelung bertindak sebagai penebat antara udara dan refrigeran — iaitu bertentangan dengan tujuan penukar haba. Gegelung kotor boleh menelan peratusan dua digit kecekapan.",
          "Bersihkan kondenser. Unit luaran yang terkurung pada dinding, atau tertimbus di bawah daun, mengitar semula udara panasnya sendiri dan kehilangan kapasiti tepat pada waktu anda memerlukannya.",
        ],
      },
      {
        heading: "Dua keputusan peralatan",
        paragraphs: [
          "Saizkan unit dengan betul. Unit kurang saiz beroperasi berterusan dan tidak pernah mencapai setpoint, jadi ia menggunakan lebih daripada unit bersaiz betul sambil memberikan kurang. Terlebih saiz berharga lebih di hadapan dan berkitar pendek, yang membazir tenaga dengan cara berbeza.",
          "Pilih kecekapan yang anda benar-benar akan nikmati. Penarafan bintang MEPS dan angka CSPF ialah angka yang boleh dibandingkan. Membayar untuk lima bintang wajar dalam bilik yang beroperasi lapan jam semalam dan tidak dalam bilik tetamu.",
        ],
      },
      {
        heading: "Apa yang tidak wajar dilakukan",
        paragraphs: [
          "Menjalankan unit pada 16 darjah untuk 'menyejukkan bilik lebih cepat' tidak menyejukkannya lebih cepat. Ia beroperasi pada output penuh sehingga termostat puas sama ada, anda hanya membayar untuk jam tambahan untuk naik semula.",
          "Menghidup-matikan unit berulang kali sepanjang hari lebih buruk daripada membiarkannya beroperasi dalam bilik yang anda akan kembali dalam satu jam, kerana permulaan semula ialah bahagian mahal dan bilik perlu disejukkan dari awal.",
          "Membeli alat 'penjimat kuasa' cucuk. Ia tidak berinteraksi dengan kompressor aircond anda, dan tiada mekanisme yang membolehkannya.",
        ],
      },
      {
        heading: "Perkara yang tiada siapa sebut tentang selimut",
        paragraphs: [
          "Jika isi rumah anda kerap memerlukan selimut pada setpoint 22 darjah, unit itu bukan masalahnya dan tarif juga bukan. Seseorang telah memutuskan bahawa sejuk sama dengan selesa, dan keputusan itu paling mahal sebulan daripada apa-apa dalam senarai ini.",
          "Versi paling biasa di Malaysia ialah unit dalam bilik tertutup pada kipas maksimum dan suhu minimum, sepanjang malam, dalam rumah yang penghuninya kemudian mengeluh tentang bil. Penyelesaiannya ialah perubahan setpoint dan kipas siling, mengikut urutan itu.",
          "Wajar juga dikatakan bahawa unit yang diselenggara dengan baik pada 25 darjah terasa lebih baik daripada yang kotor pada 20 darjah, kerana gegelung bersih menyahlembap dengan betul dan yang kotor hanya menggerakkan udara.",
        ],
      },
      {
        heading: "Cara mencari item terbesar anda sendiri",
        paragraphs: [
          "Ambil tiga bil terakhir anda dan catat perbezaan antara bulan paling sejuk dan paling kering. Jurang itu kebanyakannya aircond. Kemudian lihat unit mana yang beroperasi paling banyak jam: biasanya satu bilik tidur, dan biasanya unit paling lama dalam rumah.",
          "Ganti atau servis yang itu dahulu. Intervensi termurah sentiasa unit dengan jam tertinggi, kerana setiap peratus kecekapan yang anda pulihkan didarab dengan jam terbanyak dalam rumah.",
          "Jika anda mahukan angkanya dan bukan arah: watt masukan × jam × tarif, daripada plat penarafan. Ia akan berada dalam kira-kira sepuluh peratus, cukup dekat untuk memutuskan apa yang perlu dilakukan.",
        ],
      },
    {
      heading: "Empat baris pada bil anda, dan apa yang perlu dibuat dengannya",
      paragraphs: [
        "Anda tidak perlu mempelajari struktur tarif untuk mengawal bil. Empat baris membawa hampir semua maklumat, dan tiga daripadanya ada pada halaman yang anda sudah pegang.",
      ],
      table: {
        head: ["Baris", "Apa yang ia beritahu", "Apa yang perlu dibuat"],
        rows: [
          ["Jumlah kWj bulan itu", "Sama ada apa-apa berubah langsung", "Bandingkan dengan bulan sama tahun lepas, bukan bulan lepas"],
          ["Jumlah amaun dibahagi kWj", "Kadar campuran anda, satu-satunya kadar yang wajar digunakan", "Masukkan angka itu ke dalam mana-mana anggaran anda"],
          ["Perubahan berbanding bulan lepas", "Sama ada perubahan anda berkesan", "Tunggu dua bulan penuh sebelum menilai"],
          ["Blok penggunaan anda berada", "Berapa kos setiap kWj tambahan sekarang", "Inilah sebabnya jam terakhir pada malam itu yang paling mahal"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "真正重要的四个数",
        paragraphs: [
          "一台空调的运行成本 = 输入功率（千瓦）× 运行小时 × 您的电价。其他一切都是修正项。",
          "输入功率印在室外机铭牌上，单位是瓦特，它跟制冷量不是一回事。一台 1.5 匹的机器，大约 12,000 BTU 制冷量，输入功率可能标 1,200W 左右。用铭牌的数，不要用匹数。",
          "电价：家用是阶梯电价，所以「边际电价」比「平均电价」更重要。如果您已经在最高那档，每多一度电都是按最高价算 —— 而空调恰恰住在那儿。",
          "小时是最常被算错的一项，因为大家忘了自己睡着的那几个小时，也忘了机器在一个没人的房间里还开着的那几个小时。",
        ],
      },
      {
        heading: "两个不花钱的改动",
        paragraphs: [
          "把设定温度调高。每调高一摄氏度，能耗就减少几个百分点，实实在在。在这种气候里 24 度对大多数人是舒服的，而 22 度不是「舒服一倍」—— 是一台永不停机的压缩机。",
          "用定时和睡眠功能。半夜到早上七点、房间里的睡着、室外温度还在往下走，机器却按更低的设定温度跑 —— 那是在做没必要做的工作。设成两小时后自动升温。",
          "这两条加起来，通常就是您手边最大的一笔削减，而代价只是改个习惯。",
        ],
      },
      {
        heading: "三个保养层面的改动",
        paragraphs: [
          "每两到四周洗一次滤网。滤网一堵，盘管缺风、结冰、每个制冷小时要多跑，电就耗在跟自己较劲上。",
          "通排水、保持盘管干净。盘管上的生物膜相当于在空气和冷媒之间加了一层保温 —— 正好和换热器该干的事相反。一个脏盘管能吃掉两位数的能效。",
          "清冷凝器。被墙围死的、或者被落叶埋住的室外机，把自己吹出去的热风又吸回来，恰好在您最需要它的时段掉制冷量。",
        ],
      },
      {
        heading: "两个设备层面的决定",
        paragraphs: [
          "匹数配对。配小了会一直跑、永远达不到设定温度，于是它比一台配对的机耗得更多、给得更少。配大了更贵、还会短循环，那是另一种浪费。",
          "选一个您真能用上的能效。MEPS 星级和 CSPF 是可以横比的数字。为五星付钱，在一间每晚跑八小时的房间里说得通，在客房说不通。",
        ],
      },
      {
        heading: "不值得做的事",
        paragraphs: [
          "把温度调到 16 度「让房间凉得更快」—— 并不会更快。不管设几度，它都是满输出跑到温控器满足；您只是为它爬回来多付了一小时的钱。",
          "白天反复开开关关，比「一小时内就回来、让它开着」更费 —— 因为重启才是贵的那一段，而且房间得从头凉一遍。",
          "买那种插座的「省电器」。它跟您空调的压缩机没有任何交互，也不存在任何机制能让它起作用。",
        ],
      },
      {
        heading: "关于「盖被子」没人说出口的那句话",
        paragraphs: [
          "如果您家经常在 22 度设定下还要盖被子，那问题不在机器，也不在电价。是有人认定了「冷就等于舒服」，而那个认定，是这份清单里每月最贵的一项。",
          "在马来西亚最常见的样子是：密闭卧室、最大风速、最低温度、整夜 —— 然后住户抱怨电费。解法是先改设定温度、再加一台吊扇，就这个顺序。",
          "还有一句值得说：一台保养良好的机器在 25 度，比一台脏机器在 20 度更舒服 —— 因为干净的盘管在正经除湿，脏的只是在搅空气。",
        ],
      },
      {
        heading: "怎么找出您自己最大的那一项",
        paragraphs: [
          "拿最近三张账单，记下最凉的那个月和最干的那个月差多少。那个差额大部分是空调。然后看哪几台机跑得最久：通常是一间卧室，而且通常是家里最老的那台。",
          "先把那一台换掉或者保养好。最便宜的一步永远是「小时数最高的那台机」，因为您找回来的每一个百分点能效，都要乘以全屋最多的小时数。",
          "如果您要一个数而不是一个方向：铭牌上的输入瓦特 × 小时 × 电价。误差大约一成以内 —— 足够用来决定该做什么了。",
        ],
      },
    {
      heading: "账单上的四行，各自拿来做什么",
      paragraphs: [
        "控制账单，不需要先学会电价结构。四行就装了几乎全部信息，其中三行就在您手上这张单里。",
      ],
      table: {
        head: ["那一行", "它告诉您什么", "拿它做什么"],
        rows: [
          ["当月总千瓦时", "到底有没有变化", "跟去年同月比，不是跟上个月比"],
          ["总金额 ÷ 千瓦时", "您的混合电价 —— 唯一值得用的那个价", "把这个数放进您做的任何估算里"],
          ["跟上月的变化", "您做的改变有没有见效", "等满两个月再判断"],
          ["您落在哪一档用量", "现在每多用一度电要多少钱", "这就是「夜里最后一小时最贵」的原因"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["servicing", "maintenance"],
    problems: ["notCooling", "weakAirflow"],
  },
faqs: {
  en: [
    {
      question: "Why compare with the same month last year?",
      answer: "Because weather, school holidays and occupancy move a bill more than most changes you can make. Twelve months is the only comparison that holds the season still, and even then a new fridge or a new baby will show up in it.",
    },
    {
      question: "Is my bill calculated at one rate for everything?",
      answer: "For most domestic accounts it is a stepped structure, so the rate on the last block is higher than the first. That is why an extra hour of air-cond at night costs more than the same hour in a low-usage month, and why a blended rate is the honest figure to estimate with.",
    },
    {
      question: "Does the tariff change often enough to matter?",
      answer: "It changes when the regulator announces it, which is not often, but your blended rate changes every month with your usage. Read it off the bill each time rather than using last year number.",
    },
    {
      question: "Does a 1.0 HP unit always use exactly 746 watts?",
      answer:
        "No. That is the mechanical rating; the input power on the nameplate is higher, and an inverter varies it with load. Use the input figure, not the horsepower.",
    },
    {
      question: "Why is my bill higher in the same month every year?",
      answer:
        "Weather, guests, and the tier: the same hours cost more once the household crosses into a higher block. Compare kWh, not ringgit, when you are trying to find a change.",
    },
  ],
  ms: [
    {
      question: "Kenapa bandingkan dengan bulan sama tahun lepas?",
      answer: "Kerana cuaca, cuti sekolah dan penghunian menggerakkan bil lebih daripada kebanyakan perubahan yang anda boleh buat. Dua belas bulan ialah satu-satunya perbandingan yang menahan musim, dan walaupun begitu peti sejuk baharu atau bayi baharu akan muncul di dalamnya.",
    },
    {
      question: "Adakah bil saya dikira pada satu kadar untuk semuanya?",
      answer: "Bagi kebanyakan akaun domestik ia struktur berperingkat, jadi kadar pada blok terakhir lebih tinggi daripada yang pertama. Itulah sebabnya sejam tambahan aircond pada malam berharga lebih daripada jam sama pada bulan penggunaan rendah, dan sebabnya kadar campuran ialah angka jujur untuk membuat anggaran.",
    },
    {
      question: "Adakah tarif berubah cukup kerap untuk penting?",
      answer: "Ia berubah apabila pengawal selia mengumumkannya, yang tidak kerap, tetapi kadar campuran anda berubah setiap bulan dengan penggunaan anda. Bacalah daripada bil setiap kali dan bukan daripada angka tahun lepas.",
    },
    {
      question: "Adakah unit 1.0 HP sentiasa menggunakan tepat 746 watt?",
      answer:
        "Tidak. Itu kadaran mekanikal; kuasa masukan pada plat nama lebih tinggi, dan inverter mengubahnya mengikut beban. Guna angka masukan, bukan kuasa kuda.",
    },
    {
      question: "Kenapa bil saya lebih tinggi pada bulan yang sama setiap tahun?",
      answer:
        "Cuaca, tetamu, dan blok tarif: jam yang sama lebih mahal apabila isi rumah melangkau ke blok lebih tinggi. Bandingkan kWh, bukan ringgit, apabila anda cuba mengesan perubahan.",
    },
  ],
  zh: [
    {
      question: "为什么要跟去年同月比？",
      answer: "因为天气、学校假期和入住情况对账单的影响，比您能做的大多数改变都大。十二个月是唯一能把季节「按住」的比较方式；即便这样，新买的冰箱或新生的宝宝也会出现在里面。",
    },
    {
      question: "我的电费是不是全部按同一个价算？",
      answer: "多数家用账户是阶梯结构，最后一档的单价高于第一档。这就是为什么夜里多开一小时，比在低用量月份开同一小时贵；也是为什么做估算该用混合电价。",
    },
    {
      question: "电价会不会常变到值得关注？",
      answer: "监管宣布时才会变，不算频繁；但您的混合电价每个月都随用量在变。每次都从账单上读，不要用去年的数字。",
    },
    {
      question: "1.0 匹的机器一定正好用 746 瓦吗？",
      answer:
        "不是。那是机械功率；铭牌上的输入功率更高，变频还会随负荷变化。用输入功率的数字，不要用匹数换算。",
    },
    {
      question: "为什么每年同一个月电费都更高？",
      answer:
        "天气、来客，还有阶梯：跨进更高的一档，同样的小时数就更贵。要找出变化，比 kWh，不要比令吉。",
    },
  ],
},
};

export default post;
