import type { BlogPost } from "@/lib/content/types";

const post: BlogPost = {
  slug: "aircond-dismantle-and-relocate",
  categoryKey: "guides",
  category: { en: "Installation", ms: "Pemasangan", zh: "安装" },
  title: {
    en: "Dismantling and relocating an air-cond: what survives the move and what does not",
    ms: "Membuka dan memindahkan aircond: apa yang selamat dipindah dan apa yang tidak",
    zh: "拆机与移机：什么搬得走，什么搬不走",
  },
  excerpt: {
    en: "Moving house is when most units are lost — not to damage, but to refrigerant that was vented instead of recovered. Here is how to move one properly.",
    ms: "Berpindah rumah ialah apabila kebanyakan unit hilang — bukan kerana rosak, tetapi kerana refrigeran dilepaskan dan bukan dipulihkan. Ini cara memindahkannya dengan betul.",
    zh: "搬家是大多数机组报废的时候 —— 不是摔坏，而是冷媒被放掉、而不是回收。以下是怎么正经搬一台。",
  },
  date: "2026-12-01",
  readingMinutes: 5,
  image: {
    src: "/blog/aircond-dismantle-and-relocate.jpg",
    width: 1200,
    height: 630,
    alt: {
      en: "Two technicians carrying a padded indoor unit to a lorry with coiled pipes and a toolbox on the ground",
      ms: "Dua juruteknik membawa unit dalaman berbungkus ke lori dengan paip bergulung dan kotak alat di lantai",
      zh: "两名技师把包好的室内机抬上小货车，地上是盘管和工具箱",
    },
  },
  body: {
    en: [
      {
        heading: "The single mistake that decides everything",
        paragraphs: [
          "When a unit is disconnected, the refrigerant in it has to go somewhere. There are two ways: recovered into the outdoor unit by running the compressor with the service valves closed — a pump-down — or vented to atmosphere by simply cutting the pipes.",
          "Venting is faster, needs no gauges, and is what happens when a mover quotes you a flat price for 'dismantle and reinstall'. The unit arrives at the new house empty. It is then charged by guesswork, or not charged at all, and it never cools as well as it did.",
          "A pump-down takes ten minutes. It is also the difference between a unit that moves with its factory charge intact and one that has to be re-charged by someone estimating how much it lost. Ask for it by name. If the answer is 'no need one lah, small unit', that is the answer.",
        ],
      },
      {
        heading: "What is reusable and what is not",
        paragraphs: [
          "The indoor unit: reusable if the coil and blower are sound, and worth a chemical wash before it is reinstalled because a moved unit is already open.",
          "The outdoor unit: reusable, and this is the part worth protecting. Keep it upright during transport — laying a compressor on its side lets oil migrate into the suction line, and an installer who does not let it stand for a few hours before running will shorten its life.",
          "The copper pipe: almost never worth reusing. It is bent, cut and re-flared at both ends, and re-flaring a pipe that has already been flared once is where leaks start. New pipe is a modest cost against a leak you cannot find later.",
          "The bracket and drain hose: replace them. They cost little and they are the two items most likely to fail on a second installation.",
        ],
      },
      {
        heading: "The pipe run at the new place is the real cost",
        paragraphs: [
          "The installation at the destination is a new installation in every way that matters. The pipe run will be a different length, so the charge will be different. The drain will go somewhere else. The electrical point is a different point.",
          "This is where a 'relocation' price is usually understated. If the new room is further from the outdoor position than the old one was, the pipe run is longer, and a system that was charged for four metres will be wrong at seven.",
          "Give the mover the destination layout before they quote. A price quoted without knowing the new pipe length is a price for the easy half of the job.",
        ],
      },
      {
        heading: "Timing: do not leave it to moving day",
        paragraphs: [
          "The worst possible schedule is dismantling on the morning of the move while the lorry is waiting. Pump-down, disassembly, wrapping and carrying take time, and pressure to hurry produces shortcuts.",
          "Dismantle a day before if you can, and keep the outdoor unit upright and the pipe ends sealed with tape so nothing crawls in. Reinstall a day or two after you arrive, once the room is clear and the new position is decided.",
          "If the gap has to be longer, that is fine — a correctly pumped-down unit can sit for weeks. What it cannot survive is being left with open pipe ends in a dusty store room.",
        ],
      },
      {
        heading: "When relocating is the wrong answer",
        paragraphs: [
          "If the unit is over eight years old, the arithmetic often does not work. Dismantle, transport, new pipe, new bracket, reinstall and commissioning add up to a meaningful fraction of a new installed unit — and you are doing all that to keep an old compressor.",
          "The exception is an expensive or high-capacity unit in good condition, where the salvage value clearly exceeds the move. In that case it is worth doing properly, with recovery rather than venting.",
          "The second exception is a rental move where the unit belongs to you and is under three years old. Then it is almost always worth moving rather than buying again.",
        ],
      },
      {
        heading: "The questions worth asking before you book",
        paragraphs: [
          "Will you pump down the refrigerant into the outdoor unit, or vent it? Will you supply new copper pipe and a new bracket, or reuse? What is the included pipe length at the destination, and what is the per-metre charge beyond it? Is the electrical point already there, and is the electrician included? Will you vacuum and commission at the new location?",
          "A company that answers all six in a written quote is quoting a relocation. One that answers with a single price per unit is quoting a lift-and-drop, and you will find out which one it was when the unit is cold for three weeks and then is not.",
        ],
      },
    {
      heading: "The day, in the order it has to happen",
      paragraphs: [
        "A relocation is not a removal followed by an installation; it is one job with a sequence, and the gas is the thing that makes the sequence non-negotiable. Six stages, and the third one is where cheap jobs go wrong.",
      ],
      table: {
        head: ["Stage", "What is done", "What skipping it costs"],
        rows: [
          ["Gas recovery", "Refrigerant pumped back or recovered into a cylinder", "A full charge at the new place, and a vented system"],
          ["Isolation and capping", "Power off, pipe ends sealed immediately", "Moisture in the line set, which becomes acid"],
          ["Pipe removal", "Bent, not kinked, and coiled to a radius", "A kinked line is a restriction nobody can see"],
          ["Transport", "Upright, strapped, oil left settled", "Compressor oil in the wrong place, then a seized unit"],
          ["Reinstall", "New flare joints, bracket checked, drain re-run", "Reused flares leak, usually within weeks"],
          ["Vacuum and test", "Evacuated, charged to length, run and watched", "An unexplained shortfall in cooling that nobody owns"],
        ],
      },
    },
    ],
    ms: [
      {
        heading: "Kesilapan tunggal yang menentukan segala-galanya",
        paragraphs: [
          "Apabila unit diputuskan, refrigeran di dalamnya mesti pergi ke suatu tempat. Ada dua cara: dipulihkan ke dalam unit luaran dengan menjalankan kompressor sementara injap servis ditutup — pump-down — atau dilepaskan ke atmosfera dengan hanya memotong paip.",
          "Melepaskan lebih cepat, tidak perlu tolok, dan itulah yang berlaku apabila pemindah menyebut harga rata untuk 'buka dan pasang semula'. Unit tiba di rumah baharu dalam keadaan kosong. Ia kemudian diisi secara tekaan, atau tidak diisi langsung, dan ia tidak pernah menyejuk sebaik sebelumnya.",
          "Pump-down mengambil sepuluh minit. Ia juga perbezaan antara unit yang berpindah dengan cas kilangnya utuh dan unit yang perlu diisi semula oleh seseorang yang menganggarkan berapa banyak ia hilang. Mintalah dengan namanya. Jika jawapannya 'tak perlu lah, unit kecil', itulah jawapannya.",
        ],
      },
      {
        heading: "Apa yang boleh diguna semula dan apa yang tidak",
        paragraphs: [
          "Unit dalaman: boleh diguna semula jika gegelung dan blower baik, dan wajar dicuci kimia sebelum dipasang semula kerana unit yang dipindah sudah terbuka.",
          "Unit luaran: boleh diguna semula, dan inilah bahagian yang wajar dilindungi. Kekalkan ia menegak semasa pengangkutan — meletakkan kompressor mengiring membolehkan minyak berhijrah ke laluan sedutan, dan pemasang yang tidak membiarkannya berdiri beberapa jam sebelum beroperasi akan memendekkan hayatnya.",
          "Paip tembaga: hampir tidak pernah wajar diguna semula. Ia dibengkokkan, dipotong dan di-flare semula di kedua-dua hujung, dan mem-flare semula paip yang sudah di-flare sekali ialah tempat kebocoran bermula. Paip baharu ialah kos sederhana berbanding kebocoran yang anda tidak dapat jumpa kemudian.",
          "Braket dan hos saliran: gantikan. Ia berharga sedikit dan ia dua item yang paling mungkin gagal pada pemasangan kedua.",
        ],
      },
      {
        heading: "Laluan paip di tempat baharu ialah kos sebenar",
        paragraphs: [
          "Pemasangan di destinasi ialah pemasangan baharu dalam segala hal yang penting. Laluan paip akan berbeza panjangnya, jadi casnya akan berbeza. Saliran akan menuju ke tempat lain. Titik elektrik ialah titik berbeza.",
          "Di sinilah harga 'pemindahan' biasanya dinyatakan terlalu rendah. Jika bilik baharu lebih jauh dari kedudukan luaran berbanding bilik lama, laluan paip lebih panjang, dan sistem yang dicas untuk empat meter akan salah pada tujuh meter.",
          "Berikan susun atur destinasi kepada pemindah sebelum mereka menyebut harga. Harga yang disebut tanpa mengetahui panjang paip baharu ialah harga untuk separuh kerja yang mudah.",
        ],
      },
      {
        heading: "Masa: jangan serahkan kepada hari berpindah",
        paragraphs: [
          "Jadual yang paling teruk ialah membuka pada pagi hari berpindah sementara lori menunggu. Pump-down, buka, balut dan angkut mengambil masa, dan tekanan untuk mempercepat menghasilkan jalan pintas.",
          "Buka sehari lebih awal jika boleh, dan kekalkan unit luaran menegak serta hujung paip ditaip supaya tiada apa merangkak masuk. Pasang semula sehari atau dua selepas anda tiba, setelah bilik lapang dan kedudukan baharu diputuskan.",
          "Jika jurangnya perlu lebih panjang, itu baik — unit yang dipam-down dengan betul boleh duduk berminggu-minggu. Yang ia tidak dapat tanggung ialah dibiarkan dengan hujung paip terbuka dalam bilik simpan berhabuk.",
        ],
      },
      {
        heading: "Bila memindahkan ialah jawapan yang salah",
        paragraphs: [
          "Jika unit berusia lebih lapan tahun, aritmetiknya selalunya tidak berbaloi. Buka, angkut, paip baharu, braket baharu, pasang semula dan pentauliahan bertambah menjadi sebahagian bermakna daripada unit baharu yang dipasang — dan anda melakukan semua itu untuk mengekalkan kompressor lama.",
          "Pengecualiannya ialah unit mahal atau berkapsiti tinggi dalam keadaan baik, di mana nilai sisa jelas melebihi kos pemindahan. Dalam kes itu wajar dilakukan dengan betul, dengan pemulihan dan bukan pelepasan.",
          "Pengecualian kedua ialah pemindahan sewa di mana unit itu milik anda dan berusia bawah tiga tahun. Maka hampir selalu wajar dipindah daripada dibeli semula.",
        ],
      },
      {
        heading: "Soalan yang wajar ditanya sebelum menempah",
        paragraphs: [
          "Adakah anda akan pam-down refrigeran ke dalam unit luaran, atau melepaskannya? Adakah anda membekalkan paip tembaga dan braket baharu, atau guna semula? Apakah panjang paip termasuk di destinasi, dan berapakah caj setiap meter melebihi itu? Adakah titik elektrik sudah ada, dan adakah juruelektrik termasuk? Adakah anda akan vakum dan tauliahkan di lokasi baharu?",
          "Syarikat yang menjawab keenam-enamnya dalam sebut harga bertulis sedang menyebut harga pemindahan. Yang menjawab dengan satu harga setiap unit sedang menyebut harga angkat-dan-letak, dan anda akan tahu yang mana apabila unit sejuk tiga minggu dan kemudian tidak.",
        ],
      },
    {
      heading: "Hari itu, mengikut urutan yang mesti berlaku",
      paragraphs: [
        "Pemindahan bukan penanggalan diikuti pemasangan; ia satu kerja dengan urutan, dan gas ialah perkara yang menjadikan urutan itu tidak boleh dirunding. Enam peringkat, dan yang ketiga ialah tempat kerja murah silap.",
      ],
      table: {
        head: ["Peringkat", "Apa yang dibuat", "Kos melangkaunya"],
        rows: [
          ["Pemulihan gas", "Refrigeran dipam balik atau dipulihkan ke silinder", "Cas penuh di tempat baharu, dan sistem yang dilepaskan"],
          ["Pengasingan dan penutupan", "Kuasa dimatikan, hujung paip ditutup serta-merta", "Kelembapan dalam set paip, yang menjadi asid"],
          ["Penanggalan paip", "Dibengkokkan, bukan dipatah, dan digulung pada jejari", "Paip terpatah ialah sekatan yang tiada siapa nampak"],
          ["Pengangkutan", "Menegak, diikat, minyak dibiarkan mendap", "Minyak kompressor di tempat salah, kemudian unit tersekat"],
          ["Pemasangan semula", "Sambungan flare baharu, braket diperiksa, saliran dijalankan semula", "Flare guna semula bocor, biasanya dalam beberapa minggu"],
          ["Vakum dan ujian", "Divakum, dicas mengikut panjang, dijalankan dan diperhati", "Kekurangan penyejukan yang tiada siapa bertanggungjawab"],
        ],
      },
    },
    ],
    zh: [
      {
        heading: "决定一切的那一个错误",
        paragraphs: [
          "机器一拆开，里面的冷媒总得去哪。两条路：关住检修阀、让压缩机把冷媒收回室外机 —— 这叫收氟；或者干脆剪断管子，直接放掉。",
          "放掉更快、不用表，而且当搬运工给您一个「拆装」的打包价时，通常就是这么干的。机器到了新房子是空的。然后有人凭感觉给它充，或者干脆不充 —— 从此它再也没有以前那么凉。",
          "收氟要十分钟。它也是「一台带着出厂充注量搬过去的机器」和「一台得让别人估算损失了多少、再重新充的机器」之间的差别。把这个词说出口。如果回答是「不用啦，小机而已」—— 那就是回答。",
        ],
      },
      {
        heading: "哪些能留下，哪些留下就是坑",
        paragraphs: [
          "室内机：盘管和风轮没烂就能用，而且重装之前值得做一次化学清洗 —— 反正已经拆开了。",
          "室外机：能用，而且是最值得保护的一块。运输时保持直立 —— 把压缩机侧躺会让油跑进吸气管，而装上去之前不让它立几个小时就开机的，会缩短它的寿命。",
          "铜管：几乎永远不值得复用。它被弯过、切断过、两头重新扩口 —— 而在一根已经扩过口的管子上再扩一次，正是漏点开始的地方。新管那点钱，比起一个您后来找不到的漏点，便宜得多。",
          "支架和排水管：换掉。它们不贵，而且是最容易在第二次安装里出问题的两样。",
        ],
      },
      {
        heading: "新地址的管路才是真成本",
        paragraphs: [
          "目的地那一次安装，在所有要紧的方面都是一次新安装。管长不一样，充注量就不一样。排水去另一个地方。电气点是另一个点。",
          "「移机」的价钱通常就是在这里被报低了。如果新房间离室外机位比原来远，管路就长；一台按四米充注的系统，在七米上就是错的。",
          "报价前把新房的布局给搬运方。不知道新管长的报价，是在给这场活里容易的那一半定价。",
        ],
      },
      {
        heading: "时间：别留给搬家那天",
        paragraphs: [
          "最糟的排法，是搬家当天早上、卡车在楼下等的时候才拆。收氟、拆机、包扎、搬运都要时间，而「赶一赶」的压力就是抄近路的来源。",
          "能提前一天拆就提前一天；拆下来的室外机保持直立，管口用胶带封住，别让东西爬进去。到了新家、房间清空、位置定了，再隔一两天装。",
          "如果中间空档必须更长，那没关系 —— 收氟收得对的机器可以放几周。它扛不住的，是管口敞着放在一间有灰的储藏室里。",
        ],
      },
      {
        heading: "什么时候移机是错的选择",
        paragraphs: [
          "机器超过八年，这笔账通常就不划算。拆、运、新管、新支架、重装加调试，加起来已经是「新机连装」的一大部分 —— 而您做这一切，只是为了留住一台老压缩机。",
          "例外是昂贵或大匹数的机器、状态又好，残值明显高过搬运成本。那种情况下值得认真做，用回收而不是放掉。",
          "第二个例外是租约到期、机器是您的、且不满三年。那时候移机几乎总是比重新买划算。",
        ],
      },
      {
        heading: "预约前值得问的六句",
        paragraphs: [
          "冷媒是收回室外机，还是放掉？铜管和支架是新供，还是复用？目的地含多少米管，超出每米多少钱？电气点是否已有、电工费是否包含？新地址会不会抽真空并做调试？",
          "六个都答得出来、且写在报价里的公司，是在给移机定价。只答「一台多少钱」的，是在给「抬起来放下」定价 —— 而您会在机器凉了三周、然后不凉的那天，弄清是哪一种。",
        ],
      },
    {
      heading: "那一天，必须按这个顺序来",
      paragraphs: [
        "移机不是「先拆，再装」，而是一件有顺序的活，而冷媒正是让这个顺序不能随便改的东西。六个阶段，第三阶段就是便宜工程翻车的地方。",
      ],
      table: {
        head: ["阶段", "做什么", "跳过它的代价"],
        rows: [
          ["回收冷媒", "把冷媒泵回或回收进钢瓶", "到新地方要整机充注，而且系统被放空了"],
          ["断电与封口", "断电，管口马上封住", "管里进水汽，最后变成酸"],
          ["拆管", "弯，不能折，按半径盘好", "折了的管是一处没人看得见的节流"],
          ["运输", "直立、绑好，让机油沉回去", "压缩机油跑到不该去的地方，然后卡死"],
          ["重装", "新做喇叭口、检查支架、重走排水", "沿用旧喇叭口会漏，通常几周内"],
          ["抽真空与试机", "抽空、按长度充注、开机盯着看", "冷量不足，谁都不认"],
        ],
      },
    },
    ],
  },
  related: {
    services: ["installation", "repair"],
    problems: ["notCooling", "waterLeaking"],
  },
faqs: {
  en: [
    {
      question: "Can the same gas be reused after a move?",
      answer: "Yes, and that is the point of recovering it: the refrigerant goes back into the same system at the new place, topped up for the new pipe length. A crew that cuts the pipes and says it will be recharged later has already lost the gas you paid for.",
    },
    {
      question: "Does a relocation ever cost more than a new installation?",
      answer: "It can, when the new pipe run is longer, the old bracket does not suit the new wall, or the unit is being moved twice in a year. The honest comparison is the relocation quote against a new unit at the new place — and the age of the unit settles most of those.",
    },
    {
      question: "How long can a dismantled unit sit before it is reinstalled?",
      answer: "Weeks, if the ends are sealed and it is stored upright and dry. Months, in a humid store room with open pipe ends, is how a working unit becomes a compressor replacement.",
    },
    {
      question: "Can the same line set be reused at the new place?",
      answer:
        "Rarely. The pipe is cut to the old run, and bending it again often kinks or cracks it. Price a new line set unless the new site happens to need the same length and the old pipe is still soft.",
    },
    {
      question: "Does the gas travel with the unit?",
      answer:
        "It can, if the technician pumps it down into the outdoor unit and closes the valves before disconnecting. Without that step the unit arrives empty and needs a full charge, which is a different price.",
    },
  ],
  ms: [
    {
      question: "Bolehkah gas yang sama digunakan semula selepas berpindah?",
      answer: "Boleh, dan itulah tujuan pemulihannya: refrigeran kembali ke sistem yang sama di tempat baharu, ditambah mengikut panjang paip baharu. Krew yang memotong paip dan berkata ia akan dicas kemudian sudah kehilangan gas yang anda bayar.",
    },
    {
      question: "Adakah pemindahan pernah lebih mahal daripada pemasangan baharu?",
      answer: "Boleh, apabila laluan paip baharu lebih panjang, braket lama tidak sesuai dengan dinding baharu, atau unit dipindahkan dua kali dalam setahun. Perbandingan jujur ialah sebut harga pemindahan berbanding unit baharu di tempat baharu — dan usia unit menyelesaikan kebanyakannya.",
    },
    {
      question: "Berapa lama unit yang ditanggalkan boleh disimpan sebelum dipasang semula?",
      answer: "Beberapa minggu, jika hujungnya ditutup dan disimpan menegak serta kering. Berbulan-bulan, di stor lembap dengan hujung paip terbuka, ialah cara unit yang berfungsi menjadi penggantian kompressor.",
    },
    {
      question: "Bolehkah set paip yang sama digunakan semula di tempat baru?",
      answer:
        "Jarang. Paip dipotong mengikut laluan lama, dan membengkokkannya semula sering memicit atau meretakkannya. Anggarkan set paip baru melainkan tapak baru memerlukan panjang yang sama dan paip lama masih lembut.",
    },
    {
      question: "Adakah gas bergerak bersama unit?",
      answer:
        "Boleh, jika juruteknik mengepamnya ke unit luar dan menutup injap sebelum mencabut. Tanpa langkah itu unit tiba kosong dan perlu isian penuh, yang harganya berbeza.",
    },
  ],
  zh: [
    {
      question: "移机之后，冷媒还能再用吗？",
      answer: "能，这正是回收的意义：冷媒回到新址的同一套系统里，按新的管长补足。上来就剪管、说「到时候再加」的班组，已经把您付过钱的冷媒放掉了。",
    },
    {
      question: "移机会不会比新装还贵？",
      answer: "会 —— 新管更长、旧支架不适合新墙、或者一年内要搬两次的时候。诚实的比较是「移机报价」对「新址装一台新机」，而多数情况下，机龄会把这个问题定了。",
    },
    {
      question: "拆下来的机器能放多久再装？",
      answer: "几周没问题，前提是管口封好、直立、干燥存放。在潮湿的储藏室里、管口敞着放几个月，就是把一台还能用的机器变成一次压缩机更换。",
    },
    {
      question: "原来的管路能拿到新家再用吗？",
      answer:
        "很少能。管子是按旧路线裁的，再弯一次常常压扁或裂开。除非新址正好同长度、旧管也还软，否则按新管路报价。",
    },
    {
      question: "冷媒会跟着机器一起搬吗？",
      answer:
        "可以，前提是技师在拆管前把冷媒收进室外机并关阀。少了这一步，机器到手是空的，要重新充注，那是另一个价钱。",
    },
  ],
},
};

export default post;
